import { publicAsset } from '@/lib/assets'
import { Tabs } from '@base-ui/react/tabs'
import { Check } from 'lucide-react'
import { DRIVE_FEATURES, GATE_TYPES } from '@/data'
import { Reveal, SectionHead } from './primitives'

export function GateTypes() {
  return (
    <section id="tipy" aria-labelledby="types-title" className="on-bone relative py-20 md:py-32">
      <div className="container-x">
        <SectionHead
          align="split"
          eyebrow="Типоразмеры"
          title={<span id="types-title">Два типа откатных ворот — под ваш проезд</span>}
          lead="Подбираем конструкцию по ширине проезда и особенностям участка. Электропривод поставляется в комплекте с блоком управления."
        />

        <Tabs.Root defaultValue="console">
          <Reveal>
            <Tabs.List
              aria-label="Тип ворот"
              className="relative mb-8 inline-flex rounded-full bg-ink/6 p-1.5 md:mb-12"
            >
              <Tabs.Indicator className="absolute top-1.5 left-0 h-[calc(100%-0.75rem)] w-(--active-tab-width) translate-x-(--active-tab-left) rounded-full bg-ink shadow-lg transition-all duration-500 ease-[cubic-bezier(.2,.7,.2,1)]" />
              {GATE_TYPES.map((t) => (
                <Tabs.Tab
                  key={t.id}
                  value={t.id}
                  className="relative z-10 flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold text-ink/60 transition-colors hover:text-ink data-active:text-bone sm:px-7"
                >
                  {t.name}
                  <span className="hidden text-xs font-normal opacity-70 sm:inline">{t.width}</span>
                </Tabs.Tab>
              ))}
            </Tabs.List>
          </Reveal>

          {GATE_TYPES.map((t) => (
            <Tabs.Panel key={t.id} value={t.id} className="outline-none">
              <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
                <div className="relative overflow-clip rounded-3xl bg-white p-6 md:p-10">
                  <img
                    src={t.image}
                    alt={`${t.name} откатные ворота — схема конструкции`}
                    loading="lazy"
                    className="mx-auto w-full max-w-2xl animate-in fade-in-0 zoom-in-[0.98] duration-700"
                  />
                  <span className="absolute top-5 left-5 rounded-full bg-ink px-3 py-1.5 text-xs font-semibold text-bone">
                    Проезд {t.width}
                  </span>
                </div>
                <div className="animate-in fade-in-0 slide-in-from-bottom-3 duration-700">
                  <h3 className="text-2xl font-medium md:text-3xl">{t.name} откатные ворота</h3>
                  <p className="mt-4 leading-relaxed text-muted-foreground">{t.lead}</p>
                  <ul className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
                    {t.points.map((p) => (
                      <li key={p} className="flex gap-4 py-4 text-[0.95rem] leading-snug">
                        <Check className="mt-0.5 size-4 shrink-0 text-teal-deep" aria-hidden="true" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Tabs.Panel>
          ))}
        </Tabs.Root>

        <Reveal className="mt-16 grid gap-8 rounded-3xl bg-ink p-7 text-bone md:mt-24 md:grid-cols-[1fr_1.6fr] md:p-12">
          <div className="relative overflow-clip rounded-2xl">
            <img
              src={publicAsset('media/drive.webp')}
              alt="Откатные ворота с электроприводом на объекте"
              loading="lazy"
              className="size-full min-h-56 object-cover"
            />
          </div>
          <div>
            <p className="eyebrow mb-4">Автоматика</p>
            <h3 className="text-xl leading-snug font-medium md:text-2xl">
              Особенности электромеханического привода, которым оснащаются наши конструкции
            </h3>
            <ul className="mt-8 grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {DRIVE_FEATURES.map((f) => (
                <li key={f} className="flex gap-3 text-sm leading-snug text-bone/80">
                  <span className="mt-1.5 size-1.5 shrink-0 rotate-45 bg-teal-glow" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
