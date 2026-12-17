import React from 'react';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

export default function BotonReporteVentas() {
  const descargarPDF = () => {
    const ventas = JSON.parse(localStorage.getItem('ventas')) || [];

    if (ventas.length === 0) {
      alert('Todavía no hay ventas registradas.');
      return;
    }

    const documento = new jsPDF();
    let total = 0;

    const filas = ventas.map((venta) => {
      const subtotal = Number(venta.precio) * Number(venta.cantidad);
      total = total + subtotal;

      return [
        venta.fecha,
        venta.cliente,
        venta.producto,
        venta.cantidad,
        'Bs. ' + Number(venta.precio).toFixed(2),
        'Bs. ' + subtotal.toFixed(2),
      ];
    });

    documento.setFontSize(16);
    documento.text('SVR Sport & Work - Reporte de ventas', 14, 18);

    documento.setFontSize(10);
    documento.text('Fecha de emisión: ' + new Date().toLocaleDateString('es-BO'), 14, 26);

    autoTable(documento, {
      startY: 32,
      head: [['Fecha', 'Cliente', 'Producto', 'Cantidad', 'Precio', 'Subtotal']],
      body: filas,
      foot: [['', '', '', '', 'Total', 'Bs. ' + total.toFixed(2)]],
      showFoot: 'lastPage',
      headStyles: { fillColor: [31, 34, 61] },
      footStyles: { fillColor: [244, 81, 30] },
    });

    documento.save('reporte-ventas.pdf');
  };

  return (
    <button
      type="button"
      onClick={descargarPDF}
      style={{
        backgroundColor: '#f4511e',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        padding: '12px 20px',
        cursor: 'pointer',
      }}
    >
      Descargar PDF de ventas
    </button>
  );
}