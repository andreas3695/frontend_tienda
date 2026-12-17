import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  FaShoppingCart,
  FaTshirt,
  FaTrash,
  FaPlus,
  FaMinus,
  FaTag,
  FaArrowLeft,
  FaCheckCircle,
} from 'react-icons/fa';
import { productosPrueba } from './datosPrueba.js';
import VentanaCupones from './VentanaCupones.jsx';
import './Estilos.css';

const cuponesValidos = [
  { codigo: 'SVR10', porcentaje: 10 },
  { codigo: 'DEPORTE20', porcentaje: 20 },
];

export default function MiCarrito({
  usuario,
  carrito,
  alAgregar,
  alCambiarCantidad,
  alQuitar,
  alVaciar,
}) {
  const [codigoCupon, setCodigoCupon] = useState('');
  const [porcentajeDescuento, setPorcentajeDescuento] = useState(0);
  const [mensajeCupon, setMensajeCupon] = useState('');
  const [compraRealizada, setCompraRealizada] = useState(false);
  const [ventanaAbierta, setVentanaAbierta] = useState(false);

  const navegar = useNavigate();

  const subtotal = carrito.reduce(
    (suma, producto) => suma + producto.precio * producto.cantidad,
    0
  );
  const montoDescuento = (subtotal * porcentajeDescuento) / 100;
  const total = subtotal - montoDescuento;

  const aplicarCupon = () => {
    const cuponEncontrado = cuponesValidos.find(
      (c) => c.codigo === codigoCupon.trim().toUpperCase()
    );

    if (!cuponEncontrado) {
      setPorcentajeDescuento(0);
      setMensajeCupon('Cupón no válido');
      return;
    }

    setPorcentajeDescuento(cuponEncontrado.porcentaje);
    setMensajeCupon('Cupón aplicado: ' + cuponEncontrado.porcentaje + '% de descuento');
  };

  const finalizarCompra = () => {
    if (!usuario) {
      navegar('/login');
      return;
    }

    const hoy = new Date();
    const anio = hoy.getFullYear();
    const mes = String(hoy.getMonth() + 1).padStart(2, '0');
    const dia = String(hoy.getDate()).padStart(2, '0');
    const fecha = anio + '-' + mes + '-' + dia;

    const ventasGuardadas = JSON.parse(localStorage.getItem('ventas')) || [];

    const ventasNuevas = carrito.map((producto) => {
      const precioConDescuento =
        producto.precio - (producto.precio * porcentajeDescuento) / 100;

      return {
        id: Date.now() + '-' + producto.id,
        fecha: fecha,
        cliente: usuario.correo,
        producto: producto.nombre,
        cantidad: producto.cantidad,
        precio: precioConDescuento,
      };
    });

    localStorage.setItem('ventas', JSON.stringify(ventasGuardadas.concat(ventasNuevas)));

    alVaciar();
    setPorcentajeDescuento(0);
    setCodigoCupon('');
    setMensajeCupon('');
    setCompraRealizada(true);
  };

  return (
    <div className="carrito-pagina">
      <header className="carrito-encabezado">
        <Link to="/" className="carrito-volver">
          <FaArrowLeft /> Volver al inicio
        </Link>
        <h1>
          <FaShoppingCart /> Mi Carrito
        </h1>
      </header>

      <div className="carrito-contenido">
        {compraRealizada && (
          <div className="carrito-exito">
            <FaCheckCircle /> ¡Gracias por tu compra! Tu pedido fue registrado.
          </div>
        )}

        {carrito.length === 0 ? (
          <p className="carrito-vacio">Tu carrito está vacío. Agrega productos abajo.</p>
        ) : (
          <div className="carrito-rejilla">
            {/* LISTA DE PRODUCTOS */}
            <div className="carrito-lista">
              {carrito.map((producto) => (
                <div key={producto.id} className="carrito-fila">
                  <FaTshirt className="carrito-icono-producto" />

                  <div className="carrito-datos">
                    <h3>{producto.nombre}</h3>
                    <p>{producto.categoria}</p>
                    <span>Bs. {producto.precio.toFixed(2)}</span>
                  </div>

                  <div className="carrito-cantidad">
                    <button
                      type="button"
                      onClick={() => alCambiarCantidad(producto.id, producto.cantidad - 1)}
                    >
                      <FaMinus />
                    </button>
                    <strong>{producto.cantidad}</strong>
                    <button
                      type="button"
                      onClick={() => alCambiarCantidad(producto.id, producto.cantidad + 1)}
                    >
                      <FaPlus />
                    </button>
                  </div>

                  <div className="carrito-subtotal-fila">
                    Bs. {(producto.precio * producto.cantidad).toFixed(2)}
                  </div>

                  <button
                    type="button"
                    className="carrito-boton-quitar"
                    onClick={() => alQuitar(producto.id)}
                    title="Quitar del carrito"
                  >
                    <FaTrash />
                  </button>
                </div>
              ))}
            </div>

            {/* RESUMEN */}
            <aside className="carrito-resumen">
              <h2>Resumen</h2>

              <div className="carrito-linea">
                <span>Subtotal</span>
                <span>Bs. {subtotal.toFixed(2)}</span>
              </div>

              <div className="carrito-cupon">
                <div className="carrito-cupon-campo">
                  <FaTag />
                  <input
                    type="text"
                    placeholder="Código de cupón"
                    value={codigoCupon}
                    onChange={(evento) => setCodigoCupon(evento.target.value)}
                  />
                  <button type="button" onClick={aplicarCupon}>
                    Aplicar
                  </button>
                </div>
                {mensajeCupon && <small>{mensajeCupon}</small>}

                <button
                  type="button"
                  onClick={() => {
                    setVentanaAbierta(true);
                  }}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#f4511e',
                    textDecoration: 'underline',
                    cursor: 'pointer',
                    marginTop: '8px',
                  }}
                >
                  Ver cupones disponibles
                </button>
              </div>

              {porcentajeDescuento > 0 && (
                <div className="carrito-linea carrito-descuento">
                  <span>Descuento ({porcentajeDescuento}%)</span>
                  <span>- Bs. {montoDescuento.toFixed(2)}</span>
                </div>
              )}

              <div className="carrito-linea carrito-total">
                <span>Total</span>
                <span>Bs. {total.toFixed(2)}</span>
              </div>

              <button
                type="button"
                className="boton-ingresar carrito-boton-comprar"
                onClick={finalizarCompra}
              >
                {usuario ? 'Finalizar compra' : 'Inicia sesión para comprar'}
              </button>

              <button type="button" className="carrito-boton-vaciar" onClick={alVaciar}>
                Vaciar carrito
              </button>
            </aside>
          </div>
        )}

        {/* PRODUCTOS PARA AGREGAR */}
        <h2 className="carrito-titulo-seccion">Agrega productos</h2>
        <div className="carrito-productos">
          {productosPrueba.map((producto) => (
            <div key={producto.id} className="carrito-tarjeta-producto">
              <FaTshirt className="carrito-icono-grande" />
              <h3>{producto.nombre}</h3>
              <p>{producto.categoria}</p>
              <strong>Bs. {producto.precio.toFixed(2)}</strong>
              <button type="button" onClick={() => alAgregar(producto)}>
                <FaPlus /> Agregar
              </button>
            </div>
          ))}
        </div>
      </div>

      <VentanaCupones
        abierta={ventanaAbierta}
        cerrar={() => {
          setVentanaAbierta(false);
        }}
        elegirCupon={setCodigoCupon}
      />
    </div>
  );
}