import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// Isso "monta" o componente <App /> dentro da <div id="root">
// que está no index.html. É o ponto de partida de toda a aplicação.
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
