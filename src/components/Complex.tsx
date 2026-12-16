import { FOUNDATIONS, KIT } from '@/data'
import { useUI } from '@/lib/ui-store'
import { ArrowRight, Reveal, SectionHead } from './primitives'

export function Complex() {
  const { openLead } = useUI()
  return (
    <section id="kompleksnoe-reshenie" aria-labelledby="kit-title" className="on-bone relative py-20 md:py-32">
      <div className="container-x">
        <SectionHead
          align="split"
          eyebrow="Комплексное решение"
          title={<span id="kit-title">Участок в едином стиле</span>}
          lead="Откатные ворота, забор и калитка в одном дизайне. Чтобы въездная группа сочеталась с домом, установим и гаражные ворота в том же исполнении."
        />

        <ul className="grid gap-4 md:grid-cols-2 md:gap-5">
          {KIT.map((k, i) => (
            <li key={k.title} className="h-full">
              <Reveal delay={(i % 2) * 0.08} className="group relative h-full overflow-clip rounded-3xl bg-ink text-bone">
                <div className="aspect-[1268/550] overflow-clip">
                  <img
                    src={k.src}
                    alt={k.title}
                    loading="lazy"
                    width={1268}
                    height={550}
                    className="size-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex items-start justify-between gap-6 p-6 md:p-8">
                  <div>
                    <h3 className="text-lg font-medium md:text-xl">{k.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-bone/65">{k.text}</p>
                  </div>
                  <span className="font-display text-sm text-bone/40 tabular-nums">0{i + 1}</span>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal className="mt-10 flex justify-center">
          <button type="button" className="btn btn-primary" onClick={() => openLead('kit')}>
            Оформить заявку на комплексное решение
            <ArrowRight />
          </button>
        </Reveal>
      </div>
    </section>
  )
}

export function Foundation() {
  return (
    <section id="fundament" aria-labelledby="foundation-title" className="relative border-t border-white/8 py-20 md:py-32">
      <div className="container-x">
        <SectionHead
          eyebrow="Фундамент"
          title={<span id="foundation-title">Какие виды фундамента для ворот мы используем</span>}
        />
        <div className="grid gap-5 md:grid-cols-2">
          {FOUNDATIONS.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.1} className="group flex flex-col overflow-clip rounded-3xl border border-white/8 bg-ink-2">
              <div className="grid aspect-[2/1] place-items-center bg-[#cfcfcf] p-6 md:p-10">
                <img src={f.src} alt={`Фундамент для откатных ворот: ${f.title.toLowerCase()}`} loading="lazy" className="max-h-full w-full max-w-md object-contain transition-transform duration-700 group-hover:scale-[1.03]" />
              </div>
              <div className="p-6 md:p-9">
                <h3 className="text-xl font-medium md:text-2xl">{f.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">{f.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
