import { ArrowUpRight } from "lucide-react"
import { otherProjects, personal } from "../content.ts"
import { useLocale } from "../locale.tsx"
import { Reveal } from "../reveal.tsx"
import { FlowDemo } from "./FlowDemo.tsx"

/**
 * Trabajo: un caso destacado de experiencia profesional (card-1, sin imagen ni link: no se
 * muestran capturas ni marcas de terceros), NANA a todo el ancho (card-2) y el resto en una lista compacta.
 */
export function Work() {
  const { copy, locale } = useLocale()
  const featured = copy.work.featured
  const nana = copy.work.personal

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
          <Reveal as="article" className="spot card-1 p-card md:col-span-2 md:p-card-lg">
            <div className="grid gap-8 md:grid-cols-[1fr_1.1fr] md:gap-12">
              <div className="flex flex-col">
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
                <div className="mt-6">
                  <p className="text-xs font-medium tracking-[0.12em] text-faint uppercase">{featured.stackLabel}</p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {featured.tags.map((tag) => (
                      <li key={tag} className="chip px-3 py-1 text-xs text-muted">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <dl className="space-y-5 md:border-l md:border-line md:pl-12">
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
                  <div className="flex flex-wrap gap-x-8 gap-y-4 pt-1">
                    {featured.metrics.map((metric) => (
                      <div key={metric.label} className="flex flex-col">
                        <dt className="order-2 mt-1 text-xs text-faint">{metric.label}</dt>
                        <dd className="order-1 font-display text-3xl text-text">{metric.value}</dd>
                      </div>
                    ))}
                  </div>
                ) : null}
              </dl>
            </div>
            <FlowDemo />
          </Reveal>

          <Reveal as="article" className="spot card-2 p-4 md:col-span-2 md:p-5">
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
            <div className="grid gap-6 px-2 pt-6 pb-2 md:grid-cols-[1fr_1.1fr] md:gap-12 md:px-5 md:pt-8 md:pb-5">
              <div>
                <p className="text-xs font-medium tracking-[0.16em] text-accent uppercase">{nana.label}</p>
                <h3 className="mt-3 font-display text-heading font-medium text-text">{personal.name}</h3>
                <p className="mt-1 text-lg text-text">{nana.tagline}</p>
              </div>
              <div>
                <p className="text-body text-muted">{nana.description}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {nana.tags.map((tag) => (
                    <li key={tag} className="chip px-3 py-1 text-xs text-muted">
                      {tag}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-x-6">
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
            </div>
          </Reveal>
        </div>

        {otherProjects.length > 0 ? (
          <Reveal className="mt-14 md:mt-20">
            <h3 className="text-xl font-medium text-text">{copy.work.others}</h3>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {otherProjects.map((project) => (
                <li key={project.name}>
                  <a href={project.href} target="_blank" rel="noreferrer" className="pressable group flex items-center gap-4 py-4 md:gap-6">
                    <img
                      loading="lazy"
                      decoding="async"
                      src={project.image}
                      alt=""
                      className="aspect-video w-24 shrink-0 rounded-media object-cover md:w-36"
                    />
                    <span className="min-w-0 flex-1 md:grid md:grid-cols-[10rem_1fr] md:items-baseline md:gap-6">
                      <span className="block font-medium text-text">{project.name}</span>
                      <span className="mt-1 block md:mt-0">
                        <span className="block text-sm text-muted">{project.description[locale]}</span>
                        <span className="mt-1 hidden text-xs text-faint md:block">{project.stack}</span>
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-muted transition-colors duration-300 group-hover:text-text" aria-hidden="true" />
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
