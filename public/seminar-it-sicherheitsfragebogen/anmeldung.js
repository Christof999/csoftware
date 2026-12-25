const formular = document.querySelector('#anmeldung');
const knopf = formular.querySelector('button');
const rueckmeldung = formular.querySelector('.rueckmeldung');

function melde(text) {
  rueckmeldung.textContent = text;
  rueckmeldung.hidden = false;
}

for (const termin of formular.querySelectorAll('[data-beginn]')) {
  if (new Date(termin.dataset.beginn) < new Date()) termin.closest('label').remove();
}
const naechster = formular.querySelector('[data-beginn]');
if (naechster) naechster.checked = true;
else {
  knopf.disabled = true;
  melde('Beide Termine sind vorbei. Schreiben Sie uns an info@soergel-design.de, wenn Sie an einem neuen Termin teilnehmen möchten.');
}

formular.addEventListener('submit', async (e) => {
  e.preventDefault();
  const daten = new FormData(formular);
  knopf.disabled = true;
  knopf.textContent = 'Wird gesendet';
  try {
    const antwort = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        serviceType: 'seminar',
        name: daten.get('name'),
        company: daten.get('firma'),
        email: daten.get('mail'),
        notes: daten.get('termin'),
        website: daten.get('website'),
      }),
    });
    if (antwort.status >= 500) throw new Error(`HTTP ${antwort.status}`);
    const { ok, error } = await antwort.json();
    if (!ok) { melde(error); return; }
    formular.reset();
    melde(`Ihr Platz ist reserviert: ${daten.get('termin')}. Den Link zum Videoraum schicken wir Ihnen spätestens am Tag vorher per E-Mail.`);
  } catch {
    melde('Das Senden hat nicht geklappt. Schreiben Sie uns bitte an info@soergel-design.de.');
  } finally {
    knopf.disabled = false;
    knopf.textContent = 'Kostenlos anmelden';
  }
});
