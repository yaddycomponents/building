import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { DoomProvider } from './context/DoomContext'
import './App.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* Global state: everything inside can reach Doom with useDoom() */}
    <DoomProvider>
      <App />
    </DoomProvider>
  </React.StrictMode>,
)
