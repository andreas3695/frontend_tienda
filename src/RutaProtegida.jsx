import React from 'react';
import { Navigate } from 'react-router-dom';

export default function RutaProtegida({ usuario, rolesPermitidos, children }) {
  if (!usuario) {
    return <Navigate to="/login" replace />;
  }

  if (rolesPermitidos && !rolesPermitidos.includes(usuario.rol)) {
    return <Navigate to="/" replace />;
  }

  return children;
}