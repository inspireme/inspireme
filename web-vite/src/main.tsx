import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// After a new deploy, an open tab still asks for the previous build's page chunks,
// which no longer exist. Reload once to pick up the new build; the time check
// prevents a reload loop if the chunk is missing for another reason.
window.addEventListener('vite:preloadError', (event) => {
  const lastReload = Number(sessionStorage.getItem('chunk-reload-at') ?? 0)
  if (Date.now() - lastReload < 10_000) return
  event.preventDefault()
  sessionStorage.setItem('chunk-reload-at', String(Date.now()))
  window.location.reload()
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
