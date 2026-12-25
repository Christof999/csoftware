/** Suchstarke Praxisbeiträge — werden nach local-posts.json gemerged. */
export const seoPosts = [
  {
    id: 'local-bfsg-erklaerung',
    slug: 'barrierefreiheitserklaerung-bfsg-pflichtangaben',
    title: 'Barrierefreiheitserklärung nach BFSG: Pflichtangaben, Muster und kostenloser Generator',
    metaDescription:
      'Was nach § 14 und Anlage 3 BFSG in die Informationen zur Barrierefreiheit gehört, wer sie braucht und welche Behörde Sie nennen müssen. Mit kostenlosem Generator ohne Anmeldung.',
    publishedAt: '2026-12-09T07:00:00.000Z',
    content: `
<p>Seit dem 28. Juni 2025 gilt das Barrierefreiheitsstärkungsgesetz (BFSG). Verkaufen Sie online an Verbraucher oder lassen Sie Kunden Termine mit Vertragsabschluss buchen, brauchen Sie eine bedienbare Website und einen Text, der ihre Barrierefreiheit beschreibt. Das Gesetz nennt ihn „Informationen zur Barrierefreiheit“. Viele Shops verlinken ihn inzwischen im Footer unter „Barrierefreiheit“.</p>
<p>Der Text darf kurz sein, er muss aber zum Zustand Ihrer Seite passen. Schreiben Sie „vollständig barrierefrei“ hinein, obwohl Ihr Bestellknopf per Tastatur nicht erreichbar ist, liefern Sie einer Beschwerde die Vorlage gleich mit.</p>

<h2>Wer die Erklärung braucht</h2>
<p>Das BFSG erfasst <strong>Dienstleistungen im elektronischen Geschäftsverkehr</strong> an Verbraucher, also zum Beispiel:</p>
<ul>
<li>Online-Shops, auch kleine mit fünf Produkten</li>
<li>Buchungs- und Terminportale, über die Kunden online einen Vertrag abschließen</li>
</ul>
<p>Ausgenommen sind <strong>Kleinstunternehmen</strong> mit Dienstleistungen: weniger als 10 Beschäftigte <em>und</em> höchstens 2 Mio. € Jahresumsatz oder Jahresbilanzsumme. Eine Visitenkarten-Website mit Kontaktformular fällt in der Regel nicht darunter, ein reines B2B-Angebot ebenfalls nicht. Grenzfälle klärt ein Anwalt. Dieser Beitrag ordnet die Technik ein und ersetzt keine Rechtsberatung.</p>

<h2>Pflichtangaben nach Anlage 3 BFSG</h2>
<p>§ 14 BFSG verweist auf Anlage 3. Für Dienstleistungen verlangt sie drei Angaben. Dazu nennen Sie die zuständige Behörde:</p>
<ol>
<li><strong>Allgemeine Beschreibung der Dienstleistung</strong> in barrierefreiem Format, etwa „Online-Shop für Holzspielzeug mit Versand in Deutschland“.</li>
<li><strong>Erläuterungen zur Durchführung</strong>: Produkt wählen, Warenkorb, Adresse eingeben, bezahlen, Bestätigung per E-Mail.</li>
<li><strong>Beschreibung, wie Sie die Anforderungen erfüllen</strong>: den Standard (in der Praxis EN 301 549, die auf WCAG 2.1 AA verweist), Ihre umgesetzten Maßnahmen und die bekannten Einschränkungen.</li>
<li><strong>Die Marktüberwachungsbehörde</strong>: in Deutschland die Marktüberwachungsstelle der Länder für die Barrierefreiheit von Produkten und Dienstleistungen (MLBF) in Magdeburg.</li>
</ol>
<p>Sie veröffentlichen die Angaben in Ihren AGB oder an einer anderen gut sichtbaren Stelle. Die meisten Betreiber legen eine eigene Seite „Barrierefreiheit“ an und verlinken sie im Footer neben Impressum und Datenschutz. Bauen Sie diese Seite mit echten Überschriften und als Text, nicht als Bild oder eingescanntes PDF.</p>

<h2>Muster für die Gliederung</h2>
<ul>
<li>Informationen zur Barrierefreiheit, Stand: Datum Ihrer letzten Prüfung</li>
<li>Allgemeine Beschreibung</li>
<li>So funktioniert die Nutzung</li>
<li>So erfüllen wir die Anforderungen</li>
<li>Hinweise und Kontakt</li>
<li>Zuständige Marktüberwachungsbehörde</li>
</ul>
<p>Unter „So erfüllen wir die Anforderungen“ gehören prüfbare Punkte: Bedienung per Tastatur, sichtbarer Fokus, Alternativtexte für Produktbilder, ausreichende Kontraste, beschriftete Formularfelder mit verständlichen Fehlermeldungen, Schrift, die man auf 200 % vergrößern kann. Was noch hakt, nennen Sie unter „Einschränkungen“, zusammen mit einem Ausweg. Ein Kunde, der den Checkout nicht bedienen kann, bestellt dann per Telefon oder E-Mail.</p>

<h2>Kostenloser Generator</h2>
<p>Mit dem <a href="https://vorlagen.soergel-design.de/barrierefreiheitserklaerung-generator/">Generator für die Barrierefreiheitserklärung</a> starten Sie nicht mit einem leeren Dokument. Sie tragen Firma, Art des Angebots, Ablauf, Maßnahmen, Einschränkungen und Prüfdatum ein und bekommen den fertigen Text samt HTML zum Einfügen. Die Angaben zur MLBF stehen schon drin. Der Generator läuft in Ihrem Browser, ohne Anmeldung, und speichert Ihre Eingaben nicht.</p>

<h2>Erst prüfen, dann erklären</h2>
<p>Ihre Erklärung kann nur beschreiben, was Sie geprüft haben. Einen ersten Eindruck gibt der <a href="https://vorlagen.soergel-design.de/website-check/">kostenlose Website-Check</a>. Prüfen Sie lieber selbst im Detail, finden Sie das Werkzeug dafür offen auf GitHub: <a href="https://github.com/Christof999/bfsg-schnellcheck">bfsg-schnellcheck</a> testet mehrere Seiten mit axe-core und fasst die Fehler auf Deutsch zusammen.</p>
<p>Automatische Tests erkennen nur einen Teil der Probleme. Tastaturbedienung im Checkout, Fokusreihenfolge und verständliche Fehlermeldungen muss ein Mensch durchklicken. Das übernimmt der <a href="https://vorlagen.soergel-design.de/barrierefreiheit-check/">Barrierefreiheits-Check als PDF-Bericht</a>: 79 € für bis zu 10 Seiten, 129 € für bis zu 30 Seiten, Endpreise mit Zahlung nach Lieferung. Der Bericht sortiert die Fehler nach Priorität und zeigt, wie Sie sie beheben. Seine Ergebnisse übernehmen Sie direkt in Ihre Erklärung.</p>
<p>Muss die Website selbst umgebaut werden, finden Sie den Ablauf unter <a href="/leistungen">Leistungen</a> und Beispiele unter <a href="/referenzen">Referenzen</a>. Oder Sie <a href="/kontakt">schicken mir die Adresse Ihres Shops</a>.</p>
`.trim(),
  },
  {
    id: 'local-website-handwerk',
    slug: 'website-handwerk-leistungen-anfrage',
    title: 'Website fürs Handwerk: Leistungen, Anfahrt, Anruf — der Rest ist Beiwerk',
    metaDescription:
      'Website für Handwerk: welche Seiten wirklich nötig sind, wie Leistungen gesucht werden und warum der Anruf auf dem Handy oben liegen muss — ohne Baukasten-Floskeln.',
    publishedAt: '2026-09-15T12:00:00.000Z',
    content: `
<p>Eine Handwerker-Website scheitert selten am Logo. Sie scheitert, weil niemand in drei Sekunden versteht, was der Betrieb tut, wo er tätig ist und wie man ihn erreicht. Die Startseite erzählt von „Qualität und Tradition“. Die Suche lautete „Glastür Merkendorf“ oder „Holzernte Landkreis Ansbach“.</p>
<p>Was drauf muss, ist kurz. Der Rest — Animationen, Zitate ohne Namen, ein Slider mit vier identischen Baustellenfotos — hält nur auf.</p>

<h2>Drei Dinge, die oben stehen</h2>
<ul>
<li><strong>Das Gewerk in der Sprache der Suche.</strong> Duschkabinen, nicht „Glasarbeiten aller Art“. Durchforstung, nicht „alles rund um den Wald“.</li>
<li><strong>Das Einsatzgebiet.</strong> Merkendorf, Ansbach, Mittelfranken — so, wie der Betrieb wirklich fährt. Nicht „deutschlandweit“, wenn der Radius 40 Kilometer ist.</li>
<li><strong>Der Weg zur Anfrage.</strong> Telefon und Formular auf dem Handy ohne Scrollen durch ein Manifest. Anrufe kommen von der Baustelle, nicht vom Schreibtisch.</li>
</ul>
<p>Impressum, Datenschutz, echte Adresse: Pflicht, nicht Folie. Google prüft, ob Name, Adresse und Telefon auf der Seite dieselben sind wie im Unternehmensprofil. Weichen sie ab, gewinnt oft keins von beiden.</p>

<h2>Welche Unterseiten sich lohnen</h2>
<p>Eine Startseite mit vier Kacheln reicht, wenn das Angebot schmal ist. Sobald zwei Gewerke oder zwei Orte durcheinandergehen, brauchen sie eigene URLs. Sonst rankt nichts davon, und die Startseite bleibt eine Mischung, der Google kein Thema zuordnet.</p>
<p>Beispiele, die online stehen: die Glaserei <a href="https://www.der-glasermeister.de">der-glasermeister.de</a>, der Forstbetrieb <a href="https://weiss-forst.de">weiss-forst.de</a>, die Vermittlung <a href="https://www.allinhandwerk.de">allinhandwerk.de</a> — beschrieben unter den <a href="/referenzen">Referenzen</a>. Nicht als Moodboard. Als Adressen.</p>

<h2>Was Sie weglassen können</h2>
<p>Stockfotos von Händeschütteln. „Ihre Zufriedenheit ist unser Antrieb.“ Eine Galerie ohne Beschriftung, in der niemand erkennt, ob das die eigene Baustelle war. Ein Chat-Widget, das nachts „gleich antwortet“ und tagsüber niemand liest.</p>
<blockquote>Die Website ist die digitale Werkstatt-Einfahrt. Wer sie nicht findet, klingelt nicht.</blockquote>
<p>Ob Baukasten oder eigene Seite, steht in <a href="/blog/website-baukasten-oder-individuell">Baukasten oder individuell</a>. Wie das Google-Profil dazugehört, in <a href="/blog/google-unternehmensprofil-handwerk">Google-Unternehmensprofil</a>. Webdesign vor Ort: <a href="/webdesign-ansbach">Ansbach</a>, <a href="/webdesign-merkendorf">Merkendorf</a>, <a href="/webdesign-gunzenhausen">Gunzenhausen</a>, <a href="/webdesign-mittelfranken">Mittelfranken</a>. <a href="/kontakt">Ablauf besprechen</a>.</p>
`.trim(),
  },
  {
    id: 'local-website-baukasten',
    slug: 'website-baukasten-oder-individuell',
    title: 'Website: Baukasten oder eigene Seite — wann die Vorlage kippt',
    metaDescription:
      'Wix, Jimdo, Homepage-Baukasten oder eigene Website: wann die Vorlage reicht, wann Google sie nicht zuordnen kann, und was eine individuelle Seite für Handwerk wirklich ändert.',
    publishedAt: '2026-09-15T11:00:00.000Z',
    content: `
<p>Ein Baukasten ist nicht „unprofessionell“. Er ist schnell, oft günstig und für eine einmalige Ankündigung völlig in Ordnung. Er kippt, wenn die Seite gefunden werden soll — und zwar von Leuten, die nicht den Firmennamen googeln, sondern das Gewerk und den Ort.</p>
<p>Dann sehen Vorlagen gleich aus: dieselben Überschriften, dieselben Ladezeiten, keine eigenen Adressen für Leistungen. Google hat wenig, woran es den Betrieb von zwölf anderen im Landkreis unterscheiden kann.</p>

<h2>Der Baukasten reicht, wenn</h2>
<ul>
<li>Sie vor allem den Namen teilen („unsere neue Adresse“)</li>
<li>eine Seite genügt, ohne Leistungs-URLs</li>
<li>niemand die Texte später monatlich anfassen muss, außer Ihnen im Login</li>
<li>Sie das Risiko akzeptieren, dass das Layout in zwei Jahren der Mode von 2024 folgt</li>
</ul>

<h2>Die Vorlage kippt, wenn</h2>
<ul>
<li>zwei Gewerke eigene Suchen haben (Dach und Sanitär sind nicht dieselbe Seite)</li>
<li>Maps und die Website dieselben Daten tragen müssen, ohne dass jemand sie an drei Stellen pflegt</li>
<li>die Seite später eine kleine App, ein Formular mit Logik oder eine Schnittstelle tragen soll</li>
<li>der Baukasten die Domain, die E-Mails oder das SSL zur Verhandlungsmasse macht, sobald Sie wechseln</li>
</ul>
<p>Dann ist „individuell“ kein Geschmack. Es ist: eigene URLs, eigener Code, Hosting, das Ihnen gehört, Texte, die nicht in einem Theme-Slot enden. Unter <a href="/leistungen">Leistungen</a> ist das der Web-Teil. Die Programme unter <a href="/software">Software</a> sind derselbe Gedanke für den Betrieb hinter der Website.</p>

<h2>Was individuell nicht heißen muss</h2>
<p>Kein sechsmonatiges Branding-Projekt. Kein Shop, den niemand bestellt. Eine Unternehmensseite mit klaren Leistungen, Impressum, Kontakt, mobil bedienbar — in Wochen, nicht in Quartalen, wenn Texte und Bilder liegen.</p>
<blockquote>Der Baukasten spart den Start. Er wird teuer, wenn Sie ihn verlassen müssen und nichts mitnehmen außer einem PDF-Export.</blockquote>
<p>Was auf einer Handwerker-Seite stehen muss: <a href="/blog/website-handwerk-leistungen-anfrage">Leistungen, Anfahrt, Anruf</a>. Ortsseiten: <a href="/webdesign-ansbach">Webdesign Ansbach</a>. Beispiele: <a href="/referenzen">Referenzen</a>. <a href="/kontakt">An Ihrer bestehenden Seite festmachen</a>.</p>
`.trim(),
  },
  {
    id: 'local-google-unternehmensprofil',
    slug: 'google-unternehmensprofil-handwerk',
    title: 'Google-Unternehmensprofil fürs Handwerk: dieselbe Adresse wie auf der Website',
    metaDescription:
      'Google-Unternehmensprofil im Handwerk: Name, Adresse, Telefon wie im Impressum, Kategorien, Fotos, ohne dass Maps und Website zwei verschiedene Betriebe erzählen.',
    publishedAt: '2026-09-15T10:00:00.000Z',
    content: `
<p>Viele Anfragen kommen nicht über die Website-Suche. Sie kommen über die Karte. Das Unternehmensprofil ist dann die Tür — und die Website die Werkstatt dahinter. Zeigen beide eine andere Adresse, eine andere Telefonnummer, einen anderen Namen, glaubt Google keinem von beiden so recht.</p>
<p>Lokale Sichtbarkeit ist kein Trick mit Keywords in der Beschreibung. Es ist Konsistenz: NAP (Name, Adresse, Telefon) an einer Wahrheit, Kategorien, die zum Gewerk passen, Fotos, die den Betrieb zeigen, Öffnungszeiten, die stimmen.</p>

<h2>Was im Profil stehen muss</h2>
<ul>
<li>Genau der Name wie im Impressum — ohne erfundenes „24h Notdienst“, wenn niemand nachts rangeht</li>
<li>Straße, PLZ, Ort wie auf der Website</li>
<li>Die Telefonnummer, die jemand wirklich abnimmt</li>
<li>Die Website-URL, die auch geladen werden kann — nicht eine Facebook-Seite als Ersatz</li>
<li>Eine Hauptkategorie, die das Gewerk trifft, plus wenige Zusatzkategorien, keine zwanzig</li>
</ul>
<p>Beschreibungen, die „bester Handwerker Mittelfranken“ behaupten, ohne Beleg, helfen nicht. Sätze, die sagen, was der Betrieb tut und wo, schon. Bewertungen kommen, wenn Kunden sie hinterlassen — nicht, wenn jemand welche erfindet. Erfundene Sterne sind ein Risiko, kein SEO-Hack.</p>

<h2>Website und Profil zusammen denken</h2>
<p>Das Profil schickt Leute auf die Seite. Die Seite muss denselben Betrieb zeigen: Kontakt, Leistungen, Impressum. Wenn die Website ein Baukasten ohne Ort ist, kann das Profil noch so gepflegt sein — die Landung überzeugt nicht.</p>
<p>Für Betriebe in der Fläche (Merkendorf, Ansbach, Gunzenhausen) zählt das Profil oft mehr als ein Blogtext. Die Suche ist lokal und mit Absicht. Deshalb gehören die Ortsseiten wie <a href="/webdesign-ansbach">Webdesign Ansbach</a> oder <a href="/webdesign-gunzenhausen">Webdesign Gunzenhausen</a> und das Profil zusammen, nicht nacheinander „irgendwann“.</p>
<blockquote>Maps ist die Einfahrt. Die Website ist, was man sieht, wenn man reinkommt. Beides muss denselben Hof zeigen.</blockquote>
<p>Was die Website selbst tragen muss: <a href="/blog/website-handwerk-leistungen-anfrage">Website fürs Handwerk</a>. Wann ein Baukasten nicht mehr reicht: <a href="/blog/website-baukasten-oder-individuell">Baukasten oder individuell</a>. <a href="/kontakt">Profil und Seite gegeneinanderhalten</a>.</p>
`.trim(),
  },
  {
    id: 'local-e-rechnung',
    slug: 'e-rechnung-handwerk-xrechnung-zugferd',
    title: 'E-Rechnung im Handwerk: XRechnung und ZUGFeRD, ohne den Ablauf umzubauen',
    metaDescription:
      'E-Rechnungspflicht im Handwerk: Empfang seit 2025, XRechnung und ZUGFeRD erklärt. Welche Felder der Beleg braucht und wie Angebot, Rechnung und Archiv zusammenpassen.',
    publishedAt: '2026-09-14T19:00:00.000Z',
    content: `
<p>Seit 2025 müssen inländische Unternehmen E-Rechnungen empfangen können. Nicht „irgendwann digital“, sondern strukturiert: XML, das eine Maschine liest, nicht nur ein PDF, das jemand ausdruckt. Viele Betriebe haben das Empfangspostfach umgestellt und den Ausgang noch nicht — und merken erst bei der ersten Ablehnung, dass der eigene Beleg die Pflichtfelder nicht trägt.</p>
<p>Der Fehler ist, die E-Rechnung als extra Modul zu denken. Sie ist dasselbe Angebot, dieselbe Position, dieselbe Steuer — nur in einem Format, das das Finanzamt und das Steuerbüro maschinell prüfen. Wer Angebot, Lieferschein und Rechnung schon auseinander entstehen lässt, hat die Daten. Wer jeden Beleg neu tippt, baut die Pflicht zweimal.</p>

<h2>Was Pflicht ist — und was noch Übergangszeit hat</h2>
<p>Empfangen müssen inländische B2B-Rechnungen im strukturierten Format seit dem 1. Januar 2025 möglich sein. Ausstellen dürfen viele Betriebe in der Übergangszeit noch als PDF; die Ausstellungspflicht kommt gestaffelt (größere Unternehmen früher, die übrigen später). Stichtage verschieben sich in der politischen Debatte — maßgeblich ist, was euer Steuerbüro für <em>euren</em> Umsatz und eure Rechtsform ansetzt, nicht ein Blogtext.</p>
<p>Was sich nicht verschiebt: ein reines Fotos vom Papierbeleg reicht auf Dauer nicht als E-Rechnung. Es braucht strukturierte Daten. Die gängigen Wege:</p>
<ul>
<li><strong>XRechnung</strong> — XML, vor allem öffentliche Auftraggeber, oft über Leitweg-ID</li>
<li><strong>ZUGFeRD / Factur-X</strong> — PDF, in dem das XML steckt; der Mensch sieht die Rechnung, die Maschine liest denselben Satz</li>
</ul>
<p>Welches Format zu welchem Auftraggeber passt, lest ihr im Ratgeber unserer Handwerkersoftware Werkbank: <a href="https://werkbank.info/de/blog/zugferd-oder-xrechnung-im-handwerk">ZUGFeRD oder XRechnung im Handwerk</a>.</p>

<h2>Welche Felder der Beleg tragen muss</h2>
<p>Unabhängig vom Format fallen Betriebe über dieselben Lücken: fehlende Leitweg-ID bei der Kommune, falsche Steuernummer, Positionen ohne Einheit, Skonto als Freitext statt als strukturierte Kondition, eine Rechnungsnummer, die schon einmal vergeben war. Das sind keine Layout-Probleme. Das sind Stammdaten- und Nummernkreis-Probleme.</p>
<p>In <a href="/software#auftrag-rechnung">Auftrag &amp; Rechnung</a> entstehen Belege auseinander. Dieselbe Position, die im Angebot stand, steht in der Rechnung — mit Steuersatz, Menge, Artikel. Genau diese Kontinuität braucht eine E-Rechnung. Ein extra „E-Rechnungs-Button“ auf einem isolierten PDF heilt das nicht.</p>
<p>Zwei Fälle brauchen zusätzliche Angaben: <a href="https://werkbank.info/de/blog/e-rechnung-bauleistungen-paragraph-13b-ustg">Bauleistungen nach § 13b UStG</a> und <a href="https://werkbank.info/de/blog/e-rechnung-abschlagsrechnung-schlussrechnung-aufmass">Abschlags- und Schlussrechnungen</a>. Beide beschreiben wir bei Werkbank mit Checkliste.</p>

<h2>Empfang: wo die meisten Büros hängen bleiben</h2>
<p>Lieferanten schicken XRechnung an info@, ZUGFeRD an buchhaltung@ und ein Foto vom Kassenbon an das Handy. Der <a href="/blog/ki-posteingang-lieferantenrechnungen">Posteingang</a> muss XML, PDF-mit-XML und Foto unterscheiden. Wo strukturierte Daten da sind, werden sie übernommen. Wo nur ein Bild da ist, bleiben Felder leer — raten darf die Auswertung nicht, sonst landet ein falscher Betrag in der Buchhaltung.</p>
<blockquote>Die E-Rechnung ist kein neues Programm. Sie ist der Test, ob Angebot, Rechnung und Archiv schon denselben Satz sprechen.</blockquote>

<h2>Was ihr intern klären solltet</h2>
<ul>
<li>Welche Adresse Empfangsrechnungen entgegennimmt — eine, nicht vier</li>
<li>Ob das Steuerbüro XRechnung, ZUGFeRD oder DATEV-Belegbild erwartet</li>
<li>Ob eure Ausgangsrechnungen die Pflichtfelder schon im Beleg haben, bevor jemand „exportieren“ drückt</li>
</ul>
<p>Wie Belege bei euch konkret aussehen, steht unter <a href="/software#auftrag-rechnung">Software · Auftrag &amp; Rechnung</a>. Den Empfang beschreibt <a href="/blog/eingangsrechnungen-email-skonto-ocr">Eingangsrechnungen aus der Mail</a>. <a href="/kontakt">Ablauf besprechen</a>.</p>
`.trim(),
  },
  {
    id: 'local-datev-nachweis',
    slug: 'datev-nachweis-taegliche-arbeitszeit-handwerk',
    title: 'Nachweis der täglichen Arbeitszeit: was das Lohnbüro von DATEV erwartet',
    metaDescription:
      'DATEV-Nachweis der täglichen Arbeitszeit im Handwerk: eine Zeile pro Tag, Abwesenheit mit Regelarbeitszeit, Azubi-Kürzel, keine stillen Korrekturen nach dem Abschluss.',
    publishedAt: '2026-09-14T18:00:00.000Z',
    content: `
<p>Das Lohnbüro will nicht eure Fotos von der Baustelle. Es will den Nachweis der täglichen Arbeitszeit: eine nachvollziehbare Zeile pro Kalendertag, im Format, das DATEV schluckt. Kommt der Nachweis als zusammenkopierte Excel, kommen jeden Monat dieselben Rückfragen — und die Abrechnung wartet.</p>
<p>§ 16 Arbeitszeitgesetz verpflichtet den Arbeitgeber, die über die werktägliche Arbeitszeit hinausgehende Arbeitszeit aufzuzeichnen. In der Praxis verlangt das Lohnbüro oft den ganzen Monat, inklusive der Tage, an denen niemand gestempelt hat. Genau darin unterscheiden sich „wir haben eine App“ und „das Büro akzeptiert den Export“.</p>

<h2>Was in der DATEV-Zeile stehen muss</h2>
<p>Mehrere Stempelungen eines Tages werden zusammengefasst. Abwesenheitstage stehen mit ihrer Regelarbeitszeit drin — Urlaub, Krank, Feiertag — sonst weist das Blatt nur die gestempelten Stunden aus, nicht die bezahlten. Ein Kürzel sagt, woher die Stunden kommen. Azubis brauchen ein eigenes Kürzel für Berufsschultage; das ist kein nettes Extra, das ist das, wonach die Lohnbuchhaltung ausdrücklich fragt.</p>
<p>Was einmal abgerechnet ist, darf sich nicht stillschweigend ändern. Eine Korrektur nach dem Export ohne Bearbeiter, Zeitpunkt und Grund ist für das Lohnbüro dasselbe wie kein Nachweis.</p>

<h2>Was das Lohnbüro nicht braucht</h2>
<p>Den Projektbericht mit Material und Fotos. Den braucht ihr im Haus, für Nachkalkulation und Nachträge. Ans Lohnbüro geht ein schmales PDF: Tage, Stunden, Kürzel. Zwei Berichte, ein Knopf — nicht eine Tabelle, die jemand für beide Zwecke zurechtschneidet.</p>
<p>Wie die <a href="/software#zeiterfassung">Zeiterfassung</a> das DATEV-Format baut, steht im Beitrag <a href="/blog/zeiterfassung-handwerk-baustelle-datev">Stempeln aufs Projekt</a>. Hier zählt die Schnittstelle nach draußen: welche Spalte das Büro erwartet, und dass Pausen schon nach Gesetz in der Summe stecken, nicht als nachträglicher Abzug in der Kanzlei.</p>

<h2>Typische Gründe, warum der Export zurückkommt</h2>
<ul>
<li>Tage ohne Zeile (Feiertag „einfach leer gelassen“)</li>
<li>Überstunden, die im Monat nicht auf einem Konto liegen</li>
<li>Korrekturen ohne Grund nach dem Stichtag</li>
<li>Azubi-Berufsschule wie normale Arbeitszeit gebucht</li>
</ul>
<blockquote>Der Monatsabschluss ist kein Nachmittag im Büro. Er ist der Test, ob der Monat schon währenddessen dokumentiert wurde.</blockquote>
<p>Pausen und Raster beschreibt <a href="/blog/pausen-arbeitszeitgesetz-zeiterfassung">Pausen nach Arbeitszeitgesetz</a>. Den Weg vom Stempel zur Rechnung <a href="/blog/stundenzettel-abschaffen-baustelle-rechnung">Stundenzettel abschaffen</a>. <a href="/kontakt">Ablauf mit dem Lohnbüro abstimmen</a>.</p>
`.trim(),
  },
  {
    id: 'local-stundenzettel',
    slug: 'stundenzettel-abschaffen-baustelle-rechnung',
    title: 'Stundenzettel abschaffen: von der Baustelle in die Rechnung',
    metaDescription:
      'Stundenzettel im Handwerk ersetzen: stempeln aufs Projekt, Material und Fotos am Eintrag, Stunden ohne Abtippen in die Nachkalkulation und die Rechnung übernehmen.',
    publishedAt: '2026-09-14T17:00:00.000Z',
    content: `
<p>Der Stundenzettel ist selten das Problem. Das Problem ist der Weg danach: jemand entziffert ihn, tippt ihn ab, legt ihn neben das Angebot und hofft, dass Nachträge noch im Kopf sind. Bis die Rechnung rausgeht, ist die Stunde drei Mal angefasst — und einmal verloren.</p>
<p>Abschaffen heißt nicht „keine Zeiten mehr erfassen“. Es heißt, die Stunde dort festzuhalten, wo sie entsteht, und sie danach nur noch zu bewegen. Nicht neu zu tippen.</p>

<h2>Warum der Zettel immer hinterherhinkt</h2>
<p>Auf der Baustelle zählt, welches Projekt, welche Pause, welches Material, welches Foto. Der Zettel hat Platz für Kommen und Gehen. Der Rest wandert nach WhatsApp. Drei Monate später sucht niemand mehr in der Gruppe, und der Nachtrag ist nicht belegbar.</p>
<p>Im Büro entsteht daraus eine zweite Wahrheit: die Excel, die „ungefähr“ zum Angebot passt. Die Nachkalkulation kommt, wenn überhaupt, nach der Schlussrechnung. Dann ist es zu spät, die Position zu ändern.</p>

<h2>Der Weg, der ohne Zettel auskommt</h2>
<ol>
<li>Stempeln auf das Projekt, Pause nach Gesetz, Material und Foto am selben Eintrag — auch im Funkloch, nachgeschoben sobald Netz da ist.</li>
<li>Am Abend sieht die Bauleitung denselben Eintrag. Korrekturen mit Grund, nicht mit Radiergummi.</li>
<li>Die Nachkalkulation legt Soll aus dem Angebot neben Ist aus den Stunden. Angehakt wird übernommen.</li>
<li>Die Rechnung enthält Nachträge als eigene Zeile, mit dem Foto als Nachweis.</li>
</ol>
<p>Die App dafür ist die <a href="/software#zeiterfassung">Zeiterfassung</a>, beschrieben unter <a href="/blog/zeiterfassung-handwerk-baustelle-datev">Stempeln aufs Projekt, nicht ins Leere</a>. Die Übernahme in den Beleg steht in <a href="/blog/nachkalkulation-soll-ist-handwerk">Nachkalkulation Soll/Ist</a> und im Programm <a href="/software#auftrag-rechnung">Auftrag &amp; Rechnung</a>.</p>

<h2>Was ihr nicht digitalisieren müsst, bevor der Zettel wegkann</h2>
<p>Nicht das ganze ERP. Nicht die Finanzbuchhaltung. Den einen Medienbruch zwischen Baustelle und Rechnung. Wer parallel noch DATEV fürs Lohnbüro braucht, hängt denselben Eintrag an den <a href="/blog/datev-nachweis-taegliche-arbeitszeit-handwerk">Nachweis der täglichen Arbeitszeit</a> — zwei Exporte, eine Erfassung.</p>
<blockquote>Der Stundenzettel verschwindet nicht, indem man ihn scannt. Er verschwindet, wenn niemand mehr etwas abtippt.</blockquote>
<p><a href="/kontakt">Ablauf anschauen</a> — oft reicht, den ersten Gewerk oder die erste Kolonne umzustellen, nicht den ganzen Betrieb an einem Montag.</p>
`.trim(),
  },
  {
    id: 'local-nachkalkulation-seo',
    slug: 'nachkalkulation-soll-ist-handwerk',
    title: 'Nachkalkulation Soll/Ist im Handwerk — bevor die Rechnung rausgeht',
    metaDescription:
      'Nachkalkulation im Handwerk: Angebot als Soll, Zeiterfassung als Ist, Nachträge belegbar. Warum Excel nach der Schlussrechnung zu spät kommt.',
    publishedAt: '2026-09-14T16:00:00.000Z',
    content: `
<p>Nachkalkulation nach der Schlussrechnung ist Buchhaltung der Vergangenheit. Sie erklärt, warum das Projekt nichts gebracht hat. Sie ändert den Beleg nicht mehr. Betriebe, die mit Aufmaß, Nachträgen und Teilrechnungen arbeiten, brauchen den Vergleich, <em>bevor</em> die Position rausgeht.</p>
<p>Soll ist das Angebot. Ist sind die gestempelten Stunden, die Mengen, der Azubi-Satz. Stehen beide Zeile für Zeile, sieht man die Abweichung — und kann sie als Nachtrag schreiben, statt sie zu schlucken.</p>

<h2>Warum Excel dafür die falsche Stelle ist</h2>
<p>Excel kennt das Angebot als Kopie, die Stunden als dritte Tabelle, die Azubis als Handnotiz. Sobald jemand eine Position im Angebot ändert, driftet die Kalkulation. Sobald Stunden „ungefähr“ zugeordnet werden, lügt das Ist. Und Fotos vom Mehrverbrauch liegen nicht in der Tabelle.</p>
<p>Die Stelle, an der Soll und Ist zusammengehören, ist die Rechnung — nicht ein Controlling-Ordner. In <a href="/software#auftrag-rechnung">Auftrag &amp; Rechnung</a> holt die Nachkalkulation die Stunden aus der <a href="/software#zeiterfassung">Zeiterfassung</a>. Angehakt wird übernommen. Was zusätzlich verbaut wurde, steht als eigene Zeile, mit Baustellenfoto.</p>

<h2>Was schiefgeht, wenn der Satz fehlt</h2>
<ul>
<li>Azubi-Stunden laufen über den Facharbeitersatz — das Angebot war kalkuliert, die Rechnung nicht</li>
<li>Nachträge ohne Menge und Nachweis, der Kunde streicht sie</li>
<li>Teilrechnungen, die das Soll nicht fortschreiben, Schlussrechnung als Überraschung</li>
</ul>
<p>Der ausführliche Weg durch das Programm steht unter <a href="/blog/auftrag-rechnung-soll-ist-nachkalkulation">Auftrag &amp; Rechnung: Soll gegen Ist</a>. Hier zählt der Zeitpunkt: Nachkalkulation ist ein Schritt <em>in</em> der Abrechnung, kein Projekt danach.</p>
<p>Den Stundensatz im Soll rechnen wir im Ratgeber unserer Handwerkersoftware Werkbank an einem Beispiel vor: <a href="https://werkbank.info/de/blog/stundenverrechnungssatz-produktive-stunden">Stundenverrechnungssatz und produktive Stunden</a>.</p>
<blockquote>Die Frage ist nicht, ob nachkalkuliert wird. Die Frage ist, ob das noch rechtzeitig passiert, um den Beleg zu ändern — oder erst in der Auswertung des Vorjahres.</blockquote>

<h2>GAEB und Leistungsverzeichnis</h2>
<p>Kommt das Soll aus einer Ausschreibung, muss das Leistungsverzeichnis maschinell rein, nicht abgeschrieben. Sonst ist schon das Soll falsch, und jeder Ist-Vergleich misst gegen einen Tippfehler. Dazu: <a href="/blog/gaeb-leistungsverzeichnis-angebot">GAEB ins Angebot</a>.</p>
<p><a href="/kontakt">Nachkalkulation am eigenen Ablauf prüfen</a>.</p>
`.trim(),
  },
  {
    id: 'local-eingangsrechnungen-seo',
    slug: 'eingangsrechnungen-email-skonto-ocr',
    title: 'Eingangsrechnungen aus der Mail: PDF lesen, Skonto sehen, nicht abtippen',
    metaDescription:
      'Eingangsrechnungen aus E-Mail und PDF auslesen: Lieferant, Betrag, Skontofrist. Warum der Anhang mit muss und leere Felder besser sind als geratene Beträge.',
    publishedAt: '2026-09-14T15:00:00.000Z',
    content: `
<p>Skonto verfällt nicht, weil niemand zahlen wollte. Es verfällt, weil die Rechnung in info@ lag, das PDF nicht geöffnet war und die Frist in keiner Liste stand. Vier Postfächer, ein Chef auf dem Handy, ein Ordner „Rechnungen 2026“ auf dem Desktop — das ist der typische Eingang.</p>
<p>Abtippen löst das nicht. Bis die Nummer in der Tabelle steht, ist die Frist oft vorbei. Lesen lassen löst es nur, wenn der Anhang mitgeht und ein Mensch freigibt.</p>

<h2>Warum der Mailtext nicht reicht</h2>
<p>„Anbei unsere Rechnung“ enthält keinen Betrag. Der steht im PDF, in der XRechnung, auf dem Foto vom Papier. Eine Auswertung, die nur den Mailkörper sieht, sortiert höflich und lässt die Arbeit liegen. Deshalb geht der Anhang in dieselbe Auswertung wie der Text.</p>
<p>Herauskommen müssen Kategorie, Lieferant, Nummer, Netto, Steuer, Rechnungsdatum, Fälligkeit, Skontofrist, IBAN — oder ein leeres Feld, wenn es im Beleg nicht steht. Ein geratener Betrag in der Buchhaltung ist teurer als ein leeres Feld.</p>

<h2>Was automatisch weitergeht</h2>
<p>Rechnung und Mahnung landen als Eingangsrechnung im Status „Ausstehend“, Beleg inklusive. Freigabe, Kostenstelle, Zahlung bleibt beim Menschen. Dieselbe Mail darf nicht zweimal zur Rechnung werden (Message-ID). Eigene Ausgangsrechnungen, intern weitergeleitet, bleiben draußen — erkannt am Rechnungssteller, nicht am Absender.</p>
<p>Der <a href="/software#posteingang">Posteingang</a> macht genau das; der Praxisablauf steht unter <a href="/blog/ki-posteingang-lieferantenrechnungen">KI-Posteingang</a>. Von dort in <a href="/software#auftrag-rechnung">Auftrag &amp; Rechnung</a>, später ins <a href="/blog/lieferantenrechnung-freigabe-datev-monatsbuendel">Monatsbündel fürs Steuerbüro</a>.</p>

<h2>Skonto in der Liste, nicht im Kopf</h2>
<p>Eine Liste, die nach Fälligkeit und Skonto sortiert, ersetzt das „ich guck später nochmal ins Postfach“. Wer 2 % in zehn Tagen liegen lässt, finanziert den Lieferanten. Das ist kein KI-Feature. Das ist eine Spalte, die sichtbar ist.</p>
<blockquote>Rechnungen werden nicht mehr abgetippt, sondern geprüft. Skontofristen stehen in der Liste, statt ungelesen zu verfallen.</blockquote>
<p>Wie ihr eine E-Rechnung technisch und fachlich prüft und danach ablegt, lest ihr im Ratgeber unserer Handwerkersoftware Werkbank: <a href="https://werkbank.info/de/blog/e-rechnung-pruefen-und-gobd-konform-archivieren">E-Rechnung prüfen und GoBD-konform archivieren</a>.</p>
<p>E-Rechnung als XML gehört in denselben Eingang — <a href="/blog/e-rechnung-handwerk-xrechnung-zugferd">XRechnung und ZUGFeRD</a>. <a href="/kontakt">Posteingang anschauen</a>.</p>
`.trim(),
  },
  {
    id: 'local-gaeb',
    slug: 'gaeb-leistungsverzeichnis-angebot',
    title: 'GAEB ins Angebot: Leistungsverzeichnis einlesen statt aus dem PDF abschreiben',
    metaDescription:
      'GAEB-Datei ins Angebot: Leistungsverzeichnis einlesen, Positionen behalten, nicht aus dem Ausschreibungs-PDF abtippen. Für Betriebe mit Aufmaß und Nachträgen.',
    publishedAt: '2026-09-14T14:00:00.000Z',
    content: `
<p>Ausschreibungen kommen als GAEB-Datei und parallel als PDF, das „zum Lesen“ gedacht ist. Wer die Positionen aus dem PDF abschreibt, baut Tippfehler ins Soll. Jede spätere Nachkalkulation misst dann gegen einen Satz, den es so nie gab.</p>
<p>GAEB ist die maschinenlesbare Form des Leistungsverzeichnisses. Einlesen heißt: Ordnungszahlen, Mengen, Einheiten, Langtexte bleiben die der Ausschreibung. Kalkuliert wird darauf — nicht auf einer Abschrift.</p>

<h2>Was schiefgeht beim Abschreiben</h2>
<ul>
<li>Positionen rutschen, Mengen verdrehen sich, Einheiten (m² vs. m³) kippen</li>
<li>Nachträge lassen sich nicht mehr der Originalposition zuordnen</li>
<li>Die Rechnung enthält „ungefähr den Text“, der Prüfer der Vergabestelle kennt den Originalsatz</li>
</ul>
<p>In <a href="/software#auftrag-rechnung">Auftrag &amp; Rechnung</a> gehören Leistungsverzeichnisse und GAEB-Import ins Menü Kalkulation, nicht ins Nice-to-have. Daraus entsteht das Angebot. Aus dem Angebot Lieferschein und Rechnung — derselbe Positionsstamm.</p>

<h2>Was GAEB nicht ersetzt</h2>
<p>Das Aufmaß vor Ort. Die Entscheidung, welche Position ihr anbietet und welche nicht. Die Nachkalkulation, sobald gestempelt wird. GAEB liefert das Soll in einer Form, die sich nicht vertippt. Das Ist kommt aus der <a href="/blog/zeiterfassung-handwerk-baustelle-datev">Zeiterfassung</a>.</p>
<p>Wer selten ausschreibt, mag das PDF einmal abtippen. Wer regelmäßig öffentliche oder große private Ausschreibungen bedient, zahlt das Abschreiben in jeder Nachkalkulation noch einmal. Der Suchbegriff dafür ist nicht „Angebotssoftware“. Es ist „GAEB einlesen“.</p>
<blockquote>Das Leistungsverzeichnis ist der Vertrag in Tabellenform. Eine Abschrift ist ein zweiter Vertrag, den niemand unterschrieben hat.</blockquote>
<p>Wie Soll und Ist in der Rechnung zusammenkommen: <a href="/blog/nachkalkulation-soll-ist-handwerk">Nachkalkulation</a>. <a href="/kontakt">GAEB-Ablauf prüfen</a>.</p>
`.trim(),
  },
  {
    id: 'local-pausen-arbzg',
    slug: 'pausen-arbeitszeitgesetz-zeiterfassung',
    title: 'Pausen nach Arbeitszeitgesetz in der Zeiterfassung — nicht nach Gefühl',
    metaDescription:
      'Pausen im Handwerk nach Arbeitszeitgesetz: 30 Minuten ab 6 Stunden, 45 ab 9, Raster und vergessenes Ausstempeln. Was die App setzen muss, bevor das Lohnbüro fragt.',
    publishedAt: '2026-09-14T13:00:00.000Z',
    content: `
<p>Pausen nach Gefühl heißen: jemand schreibt 30 Minuten, obwohl der Tag neun Stunden hatte, oder niemand schreibt etwas, obwohl mittags auf der Baustelle gegessen wurde. Beides rächt sich nicht am Nachmittag. Es rächt sich im Nachweis, in der Prüfung, im Streit um Überstunden.</p>
<p>Das Arbeitszeitgesetz ist hier eindeutig genug, dass eine App es setzen kann — und eindeutig genug, dass ihr den Einzelfall trotzdem mit Steuerberatung oder Anwalt klärt. Software ersetzt keine Rechtsberatung. Sie verhindert, dass der Standardfall jedes Mal neu verhandelt wird.</p>

<h2>Die Regel, die die Stempelung kennen muss</h2>
<p>Arbeitet jemand mehr als sechs Stunden, ist eine Pause von mindestens 30 Minuten vorgesehen; bei mehr als neun Stunden mindestens 45 Minuten. Die Pause kann gesplittet werden, aber nicht in beliebig kurze Fetzen. Kommen und Gehen auf ein 15-Minuten-Raster zu glätten, ist in vielen Betrieben vereinbart — dann muss das Raster für alle gelten, nicht nur wenn es dem Büro nützt.</p>
<p>Regionale Feiertage gehören hinterlegt, nicht jedes Jahr per Hand in die Liste. Vergessenes Ausstempeln darf nicht stillschweigend „Feierabend um 17 Uhr“ werden. Es muss auffallen.</p>

<h2>Was die App tun sollte — und was nicht</h2>
<ul>
<li>Setzen: Pause vorschlagen oder Pflichtfeld beim Ausstempeln, wenn die Dauer die Schwelle überschreitet</li>
<li>Dokumentieren: Korrektur mit Bearbeiter, Zeitpunkt, Grund</li>
<li>Nicht tun: Pausen erfinden, wo niemand eine genommen hat, nur damit der Export „sauber“ aussieht</li>
</ul>
<p>Die <a href="/software#zeiterfassung">Zeiterfassung</a> setzt Pausen nach Gesetz und glättet auf das Raster. Im <a href="/blog/datev-nachweis-taegliche-arbeitszeit-handwerk">DATEV-Nachweis</a> stecken sie in der Tagessumme. Wer den Zettel abschafft, muss genau das mitnehmen — sonst ist die digitale Stunde ungenauer als der Papierzettel.</p>
<blockquote>Eine Pause, die nur im Kopf des Poliers existiert, existiert für das Gesetz nicht. Eine Pause, die die App „schönrechnet“, auch nicht.</blockquote>
<p>Drei Fälle zum Durchspielen im Team findet ihr im Ratgeber unserer Handwerkersoftware Werkbank: <a href="https://werkbank.info/de/blog/pausen-in-der-zeiterfassung-richtig-abbilden">Pausen in der Zeiterfassung richtig abbilden</a>.</p>
<p>Mehr zum Stempel auf der Baustelle: <a href="/blog/zeiterfassung-handwerk-baustelle-datev">Stempeln aufs Projekt</a>. <a href="/kontakt">Regelwerk am Betrieb prüfen</a>.</p>
`.trim(),
  },
  {
    id: 'local-vergleich-standard',
    slug: 'handwerkersoftware-vergleich-standard-individuell',
    title: 'Clockin, Planvo, Lexware oder eigene Software — wann Standard reicht',
    metaDescription:
      'Handwerkersoftware vergleichen: Wann Clockin, Planvo oder Lexware reichen — und wann Soll/Ist, GAEB, DATEV-Nachweis und mehrere Firmen eine eigene Lösung brauchen.',
    publishedAt: '2026-09-14T12:00:00.000Z',
    content: `
<p>Standardsoftware ist nicht falsch. Sie ist falsch, wenn der Betrieb um das Programm herumgebaut wird: Extra-Excel für Nachträge, extra Ordner für GAEB, extra Mail an das Lohnbüro, weil der Export die Azubis nicht kann. Dann zahlt ihr die Lizenz und die Schattenprozesse.</p>
<p>Clockin, Planvo, Lexware und vergleichbare Pakete sind gut, wenn der Ablauf in ihr Raster passt: stempeln, einfach abrechnen, Stammdaten aus der Schublade. Sie werden eng, sobald Aufmaß, Nachträge, mehrere Firmen oder ein DATEV-Nachweis dazukommen, den das Lohnbüro ohne Rückfragen nimmt.</p>

<h2>Wann Standard die bessere Wahl ist</h2>
<ul>
<li>Ein Gewerk, überschaubare Projekte, keine Leistungsverzeichnisse</li>
<li>Stunden werden nicht positionsgenau nachkalkuliert</li>
<li>Das Steuerbüro nimmt DATEV-Unternehmen-online oder einen einfachen Export</li>
<li>Niemand im Haus will eine eigene Oberfläche pflegen</li>
</ul>
<p>Dann ist ein Abo oft günstiger als etwas bauen zu lassen. Punkt.</p>

<h2>Wann das Raster nicht mehr trägt</h2>
<ul>
<li>Soll aus dem Angebot muss neben Ist aus der Baustelle stehen, <em>bevor</em> die Rechnung rausgeht</li>
<li>GAEB soll Positionen liefern, nicht ein PDF zum Abtippen</li>
<li>Azubi-Sätze, Berufsschul-Kürzel, Überstundenkonto, Korrekturen mit Grund</li>
<li>Mehrere Firmen, getrennte Briefköpfe und Nummernkreise</li>
<li>Posteingang mit mehreren Adressen, der Belege in die Buchhaltung schiebt</li>
</ul>
<p>Genau dafür sind die drei Programme unter <a href="/software">Software</a> entstanden: <a href="/software#zeiterfassung">Zeiterfassung</a>, <a href="/software#auftrag-rechnung">Auftrag &amp; Rechnung</a>, <a href="/software#posteingang">Posteingang</a>. Einzeln nutzbar, zusammen ein Ablauf, in dem dieselbe Zahl einmal erfasst wird. Kein Marktplatz-ERP, das ihr in zwölf Modulen mietet.</p>

<h2>Fair bleiben</h2>
<p>Ein Vergleichstext, der nur „individuell ist besser“ sagt, ist Werbung. Individuell ist teurer in der Entstehung und günstiger, wenn der Schattenprozess sonst jeden Monat Stunden frisst. Standard ist schneller am Start und teurer, wenn ihr danach drei Werkzeuge danebenlegt.</p>
<blockquote>Die Frage ist nicht „welche App ist Platz 1?“. Die Frage ist, welche Zahl bei euch heute zweimal getippt wird.</blockquote>
<p>Den Medienbruch beschreiben <a href="/blog/stundenzettel-abschaffen-baustelle-rechnung">Stundenzettel abschaffen</a> und <a href="/blog/nachkalkulation-soll-ist-handwerk">Nachkalkulation</a>. <a href="/kontakt">Ehrlich gegen euren Ablauf halten</a>.</p>
`.trim(),
  },
  {
    id: 'local-datev-monatsbuendel',
    slug: 'lieferantenrechnung-freigabe-datev-monatsbuendel',
    title: 'Vom Lieferanten-PDF ins Steuerbüro: Beleg, Freigabe, DATEV-Monatsbündel',
    metaDescription:
      'Lieferantenrechnung aus der Mail, prüfen, freigeben, zum Monatsende ein PDF-Bündel ans Steuerbüro — mit Liste der fehlenden Belege, ohne doppeltes Verschicken.',
    publishedAt: '2026-09-14T11:00:00.000Z',
    content: `
<p>Das Steuerbüro bekommt zum Monatsende oft einen Ordner und eine mündliche Liste, was noch fehlt. Beides entsteht in der Hetze. Was fehlt, fällt auf, wenn die Buchhaltung nachfragt — nicht wenn ihr den Ordner zubindet.</p>
<p>Der Weg dorthin kann kurz sein: Mail wird zum Beleg, Beleg zur Eingangsrechnung, Eingangsrechnung zum Monatsbündel. Drei Stationen, eine Datei am Ende, plus eine Liste der Lücken.</p>

<h2>Station 1 — der Beleg kommt an</h2>
<p>PDF, Foto, XRechnung. Der <a href="/blog/eingangsrechnungen-email-skonto-ocr">Eingang aus der Mail</a> liest, was da ist, und lässt leer, was nicht da ist. Dubletten über die Message-ID. Weiterleitung aus dem eigenen Postfach bleibt eine Lieferantenrechnung, wenn der Rechnungssteller fremd ist.</p>

<h2>Station 2 — ein Mensch gibt frei</h2>
<p>Kategorie, Kostenstelle, „passt der Betrag“. KI darf hier nicht zahlen und nicht kontieren, als wäre sie die Buchhaltung. Freigabe mit Namen. Danach darf eine Korrektur der ausgelesenen Felder die Freigabe nicht überschreiben.</p>

<h2>Station 3 — das Bündel</h2>
<p>Alle Belege des Monats als ein PDF, auf Knopfdruck, an das Steuerbüro. Eine Begleitliste: was noch fehlt. Zweimal verschicken verhindert das Programm — sonst liegen zwei leicht verschiedene Stände in der Kanzlei. Der Bankabgleich hängt daran, weil Zahlung und Beleg zusammengehören; dazu <a href="/blog/bankabgleich-handwerk-kontoauszug">Kontoauszug zuordnen</a>.</p>
<p>Das sitzt in <a href="/software#auftrag-rechnung">Auftrag &amp; Rechnung</a>, gespeist vom <a href="/software#posteingang">Posteingang</a>. n8n kann denselben Weg bauen, wenn die Systeme schon stehen — <a href="/blog/n8n-automatisierung-handwerk-buero">n8n im Handwerksbüro</a>. Fertig gekauft oder gebaut: die Stationen bleiben dieselben.</p>
<blockquote>Ein Monatsbündel ohne fehlende-Belege-Liste ist ein Ordner mit Hoffnung.</blockquote>
<p><a href="/kontakt">Monatsabschluss mit dem Steuerbüro durchgehen</a>.</p>
`.trim(),
  },
  {
    id: 'local-bankabgleich',
    slug: 'bankabgleich-handwerk-kontoauszug',
    title: 'Bankabgleich im Handwerk: Kontoauszug zuordnen, ohne doppelte Buchung',
    metaDescription:
      'Bankabgleich für Handwerk: Kontoauszug einlesen, Umsätze Belegen zuordnen, denselben Auszug zweimal importieren ohne Doppelbuchung. Offene Posten sichtbar halten.',
    publishedAt: '2026-09-14T10:00:00.000Z',
    content: `
<p>Zahlungseingänge per Kontoauszug gegen offene Rechnungen zu halten, ist keine Hexerei — bis jemand denselben CSV-Export zweimal einliest oder eine Teilzahlung an die falsche Rechnung hängt. Dann ist der offene Posten „ausgeglichen“ und das Geld war für eine andere Baustelle.</p>
<p>Bankabgleich heißt: Umsätze kommen maschinell rein, Zuordnung wird vorgeschlagen, bestätigt wird von Hand. Ein zweiter Import desselben Auszugs darf nichts verdoppeln und darf bestätigte Zuordnungen nicht anfassen.</p>

<h2>Was der Abgleich können muss</h2>
<ul>
<li>Kontoauszug einlesen (was die Bank hergibt — CSV, CAMT, das Format ist zweitrangig, die Idempotenz nicht)</li>
<li>Vorschlag: dieser Umsatz zu diesem offenen Posten, über Betrag, Verwendungszweck, Debitor</li>
<li>Teilzahlungen und Skontoabzüge als das, was sie sind — nicht als „passt nicht, ignoriere ich“</li>
<li>Ausgangsseite: Lieferantenüberweisungen gegen freigegebene Eingangsrechnungen</li>
</ul>
<p>In <a href="/software#auftrag-rechnung">Auftrag &amp; Rechnung</a> ist der Bankabgleich Teil der Buchhaltung, nicht ein Extra-Tool. Offene Posten, Mahnstufen und Zahlungseingänge laufen in derselben Liste, aus der auch das <a href="/blog/lieferantenrechnung-freigabe-datev-monatsbuendel">Monatsbündel</a> gebaut wird.</p>

<h2>Was schiefgeht, wenn Excel den Abgleich macht</h2>
<p>Zwei Leute haken dieselben Zeilen, einer im Online-Banking, einer in der Rechnungsdatei. Am Freitag stimmt die Liquidität „ungefähr“. Am Montag fehlt eine Rechnung, die längst bezahlt war — oder umgekehrt. Ohne Kennung des Umsatzes (Bankreferenz) gibt es keine Idempotenz.</p>
<blockquote>Denselben Auszug zweimal einzulesen muss harmlos sein. Sonst traut sich niemand, den Import zu wiederholen, wenn die erste Datei unvollständig war.</blockquote>
<p>Eingangsseite: <a href="/blog/eingangsrechnungen-email-skonto-ocr">Rechnungen aus der Mail</a>. Ausgangsseite: <a href="/blog/auftrag-rechnung-soll-ist-nachkalkulation">Rechnung aus dem Angebot</a>. <a href="/kontakt">Abgleich am eigenen Konto durchspielen</a>.</p>
`.trim(),
  },
  {
    id: 'local-n8n-handwerk',
    slug: 'n8n-automatisierung-handwerk-buero',
    title: 'n8n im Handwerksbüro: welche Mails und Belege sich lohnen — und was KI nicht darf',
    metaDescription:
      'n8n-Automatisierung im Handwerk: Postfach, Belege, Drucker, CRM. Wo Workflows Tipparbeit sparen — und warum Freigabe, Zahlung und Zeitkorrektur beim Menschen bleiben.',
    publishedAt: '2026-09-14T09:00:00.000Z',
    content: `
<p>n8n ist kein zweites ERP. Es ist die Klammer zwischen Dingen, die ihr schon habt: Postfach, Ordner, Drucker, Steuerbüro, manchmal ein CRM. Im Handwerk lohnt es sich, wo dieselbe Mail jeden Tag dieselbe Klickfolge auslöst. Es lohnt sich nicht, wo jemand mit Namen geradesteht.</p>
<p>Die fertigen Programme unter <a href="/software">Software</a> decken Zeiterfassung, Rechnung und Posteingang ab. n8n greift, wenn etwas <em>daneben</em> liegt: ein alter Lexware-Export, ein Netzwerkdrucker in der Buchhaltung, eine Google-Tabelle, die das Büro nicht hergeben will, ein Telefonassistent für Standardanfragen.</p>

<h2>Workflows, die im Büro wirklich Zeit fressen</h2>
<ul>
<li>Rechnung per Mail → PDF speichern → umbenennen → drucken oder ins Archiv</li>
<li>Anfrage an info@ → Kategorie → Weiterleitung an den richtigen Meister</li>
<li>Monatsende → Belege sammeln → eine Mail an die Kanzlei</li>
<li>Stundenliste aus System A nach System B, weil niemand die Schnittstelle gekauft hat</li>
</ul>
<p>Das sind Kandidaten. Nicht „KI entscheidet, ob wir den Nachtrag anerkennen“.</p>

<h2>Wo KI helfen darf — und wo nicht</h2>
<p>Helfen: Beleg lesen, Mail in einem Satz zusammenfassen, Freitext von der Baustelle in Positionen vorschlagen, eine Frage an den eigenen Datenbestand. Nicht: Beträge raten, Rechnungen freigeben, Zahlungen auslösen, Arbeitszeiten korrigieren. Dieselbe Grenze steht in den Programmen; ein n8n-Workflow, der sie überschreitet, ist nur schneller falsch.</p>
<p>Datenschutz: Belege und Personalzeiten gehören in die EU, mit Auftragsverarbeitung. Ein Workflow, der PDFs an irgendein öffentliches Modell schickt, ist keine Automatisierung, sondern eine Datenweitergabe.</p>

<h2>n8n oder das fertige Programm?</h2>
<p>Wenn der Ablauf Zeiterfassung–Rechnung–Posteingang ist, spart das <a href="/software#symbiose">Zusammenspiel</a> der drei Programme die Klammer. Wenn Lexware bleibt und nur der Eingang sortiert werden soll, ist n8n oft der kürzere Weg als ein Umstieg. Beides darf sich mischen: Programm für den Kern, Workflow für den Rand.</p>
<blockquote>Eine Automatisierung ohne Freigabe ist keine Zeitersparnis. Sie ist ein Haftungsrisiko mit Zeitvorsprung.</blockquote>
<p>Belegstrecke ohne n8n: <a href="/blog/lieferantenrechnung-freigabe-datev-monatsbuendel">PDF bis DATEV</a>. Mit n8n am Rand: <a href="/leistungen#chapter-04">Automatisierung &amp; KI</a>. <a href="/kontakt">Welcher Rand bei euch Zeit frisst</a>.</p>
`.trim(),
  },
  {
    id: 'local-webapp-excel',
    slug: 'web-app-statt-excel-handwerk',
    title: 'Web-App statt Excel: wann Tabellen im Handwerk nicht mehr tragen',
    metaDescription:
      'Excel im Handwerk ersetzen: wann eine Web-App für Stunden, Aufträge oder ein Kundenportal sinnvoll ist — und wann eine Tabelle völlig reicht.',
    publishedAt: '2026-09-14T08:00:00.000Z',
    content: `
<p>Excel ist das beste Werkzeug der Welt — bis drei Leute dieselbe Datei meinen, der Polier sie auf dem Handy nicht bedienen kann und die Version „final_wirklich_v3“ die Wahrheit ist. Dann ist die Tabelle kein Werkzeug mehr, sondern ein Ort, an dem Arbeit verschwindet.</p>
<p>Eine Web-App ist keine Website. Die Website wirbt. Die App erledigt denselben Schritt jeden Tag: stempeln, Auftrag anlegen, Status sehen, Beleg prüfen. Hier geht es um die Schwelle, an der Excel kippt.</p>

<h2>Excel reicht, wenn</h2>
<ul>
<li>eine Person die Datei besitzt</li>
<li>niemand sie auf der Baustelle braucht</li>
<li>keine Rechte nötig sind („Azubi sieht nicht alle Löhne“)</li>
<li>kein gesetzlicher Nachweis draus werden muss</li>
</ul>

<h2>Excel kippt, wenn</h2>
<ul>
<li>Stunden, Material und Fotos zusammengehören — und das Funkloch ein Randfall ist, der oft eintritt</li>
<li>zwei Büros und eine Kolonne gleichzeitig schreiben</li>
<li>das Lohnbüro DATEV erwartet, nicht eine bunte Tabelle</li>
<li>Kunden einen Status sehen sollen, ohne eure Kalkulation zu sehen</li>
</ul>
<p>Dann ist die richtige Form oft klein: eine App für einen Ablauf, nicht „das neue ERP“. Zeiterfassung, Auftrag, Posteingang sind drei solche Abläufe — unter <a href="/software">Software</a> nachgebaut, nicht als Broschüre. Andere Betriebe brauchen ein Buchungsfenster, ein Kundenportal, eine interne Übersicht. Das sitzt unter <a href="/leistungen#chapter-02">digitale Lösungen</a>.</p>

<h2>Was eine Web-App mitbringen muss, das Excel nicht hat</h2>
<p>Rollen in der Datenbank, nicht nur ausgeblendete Spalten. Offline oder Warteschlange. Export, der euch gehört. Hosting in der EU. Keine Lizenz, die die Daten als Druckmittel behält.</p>
<blockquote>Die Tabelle ist nicht das Problem. Das Problem ist, wenn sie die einzige Stelle ist, an der der Betrieb weiß, was gestern passiert ist.</blockquote>
<p>Wenn die Tabelle die Stunden hält: <a href="/blog/stundenzettel-abschaffen-baustelle-rechnung">Stundenzettel abschaffen</a>. Wenn sie die Nachkalkulation hält: <a href="/blog/nachkalkulation-soll-ist-handwerk">Soll/Ist</a>. <a href="/kontakt">Schwelle an eurer Datei festmachen</a>.</p>
`.trim(),
  },
]
