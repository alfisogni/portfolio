import { ArrowRight, Check } from "lucide-react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { useEffect, useRef, useState, type FormEvent } from "react"
import { contact } from "../content.ts"
import { cooldownLeft, looksLikeBot, markSent } from "../antispam.ts"
import { sendHeroEmail } from "../email.ts"
import { useLocale } from "../locale.tsx"
import { useWrite } from "../write.tsx"

type Status = "idle" | "sending" | "sent" | "error"

export function Hero() {
  const { copy } = useLocale()
  // El campo de email lo abre el botón del navbar; el CTA del hero lleva a Contacto.
  const { open, closeWrite } = useWrite()
  const reduced = useReducedMotion()
  const [email, setEmail] = useState("")
  const [status, setStatus] = useState<Status>("idle")
  const [placeholder, setPlaceholder] = useState("")
  const [trap, setTrap] = useState("")
  const [cooling, setCooling] = useState(false)
  const openedAt = useRef(0)

  // Se anota cuándo se abre el campo de mail: enviar antes de ~1 s es de un bot.
  useEffect(() => {
    if (open) openedAt.current = Date.now()
  }, [open])

  const enter = reduced ? { opacity: 0 } : { opacity: 0, y: 16 }
  const shown = { opacity: 1, y: 0 }
  const enterTransition = reduced
    ? { duration: 0.2, ease: "easeOut" as const }
    : { duration: 1.2, ease: [0.16, 1, 0.3, 1] as const }

  const dismiss = () => {
    if (status === "sending") return
    closeWrite()
    setStatus("idle")
    setEmail("")
    setPlaceholder("")
  }

  useEffect(() => {
    if (!open) return

    const full =
      status === "sent" ? copy.hero.thanks : status === "sending" ? copy.hero.sending : copy.hero.prompt
    let index = 0
    setPlaceholder("")
    const timer = window.setInterval(() => {
      index += 1
      setPlaceholder(full.slice(0, index))
      if (index >= full.length) window.clearInterval(timer)
    }, 60)

    return () => window.clearInterval(timer)
  }, [open, status, copy.hero.thanks, copy.hero.sending, copy.hero.prompt])

  useEffect(() => {
    if (status !== "sent") return
    const timer = window.setTimeout(() => {
      closeWrite()
      setStatus("idle")
      setEmail("")
      setPlaceholder("")
    }, 4000)
    return () => window.clearTimeout(timer)
  }, [status, closeWrite])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || status === "sending") return
      dismiss()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open, status])

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    const address = email.trim()
    if (!address || status === "sending") return
    // Bots: campo trampa lleno o envío al instante. No se envía nada y se simula el éxito.
    if (looksLikeBot(trap, openedAt.current, 1200)) {
      setEmail("")
      setTrap("")
      setStatus("sent")
      return
    }
    if (cooldownLeft() > 0) {
      setCooling(true)
      setStatus("error")
      return
    }
    setCooling(false)
    setStatus("sending")
    try {
      await sendHeroEmail(address, copy.hero.heroMessage)
      markSent()
      setEmail("")
      setStatus("sent")
    } catch {
      setStatus("error")
    }
  }

  return (
    <section id="top" className="relative flex flex-1 flex-col items-center justify-center px-6">
      <div className="relative z-10 mx-auto flex w-full flex-col items-center justify-center gap-12 text-center">
        <div className="flex w-full flex-col items-center">
          <div className="flex w-full flex-col items-center">
          <motion.h1
            className="mb-4 text-[1.85rem] leading-none text-text md:text-[32px]"
            style={{ fontFamily: "var(--font-display)" }}
            initial={enter}
            animate={shown}
            transition={{ ...enterTransition, delay: reduced ? 0 : 0.15 }}
          >
            Luca Alejandro Fisogni
          </motion.h1>
          <motion.p
            data-cursor="lens"
            className="w-full bg-gradient-to-b from-white via-white/95 to-white/70 bg-clip-text font-medium tracking-[-0.02em] text-transparent"
            // bg-clip-text solo pinta dentro de la caja: con line-height 1.08 la cola de la "g" queda
            // afuera y se corta. El padding agranda la caja hacia abajo y el margen lo descuenta,
            // así nada de lo que sigue se mueve.
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2.35rem, 7.4vw, 6.25rem)",
              lineHeight: 1.08,
              paddingBottom: "0.1em",
              marginBottom: "calc(1.5rem - 0.1em)",
            }}
            initial={enter}
            animate={shown}
            transition={enterTransition}
          >
            {copy.hero.lines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </motion.p>
          <motion.p
            className="mb-6 max-w-xl text-body text-muted"
            initial={enter}
            animate={shown}
            transition={{ ...enterTransition, delay: reduced ? 0 : 0.22 }}
          >
            {copy.hero.support}
          </motion.p>
          </div>
          <motion.div
            className="mt-2 flex min-h-[50px] w-full flex-col items-center justify-center"
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
            animate={shown}
            transition={{ ...enterTransition, delay: reduced ? 0 : 0.3 }}
          >
            <AnimatePresence mode="wait">
              {open ? (
                <motion.div
                  key="email"
                  className="flex flex-wrap items-center justify-center gap-3"
                  initial={{ scale: 0.97, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.97, opacity: 0 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                >
                <form
                  onSubmit={handleSubmit}
                  className="flex w-full max-w-[320px] items-center gap-2 rounded-full border border-white/20 bg-white/[0.02] py-1.5 pr-1.5 pl-5 backdrop-blur-sm transition-colors duration-300 focus-within:border-white/40"
                >
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    value={trap}
                    onChange={(event) => setTrap(event.target.value)}
                    className="absolute -left-[9999px] h-0 w-0 opacity-0"
                  />
                  <input
                    type="email"
                    required
                    autoFocus
                    autoComplete="email"
                    spellCheck={false}
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder={placeholder}
                    aria-label={copy.hero.emailLabel}
                    disabled={status === "sending"}
                    className="w-full bg-transparent text-base text-text placeholder:text-white/60"
                  />
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="pressable flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center text-text disabled:cursor-wait disabled:opacity-60"
                    aria-label={
                      status === "sent" ? copy.hero.sent : status === "sending" ? copy.hero.sending : copy.hero.send
                    }
                  >
                    {status === "sent" ? <Check size={16} /> : <ArrowRight size={16} />}
                  </button>
                </form>
                <button
                  type="button"
                  onClick={dismiss}
                  disabled={status === "sending"}
                  className="pressable h-11 cursor-pointer rounded-full border border-white/20 px-5 text-sm font-medium text-text disabled:cursor-wait disabled:opacity-60"
                >
                  {copy.hero.cancel}
                </button>
                </motion.div>
              ) : (
                <motion.a
                  key="cta"
                  href="#contact"
                  className="pressable inline-flex h-11 cursor-pointer items-center rounded-full border border-white/10 px-10 text-base font-medium text-white/90 backdrop-blur-sm transition-colors duration-300 hover:border-white/30 hover:bg-white/[0.02]"
                  whileTap={{ scale: 0.97 }}
                  initial={{ scale: 0.97, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.97, opacity: 0 }}
                  transition={{ duration: 0.1, ease: "easeOut" }}
                >
                  {copy.hero.cta}
                </motion.a>
              )}
            </AnimatePresence>
            <p className="sr-only" aria-live="polite">
              {status === "sent" ? copy.hero.thanks : status === "sending" ? copy.hero.sending : ""}
            </p>
            {status === "error" ? (
              <p className="mt-3 max-w-sm text-sm text-muted" role="alert">
                {cooling ? copy.hero.errorCooldown : copy.hero.error}{" "}
                {cooling ? null : (
                  <a className="underline" href={`mailto:${contact.email}`}>
                    {contact.email}
                  </a>
                )}
              </p>
            ) : null}
          </motion.div>
          <motion.div
            className="mt-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: reduced ? 0 : 0.5, duration: reduced ? 0.2 : 0.6 }}
          >
            <a
              href="#work"
              className="pressable inline-flex h-11 min-w-11 items-center text-[13px] font-medium tracking-wide text-muted transition-colors duration-300 hover:text-text"
            >
              {copy.hero.work}
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
