import React from 'react'
import ReactDOM from 'react-dom/client'
import { App } from './App.jsx'
import Provider from './contexto/Provider.jsx'
import './styles/pages/main.css'
import './styles/components/botones.css'
import './styles/components/inputs.css'
import './styles/notification/notificaciones.css'
import './styles/globals/colors.css'
import './styles/components/titulos.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
      <Provider>
        <App /> 
      </Provider>
  </React.StrictMode>,
)
