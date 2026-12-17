import React from "react";
import { Link } from "react-router-dom";
import "./MiniCarrito.css";

export default function MiniCarrito({ carrito, alCambiarCantidad, alQuitar }) {
  const total = carrito.reduce((suma, p) => suma + p.precio * p.cantidad, 0);

  return (
    <aside className="mini-carrito">
      <h2>Tu carrito</h2>
      {carrito.length === 0 ? (
        <p>Aún está vacío. Agrega un producto y aparecerá aquí.</p>
      ) : (
        <>
          <ul>
            {carrito.map((p) => (
              <li key={p.id}>
                <strong>{p.nombre}</strong>
                <span>Bs. {(p.precio * p.cantidad).toFixed(2)}</span>
                <div>
                  <button type="button" aria-label="Restar uno" onClick={() => alCambiarCantidad(p.id, p.cantidad - 1)}>−</button>
                  {p.cantidad}
                  <button type="button" aria-label="Sumar uno" disabled={p.cantidad >= p.stock} onClick={() => alCambiarCantidad(p.id, p.cantidad + 1)}>+</button>
                  <button type="button" onClick={() => alQuitar(p.id)}>Quitar</button>
                </div>
              </li>
            ))}
          </ul>
          <p className="mini-total">Total: Bs. {total.toFixed(2)}</p>
          <Link to="/carrito" className="mini-ir">Ir a pagar</Link>
        </>
      )}
    </aside>
  );
}
