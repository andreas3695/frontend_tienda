import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaBars, FaTimes, FaShoppingCart, FaUserCircle, FaSignOutAlt, FaSignInAlt, FaChevronDown,
  FaBoxes, FaChartBar, FaFacebookF, FaInstagram, FaWhatsapp, FaTiktok, FaEnvelope, FaClipboardList,
  FaPhoneAlt, FaRunning, FaHardHat, FaTruck, FaMapMarkerAlt, FaClock, FaPlus,
  FaMinus, FaUsers, FaHandshake, FaStar, FaTshirt, FaQuestionCircle, FaShieldAlt, FaMedal,
} from "react-icons/fa";
import "./Estilos.css";
const preguntasFrecuentes = [
  {
    pregunta: "¿Hacen envíos a todo el país?",
    respuesta:
      "Sí, enviamos a las principales ciudades de Bolivia. El costo y el tiempo dependen de tu ubicación y se confirman al finalizar la compra.",
  },
  {
    pregunta: "¿Qué formas de pago aceptan?",
    respuesta:
      "Aceptamos transferencia bancaria, pago por QR y efectivo contra entrega en zonas habilitadas.",
  },
  {
    pregunta: "¿Puedo cambiar una prenda si no me queda?",
    respuesta:
      "Sí. Tienes 7 días desde la entrega para solicitar un cambio de talla, siempre que la prenda no esté usada y conserve su etiqueta.",
  },
  {
    pregunta: "¿Cómo uso un cupón de descuento?",
    respuesta:
      'En tu carrito escribe el código en el campo "Código de cupón" y pulsa Aplicar. Por ejemplo, prueba con SVR10.',
  },
  {
    pregunta: "¿Hacen pedidos al por mayor para empresas?",
    respuesta:
      "Sí, ofrecemos precios especiales en uniformes y ropa de trabajo para empresas. Escríbenos por WhatsApp para cotizar.",
  },
];
// Pon aquí la ruta de tu foto, por ejemplo '/sobrenosotros.jpg'.
// Si la dejas vacía, se muestra un icono en su lugar.
const imagenSobreNosotros = "../public/icono.jpg";
const valoresSVR = [
  {
    titulo: "Calidad",
    texto: "Telas resistentes y costuras reforzadas, pensadas para durar.",
    icono: <FaMedal />,
  },
  {
    titulo: "Compromiso",
    texto: "Atención cercana antes, durante y después de tu compra.",
    icono: <FaHandshake />,
  },
  {
    titulo: "Variedad",
    texto: "Desde la cancha hasta la obra, tenemos lo que necesitas.",
    icono: <FaTshirt />,
  },
];

const cifrasSVR = [
  { numero: "+500", texto: "Clientes felices" },
  { numero: "+100", texto: "Productos" },
  { numero: "5", texto: "Años de experiencia" },
];
export default function Inicio({ usuario, alCerrarSesion, cantidadCarrito }) {
  const [catalogoAbierto, setCatalogoAbierto] = useState(false);
  const [menuAbierto, setMenuAbierto] = useState(false);

  // Verificación de si el usuario ingresado es Administrador
  const esAdministrador = usuario?.rol === "admin" || usuario?.rol === "Administrador";

  const [preguntaAbierta, setPreguntaAbierta] = useState(null);

  const alternarPregunta = (posicion) => {
    setPreguntaAbierta(preguntaAbierta === posicion ? null : posicion);
  };

  return (
    <>
      {/* ================= BARRA DE NAVEGACIÓN ================= */}
      <nav className="inicio-navegacion">
        <div className="inicio-navegacion-superior">
          <Link to="/" className="inicio-logo">SVR <span>SPORT &amp; WORK</span></Link>
          <div className="inicio-zona-usuario">
            {usuario ? (
              <>
                <span className="inicio-nombre-usuario"><FaUserCircle /> {usuario.nombre}</span>
                <button type="button" className="inicio-boton-salir" onClick={alCerrarSesion}><FaSignOutAlt /> Salir</button>
              </>
            ) : (
              <Link to="/login" className="inicio-boton-ingresar"><FaSignInAlt /> Iniciar sesión</Link>
            )}
            <button type="button" className="inicio-hamburguesa" aria-label="Menú" onClick={() => setMenuAbierto(!menuAbierto)}>
              {menuAbierto ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>

        {/* MENÚS */}
        <div className={`inicio-barra-menu ${menuAbierto ? "abierto" : ""}`} onClick={() => setMenuAbierto(false)}>
          {/* Catálogo con submenú */}
          <div
            className="inicio-elemento-menu"
            onMouseEnter={() => setCatalogoAbierto(true)}
            onMouseLeave={() => setCatalogoAbierto(false)}
          >
            <Link to="/catalogo" className="inicio-enlace-menu">
              Catálogo <FaChevronDown className="inicio-flecha" />
            </Link>
            {catalogoAbierto && (
              <div className="inicio-desplegable">
                <div className="inicio-titulo-desplegable">Ropa Deportiva</div>
                <Link to="/catalogo?cat=Ropa Deportiva&sub=futbol">
                  Fútbol &amp; Running
                </Link>
                <Link to="/catalogo?cat=Ropa Deportiva&sub=gym">
                  Gimnasio &amp; Training
                </Link>
                <Link to="/catalogo?cat=Ropa Deportiva&sub=calzado">
                  Calzado Deportivo
                </Link>

                <div className="inicio-divisor"></div>

                <div className="inicio-titulo-desplegable">Ropa de Trabajo</div>
                <Link to="/catalogo?cat=Ropa de Trabajo&sub=overoles">
                  Overoles &amp; Uniformes
                </Link>
                <Link to="/catalogo?cat=Ropa de Trabajo&sub=seguridad">
                  Chalecos &amp; Botas
                </Link>
              </div>
            )}
          </div>

          {/* Mi carrito */}

          <Link to="/carrito" className="inicio-enlace-menu">
            <FaShoppingCart /> Mi Carrito
            <span className="inicio-contador">{cantidadCarrito}</span>
          </Link>

          {/* Ruleta */}
          <Link to="/ruleta" className="inicio-enlace-menu">
            <FaStar /> Ruleta
          </Link>

          {/* Ventas (solo administrador) */}
          {esAdministrador && (
            <Link
              to="/ventas"
              className="inicio-enlace-menu inicio-enlace-admin"
            >
              <FaChartBar /> Ventas
            </Link>
          )}

          {/* Solo administrador */}
          {esAdministrador && (
            <a
              href="#inventario"
              className="inicio-enlace-menu inicio-enlace-admin"
            >
              <FaBoxes /> Inventario
            </a>
          )}

          {esAdministrador && <Link to="/reportes" className="inicio-enlace-menu inicio-enlace-admin">Reportes & Registros</Link>}
          {esAdministrador && (
            <Link
              to="/bitacora"
              className="inicio-enlace-menu inicio-enlace-admin"
            >
              <FaClipboardList /> Bitácora
            </Link>
          )}

          {/* Mi cuenta */}
          {usuario ? (
            <Link to="/cuenta" className="inicio-enlace-menu">
              <FaUserCircle /> Mi Cuenta
            </Link>
          ) : (
            <Link to="/login" className="inicio-enlace-menu">
              <FaUserCircle /> Mi Cuenta
            </Link>
          )}
        </div>
      </nav>

      {/* ================= PORTADA ================= */}
      <header className="inicio-portada">
        <div className="inicio-portada-contenido">
          <p className="inicio-etiqueta">BIENVENIDOS/AS A NUESTRA TIENDA</p>
          <h1>
            Rendimiento para tu <span>entrenamiento</span> y resistencia para tu{" "}
            <span>trabajo</span>
          </h1>
          <p className="inicio-portada-texto">
            Aqui encontraras ropa para ir a tu trabajo y para actividades
            fisicas , donde nostros pensamos en tu comodidad.
          </p>
          <div className="inicio-portada-botones">
            <Link to="/catalogo" className="inicio-boton-principal">
              Ver catálogo
            </Link>
            <Link
              to="/catalogo?cat=Ropa de Trabajo"
              className="inicio-boton-secundario"
            >
              Ropa de trabajo
            </Link>
          </div>
        </div>
      </header>
      {/* ================= SOBRE NOSOTROS ================= */}
      <section className="inicio-nosotros">
        <div className="inicio-nosotros-contenido">
          <div className="inicio-nosotros-imagen">
            {imagenSobreNosotros ? (
              <img src={imagenSobreNosotros} alt="Equipo de SVR Sport & Work" />
            ) : (
              <div className="inicio-nosotros-icono">
                <FaUsers />
              </div>
            )}
          </div>

          <div className="inicio-nosotros-texto">
            <p className="inicio-etiqueta">SOBRE NOSOTROS</p>
            <h2>Vestimos tu esfuerzo, en la cancha y en el trabajo</h2>
            <p>
              SVR Sport &amp; Work nació con una idea simple: que todas las
              personas puedan encontrar ropa de calidad, ya sea para entrenar o
              para su jornada laboral. Combinamos comodidad, resistencia y buen
              precio para que rindas al máximo cada día.
            </p>
            <p>
              Hoy trabajamos con deportistas, equipos y empresas, ofreciendo
              prendas deportivas, uniformes y equipo de seguridad con atención
              personalizada.
            </p>

            <div className="inicio-cifras">
              {cifrasSVR.map((cifra) => (
                <div key={cifra.texto} className="inicio-cifra">
                  <strong>{cifra.numero}</strong>
                  <span>{cifra.texto}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="inicio-valores">
          {valoresSVR.map((valor) => (
            <div key={valor.titulo} className="inicio-valor">
              <div className="inicio-valor-icono">{valor.icono}</div>
              <h3>{valor.titulo}</h3>
              <p>{valor.texto}</p>
            </div>
          ))}
        </div>
      </section>
      {/* ================= PREGUNTAS FRECUENTES ================= */}
      <section className="inicio-faq">
        <h2 className="inicio-titulo-seccion">
          <FaQuestionCircle className="inicio-faq-icono-titulo" /> Preguntas
          frecuentes
        </h2>

        <div className="inicio-faq-lista">
          {preguntasFrecuentes.map((item, posicion) => (
            <div
              key={item.pregunta}
              className={
                preguntaAbierta === posicion
                  ? "inicio-faq-item inicio-faq-abierto"
                  : "inicio-faq-item"
              }
            >
              <button
                type="button"
                className="inicio-faq-pregunta"
                onClick={() => alternarPregunta(posicion)}
              >
                <span>{item.pregunta}</span>
                {preguntaAbierta === posicion ? <FaMinus /> : <FaPlus />}
              </button>

              {preguntaAbierta === posicion && (
                <p className="inicio-faq-respuesta">{item.respuesta}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ================= CONTACTO Y UBICACIÓN ================= */}
      <section className="inicio-contacto">
        <h2 className="inicio-titulo-seccion inicio-titulo-claro">
          Visítanos o escríbenos
        </h2>

        <div className="inicio-contacto-rejilla">
          <div className="inicio-contacto-datos">
            <div className="inicio-contacto-fila">
              <FaMapMarkerAlt />
              <div>
                <h4>Dirección</h4>
                <p>Av. Camacho #1234, Zona Central, La Paz, Bolivia</p>
              </div>
            </div>

            <div className="inicio-contacto-fila">
              <FaClock />
              <div>
                <h4>Horarios de atención</h4>
                <p>Lunes a viernes: 9:00 a 19:00</p>
                <p>Sábados: 9:00 a 14:00</p>
              </div>
            </div>

            <div className="inicio-contacto-fila">
              <FaPhoneAlt />
              <div>
                <h4>Teléfono</h4>
                <p>+591 74026303</p>
              </div>
            </div>

            <div className="inicio-contacto-fila">
              <FaEnvelope />
              <div>
                <h4>Correo</h4>
                <p>tiendavirtual517@gmail.com</p>
              </div>
            </div>

            <a
              href="https://wa.me/59174026303?text=Hola%20SVR%2C%20quisiera%20más%20información"
              target="_blank"
              rel="noreferrer"
              className="inicio-boton-whatsapp"
            >
              <FaWhatsapp /> Escribir por WhatsApp
            </a>
          </div>

          <div className="inicio-mapa">
            <iframe
              title="Ubicación de SVR Sport & Work"
              src="https://www.google.com/maps?q=Av.+Camacho,+La+Paz,+Bolivia&output=embed"
              loading="lazy"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </section>
      {/* ================= CATEGORÍAS ================= */}
      <section className="inicio-seccion">
        <h2 className="inicio-titulo-seccion">Compra por categoría</h2>

        <div className="inicio-rejilla-categorias">
          <Link
            to="/catalogo?cat=Ropa%20Deportiva"
            className="inicio-tarjeta-categoria"
          >
            <FaRunning className="inicio-icono-categoria" />
            <h3>Ropa Deportiva</h3>
            <p>Fútbol, running, gimnasio y calzado deportivo.</p>
          </Link>

          <Link
            to="/catalogo?cat=Ropa%20de%20Trabajo"
            className="inicio-tarjeta-categoria"
          >
            <FaHardHat className="inicio-icono-categoria" />
            <h3>Ropa de Trabajo</h3>
            <p>Overoles, uniformes, chalecos y botas de seguridad.</p>
          </Link>
        </div>
      </section>

      {/* ================= BENEFICIOS ================= */}
      <section className="inicio-beneficios">
        <div className="inicio-beneficio">
          <FaTruck />
          <div>
            <h4>Envíos rápidos</h4>
            <p>Recibe tu pedido donde estés.</p>
          </div>
        </div>
        <div className="inicio-beneficio">
          <FaShieldAlt />
          <div>
            <h4>Compra segura</h4>
            <p>Tus datos siempre protegidos.</p>
          </div>
        </div>
        <div className="inicio-beneficio">
          <FaMedal />
          <div>
            <h4>Calidad garantizada</h4>
            <p>Prendas pensadas para durar.</p>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="inicio-pie">
        <div className="inicio-pie-contenido">
          <div className="inicio-pie-columna">
            <h4 className="inicio-pie-logo">
              SVR <span>SPORT &amp; WORK</span>
            </h4>
            <p>
              Te traemos lo mejor en ropa deportiva y de trabajo, con calidad y
              estilo para cada ocasión.
            </p>
          </div>

          <div className="inicio-pie-columna">
            <h5>Contacto</h5>
            <p>
              <FaEnvelope /> tiendavirtual517@gmail.com
            </p>
            <p>
              <FaPhoneAlt /> +591 74026303
            </p>
          </div>

          <div className="inicio-pie-columna">
            <h5>Síguenos</h5>
            <div className="inicio-redes">
              <a href="#" title="Facebook">
                <FaFacebookF />
              </a>
              <a href="#" title="Instagram">
                <FaInstagram />
              </a>
              <a href="#" title="WhatsApp">
                <FaWhatsapp />
              </a>
              <a href="#" title="TikTok">
                <FaTiktok />
              </a>
            </div>
          </div>
        </div>

        <div className="inicio-pie-derechos">
          <small>© 2026 | Elaborado por: Equipo dinamita</small>
        </div>
      </footer>
    </>
  );
}
