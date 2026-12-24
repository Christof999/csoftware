"""Baut aus musterbogen.json die Excel-Datei und die Daten für /it-sicherheitsfragebogen.

Aufruf: python scripts/musterbogen/bauen.py (braucht openpyxl), danach werte-speichern.ps1
"""
import json
from datetime import date
from pathlib import Path

from openpyxl import Workbook
from openpyxl.formatting.rule import CellIsRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.worksheet.datavalidation import DataValidation

HIER = Path(__file__).parent
DATEN = json.loads((HIER / "musterbogen.json").read_text(encoding="utf8"))
LANDING = HIER.parent.parent / "public/it-sicherheitsfragebogen"

STATUS = {"belegt": "Belegt", "teilweise": "Teilweise", "fehlt": "Fehlt"}
TINTE, GRUEN, PAPIER = "0C1F17", "00A850", "F3F7F4"
FARBE = {"Belegt": "BFE8CF", "Teilweise": "FFE48F", "Fehlt": "FFC4B3"}
SCHRIFT = "Arial"

fragen = []
for bereich in DATEN["bereiche"]:
    for frage in bereich["fragen"]:
        fragen.append({**frage, "nr": len(fragen) + 1, "bereich": bereich["name"], "bezug": bereich["bezug"]})
offen = [f for f in fragen if f["status"] != "belegt"]

(LANDING / "musterbogen.js").write_text(
    "// Erzeugt von scripts/musterbogen/bauen.py aus musterbogen.json\nconst MUSTERBOGEN = "
    + json.dumps({"fragen": fragen, "nachweise": {k: v[0] for k, v in DATEN["nachweise"].items()}}, ensure_ascii=False, indent=1)
    + ";\n",
    encoding="utf8", newline="\n",
)

mappe = Workbook()
linie = Side(style="thin", color="C9D3CD")
RAHMEN = Border(top=linie, bottom=linie, left=linie, right=linie)


def tabelle(blatt, zeile, koepfe, zeilen, breiten):
    for s, (kopf, breite) in enumerate(zip(koepfe, breiten), 1):
        z = blatt.cell(zeile, s, kopf)
        z.font = Font(name=SCHRIFT, size=10, bold=True, color="FFFFFF")
        z.fill = PatternFill("solid", fgColor=TINTE)
        z.alignment = Alignment(vertical="center", wrap_text=True, indent=1)
        z.border = RAHMEN
        blatt.column_dimensions[z.column_letter].width = breite
    blatt.row_dimensions[zeile].height = 30
    for r, werte in enumerate(zeilen, zeile + 1):
        hoehe = 1
        for s, wert in enumerate(werte, 1):
            z = blatt.cell(r, s, wert)
            z.font = Font(name=SCHRIFT, size=10, color=TINTE)
            z.alignment = Alignment(vertical="center", wrap_text=True, horizontal="left", indent=1)
            z.border = RAHMEN
            if isinstance(wert, date):
                z.number_format = "DD.MM.YYYY"
            elif isinstance(wert, str):
                hoehe = max(hoehe, -(-len(wert) * 1.1 // (breiten[s - 1] - 2)))
        blatt.row_dimensions[r].height = 13.5 * hoehe + 9
    letzte = zeile + len(zeilen)
    blatt.auto_filter.ref = f"A{zeile}:{blatt.cell(letzte, len(koepfe)).coordinate}"
    blatt.freeze_panes = blatt.cell(zeile + 1, 1)
    blatt.print_title_rows = f"{zeile}:{zeile}"
    return letzte


def seite(blatt, titel, text, spalten):
    blatt.sheet_view.showGridLines = False
    blatt["A1"] = titel
    blatt["A1"].font = Font(name=SCHRIFT, size=18, bold=True, color=TINTE)
    blatt["A2"] = text
    blatt["A2"].font = Font(name=SCHRIFT, size=10, color="4C5F55")
    blatt["A2"].alignment = Alignment(wrap_text=True, vertical="top")
    blatt.merge_cells(start_row=2, start_column=1, end_row=2, end_column=spalten)
    blatt.row_dimensions[1].height = 30
    blatt.row_dimensions[2].height = 32
    blatt.page_setup.orientation = "landscape"
    blatt.page_setup.paperSize = 9
    blatt.page_setup.fitToWidth = 1
    blatt.page_setup.fitToHeight = 0
    blatt.sheet_properties.pageSetUpPr.fitToPage = True
    blatt.page_margins.left = blatt.page_margins.right = 0.4
    blatt.oddFooter.left.text = "Muster von Bogenfertig, alle Angaben erfunden"
    blatt.oddFooter.right.text = "Seite &P von &N"


def faerbe_status(blatt, bereich):
    for name, farbe in FARBE.items():
        blatt.conditional_formatting.add(bereich, CellIsRule(operator="equal", formula=[f'"{name}"'], fill=PatternFill("solid", bgColor=farbe)))


# Übersicht
ueb = mappe.active
ueb.title = "Übersicht"
seite(ueb, "Fragebogen zur Informationssicherheit", "Muster mit erfundenen Firmen und Angaben. Bitte nicht als Vorlage für eigene Antworten verwenden.", 4)
ueb.page_setup.fitToHeight = 1
for r, (name, wert) in enumerate([
    ("Fragt an", DATEN["kunde"]),
    ("Antwortet", f"{DATEN['lieferant']} ({DATEN['beschreibung']})"),
    ("Stand", date.fromisoformat(DATEN["stand"])),
    ("Abgabe bis", date.fromisoformat(DATEN["frist"])),
], 4):
    ueb.cell(r, 1, name).font = Font(name=SCHRIFT, size=10, bold=True, color=TINTE)
    z = ueb.cell(r, 2, wert)
    z.font = Font(name=SCHRIFT, size=10, color=TINTE)
    z.alignment = Alignment(horizontal="left")
    if isinstance(wert, date):
        z.number_format = "DD.MM.YYYY"

ende = 4 + len(fragen)
STATUS_SPALTE = f"Fragebogen!$E$5:$E${ende}"
for s, text in enumerate(["Status", "Anzahl", "Bedeutung"], 1):
    z = ueb.cell(9, s, text)
    z.font = Font(name=SCHRIFT, size=10, bold=True, color="FFFFFF")
    z.fill = PatternFill("solid", fgColor=TINTE)
ueb.merge_cells("C9:D9")
bedeutung = {
    "Belegt": "Die Antwort stimmt mit einem vorliegenden Nachweis überein.",
    "Teilweise": "Ein Teil ist umgesetzt oder belegt. Der Rest steht mit Termin im Lückenplan.",
    "Fehlt": "Die Maßnahme gibt es noch nicht. Der Lückenplan nennt den nächsten Schritt.",
}
for r, (name, text) in enumerate(bedeutung.items(), 10):
    for s, wert in enumerate([name, f'=COUNTIF({STATUS_SPALTE},A{r})', text], 1):
        z = ueb.cell(r, s, wert)
        z.font = Font(name=SCHRIFT, size=10, bold=s < 3, color=TINTE)
        z.alignment = Alignment(horizontal="left", vertical="center", wrap_text=True)
        z.border = RAHMEN
    ueb.cell(r, 1).fill = PatternFill("solid", fgColor=FARBE[name])
    ueb.merge_cells(start_row=r, start_column=3, end_row=r, end_column=4)
    ueb.cell(r, 4).border = RAHMEN
    ueb.row_dimensions[r].height = 34
ueb["A13"], ueb["B13"] = "Summe", "=SUM(B10:B12)"
for z in (ueb["A13"], ueb["B13"]):
    z.font = Font(name=SCHRIFT, size=10, bold=True, color=TINTE)
    z.alignment = Alignment(horizontal="left")

ueb["A15"] = "Verteilung nach Themen"
ueb["A15"].font = Font(name=SCHRIFT, size=12, bold=True, color=TINTE)
for s, text in enumerate(["Thema", "Belegt", "Teilweise", "Fehlt"], 1):
    z = ueb.cell(16, s, text)
    z.font = Font(name=SCHRIFT, size=10, bold=True, color="FFFFFF")
    z.fill = PatternFill("solid", fgColor=TINTE)
    z.alignment = Alignment(horizontal="left")
for r, bereich in enumerate(DATEN["bereiche"], 17):
    werte = [bereich["name"]] + [f'=COUNTIFS(Fragebogen!$B$5:$B${ende},$A{r},{STATUS_SPALTE},{sp}$16)' for sp in "BCD"]
    for s, wert in enumerate(werte, 1):
        z = ueb.cell(r, s, wert)
        z.font = Font(name=SCHRIFT, size=10, color=TINTE)
        z.alignment = Alignment(horizontal="left")
        z.border = RAHMEN
r = 18 + len(DATEN["bereiche"])
ueb.cell(r, 1, "Freigabe durch die Geschäftsführung").font = Font(name=SCHRIFT, size=12, bold=True, color=TINTE)
for i, text in enumerate(["Name", "Datum", "Unterschrift"], 1):
    ueb.cell(r + i, 1, text).font = Font(name=SCHRIFT, size=10, color=TINTE)
    ueb.cell(r + i, 2).border = Border(bottom=Side(style="thin", color=TINTE))
    ueb.row_dimensions[r + i].height = 26
for spalte, breite in zip("ABCD", (38, 24, 24, 24)):
    ueb.column_dimensions[spalte].width = breite

# Fragebogen
fb = mappe.create_sheet("Fragebogen")
seite(fb, "Fragebogen", f"{len(fragen)} Fragen. „Bezug“ nennt die passende Nummer in § 30 Abs. 2 BSIG.", 7)
letzte = tabelle(fb, 4, ["Nr.", "Thema", "Bezug", "Frage", "Status", "Antwort", "Nachweis"],
    [[f["nr"], f["bereich"], f["bezug"], f["frage"], STATUS[f["status"]], f["antwort"], ", ".join(f["nachweise"]) or "keiner"] for f in fragen],
    (6, 20, 12, 44, 12, 62, 13))
faerbe_status(fb, f"E5:E{letzte}")
auswahl = DataValidation(type="list", formula1='"Belegt,Teilweise,Fehlt"', allow_blank=False)
fb.add_data_validation(auswahl)
auswahl.add(f"E5:E{letzte}")

# Lückenplan
lp = mappe.create_sheet("Lückenplan")
seite(lp, "Lückenplan", f"{len(offen)} offene Punkte, sortiert nach Termin.", 6)
letzte = tabelle(lp, 4, ["Termin", "Frage", "Status", "Worum es geht", "Nächster Schritt", "Verantwortlich"],
    [[date.fromisoformat(f["termin"]), f["nr"], STATUS[f["status"]], f["frage"], f["massnahme"], f["wer"]] for f in sorted(offen, key=lambda f: (f["termin"], f["nr"]))],
    (13, 8, 12, 50, 56, 30))
faerbe_status(lp, f"C5:C{letzte}")

# Nachweise
nw = mappe.create_sheet("Nachweise")
seite(nw, "Nachweise", "Verzeichnis der Dokumente, auf die sich die Antworten stützen. Im Muster liegen keine Dokumente bei.", 5)
tabelle(nw, 4, ["Nummer", "Dokument", "Stand", "Verantwortlich", "Belegt Fragen"],
    [[k, t, date.fromisoformat(d), wer, ", ".join(str(f["nr"]) for f in fragen if k in f["nachweise"])] for k, (t, d, wer) in DATEN["nachweise"].items()],
    (11, 58, 13, 22, 24))

for blatt, farbe in zip(mappe, (GRUEN, TINTE, "FF5A36", "FFCF33")):
    blatt.sheet_properties.tabColor = farbe
mappe.properties.creator = "Bogenfertig"
mappe.properties.title = "Musterbogen Informationssicherheit"
mappe.save(LANDING / "musterbogen.xlsx")
print({s: sum(f["status"] == s for f in fragen) for s in STATUS}, "offen:", len(offen))
