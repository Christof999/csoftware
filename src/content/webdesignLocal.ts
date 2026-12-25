import type { ReferenzId } from './referenzen'

export type WebdesignLocalPage = {
  path: `/${string}`
  place: string
  breadcrumb: string
  h1: string
  metaTitle: string
  metaDescription: string
  lead: string
  projekt: ReferenzId
  areaServedType: 'City' | 'AdministrativeArea'
  sections: { heading: string; paragraphs: string[] }[]
  pointsHeading: string
  points: string[]
  faqs: { q: string; a: string }[]
}

export const WEBDESIGN_LOCAL_PAGES: WebdesignLocalPage[] = [
  {
    path: '/webdesign-ansbach',
    place: 'Ansbach',
    breadcrumb: 'Webdesign Ansbach',
    h1: 'Webdesign in Ansbach',
    metaTitle: 'Webdesign Ansbach: Website und lokale SEO | SØRGEL-design',
    metaDescription:
      'Websites für Handwerk und Betriebe in Ansbach und im Landkreis. Entworfen, gebaut und betreut von Christof Sörgel aus Merkendorf. Erstgespräch kostenlos.',
    lead: 'Ihre Kunden suchen bei Google nach Gewerk und Ort. Ihre Website nennt beides klar und führt auf dem Handy direkt zum Anruf.',
    projekt: 'glasermeister',
    areaServedType: 'City',
    sections: [
      {
        heading: 'So findet man Ihren Betrieb in Ansbach',
        paragraphs: [
          'Jede Leistung bekommt eine eigene Seite, benannt in den Worten Ihrer Kunden. Name, Adresse und Telefonnummer lauten auf der Website, im Impressum und im Google-Unternehmensprofil gleich.',
          'So kann Google Ihren Betrieb einer Suche wie „Maler Ansbach“ zuordnen.',
        ],
      },
      {
        heading: 'Für Handwerk, Praxis, Büro und Handel',
        paragraphs: [
          'Je spezieller Ihr Angebot ist, desto genauer muss die Website es benennen. Wer Duschkabinen baut, braucht eine Seite über Duschkabinen. Unter „Glasarbeiten aller Art“ sucht niemand.',
          'Ihre Website bringt kaum Anfragen? Dann prüfen wir zuerst Aufbau, Texte und Google-Profil. Häufig zeigt das Profil noch eine alte Adresse oder die Texte passen nicht mehr zum Angebot.',
        ],
      },
      {
        heading: 'Beispiele aus dem Landkreis',
        paragraphs: [
          'Die Glaserei Patrick Stettner und die Weiß Forst GbR sitzen beide in Merkendorf im Landkreis Ansbach. Ihre Websites sind online, Sie können sie direkt öffnen.',
          'Auch für Sie entsteht eine eigene Gestaltung, die zu Ihrem Betrieb passt.',
        ],
      },
      {
        heading: 'Ihr Ansprechpartner sitzt in Merkendorf',
        paragraphs: [
          'Das erste Gespräch findet bei Ihnen, in Ansbach oder online statt. Danach sprechen Sie direkt mit Christof Sörgel, der Ihre Website baut.',
        ],
      },
    ],
    pointsHeading: 'Das kann Ihre Website am ersten Tag',
    points: [
      'Leistungen in den Worten Ihrer Kunden erklären',
      'Anruf und Anfrage mit einem Tipp auslösen',
      'Schnell laden, auch im Mobilfunknetz',
      'Google für jede Leistung eine eigene Adresse geben',
    ],
    faqs: [
      {
        q: 'Was kostet Webdesign in Ansbach?',
        a: 'Eine klar abgegrenzte Unternehmenswebsite liegt meist im unteren bis mittleren vierstelligen Bereich. Landingpages kosten weniger, Verzeichnisse und Web-Apps mehr. Im Erstgespräch trennen wir, was zum Start nötig ist und was später dazukommen kann.',
      },
      {
        q: 'Kommen Sie für das Gespräch nach Ansbach?',
        a: 'Ja. Merkendorf liegt im selben Landkreis. Aufbau, Texte und Korrekturen besprechen wir danach meist am Bildschirm, das spart Ihnen Zeit.',
      },
      {
        q: 'Reicht ein Baukasten für meinen Betrieb?',
        a: 'Für eine einfache Ankündigung oft ja. Wenn Kunden Sie über Gewerk und Ort finden sollen, brauchen Sie eigene Seiten für Ihre Leistungen, kurze Ladezeiten und Texte, die nur zu Ihrem Betrieb passen. Damit stoßen viele Vorlagen an Grenzen.',
      },
    ],
  },
  {
    path: '/webdesign-merkendorf',
    place: 'Merkendorf',
    breadcrumb: 'Webdesign Merkendorf',
    h1: 'Webdesign aus Merkendorf',
    metaTitle: 'Webdesign Merkendorf: Websites aus dem Ort | SØRGEL-design',
    metaDescription:
      'Webdesign in Merkendorf: Christof Sörgel baut Websites für Betriebe im Ort, zum Beispiel für die Glaserei Stettner und die Weiß Forst GbR.',
    lead: 'SØRGEL-design sitzt in Heglau. Zwei Betriebe aus Merkendorf haben ihre Website schon von hier: eine Glaserei und ein Forstbetrieb.',
    projekt: 'weiss-forst',
    areaServedType: 'City',
    sections: [
      {
        heading: 'Gebaut im selben Ort',
        paragraphs: [
          'Wer anruft, erreicht Christof Sörgel. Er kennt Ihre Website, weil er sie gebaut hat. Für ein Gespräch kommt er bei Ihnen im Betrieb vorbei.',
        ],
      },
      {
        heading: 'Was auf die Website Ihres Betriebs gehört',
        paragraphs: [
          'Welches Gewerk, welches Gebiet, wie läuft eine Anfrage? Diese drei Antworten stehen ganz oben. Einen Forstbetrieb sucht man anders als eine Glaserei, deshalb bekommt jeder Betrieb seinen eigenen Aufbau.',
          'Viele Kunden rufen von unterwegs an. Der Knopf zum Anrufen ist deshalb auf jeder Seite sofort sichtbar.',
        ],
      },
      {
        heading: 'Kunden aus dem ganzen Landkreis',
        paragraphs: [
          'Ihre Aufträge kommen auch aus Ansbach, Wolframs-Eschenbach oder Ornbau. Die Website nennt den Sitz in Merkendorf und die Orte, in denen Sie arbeiten. So taucht Ihr Betrieb auch bei Suchen aus der Nachbarschaft auf.',
          'Anzeigen, ein Buchungssystem oder eine kleine App lassen sich später auf derselben Technik ergänzen.',
        ],
      },
    ],
    pointsHeading: 'Ihre Vorteile vor Ort',
    points: [
      'Ein Ansprechpartner in Heglau, erreichbar am Telefon',
      'Zwei Websites aus Merkendorf zum Anschauen',
      'Gespräche direkt in Ihrem Betrieb',
      'Texte, die Ihre Arbeit richtig beschreiben',
    ],
    faqs: [
      {
        q: 'Wo sitzt SØRGEL-design?',
        a: 'In Heglau 32, 91732 Merkendorf. Christof Sörgel ist Inhaber und Ihr Ansprechpartner.',
      },
      {
        q: 'Welche Websites aus Merkendorf kann ich ansehen?',
        a: 'der-glasermeister.de von Patrick Stettner und weiss-forst.de von der Weiß Forst GbR. Beide Betriebe sitzen in Merkendorf.',
      },
      {
        q: 'Lohnt sich eine Website für einen kleinen Betrieb?',
        a: 'Ja, wenn neue Kunden Sie über Google oder Maps finden sollen. Der erste Schritt ist oft ein gepflegtes Google-Unternehmensprofil. Die Website erklärt dann ausführlich, was Sie anbieten, und nimmt die Anfrage an.',
      },
    ],
  },
  {
    path: '/webdesign-gunzenhausen',
    place: 'Gunzenhausen',
    breadcrumb: 'Webdesign Gunzenhausen',
    h1: 'Webdesign und SEO in Gunzenhausen',
    metaTitle: 'Webdesign und SEO in Gunzenhausen | SØRGEL-design',
    metaDescription:
      'Websites und lokale SEO für Handwerk, Handel und Gastgeber in Gunzenhausen und am Altmühlsee. Persönlich betreut aus dem nahen Merkendorf.',
    lead: 'Für Handwerker, Händler und Gastgeber am Altmühlsee. Ihre Website erscheint bei Suchen mit Ort und führt am Handy schnell zur Anfrage.',
    projekt: 'allinhandwerk',
    areaServedType: 'City',
    sections: [
      {
        heading: 'Was lokale SEO in Gunzenhausen bedeutet',
        paragraphs: [
          'Wer „Dachdecker Gunzenhausen“ eingibt, will meist bald anrufen. Damit Ihr Betrieb erscheint, bekommt jede Leistung eine eigene Seite. Der Ort steht in Titel und Text, die Adresse stimmt mit dem Google-Unternehmensprofil überein.',
          'Ihre Website ist einige Jahre alt? Dann prüfen wir, ob ihr Aufbau noch zu den heutigen Suchen passt.',
        ],
      },
      {
        heading: 'Für Handwerk und Handel',
        paragraphs: [
          'Handwerksbetriebe gewinnen Anfragen aus der Stadt und aus Orten wie Muhr am See, Gnotzheim, Theilenhofen und Absberg. Läden in der Altstadt zeigen Sortiment und Öffnungszeiten, bevor jemand losfährt.',
        ],
      },
      {
        heading: 'Für Gastgeber am Altmühlsee',
        paragraphs: [
          'Gäste fragen direkt bei Ihnen an. Für solche Buchungen zahlen Sie keine Portalprovision. Die Website zeigt Zimmer, Preise und den Weg zur Anfrage.',
        ],
      },
      {
        heading: 'Über die B13 schnell bei Ihnen',
        paragraphs: [
          'SØRGEL-design sitzt in Merkendorf. Ein Termin in Gunzenhausen kostet nichts extra, und Sie sprechen direkt mit dem, der Ihre Website baut.',
          'Hakt es auch bei Stundenzetteln, Rechnungen oder Belegen? Dafür gibt es eigene Programme, die zur Website passen.',
        ],
      },
    ],
    pointsHeading: 'Das leistet Ihre Website',
    points: [
      'Sie erscheint bei Suchen mit Gewerk und Ort',
      'Sie zeigt dieselben Daten wie Ihr Google-Profil',
      'Sie führt in zwei Tipps zu Anruf oder Anfrage',
      'Sie lädt schnell, auch unterwegs am See',
    ],
    faqs: [
      {
        q: 'Was kostet eine Website für einen Betrieb in Gunzenhausen?',
        a: 'Eine klar abgegrenzte Unternehmenswebsite liegt meist im unteren bis mittleren vierstelligen Bereich. Den Preis bestimmen die Zahl der Leistungsseiten, die Texte und Funktionen wie Buchung oder Formulare.',
      },
      {
        q: 'Übernehmen Sie SEO für eine bestehende Website?',
        a: 'Ja. Zuerst prüfen wir, welche Seiten Google kennt, wie die Titel lauten, wie schnell die Seite lädt und was im Google-Unternehmensprofil steht. Lohnt sich die alte Technik nicht mehr, sagen wir das offen.',
      },
      {
        q: 'Kommen Sie nach Gunzenhausen?',
        a: 'Ja. Wir sehen uns Ihren Betrieb gern vor dem Start an. Danach besprechen wir vieles am Bildschirm.',
      },
    ],
  },
  {
    path: '/webdesign-mittelfranken',
    place: 'Mittelfranken',
    breadcrumb: 'Webdesign Mittelfranken',
    h1: 'Website erstellen lassen in Mittelfranken',
    metaTitle: 'Website erstellen lassen in Mittelfranken | SØRGEL-design',
    metaDescription:
      'Website erstellen lassen in Mittelfranken: für Handwerk und kleine Unternehmen von Ansbach und Rothenburg bis Weißenburg. Erstgespräch kostenlos.',
    lead: 'Für Betriebe zwischen Ansbach, Rothenburg, Dinkelsbühl, Gunzenhausen und Weißenburg. Aufbau, Texte, Technik und Betreuung kommen aus Merkendorf.',
    projekt: 'weiss-forst',
    areaServedType: 'AdministrativeArea',
    sections: [
      {
        heading: 'Das ist beim Website-Auftrag dabei',
        paragraphs: [
          'Aufbau und Texte, Gestaltung für Handy und Schreibtisch, Impressum und Datenschutz, Hosting und Umzug der Domain. Auf Wunsch kommen Google-Unternehmensprofil, Anzeigen oder eine kleine App dazu.',
          'Zuerst geht die Seite online, über die Kunden Sie anrufen. Erweiterungen folgen, wenn Sie sie brauchen.',
        ],
      },
      {
        heading: 'Mehrere Orte, mehrere Gewerke',
        paragraphs: [
          'Arbeitet Ihr Betrieb in mehreren Orten oder Gewerken, bekommt jedes Thema eine eigene Seite: Dach, Sanitär, Einsatzgebiet. Die Vermittlung All In Handwerk ist im großen Maßstab so aufgebaut.',
        ],
      },
      {
        heading: 'Beispiele aus der Region',
        paragraphs: [
          'Die Glaserei Patrick Stettner und die Weiß Forst GbR kommen aus Merkendorf. Sehen Sie sich ihre Websites an und sagen Sie uns, was Ihnen gefällt und was bei Ihnen anders sein soll.',
        ],
      },
      {
        heading: 'Ein Ansprechpartner, kurze Fahrt',
        paragraphs: [
          'Christof Sörgel kommt nach Rothenburg oder Weißenburg, ohne die Fahrt extra zu berechnen. Er plant Ihre Website, baut sie und betreut sie nach dem Start.',
        ],
      },
    ],
    pointsHeading: 'So ist Ihre Website gebaut',
    points: [
      'Auffindbar über Gewerk und Ort',
      'In zwei Tipps vom Handy zur Anfrage',
      'Erweiterbar um Anzeigen, Buchung oder App',
      'Betreut von dem, der sie gebaut hat',
    ],
    faqs: [
      {
        q: 'Von wo aus arbeiten Sie?',
        a: 'Aus Merkendorf im Landkreis Ansbach. Gespräche finden bei Ihnen im Betrieb oder online statt.',
      },
      {
        q: 'Kommen Sie auch nach Rothenburg, Gunzenhausen oder Weißenburg?',
        a: 'Ja, wenn ein Termin vor Ort hilft. Wir sehen uns den Betrieb gern an, bevor wir Texte schreiben. Korrekturen gehen am Bildschirm schneller.',
      },
      {
        q: 'Bringt lokale SEO auch außerhalb von Nürnberg etwas?',
        a: 'Ja. In kleineren Orten suchen weniger Menschen, dafür wissen sie oft genau, was sie brauchen, etwa „Forstbetrieb Gunzenhausen“. Mit richtigen Daten, klaren Leistungsseiten und einem gepflegten Profil erscheinen Sie bei solchen Suchen.',
      },
    ],
  },
]

export function getWebdesignLocalByPath(pathname: string): WebdesignLocalPage | undefined {
  return WEBDESIGN_LOCAL_PAGES.find((page) => page.path === pathname)
}
