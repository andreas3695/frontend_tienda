import { Link, useNavigate } from 'react-router-dom';
import { usuariosPrueba } from './datosPrueba.js';
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './Estilos.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)