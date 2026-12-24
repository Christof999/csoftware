// Erzeugt von scripts/musterbogen/bauen.py aus musterbogen.json
const MUSTERBOGEN = {
 "fragen": [
  {
   "frage": "Gibt es eine Person, die für Informationssicherheit verantwortlich ist?",
   "status": "belegt",
   "antwort": "Ja. Die Betriebsleitung verantwortet das Thema. Die Geschäftsführung hat sie am 2. März 2026 schriftlich benannt.",
   "nachweise": [
    "N-01"
   ],
   "nr": 1,
   "bereich": "Organisation und Risiko",
   "bezug": "Nr. 1 und 6"
  },
  {
   "frage": "Liegt eine von der Geschäftsführung freigegebene Leitlinie zur Informationssicherheit vor?",
   "status": "teilweise",
   "antwort": "Teilweise. Eine IT-Nutzungsordnung gilt seit 2023. Die Leitlinie mit Zielen und Zuständigkeiten liegt als Entwurf vor.",
   "nachweise": [
    "N-02"
   ],
   "massnahme": "Leitlinie fertigstellen und freigeben",
   "wer": "Geschäftsführung",
   "termin": "2027-02-26",
   "nr": 2,
   "bereich": "Organisation und Risiko",
   "bezug": "Nr. 1 und 6"
  },
  {
   "frage": "Bewerten Sie Risiken für Ihre IT mindestens einmal im Jahr?",
   "status": "fehlt",
   "antwort": "Nein. Eine dokumentierte Risikobewertung gibt es noch nicht. Wir erstellen sie bis zum 31. März 2027.",
   "nachweise": [],
   "massnahme": "Risiken in einem halbtägigen Termin erfassen, bewerten und dokumentieren",
   "wer": "Betriebsleitung, IT-Systemhaus",
   "termin": "2027-03-31",
   "nr": 3,
   "bereich": "Organisation und Risiko",
   "bezug": "Nr. 1 und 6"
  },
  {
   "frage": "Besitzen Sie ein ISO-27001-Zertifikat oder ein TISAX-Label?",
   "status": "fehlt",
   "antwort": "Nein. Eine Zertifizierung ist zurzeit nicht geplant. Unsere Maßnahmen beschreiben wir in diesem Bogen einzeln.",
   "nachweise": [],
   "massnahme": "Mit dem Kunden klären, ob er ein Zertifikat verlangt",
   "wer": "Geschäftsführung",
   "termin": "2027-01-29",
   "nr": 4,
   "bereich": "Organisation und Risiko",
   "bezug": "Nr. 1 und 6"
  },
  {
   "frage": "Prüfen Sie regelmäßig, ob Ihre Sicherheitsmaßnahmen wirken?",
   "status": "teilweise",
   "antwort": "Teilweise. Das IT-Systemhaus kontrolliert Backups und Updates monatlich. Eine jährliche Gesamtprüfung fehlt.",
   "nachweise": [
    "N-03"
   ],
   "massnahme": "Jährliche Prüfung aller Maßnahmen festlegen, erster Termin im zweiten Quartal",
   "wer": "Betriebsleitung",
   "termin": "2027-04-30",
   "nr": 5,
   "bereich": "Organisation und Risiko",
   "bezug": "Nr. 1 und 6"
  },
  {
   "frage": "Haben Sie eine Cyberversicherung?",
   "status": "belegt",
   "antwort": "Ja. Der Vertrag besteht seit dem 1. Juli 2025.",
   "nachweise": [
    "N-04"
   ],
   "nr": 6,
   "bereich": "Organisation und Risiko",
   "bezug": "Nr. 1 und 6"
  },
  {
   "frage": "Gibt es einen schriftlichen Ablauf für Sicherheitsvorfälle?",
   "status": "belegt",
   "antwort": "Ja. Der Notfallplan beschreibt Meldeweg, Zuständigkeiten und erste Schritte. Eine Notfallkarte hängt in Büro und Fertigung.",
   "nachweise": [
    "N-05"
   ],
   "nr": 7,
   "bereich": "Sicherheitsvorfälle",
   "bezug": "Nr. 2"
  },
  {
   "frage": "Melden Sie uns Vorfälle, die unsere Daten oder Lieferungen betreffen, innerhalb von 24 Stunden?",
   "status": "teilweise",
   "antwort": "Teilweise. Wir melden solche Vorfälle per Telefon und E-Mail. Die Frist von 24 Stunden und Ihre Kontaktperson ergänzen wir im Notfallplan.",
   "nachweise": [
    "N-05"
   ],
   "massnahme": "Meldefrist und Kontaktperson des Kunden in den Notfallplan aufnehmen",
   "wer": "Betriebsleitung",
   "termin": "2027-01-29",
   "nr": 8,
   "bereich": "Sicherheitsvorfälle",
   "bezug": "Nr. 2"
  },
  {
   "frage": "Gab es in den letzten 24 Monaten einen Sicherheitsvorfall mit Folgen für Kunden?",
   "status": "belegt",
   "antwort": "Nein. Geschäftsführung und IT-Systemhaus haben das am 14. Januar 2027 bestätigt.",
   "nachweise": [
    "N-06"
   ],
   "nr": 9,
   "bereich": "Sicherheitsvorfälle",
   "bezug": "Nr. 2"
  },
  {
   "frage": "Dokumentieren Sie Sicherheitsvorfälle und werten Sie sie aus?",
   "status": "belegt",
   "antwort": "Ja. Jeder Vorfall bekommt ein Ticket mit Ursache, Dauer und Lösung.",
   "nachweise": [
    "N-07"
   ],
   "nr": 10,
   "bereich": "Sicherheitsvorfälle",
   "bezug": "Nr. 2"
  },
  {
   "frage": "Können Sie auch außerhalb der Arbeitszeit auf Vorfälle reagieren?",
   "status": "fehlt",
   "antwort": "Nein. Der Servicevertrag mit dem IT-Systemhaus gilt montags bis freitags von 7 bis 17 Uhr.",
   "nachweise": [],
   "massnahme": "Angebot für eine Rufbereitschaft einholen und entscheiden",
   "wer": "Geschäftsführung",
   "termin": "2027-02-26",
   "nr": 11,
   "bereich": "Sicherheitsvorfälle",
   "bezug": "Nr. 2"
  },
  {
   "frage": "Sichern Sie alle geschäftskritischen Systeme regelmäßig?",
   "status": "belegt",
   "antwort": "Ja. Wir sichern ERP-System, Dateiserver und CNC-Programme täglich.",
   "nachweise": [
    "N-08"
   ],
   "nr": 12,
   "bereich": "Backup und Notfall",
   "bezug": "Nr. 3"
  },
  {
   "frage": "Bewahren Sie eine Sicherung offline oder unveränderbar auf?",
   "status": "belegt",
   "antwort": "Ja. Jede Woche geht eine Kopie auf eine Festplatte, die danach vom Netz getrennt im Tresor liegt.",
   "nachweise": [
    "N-09"
   ],
   "nr": 13,
   "bereich": "Backup und Notfall",
   "bezug": "Nr. 3"
  },
  {
   "frage": "Testen Sie die Wiederherstellung mindestens einmal im Jahr?",
   "status": "teilweise",
   "antwort": "Teilweise. Einzelne Dateien haben wir 2026 mehrfach wiederhergestellt. Ein vollständiger Test des ERP-Systems steht aus.",
   "nachweise": [
    "N-08"
   ],
   "massnahme": "ERP-System vollständig auf einem Testserver wiederherstellen und Dauer messen",
   "wer": "IT-Systemhaus",
   "termin": "2027-02-26",
   "nr": 14,
   "bereich": "Backup und Notfall",
   "bezug": "Nr. 3"
  },
  {
   "frage": "Gibt es einen Notfallplan für den Ausfall der IT?",
   "status": "belegt",
   "antwort": "Ja. Der Plan nennt die Reihenfolge für den Wiederanlauf und die Handarbeit bis dahin.",
   "nachweise": [
    "N-05"
   ],
   "nr": 15,
   "bereich": "Backup und Notfall",
   "bezug": "Nr. 3"
  },
  {
   "frage": "Wie lange dauert es, bis Sie nach einem Totalausfall wieder liefern?",
   "status": "teilweise",
   "antwort": "Geschätzt drei Arbeitstage. Ein Test hat diesen Wert noch nicht bestätigt.",
   "nachweise": [
    "N-05"
   ],
   "massnahme": "Wert nach dem Wiederherstellungstest anpassen",
   "wer": "IT-Systemhaus",
   "termin": "2027-03-12",
   "nr": 16,
   "bereich": "Backup und Notfall",
   "bezug": "Nr. 3"
  },
  {
   "frage": "Üben Sie den Notfallplan?",
   "status": "fehlt",
   "antwort": "Nein. Eine erste Übung ist für April 2027 geplant.",
   "nachweise": [],
   "massnahme": "Zweistündiges Planspiel „ERP-System fällt aus“ durchführen",
   "wer": "Betriebsleitung",
   "termin": "2027-04-30",
   "nr": 17,
   "bereich": "Backup und Notfall",
   "bezug": "Nr. 3"
  },
  {
   "frage": "Führen Sie eine Liste Ihrer IT-Dienstleister und Cloud-Anbieter?",
   "status": "belegt",
   "antwort": "Ja. Die Liste umfasst fünf Anbieter mit Zweck, Ansprechperson und Vertragsende.",
   "nachweise": [
    "N-10"
   ],
   "nr": 18,
   "bereich": "Lieferkette",
   "bezug": "Nr. 4"
  },
  {
   "frage": "Haben Sie mit diesen Dienstleistern Vertraulichkeit und Datenschutz vereinbart?",
   "status": "belegt",
   "antwort": "Ja. Mit allen fünf Anbietern bestehen entsprechende Verträge.",
   "nachweise": [
    "N-11"
   ],
   "nr": 19,
   "bereich": "Lieferkette",
   "bezug": "Nr. 4"
  },
  {
   "frage": "Prüfen Sie die Sicherheit Ihrer Dienstleister?",
   "status": "fehlt",
   "antwort": "Nein. Wir haben bisher keine Nachweise angefordert. Das holen wir im ersten Quartal nach.",
   "nachweise": [],
   "massnahme": "Von allen fünf Anbietern Sicherheitsnachweise anfordern und ablegen",
   "wer": "Einkauf",
   "termin": "2027-03-31",
   "nr": 20,
   "bereich": "Lieferkette",
   "bezug": "Nr. 4"
  },
  {
   "frage": "Geben Sie Zeichnungen oder Daten von uns an Unterauftragnehmer weiter?",
   "status": "belegt",
   "antwort": "Ja, an eine Härterei und einen Beschichter. Beide haben eine Vertraulichkeitsvereinbarung unterschrieben.",
   "nachweise": [
    "N-12"
   ],
   "nr": 21,
   "bereich": "Lieferkette",
   "bezug": "Nr. 4"
  },
  {
   "frage": "Spielen Sie Sicherheitsupdates zeitnah ein?",
   "status": "belegt",
   "antwort": "Ja. Büro-PCs und Server erhalten kritische Updates innerhalb von 14 Tagen.",
   "nachweise": [
    "N-03"
   ],
   "nr": 22,
   "bereich": "Updates und Schwachstellen",
   "bezug": "Nr. 5 und 9"
  },
  {
   "frage": "Betreiben Sie Systeme, für die es keine Sicherheitsupdates mehr gibt?",
   "status": "teilweise",
   "antwort": "Ja, zwei Maschinensteuerungen mit Windows 7. Sie haben keinen Internetzugang. Die Trennung vom Büronetz folgt bis Ende April.",
   "nachweise": [
    "N-13"
   ],
   "massnahme": "Maschinennetz vom Büronetz trennen",
   "wer": "IT-Systemhaus",
   "termin": "2027-04-30",
   "nr": 23,
   "bereich": "Updates und Schwachstellen",
   "bezug": "Nr. 5 und 9"
  },
  {
   "frage": "Gibt es ein Verzeichnis aller IT-Geräte und Programme?",
   "status": "belegt",
   "antwort": "Ja. Das IT-Systemhaus pflegt die Liste, letzter Stand ist der 11. Januar 2027.",
   "nachweise": [
    "N-13"
   ],
   "nr": 24,
   "bereich": "Updates und Schwachstellen",
   "bezug": "Nr. 5 und 9"
  },
  {
   "frage": "Erfahren Sie zeitnah von neuen Schwachstellen?",
   "status": "belegt",
   "antwort": "Ja. Das IT-Systemhaus wertet Meldungen der Hersteller und des BSI aus und informiert uns per Ticket.",
   "nachweise": [
    "N-03",
    "N-07"
   ],
   "nr": 25,
   "bereich": "Updates und Schwachstellen",
   "bezug": "Nr. 5 und 9"
  },
  {
   "frage": "Lassen Sie Ihre Systeme auf Schwachstellen prüfen?",
   "status": "fehlt",
   "antwort": "Nein. Wir beauftragen einen ersten Schwachstellenscan bis Ende März 2027.",
   "nachweise": [],
   "massnahme": "Externen Schwachstellenscan beauftragen",
   "wer": "IT-Systemhaus",
   "termin": "2027-03-31",
   "nr": 26,
   "bereich": "Updates und Schwachstellen",
   "bezug": "Nr. 5 und 9"
  },
  {
   "frage": "Liefern Sie uns Software oder vernetzte Produkte?",
   "status": "belegt",
   "antwort": "Nein. Wir liefern Dreh- und Frästeile ohne Elektronik und Software.",
   "nachweise": [
    "N-14"
   ],
   "nr": 27,
   "bereich": "Updates und Schwachstellen",
   "bezug": "Nr. 5 und 9"
  },
  {
   "frage": "Schulen Sie Ihre Beschäftigten zur IT-Sicherheit?",
   "status": "teilweise",
   "antwort": "Teilweise. 31 von 38 Beschäftigten haben die Schulung 2026 abgeschlossen. Sieben holen sie bis Ende Februar nach.",
   "nachweise": [
    "N-15"
   ],
   "massnahme": "Schulung für sieben Beschäftigte nachholen",
   "wer": "Personal",
   "termin": "2027-02-26",
   "nr": 28,
   "bereich": "Schulung",
   "bezug": "Nr. 7"
  },
  {
   "frage": "Weisen Sie neue Beschäftigte vor dem ersten Zugriff ein?",
   "status": "belegt",
   "antwort": "Ja. Die Einweisung ist Teil der Einarbeitung und wird unterschrieben.",
   "nachweise": [
    "N-16"
   ],
   "nr": 29,
   "bereich": "Schulung",
   "bezug": "Nr. 7"
  },
  {
   "frage": "Wissen Ihre Beschäftigten, wem sie verdächtige E-Mails melden?",
   "status": "belegt",
   "antwort": "Ja. Der Meldeweg steht auf der Notfallkarte und ist Teil der Schulung.",
   "nachweise": [
    "N-05",
    "N-15"
   ],
   "nr": 30,
   "bereich": "Schulung",
   "bezug": "Nr. 7"
  },
  {
   "frage": "Nimmt die Geschäftsführung selbst an Schulungen teil?",
   "status": "belegt",
   "antwort": "Ja, zuletzt am 12. Mai 2026.",
   "nachweise": [
    "N-15"
   ],
   "nr": 31,
   "bereich": "Schulung",
   "bezug": "Nr. 7"
  },
  {
   "frage": "Verschlüsseln Sie Notebooks und mobile Datenträger?",
   "status": "teilweise",
   "antwort": "Teilweise. Alle neun Notebooks sind verschlüsselt. Für USB-Sticks fehlt eine Regel.",
   "nachweise": [
    "N-13"
   ],
   "massnahme": "Private USB-Sticks sperren und verschlüsselte Sticks ausgeben",
   "wer": "IT-Systemhaus",
   "termin": "2027-02-26",
   "nr": 32,
   "bereich": "Verschlüsselung",
   "bezug": "Nr. 8"
  },
  {
   "frage": "Übertragen Sie unsere Daten verschlüsselt?",
   "status": "belegt",
   "antwort": "Ja. Zeichnungen laufen über Ihr Kundenportal. Unser Mailserver nutzt Transportverschlüsselung (TLS).",
   "nachweise": [
    "N-17"
   ],
   "nr": 33,
   "bereich": "Verschlüsselung",
   "bezug": "Nr. 8"
  },
  {
   "frage": "Können Sie vertrauliche Dateien verschlüsselt per E-Mail senden?",
   "status": "belegt",
   "antwort": "Ja, als verschlüsseltes Archiv (AES-256). Das Passwort geben wir telefonisch durch.",
   "nachweise": [
    "N-18"
   ],
   "nr": 34,
   "bereich": "Verschlüsselung",
   "bezug": "Nr. 8"
  },
  {
   "frage": "Haben Sie festgelegt, welche Verschlüsselung Sie einsetzen?",
   "status": "fehlt",
   "antwort": "Nein. Eine schriftliche Vorgabe fehlt. Wir nehmen sie in die neue Leitlinie auf.",
   "nachweise": [],
   "massnahme": "Vorgaben zur Verschlüsselung in die Leitlinie aufnehmen",
   "wer": "Betriebsleitung, IT-Systemhaus",
   "termin": "2027-02-26",
   "nr": 35,
   "bereich": "Verschlüsselung",
   "bezug": "Nr. 8"
  },
  {
   "frage": "Hat jede Person ein eigenes Benutzerkonto?",
   "status": "teilweise",
   "antwort": "Teilweise. Im Büro ja. An zwei Maschinen teilen sich die Schichten ein Konto.",
   "nachweise": [
    "N-19"
   ],
   "massnahme": "Persönliche Anmeldung an beiden Maschinen einrichten oder Ausnahme begründen",
   "wer": "IT-Systemhaus",
   "termin": "2027-04-30",
   "nr": 36,
   "bereich": "Zugriff und Personal",
   "bezug": "Nr. 9"
  },
  {
   "frage": "Vergeben Sie Zugriffsrechte nach Aufgabe?",
   "status": "belegt",
   "antwort": "Ja. Eine Rechtematrix legt fest, welche Rolle auf welche Ordner und Programme zugreift.",
   "nachweise": [
    "N-19"
   ],
   "nr": 37,
   "bereich": "Zugriff und Personal",
   "bezug": "Nr. 9"
  },
  {
   "frage": "Sperren Sie Konten am Tag des Austritts?",
   "status": "belegt",
   "antwort": "Ja. Die Personalabteilung meldet den Austritt, das IT-Systemhaus sperrt das Konto am selben Tag.",
   "nachweise": [
    "N-20"
   ],
   "nr": 38,
   "bereich": "Zugriff und Personal",
   "bezug": "Nr. 9"
  },
  {
   "frage": "Prüfen Sie Zugriffsrechte mindestens einmal im Jahr?",
   "status": "belegt",
   "antwort": "Ja, zuletzt am 9. November 2026.",
   "nachweise": [
    "N-19"
   ],
   "nr": 39,
   "bereich": "Zugriff und Personal",
   "bezug": "Nr. 9"
  },
  {
   "frage": "Trennen Sie Administratorkonten von normalen Konten?",
   "status": "belegt",
   "antwort": "Ja. Administratorrechte haben nur zwei eigene Konten des IT-Systemhauses und ein Notfallkonto im Tresor.",
   "nachweise": [
    "N-19"
   ],
   "nr": 40,
   "bereich": "Zugriff und Personal",
   "bezug": "Nr. 9"
  },
  {
   "frage": "Schützen Sie Serverraum und Fertigung vor unbefugtem Zutritt?",
   "status": "belegt",
   "antwort": "Ja. Vier Personen haben einen Schlüssel zum Serverraum. Besucher tragen sich ein und werden begleitet.",
   "nachweise": [
    "N-21"
   ],
   "nr": 41,
   "bereich": "Zugriff und Personal",
   "bezug": "Nr. 9"
  },
  {
   "frage": "Haben Ihre Beschäftigten eine Vertraulichkeitserklärung unterschrieben?",
   "status": "belegt",
   "antwort": "Ja, alle 38. Die Erklärung ist Teil des Arbeitsvertrags.",
   "nachweise": [
    "N-22"
   ],
   "nr": 42,
   "bereich": "Zugriff und Personal",
   "bezug": "Nr. 9"
  },
  {
   "frage": "Schützen Sie Fernzugriffe mit einem zweiten Faktor?",
   "status": "belegt",
   "antwort": "Ja. Der VPN-Zugang verlangt zusätzlich zum Passwort eine Bestätigung per App.",
   "nachweise": [
    "N-23"
   ],
   "nr": 43,
   "bereich": "Anmeldung und Netzwerk",
   "bezug": "Nr. 10"
  },
  {
   "frage": "Schützen Sie E-Mail-Konten mit einem zweiten Faktor?",
   "status": "belegt",
   "antwort": "Ja, seit dem 1. September 2026 für alle Konten.",
   "nachweise": [
    "N-23"
   ],
   "nr": 44,
   "bereich": "Anmeldung und Netzwerk",
   "bezug": "Nr. 10"
  },
  {
   "frage": "Gibt es Vorgaben für Passwörter?",
   "status": "belegt",
   "antwort": "Ja. Mindestens zwölf Zeichen, technisch erzwungen.",
   "nachweise": [
    "N-24"
   ],
   "nr": 45,
   "bereich": "Anmeldung und Netzwerk",
   "bezug": "Nr. 10"
  },
  {
   "frage": "Nutzen Sie Virenschutz auf allen Arbeitsplätzen und Servern?",
   "status": "teilweise",
   "antwort": "Teilweise. Alle Büro-PCs und Server sind zentral geschützt. Die beiden Maschinensteuerungen aus Frage 23 haben keinen Virenschutz.",
   "nachweise": [
    "N-03",
    "N-13"
   ],
   "massnahme": "Steuerungen über die Netztrennung aus Frage 23 absichern und Ausnahme dokumentieren",
   "wer": "IT-Systemhaus",
   "termin": "2027-04-30",
   "nr": 46,
   "bereich": "Anmeldung und Netzwerk",
   "bezug": "Nr. 10"
  },
  {
   "frage": "Schützt eine gewartete Firewall Ihr Netzwerk?",
   "status": "belegt",
   "antwort": "Ja. Das IT-Systemhaus wartet sie, der Supportvertrag läuft bis Dezember 2028.",
   "nachweise": [
    "N-25"
   ],
   "nr": 47,
   "bereich": "Anmeldung und Netzwerk",
   "bezug": "Nr. 10"
  },
  {
   "frage": "Können Sie im Notfall ohne Ihre eigene IT kommunizieren?",
   "status": "belegt",
   "antwort": "Ja. Eine Telefonliste liegt auf Papier vor, dazu gibt es zwei Notfallhandys.",
   "nachweise": [
    "N-05"
   ],
   "nr": 48,
   "bereich": "Anmeldung und Netzwerk",
   "bezug": "Nr. 10"
  }
 ],
 "nachweise": {
  "N-01": "Benennung der verantwortlichen Person",
  "N-02": "IT-Nutzungsordnung und Entwurf der Leitlinie",
  "N-03": "Monatsbericht des IT-Systemhauses, Dezember 2026",
  "N-04": "Versicherungsbestätigung",
  "N-05": "Notfallplan mit Notfallkarte und Telefonliste",
  "N-06": "Bestätigung zu Sicherheitsvorfällen",
  "N-07": "Auszug aus dem Ticketsystem 2026",
  "N-08": "Backup-Protokoll, Dezember 2026",
  "N-09": "Backup-Konzept",
  "N-10": "Liste der IT-Dienstleister",
  "N-11": "Verträge zu Vertraulichkeit und Auftragsverarbeitung",
  "N-12": "Vertraulichkeitsvereinbarungen Härterei und Beschichter",
  "N-13": "Geräte- und Softwareliste",
  "N-14": "Produktübersicht",
  "N-15": "Teilnahmeliste der Schulung 2026",
  "N-16": "Einarbeitungsliste mit Unterschrift, geschwärzt",
  "N-17": "Prüfprotokoll zur Mailverschlüsselung",
  "N-18": "Arbeitsanweisung Dateiversand",
  "N-19": "Rechtematrix und Kontenliste, geprüft",
  "N-20": "Checkliste Austritt",
  "N-21": "Schlüsselliste und Besucherregelung",
  "N-22": "Vorlage der Vertraulichkeitserklärung und Bestätigung",
  "N-23": "Bildschirmfoto der Anmelderegeln",
  "N-24": "Passwortrichtlinie",
  "N-25": "Wartungsvertrag Firewall"
 }
};
