import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import { ConsentProvider } from './consent/ConsentProvider'
import { BlogPostRoute, BlogRoute } from './routes/blogRoutes'
import { ThemeProvider } from './theme/ThemeProvider'

function render() {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <BrowserRouter>
        <ThemeProvider>
          <ConsentProvider>
            <App />
          </ConsentProvider>
        </ThemeProvider>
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
