import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { ThefootyzoneApp } from './ThefootyzoneApp'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThefootyzoneApp />
  </StrictMode>,
)
