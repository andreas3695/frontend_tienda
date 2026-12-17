import React from 'react';

const cupones = [
  { codigo: 'SVR10', descripcion: '10% de descuento' },
  { codigo: 'DEPORTE20', descripcion: '20% de descuento' },
];

const estiloFondo = {
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: 'rgba(0, 0, 0, 0.6)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 1000,
};

const estiloVentana = {
  width: '320px',
  backgroundColor: '#1f223d',
  color: '#e8d5b5',
  borderRadius: '12px',
  padding: '20px',
};

const estiloEncabezado = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '12px',
};

const estiloCerrar = {
  background: 'none',
  border: 'none',
  color: '#e8d5b5',
  fontSize: '24px',
  cursor: 'pointer',
};

const estiloCupon = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  border: '1px solid #e8d5b5',
  borderRadius: '8px',
  padding: '10px',
  marginBottom: '10px',
};

const estiloBotonUsar = {
  backgroundColor: '#f4511e',
  color: 'white',
  border: 'none',
  borderRadius: '8px',
  padding: '8px 14px',
  cursor: 'pointer',
};

export default function VentanaCupones({ abierta, cerrar, elegirCupon }) {
  if (abierta === false) {
    return null;
  }

  return (
    <div style={estiloFondo}>
      <div style={estiloVentana}>
        <div style={estiloEncabezado}>
          <h3>Cupones disponibles</h3>
          <button type="button" style={estiloCerrar} onClick={cerrar}>
            ×
          </button>
        </div>

        {cupones.map((cupon) => {
          return (
            <div key={cupon.codigo} style={estiloCupon}>
              <div>
                <strong style={{ color: '#f4511e' }}>{cupon.codigo}</strong>
                <br />
                <small>{cupon.descripcion}</small>
              </div>
              <button
                type="button"
                style={estiloBotonUsar}
                onClick={() => {
                  elegirCupon(cupon.codigo);
                  cerrar();
                }}
              >
                Usar
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}