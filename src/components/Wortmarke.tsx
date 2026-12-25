/** Buchstaben aus Archivo Condensed Black, dazu ein eigenes rundes Ø. Einheiten: 1000 pro Geviert. */
const S =
  'M242 12Q197 12 158 3Q119 -6 89 -30Q59 -53 42 -95Q25 -137 25 -204Q25 -206 25 -214Q25 -221 26 -225H200Q200 -220 200 -214Q200 -209 200 -204Q200 -178 205 -165Q210 -152 218 -148Q226 -143 236 -143Q243 -143 248 -145Q253 -147 257 -151Q261 -155 264 -161Q266 -167 267 -175Q268 -183 268 -192Q268 -211 258 -224Q248 -237 232 -247Q215 -257 194 -266Q173 -276 150 -287Q128 -298 107 -314Q86 -329 70 -352Q53 -375 43 -407Q33 -439 33 -483Q33 -543 50 -584Q67 -626 97 -652Q127 -677 164 -689Q202 -701 243 -701Q284 -701 320 -691Q356 -681 383 -659Q410 -637 426 -600Q441 -563 441 -509V-480H269V-492Q269 -509 268 -520Q266 -532 261 -538Q256 -544 244 -544Q234 -544 228 -539Q222 -534 220 -526Q218 -517 218 -505Q218 -484 228 -469Q238 -454 255 -444Q272 -433 293 -424Q314 -414 336 -403Q358 -392 379 -377Q400 -362 417 -340Q434 -318 444 -287Q454 -256 454 -213Q454 -138 428 -88Q403 -38 356 -13Q309 12 242 12Z'
const R =
  'M40 0V-688H289Q366 -688 409 -660Q452 -632 470 -584Q487 -536 487 -477Q487 -423 476 -376Q465 -328 431 -293L507 0H318L271 -231H223V0ZM223 -376H265Q289 -376 296 -402Q304 -427 304 -459Q304 -481 300 -498Q297 -516 289 -527Q281 -538 265 -538H223Z'
const G =
  'M256 12Q149 12 90 -76Q30 -163 30 -344Q30 -467 58 -546Q87 -624 142 -662Q198 -700 280 -700Q337 -700 380 -684Q422 -668 450 -636Q479 -603 494 -554Q508 -505 508 -439H332Q332 -460 330 -478Q329 -497 323 -512Q317 -526 306 -534Q295 -543 275 -543Q255 -543 243 -535Q231 -527 225 -512Q219 -496 218 -472Q216 -448 216 -416V-272Q216 -228 220 -200Q224 -172 237 -158Q250 -145 277 -145Q301 -145 314 -158Q326 -172 331 -194Q336 -215 336 -239V-244H269V-384H508V0H414L404 -64Q392 -43 373 -26Q354 -9 326 2Q297 12 256 12Z'
const E = 'M40 0V-688H435V-530H223V-428H399V-270H223V-158H440V0Z'
const L = 'M40 0V-688H223V-158H422V0Z'

/** Mittelpunkt und Innenradius des Ø im Koordinatensystem der Wortmarke. */
const O = { x: 806, y: -344, outer: 355, inner: 222 }
const BAND = O.outer - O.inner

type Props = {
  /** Zwei Zeilen SØR / GEL für schmale Flächen. */
  stacked?: boolean
  /** Bild, das im Ø sichtbar ist. */
  lensImage?: string
  className: string
}

export function Wortmarke({ stacked = false, lensImage, className }: Props) {
  const clip = stacked ? 'linse-hoch' : 'linse-breit'
  return (
    <svg
      viewBox={stacked ? '0 -757 1648 1700' : '0 -757 2976 826'}
      className={`overflow-visible ${className}`}
      aria-hidden
      focusable="false"
    >
      <path d={S} transform="translate(-25)" fill="currentColor" />
      {lensImage ? (
        <>
          <clipPath id={clip}>
            <circle cx={O.x} cy={O.y} r={O.inner} />
          </clipPath>
          <image
            href={lensImage}
            x={O.x - 300}
            y={O.y - 420}
            width={600}
            height={1067}
            clipPath={`url(#${clip})`}
          />
        </>
      ) : null}
      <circle data-linse cx={O.x} cy={O.y} r={O.inner} fill="none" />
      <circle
        cx={O.x}
        cy={O.y}
        r={(O.outer + O.inner) / 2}
        fill="none"
        stroke="currentColor"
        strokeWidth={BAND}
      />
      <path d={R} transform="translate(1143)" fill="currentColor" />
      <g transform={stacked ? 'translate(0 943) scale(1.264)' : 'translate(1672)'}>
        <path d={G} transform="translate(-30)" fill="currentColor" />
        <path d={E} transform="translate(460)" fill="currentColor" />
        <path d={L} transform="translate(882)" fill="currentColor" />
      </g>
      <line
        x1={O.x - 296}
        y1={O.y + 396}
        x2={O.x + 296}
        y2={O.y - 396}
        pathLength={1}
        strokeDasharray="1 1"
        strokeDashoffset="var(--strich, 0)"
        strokeWidth={84}
        className="stroke-brand"
      />
    </svg>
  )
}
