import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { NoteApp } from './NoteApp'
import 'bootstrap-icons/font/bootstrap-icons.css';


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <NoteApp/>
  </StrictMode>,
)
