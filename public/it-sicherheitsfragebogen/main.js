const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const weich = (t) => t * t * (3 - 2 * t);
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const FARBE = { gruen: '#00a850', tinte: '#0c1f17', papier: '#f3f7f4', gelb: '#fdd361', rot: '#ff6f4e' };
const STATUS = {
  belegt: { name: 'Belegt', farbe: FARBE.gruen },
  teilweise: { name: 'Teilweise', farbe: FARBE.gelb },
  fehlt: { name: 'Fehlt', farbe: FARBE.rot },
};
const FRAGEN = MUSTERBOGEN.fragen;
const ANZAHL = Object.fromEntries(Object.keys(STATUS).map((s) => [s, FRAGEN.filter((f) => f.status === s).length]));

function passeEin() {
  for (const el of $$('[data-fit]')) {
    el.style.fontSize = '100px';
    el.style.fontSize = `${100 * el.parentElement.clientWidth / (el.offsetWidth - 2.5)}px`;
  }
}

function leinwand(canvas) {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w, h };
}

// Adds the tick of the mark to a path, for a box of size s at x, y.
const HAKEN = [[.41, .8], [.12, .51], [.25, .38], [.41, .54], [.76, .19], [.89, .32]];
function haken(pfad, x, y, s) {
  HAKEN.forEach(([px, py], i) => pfad[i ? 'lineTo' : 'moveTo'](x + px * s, y + py * s));
  pfad.closePath();
}

/* ---------- Hero: a board of tick boxes that keeps redrawing its picture ---------- */

const BILDER = [
  (c) => c.fill(new Path2D('M42 88 6 52l15-15 21 21L79 21l15 15z')),
  (c) => {
    c.lineWidth = 11;
    c.stroke(new Path2D('M29 48V32a21 21 0 0 1 42 0v16'));
    c.fillRect(15, 46, 70, 46);
    c.globalCompositeOperation = 'destination-out';
    c.fill(new Path2D('M43 60h14v20H43z'));
  },
  (c) => {
    c.lineWidth = 13;
    c.stroke(new Path2D('M27 28a19 19 0 1 0 .1 0z'));
    c.fillRect(46, 41, 52, 13);
    c.fillRect(70, 50, 10, 17);
    c.fillRect(88, 50, 10, 22);
  },
  (c) => {
    c.font = '40px "Special Gothic Expanded One"';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    const breite = c.measureText('490 €').width;
    c.translate(50, 52);
    c.scale(99 / breite, 99 / breite);
    c.fillText('490 €', 0, 0);
  },
];
const PREISBILD = BILDER.length - 1; // spans the full width, the others fit a square

function tafel() {
  const canvas = $('#tafel');
  const hero = canvas.parentElement;
  let ctx, w, h, s, zellen, masken;
  let bild = 0;
  let wechsel = 0;
  let sichtbar = true;
  let laeuft = false;

  function miss() {
    ({ ctx, w, h } = leinwand(canvas));
    const text = $('.hero-text');
    const marke = $('.hero-marke');
    const pad = marke.offsetLeft;
    const schmal = w < 900;
    const x0 = schmal ? pad : text.offsetLeft + text.offsetWidth + w * .035;
    const y0 = schmal ? text.offsetTop + text.offsetHeight + 24 : 92;
    const x1 = w - pad;
    const y1 = marke.offsetTop + marke.offsetHeight * .1;
    const spalten = schmal ? 25 : 35;
    s = (x1 - x0) / spalten;
    const zeilen = Math.max(8, Math.floor((y1 - y0) / s));
    masken = BILDER.map((male, n) => {
      const probe = document.createElement('canvas');
      probe.width = spalten * 8;
      probe.height = zeilen * 8;
      const c = probe.getContext('2d', { willReadFrequently: true });
      const mass = (n === PREISBILD ? spalten - 1 : Math.min(spalten, zeilen)) * 8;
      c.translate((probe.width - mass) / 2, (probe.height - mass) / 2);
      c.scale(mass / 100, mass / 100);
      male(c);
      const d = c.getImageData(0, 0, probe.width, probe.height).data;
      return (sp, z) => {
        let voll = 0;
        for (let y = 1; y < 8; y += 2) for (let x = 1; x < 8; x += 2) voll += d[((z * 8 + y) * probe.width + sp * 8 + x) * 4 + 3] > 127;
        return voll >= 8;
      };
    });
    zellen = [];
    for (let z = 0; z < zeilen; z++) for (let sp = 0; sp < spalten; sp++) {
      zellen.push({ x: x0 + sp * s, y: y0 + z * s, sp, z, an: 0, verzug: (sp + z) * 16 + Math.random() * 140, beruehrt: 0 });
    }
  }

  function zeichne() {
    const k = s * .8;
    const leer = new Path2D();
    const voll = new Path2D();
    const kreuz = new Path2D();
    for (const c of zellen) {
      const hoehe = Math.abs(c.an * 2 - 1); // the box turns over around its middle
      const y = c.y + (k - k * hoehe) / 2;
      (c.an > .5 ? voll : leer).rect(c.x, y, k, k * hoehe);
      if (c.an > .85) haken(kreuz, c.x, y, k);
    }
    ctx.clearRect(0, 0, w, h);
    ctx.lineWidth = Math.max(1, s * .055);
    ctx.strokeStyle = 'rgb(12 31 23 / .34)';
    ctx.stroke(leer);
    ctx.fillStyle = FARBE.papier;
    ctx.fill(voll);
    ctx.fillStyle = FARBE.tinte;
    ctx.fill(kreuz);
  }

  function takt(t) {
    if (!sichtbar) { laeuft = false; return; }
    for (const c of zellen) {
      if (t - wechsel < c.verzug) continue;
      const ziel = masken[bild](c.sp, c.z) !== t < c.beruehrt ? 1 : 0;
      c.an += clamp(ziel - c.an, -.075, .075);
    }
    zeichne();
    requestAnimationFrame(takt);
  }
  const setze = () => { for (const c of zellen) c.an = masken[bild](c.sp, c.z) ? 1 : 0; zeichne(); };
  function weiter() {
    bild = (bild + 1) % BILDER.length;
    wechsel = performance.now();
    if (ruhig) setze();
  }

  miss();
  if (ruhig) setze(); else zeichne();
  let breite = w;
  addEventListener('resize', () => {
    if (hero.clientWidth === breite) return; // mobile browser bars change only the height
    breite = hero.clientWidth;
    miss();
    setze();
  });
  canvas.addEventListener('pointermove', (e) => {
    const x = e.offsetX - s / 2;
    const y = e.offsetY - s / 2;
    for (const c of zellen) if (Math.hypot(c.x - x, c.y - y) < s * 1.5) c.beruehrt = performance.now() + 900;
  });

  // One round through all pictures, then the board rests. A click turns it on.
  let rest = ruhig ? 0 : BILDER.length;
  const uhr = setInterval(() => {
    if (rest <= 0) { clearInterval(uhr); return; }
    if (!sichtbar || document.hidden) return;
    weiter();
    rest--;
  }, 3400);
  canvas.addEventListener('click', () => { rest = 0; weiter(); });

  return () => {
    wechsel = performance.now();
    new IntersectionObserver(([e]) => {
      sichtbar = e.isIntersecting;
      if (sichtbar && !ruhig && !laeuft) { laeuft = true; requestAnimationFrame(takt); }
    }).observe(hero);
  };
}

/* ---------- 48 questions, three piles ---------- */

const zaehler = { belegt: 0, teilweise: 0, fehlt: 0 };
const platzImStapel = FRAGEN.map((f) => zaehler[f.status]++);
let stapelBild;

function missStapel() {
  const canvas = $('#stapel');
  const bild = leinwand(canvas);
  const spalten = $$('.sortieren dl div').map((el) => el.offsetLeft - canvas.offsetLeft);
  const breite = $('.sortieren dl div').offsetWidth;
  const quer = bild.w < 700 ? 6 : 12;
  const s0 = Math.min(bild.h / (FRAGEN.length / quer), bild.w / quer);
  let k = 1;
  let s1 = 0;
  for (let n = 2; n <= 10; n++) {
    const mass = Math.min(breite / n, bild.h / Math.ceil(ANZAHL.belegt / n), s0);
    if (mass > s1 + .5) { s1 = mass; k = n; }
  }
  return { ...bild, spalten, quer, s0, s1, k };
}

function zeichneStapel(p) {
  stapelBild ??= missStapel();
  const { ctx, w, h, spalten, quer, s0, s1, k } = stapelBild;
  const x0 = (w - s0 * quer) / 2;
  const y0 = (h - s0 * FRAGEN.length / quer) / 2;
  const reihe = Object.keys(STATUS);
  const da = { belegt: 0, teilweise: 0, fehlt: 0 };

  ctx.clearRect(0, 0, w, h);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  FRAGEN.forEach((f, i) => {
    const anteil = i / FRAGEN.length;
    const farbe = clamp((p - .06 - anteil * .32) / .03);
    const flug = weich(clamp((p - .46 - anteil * .26) / .18));
    if (flug > .6) da[f.status]++;
    const n = platzImStapel[i];
    const von = [x0 + i % quer * s0, y0 + Math.floor(i / quer) * s0];
    const nach = [spalten[reihe.indexOf(f.status)] + n % k * s1, h - (Math.floor(n / k) + 1) * s1];
    const g = (s0 + (s1 - s0) * flug) * .88;
    ctx.save();
    ctx.translate(von[0] + (nach[0] - von[0]) * flug + g / 2, von[1] + (nach[1] - von[1]) * flug - Math.sin(flug * Math.PI) * h * .1 + g / 2);
    ctx.rotate(Math.sin(flug * Math.PI) * (i % 2 ? .35 : -.35));
    ctx.strokeStyle = FARBE.papier;
    ctx.lineWidth = 2.5;
    if (farbe < 1) ctx.strokeRect(-g / 2 + 1.25, -g / 2 + 1.25, g - 2.5, g - 2.5);
    ctx.fillStyle = STATUS[f.status].farbe;
    ctx.fillRect(-g / 2 * farbe, -g / 2 * farbe, g * farbe, g * farbe);
    ctx.fillStyle = farbe > .5 ? FARBE.tinte : FARBE.papier;
    ctx.font = `${Math.round(g * .36)}px "Special Gothic Expanded One"`;
    ctx.fillText(f.nr, 0, g * .03);
    ctx.restore();
  });
  for (const status of reihe) $(`[data-zahl=${status}]`).textContent = da[status];
}

/* ---------- Scroll ---------- */

const scrubs = $$('[data-scrub]');
const toene = $$('section[data-ton], footer[data-ton]');
const nav = $('.nav');
const sektionBei = (y) => toene.find((el) => { const r = el.getBoundingClientRect(); return r.top <= y && r.bottom > y; }) ?? toene[0];
let fotoP = 0;

function aufScroll() {
  for (const el of scrubs) {
    const r = el.getBoundingClientRect();
    const p = el.dataset.scrub === 'pin'
      ? clamp(-r.top / Math.max(1, r.height - innerHeight))
      : clamp((innerHeight * .72 - r.top) / r.height);
    el.style.setProperty('--p', p.toFixed(4));
    if (el.id === 'themen') fotoP = p * 4.6;
    if (el.id === 'sortieren' && r.top < innerHeight && r.bottom > 0) zeichneStapel(p);
  }
  const sektion = sektionBei(36);
  const imFoto = sektion.id === 'themen' ? fotoP >= .93 : sektion.getBoundingClientRect().top > -60;
  nav.dataset.ton = imFoto ? sektion.dataset.ton : { foto: 'dunkel', abgabe: 'himmel' }[sektion.dataset.ton] ?? sektion.dataset.ton;
}

const lenis = ruhig ? null : new Lenis({ lerp: .1 });
if (lenis) {
  lenis.on('scroll', aufScroll);
  const takt = (t) => { lenis.raf(t); requestAnimationFrame(takt); };
  requestAnimationFrame(takt);
} else {
  addEventListener('scroll', aufScroll, { passive: true });
}
for (const a of $$('a[href^="#"]')) {
  a.addEventListener('click', (e) => {
    if (!lenis || a.classList.contains('sprung')) return;
    e.preventDefault();
    const ziel = a.getAttribute('href');
    lenis.scrollTo(ziel === '#top' ? 0 : ziel, { duration: 1.4 });
  });
}
$$('.ablauf li').forEach((li, i) => li.style.setProperty('--i', i));

/* ---------- Sample form ---------- */

const datum = (iso) => new Date(iso).toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric' });
const knopf = (text, klick) => {
  const b = Object.assign(document.createElement('button'), { type: 'button', textContent: text });
  b.addEventListener('click', klick);
  return b;
};
let offen;
let nurStatus = null;

const knoepfe = FRAGEN.map((f, i) => {
  const b = knopf(f.nr, () => zeigeFrage(i));
  b.className = f.status;
  b.setAttribute('aria-label', `Frage ${f.nr}, ${STATUS[f.status].name}`);
  return b;
});
$('.kaestchen').append(...knoepfe);

function zeigeFrage(i) {
  offen = i;
  const f = FRAGEN[i];
  knoepfe.forEach((b, n) => b.setAttribute('aria-pressed', n === i));
  $('.antwort-karte').className = `antwort-karte ${f.status}`;
  $('#k-nr').textContent = `Frage ${f.nr}: ${f.bereich}`;
  $('#k-status').textContent = STATUS[f.status].name;
  $('#k-frage').textContent = f.frage;
  $('#k-antwort').textContent = f.antwort;
  $('#k-nachweis').textContent = f.nachweise.map((n) => MUSTERBOGEN.nachweise[n]).join('; ');
  $('#k-nachweis-zeile').hidden = !f.nachweise.length;
  $('#k-schritt-zeile').hidden = !f.massnahme;
  if (f.massnahme) $('#k-schritt').textContent = `${f.massnahme}. Verantwortlich: ${f.wer}. Termin: ${datum(f.termin)}.`;
}
function blaettere(schritt) {
  let i = offen;
  do i = (i + schritt + FRAGEN.length) % FRAGEN.length; while (nurStatus && FRAGEN[i].status !== nurStatus);
  zeigeFrage(i);
}
$('#k-weiter').addEventListener('click', () => blaettere(1));
$('#k-zurueck').addEventListener('click', () => blaettere(-1));

const filter = [[null, `Alle ${FRAGEN.length}`], ...Object.entries(STATUS).map(([s, { name }]) => [s, `${name} ${ANZAHL[s]}`])].map(([status, text]) => {
  const b = knopf(text, () => {
    nurStatus = status;
    for (const a of filter) a.setAttribute('aria-pressed', a === b);
    knoepfe.forEach((k, i) => k.classList.toggle('aus', status !== null && FRAGEN[i].status !== status));
    if (status && FRAGEN[offen].status !== status) blaettere(1);
  });
  b.setAttribute('aria-pressed', status === null);
  return b;
});
$('.filter').append(...filter);
zeigeFrage(22);

/* ---------- Price ---------- */

const PAKETE = [
  { bis: 60, preis: '490 €', text: 'Bogen S, bis 60 Fragen. Mit Nachweismappe und Lückenplan.' },
  { bis: 150, preis: '890 €', text: 'Bogen M, bis 150 Fragen. Dazu eine Runde Rückfragen Ihres Kunden.' },
  { bis: Infinity, preis: 'Eigener Festpreis', text: 'Über 150 Fragen nennen wir Ihnen den Preis nach dem kostenlosen Check.' },
];
const regler = $('#regler');
let preisStand = 0;
let preisLaeuft = false;

function zeichnePreis() {
  const { ctx, w } = leinwand($('#preis-kaestchen'));
  const s = w / 20;
  const g = s * .84;
  ctx.strokeStyle = 'rgb(12 31 23 / .38)';
  ctx.lineWidth = Math.max(1, s * .05);
  for (let i = 0; i < 200; i++) {
    const x = i % 20 * s + (s - g) / 2;
    const y = Math.floor(i / 20) * s + (s - g) / 2;
    const an = clamp(preisStand - i);
    ctx.strokeRect(x, y, g, g);
    if (!an) continue;
    const rand = g / 2 * (1 - an);
    ctx.fillStyle = FARBE.tinte;
    ctx.fillRect(x + rand, y + rand, g * an, g * an);
    ctx.fillStyle = FARBE.gelb;
    ctx.beginPath();
    haken(ctx, x + rand, y + rand, g * an);
    ctx.fill();
  }
}
function fuellePreis() {
  const ziel = Number(regler.value);
  const weg = ziel - preisStand;
  preisStand = ruhig || Math.abs(weg) < .05 ? ziel : preisStand + weg * .16;
  zeichnePreis();
  preisLaeuft = preisStand !== ziel;
  if (preisLaeuft) requestAnimationFrame(fuellePreis);
}
function stellePreis() {
  const paket = PAKETE.find((p) => regler.value <= p.bis);
  $('#r-fragen').textContent = regler.value;
  if ($('#r-paket').textContent === paket.text) return; // keeps screen readers quiet while the price stays
  $('#r-preis').textContent = paket.preis;
  $('#r-preis').classList.toggle('wort', paket.bis === Infinity);
  $('#r-paket').textContent = paket.text;
}
regler.addEventListener('input', () => {
  stellePreis();
  if (!preisLaeuft) { preisLaeuft = true; requestAnimationFrame(fuellePreis); }
});
stellePreis();
new IntersectionObserver(([e], beobachter) => { if (e.isIntersecting) { beobachter.disconnect(); fuellePreis(); } }, { threshold: .4 }).observe($('#preis-kaestchen'));

/* ---------- The rule lights up word by word ---------- */

const regel = $('.regel h2');
regel.innerHTML = regel.textContent.split(' ').map((wort, i) => `<span style="--w:${i}"${wort === 'Ja' ? ' class="ja"' : ''}>${wort}</span>`).join(' ');

/* ---------- Request ---------- */

const datei = $('#f-datei');
const ablage = $('.ablage');
datei.addEventListener('change', () => {
  $('#f-name').textContent = datei.files[0]?.name ?? 'Leeren Bogen auswählen';
  ablage.classList.toggle('voll', datei.files.length > 0);
});
for (const [ereignis, drueber] of [['dragenter', true], ['dragleave', false], ['drop', false]]) datei.addEventListener(ereignis, () => ablage.classList.toggle('drueber', drueber));

const MAX_BYTES = 3 * 1024 * 1024; // as base64 this stays below Vercel's 4.5 MB request limit

const alsBase64 = (f) => new Promise((fertig, fehler) => {
  const leser = new FileReader();
  leser.onload = () => fertig(leser.result.split(',')[1]);
  leser.onerror = () => fehler(leser.error);
  leser.readAsDataURL(f);
});

function melde(text) {
  const feld = $('.rueckmeldung');
  feld.textContent = text;
  feld.hidden = false;
}

$('#check-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const formular = e.currentTarget;
  const sendeKnopf = formular.querySelector('button');
  const bogen = datei.files[0];
  if (bogen?.size > MAX_BYTES) {
    melde('Die Datei ist größer als 3 MB. Schicken Sie den Bogen bitte an info@soergel-design.de.');
    return;
  }
  sendeKnopf.disabled = true;
  sendeKnopf.textContent = 'Wird gesendet';
  try {
    const antwort = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        serviceType: 'it_fragebogen',
        name: formular.firma.value,
        email: formular.mail.value,
        website: formular.website.value,
        attachment: bogen && { filename: bogen.name, contentBase64: await alsBase64(bogen) },
      }),
    });
    if (antwort.status >= 500) throw new Error(`HTTP ${antwort.status}`);
    const { ok, error } = await antwort.json();
    if (!ok) { melde(error); return; }
    formular.reset();
    datei.dispatchEvent(new Event('change'));
    melde(bogen
      ? 'Ihr Bogen ist angekommen. Wir melden uns nach einem Werktag per E-Mail.'
      : 'Ihre Anfrage ist angekommen. Wir melden uns per E-Mail und fragen nach dem Bogen.');
  } catch {
    melde('Das Senden hat nicht geklappt. Schreiben Sie uns bitte an info@soergel-design.de oder rufen Sie an: 0173 2387757.');
  } finally {
    sendeKnopf.disabled = false;
    sendeKnopf.textContent = 'Kostenlosen Check anfordern';
  }
});

/* ---------- Start ---------- */

addEventListener('resize', () => { passeEin(); stapelBild = undefined; zeichnePreis(); aufScroll(); });
Promise.all([document.fonts.load('40px "Special Gothic Expanded One"', '490 €'), document.fonts.ready]).then(() => {
  passeEin();
  aufScroll();
  zeichnePreis();
  const starteTafel = tafel();
  setTimeout(() => { document.documentElement.classList.add('bereit'); starteTafel(); }, ruhig ? 0 : 750);
});
