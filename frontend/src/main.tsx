/*
 * PUNTO DE ENTRADA DEL FRONTEND
 * -----------------------------
 * index.html carga este archivo. Acá React se monta en <div id="root">.
 *   - StrictMode: en desarrollo monta los componentes dos veces para detectar bugs
 *     (por eso los useEffect con fetch tienen la bandera `ignore`).
 *   - BrowserRouter: habilita react-router (las rutas están en App.tsx).
 *   - index.css: Tailwind, fuentes y los colores del tema.
 */
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import {BrowserRouter} from 'react-router'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
    <App />
    </BrowserRouter>
  </StrictMode>,
)
