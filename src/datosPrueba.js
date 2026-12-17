export const usuariosPrueba = [
  {
    id: 1,
    nombre: 'Administrador',
    correo: 'admin@svr.com',
    contrasena: 'Admin123!',
    rol: 'admin',
  },
  {
    id: 2,
    nombre: 'Cliente de prueba',
    correo: 'cliente@svr.com',
    contrasena: 'Cliente123!',
    rol: 'cliente',
  },
];
export const productosPrueba = [
  { id: 1, nombre: 'Camiseta deportiva Dry-Fit', categoria: 'Ropa Deportiva', subcategoria: 'futbol', precio: 85, stock: 25, imagen: '../public/camiseta.avif' },
  { id: 2, nombre: 'Short de running', categoria: 'Ropa Deportiva', subcategoria: 'futbol', precio: 70, stock: 18 ,imagen: '../public/short.avif'},
  { id: 3, nombre: 'Overol industrial', categoria: 'Ropa de Trabajo', subcategoria: 'overoles', precio: 220, stock: 10 , imagen: '../public/overolindustrial.jpg'},
  { id: 4, nombre: 'Chaleco de seguridad', categoria: 'Ropa de Trabajo', subcategoria: 'seguridad', precio: 95, stock: 30  , imagen: '../public/chaleco.jpg'},
  { id: 5, nombre: 'Conjunto de entrenamiento', categoria: 'Ropa Deportiva', subcategoria: 'gym', precio: 160, stock: 12, imagen: '../public/conjunto.jfif' },
  { id: 6, nombre: 'Polera compresión Gym', categoria: 'Ropa Deportiva', subcategoria: 'gym', precio: 90, stock: 20, imagen: '../public/poleras.jfif' },
  { id: 7, nombre: 'Zapatillas running', categoria: 'Ropa Deportiva', subcategoria: 'calzado', precio: 350, stock: 8 , imagen: '../public/zapatilla.jpg' },
  { id: 8, nombre: 'Botines de fútbol', categoria: 'Ropa Deportiva', subcategoria: 'calzado', precio: 280, stock: 0, imagen: '../public/saloneras.avif' },
  { id: 9, nombre: 'Uniforme de trabajo (camisa y pantalón)', categoria: 'Ropa de Trabajo', subcategoria: 'overoles', precio: 190, stock: 15 , imagen: '../public/uniformetrabajo.webp'},
  { id: 10, nombre: 'Botas de seguridad punta de acero', categoria: 'Ropa de Trabajo', subcategoria: 'seguridad', precio: 310, stock: 6 , imagen: '../public/botaspunta.jfif'},
  { id: 11, nombre: 'Camiseta selección retro', categoria: 'Ropa Deportiva', subcategoria: 'futbol', precio: 120, stock: 14, imagen: '../public/casaca.avif' },
  { id: 12, nombre: 'Calzonetas de fútbol', categoria: 'Ropa Deportiva', subcategoria: 'futbol', precio: 55, stock: 30, imagen: '../public/corto.jfif' },
  { id: 13, nombre: 'Leggings de entrenamiento', categoria: 'Ropa Deportiva', subcategoria: 'gym', precio: 110, stock: 16, imagen: '../public/licras.jpg' },
  { id: 14, nombre: 'Buzo con capucha', categoria: 'Ropa Deportiva', subcategoria: 'gym', precio: 180, stock: 9, imagen: '../public/buzo.jfif' },
  { id: 15, nombre: 'Zapatillas de gimnasio', categoria: 'Ropa Deportiva', subcategoria: 'calzado', precio: 320, stock: 7, imagen: '../public/gim.webp' },
  { id: 16, nombre: 'Overol térmico', categoria: 'Ropa de Trabajo', subcategoria: 'overoles', precio: 260, stock: 11, imagen: '../public/overoltermico.webp' },
  { id: 17, nombre: 'Camisa de trabajo manga larga', categoria: 'Ropa de Trabajo', subcategoria: 'overoles', precio: 130, stock: 22, imagen: '../public/camisadetrabajo.webp' },
  { id: 18, nombre: 'Casco de seguridad', categoria: 'Ropa de Trabajo', subcategoria: 'seguridad', precio: 75, stock: 25, imagen: '../public/casco.webp' },
 { id: 19, nombre: 'Guantes de protección', categoria: 'Ropa de Trabajo', subcategoria: 'seguridad', precio: 40, stock: 40, imagen: '../public/guantes.jfif' },
];

export const subcategorias = [
  { valor: 'todas', texto: 'Todas', categoria: 'todas' },
  { valor: 'futbol', texto: 'Fútbol & Running', categoria: 'Ropa Deportiva' },
  { valor: 'gym', texto: 'Gimnasio & Training', categoria: 'Ropa Deportiva' },
  { valor: 'calzado', texto: 'Calzado Deportivo', categoria: 'Ropa Deportiva' },
  { valor: 'overoles', texto: 'Overoles & Uniformes', categoria: 'Ropa de Trabajo' },
  { valor: 'seguridad', texto: 'Chalecos & Botas', categoria: 'Ropa de Trabajo' },
];
export const infoSubcategorias = {
  futbol: {
    titulo: 'Fútbol & Running',
    categoria: 'Ropa Deportiva',
    descripcion: 'Prendas ligeras y transpirables para correr más rápido y rendir más en la cancha.',
    destacados: ['Tela Dry-Fit', 'Secado rápido', 'Ajuste cómodo'],
  },
  gym: {
    titulo: 'Gimnasio & Training',
    categoria: 'Ropa Deportiva',
    descripcion: 'Ropa flexible y resistente para entrenar fuerte, sin límites de movimiento.',
    destacados: ['Compresión', 'Máxima elasticidad', 'Antiolor'],
  },
  calzado: {
    titulo: 'Calzado Deportivo',
    categoria: 'Ropa Deportiva',
    descripcion: 'Zapatillas y botines con amortiguación y agarre para cada superficie.',
    destacados: ['Amortiguación', 'Buen agarre', 'Livianos'],
  },
  overoles: {
    titulo: 'Overoles & Uniformes',
    categoria: 'Ropa de Trabajo',
    descripcion: 'Uniformes duraderos y cómodos para largas jornadas de trabajo.',
    destacados: ['Tela reforzada', 'Costuras dobles', 'Lavado fácil'],
  },
  seguridad: {
    titulo: 'Chalecos & Botas',
    categoria: 'Ropa de Trabajo',
    descripcion: 'Equipo de protección para trabajar con seguridad en obra e industria.',
    destacados: ['Alta visibilidad', 'Punta de acero', 'Suela antideslizante'],
  },
};
