import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaChartBar, FaFilePdf } from 'react-icons/fa';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { jsPDF } from 'jspdf';
import { autoTable } from 'jspdf-autotable';
import { obtenerProductos } from './api.js';
import './Estilos.css';
import BotonReporteVentas from './BotonReporteVentas.jsx';

const nombresSubcategorias = {
  futbol: 'Fútbol & Running',
  gym: 'Gimnasio & Training',
  calzado: 'Calzado Deportivo',
  overoles: 'Overoles & Uniformes',
  seguridad: 'Chalecos & Botas',
};

export default function Reportes({ usuario }) {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [mensajeError, setMensajeError] = useState('');

  useEffect(() => {
    const cargar = async () => {
      try {
        const datos = await obtenerProductos();
        setProductos(datos);
      } catch (error) {
        setMensajeError('No se pudieron cargar los productos. ¿Está encendido el backend?');
      } finally {
        setCargando(false);
      }
    };

    cargar();
  }, []);

  // ----- Números del resumen -----
  const totalProductos = productos.length;
  const stockTotal = productos.reduce((suma, p) => suma + Number(p.stock), 0);
  const valorInventario = productos.reduce(
    (suma, p) => suma + Number(p.precio) * Number(p.stock),
    0
  );
  const agotados = productos.filter((p) => Number(p.stock) === 0).length;

  // ----- Datos del gráfico: stock total de cada subcategoría -----
  const datosGrafico = Object.keys(nombresSubcategorias).map((clave) => {
    const delGrupo = productos.filter((p) => p.subcategoria === clave);
    const stockDelGrupo = delGrupo.reduce((suma, p) => suma + Number(p.stock), 0);
    return { nombre: nombresSubcategorias[clave], stock: stockDelGrupo };
  });

  // ----- Generar el PDF de inventario -----
  const generarPDF = () => {
    const doc = new jsPDF();
    const fecha = new Date().toLocaleString('es-BO');

    doc.setFontSize(18);
    doc.text('SVR SPORT & WORK', 14, 18);
    doc.setFontSize(13);
    doc.text('Reporte de inventario', 14, 26);

    doc.setFontSize(10);
    doc.text('Fecha: ' + fecha, 14, 33);
    if (usuario) {
      doc.text('Generado por: ' + usuario.correo, 14, 39);
    }

    doc.text('Total de productos: ' + totalProductos, 14, 49);
    doc.text('Unidades en stock: ' + stockTotal, 14, 55);
    doc.text('Valor del inventario: Bs. ' + valorInventario.toFixed(2), 14, 61);
    doc.text('Productos agotados: ' + agotados, 14, 67);

    autoTable(doc, {
      startY: 74,
      head: [['ID', 'Producto', 'Categoría', 'Subcategoría', 'Precio (Bs.)', 'Stock']],
      body: productos.map((p) => [
        p.id,
        p.nombre,
        p.categoria,
        nombresSubcategorias[p.subcategoria] || p.subcategoria,
        Number(p.precio).toFixed(2),
        p.stock,
      ]),
      foot: [['', 'TOTAL', '', '', '', String(stockTotal)]],
      showFoot: 'lastPage',
      headStyles: { fillColor: [37, 99, 235] },
      footStyles: { fillColor: [229, 231, 235], textColor: 20 },
      columnStyles: { 4: { halign: 'right' }, 5: { halign: 'right' } },
      styles: { fontSize: 9 },
    });

    // Número de página en cada hoja
    const totalPaginas = doc.getNumberOfPages();
    const alto = doc.internal.pageSize.getHeight();

    for (let i = 1; i <= totalPaginas; i++) {
      doc.setPage(i);
      doc.setFontSize(8);
      doc.text('Página ' + i + ' de ' + totalPaginas, 14, alto - 8);
    }

    doc.save('reporte_inventario.pdf');
  };

  return (
    <div className="bitacora-pagina">
      <header className="bitacora-encabezado">
        <Link to="/" className="carrito-volver">
          <FaArrowLeft /> Volver al inicio
        </Link>
        <h1>
          <FaChartBar /> Reportes
        </h1>
      </header>

      <div className="bitacora-contenido">
        {/* PDF de ventas */}
        <h2 className="carrito-titulo-seccion">Reporte de ventas</h2>
        <div className="bitacora-herramientas">
          <BotonReporteVentas />
        </div>

        <h2 className="carrito-titulo-seccion">Reporte de inventario</h2>

        {cargando && <p className="carrito-vacio">Cargando datos...</p>}

        {mensajeError && <p className="mensaje-error">{mensajeError}</p>}

        {!cargando && !mensajeError && (
          <>
            {/* Tarjetas resumen */}
            <div className="bitacora-resumen">
              <div className="bitacora-tarjeta">
                <strong>{totalProductos}</strong>
                <span>Productos</span>
              </div>
              <div className="bitacora-tarjeta">
                <strong>{stockTotal}</strong>
                <span>Unidades en stock</span>
              </div>
              <div className="bitacora-tarjeta">
                <strong>Bs. {valorInventario.toFixed(2)}</strong>
                <span>Valor del inventario</span>
              </div>
              <div className="bitacora-tarjeta">
                <strong>{agotados}</strong>
                <span>Productos agotados</span>
              </div>
            </div>

            {/* Gráfico estadístico */}
            <h2 className="carrito-titulo-seccion">Stock por subcategoría</h2>
            <div className="reporte-grafico">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={datosGrafico}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="nombre" tick={{ fontSize: 11 }} interval={0} />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Bar dataKey="stock" name="Unidades en stock" fill="#2563eb" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Botón del PDF */}
            <div className="bitacora-herramientas">
              <button
                type="button"
                className="bitacora-exportar"
                onClick={generarPDF}
                disabled={productos.length === 0}
              >
                <FaFilePdf /> Descargar inventario en PDF
              </button>
            </div>

            {/* Tabla */}
            <div className="bitacora-tabla-contenedor">
              <table className="bitacora-tabla">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Producto</th>
                    <th>Categoría</th>
                    <th>Subcategoría</th>
                    <th>Precio</th>
                    <th>Stock</th>
                  </tr>
                </thead>
                <tbody>
                  {productos.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="bitacora-vacia">
                        No hay productos para mostrar.
                      </td>
                    </tr>
                  ) : (
                    productos.map((producto) => (
                      <tr key={producto.id}>
                        <td>{producto.id}</td>
                        <td>{producto.nombre}</td>
                        <td>{producto.categoria}</td>
                        <td>
                          {nombresSubcategorias[producto.subcategoria] || producto.subcategoria}
                        </td>
                        <td>Bs. {Number(producto.precio).toFixed(2)}</td>
                        <td>{producto.stock}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
}