import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
/*import { Maps } from './Componets/Maps'*/
/*import App from './App'*/ 
/*import { Estados } from './Componets/Estados'*/
/*import { Propiedades } from './Componets/Propiedades'*/
import { Sumar } from './Componets/Sumar'
import { Listanombres } from './Componets/Listanombres'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Listanombres/>
  </StrictMode>
)
