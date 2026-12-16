import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { INSTALL_SEQUENCE, STEPS } from '@/data'
import { cn } from '@/lib/utils'
import { Reveal, SectionHead } from './primitives'

function Step({ i, active, onActive }: { i: number; active: boolean; onActive: (i: number) => void }) {
  const ref = useRef<HTMLLIElement>(null)
  const inView = useInView(ref, { margin: '-45% 0px -45% 0px' })
  useEffect(() => {
    if (inView) onActive(i)
  }, [inView, i, onActive])
  const s = STEPS[i]
  return (
    <li ref={ref} className="relative pb-14 pl-12 last:pb-0 md:pl-16 lg:min-h-[52vh] lg:pb-0">
      <span
        className={cn(
          'absolute top-0 left-0 grid size-8 place-items-center rounded-full border font-display text-xs transition-all duration-500 md:size-10',
          active ? 'border-teal-glow bg-teal-deep text-white' : 'border-white/15 text-steel',
        )}
      >
        {i + 1}
      </span>
      <div className={cn('transition-opacity duration-500', active ? 'opacity-100' : 'lg:opacity-45')}>
        <h3 className="text-xl font-medium md:text-2xl">{s.title}</h3>
        <p className="mt-3 max-w-lg leading-relaxed text-muted-foreground">{s.text}</p>
        <div className="mt-6 overflow-clip rounded-2xl bg-[#d8d5cf] lg:hidden">
          <img src={s.src} alt="" loading="lazy" className="aspect-[4/3] w-full object-contain" />
        </div>
      </div>
    </li>
  )
}

export function Process() {
  const [active, setActive] = useState(0)
  const reduce = useReducedMotion()

  return (
    <section id="montazh" aria-labelledby="process-title" className="relative border-t border-white/8 py-20 md:py-32">
      <div className="container-x">
        <SectionHead
          align="split"
          eyebrow="Как мы работаем"
          title={<span id="process-title">Изготовление и монтаж — по регламенту</span>}
          lead="Каждый этап закреплён в договоре. После подписания акта приёмки ворота автоматически попадают на гарантийное обслуживание."
        />

        <div className="grid gap-16 lg:grid-cols-2">
          <div className="relative hidden lg:block">
            <div className="sticky top-28 aspect-square overflow-clip rounded-3xl bg-[#d8d5cf]">
              <AnimatePresence mode="popLayout">
                <motion.img
                  key={active}
                  src={STEPS[active].src}
                  alt={STEPS[active].title}
                  initial={reduce ? false : { opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
                  className="absolute inset-0 size-full object-contain p-6"
                />
              </AnimatePresence>
              <div className="absolute inset-x-6 bottom-6 flex gap-1.5" aria-hidden="true">
                {STEPS.map((_, i) => (
                  <span key={i} className="h-1 flex-1 overflow-clip rounded-full bg-ink/15">
                    <span
                      className="block h-full origin-left rounded-full bg-teal-deep transition-transform duration-700"
                      style={{ transform: `scaleX(${i <= active ? 1 : 0})` }}
                    />
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute top-2 bottom-2 left-4 w-px bg-white/10 md:left-5" aria-hidden="true" />
            <ol className="relative lg:pt-[8vh]">
              {STEPS.map((_, i) => (
                <Step key={i} i={i} active={active === i} onActive={setActive} />
              ))}
            </ol>
          </div>
        </div>

        <Reveal className="mt-20 rounded-3xl border border-white/8 bg-ink-2 p-6 md:mt-28 md:p-10">
          <div className="grid gap-8 md:grid-cols-[1fr_2fr] md:gap-12">
            <div>
              <p className="eyebrow mb-4">Технология</p>
              <h3 className="text-xl leading-snug font-medium md:text-2xl">Как устанавливаются автоматические откатные ворота</h3>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Трудоёмкий процесс, в котором важно, чтобы конструкция стояла по уровню, а швеллер был на одном уровне
                с линией заборной системы.
              </p>
            </div>
            <ol className="grid gap-px overflow-clip rounded-2xl bg-white/8 sm:grid-cols-2">
              {INSTALL_SEQUENCE.map((t, i) => (
                <li key={t} className={cn('flex gap-4 bg-ink-2 p-5', i === INSTALL_SEQUENCE.length - 1 && 'sm:col-span-2')}>
                  <span className="font-display text-sm text-teal-glow tabular-nums">0{i + 1}</span>
                  <span className="text-sm leading-relaxed text-foreground/80">{t}</span>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
