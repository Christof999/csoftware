export type ReferenzId = 'glasermeister' | 'weiss-forst' | 'allinhandwerk' | 'werkbank'

export type Referenz = {
  id: ReferenzId
  name: string
  url: string
  host: string
  image: string
  claim: string
  /** Kurzbeschreibung für die strukturierten Daten (schema.org). */
  description: string
  lead: string
  done: string[]
}

export const REFERENZEN: Referenz[] = [
  {
    id: 'weiss-forst',
    name: 'Weiß Forst',
    url: 'https://weiss-forst.de',
    host: 'weiss-forst.de',
    image: '/referenzen/weiss-forst.jpg',
    claim: 'Website für einen Forstbetrieb mit Holzernte, Waldpflege und Brennholz.',
    description:
      'Website der Weiß Forst GbR in Merkendorf: Holzernte, Waldpflege und Brennholz in Mittelfranken.',
    lead:
      'Die Weiß Forst GbR aus Merkendorf erntet Holz, pflegt und pflanzt Wald, baut Forstzäune und liefert Brennholz. Auf der Website sieht ein Waldbesitzer, was der Betrieb übernimmt, wo er arbeitet und wie er ihn erreicht.',
    done: [
      'Leistungen und Region so benannt, wie Waldbesitzer danach suchen',
      'RAL-Gütezeichen und Familienbetrieb gut sichtbar',
      'Kontakt von jeder Stelle der Seite',
    ],
  },
  {
    id: 'glasermeister',
    name: 'Der Glasermeister',
    url: 'https://www.der-glasermeister.de',
    host: 'der-glasermeister.de',
    image: '/referenzen/glasermeister.jpg',
    claim: 'Website für die Glaserei Patrick Stettner in Merkendorf.',
    description:
      'Website der Glaserei Patrick Stettner in Merkendorf: Duschkabinen, Glastüren, Vordächer, Treppengeländer und Restaurierung.',
    lead:
      'Patrick Stettner fertigt Duschkabinen, Glastüren, Vordächer und Treppengeländer und restauriert antike Fenster. Die Website zeigt seine Arbeiten und bringt Anfragen aus Merkendorf und Umgebung.',
    done: [
      'Jede Leistung mit eigenen Beispielen',
      'Aufbau, mit dem Google die Glaserei dem Ort zuordnet',
      'Kurzer Weg zur Anfrage, am Handy wie am Schreibtisch',
    ],
  },
  {
    id: 'allinhandwerk',
    name: 'All In Handwerk',
    url: 'https://www.allinhandwerk.de',
    host: 'allinhandwerk.de',
    image: '/referenzen/allinhandwerk.jpg',
    claim: 'Web-App, die Bauherren mit einer Anfrage an mehrere Gewerke vermittelt.',
    description:
      'Web-App zur Vermittlung geprüfter Handwerksbetriebe für Bau, Sanierung und Außenanlage.',
    lead:
      'All In Handwerk vermittelt geprüfte Betriebe vom Dach bis zum Garten. Bauherren beschreiben ihr Vorhaben einmal, die Anfrage deckt alle Gewerke ab. Dahinter arbeitet eine Web-App mit Verzeichnis, Regionen und Gewerken.',
    done: [
      'Eigene Seite für Dach, Zimmerer, Sanitär, Elektro und weitere Gewerke',
      'Eine Anfrage für das ganze Bauvorhaben',
      'Technik, die mit neuen Betrieben und Regionen mitwächst',
    ],
  },
  {
    id: 'werkbank',
    name: 'Werkbank',
    url: 'https://werkbank.info/de',
    host: 'werkbank.info',
    image: '/referenzen/werkbank.jpg',
    claim: 'Landingpage für eine Handwerkersoftware mit Beispielen zum Ausprobieren.',
    description:
      'Landingpage der Handwerkersoftware Werkbank: Zeiterfassung per App, Angebote und Rechnungen, Posteingang und KI-Assistent für Handwerk und Bau.',
    lead:
      'Werkbank bündelt Zeiterfassung am Handy, Angebote und Rechnungen im Büro und einen KI-Assistenten. Besucher probieren die Programme direkt auf der Landingpage aus und sehen dort auch die Preise.',
    done: [
      'Bedienbare Beispiele der Programme',
      'Texte, Preise und Fragen vollständig für Google lesbar',
      'Demo-Anfrage auf derselben Seite',
    ],
  },
]
