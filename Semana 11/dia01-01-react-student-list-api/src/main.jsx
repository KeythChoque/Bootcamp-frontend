import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  //<StrictMode> una herramienta que tiene react para ver si esta bien
    <App />
  //</StrictMode>,
)
