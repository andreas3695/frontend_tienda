import React, { useState, useEffect, useCallback } from "react";
import { Link, useSearchParams } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";

import {
  FaArrowLeft,
  FaSearch,
  FaShoppingCart,
  FaPlus,
  FaTshirt,
  FaHardHat,
  FaShoePrints,
  FaCheck,
  FaEdit,
  FaTrash,
  FaTimes,
} from "react-icons/fa";

import { subcategorias } from "./datosPrueba.js";
import "./Estilos.css";
import MiniCarrito from "./MiniCarrito.jsx";
import { obtenerProductos } from "./api.js";

const API = import.meta.env.VITE_API_URL || "";
const fotoURL = (foto) => `${API}/fotos/${foto}`;

const formularioVacio = {
  nombre: "",
  tipo: "futbol",
  precio: "",
  marca: "",
  temporada: "",
  material: "",
  publico: "",
  stock: 0,
  foto: "",
};

export default function Catalogo({
  usuario,
  carrito,
  alAgregar,
  alCambiarCantidad,
  alQuitar,
  cantidadCarrito,
}) {
  const [parametros, setParametros] = useSearchParams();

  const [busqueda, setBusqueda] = useState("");
  const [orden, setOrden] = useState("ninguno");
  const [agregadoId, setAgregadoId] = useState(null);

  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  const [modalAbierto, setModalAbierto] = useState(false);
  const [modoEdicion, setModoEdicion] = useState(false);
  const [productoSeleccionado, setProductoSeleccionado] = useState(null);
  const [form, setForm] = useState(formularioVacio);
  const [guardando, setGuardando] = useState(false);
  const [errores, setErrores] = useState({});
  const esPersonal = ["administrador", "admin", "empleado"].includes(String(usuario?.rol || "").toLowerCase());

  const usuarioGuardado = (() => {
    try {
      return JSON.parse(localStorage.getItem("usuario") || "null");
    } catch {
      return null;
    }
  })();

  const rolActual = usuario?.rol || usuarioGuardado?.rol;
  const esAdministrador =
    String(rolActual || "").trim().toLowerCase() === "administrador";

  const obtenerConfiguracion = () => {
    const token = localStorage.getItem("token");
    return {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
  };

  const cargarProductos = useCallback(async () => {
    try {
      setCargando(true);
      setError("");

      const datos = await obtenerProductos();
      setProductos(Array.isArray(datos) ? datos : []);
    } catch (err) {
      console.error(err);
      setError("No se pudieron cargar los productos");
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    cargarProductos();
  }, [cargarProductos]);

  const subcategoriaActiva = parametros.get("sub") || "todas";
  const categoriaActiva = parametros.get("cat") || "todas";

  const cambiarCategoria = (categoria) => {
    if (categoria === "todas") {
      setParametros({});
    } else {
      setParametros({ cat: categoria });
    }
  };

  const cambiarSubcategoria = (sub) => {
    if (sub === "todas") {
      setParametros(
        categoriaActiva === "todas" ? {} : { cat: categoriaActiva }
      );
      return;
    }

    const datos = subcategorias.find((s) => s.valor === sub);
    const siguienteCat = datos?.categoria || categoriaActiva;

    if (siguienteCat && siguienteCat !== "todas") {
      setParametros({ cat: siguienteCat, sub });
    } else {
      setParametros({ sub });
    }
  };

  const subcategoriasVisibles = subcategorias.filter(
    (s) =>
      s.valor === "todas" ||
      categoriaActiva === "todas" ||
      s.categoria === categoriaActiva
  );

  const productosFiltrados = productos
    .filter((producto) => {
      const coincideCategoria =
        categoriaActiva === "todas" || producto.categoria === categoriaActiva;

      const coincideSub =
        subcategoriaActiva === "todas" ||
        producto.subcategoria === subcategoriaActiva;

      const coincideBusqueda = producto.nombre
        ?.toLowerCase()
        .includes(busqueda.trim().toLowerCase());

      return coincideCategoria && coincideSub && coincideBusqueda;
    })
    .sort((a, b) => {
      if (orden === "menor") return Number(a.precio) - Number(b.precio);
      if (orden === "mayor") return Number(b.precio) - Number(a.precio);
      return 0;
    });

  const obtenerIcono = (producto) => {
    if (producto.subcategoria === "calzado") return <FaShoePrints />;
    if (producto.categoria === "Ropa de Trabajo") return <FaHardHat />;
    return <FaTshirt />;
  };

  const agregarProducto = (producto) => {
    alAgregar(producto);
    setAgregadoId(producto.id);

    setTimeout(() => {
      setAgregadoId((actual) => (actual === producto.id ? null : actual));
    }, 1200);
  };

  const abrirAgregar = () => {
    setModoEdicion(false);
    setProductoSeleccionado(null);
    setForm(formularioVacio);
    setErrores({});
    setModalAbierto(true);
  };

  const abrirEditar = (producto) => {
    setModoEdicion(true);
    setErrores({});
    setProductoSeleccionado(producto);

    setForm({
      nombre: producto.nombre || "",
      tipo: producto.subcategoria || "futbol",
      precio: producto.precio ?? "",
      marca: producto.marca || "",
      temporada: producto.temporada || "",
      material: producto.material || "",
      publico: producto.publico || "",
      stock: producto.stock ?? 0,
      foto: producto.imagen || producto.foto || "",
    });

    setModalAbierto(true);
  };

  const cambiosInput = (evento) => {
    const { name, value } = evento.target;
    setForm((anterior) => ({
      ...anterior,
      [name]: value,
    }));
    setErrores((anterior) => ({ ...anterior, [name]: "" }));
  };

  const guardarProducto = async (evento) => {
    evento.preventDefault();

    setErrores({});

    try {
      setGuardando(true);

      const fotoLimpia = form.foto.trim();
      const datos = {
        ...form,
        foto: fotoLimpia,
        imagen: fotoLimpia,
      };

      if (modoEdicion && productoSeleccionado) {
        await axios.patch(
          `${API}/productos/${productoSeleccionado.id}`,
          datos,
          obtenerConfiguracion()
        );
      } else {
        await axios.post(`${API}/productos`, datos, obtenerConfiguracion());
      }

      setModalAbierto(false);

      await Swal.fire({
        title: modoEdicion ? "¡Producto actualizado!" : "¡Producto agregado!",
        icon: "success",
      });

      await cargarProductos();
    } catch (err) {
      console.error(err);

      if (err.response?.data?.errores) {
        setErrores(err.response.data.errores);
        return;
      }

      Swal.fire({
        title: "Error",
        text:
          err.response?.data?.mensaje || "No se pudo guardar el producto.",
        icon: "error",
      });
    } finally {
      setGuardando(false);
    }
  };

  const eliminarProducto = async (producto) => {
    const confirmacion = await Swal.fire({
      title: "¿Eliminar producto?",
      text: `¿Deseas quitar "${producto.nombre}" del catálogo?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    });

    if (!confirmacion.isConfirmed) return;

    try {
      await axios.delete(
        `${API}/productos/${producto.id}`,
        obtenerConfiguracion()
      );

      await Swal.fire({
        title: "Producto eliminado",
        text: "El producto ya no aparecerá en el catálogo.",
        icon: "success",
      });

      await cargarProductos();
    } catch (err) {
      console.error(err);

      Swal.fire({
        title: "Error",
        text:
          err.response?.data?.mensaje || "No se pudo eliminar el producto.",
        icon: "error",
      });
    }
  };

  return (
    <div className="catalogo-pagina">
      <header className="catalogo-encabezado">
        <div className="catalogo-encabezado-fila">
          <Link to="/" className="carrito-volver">
            <FaArrowLeft /> Volver al inicio
          </Link>

          <Link to="/carrito" className="catalogo-boton-carrito">
            <FaShoppingCart /> Mi Carrito
            <span className="inicio-contador">{cantidadCarrito}</span>
          </Link>
        </div>

        <h1>{esPersonal ? "Productos" : "Catálogo"}</h1>
      </header>

      <div className={esPersonal ? "" : "catalogo-con-carrito"}>
      <div className="catalogo-contenido">
        <div className="catalogo-herramientas">
          <div className="bitacora-buscador">
            <FaSearch />
            <input
              type="text"
              placeholder="Buscar producto..."
              value={busqueda}
              onChange={(evento) => setBusqueda(evento.target.value)}
            />
          </div>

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

        {esAdministrador && (
          <div style={{ margin: "20px 0" }}>
            <button
              type="button"
              onClick={abrirAgregar}
              style={{
                background: "#15803d",
                color: "white",
                padding: "12px 22px",
                borderRadius: "10px",
                border: "none",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              <FaPlus /> Agregar producto
            </button>
          </div>
        )}

        <div className="catalogo-chips">
          {["todas", "Ropa Deportiva", "Ropa de Trabajo"].map((categoria) => (
            <button
              key={categoria}
              type="button"
              className={
                categoriaActiva === categoria
                  ? "catalogo-chip chip-activo"
                  : "catalogo-chip"
              }
              onClick={() => cambiarCategoria(categoria)}
            >
              {categoria === "todas" ? "Todos" : categoria}
            </button>
          ))}
        </div>

        <div className="catalogo-chips catalogo-chips-sub">
          {subcategoriasVisibles.map((sub) => (
            <button
              key={sub.valor}
              type="button"
              className={
                subcategoriaActiva === sub.valor
                  ? "catalogo-chip chip-activo"
                  : "catalogo-chip"
              }
              onClick={() => cambiarSubcategoria(sub.valor)}
            >
              {sub.texto}
            </button>
          ))}
        </div>

        {cargando ? (
          <p className="carrito-vacio">Cargando productos...</p>
        ) : error ? (
          <p className="carrito-vacio">{error}</p>
        ) : (
          <>
            <p className="catalogo-conteo">
              {productosFiltrados.length} producto(s) encontrado(s)
            </p>

            {productosFiltrados.length === 0 ? (
              <p className="carrito-vacio">
                No se encontraron productos con esos filtros.
              </p>
            ) : (
              <div className="catalogo-rejilla">
                {productosFiltrados.map((producto) => {
                  const sinStock = Number(producto.stock) === 0;
                  const imagenUrl = producto.imagen || producto.foto;

                  return (
                    <div key={producto.id} className="catalogo-tarjeta">
                      <div className="catalogo-imagen">
                        {imagenUrl ? (
                          <img src={fotoURL(imagenUrl)} alt={producto.nombre} />
                        ) : (
                          obtenerIcono(producto)
                        )}
                      </div>

                      <span className="catalogo-categoria">
                        {producto.categoria}
                      </span>

                      <h3>{producto.nombre}</h3>

                      <strong className="catalogo-precio">
                        Bs. {Number(producto.precio).toFixed(2)}
                      </strong>

                      {sinStock ? (
                        <span className="catalogo-agotado">Agotado</span>
                      ) : (
                        <small className="catalogo-stock">
                          {producto.stock <= 8
                            ? `Quedan pocas unidades (${producto.stock})`
                            : "Disponible"}
                        </small>
                      )}

                      {!esPersonal && (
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
                      )}

                      {esAdministrador && (
                        <div
                          style={{
                            display: "flex",
                            gap: "8px",
                            marginTop: "10px",
                          }}
                        >
                          <button
                            type="button"
                            onClick={() => abrirEditar(producto)}
                            style={{
                              flex: 1,
                              background: "#2563eb",
                              color: "white",
                              border: "none",
                              borderRadius: "8px",
                              padding: "10px",
                              cursor: "pointer",
                            }}
                          >
                            <FaEdit /> Editar
                          </button>

                          <button
                            type="button"
                            onClick={() => eliminarProducto(producto)}
                            style={{
                              flex: 1,
                              background: "#dc2626",
                              color: "white",
                              border: "none",
                              borderRadius: "8px",
                              padding: "10px",
                              cursor: "pointer",
                            }}
                          >
                            <FaTrash /> Eliminar
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </>
        )}
      </div>

      {!esPersonal && <MiniCarrito carrito={carrito} alCambiarCantidad={alCambiarCantidad} alQuitar={alQuitar} />}
      </div>

      {modalAbierto && esAdministrador && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.55)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 9999,
            padding: "15px",
          }}
        >
          <form
            noValidate
            onSubmit={guardarProducto}
            style={{
              background: "white",
              width: "100%",
              maxWidth: "500px",
              maxHeight: "90vh",
              overflowY: "auto",
              borderRadius: "18px",
              padding: "25px",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <h2>{modoEdicion ? "Editar producto" : "Nuevo producto"}</h2>

              <button
                type="button"
                onClick={() => setModalAbierto(false)}
                style={{
                  border: "none",
                  background: "none",
                  fontSize: "22px",
                  cursor: "pointer",
                }}
              >
                <FaTimes />
              </button>
            </div>

            <label>Nombre del producto</label>
            <input
              name="nombre"
              value={form.nombre}
              onChange={cambiosInput}
              style={estiloInput}
            />
            {errores.nombre && <small className="error-campo">{errores.nombre}</small>}

            <label>Subcategoría</label>
            <select
              name="tipo"
              value={form.tipo}
              onChange={cambiosInput}
              style={estiloInput}
            >
              <option value="futbol">Fútbol</option>
              <option value="gym">Gimnasio</option>
              <option value="calzado">Calzado</option>
              <option value="overoles">Overoles</option>
              <option value="seguridad">Seguridad</option>
            </select>
            {errores.tipo && <small className="error-campo">{errores.tipo}</small>}

            <label>Precio (Bs.)</label>
            <input
              name="precio"
              type="number"
              min="0.01"
              step="0.01"
              value={form.precio}
              onChange={cambiosInput}
              style={estiloInput}
            />
            {errores.precio && <small className="error-campo">{errores.precio}</small>}

            <label>Marca</label>
            <input
              name="marca"
              value={form.marca}
              onChange={cambiosInput}
              style={estiloInput}
            />
            {errores.marca && <small className="error-campo">{errores.marca}</small>}

            <label>Temporada</label>
            <input
              name="temporada"
              value={form.temporada}
              onChange={cambiosInput}
              style={estiloInput}
            />
            {errores.temporada && <small className="error-campo">{errores.temporada}</small>}

            <label>Material</label>
            <input
              name="material"
              value={form.material}
              onChange={cambiosInput}
              style={estiloInput}
            />
            {errores.material && <small className="error-campo">{errores.material}</small>}

            <label>Público</label>
            <select name="publico" value={form.publico} onChange={cambiosInput} style={estiloInput}>
              <option value="">Selecciona...</option>
              <option>Dama</option>
              <option>Varón</option>
              <option>Unisex</option>
            </select>
            {errores.publico && <small className="error-campo">{errores.publico}</small>}

            <label>Stock</label>
            <input
              name="stock"
              type="number"
              min="0"
              value={form.stock}
              onChange={cambiosInput}
              style={estiloInput}
            />
            {errores.stock && <small className="error-campo">{errores.stock}</small>}

            <label>URL de imagen</label>
            <input
              name="foto"
              value={form.foto}
              onChange={cambiosInput}
              placeholder="https://..."
              style={estiloInput}
            />

            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: "10px",
                marginTop: "15px",
              }}
            >
              <button
                type="button"
                onClick={() => setModalAbierto(false)}
                style={{
                  padding: "10px 18px",
                  borderRadius: "8px",
                  border: "1px solid #ccc",
                  cursor: "pointer",
                }}
              >
                Cancelar
              </button>

              <button
                type="submit"
                disabled={guardando}
                style={{
                  padding: "10px 18px",
                  borderRadius: "8px",
                  border: "none",
                  background: "#15803d",
                  color: "white",
                  cursor: "pointer",
                }}
              >
                {guardando
                  ? "Guardando..."
                  : modoEdicion
                    ? "Guardar cambios"
                    : "Registrar producto"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

const estiloInput = {
  width: "100%",
  padding: "10px",
  border: "1px solid #ccc",
  borderRadius: "8px",
  outline: "none",
  boxSizing: "border-box",
};
