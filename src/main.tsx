import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import { BlogPostRoute, BlogRoute } from './routes/blogRoutes'

function render() {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </StrictMode>,
  )
}

// Im Blog bleibt das vorgerenderte HTML stehen, bis der Blog-Code da ist.
// Schlägt das Vorladen fehl, lädt die Route ihn selbst nach. Kein `await` auf
// oberster Ebene: Die Blog-Chunks importieren diesen Einstieg und würden warten.
if (window.location.pathname.startsWith('/blog')) {
  Promise.all([BlogRoute.preload(), BlogPostRoute.preload()]).then(render, render)
} else {
  render()
}
