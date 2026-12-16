import { BENEFITS } from '@/data'
import { cn } from '@/lib/utils'
import { Reveal, SectionHead } from './primitives'

export function Benefits() {
  return (
    <section id="preimushchestva" aria-labelledby="benefits-title" className="relative py-20 md:py-32">
      <div className="container-x">
        <SectionHead
          align="split"
          eyebrow="Почему ВоротаТМ"
          title={<span id="benefits-title">Почему заказать ворота у нас — отличное решение</span>}
          lead="Мы предлагаем широкий выбор стилей, дизайнов и отделок, чтобы ворота вписались в архитектуру вашего дома или предприятия."
        />

        <ul className="grid gap-px overflow-clip rounded-3xl border border-white/8 bg-white/8 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map((b, i) => (
            <li key={b.title} className="bg-ink">
              <Reveal
                delay={(i % 3) * 0.08}
                className={cn(
                  'group relative flex h-full min-h-[15rem] flex-col justify-between gap-10 p-7 transition-colors duration-500 hover:bg-ink-2 md:p-9',
                )}
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="text-xs text-steel tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                  {b.big ? (
                    <span className="font-display text-5xl leading-none font-medium text-foreground transition-colors duration-500 group-hover:text-teal-glow md:text-6xl">
                      {b.big}
                      <span className="ml-1.5 text-base font-normal text-steel">{b.unit}</span>
                    </span>
                  ) : (
                    <span
                      className="mt-1 h-px w-10 bg-white/25 transition-all duration-500 group-hover:w-16 group-hover:bg-teal-glow"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <div>
                  <h3 className="text-lg leading-snug font-medium md:text-xl">{b.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-[0.95rem]">{b.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
