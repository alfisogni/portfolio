import { animate, motion, useInView, useReducedMotion, type Transition } from "motion/react"
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react"
import { useLocale } from "../locale.tsx"

/**
 * Mini demo del análisis de flujo de Sisifo. TODO LO QUE DIBUJA ES FICTICIO: personas con
 * nombres de mitología, tareas genéricas y números inventados. No sale de ningún dato real,
 * no se reemplaza por datos reales y sus números no se usan como resultados del caso.
 * Gráficos SVG propios, sin librería (como la pantalla original). Las reglas imitan las del
 * análisis: percentil por rango más cercano y una tarea cerrada el mismo día cuenta 0 días.
 *
 * Movimiento: se ve una vez por visita y explica cómo se lee el tablero, así que la entrada
 * es una secuencia (KPIs que cuentan, puntos que aparecen en orden de cierre, percentiles que
 * se trazan, barras que crecen desde la base). Arranca al entrar en pantalla, una sola vez.
 * Solo transform y opacity, con la curva del sitio. Con movimiento reducido: solo un fundido.
 * Hover: tooltip y foco en el dato; los demás se atenúan (transición CSS de 150 ms).
 */

type ClosedTask = { day: number; cycle: number; es: string; en: string }

// 8 semanas (días 0 a 55). day = día de cierre, cycle = días desde que se creó.
const closed: ClosedTask[] = [
  { day: 2, cycle: 3, es: "Banner de campaña", en: "Campaign banner" },
  { day: 4, cycle: 1, es: "Corrección de enlace roto", en: "Broken link fix" },
  { day: 5, cycle: 6, es: "Guion de video corto", en: "Short video script" },
  { day: 8, cycle: 2, es: "Ajuste de formulario", en: "Form tweak" },
  { day: 10, cycle: 9, es: "Landing de primavera", en: "Spring landing page" },
  { day: 12, cycle: 4, es: "Plantilla de email", en: "Email template" },
  { day: 15, cycle: 0, es: "Cambio de texto en el pie", en: "Footer copy change" },
  { day: 16, cycle: 5, es: "Reporte mensual", en: "Monthly report" },
  { day: 18, cycle: 12, es: "Migración de estilos", en: "Style migration" },
  { day: 20, cycle: 3, es: "Íconos de la app", en: "App icons" },
  { day: 23, cycle: 7, es: "Pruebas del pago", en: "Checkout tests" },
  { day: 24, cycle: 2, es: "Newsletter de junio", en: "June newsletter" },
  { day: 26, cycle: 4, es: "Texto de bienvenida", en: "Welcome copy" },
  { day: 29, cycle: 15, es: "Nuevo menú móvil", en: "New mobile menu" },
  { day: 30, cycle: 1, es: "Error en el inicio de sesión", en: "Sign-in bug" },
  { day: 32, cycle: 6, es: "Artículo del blog", en: "Blog post" },
  { day: 34, cycle: 3, es: "Fotos de producto", en: "Product photos" },
  { day: 37, cycle: 8, es: "Filtros del listado", en: "List filters" },
  { day: 38, cycle: 2, es: "Ajuste de colores", en: "Color tweak" },
  { day: 40, cycle: 5, es: "Encuesta a clientes", en: "Customer survey" },
  { day: 43, cycle: 4, es: "Página de precios", en: "Pricing page" },
  { day: 45, cycle: 18, es: "Integración de calendario", en: "Calendar integration" },
  { day: 47, cycle: 3, es: "Publicación para redes", en: "Social post" },
  { day: 50, cycle: 6, es: "Exportar a Excel", en: "Excel export" },
  { day: 52, cycle: 2, es: "Tipografía del sitio", en: "Site typography" },
  { day: 54, cycle: 4, es: "Video de demo", en: "Demo video" },
]

const WEEKS = 8
const createdPerWeek = [5, 4, 4, 5, 3, 4, 3, 4]
const closedPerWeek = Array.from({ length: WEEKS }, (_, w) => closed.filter((t) => Math.floor(t.day / 7) === w).length)

const openPerPerson = [
  { name: "Ariadna", open: 6 },
  { name: "Orfeo", open: 3 },
  { name: "Casandra", open: 4 },
  { name: "Teseo", open: 2 },
  { name: "Ícaro", open: 8 },
]

/** Percentil por rango más cercano, igual que el análisis original. */
function percentile(values: number[], p: number) {
  const sorted = [...values].sort((a, b) => a - b)
  return sorted[Math.max(0, Math.ceil(p * sorted.length) - 1)]
}

const cycles = closed.map((t) => t.cycle)
const p50 = percentile(cycles, 0.5)
const p85 = percentile(cycles, 0.85)
const openTotal = openPerPerson.reduce((sum, p) => sum + p.open, 0)
const pace = closed.length / WEEKS

// Área de dibujo compartida (unidades del viewBox).
const W = 240
const H = 160
const PAD = { left: 24, right: 6, top: 10, bottom: 22 }
const plotW = W - PAD.left - PAD.right
const plotH = H - PAD.top - PAD.bottom
const y = (value: number, max: number) => PAD.top + plotH - (value / max) * plotH

// La curva del sitio (reveal de index.css y Hero.tsx).
const EASE = [0.16, 1, 0.3, 1] as const
const FADE: Transition = { duration: 0.2, ease: "easeOut" }
const AXIS = "rgb(255 255 255 / 0.65)"

// Transform de SVG medido sobre la propia caja del elemento. El origen va por originX/originY:
// Motion pisa transform-origin en SVG.
const box = (originX: number, originY: number) => ({ transformBox: "fill-box" as const, originX, originY })

/** Número que cuenta hasta su valor al entrar. Escribe en el DOM, no re-renderiza por cuadro. */
function CountUp({ to, decimals = 0, run, delay = 0 }: { to: number; decimals?: number; run: boolean; delay?: number }) {
  const { locale } = useLocale()
  const reduce = useReducedMotion()
  const ref = useRef<HTMLSpanElement>(null)
  const done = useRef(false)
  const format = (v: number) =>
    v.toLocaleString(locale === "es" ? "es-AR" : "en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })

  useEffect(() => {
    const el = ref.current
    if (!el || !run) return
    if (reduce || done.current) {
      el.textContent = format(to)
      done.current = true
      return
    }
    const controls = animate(0, to, {
      duration: 1.4,
      delay,
      ease: EASE,
      onUpdate: (v) => (el.textContent = format(v)),
      onComplete: () => (done.current = true),
    })
    return () => controls.stop()
    // format depende solo de locale y decimals.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run, reduce, to, delay, locale, decimals])

  return (
    <span ref={ref} className="tabular-nums">
      {format(reduce ? to : 0)}
    </span>
  )
}

/** Tooltip anclado a un punto del SVG (coordenadas del viewBox). Entra 150 ms, sin moverse de lugar. */
function Tooltip({ x, y: top, show, children }: { x: number; y: number; show: boolean; children: ReactNode }) {
  // Cerca de un borde se alinea hacia adentro, para no salirse de la tarjeta.
  const ratio = x / W
  const shiftX = ratio > 0.7 ? "calc(-100% + 12px)" : ratio < 0.3 ? "-12px" : "-50%"
  const originX = ratio > 0.7 ? "calc(100% - 12px)" : ratio < 0.3 ? "12px" : "50%"
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute z-10 rounded-lg border border-line bg-ink/90 px-2.5 py-1.5 text-xs whitespace-nowrap text-text shadow-lg"
      style={{
        left: `${(x / W) * 100}%`,
        top: `${(top / H) * 100}%`,
        opacity: show ? 1 : 0,
        transform: show ? `translate(${shiftX}, calc(-100% - 10px))` : `translate(${shiftX}, calc(-100% - 6px)) scale(0.97)`,
        transformOrigin: `${originX} 100%`,
        transition: "opacity 150ms cubic-bezier(0.23, 1, 0.32, 1), transform 150ms cubic-bezier(0.23, 1, 0.32, 1)",
      }}
    >
      {children}
    </div>
  )
}

/**
 * Hover en escritorio; en táctil, un toque fija el dato (pointerleave llega al levantar el dedo
 * y lo borraría al instante).
 */
function useActive() {
  const [active, setActive] = useState<number | null>(null)
  const [last, setLast] = useState(0)
  const enter = (i: number) => {
    setActive(i)
    setLast(i)
  }
  const leave = (event: PointerEvent) => {
    if (event.pointerType !== "touch") setActive(null)
  }
  return { active, last, enter, leave, clear: () => setActive(null) }
}

export function FlowDemo() {
  const { copy, locale } = useLocale()
  const text = copy.work.featured.demo
  const reduce = useReducedMotion()
  const root = useRef<HTMLDivElement>(null)
  const inView = useInView(root, { once: true, amount: 0.25 })

  const points = useActive()
  const weeks = useActive()
  const people = useActive()

  const cycleMax = 20
  const dayX = (day: number) => PAD.left + (day / (WEEKS * 7)) * plotW
  const weekMax = 6
  const groupW = plotW / WEEKS
  const barW = 8
  const loadMax = Math.max(...openPerPerson.map((p) => p.open))

  const weekLabel = (w: number) => `${text.week}${w + 1}`
  const weeklySummary = createdPerWeek
    .map((c, w) => `${weekLabel(w)}: ${text.created.toLowerCase()} ${c}, ${text.closed.toLowerCase()} ${closedPerWeek[w]}`)
    .join("; ")

  // Una transición por pieza. Con movimiento reducido todo es un fundido corto, sin retrasos largos.
  const at = (delay: number, duration = 0.8): Transition => (reduce ? FADE : { duration, delay, ease: EASE })
  // Desde dónde arranca cada forma. Reducido: solo opacidad.
  const from = (transform: string) => (reduce ? { opacity: 0 } : { opacity: 0, transform })
  // El final tiene la misma forma que el inicio: Motion no interpola "scale(0.5)" contra "none".
  const to = (transform: string, opacity = 1) => (reduce ? { opacity } : { opacity, transform })

  const kpis = [
    { label: text.kpiClosed, value: closed.length, suffix: "" },
    { label: text.kpiCycle, value: p85, suffix: ` ${text.days}` },
    { label: text.kpiOpen, value: openTotal, suffix: "" },
    { label: text.kpiPace, value: pace, suffix: text.perWeek, decimals: 1 },
  ]

  const activePoint = closed[points.last]
  const pointLabel = locale === "es" ? activePoint.es : activePoint.en

  return (
    <div ref={root} data-cursor="chart" className="mt-10 border-t border-line pt-8">
      <div className="flex flex-wrap items-center gap-3">
        <span className="rounded-full border border-dashed border-accent px-3 py-1 text-xs font-medium tracking-[0.12em] text-accent uppercase">
          {text.badge}
        </span>
        <h4 className="text-lg font-medium text-text">{text.title}</h4>
      </div>
      <p className="mt-2 text-sm text-faint">{text.note}</p>

      {/* KPIs: cuentan hasta su valor, escalonados. */}
      <dl className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
        {kpis.map((kpi, i) => (
          <motion.div
            key={kpi.label}
            className="card-2 flex flex-col px-4 py-3"
            initial={from("translateY(12px)")}
            animate={inView ? to("translateY(0px)") : undefined}
            transition={at(i * 0.08, 0.7)}
          >
            <dt className="order-2 mt-1 text-xs text-faint">{kpi.label}</dt>
            <dd className="order-1 font-display text-3xl text-text">
              <CountUp to={kpi.value} decimals={kpi.decimals} run={inView} delay={0.1 + i * 0.08} />
              <span className="ml-0.5 font-sans text-sm text-muted">{kpi.suffix}</span>
            </dd>
          </motion.div>
        ))}
      </dl>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:mt-6 lg:grid-cols-3 lg:gap-6">
        {/* Tiempo de ciclo: un punto por tarea cerrada, en orden de cierre; después se trazan p50 y p85. */}
        <figure className="card-2 p-4" onPointerLeave={points.clear}>
          <figcaption className="text-sm font-medium text-text">{text.cycleTitle}</figcaption>
          <div className="relative mt-3">
            <svg
              viewBox={`0 0 ${W} ${H}`}
              className="w-full overflow-visible"
              role="img"
              aria-label={`${text.badge}. ${text.cycleTitle}: ${closed.length} ${locale === "es" ? "tareas" : "tasks"}, p50 ${p50} ${text.days}, p85 ${p85} ${text.days}.`}
            >
              <motion.g initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : undefined} transition={at(0, 0.6)}>
                {[0, 5, 10, 15, 20].map((v) => (
                  <g key={v}>
                    <line x1={PAD.left} x2={W - PAD.right} y1={y(v, cycleMax)} y2={y(v, cycleMax)} stroke="rgb(255 255 255 / 0.08)" />
                    <text x={PAD.left - 6} y={y(v, cycleMax) + 3.5} textAnchor="end" fontSize="11" fill={AXIS}>
                      {v}
                    </text>
                  </g>
                ))}
                {Array.from({ length: WEEKS }, (_, w) => (
                  <text key={w} x={dayX(w * 7 + 3.5)} y={H - 6} textAnchor="middle" fontSize="11" fill={AXIS}>
                    {weekLabel(w)}
                  </text>
                ))}
              </motion.g>

              {closed.map((t, i) => {
                const dim = points.active !== null && points.active !== i
                return (
                  <g
                    key={t.day}
                    style={{ opacity: dim ? 0.3 : 1, transition: "opacity 150ms ease" }}
                    onPointerEnter={() => points.enter(i)}
                    onPointerLeave={points.leave}
                  >
                    <motion.circle
                      cx={dayX(t.day)}
                      cy={y(t.cycle, cycleMax)}
                      r="3.5"
                      fill="var(--color-accent)"
                      style={box(0.5, 0.5)}
                      initial={from("scale(0.5)")}
                      animate={inView ? to("scale(1)", 0.9) : undefined}
                      transition={at(0.25 + i * 0.035, 0.5)}
                    />
                    {/* Área de toque más grande que el punto. */}
                    <circle cx={dayX(t.day)} cy={y(t.cycle, cycleMax)} r="9" fill="transparent" />
                  </g>
                )
              })}

              {/* Anillo del punto activo. */}
              <circle
                cx={dayX(activePoint.day)}
                cy={y(activePoint.cycle, cycleMax)}
                r="7"
                fill="none"
                stroke="var(--color-accent)"
                strokeWidth="1.5"
                pointerEvents="none"
                style={{ opacity: points.active === null ? 0 : 1, transition: "opacity 150ms ease" }}
              />

              {[
                { value: p85, label: "p85", delay: 1.15 },
                { value: p50, label: "p50", delay: 1.3 },
              ].map((line) => (
                <g key={line.label} pointerEvents="none">
                  <motion.line
                    x1={PAD.left}
                    x2={W - PAD.right}
                    y1={y(line.value, cycleMax)}
                    y2={y(line.value, cycleMax)}
                    stroke="rgb(255 255 255 / 0.55)"
                    strokeDasharray="4 4"
                    style={box(0, 0.5)}
                    initial={from("scaleX(0)")}
                    animate={inView ? to("scaleX(1)") : undefined}
                    transition={at(line.delay, 0.9)}
                  />
                  <motion.text
                    x={W - PAD.right}
                    y={y(line.value, cycleMax) - 4}
                    textAnchor="end"
                    fontSize="11"
                    fill="rgb(255 255 255 / 0.85)"
                    stroke="var(--color-ink)"
                    strokeWidth="3"
                    paintOrder="stroke"
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : undefined}
                    transition={at(line.delay + 0.5, 0.5)}
                  >
                    {line.label} · {line.value} {text.days}
                  </motion.text>
                </g>
              ))}
            </svg>
            <Tooltip x={dayX(activePoint.day)} y={y(activePoint.cycle, cycleMax)} show={points.active !== null}>
              <span className="font-medium">{pointLabel}</span>
              <span className="text-muted"> · {activePoint.cycle} {text.days}</span>
            </Tooltip>
          </div>
        </figure>

        {/* Creadas vs. cerradas por semana: las barras crecen desde la base, semana por semana. */}
        <figure className="card-2 p-4" onPointerLeave={weeks.clear}>
          <figcaption className="text-sm font-medium text-text">{text.weeklyTitle}</figcaption>
          <ul className="mt-2 flex gap-4 text-xs text-faint" aria-hidden="true">
            <li className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-white/35" />
              {text.created}
            </li>
            <li className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-accent" />
              {text.closed}
            </li>
          </ul>
          <div className="relative mt-2">
            <svg viewBox={`0 0 ${W} ${H}`} className="w-full overflow-visible" role="img" aria-label={`${text.badge}. ${text.weeklyTitle}. ${weeklySummary}.`}>
              <motion.g initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : undefined} transition={at(0, 0.6)}>
                {[0, 2, 4, 6].map((v) => (
                  <g key={v}>
                    <line x1={PAD.left} x2={W - PAD.right} y1={y(v, weekMax)} y2={y(v, weekMax)} stroke="rgb(255 255 255 / 0.08)" />
                    <text x={PAD.left - 6} y={y(v, weekMax) + 3.5} textAnchor="end" fontSize="11" fill={AXIS}>
                      {v}
                    </text>
                  </g>
                ))}
              </motion.g>
              {createdPerWeek.map((created, w) => {
                const cx = PAD.left + groupW * w + groupW / 2
                const dim = weeks.active !== null && weeks.active !== w
                return (
                  <g
                    key={w}
                    style={{ opacity: dim ? 0.35 : 1, transition: "opacity 150ms ease" }}
                    onPointerEnter={() => weeks.enter(w)}
                    onPointerLeave={weeks.leave}
                  >
                    {/* Columna de la semana: área de hover y un fondo sutil cuando está activa. */}
                    <rect
                      x={cx - groupW / 2 + 1}
                      y={PAD.top}
                      width={groupW - 2}
                      height={plotH}
                      rx="4"
                      fill="rgb(255 255 255 / 0.05)"
                      style={{ opacity: weeks.active === w ? 1 : 0, transition: "opacity 150ms ease" }}
                    />
                    <motion.rect
                      x={cx - barW - 1}
                      y={y(created, weekMax)}
                      width={barW}
                      height={y(0, weekMax) - y(created, weekMax)}
                      rx="2"
                      fill="rgb(255 255 255 / 0.35)"
                      style={box(0.5, 1)}
                      initial={from("scaleY(0)")}
                      animate={inView ? to("scaleY(1)") : undefined}
                      transition={at(0.3 + w * 0.07, 0.8)}
                    />
                    <motion.rect
                      x={cx + 1}
                      y={y(closedPerWeek[w], weekMax)}
                      width={barW}
                      height={y(0, weekMax) - y(closedPerWeek[w], weekMax)}
                      rx="2"
                      fill="var(--color-accent)"
                      style={box(0.5, 1)}
                      initial={from("scaleY(0)")}
                      animate={inView ? to("scaleY(1)") : undefined}
                      transition={at(0.38 + w * 0.07, 0.8)}
                    />
                    <text x={cx} y={H - 6} textAnchor="middle" fontSize="11" fill={AXIS}>
                      {weekLabel(w)}
                    </text>
                  </g>
                )
              })}
            </svg>
            <Tooltip
              x={PAD.left + groupW * weeks.last + groupW / 2}
              y={y(Math.max(createdPerWeek[weeks.last], closedPerWeek[weeks.last]), weekMax)}
              show={weeks.active !== null}
            >
              <span className="font-medium">{weekLabel(weeks.last)}</span>
              <span className="text-muted">
                {" "}
                · {text.created} {createdPerWeek[weeks.last]} · {text.closed} {closedPerWeek[weeks.last]}
              </span>
            </Tooltip>
          </div>
        </figure>

        {/* Carga: las barras se llenan desde la izquierda y los números cuentan. Se marca la más cargada. */}
        <figure className="card-2 p-4 sm:col-span-2 lg:col-span-1">
          <figcaption className="text-sm font-medium text-text">{text.loadTitle}</figcaption>
          <ul className="mt-4 space-y-1">
            {openPerPerson.map((person, i) => {
              const top = person.open === loadMax
              const dim = people.active !== null && people.active !== i
              return (
                <li
                  key={person.name}
                  className="grid grid-cols-[4.5rem_1fr_1.5rem] items-center gap-3 rounded-lg px-1 py-1 text-sm"
                  style={{
                    opacity: dim ? 0.45 : 1,
                    background: people.active === i ? "rgb(255 255 255 / 0.05)" : "transparent",
                    transition: "opacity 150ms ease, background-color 150ms ease",
                  }}
                  onPointerEnter={() => people.enter(i)}
                  onPointerLeave={(event) => {
                    people.leave(event)
                  }}
                >
                  <span className="truncate text-muted">{person.name}</span>
                  <span className="h-2.5 overflow-hidden rounded-full bg-white/8" aria-hidden="true">
                    <span className="block h-full" style={{ width: `${(person.open / loadMax) * 100}%` }}>
                      <motion.span
                        className={`block h-full rounded-full ${top ? "bg-accent" : "bg-white/35"}`}
                        style={{ originX: 0, originY: 0.5 }}
                        initial={from("scaleX(0)")}
                        animate={inView ? to("scaleX(1)") : undefined}
                        transition={at(0.35 + i * 0.09, 1)}
                      />
                    </span>
                  </span>
                  <span className={`text-right ${top ? "text-accent" : "text-muted"}`}>
                    <CountUp to={person.open} run={inView} delay={0.35 + i * 0.09} />
                  </span>
                </li>
              )
            })}
          </ul>
          <p className="mt-4 text-xs text-faint">{text.loadNote}</p>
        </figure>
      </div>
    </div>
  )
}
