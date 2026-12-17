import React, { useState } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import {
  FaArrowLeft,
  FaShoppingCart,
  FaPlus,
  FaCheck,
  FaTshirt,
  FaHardHat,
  FaShoePrints,
  FaFutbol,
  FaDumbbell,
  FaShieldAlt,
  FaStar,
} from 'react-icons/fa';
import { productosPrueba, infoSubcategorias } from './datosPrueba.js';
import './Estilos.css';

const iconosSeccion = {
  futbol: <FaFutbol />,
  gym: <FaDumbbell />,
  calzado: <FaShoePrints />,
  overoles: <FaHardHat />,
  seguridad: <FaShieldAlt />,
};

export default function Subcategoria({ alAgregar, cantidadCarrito }) {
  const { sub } = useParams();
  const [orden, setOrden] = useState('ninguno');
  const [agregadoId, setAgregadoId] = useState(null);

  const info = infoSubcategorias[sub];

  // Si escriben una sección que no existe, vuelve al catálogo
  if (!info) {
    return <Navigate to="/catalogo" replace />;
  }

  let productos = productosPrueba.filter((p) => p.subcategoria === sub);

  if (orden === 'menor') {
    productos = [...productos].sort((a, b) => a.precio - b.precio);
  } else if (orden === 'mayor') {
    productos = [...productos].sort((a, b) => b.precio - a.precio);
  }

  const obtenerIcono = (producto) => {
    if (producto.subcategoria === 'calzado') return <FaShoePrints />;
    if (producto.categoria === 'Ropa de Trabajo') return <FaHardHat />;
    return <FaTshirt />;
  };

  const agregarProducto = (producto) => {
    alAgregar(producto);
    setAgregadoId(producto.id);
    setTimeout(() => setAgregadoId(null), 1200);
  };

  const otrasSecciones = Object.keys(infoSubcategorias).filter((clave) => clave !== sub);

  return (
    <div className="catalogo-pagina">
      {/* Barra superior */}
      <div className="subcat-barra">
        <Link to="/catalogo" className="carrito-volver">
          <FaArrowLeft /> Catálogo completo
        </Link>
        <Link to="/carrito" className="catalogo-boton-carrito">
          <FaShoppingCart /> Mi Carrito
          <span className="inicio-contador">{cantidadCarrito}</span>
        </Link>
      </div>

      {/* Portada de la sección */}
      <header className="subcat-portada">
        <div className="subcat-icono">{iconosSeccion[sub]}</div>
        <div>
          <p className="subcat-ruta">
            {info.categoria} / {info.titulo}
          </p>
          <h1>{info.titulo}</h1>
          <p className="subcat-descripcion">{info.descripcion}</p>
          <div className="subcat-destacados">
            {info.destacados.map((dato) => (
              <span key={dato}>
                <FaStar /> {dato}
              </span>
            ))}
          </div>
        </div>
      </header>

      <div className="catalogo-contenido">
        <div className="subcat-herramientas">
          <p className="catalogo-conteo">{productos.length} producto(s) en esta sección</p>
          <select
            className="bitacora-filtro"
            value={orden}
            onChange={(evento) => setOrden(evento.target.value)}
          >
            <option value="ninguno">Ordenar por</option>
            <option value="menor">Precio: menor a mayor</option>
            <option value="mayor">Precio: mayor a menor</option>
          </select>
        </div>

        {productos.length === 0 ? (
          <p className="carrito-vacio">Pronto tendremos productos en esta sección.</p>
        ) : (
          <div className="catalogo-rejilla">
            {productos.map((producto) => {
              const sinStock = producto.stock === 0;
              return (
                <div key={producto.id} className="catalogo-tarjeta">
                  <div className="catalogo-imagen">
                    {producto.imagen ? (
                        <img src={producto.imagen} alt={producto.nombre} />
                    ) : (
                        obtenerIcono(producto)
                    )}
                  </div>
                  <span className="catalogo-categoria">{info.titulo}</span>
                  <h3>{producto.nombre}</h3>
                  <strong className="catalogo-precio">
                    Bs. {producto.precio.toFixed(2)}
                  </strong>

                  {sinStock ? (
                    <span className="catalogo-agotado">Agotado</span>
                  ) : (
                    <small className="catalogo-stock">
                      {producto.stock <= 8
                        ? 'Quedan pocas unidades (' + producto.stock + ')'
                        : 'Disponible'}
                    </small>
                  )}

                  <button
                    type="button"
                    className="catalogo-boton-agregar"
                    disabled={sinStock}
                    onClick={() => agregarProducto(producto)}
                  >
                    {agregadoId === producto.id ? (
                      <>
                        <FaCheck /> Agregado
                      </>
                    ) : (
                      <>
                        <FaPlus /> Agregar al carrito
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {/* Otras secciones */}
        <h2 className="carrito-titulo-seccion">Explora otras secciones</h2>
        <div className="subcat-otras">
          {otrasSecciones.map((clave) => (
            <Link key={clave} to={'/catalogo/' + clave} className="subcat-enlace">
              <span>{iconosSeccion[clave]}</span>
              {infoSubcategorias[clave].titulo}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}