import React, { useState } from "react";
import axios from "axios";
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaUserPlus,
  FaArrowLeft,
  FaCheckCircle,
  FaTimesCircle,
} from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import "./Estilos.css";

const API = import.meta.env.VITE_API_URL || "";

export default function Registro({ alRegistrarUsuario }) {
  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [correo, setCorreo] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [confirmar, setConfirmar] = useState("");
  const [mostrarContrasena, setMostrarContrasena] = useState(false);
  const [mensajeError, setMensajeError] = useState("");
  const [mensajeExito, setMensajeExito] = useState("");
  const [cargando, setCargando] = useState(false);

  const navegar = useNavigate();

  const requisitos = [
    { texto: "Mínimo 8 caracteres", cumple: contrasena.length >= 8 },
    { texto: "Una letra mayúscula", cumple: /[A-Z]/.test(contrasena) },
    { texto: "Una letra minúscula", cumple: /[a-z]/.test(contrasena) },
    { texto: "Un número", cumple: /[0-9]/.test(contrasena) },
    { texto: "Un símbolo (!@#$%...)", cumple: /[^A-Za-z0-9]/.test(contrasena) },
  ];

  const requisitosCumplidos = requisitos.filter((r) => r.cumple).length;

  let nivelFortaleza = "vacia";
  let textoFortaleza = "";

  if (contrasena.length > 0) {
    if (requisitosCumplidos <= 2) {
      nivelFortaleza = "debil";
      textoFortaleza = "Débil";
    } else if (requisitosCumplidos <= 4) {
      nivelFortaleza = "media";
      textoFortaleza = "Media";
    } else {
      nivelFortaleza = "fuerte";
      textoFortaleza = "Fuerte";
    }
  }

  const manejarRegistro = async (evento) => {
    evento.preventDefault();
    setMensajeError("");
    setMensajeExito("");

    const correoLimpio = correo.trim().toLowerCase();

    if (
      !nombre.trim() ||
      !apellido.trim() ||
      !correoLimpio ||
      !contrasena.trim() ||
      !confirmar.trim()
    ) {
      setMensajeError("Por favor completa todos los campos");
      return;
    }

    if (requisitosCumplidos < 5) {
      setMensajeError("La contraseña no cumple todos los requisitos");
      return;
    }

    if (contrasena !== confirmar) {
      setMensajeError("Las contraseñas no coinciden");
      return;
    }

    setCargando(true);
    try {
      const respuesta = await axios.post(`${API}/autenticacion/registro`, {
        nombre: nombre.trim(),
        apellido: apellido.trim(),
        correo: correoLimpio,
        password: contrasena,
      });

      if (alRegistrarUsuario) {
        alRegistrarUsuario(respuesta.data);
      }

      setMensajeExito("Cuenta creada con éxito. Redirigiendo a iniciar sesión...");
      setTimeout(() => {
        navegar("/login");
      }, 1200);
    } catch (error) {
      if (error.response) {
        const detalle =
          error.response.data?.mensaje ||
          error.response.data?.message ||
          error.response.data?.error ||
          `Error ${error.response.status}`;
        setMensajeError(detalle);
      } else {
        setMensajeError("No se pudo conectar con el servidor");
      }
      console.error("Error en registro:", error);
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="contenedor-login">
      <form className="formulario-login" onSubmit={manejarRegistro}>
        <Link to="/login" className="boton-volver-inicio">
          <FaArrowLeft /> Volver a iniciar sesión
        </Link>

        <FaUserPlus className="icono-principal-login" />
        <h2>Crear cuenta</h2>
        <p className="subtitulo-login">SVR SPORT &amp; WORK</p>

        <label htmlFor="nombre">Nombre</label>
        <div className="campo-con-icono">
          <FaUser className="icono-campo" />
          <input
            id="nombre"
            type="text"
            placeholder="Tu nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />
        </div>

        <label htmlFor="apellido">Apellido</label>
        <div className="campo-con-icono">
          <FaUser className="icono-campo" />
          <input
            id="apellido"
            type="text"
            placeholder="Tu apellido"
            value={apellido}
            onChange={(e) => setApellido(e.target.value)}
          />
        </div>

        <label htmlFor="correo-reg">Correo electrónico</label>
        <div className="campo-con-icono">
          <FaEnvelope className="icono-campo" />
          <input
            id="correo-reg"
            type="email"
            placeholder="correo@ejemplo.com"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
          />
        </div>

        <label htmlFor="pass-reg">Contraseña</label>
        <div className="campo-con-icono">
          <FaLock className="icono-campo" />
          <input
            id="pass-reg"
            type={mostrarContrasena ? "text" : "password"}
            placeholder="Crea una contraseña"
            value={contrasena}
            onChange={(e) => setContrasena(e.target.value)}
          />
          <button
            type="button"
            className="boton-ojo"
            onClick={() => setMostrarContrasena(!mostrarContrasena)}
          >
            {mostrarContrasena ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div>

        {contrasena.length > 0 && (
          <div className="medidor-fortaleza">
            <div className="barra-fortaleza">
              <div className={`relleno-fortaleza ${nivelFortaleza}`}></div>
            </div>
            <span className={`texto-fortaleza ${nivelFortaleza}`}>
              {textoFortaleza}
            </span>
          </div>
        )}

        <ul className="lista-requisitos">
          {requisitos.map((requisito) => (
            <li
              key={requisito.texto}
              className={
                requisito.cumple ? "requisito-cumplido" : "requisito-pendiente"
              }
            >
              {requisito.cumple ? <FaCheckCircle /> : <FaTimesCircle />}
              {requisito.texto}
            </li>
          ))}
        </ul>

        <label htmlFor="conf-reg">Confirmar contraseña</label>
        <div className="campo-con-icono">
          <FaLock className="icono-campo" />
          <input
            id="conf-reg"
            type={mostrarContrasena ? "text" : "password"}
            placeholder="Repite la contraseña"
            value={confirmar}
            onChange={(e) => setConfirmar(e.target.value)}
          />
        </div>

        {mensajeError && <p className="mensaje-error">{mensajeError}</p>}
        {mensajeExito && <p className="mensaje-exito">{mensajeExito}</p>}

        <button type="submit" className="boton-ingresar" disabled={cargando}>
          {cargando ? "Creando cuenta..." : "Crear cuenta"}
        </button>

        <Link to="/login">¿Ya tienes cuenta? Inicia sesión</Link>
      </form>
    </div>
  );
}