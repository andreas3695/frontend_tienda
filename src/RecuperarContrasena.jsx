import React, { useState } from 'react';
import {
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaKey,
  FaCheckCircle,
  FaTimesCircle,
} from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';
import './Estilos.css';
import axios from 'axios';
const API = import.meta.env.VITE_API_URL || "";

export default function RecuperarContrasena({
  listaUsuarios = [],
  alCambiarContrasena,
}) {
  const [paso, setPaso] = useState(1);
  const [correo, setCorreo] = useState('');
  const [codigoGenerado, setCodigoGenerado] = useState('');
  const [codigoIngresado, setCodigoIngresado] = useState('');
  const [nuevaContrasena, setNuevaContrasena] = useState('');
  const [confirmacion, setConfirmacion] = useState('');
  const [mostrarContrasena, setMostrarContrasena] = useState(false);
  const [mensajeError, setMensajeError] = useState('');
  const [mensajeInfo, setMensajeInfo] = useState('');

  const navegar = useNavigate();

  const requisitos = [
    { texto: 'Mínimo 8 caracteres', cumple: nuevaContrasena.length >= 8 },
    { texto: 'Una letra mayúscula', cumple: /[A-Z]/.test(nuevaContrasena) },
    { texto: 'Una letra minúscula', cumple: /[a-z]/.test(nuevaContrasena) },
    { texto: 'Un número', cumple: /[0-9]/.test(nuevaContrasena) },
    { texto: 'Un símbolo (!@#$%...)', cumple: /[^A-Za-z0-9]/.test(nuevaContrasena) },
  ];

  const requisitosCumplidos = requisitos.filter((r) => r.cumple).length;

  let nivelFortaleza = 'vacia';
  let textoFortaleza = '';

  if (nuevaContrasena.length > 0) {
    if (requisitosCumplidos <= 2) {
      nivelFortaleza = 'debil';
      textoFortaleza = 'Débil';
    } else if (requisitosCumplidos <= 4) {
      nivelFortaleza = 'media';
      textoFortaleza = 'Media';
    } else {
      nivelFortaleza = 'fuerte';
      textoFortaleza = 'Fuerte';
    }
  }

  const enviar = async (ruta, datos) => {
    try {
      await axios.post(`${API}/autenticacion/${ruta}`, datos);
      setMensajeError('');
      return true;
    } catch (error) {
      setMensajeError(error.response?.data?.mensaje || 'No se pudo conectar con el servidor');
      return false;
    }
  };

  const enviarCodigo = async (evento) => {
    evento.preventDefault();
    if (await enviar('recuperar', { correo })) {
      setMensajeInfo('Revisa tu correo, también en spam.');
      setPaso(2);
    }
  };

  const verificarCodigo = async (evento) => {
    evento.preventDefault();
    if (await enviar('verificar-codigo', { correo, codigo: codigoIngresado.trim() })) setPaso(3);
  };

  const guardarContrasena = async (evento) => {
    evento.preventDefault();
    if (requisitosCumplidos < 5) return setMensajeError('La contraseña no cumple todos los requisitos');
    if (nuevaContrasena !== confirmacion) return setMensajeError('Las contraseñas no coinciden');
    if (await enviar('cambiar-contrasena', { correo, codigo: codigoIngresado.trim(), password: nuevaContrasena })) {
      alCambiarContrasena?.(correo, nuevaContrasena);
      navegar('/login');
    }
  };

  return (
    <div className="contenedor-login">
      <div className="formulario-login">
        <FaKey className="icono-principal-login" />
        <h2>Recuperar contraseña</h2>
        <p className="subtitulo-login">PASO {paso} DE 3</p>

        {/* ===== PASO 1 ===== */}
        {paso === 1 && (
          <form onSubmit={enviarCodigo} className="formulario-interno">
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

            {mensajeError && <p className="mensaje-error">{mensajeError}</p>}

            <button type="submit" className="boton-ingresar">
              Enviar código
            </button>
          </form>
        )}

        {/* ===== PASO 2 ===== */}
        {paso === 2 && (
          <form onSubmit={verificarCodigo} className="formulario-interno">
            {mensajeInfo && <p className="mensaje-info">{mensajeInfo}</p>}

            <label htmlFor="codigo">Código de 6 dígitos</label>
            <div className="campo-con-icono">
              <FaKey className="icono-campo" />
              <input
                id="codigo"
                type="text"
                maxLength="6"
                placeholder="000000"
                value={codigoIngresado}
                onChange={(evento) => setCodigoIngresado(evento.target.value)}
              />
            </div>

            {mensajeError && <p className="mensaje-error">{mensajeError}</p>}

            <button type="submit" className="boton-ingresar">
              Verificar código
            </button>
          </form>
        )}

        {/* ===== PASO 3 ===== */}
        {paso === 3 && (
          <form onSubmit={guardarContrasena} className="formulario-interno">
            <label htmlFor="nueva">Nueva contraseña</label>
            <div className="campo-con-icono">
              <FaLock className="icono-campo" />
              <input
                id="nueva"
                type={mostrarContrasena ? 'text' : 'password'}
                placeholder="Crea una contraseña"
                value={nuevaContrasena}
                onChange={(evento) => setNuevaContrasena(evento.target.value)}
              />
              <button
                type="button"
                className="boton-ojo"
                onClick={() => setMostrarContrasena(!mostrarContrasena)}
              >
                {mostrarContrasena ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>

            {nuevaContrasena.length > 0 && (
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
                    requisito.cumple ? 'requisito-cumplido' : 'requisito-pendiente'
                  }
                >
                  {requisito.cumple ? <FaCheckCircle /> : <FaTimesCircle />}
                  {requisito.texto}
                </li>
              ))}
            </ul>

            <label htmlFor="confirmar">Confirmar contraseña</label>
            <div className="campo-con-icono">
              <FaLock className="icono-campo" />
              <input
                id="confirmar"
                type={mostrarContrasena ? 'text' : 'password'}
                placeholder="Repite la contraseña"
                value={confirmacion}
                onChange={(evento) => setConfirmacion(evento.target.value)}
              />
            </div>

            {mensajeError && <p className="mensaje-error">{mensajeError}</p>}

            <button type="submit" className="boton-ingresar">
              Guardar contraseña
            </button>
          </form>
        )}

        <Link to="/login">Volver a iniciar sesión</Link>
      </div>
    </div>
  );
}