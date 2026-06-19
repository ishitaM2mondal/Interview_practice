import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './App.css'
import App from './App.jsx'
import Ap from '../src/App.js'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Ap />
  </StrictMode>,
)
