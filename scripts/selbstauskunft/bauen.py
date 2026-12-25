"""Baut aus vorlage.json die Excel- und Word-Vorlage für /lieferantenselbstauskunft-vorlage.

Aufruf: python scripts/selbstauskunft/bauen.py (braucht openpyxl und python-docx)
"""
import json
from pathlib import Path

from docx import Document
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor
from openpyxl import Workbook
from openpyxl.formatting.rule import CellIsRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.worksheet.page import PageMargins
from openpyxl.worksheet.pagebreak import Break

HIER = Path(__file__).parent
ZIEL = HIER.parent.parent / "public/lieferantenselbstauskunft-vorlage"
ABSCHNITTE = json.loads((HIER / "vorlage.json").read_text(encoding="utf8"))["abschnitte"]
NAME = "lieferantenselbstauskunft-vorlage"
TINTE, GRUEN, FELD, GRAU = "0C1F17", "00A850", "E9F6EE", "4C5F55"
QUELLE = "Vorlage: www.soergel-design.de/lieferantenselbstauskunft-vorlage"
HINWEIS = "Tragen Sie nur ein, was heute stimmt. Fehlt etwas, wählen Sie „Nein“ oder „Teilweise“ und nennen den nächsten Schritt im Blatt „Offene Punkte“."
ERKLAERUNG = "Wir haben die Angaben nach bestem Wissen gemacht. Sie geben den Stand am genannten Datum wieder."
KOEPFE = {
    "text": ("Angabe", "Ihre Antwort", "Bemerkung"),
    "zertifikat": ("Zertifikat", "Status", "Gültig bis und Zertifizierer"),
    "frage": ("Frage", "Antwort", "Nachweis oder Bemerkung"),
    "it": ("Frage", "Antwort", "Nachweis oder Bemerkung"),
}
AUSWAHL = {"zertifikat": ["Vorhanden", "Geplant", "Nicht vorhanden"]}
KAESTCHEN = {"text": "", "zertifikat": "☐ Vorhanden  ☐ Geplant\n☐ Nicht vorhanden"}
KAESTCHEN["frage"] = KAESTCHEN["it"] = "☐ Ja  ☐ Teilweise\n☐ Nein  ☐ Trifft nicht zu"
AUSWAHL["frage"] = AUSWAHL["it"] = ["Ja", "Teilweise", "Nein", "Trifft nicht zu"]


def fragetext(zeile):
    return zeile if isinstance(zeile, str) else zeile[1]


# ---------- Excel ----------
mappe = Workbook()
duenn = Side(style="thin", color="C9D3CD")
RAHMEN = Border(top=duenn, bottom=duenn, left=duenn, right=duenn)


def schrift(**k):
    return Font(name="Arial", **{"size": 10, "color": TINTE, **k})


def zelle(blatt, zeile, spalte, wert=None, feld=False, **k):
    z = blatt.cell(zeile, spalte, wert)
    z.font, z.border = schrift(**k), RAHMEN
    z.alignment = Alignment(vertical="center", wrap_text=True, horizontal="left", indent=1)
    if feld:
        z.fill = PatternFill("solid", fgColor=FELD)
    return z


def kopfzeile(blatt, zeile, werte):
    for s, wert in enumerate(werte, 1):
        zelle(blatt, zeile, s, wert, bold=True, color="FFFFFF").fill = PatternFill("solid", fgColor=TINTE)
    blatt.row_dimensions[zeile].height = 26


def blatt_anlegen(blatt, titel, hinweis, breiten):
    blatt.sheet_view.showGridLines = False
    for buchstabe, breite in zip("ABCDEF", breiten):
        blatt.column_dimensions[buchstabe].width = breite
    blatt["A1"], blatt["A2"] = titel, hinweis
    blatt["A1"].font, blatt["A2"].font = schrift(size=18, bold=True), schrift(color=GRAU)
    blatt["A2"].alignment = Alignment(wrap_text=True, vertical="top")
    letzte = "ABCDEF"[len(breiten) - 1]
    blatt.merge_cells(f"A2:{letzte}2")
    blatt.row_dimensions[1].height, blatt.row_dimensions[2].height = 32, 34
    seite = blatt.page_setup
    seite.orientation, seite.paperSize, seite.fitToWidth, seite.fitToHeight = "portrait", 9, 1, 0
    blatt.sheet_properties.pageSetUpPr.fitToPage = True
    blatt.page_margins = PageMargins(left=.5, right=.5, top=.5, bottom=.6, header=.3, footer=.3)
    blatt.oddFooter.left.text, blatt.oddFooter.right.text = QUELLE, "Seite &P von &N"


def abschnitt(blatt, zeile, nr, daten):
    titel = blatt.cell(zeile, 1, f"{nr}  {daten['name']}")
    titel.font = schrift(size=13, bold=True, color=GRUEN)
    blatt.row_dimensions[zeile].height = 30
    titel.alignment = Alignment(vertical="center")
    kopfzeile(blatt, zeile + 1, ("Nr.", *KOEPFE[daten["art"]]))
    erste = zeile + 2
    for i, inhalt in enumerate(daten["zeilen"]):
        r = erste + i
        zelle(blatt, r, 1, f"{nr}.{i + 1}", color=GRAU)
        zelle(blatt, r, 2, fragetext(inhalt))
        zelle(blatt, r, 3, feld=True)
        zelle(blatt, r, 4, feld=True)
        blatt.row_dimensions[r].height = 32 if len(fragetext(inhalt)) > 44 else 21
        if daten["art"] == "it":
            tipp = DataValidation(allow_blank=True, showInputMessage=True, promptTitle="Als Nachweis eignet sich", prompt=inhalt[2])
            blatt.add_data_validation(tipp)
            tipp.add(f"D{r}")
    letzte = erste + len(daten["zeilen"]) - 1
    if daten["art"] in AUSWAHL:
        liste = DataValidation(type="list", formula1='"' + ",".join(AUSWAHL[daten["art"]]) + '"', allow_blank=True)
        blatt.add_data_validation(liste)
        liste.add(f"C{erste}:C{letzte}")
        for wert, farbe in (("Ja", "BFE8CF"), ("Vorhanden", "BFE8CF"), ("Teilweise", "FFE48F"), ("Geplant", "FFE48F"), ("Nein", "FFC4B3")):
            blatt.conditional_formatting.add(f"C{erste}:C{letzte}", CellIsRule(operator="equal", formula=[f'"{wert}"'], fill=PatternFill("solid", bgColor=farbe)))
    return letzte + 2


allgemein = mappe.active
allgemein.title = "Selbstauskunft"
blatt_anlegen(allgemein, "Lieferantenselbstauskunft", HINWEIS, (7, 46, 30, 40))
r = 4
for nr, daten in enumerate(ABSCHNITTE[:-1], 1):
    if daten["name"] == "Zertifikate":
        allgemein.row_breaks.append(Break(id=r - 1))
    r = abschnitt(allgemein, r, nr, daten)
allgemein.cell(r, 1, "Bestätigung").font = schrift(size=13, bold=True, color=GRUEN)
allgemein.cell(r + 1, 1, ERKLAERUNG).font = schrift()
for i, wort in enumerate(("Datum", "Name und Funktion", "Unterschrift")):
    zelle(allgemein, r + 3 + i, 2, wort, bold=True)
    zelle(allgemein, r + 3 + i, 3, feld=True)
    allgemein.row_dimensions[r + 3 + i].height = 30

it = mappe.create_sheet("IT-Sicherheit")
blatt_anlegen(it, "Selbstauskunft zur IT-Sicherheit", HINWEIS, (7, 56, 18, 42))
abschnitt(it, 4, len(ABSCHNITTE), ABSCHNITTE[-1])

offen = mappe.create_sheet("Offene Punkte")
blatt_anlegen(offen, "Offene Punkte", "Eine Zeile für jede Antwort mit „Nein“ oder „Teilweise“. So sieht Ihr Kunde, wer die Lücke bis wann schließt.", (8, 34, 40, 22, 14))
kopfzeile(offen, 4, ("Nr.", "Was fehlt?", "Nächster Schritt", "Verantwortlich", "Termin"))
for r in range(5, 21):
    for s in range(1, 6):
        zelle(offen, r, s, feld=True)
    offen.cell(r, 5).number_format = "DD.MM.YYYY"
    offen.row_dimensions[r].height = 26
mappe.properties.title, mappe.properties.creator = "Lieferantenselbstauskunft", "SØRGEL-design"
ZIEL.mkdir(exist_ok=True)
mappe.save(ZIEL / f"{NAME}.xlsx")

# ---------- Word ----------
doc = Document()
doc.core_properties.title, doc.core_properties.author = "Lieferantenselbstauskunft", "SØRGEL-design"
doc.core_properties.language = "de-DE"
seite = doc.sections[0]
seite.page_width, seite.page_height = Cm(21), Cm(29.7)
seite.left_margin = seite.right_margin = Cm(1.8)
seite.top_margin, seite.bottom_margin = Cm(1.8), Cm(1.6)
for name, groesse, farbe in (("Normal", 10, TINTE), ("Title", 24, TINTE), ("Heading 1", 14, GRUEN)):
    stil = doc.styles[name]
    stil.font.name, stil.font.size, stil.font.color.rgb = "Arial", Pt(groesse), RGBColor.from_string(farbe)
    fonts = stil.element.get_or_add_rPr().get_or_add_rFonts()
    for a in list(fonts.attrib):
        if "Theme" in a:
            del fonts.attrib[a]
    for a in ("ascii", "hAnsi", "eastAsia", "cs"):
        fonts.set(qn(f"w:{a}"), "Arial")
sprache = OxmlElement("w:lang")
sprache.set(qn("w:val"), "de-DE")
doc.styles["Normal"].element.get_or_add_rPr().append(sprache)
doc.styles["Title"].font.bold = True
rand = doc.styles["Title"].element.pPr.find(qn("w:pBdr"))
if rand is not None:
    doc.styles["Title"].element.pPr.remove(rand)


def faerben(z, farbe):
    s = OxmlElement("w:shd")
    for k, v in (("val", "clear"), ("color", "auto"), ("fill", farbe)):
        s.set(qn(f"w:{k}"), v)
    z._tc.get_or_add_tcPr().append(s)


def tabelle(koepfe, zeilen, breiten, felder):
    t = doc.add_table(rows=1, cols=len(koepfe), style="Table Grid")
    t.alignment, t.autofit = WD_TABLE_ALIGNMENT.CENTER, False
    for zeile in zeilen:
        t.add_row()
    for r, werte in enumerate((koepfe, *zeilen)):
        reihe = t.rows[r]
        eigenschaft = reihe._tr.get_or_add_trPr()
        eigenschaft.append(OxmlElement("w:cantSplit"))
        if r == 0:
            eigenschaft.append(OxmlElement("w:tblHeader"))
        for s, (wert, breite) in enumerate(zip(werte, breiten)):
            z = reihe.cells[s]
            z.width = Cm(breite)
            absatz = z.paragraphs[0]
            absatz.paragraph_format.space_before = absatz.paragraph_format.space_after = Pt(4)
            lauf = absatz.add_run(wert)
            lauf.font.size = Pt(9.5)
            if r == 0:
                lauf.bold, lauf.font.color.rgb = True, RGBColor(255, 255, 255)
                faerben(z, TINTE)
                absatz.paragraph_format.keep_with_next = True
            elif s in felder:
                faerben(z, FELD)
    return t


doc.add_paragraph("Lieferantenselbstauskunft", style="Title")
doc.add_paragraph(HINWEIS.replace("im Blatt „Offene Punkte“", "in der Tabelle „Offene Punkte“"))
for nr, daten in enumerate(ABSCHNITTE, 1):
    doc.add_heading(f"{nr}  {daten['name']}", 1)
    kaestchen = KAESTCHEN[daten["art"]]
    zeilen = [(f"{nr}.{i}", fragetext(z), kaestchen, "") for i, z in enumerate(daten["zeilen"], 1)]
    tabelle(("Nr.", *KOEPFE[daten["art"]]), zeilen, (1.3, 6.6, 4.7, 4.8), {2, 3})
doc.add_heading("Offene Punkte", 1)
tabelle(("Nr.", "Was fehlt?", "Nächster Schritt", "Verantwortlich", "Termin"), [("",) * 5] * 6, (1.3, 5, 5.6, 3.2, 2.3), {0, 1, 2, 3, 4})
doc.add_heading("Bestätigung", 1)
doc.add_paragraph(ERKLAERUNG).paragraph_format.keep_with_next = True
tabelle(("Datum", "Name und Funktion", "Unterschrift"), [("\n", "", "")], (3.4, 7, 7), {0, 1, 2})
fuss = seite.footer.paragraphs[0].add_run(QUELLE)
fuss.font.size, fuss.font.color.rgb = Pt(8), RGBColor.from_string(GRAU)
doc.save(ZIEL / f"{NAME}.docx")
print([len(a["zeilen"]) for a in ABSCHNITTE], sum(len(a["zeilen"]) for a in ABSCHNITTE))
