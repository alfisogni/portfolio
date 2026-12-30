import { ArrowUpRight, ChevronDown } from "lucide-react"
import { useRef, useState } from "react"
import { otherProjects, personal } from "../content.ts"
import { useLocale } from "../locale.tsx"
import { Reveal } from "../reveal.tsx"
import { FlowDemo } from "./FlowDemo.tsx"

/**
 * Trabajo: Sisifo y NANA a la par, con el mismo peso, y el resto en una lista compacta.
 * Sisifo va sin imagen ni link (no se muestran capturas ni marcas de terceros): su detalle y la
 * demo se abren con un botón, en un panel a todo el ancho. En el teléfono el panel queda pegado a Sisifo.
 */
export function Work() {
  const { copy, locale } = useLocale()
  const featured = copy.work.featured
  const nana = copy.work.personal
  const [caseOpen, setCaseOpen] = useState(false)
  const casePanel = useRef<HTMLDivElement>(null)

  const toggleCase = () => {
    const next = !caseOpen
    setCaseOpen(next)
    if (!next) return
    // El panel nace debajo de las cards: si quedó casi fuera de la vista, se acerca.
    requestAnimationFrame(() => {
      const panel = casePanel.current
      const root = panel?.closest<HTMLElement>(".page-scroll")
      if (!panel || !root) return
      const view = root.getBoundingClientRect()
      const hiddenBy = panel.getBoundingClientRect().top - (view.top + view.height * 0.5)
      const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      if (hiddenBy > 0) root.scrollBy({ top: hiddenBy, behavior: calm ? "auto" : "smooth" })
    })
  }

  const caseBlocks = [
    { label: featured.problemLabel, body: featured.problem },
    { label: featured.decisionLabel, body: featured.decision },
    { label: featured.resultLabel, body: featured.result },
  ]

  return (
    <section id="work" className="px-4 py-section md:px-6 md:py-section-lg">
      <div className="mx-auto max-w-5xl">
        <h2 className="font-display text-heading font-medium text-text">{copy.work.title}</h2>

        <div className="spotlight mt-10 grid gap-6 md:mt-14 md:grid-cols-2">
          <Reveal as="article" className="spot card-1 flex flex-col p-card lg:p-card-lg">
            <p className="text-xs font-medium tracking-[0.16em] text-accent uppercase">{featured.label}</p>
            <h3 className="mt-3 font-display text-heading font-medium text-text">{featured.name}</h3>
            <p className="mt-1 text-lg text-text">{featured.tagline}</p>
            <p className="mt-4 text-body text-muted">{featured.description}</p>
            <div className="mt-6">
              <p className="text-xs font-medium tracking-[0.12em] text-faint uppercase">{featured.includesLabel}</p>
              <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
                {featured.includes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="mt-auto pt-6">
              <button
                type="button"
                aria-expanded={caseOpen}
                aria-controls="sisifo-case"
                onClick={toggleCase}
                className="pressable inline-flex h-11 items-center gap-1.5 text-sm font-medium text-text"
              >
                {caseOpen ? featured.closeCase : featured.openCase}
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ease-out motion-reduce:transition-none ${caseOpen ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>
            </div>
          </Reveal>

          <div
            ref={casePanel}
            id="sisifo-case"
            role="region"
            aria-label={featured.name}
            hidden={!caseOpen}
            className="card-2 p-card transition-opacity duration-300 ease-out md:order-last md:col-span-2 lg:p-card-lg starting:opacity-0"
          >
            <dl className="grid gap-6 md:grid-cols-3 md:gap-8">
              {caseBlocks.map((block) => (
                <div key={block.label}>
                  <dt className="text-xs font-medium tracking-[0.12em] text-faint uppercase">{block.label}</dt>
                  <dd className="mt-1 text-body text-muted">
                    {block.body ?? (
                      // Marcador visible a propósito: falta texto de Luca, no se inventa.
                      <span
                        data-placeholder=""
                        className="inline-block rounded-md border border-dashed border-accent px-2 py-0.5 text-sm text-accent"
                      >
                        [{featured.missing}]
                      </span>
                    )}
                  </dd>
                </div>
              ))}
              {/* Cifras reales: solo las que Luca confirma en content.ts. Vacío = no se dibuja. */}
              {featured.metrics.length > 0 ? (
                <div className="flex flex-wrap gap-x-8 gap-y-4 pt-1 md:col-span-3">
                  {featured.metrics.map((metric) => (
                    <div key={metric.label} className="flex flex-col">
                      <dt className="order-2 mt-1 text-xs text-faint">{metric.label}</dt>
                      <dd className="order-1 font-display text-3xl text-text">{metric.value}</dd>
                    </div>
                  ))}
                </div>
              ) : null}
            </dl>
            <div className="mt-8">
              <p className="text-xs font-medium tracking-[0.12em] text-faint uppercase">{featured.stackLabel}</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {featured.tags.map((tag) => (
                  <li key={tag} className="chip px-3 py-1 text-xs text-muted">
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
            <FlowDemo />
          </div>

          <Reveal as="article" delay={120} className="spot card-1 flex flex-col p-4 lg:p-5">
            <a href={personal.caseHref} target="_blank" rel="noreferrer" className="pressable block overflow-hidden rounded-media">
              <picture>
                <source media="(max-width: 767px)" srcSet={personal.imageMobile} width={800} height={880} />
                <img
                  loading="lazy"
                  decoding="async"
                  src={personal.image}
                  alt={nana.alt}
                  width={1280}
                  height={600}
                  className="h-auto w-full transition-transform duration-500 hover:scale-[1.03]"
                />
              </picture>
            </a>
            <div className="flex flex-1 flex-col px-2 pt-6 pb-2 lg:px-5 lg:pb-5">
              <p className="text-xs font-medium tracking-[0.16em] text-accent uppercase">{nana.label}</p>
              <h3 className="mt-3 font-display text-heading font-medium text-text">{personal.name}</h3>
              <p className="mt-1 text-lg text-text">{nana.tagline}</p>
              <p className="mt-4 text-body text-muted">{nana.description}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {nana.tags.map((tag) => (
                  <li key={tag} className="chip px-3 py-1 text-xs text-muted">
                    {tag}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap gap-x-6 pt-6">
                {[
                  { href: personal.caseHref, label: nana.caseLink, tone: "text-text" },
                  { href: personal.siteHref, label: nana.siteLink, tone: "text-muted hover:text-text" },
                ].map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className={`pressable inline-flex h-11 items-center gap-1.5 text-sm font-medium transition-colors duration-300 ${link.tone}`}
                  >
                    {link.label}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {otherProjects.length > 0 ? (
          <Reveal className="mt-14 md:mt-20">
            <h3 className="text-xl font-medium text-text">{copy.work.others}</h3>
            <ul className="spotlight mt-4 divide-y divide-line border-y border-line">
              {otherProjects.map((project) => (
                <li key={project.name} className="spot-text spot-row">
                  <a href={project.href} target="_blank" rel="noreferrer" data-cursor="row" className="pressable group flex items-center gap-4 py-4 md:gap-6">
                    <img
                      loading="lazy"
                      decoding="async"
                      src={project.image}
                      alt=""
                      className="aspect-video w-24 shrink-0 rounded-media object-cover md:w-36"
                    />
                    <span className="min-w-0 flex-1 md:grid md:grid-cols-[10rem_1fr] md:items-baseline md:gap-6">
                      <span className="block font-medium text-text transition-colors duration-300 group-hover:text-accent group-focus-visible:text-accent">{project.name}</span>
                      <span className="mt-1 block md:mt-0">
                        <span className="block text-sm text-muted">{project.description[locale]}</span>
                        <span className="mt-1 hidden text-xs text-faint md:block">{project.stack}</span>
                      </span>
                    </span>
                    <span
                      data-cursor="hug"
                      aria-hidden="true"
                      className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line text-muted transition-colors duration-200 group-hover:border-accent group-hover:bg-accent group-hover:text-ink group-focus-visible:border-accent group-focus-visible:bg-accent group-focus-visible:text-ink"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        ) : null}
      </div>
    </section>
  )
}
