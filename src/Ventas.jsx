import { useState } from "react";
import { Link } from "react-router-dom";
import "./Estilos.css";

export default function Ventas() {
  const [fecha, setFecha] = useState("");
  const [todas] = useState(() => JSON.parse(localStorage.getItem("ventas")) || []);

  const ventas = fecha ? todas.filter((v) => v.fecha === fecha) : todas;
  const total = ventas.reduce((suma, v) => suma + v.cantidad * v.precio, 0);

  return (
    <div className="bitacora-pagina">
      <header className="bitacora-encabezado">
        <Link to="/" className="carrito-volver">Volver al inicio</Link>
        <h1>Ventas</h1>
      </header>

      <div className="bitacora-contenido">
        <div className="bitacora-herramientas">
          <input
            type="date"
            className="bitacora-filtro"
            value={fecha}
            onChange={(e) => setFecha(e.target.value)}
          />
        </div>

        <div className="bitacora-tabla-contenedor">
          <table className="bitacora-tabla">
            <thead>
              <tr>
                <th>Fecha</th>
                <th>Cliente</th>
                <th>Producto</th>
                <th>Cantidad</th>
                <th>Precio</th>
                <th>Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {ventas.map((v) => (
                <tr key={v.id}>
                  <td>{v.fecha}</td>
                  <td>{v.cliente}</td>
                  <td>{v.producto}</td>
                  <td>{v.cantidad}</td>
                  <td>Bs. {v.precio.toFixed(2)}</td>
                  <td>Bs. {(v.cantidad * v.precio).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {ventas.length === 0 && <p className="carrito-vacio">No hay ventas.</p>}
        <h2 className="carrito-titulo-seccion">Total vendido: Bs. {total.toFixed(2)}</h2>
      </div>
    </div>
  );
}