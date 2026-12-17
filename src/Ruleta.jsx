
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Ruleta.css";

const premios = [
  { texto: "5%", descuento: 5, color: "#2563eb" },
  { texto: "10%", descuento: 10, color: "#06b6d4" },
  { texto: "15%", descuento: 15, color: "#1d4ed8" },
  { texto: "20%", descuento: 20, color: "#0e7490" },
  { texto: "25%", descuento: 25, color: "#4338ca" },
  { texto: "Sin premio", descuento: 0, color: "#334155" },
];

const grados = 360 / premios.length;

const fondo = `conic-gradient(${premios
  .map(
    (p, i) =>
      `${p.color} ${i * grados}deg ${(i + 1) * grados}deg`
  )
  .join(", ")})`;

export default function Ruleta({ usuario }) {
  const navegar = useNavigate();

  const [rotacion, setRotacion] = useState(0);
  const [girando, setGirando] = useState(false);
  const [elegido, setElegido] = useState(null);
  const [resultado, setResultado] = useState(null);
  const [yaGiro, setYaGiro] = useState(false);

  const girar = () => {
    if (girando || yaGiro || !usuario) return;

    // Sorteo temporal para probar la animacion.
    // Luego se conectara con el backend.
    const indice = Math.floor(Math.random() * premios.length);

    const centro = indice * grados + grados / 2;

    const ajuste =
      (360 - centro - (rotacion % 360) + 360) % 360;

    setElegido(premios[indice]);
    setResultado(null);
    setGirando(true);

    setRotacion((anterior) => anterior + 1800 + ajuste);
  };

  const terminar = (evento) => {
    if (evento.propertyName !== "transform" || !girando) {
      return;
    }

    setGirando(false);
    setResultado(elegido);
    setYaGiro(true);
  };

  return (
    <div className="ruleta-pagina">
      <div className="ruleta-contenedor">

        {/* BOTON VOLVER AL CARRITO */}
        <button
          type="button"
          className="ruleta-volver"
          onClick={() => navegar("/carrito")}
        >
          ← Volver al carrito
        </button>

        {/* ENCABEZADO */}
        <header className="ruleta-encabezado">
          <div className="ruleta-marca">
            <span className="ruleta-logo">SVR</span>
            <span>SPORT & WORK</span>
          </div>

          <span className="ruleta-etiqueta">
            REWARDS ZONE
          </span>
        </header>

        <div className="ruleta-contenido">

          <span className="ruleta-subtitulo">
            BENEFICIOS EXCLUSIVOS
          </span>

          <h1>
            GIRA <span>Y GANA</span>
          </h1>

          <p className="ruleta-descripcion">
            Prueba tu suerte y consigue descuentos
            especiales para tu próxima compra.
          </p>

          {/* RULETA */}
          <div className="ruleta-area">
            <div className="ruleta-puntero"></div>

            <div
              className="ruleta-disco"
              onTransitionEnd={terminar}
              style={{
                background: fondo,
                transform: `rotate(${rotacion}deg)`,
              }}
            >
              {premios.map((premio, i) => (
                <span
                  key={premio.texto}
                  className="ruleta-premio"
                  style={{
                    transform: `
                      translate(-50%, -50%)
                      rotate(${i * grados + grados / 2}deg)
                      translateY(-110px)
                    `,
                  }}
                >
                  {premio.texto}
                </span>
              ))}

              <div className="ruleta-centro">
                SVR
              </div>
            </div>
          </div>

          {/* BOTON GIRAR */}
          <button
            type="button"
            className="ruleta-boton"
            onClick={girar}
            disabled={girando || yaGiro || !usuario}
          >
            {girando
              ? "⏳ GIRANDO..."
              : yaGiro
                ? "✓ YA UTILIZASTE TU GIRO"
                : !usuario
                  ? "INICIA SESIÓN PARA GIRAR"
                  : "✦ ¡GIRAR RULETA!"}
          </button>

          <p className="ruleta-aviso">
            Una oportunidad por usuario registrado.
          </p>

          {/* RESULTADO */}
          {resultado && (
            <div className="ruleta-resultado">
              <span className="ruleta-resultado-icono">
                {resultado.descuento > 0 ? "🏆" : "✨"}
              </span>

              <h2>
                {resultado.descuento > 0
                  ? "¡FELICIDADES!"
                  : "¡GRACIAS POR PARTICIPAR!"}
              </h2>

              <p>
                {resultado.descuento > 0
                  ? `Ganaste un ${resultado.descuento}% de descuento`
                  : "Esta vez no hubo premio. ¡Sigue explorando SVR!"}
              </p>

              <button
                type="button"
                className="ruleta-volver-resultado"
                onClick={() => navegar("/carrito")}
              >
                Ir a mi carrito →
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
