import { ArrowRight } from "lucide-react"
import { useLocale } from "../locale.tsx"
import { prefillContact } from "../prefill.ts"
import { Reveal } from "../reveal.tsx"

/**
 * Servicios: tres tarjetas card-2 que van de problema a qué hago a resultado. El resultado va
 * en texto pleno (es lo que se lleva quien lee) y el enlace baja a Contacto con el mensaje escrito.
 */
export function Services() {
  const { copy } = useLocale()
  const text = copy.services

  return (
    <section id="services" className="px-4 py-section md:px-6 md:py-section-lg">
      <div className="spotlight mx-auto max-w-5xl">
        <h2 className="font-display text-heading font-medium text-text">{text.title}</h2>
        <div className="mt-10 grid gap-6 md:mt-14 md:grid-cols-3">
          {text.items.map((item, index) => (
            <Reveal key={item.title} as="article" delay={index * 120} className="spot card-2 flex flex-col p-card">
              <h3 className="text-xl font-medium text-text">{item.title}</h3>
              <dl className="mt-5 space-y-4">
                <div>
                  <dt className="text-xs font-medium tracking-[0.12em] text-faint uppercase">{text.problemLabel}</dt>
                  <dd className="mt-1 text-body text-muted">{item.problem}</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium tracking-[0.12em] text-faint uppercase">{text.doLabel}</dt>
                  <dd className="mt-1 text-body text-muted">{item.does}</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium tracking-[0.12em] text-accent uppercase">{text.resultLabel}</dt>
                  <dd className="mt-1 text-body text-text">{item.result}</dd>
                </div>
              </dl>
              <div className="mt-auto pt-6">
                <a
                  href="#contact"
                  onClick={() => prefillContact(item.message)}
                  className="pressable inline-flex h-11 items-center gap-1.5 text-sm font-medium text-text transition-colors duration-300 hover:text-accent"
                >
                  {item.cta}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Más allá de las tres ofertas: lo que también hace, y una puerta abierta para lo que no está. */}
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <Reveal className="md:col-span-2">
            <p className="spot-dim text-xs font-medium tracking-[0.12em] text-faint uppercase">{text.alsoTitle}</p>
            <ul className="mt-4 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {text.also.map((item) => (
                <li key={item.title} className="spot-text border-l border-line pl-4">
                  <p className="text-base font-medium text-text">{item.title}</p>
                  <p className="mt-1 text-sm text-muted">{item.detail}</p>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={120} className="spot flex flex-col rounded-card-2 border border-dashed border-accent/60 p-card">
            <h3 className="text-xl font-medium text-text">{text.openTitle}</h3>
            <p className="mt-3 text-body text-muted">{text.openBody}</p>
            <div className="mt-auto pt-6">
              <a
                href="#contact"
                onClick={() => prefillContact(text.openMessage)}
                className="pressable inline-flex h-11 items-center gap-1.5 text-sm font-medium text-text transition-colors duration-300 hover:text-accent"
              >
                {text.openCta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
