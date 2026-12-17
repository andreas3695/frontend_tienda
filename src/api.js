
const API_URL = import.meta.env.VITE_API_URL;

// Obtener productos
export async function obtenerProductos() {
  const respuesta = await fetch(API_URL + '/productos');

  if (!respuesta.ok) {
    throw new Error('Error al obtener los productos');
  }

  const datos = await respuesta.json();
  return datos;
}

// Obtener cupones del usuario
export async function obtenerMisCupones(token) {
  const respuesta = await fetch(API_URL + '/cupones/mis-cupones', {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  const datos = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error(datos.mensaje || 'Error al obtener tus cupones');
  }

  return datos;
}

// Aplicar un cupon
export async function validarCupon(token, codigo) {
  const respuesta = await fetch(API_URL + '/cupones/validar', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({ codigo })
  });

  const datos = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error(datos.mensaje || 'Cupón no válido');
  }

  return datos;
}
