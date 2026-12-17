import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaClipboardList,
  FaArrowLeft,
  FaSearch,
  FaFileDownload,
} from 'react-icons/fa';
import './Estilos.css';

const tiposEvento = [
  { valor: 'todos', texto: 'Todos los eventos' },
  { valor: 'exito', texto: 'Inicios de sesión' },
  { valor: 'fallido', texto: 'Intentos fallidos' },
  { valor: 'bloqueo', texto: 'Bloqueos' },
  { valor: 'cierre', texto: 'Cierres de sesión' },
  { valor: 'registro', texto: 'Registros' },
  { valor: 'contrasena', texto: 'Cambios de contraseña' },
];

export default function Bitacora({ bitacora }) {
  const [filtroTipo, setFiltroTipo] = useState('todos');
  const [busqueda, setBusqueda] = useState('');

  const eventosFiltrados = bitacora.filter((evento) => {
    const coincideTipo = filtroTipo === 'todos' || evento.tipo === filtroTipo;
    const coincideCorreo = evento.correo
      .toLowerCase()
      .includes(busqueda.trim().toLowerCase());
    return coincideTipo && coincideCorreo;
  });

  const formatearFecha = (fechaIso) => {
    return new Date(fechaIso).toLocaleString('es-BO');
  };

  const textoResultado = (tipo) => {
    if (tipo === 'fallido') return 'Fallido';
    if (tipo === 'bloqueo') return 'Bloqueado';
    return 'Correcto';
  };

  const exportarCSV = () => {
    const encabezado = 'Fecha,Correo,Acción,Resultado';
    const filas = eventosFiltrados.map(
      (e) =>
        '"' + formatearFecha(e.fecha) + '","' + e.correo + '","' + e.accion + '","' + textoResultado(e.tipo) + '"'
    );
    const contenido = '\uFEFF' + [encabezado, ...filas].join('\n');

    const archivo = new Blob([contenido], { type: 'text/csv;charset=utf-8;' });
    const enlace = document.createElement('a');
    enlace.href = URL.createObjectURL(archivo);
    enlace.download = 'bitacora_accesos.csv';
    enlace.click();
    URL.revokeObjectURL(enlace.href);
  };

  const totalExitosos = bitacora.filter((e) => e.tipo === 'exito').length;
  const totalFallidos = bitacora.filter((e) => e.tipo === 'fallido').length;
  const totalBloqueos = bitacora.filter((e) => e.tipo === 'bloqueo').length;

  return (
    <div className="bitacora-pagina">
      <header className="bitacora-encabezado">
        <Link to="/" className="carrito-volver">
          <FaArrowLeft /> Volver al inicio
        </Link>
        <h1>
          <FaClipboardList /> Bitácora de accesos
        </h1>
      </header>

      <div className="bitacora-contenido">
        {/* Tarjetas resumen */}
        <div className="bitacora-resumen">
          <div className="bitacora-tarjeta">
            <strong>{totalExitosos}</strong>
            <span>Inicios de sesión</span>
          </div>
          <div className="bitacora-tarjeta">
            <strong>{totalFallidos}</strong>
            <span>Intentos fallidos</span>
          </div>
          <div className="bitacora-tarjeta">
            <strong>{totalBloqueos}</strong>
            <span>Cuentas bloqueadas</span>
          </div>
        </div>

        {/* Herramientas */}
        <div className="bitacora-herramientas">
          <div className="bitacora-buscador">
            <FaSearch />
            <input
              type="text"
              placeholder="Buscar por correo..."
              value={busqueda}
              onChange={(evento) => setBusqueda(evento.target.value)}
            />
          </div>

          <select
            className="bitacora-filtro"
            value={filtroTipo}
            onChange={(evento) => setFiltroTipo(evento.target.value)}
          >
            {tiposEvento.map((tipo) => (
              <option key={tipo.valor} value={tipo.valor}>
                {tipo.texto}
              </option>
            ))}
          </select>

          <button
            type="button"
            className="bitacora-exportar"
            onClick={exportarCSV}
            disabled={eventosFiltrados.length === 0}
          >
            <FaFileDownload /> Exportar CSV
          </button>
        </div>

        {/* Tabla */}
        <div className="bitacora-tabla-contenedor">
          <table className="bitacora-tabla">
            <thead>
              <tr>
                <th>Fecha y hora</th>
                <th>Correo</th>
                <th>Acción</th>
                <th>Resultado</th>
              </tr>
            </thead>
            <tbody>
              {eventosFiltrados.length === 0 ? (
                <tr>
                  <td colSpan="4" className="bitacora-vacia">
                    No hay eventos para mostrar.
                  </td>
                </tr>
              ) : (
                eventosFiltrados.map((evento) => (
                  <tr key={evento.id}>
                    <td>{formatearFecha(evento.fecha)}</td>
                    <td>{evento.correo}</td>
                    <td>{evento.accion}</td>
                    <td>
                      <span className={'bitacora-etiqueta etiqueta-' + evento.tipo}>
                        {textoResultado(evento.tipo)}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}