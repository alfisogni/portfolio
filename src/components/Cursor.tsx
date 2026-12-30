import { useEffect, useRef } from "react"

/**
 * CURSOR PROPIO ("órbita precisa"). Un punto exacto donde se hace clic y un aro en el acento
 * que lo sigue con un resorte corto y cambia según lo que tiene debajo.
 *
 * Modos (data-mode en el punto y el aro):
 * - idle: punto + aro. El aro se estira en la dirección del movimiento y vuelve al frenar.
 * - hug: abraza botones y enlaces chicos con su misma forma.
 * - media: sobre imágenes enlazadas (no en filas con miniatura: taparía el texto), aro grande relleno con una flecha que entra hacia donde apunta.
 * - row: sobre filas enlazadas ([data-cursor="row"]), el aro crece y se tiñe sin tapar el texto. La flecha
 *   de la fila ([data-cursor="hug"]) se abraza como un botón.
 * - lens: sobre los títulos, aro grande que aclara lo que tiene debajo.
 * - chart: sobre los gráficos de la demo, una mira de datos.
 * - grab: sobre la esfera, aro punteado que gira; al arrastrar se cierra.
 * - text: sobre campos de texto, el punto se estira en barrita.
 * Cada clic suelta una onda que se expande y se apaga.
 *
 * - Solo con mouse real: (hover: hover) and (pointer: fine). En táctil no hace nada.
 * - La flecha del sistema se oculta recién cuando esto está andando (clase en <html>).
 * - Nada pasa por React en cada movimiento: estilos escritos en un requestAnimationFrame
 *   que se detiene cuando todo llega a destino.
 * - prefers-reduced-motion: sin resorte, sin estela y sin ondas; los modos cambian igual.
 */

const INTERACTIVE = 'a[href], button:not(:disabled), [role="button"]:not([aria-disabled="true"]), summary, select, label[for]'
const TEXT =
  'input:not([type="checkbox"]):not([type="radio"]):not([type="submit"]):not([type="button"]):not([type="range"]), textarea, [contenteditable="true"]'
const GRAB = ".tech-stage"
const CHART = '[data-cursor="chart"] figure'
const LENS = 'h1, h2, [data-cursor="lens"]'

const RING = 32 // aro en reposo
// hug cae acá solo si el elemento abrazado desapareció: vuelve al tamaño de reposo.
const SIZE = { text: 8, grab: 46, grabbing: 18, lens: 84, chart: 26, media: 76, row: 48, hug: RING }
const HUG_PAD = 6 // aire entre el aro y el elemento abrazado
const HUG_MAX = { w: 360, h: 140 } // más grande que esto es una card o una imagen: no se abraza
const MEDIA_FILL = 0.8 // la imagen tiene que ocupar casi todo el enlace para usar el modo media
const PRESS = 0.85 // escala del aro al hacer clic
const STRETCH_MAX = 0.45 // cuánto se puede estirar el aro por velocidad

type Mode = "idle" | "hug" | "media" | "row" | "lens" | "chart" | "grab" | "text"

function pick(target: EventTarget | null): { mode: Mode; el: HTMLElement | null } {
  if (!(target instanceof Element)) return { mode: "idle", el: null }
  const text = target.closest<HTMLElement>(TEXT)
  if (text) return { mode: "text", el: text }
  const hug = target.closest<HTMLElement>('[data-cursor="hug"]')
  if (hug) return { mode: "hug", el: hug }
  const interactive = target.closest<HTMLElement>(INTERACTIVE)
  if (interactive) {
    const rect = interactive.getBoundingClientRect()
    if (rect.width <= HUG_MAX.w && rect.height <= HUG_MAX.h) return { mode: "hug", el: interactive }
    if (interactive.matches('[data-cursor="row"]')) return { mode: "row", el: null }
    const media = interactive.querySelector("img, video")
    if (media && media.getBoundingClientRect().width >= rect.width * MEDIA_FILL) return { mode: "media", el: null }
    return { mode: "idle", el: null }
  }
  if (target.closest(CHART)) return { mode: "chart", el: null }
  const grab = target.closest<HTMLElement>(GRAB)
  if (grab) return { mode: "grab", el: grab }
  if (target.closest(LENS)) return { mode: "lens", el: null }
  return { mode: "idle", el: null }
}

function radiusOf(el: HTMLElement) {
  const value = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0
  return value > 0 ? value + HUG_PAD : 10
}

export function Cursor() {
  const layer = useRef<HTMLDivElement>(null)
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)")
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)")
    const layerEl = layer.current
    const dotEl = dot.current
    const ringEl = ring.current
    if (!layerEl || !dotEl || !ringEl) return

    // Estado vivo, fuera de React.
    const pointer = { x: -100, y: -100 }
    const now = { x: -100, y: -100, w: RING, h: RING, r: RING / 2 }
    const previous = { x: -100, y: -100 }
    const velocity = { x: 0, y: 0 }
    const stretch = { amount: 0, angle: 0 }
    let mode: Mode = "idle"
    let hugged: HTMLElement | null = null
    let hugRadius = 10
    let pressed = false
    let visible = false
    let frame = 0
    let last = 0
    let recheck = false

    // Girar solo se ve bien sobre un círculo. Al salir de un botón el aro vuelve a reposo pero
    // todavía tiene la forma del botón: girarlo ahí lo tuerce.
    const isRound = () => Math.abs(now.w - now.h) < 1 && now.r >= Math.min(now.w, now.h) / 2 - 1

    const apply = () => {
      dotEl.style.transform = `translate3d(${pointer.x}px, ${pointer.y}px, 0)`
      const squash =
        mode === "idle" && isRound() && stretch.amount > 0.002
          ?` rotate(${stretch.angle}rad) scale(${1 + stretch.amount}, ${1 - stretch.amount * 0.55})`
          : ""
      ringEl.style.transform = `translate3d(${now.x - now.w / 2}px, ${now.y - now.h / 2}px, 0)${squash}`
      ringEl.style.width = `${now.w}px`
      ringEl.style.height = `${now.h}px`
      ringEl.style.borderRadius = `${now.r}px`
    }

    const setMode = (next: Mode, el: HTMLElement | null) => {
      if (next === mode && el === hugged) return
      mode = next
      // La estela es solo del reposo: al pasar a otro modo se corta en seco, si no el aro
      // abraza un botón todavía girado y estirado.
      if (next !== "idle") {
        stretch.amount = 0
        velocity.x = velocity.y = 0
      }
      hugged = next === "hug" ? el : null
      if (hugged) hugRadius = radiusOf(hugged)
      dotEl.dataset.mode = next
      ringEl.dataset.mode = next
    }

    const goal = () => {
      if (mode === "hug" && hugged?.isConnected) {
        const rect = hugged.getBoundingClientRect()
        const w = rect.width + HUG_PAD * 2
        const h = rect.height + HUG_PAD * 2
        const scale = pressed ? 0.94 : 1
        return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2, w: w * scale, h: h * scale, r: Math.min(hugRadius, h / 2) }
      }
      const press = pressed ? PRESS : 1
      const size =
        mode === "grab"
          ? pressed
            ? SIZE.grabbing
            : SIZE.grab
          : mode === "idle"
            ? RING * press
            : SIZE[mode] * (mode === "text" ? 1 : press)
      const r = mode === "chart" ? 4 : size / 2
      return { x: pointer.x, y: pointer.y, w: size, h: size, r }
    }

    const tick = (time: number) => {
      frame = 0
      if (recheck) {
        recheck = false
        const { mode: next, el } = pick(document.elementFromPoint(pointer.x, pointer.y))
        setMode(next, el)
      }
      const dt = last ? Math.min((time - last) / 1000, 0.05) : 1 / 60
      last = time
      const target = goal()
      const reduce = calm.matches
      // Resorte sin rebote: la posición sigue rápido, el tamaño un poco más calmo (~180 ms).
      const follow = reduce ? 1 : 1 - Math.exp(-dt * 26)
      const morph = reduce ? 1 : 1 - Math.exp(-dt * 18)
      now.x += (target.x - now.x) * follow
      now.y += (target.y - now.y) * follow
      now.w += (target.w - now.w) * morph
      now.h += (target.h - now.h) * morph
      now.r += (target.r - now.r) * morph

      // Estela: el aro se estira hacia donde va el mouse, solo en reposo. Al frenar vuelve a
      // ser círculo. Se mide el mouse y no el aro: el viaje de vuelta desde un botón no estira.
      const decay = 1 - Math.exp(-dt * 14)
      velocity.x += ((pointer.x - previous.x) / dt - velocity.x) * decay
      velocity.y += ((pointer.y - previous.y) / dt - velocity.y) * decay
      previous.x = pointer.x
      previous.y = pointer.y
      const speed = Math.hypot(velocity.x, velocity.y)
      // Mientras el aro todavía no es un círculo, la estela no arranca: crece recién después, sin saltos.
      const want = !reduce && mode === "idle" && isRound() ?Math.min(speed / 2600, STRETCH_MAX) : 0
      stretch.amount += (want - stretch.amount) * decay
      if (speed > 40) stretch.angle = Math.atan2(velocity.y, velocity.x)

      apply()
      const settled =
        Math.abs(target.x - now.x) < 0.1 &&
        Math.abs(target.y - now.y) < 0.1 &&
        Math.abs(target.w - now.w) < 0.1 &&
        Math.abs(target.h - now.h) < 0.1 &&
        stretch.amount < 0.002
      // Abrazando, el elemento puede moverse solo (scroll suave, animaciones): se sigue midiendo.
      if (!settled || mode === "hug") schedule()
      else {
        last = 0
        velocity.x = velocity.y = 0
      }
    }

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(tick)
    }

    const show = (on: boolean) => {
      if (visible === on) return
      visible = on
      layerEl.dataset.visible = on ? "true" : "false"
    }

    // Onda: un aro que nace en el punto, se expande y se apaga. Se borra solo al terminar.
    const ripple = (x: number, y: number) => {
      if (calm.matches) return
      const wave = document.createElement("span")
      wave.className = "cursor-wave"
      wave.style.left = `${x}px`
      wave.style.top = `${y}px`
      wave.addEventListener("animationend", () => wave.remove(), { once: true })
      layerEl.appendChild(wave)
    }

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return show(false)
      pointer.x = event.clientX
      pointer.y = event.clientY
      if (!visible) {
        // Primera aparición: el aro nace donde está el mouse, sin viajar desde la esquina.
        now.x = previous.x = pointer.x
        now.y = previous.y = pointer.y
      }
      show(true)
      const { mode: next, el } = pick(event.target)
      setMode(next, el)
      dotEl.style.transform = `translate3d(${pointer.x}px, ${pointer.y}px, 0)`
      schedule()
    }
    const onDown = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return
      pressed = true
      dotEl.dataset.pressed = "true"
      ripple(event.clientX, event.clientY)
      schedule()
    }
    const onUp = () => {
      pressed = false
      delete dotEl.dataset.pressed
      schedule()
    }
    const onLeave = (event: MouseEvent) => {
      if (!event.relatedTarget) show(false)
    }
    // El scroll mueve la página bajo un mouse quieto: hay que volver a ver qué hay debajo.
    const onScroll = () => {
      if (!visible) return
      recheck = true
      schedule()
    }

    let active = false
    const enable = () => {
      if (active) return
      active = true
      document.documentElement.classList.add("has-custom-cursor")
      window.addEventListener("pointermove", onMove, { passive: true })
      window.addEventListener("pointerdown", onDown, { passive: true })
      window.addEventListener("pointerup", onUp, { passive: true })
      window.addEventListener("pointercancel", onUp, { passive: true })
      window.addEventListener("blur", onUp)
      document.addEventListener("mouseout", onLeave)
      window.addEventListener("scroll", onScroll, { capture: true, passive: true })
    }
    const disable = () => {
      if (!active) return
      active = false
      document.documentElement.classList.remove("has-custom-cursor")
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("pointerdown", onDown)
      window.removeEventListener("pointerup", onUp)
      window.removeEventListener("pointercancel", onUp)
      window.removeEventListener("blur", onUp)
      document.removeEventListener("mouseout", onLeave)
      window.removeEventListener("scroll", onScroll, { capture: true })
      cancelAnimationFrame(frame)
      frame = 0
      show(false)
    }
    const sync = () => (fine.matches ? enable() : disable())

    sync()
    fine.addEventListener("change", sync)
    return () => {
      fine.removeEventListener("change", sync)
      disable()
    }
  }, [])

  return (
    <div ref={layer} aria-hidden="true" className="cursor-layer" data-visible="false">
      <div ref={ring} className="cursor-ring" data-mode="idle">
        <svg className="cursor-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 17 17 7M8 7h9v9" />
        </svg>
      </div>
      <div ref={dot} className="cursor-dot" data-mode="idle">
        <span />
      </div>
    </div>
  )
}
