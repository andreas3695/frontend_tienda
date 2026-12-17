import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Inicio from "./Inicio.jsx";
import Login from "./Login.jsx";
import Registro from "./Registro.jsx";
import RecuperarContrasena from "./RecuperarContrasena.jsx";
import MiCarrito from "./MiCarrito.jsx";
import Bitacora from "./Bitacora.jsx";
import RutaProtegida from "./RutaProtegida.jsx";
import { usuariosPrueba } from "./datosPrueba.js";
import Catalogo from "./Catalogo.jsx";
import Subcategoria from "./Subcategoria.jsx";
import Reportes from "./reportes.jsx";
import Ventas from "./Ventas";
import Ruleta from "./Ruleta";
import MiCuenta from "./MiCuenta.jsx";
import PanelPersonal from "./PanelPersonal.jsx";
import { Navigate } from "react-router-dom";

const TIEMPO_BLOQUEO_MS = 60 * 1000; // 1 minuto

export default function App() {
  const [usuario, setUsuario] = useState(() => {
    try {
      const guardado = localStorage.getItem("usuario");
      return guardado ? JSON.parse(guardado) : null;
    } catch (error) {
      localStorage.removeItem("usuario");
      return null;
    }
  });

  const [listaUsuarios, setListaUsuarios] = useState(usuariosPrueba);
  const [carrito, setCarrito] = useState([]);
  const [intentosFallidos, setIntentosFallidos] = useState({});
  const [bloqueos, setBloqueos] = useState({});
  const [bitacora, setBitacora] = useState(() => {
    return JSON.parse(localStorage.getItem("bitacora")) || [];
  });

  useEffect(() => {
    localStorage.setItem("bitacora", JSON.stringify(bitacora));
  }, [bitacora]);

  // ----- Bitácora -----
  // tipo: exito | fallido | bloqueo | cierre | registro | contrasena
  const registrarBitacora = (correo, accion, tipo) => {
    const evento = {
      id: Date.now() + Math.random(),
      fecha: new Date().toISOString(),
      correo: correo,
      accion: accion,
      tipo: tipo,
    };

    setBitacora((anterior) => [evento, ...anterior]);
  };

  // ----- Sesión -----
  const iniciarSesion = (usuarioNuevo) => {
    setUsuario(usuarioNuevo);
    localStorage.setItem("usuario", JSON.stringify(usuarioNuevo));

    if (usuarioNuevo.token) {
      localStorage.setItem("token", usuarioNuevo.token);
    }

    registrarBitacora(usuarioNuevo.correo, "Inicio de sesión", "exito");
  };

  const cerrarSesion = () => {
    if (usuario) {
      registrarBitacora(usuario.correo, "Cierre de sesión", "cierre");
    }

    setUsuario(null);
    localStorage.removeItem("usuario");
    localStorage.removeItem("token");
  };

  const actualizarUsuario = (nombre, apellido) => {
    const nuevo = { ...usuario, nombre, apellido };
    setUsuario(nuevo);
    localStorage.setItem("usuario", JSON.stringify(nuevo));
  };

  const registrarUsuario = (usuarioNuevo) => {
    const nuevo = { ...usuarioNuevo, id: listaUsuarios.length + 1 };
    setListaUsuarios([...listaUsuarios, nuevo]);

    registrarBitacora(usuarioNuevo.correo, "Registro de usuario", "registro");
  };

  const cambiarContrasena = (correo, nuevaContrasena) => {
    const listaActualizada = listaUsuarios.map((u) =>
      u.correo === correo ? { ...u, contrasena: nuevaContrasena } : u,
    );

    setListaUsuarios(listaActualizada);
    registrarBitacora(correo, "Cambio de contraseña", "contrasena");
  };

  // ----- Intentos fallidos y bloqueo -----
  const registrarIntentoFallido = (correo) => {
    const intentosActuales = (intentosFallidos[correo] || 0) + 1;

    if (intentosActuales >= 3) {
      setBloqueos({
        ...bloqueos,
        [correo]: Date.now() + TIEMPO_BLOQUEO_MS,
      });

      setIntentosFallidos({ ...intentosFallidos, [correo]: 0 });

      registrarBitacora(correo, "Intento fallido (3 de 3)", "fallido");
      registrarBitacora(
        correo,
        "Cuenta bloqueada por 3 intentos fallidos",
        "bloqueo",
      );
    } else {
      setIntentosFallidos({
        ...intentosFallidos,
        [correo]: intentosActuales,
      });

      registrarBitacora(
        correo,
        "Intento fallido (" + intentosActuales + " de 3)",
        "fallido",
      );
    }
  };

  const reiniciarIntentos = (correo) => {
    setIntentosFallidos({ ...intentosFallidos, [correo]: 0 });
  };

  // ----- Carrito -----
  const agregarAlCarrito = (producto) => {
    const yaExiste = carrito.find((p) => p.id === producto.id);

    if (yaExiste) {
      const carritoActualizado = carrito.map((p) =>
        p.id === producto.id ? { ...p, cantidad: p.cantidad + 1 } : p,
      );

      setCarrito(carritoActualizado);
    } else {
      setCarrito([...carrito, { ...producto, cantidad: 1 }]);
    }
  };

  const quitarDelCarrito = (idProducto) => {
    setCarrito(carrito.filter((p) => p.id !== idProducto));
  };

  const cambiarCantidad = (idProducto, nuevaCantidad) => {
    if (nuevaCantidad < 1) {
      quitarDelCarrito(idProducto);
      return;
    }

    const carritoActualizado = carrito.map((p) =>
      p.id === idProducto ? { ...p, cantidad: nuevaCantidad } : p,
    );

    setCarrito(carritoActualizado);
  };

  const vaciarCarrito = () => {
    setCarrito([]);
  };

  const cantidadCarrito = carrito.reduce((suma, p) => suma + p.cantidad, 0);

  const esPersonal = ["administrador", "admin", "empleado"].includes(String(usuario?.rol || "").toLowerCase());
  const conPanel = (vista) => esPersonal ? <PanelPersonal usuario={usuario} alCerrarSesion={cerrarSesion}>{vista}</PanelPersonal> : vista;
  const soloCliente = (vista) => esPersonal ? <Navigate to="/catalogo" replace /> : vista;

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/cuenta"
          element={soloCliente(
            <RutaProtegida usuario={usuario}>
              <MiCuenta usuario={usuario} alActualizar={actualizarUsuario} />
            </RutaProtegida>
          )}
        />
        <Route
          path="/catalogo/:sub"
          element={soloCliente(
            <Subcategoria
              alAgregar={agregarAlCarrito}
              cantidadCarrito={cantidadCarrito}
            />)}
        />
        <Route
          path="/catalogo"
          element={conPanel(
            <Catalogo
              usuario={usuario}
              carrito={carrito}
              alAgregar={agregarAlCarrito}
              alCambiarCantidad={cambiarCantidad}
              alQuitar={quitarDelCarrito}
              cantidadCarrito={cantidadCarrito}
            />)}
        />
        <Route
          path="/"
          element={soloCliente(
            <Inicio
              usuario={usuario}
              alCerrarSesion={cerrarSesion}
              cantidadCarrito={cantidadCarrito}
            />)}
        />
        <Route
          path="/login"
          element={
            <Login
              alIniciarSesion={iniciarSesion}
              listaUsuarios={listaUsuarios}
              intentosFallidos={intentosFallidos}
              bloqueos={bloqueos}
              alFallar={registrarIntentoFallido}
              alReiniciarIntentos={reiniciarIntentos}
            />
          }
        />
        <Route
          path="/registro"
          element={
            <Registro
              alRegistrarse={registrarUsuario}
              listaUsuarios={listaUsuarios}
            />
          }
        />
        <Route
          path="/recuperar"
          element={
            <RecuperarContrasena
              listaUsuarios={listaUsuarios}
              alCambiarContrasena={cambiarContrasena}
            />
          }
        />
        <Route
          path="/carrito"
          element={soloCliente(
            <MiCarrito
              usuario={usuario}
              carrito={carrito}
              alAgregar={agregarAlCarrito}
              alCambiarCantidad={cambiarCantidad}
              alQuitar={quitarDelCarrito}
              alVaciar={vaciarCarrito}
            />)}
        />
        <Route
          path="/bitacora"
          element={conPanel(
            <RutaProtegida
              usuario={usuario}
              rolesPermitidos={["Administrador", "admin"]}
            >
              <Bitacora bitacora={bitacora} />
            </RutaProtegida>)}
        />
        <Route
          path="/reportes"
          element={conPanel(
            <RutaProtegida
              usuario={usuario}
              rolesPermitidos={["Administrador", "admin"]}
            >
              <Reportes usuario={usuario} />
            </RutaProtegida>)}
        />
        <Route
          path="/ventas"
          element={conPanel(
            <RutaProtegida
              usuario={usuario}
              rolesPermitidos={["Administrador", "admin"]}
            >
              <Ventas />
            </RutaProtegida>)}
        />
        <Route
          path="/ruleta"
          element={soloCliente(
            <RutaProtegida usuario={usuario}>
              <Ruleta usuario={usuario} />
            </RutaProtegida>)}
        />
      </Routes>
    </BrowserRouter>
  );
}
