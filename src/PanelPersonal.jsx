import React from "react";
import { NavLink } from "react-router-dom";
import { FaBoxes, FaChartBar, FaFileAlt, FaClipboardList, FaSignOutAlt } from "react-icons/fa";
import "./Panel.css";

const opciones = [
  { ruta: "/catalogo", texto: "Productos", icono: <FaBoxes /> },
  { ruta: "/ventas", texto: "Ventas", icono: <FaChartBar />, soloAdmin: true },
  { ruta: "/reportes", texto: "Reportes", icono: <FaFileAlt />, soloAdmin: true },
  { ruta: "/bitacora", texto: "Bitácora", icono: <FaClipboardList />, soloAdmin: true },
];

export default function PanelPersonal({ usuario, alCerrarSesion, children }) {
  const esAdmin = ["administrador", "admin"].includes(String(usuario.rol).toLowerCase());

  return (
    <div className="panel">
      <aside className="panel-menu">
        <div className="panel-marca">SVR Sport &amp; Work</div>
        <nav>
          {opciones.filter((o) => esAdmin || !o.soloAdmin).map((o) => (
            <NavLink key={o.ruta} to={o.ruta}>{o.icono} {o.texto}</NavLink>
          ))}
        </nav>
        <div className="panel-usuario">
          <span>{usuario.nombre} ({usuario.rol})</span>
          <button type="button" onClick={alCerrarSesion}><FaSignOutAlt /> Cerrar sesión</button>
        </div>
      </aside>
      <main className="panel-contenido">{children}</main>
    </div>
  );
}
