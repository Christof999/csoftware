import { Link } from 'react-router-dom'
import { Seitenkopf } from '../components/Bausteine'

export function NotFoundPage() {
  return (
    <Seitenkopf titel="Diese Seite gibt es nicht.">
      <p>Vielleicht ist der Link veraltet oder die Adresse hat einen Tippfehler.</p>
      <Link to="/" className="btn-rot">
        Zur Startseite
      </Link>
    </Seitenkopf>
  )
}
