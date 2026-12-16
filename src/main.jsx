import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router'
import { AuthProvider } from './auth/context/AuthProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
     <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
/*
<BrowserRouter> actúa como un componente proveedor de contexto (Provider). 
Al envolver toda la aplicación, permite que cualquier componente hijo pueda acceder a la 
información de la URL actual y navegar entre rutas sin recargar la página.
*/