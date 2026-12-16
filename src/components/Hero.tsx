import { publicAsset } from '@/lib/assets'
import { animate, motion, useInView, useMotionValue, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { Marquee } from '@/components/ui/marquee'
import { HERO_FACTS, PROFILES } from '@/data'
import { ralHex, useUI } from '@/lib/ui-store'
import { ArrowRight } from './primitives'

const EASE = [0.2, 0.7, 0.2, 1] as const

/** Интерактивная створка: откатывается вдоль рельса, её можно потянуть мышью, пальцем или стрелками */
function SlidingGate() {
  const { ralCode, profileId } = useUI()
  const reduce = useReducedMotion()
  const opening = useRef<HTMLDivElement>(null)
  const [w, setW] = useState(0)
  const x = useMotionValue(0)
  const inView = useInView(opening, { once: true, amount: 0.6 })
  const [pct, setPct] = useState(0)
  useEffect(() => x.on('change', (v) => setPct(w ? Math.min(100, Math.round((v / (w * 0.94)) * 100)) : 0)), [x, w])
  const [dragged, setDragged] = useState(false)

  useEffect(() => {
    const el = opening.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // Автооткрытие после загрузки
  useEffect(() => {
    if (!w || !inView || dragged) return
    const target = w * 0.66
    if (reduce) {
      x.set(target)
      return
    }
    const c = animate(x, target, { duration: 2.4, delay: 0.5, ease: [0.45, 0, 0.15, 1] })
    return () => c.stop()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [w, inView, reduce])

  const max = w * 0.94
  const onKey = (e: KeyboardEvent) => {
    const step = w * 0.08
    let next: number | null = null
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') next = Math.min(max, x.get() + step)
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') next = Math.max(0, x.get() - step)
    if (e.key === 'Home') next = 0
    if (e.key === 'End') next = max
    if (next !== null) {
      e.preventDefault()
      setDragged(true)
      animate(x, next, { duration: reduce ? 0 : 0.35, ease: EASE })
    }
  }

  const color = ralHex(ralCode)
  const profile = PROFILES.find((p) => p.id === profileId)

  return (
    <div className="relative">
      {/* Столбы и проём */}
      <div className="relative flex items-stretch">
        <div className="relative z-20 w-3 shrink-0 rounded-t-sm bg-gradient-to-b from-[#3a3f3e] to-[#1a1e1d] shadow-[4px_0_20px_rgba(0,0,0,.5)] sm:w-4" aria-hidden="true" />
        <div
          ref={opening}
          className="relative aspect-[4/3] flex-1 overflow-clip bg-ink-3 sm:aspect-[16/11] lg:aspect-[5/4] xl:aspect-[16/12]"
        >
          <img
            src={publicAsset('media/kit-garage.webp')}
            alt="Участок с домом и гаражными воротами в едином стиле — объект ВоротаТМ"
            className="absolute inset-0 size-full object-cover"
            fetchPriority="high"
            width={1268}
            height={550}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-ink/10" aria-hidden="true" />

          {/* Створка */}
          <motion.div
            className="absolute inset-y-[4%] left-0 z-10 w-full cursor-grab touch-pan-y active:cursor-grabbing"
            style={{ x, ['--gate-color' as string]: color }}
            drag="x"
            dragConstraints={{ left: 0, right: max }}
            dragElastic={0.04}
            dragMomentum={false}
            onDragStart={() => setDragged(true)}
          >
            <div className="gate-frame absolute inset-0 rounded-[3px] p-[2.2%]">
              <div className="gate-leaf size-full rounded-[2px]" />
            </div>
            {/* Ручка */}
            <div
              role="slider"
              tabIndex={0}
              aria-label="Створка ворот: откройте или закройте"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={pct}
              aria-valuetext={`Открыто на ${pct}%`}
              onKeyDown={onKey}
              className="absolute top-1/2 left-3 grid h-24 w-6 -translate-y-1/2 place-items-center rounded-full bg-black/35 ring-1 ring-white/20 backdrop-blur-sm sm:left-4"
            >
              <span className="flex flex-col gap-1" aria-hidden="true">
                <i className="block h-0.5 w-2.5 rounded bg-white/70" />
                <i className="block h-0.5 w-2.5 rounded bg-white/70" />
                <i className="block h-0.5 w-2.5 rounded bg-white/70" />
              </span>
            </div>
          </motion.div>

          {/* Рельс */}
          <div className="absolute inset-x-0 bottom-[2%] z-0 h-[3px] bg-gradient-to-r from-white/10 via-white/40 to-white/10" aria-hidden="true" />
        </div>
        <div className="relative z-20 w-3 shrink-0 rounded-t-sm bg-gradient-to-b from-[#3a3f3e] to-[#1a1e1d] shadow-[-4px_0_20px_rgba(0,0,0,.5)] sm:w-4" aria-hidden="true" />
      </div>

      {/* Подпись */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-xs text-steel">
        <span className="inline-flex items-center gap-2">
          <span className="hint-nudge inline-block" aria-hidden="true">⟷</span>
          Потяните створку — так ворота работают на объекте
        </span>
        <a href="#tsvet-profil" className="link-u inline-flex items-center gap-2 text-foreground/80">
          <span className="size-3 rounded-full ring-1 ring-white/30" style={{ background: color }} aria-hidden="true" />
          {profile?.name} · {ralCode}
        </a>
      </div>
    </div>
  )
}

export function Hero() {
  const { setQuizOpen, openLead } = useUI()
  const reduce = useReducedMotion()
  const fade = (d: number) =>
    reduce
      ? {}
      : { initial: { opacity: 0, y: 28 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay: d, ease: EASE } }

  return (
    <section id="top" aria-labelledby="hero-title" className="grain relative overflow-clip pt-24 md:pt-32">
      <div className="slats pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-40 -left-40 size-[38rem] rounded-full bg-teal/25 blur-[140px]"
        aria-hidden="true"
      />

      <div className="container-x relative grid items-center gap-12 pb-14 lg:grid-cols-[1fr_1.08fr] lg:gap-14 lg:pb-20">
        <div className="@container min-w-0">
          <motion.p {...fade(0.05)} className="eyebrow mb-6">
            Собственное производство · Москва и область
          </motion.p>
          <motion.h1
            {...fade(0.15)}
            id="hero-title"
            className="text-[min(4.4rem,9.3cqi)] leading-[1.04] font-medium"
          >
            Автоматические откатные ворота <span className="text-teal-glow">под&nbsp;ключ</span>
          </motion.h1>
          <motion.p {...fade(0.28)} className="mt-6 max-w-xl text-base leading-relaxed text-foreground/75 md:text-lg">
            Одни из самых доступных цен в Московской области: за счёт собственного производства установка
            на&nbsp;10–15% дешевле, чем в других компаниях. И главное — без потери в качестве.
          </motion.p>
          <motion.div {...fade(0.4)} className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <button type="button" className="btn btn-primary" onClick={() => setQuizOpen(true)}>
              Рассчитать стоимость −10%
              <ArrowRight />
            </button>
            <button type="button" className="btn btn-ghost" onClick={() => openLead('price')}>
              Получить прайс
            </button>
          </motion.div>
          <motion.p {...fade(0.5)} className="mt-4 text-xs text-steel">
            Расчёт стоимости ни к чему вас не обязывает
          </motion.p>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.2, ease: EASE }}
          className="min-w-0"
        >
          <SlidingGate />
        </motion.div>
      </div>

      <ul className="sr-only">
        {HERO_FACTS.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
      <div className="relative border-y border-white/8 bg-ink-2/60" aria-hidden="true">
        <Marquee pauseOnHover className="py-4 [--duration:46s] [--gap:3rem]" repeat={3}>
          {HERO_FACTS.map((f) => (
            <span key={f} className="flex items-center gap-12 text-sm whitespace-nowrap text-foreground/70">
              {f}
              <span className="size-1.5 rotate-45 bg-teal-glow" aria-hidden="true" />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  )
}
