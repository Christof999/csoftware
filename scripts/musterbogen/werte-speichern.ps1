# Öffnet den Musterbogen einmal in Excel, damit die Formelergebnisse in der Datei stehen.
# Vorschauen ohne Rechenkern (Handy, E-Mail) zeigen sonst leere Zellen.
$datei = Join-Path $PSScriptRoot '..\..\public\it-sicherheitsfragebogen\musterbogen.xlsx' | Resolve-Path
$excel = New-Object -ComObject Excel.Application
$excel.DisplayAlerts = $false
try {
  $mappe = $excel.Workbooks.Open($datei.Path)
  $excel.CalculateFull()
  $mappe.Save()
  if ($args[0]) { $mappe.ExportAsFixedFormat(0, $args[0]) }
  $mappe.Close($false)
} finally { $excel.Quit() }
