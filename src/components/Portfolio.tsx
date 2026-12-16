import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { Dialog as DialogPrimitive } from '@base-ui/react/dialog'
import { WORKS } from '@/data'
import { Reveal, SectionHead } from './primitives'

const INITIAL = 8

export function Portfolio() {
  const [all, setAll] = useState(false)
  const [index, setIndex] = useState<number | null>(null)
  const reduce = useReducedMotion()
  const items = all ? WORKS : WORKS.slice(0, INITIAL)

  const go = useCallback(
    (d: number) => setIndex((i) => (i === null ? i : (i + d + WORKS.length) % WORKS.length)),
    [],
  )

  useEffect(() => {
    if (index === null) return
    const on = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', on)
    return () => window.removeEventListener('keydown', on)
  }, [index, go])

  return (
    <section id="portfolio" aria-labelledby="portfolio-title" className="relative border-t border-white/8 py-20 md:py-32">
      <div className="container-x">
        <SectionHead
          align="split"
          eyebrow="Портфолио"
          title={<span id="portfolio-title">Откатные ворота под ключ — наши объекты</span>}
          lead="Частные дома, коммерческие въезды и комплексные решения с калиткой и забором в Москве и Московской области."
        />

        <ul className="grid grid-cols-2 gap-2.5 sm:gap-3 md:grid-cols-3 lg:grid-cols-4">
          <AnimatePresence initial={false}>
            {items.map((w, i) => (
              <motion.li
                key={w.src}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i >= INITIAL ? (i - INITIAL) * 0.04 : 0 }}
              >
                <Reveal delay={i < INITIAL ? (i % 4) * 0.06 : 0} y={16}>
                  <button
                    type="button"
                    onClick={() => setIndex(i)}
                    className="group relative block aspect-[4/3] w-full overflow-clip rounded-xl bg-ink-3 sm:rounded-2xl"
                    aria-label={`Открыть фото: ${w.alt}`}
                  >
                    <img
                      src={w.src}
                      alt={w.alt}
                      loading="lazy"
                      decoding="async"
                      width={400}
                      height={300}
                      className="size-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.06]"
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" />
                    <span className="absolute right-3 bottom-3 grid size-9 translate-y-2 place-items-center rounded-full bg-white/90 text-ink opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                      <Expand className="size-4" />
                    </span>
                  </button>
                </Reveal>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>

        {!all && (
          <div className="mt-10 flex justify-center">
            <button type="button" className="btn btn-ghost" onClick={() => setAll(true)}>
              Посмотреть ещё фото
              <span className="text-steel">+{WORKS.length - INITIAL}</span>
            </button>
          </div>
        )}
      </div>

      <DialogPrimitive.Root open={index !== null} onOpenChange={(o) => !o && setIndex(null)}>
        <DialogPrimitive.Portal>
          <DialogPrimitive.Backdrop className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md transition-opacity duration-300 data-ending-style:opacity-0 data-starting-style:opacity-0" />
          <DialogPrimitive.Popup className="fixed inset-0 z-50 flex flex-col items-center justify-center p-4 outline-none transition-opacity duration-300 data-ending-style:opacity-0 data-starting-style:opacity-0 md:p-12">
            <DialogPrimitive.Title className="sr-only">Портфолио работ</DialogPrimitive.Title>
            {index !== null && (
              <>
                <figure className="relative w-full max-w-4xl">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={index}
                      src={WORKS[index].src}
                      alt={WORKS[index].alt}
                      initial={reduce ? false : { opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.35 }}
                      className="mx-auto max-h-[72svh] w-full rounded-2xl object-contain"
                    />
                  </AnimatePresence>
                  <figcaption className="mt-4 flex items-center justify-between text-sm text-white/70">
                    <span>{WORKS[index].alt}</span>
                    <span className="tabular-nums">
                      {index + 1} / {WORKS.length}
                    </span>
                  </figcaption>
                </figure>
                <div className="mt-6 flex gap-3">
                  <button type="button" onClick={() => go(-1)} aria-label="Предыдущее фото" className="grid size-12 place-items-center rounded-full border border-white/20 transition-colors hover:bg-white/10">
                    <ChevronLeft className="size-5" />
                  </button>
                  <button type="button" onClick={() => go(1)} aria-label="Следующее фото" className="grid size-12 place-items-center rounded-full border border-white/20 transition-colors hover:bg-white/10">
                    <ChevronRight className="size-5" />
                  </button>
                </div>
                <DialogPrimitive.Close
                  aria-label="Закрыть"
                  className="absolute top-4 right-4 grid size-12 place-items-center rounded-full border border-white/20 transition-colors hover:bg-white/10"
                >
                  <X className="size-5" />
                </DialogPrimitive.Close>
              </>
            )}
          </DialogPrimitive.Popup>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>
    </section>
  )
}
