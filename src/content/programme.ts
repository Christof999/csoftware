import type { ReactElement } from 'react'
import { InboxMockup } from '../components/software/inboxMockups'
import {
  AccountingMockup,
  InvoiceDashboardMockup,
  InvoiceListMockup,
  NachkalkulationMockup,
} from '../components/software/invoiceMockups'
import {
  DatevReportMockup,
  TimeAdminOverviewMockup,
  TimeTrackingPhoneMockup,
} from '../components/software/timeMockups'

type Ansicht = { Mockup: () => ReactElement; text: string }

export type Programm = {
  id: string
  name: string
  lead: string
  fuer: string
  /** Telefonansicht, steht neben der ersten Büroansicht. */
  telefon?: Ansicht
  ansichten: Ansicht[]
  funktionen: [name: string, text: string][]
  module?: [gruppe: string, inhalt: string][]
  blog: { to: string; label: string }
}

export const PROGRAMME: Programm[] = [
  {
    id: 'zeiterfassung',
    name: 'Zeiterfassung',
    lead: 'Ihr Team stempelt am Handy auf das Projekt. Material, Fahrzeug und Fotos hängen am selben Eintrag. Das Büro macht daraus Berichte, Löhne und Rechnungen.',
    fuer: 'Für Handwerk, Bau, Montage und Außendienst.',
    telefon: { Mockup: TimeTrackingPhoneMockup, text: 'Auf der Baustelle: laufende Zeit und Pause beim Ausstempeln' },
    ansichten: [
      { Mockup: TimeAdminOverviewMockup, text: 'Im Büro: wer eingestempelt ist und welche Anträge offen sind' },
      { Mockup: DatevReportMockup, text: 'Zum Monatsende: Nachweis der täglichen Arbeitszeit im DATEV-Format' },
    ],
    funktionen: [
      ['Stempeln aufs Projekt', 'Projekt wählen, einstempeln, bei Bedarf mitten am Tag wechseln. Läuft auf iPhone und Android ohne App Store.'],
      ['Auch im Funkloch', 'Einträge und Fotos warten auf dem Handy und werden gesendet, sobald wieder Netz da ist.'],
      ['Fotos und Material', 'Notizen, Mengen und Bilder stehen beim Zeiteintrag und lassen sich Monate später noch finden.'],
      ['Pausen nach Gesetz', 'Die App setzt Pausen nach dem Arbeitszeitgesetz, glättet auf 15 Minuten und kennt die regionalen Feiertage.'],
      ['Urlaub und Überstunden', 'Anträge laufen über die App. Überstunden sammeln sich auf einem Monatskonto, zum Abfeiern oder Auszahlen.'],
      ['Berichte per Mail', 'Projektbericht fürs Haus und DATEV-Nachweis fürs Lohnbüro als PDF, auf Wunsch automatisch verschickt.'],
    ],
    blog: { to: '/blog/zeiterfassung-handwerk-baustelle-datev', label: 'Zeiterfassung auf der Baustelle im Blog' },
  },
  {
    id: 'auftrag-rechnung',
    name: 'Auftrag & Rechnung',
    lead: 'Angebot, Lieferschein, Rechnung und Mahnung entstehen auseinander, niemand tippt Positionen ab. Eingangsrechnungen, Bankabgleich und das Monatsbündel fürs Steuerbüro laufen im selben Programm.',
    fuer: 'Für Betriebe mit Aufmaß, Nachträgen und Teilrechnungen.',
    ansichten: [
      { Mockup: InvoiceDashboardMockup, text: 'Startseite: offene Posten, ablaufende Angebote und Umsatz' },
      { Mockup: NachkalkulationMockup, text: 'Nachkalkulation: Soll aus dem Angebot, Ist aus der Zeiterfassung' },
      { Mockup: InvoiceListMockup, text: 'Ausgangsrechnungen mit Bearbeiter, Fälligkeit und Status' },
      { Mockup: AccountingMockup, text: 'Buchhaltung: Eingangsrechnungen mit Skonto und Fälligkeit' },
    ],
    funktionen: [
      ['Nachkalkulation', 'Das Angebot liefert das Soll, die Zeiterfassung das Ist. Sie sehen jede Abweichung, bevor die Rechnung rausgeht.'],
      ['Eingangsrechnungen lesen', 'KI liest Lieferant, Nummer, Beträge, Skontofrist und IBAN aus PDF oder Foto. Sie prüfen und geben frei.'],
      ['Bankabgleich', 'Kontoauszug einlesen, das Programm ordnet Zahlungen den Belegen zu. Doppelte Auszüge erkennt es.'],
      ['Monatsbündel', 'Alle Belege eines Monats als ein PDF ans Steuerbüro, mit einer Liste der fehlenden.'],
      ['GAEB', 'Ausschreibungen einlesen, Leistungsverzeichnisse pflegen und daraus Angebote erstellen.'],
      ['Umstieg mit Altdaten', 'Artikel, Kunden und alte Dokumente werden übernommen. Sie starten mit Ihrem Bestand.'],
      ['Mahnungen und Aufgaben', 'Offene Posten, Mahnstufen und Wiedervorlagen erscheinen bei der Person, die sich kümmert.'],
      ['Suche und Assistent', 'Eine Suche über alle Belege und Kunden. Der KI-Assistent beantwortet Fragen zu Ihren eigenen Daten.'],
      ['Mehrere Firmen', 'Eigene Nummernkreise, Briefköpfe und Auswertungen für jede Firma im Haus.'],
    ],
    module: [
      ['Verkauf', 'Angebote, Lieferscheine, Rechnungen, Mahnungen, Zahlungen'],
      ['Stammdaten', 'Artikel, Kunden, Kundenpreise, Standardtexte, Briefköpfe'],
      ['Kalkulation', 'Leistungsverzeichnisse, GAEB-Import, Nachkalkulation'],
      ['Buchhaltung', 'Eingangsrechnungen, Belegerkennung, Bankabgleich, Monatsbündel'],
      ['Organisation', 'Aufgaben, Benachrichtigungen, Statistiken, KI-Assistent, Import'],
    ],
    blog: { to: '/blog/auftrag-rechnung-soll-ist-nachkalkulation', label: 'Nachkalkulation vor der Rechnung im Blog' },
  },
  {
    id: 'posteingang',
    name: 'Posteingang',
    lead: 'Alle Postfächer laufen in einem Eingang zusammen. KI liest jede Mail samt Anhang, sortiert sie ein und gibt Rechnungen mit Betrag und Fälligkeit an die Buchhaltung weiter.',
    fuer: 'Für Betriebe, bei denen Belege in mehreren Postfächern ankommen.',
    ansichten: [{ Mockup: InboxMockup, text: 'Jede Mail mit Kategorie, Zusammenfassung und den gelesenen Rechnungsdaten' }],
    funktionen: [
      ['Ein Eingang', 'Sie sehen alle Adressen an einer Stelle und antworten aus dem Postfach, in dem die Mail ankam.'],
      ['Feste Kategorien', 'Rechnung, Mahnung, Angebot, Bestellung, Anfrage und weitere. So lässt sich alles filtern und ablegen.'],
      ['Anhänge inklusive', 'Steht der Betrag im PDF, liest die KI ihn dort. Fehlt er, bleibt das Feld leer.'],
      ['Suchen in normaler Sprache', '„Was ist diesen Monat von der Spedition gekommen?“ genügt als Suche.'],
      ['Geschützte Zugänge', 'Passwörter liegen verschlüsselt in einem eigenen Mail-Proxy, getrennt von der App.'],
      ['Eigener Eingang für jeden', 'Jede Person sieht ihre Postfächer. Konten legt nur ein Administrator an.'],
    ],
    blog: { to: '/blog/ki-posteingang-lieferantenrechnungen', label: 'Lieferantenrechnungen per KI sortieren im Blog' },
  },
]

export const GRUNDLAGEN: [name: string, text: string][] = [
  ['Läuft im Browser', 'Ohne Installation und ohne Server im Keller. Am Handy legen Sie die App auf den Startbildschirm.'],
  ['Rollen und Rechte', 'Mitarbeiter sehen ihre eigenen Daten, die Bauleitung ihr Projekt, das Büro alles. Die Datenbank setzt das durch.'],
  ['Nachvollziehbar', 'Jede Korrektur an einer Zeit trägt Name, Zeitpunkt und Grund.'],
  ['Daten in der EU', 'Betrieb in europäischen Rechenzentren mit Vertrag zur Auftragsverarbeitung. Ihre Daten exportieren Sie jederzeit.'],
]

export const FAELLE = [
  {
    titel: 'Von der Stunde zur Rechnung',
    betrieb: 'Bauunternehmen, rund 25 Mitarbeiter',
    vorher:
      'Stunden standen auf Zetteln, das Büro tippte sie ab und verglich sie von Hand mit dem Angebot. Zusätzlich verbautes Material fiel oft erst beim Abschluss auf.',
    schritte: [
      ['Baustelle', 'Der Mitarbeiter stempelt auf das Projekt und hängt Material, Fotos und Notiz an.'],
      ['Büro', 'Am Abend steht der Tagesbericht bereit. Die Bauleitung korrigiert Fehler und nennt den Grund.'],
      ['Abrechnung', 'Das Rechnungsprogramm stellt Stunden und Mengen dem Angebot gegenüber. Azubi-Stunden haben einen eigenen Satz.'],
      ['Rechnung', 'Das Büro hakt Positionen an. Zusätzliches Material steht als eigene Zeile da, mit Foto als Nachweis.'],
    ],
    ergebnis: 'Niemand tippt mehr Stundenzettel ab. Vor dem Versand der Rechnung ist klar, ob das Projekt Gewinn bringt.',
  },
  {
    titel: 'Vom Postfach in die Buchhaltung',
    betrieb: 'Handwerksbetrieb mit vier Postfächern',
    vorher:
      'Jemand öffnete jede Mail, lud das PDF herunter und tippte die Beträge ab. Skontofristen liefen ab, während die Rechnung im Postfach lag.',
    schritte: [
      ['Eingang', 'Alle vier Postfächer laufen in einem Posteingang zusammen.'],
      ['Auswertung', 'KI liest Mail und PDF und erkennt Lieferant, Nummer, Betrag und Fälligkeit.'],
      ['Freigabe', 'Die Rechnung wartet als „Ausstehend“. Ein Mensch prüft sie, wählt die Kostenstelle und gibt sie frei.'],
      ['Monatsabschluss', 'Zahlungen werden den Belegen zugeordnet, das Bündel geht ans Steuerbüro.'],
    ],
    ergebnis: 'Das Büro prüft Rechnungen, statt sie abzutippen. Skontofristen stehen sichtbar in der Liste.',
  },
  {
    titel: 'Der Monatsabschluss fürs Lohnbüro',
    betrieb: 'Betrieb mit externer Lohnbuchhaltung',
    vorher:
      'Stundenlisten, Urlaubsanträge und Krankmeldungen kamen aus drei Quellen. Jeden Monat fragte das Lohnbüro nach.',
    schritte: [
      ['Laufend', 'Urlaub, Krankheit und Berufsschule trägt das Team in der App ein.'],
      ['Monatsende', 'Für jede Person entsteht der DATEV-Nachweis mit einer Zeile pro Kalendertag.'],
      ['Summen', 'Abwesenheitstage zählen mit ihrer Regelarbeitszeit, ein Kürzel nennt den Grund.'],
      ['Versand', 'Das PDF geht ans Lohnbüro. Der ausführliche Projektbericht bleibt im Haus.'],
    ],
    ergebnis: 'Der Abschluss läuft auf Knopfdruck, und die tägliche Arbeitszeit ist dokumentiert.',
  },
]
