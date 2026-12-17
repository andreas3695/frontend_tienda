import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaUserCircle,
  FaSyncAlt,
  FaShieldAlt,
  FaArrowLeft,
} from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import "./Estilos.css";

const API = import.meta.env.VITE_API_URL || "";
const MAXIMO_INTENTOS = 3;

function generarCaptcha() {
  const primero = Math.floor(Math.random() * 9) + 1;
  const segundo = Math.floor(Math.random() * 9) + 1;
  return { primero, segundo, resultado: primero + segundo };
}

export default function Login({
  alIniciarSesion,
  listaUsuarios,
  intentosFallidos,
  bloqueos,
  alFallar,
  alReiniciarIntentos,
}) {
  const [correo, setCorreo] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [mostrarContrasena, setMostrarContrasena] = useState(false);
  const [mensajeError, setMensajeError] = useState("");
  const [captcha, setCaptcha] = useState(generarCaptcha());
  const [respuestaCaptcha, setRespuestaCaptcha] = useState("");
  const [segundosRestantes, setSegundosRestantes] = useState(0);

  const navegar = useNavigate();

  const correoLimpio = correo.trim().toLowerCase();

  // Cuenta regresiva del bloqueo del correo escrito
  useEffect(() => {
    const calcular = () => {
      const finBloqueo = bloqueos[correoLimpio];
      if (!finBloqueo) {
        setSegundosRestantes(0);
        return;
      }
      const restante = Math.ceil((finBloqueo - Date.now()) / 1000);
      setSegundosRestantes(restante > 0 ? restante : 0);
    };

    calcular();
    const temporizador = setInterval(calcular, 1000);
    return () => clearInterval(temporizador);
  }, [correoLimpio, bloqueos]);

  const estaBloqueado = segundosRestantes > 0;

  const recargarCaptcha = () => {
    setCaptcha(generarCaptcha());
    setRespuestaCaptcha("");
  };

  const manejarEnvio = async (evento) => {
    evento.preventDefault();

    if (correo.trim() === "" || contrasena.trim() === "") {
      setMensajeError("Por favor completa todos los campos");
      return;
    }

    if (estaBloqueado) {
      setMensajeError(
        "Cuenta bloqueada. Intenta de nuevo en " + segundosRestantes + " s",
      );
      return;
    }

    if (respuestaCaptcha.trim() === "") {
      setMensajeError("Resuelve el CAPTCHA");
      return;
    }

    if (Number(respuestaCaptcha) !== captcha.resultado) {
      setMensajeError("El CAPTCHA es incorrecto");
      recargarCaptcha();
      return;
    }

    try {
      const respuesta = await axios.post(`${API}/autenticacion/login`, {
        correo: correoLimpio,
        password: contrasena,
      });

      const datos = respuesta.data;

      if (!datos.token) {
        setMensajeError("El servidor no devolvió el token de sesión");
        return;
      }

      const objetoUsuario = datos.usuario || {
        id_U: datos.id_U,
        nombre: datos.nombre,
        apellido: datos.apellido,
        correo: datos.correo,
        rol: datos.rol,
      };

      localStorage.setItem("token", datos.token);
      localStorage.setItem("usuario", JSON.stringify(objetoUsuario));

      setMensajeError("");
      alReiniciarIntentos(correoLimpio);
      alIniciarSesion({ ...objetoUsuario, token: datos.token });
      navegar("/");
    } catch (error) {
      if (error.response && error.response.status === 401) {
        const intentosActuales = (intentosFallidos[correoLimpio] || 0) + 1;

        alFallar(correoLimpio);

        if (intentosActuales >= MAXIMO_INTENTOS) {
          setMensajeError("Cuenta bloqueada por 3 intentos fallidos");
        } else {
          setMensajeError(
            "Correo o contraseña incorrectos. Te quedan " +
              (MAXIMO_INTENTOS - intentosActuales) +
              " intento(s)",
          );
        }

        recargarCaptcha();
      } else {
        setMensajeError("No se pudo conectar con el servidor");
        console.error(error);
      }
    }
  };

  return (
    <div className="contenedor-login">
      <form className="formulario-login" onSubmit={manejarEnvio}>
        <Link to="/" className="boton-volver-inicio">
          <FaArrowLeft /> Volver al inicio
        </Link>
        <FaUserCircle className="icono-principal-login" />
        <h2>Iniciar sesión</h2>
        <p className="subtitulo-login">SVR SPORT &amp; WORK</p>

        <label htmlFor="correo">Correo electrónico</label>
        <div className="campo-con-icono">
          <FaEnvelope className="icono-campo" />
          <input
            id="correo"
            type="email"
            placeholder="correo@ejemplo.com"
            value={correo}
            onChange={(evento) => setCorreo(evento.target.value)}
          />
        </div>

        <label htmlFor="contrasena">Contraseña</label>
        <div className="campo-con-icono">
          <FaLock className="icono-campo" />
          <input
            id="contrasena"
            type={mostrarContrasena ? "text" : "password"}
            placeholder="Tu contraseña"
            value={contrasena}
            onChange={(evento) => setContrasena(evento.target.value)}
          />
          <button
            type="button"
            className="boton-ojo"
            onClick={() => setMostrarContrasena(!mostrarContrasena)}
          >
            {mostrarContrasena ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div>

        {/* CAPTCHA */}
        <div className="captcha-caja">
          <div className="captcha-titulo">
            <FaShieldAlt /> Verificación
          </div>
          <div className="captcha-fila">
            <span className="captcha-pregunta">
              {captcha.primero} + {captcha.segundo} = ?
            </span>
            <input
              type="number"
              className="captcha-entrada"
              placeholder="Resultado"
              value={respuestaCaptcha}
              onChange={(evento) => setRespuestaCaptcha(evento.target.value)}
            />
            <button
              type="button"
              className="captcha-recargar"
              onClick={recargarCaptcha}
              title="Nuevo CAPTCHA"
            >
              <FaSyncAlt />
            </button>
          </div>
        </div>

        {estaBloqueado && (
          <p className="mensaje-bloqueo">
            Cuenta bloqueada. Intenta de nuevo en {segundosRestantes} s
          </p>
        )}

        {mensajeError && !estaBloqueado && (
          <p className="mensaje-error">{mensajeError}</p>
        )}

        <button
          type="submit"
          className="boton-ingresar"
          disabled={estaBloqueado}
        >
          {estaBloqueado ? "Bloqueado" : "Ingresar"}
        </button>

        <Link to="/recuperar">¿Olvidaste tu contraseña?</Link>
        <Link to="/registro">Crear una cuenta</Link>
      </form>
    </div>
  );
}