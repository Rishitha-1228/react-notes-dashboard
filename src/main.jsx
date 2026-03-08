import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { NotesProvider } from './NotesContext'

ReactDOM.createRoot(document.getElementById('root')).render(
  <NotesProvider>
    <App />
  </NotesProvider>
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
