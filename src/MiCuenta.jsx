import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./Estilos.css";

const API = import.meta.env.VITE_API_URL || "";
const config = () => ({ headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } });
const campos = [
  ["nombre", "Nombre"], ["apellido", "Apellido"], ["correo", "Correo (no se cambia)"],
  ["actual", "Contraseña actual"], ["password", "Contraseña nueva (opcional)"],
];

export default function MiCuenta({ usuario, alActualizar }) {
  const [form, setForm] = useState({ nombre: "", apellido: "", correo: usuario.correo, actual: "", password: "" });
  const [errores, setErrores] = useState({});
  const [mensaje, setMensaje] = useState("");
  const compras = (JSON.parse(localStorage.getItem("ventas")) || []).filter((v) => v.cliente === usuario.correo).reverse();

  useEffect(() => {
    axios.get(`${API}/cuenta`, config())
      .then((r) => setForm((f) => ({ ...f, ...r.data })))
      .catch(() => setMensaje("No se pudieron cargar tus datos. Vuelve a iniciar sesión."));
  }, []);

  const guardar = async (e) => {
    e.preventDefault();
    setErrores({});
    setMensaje("");
    try {
      const r = await axios.patch(`${API}/cuenta`, form, config());
      alActualizar(form.nombre.trim(), form.apellido.trim());
      setForm((f) => ({ ...f, actual: "", password: "" }));
      setMensaje(r.data.mensaje);
    } catch (err) {
      setErrores(err.response?.data?.errores || {});
      if (!err.response?.data?.errores) setMensaje(err.response?.data?.mensaje || "No se pudo guardar.");
    }
  };

  return (
    <div className="bitacora-pagina">
      <header className="bitacora-encabezado">
        <Link to="/" className="carrito-volver">Volver al inicio</Link>
        <h1>Mi cuenta</h1>
      </header>
      <div className="bitacora-contenido">
        <form onSubmit={guardar} noValidate style={{ display: "grid", gap: 8, maxWidth: 420 }}>
          {campos.map(([nombre, texto]) => (
            <label key={nombre} style={{ display: "grid", gap: 4 }}>
              {texto}
              <input
                className="bitacora-filtro"
                type={nombre === "actual" || nombre === "password" ? "password" : "text"}
                readOnly={nombre === "correo"}
                value={form[nombre]}
                onChange={(e) => setForm({ ...form, [nombre]: e.target.value })}
              />
              {errores[nombre] && <small style={{ color: "#b91c1c" }}>{errores[nombre].msg}</small>}
            </label>
          ))}
          <button type="submit" className="bitacora-exportar">Guardar cambios</button>
          {mensaje && <p>{mensaje}</p>}
        </form>

        <h2 className="carrito-titulo-seccion">Mis compras</h2>
        {compras.length === 0 ? (
          <p className="carrito-vacio">Todavía no tienes compras. <Link to="/catalogo">Ver catálogo</Link></p>
        ) : (
          <div className="bitacora-tabla-contenedor">
            <table className="bitacora-tabla">
              <thead><tr><th>Fecha</th><th>Producto</th><th>Cantidad</th><th>Total</th></tr></thead>
              <tbody>
                {compras.map((v) => (
                  <tr key={v.id}><td>{v.fecha}</td><td>{v.producto}</td><td>{v.cantidad}</td><td>Bs. {(v.cantidad * v.precio).toFixed(2)}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
