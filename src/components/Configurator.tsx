import { publicAsset } from '@/lib/assets'
import { motion, useReducedMotion } from 'motion/react'
import type { CSSProperties } from 'react'
import { PROFILES, RAL } from '@/data'
import { useUI } from '@/lib/ui-store'
import { cn } from '@/lib/utils'
import { ArrowRight, Reveal, SectionHead } from './primitives'

const light = (p: number) => `color-mix(in oklab, var(--c) 100%, white ${p}%)`
const dark = (p: number) => `color-mix(in oklab, var(--c) 100%, black ${p}%)`

/** Узор полотна по типу профиля */
function pattern(id: string): CSSProperties {
  switch (id) {
    case 'alu-v':
      return { background: `repeating-linear-gradient(90deg, ${light(8)} 0 3px, var(--c) 3px 24px, ${dark(45)} 24px 26px, rgb(0 0 0 / .55) 26px 32px)` }
    case 'alu-h':
      return { background: `repeating-linear-gradient(180deg, ${light(8)} 0 2px, var(--c) 2px 18px, ${dark(45)} 18px 20px, rgb(0 0 0 / .55) 20px 28px)` }
    case 'sandwich-v':
      return { background: `repeating-linear-gradient(90deg, var(--c) 0 38px, ${dark(30)} 38px 40px, ${light(10)} 40px 41px)` }
    case 'sandwich-h':
      return { background: `repeating-linear-gradient(180deg, var(--c) 0 46px, ${dark(32)} 46px 48px, ${light(10)} 48px 49px)` }
    case 'roll-v':
      return { background: `repeating-linear-gradient(90deg, ${light(6)} 0 2px, var(--c) 2px 12px, ${dark(35)} 12px 14px)` }
    case 'roll-h':
      return { background: `repeating-linear-gradient(180deg, ${light(6)} 0 2px, var(--c) 2px 12px, ${dark(35)} 12px 14px)` }
    default:
      return {
        background: `linear-gradient(180deg, transparent 0 24%, ${dark(30)} 24% 26%, transparent 26%), repeating-linear-gradient(90deg, var(--c) 0 10px, rgb(0 0 0 / .6) 10px 22px)`,
        backgroundSize: '100% 100%, 100% 25%',
        backgroundRepeat: 'no-repeat',
        backgroundColor: 'var(--c)',
      }
  }
}

export function Configurator() {
  const { profileId, setProfileId, ralCode, setRalCode, setQuizOpen } = useUI()
  const reduce = useReducedMotion()
  const ral = RAL.find((r) => r.code === ralCode)!
  const profile = PROFILES.find((p) => p.id === profileId)!

  return (
    <section id="tsvet-profil" aria-labelledby="config-title" className="relative overflow-clip border-t border-white/8 py-20 md:py-32">
      <div className="container-x">
        <SectionHead
          align="split"
          eyebrow="Цвет и профиль"
          title={<span id="config-title">Соберите свои ворота</span>}
          lead="Семь типов профиля и семь цветов RAL с долговечной порошковой покраской. Выберите сочетание — мы рассчитаем стоимость именно для него."
        />

        <div className="grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-12">
          {/* Превью */}
          <Reveal className="relative">
            <div className="relative overflow-clip rounded-3xl border border-white/8 bg-gradient-to-b from-ink-3 to-ink-2 p-6 sm:p-10">
              <div className="slats pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
              <div className="relative mx-auto flex aspect-[16/10] max-w-2xl items-end">
                <div className="h-[92%] w-[4%] rounded-t-sm bg-gradient-to-b from-[#c9bfae] to-[#9f9584]" aria-hidden="true" />
                <motion.div
                  key={profileId}
                  initial={reduce ? false : { opacity: 0.4, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
                  className="relative mb-[3%] h-[82%] flex-1 rounded-[3px] p-[1.4%] shadow-[0_30px_60px_-20px_rgba(0,0,0,.9)]"
                  style={
                    {
                      '--c': ral.hex,
                      background: `linear-gradient(180deg, ${light(10)}, ${dark(25)})`,
                      transition: 'background .6s',
                    } as CSSProperties
                  }
                  role="img"
                  aria-label={`Превью: ${profile.name} профиль, ${profile.dir}, цвет ${ral.code}`}
                >
                  <div className="size-full rounded-[2px] transition-[background] duration-500" style={pattern(profileId)} />
                  <div className="pointer-events-none absolute inset-0 rounded-[3px] bg-gradient-to-br from-white/10 via-transparent to-black/30" />
                </motion.div>
                <div className="h-[92%] w-[4%] rounded-t-sm bg-gradient-to-b from-[#c9bfae] to-[#9f9584]" aria-hidden="true" />
              </div>
              <div className="relative mt-6 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-xs tracking-[0.18em] text-steel uppercase">Ваш выбор</p>
                  <p className="mt-1.5 font-display text-lg md:text-xl">
                    {profile.name} <span className="text-steel">· {profile.dir}</span>
                  </p>
                  <p className="mt-1 text-sm text-foreground/70">
                    {ral.code} — {ral.name}
                  </p>
                </div>
                <button type="button" className="btn btn-primary" onClick={() => setQuizOpen(true)}>
                  Рассчитать такие ворота
                  <ArrowRight />
                </button>
              </div>
            </div>
          </Reveal>

          {/* Выбор */}
          <Reveal delay={0.1} className="flex flex-col gap-10">
            <fieldset>
              <legend className="mb-4 text-sm font-semibold">Профиль</legend>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
                {PROFILES.map((p) => {
                  const active = p.id === profileId
                  return (
                    <label
                      key={p.id}
                      className={cn(
                        'group relative cursor-pointer overflow-clip rounded-2xl border p-2 transition-all duration-300 has-focus-visible:ring-2 has-focus-visible:ring-teal-glow',
                        active ? 'border-teal-glow bg-teal/10' : 'border-white/10 hover:border-white/30',
                      )}
                    >
                      <input
                        type="radio"
                        name="profile"
                        value={p.id}
                        checked={active}
                        onChange={() => setProfileId(p.id)}
                        className="sr-only"
                      />
                      <span className="block aspect-[7/4] overflow-clip rounded-xl bg-[#d9d6d0]">
                        <img src={p.src} alt="" loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
                      </span>
                      <span className="block px-1 pt-2 pb-0.5 text-[0.8rem] leading-tight">
                        {p.name}
                        <span className="block text-steel">{p.dir}</span>
                      </span>
                    </label>
                  )
                })}
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-4 text-sm font-semibold">
                Цвет <span className="font-normal text-steel">· {ral.code}</span>
              </legend>
              <div className="flex flex-wrap gap-3">
                {RAL.map((r) => {
                  const active = r.code === ralCode
                  return (
                    <label key={r.code} className="relative cursor-pointer" title={`${r.code} — ${r.name}`}>
                      <input
                        type="radio"
                        name="ral"
                        value={r.code}
                        checked={active}
                        onChange={() => setRalCode(r.code)}
                        className="peer sr-only"
                      />
                      <span className="sr-only">
                        {r.code} — {r.name}
                      </span>
                      <span
                        className={cn(
                          'block size-12 rounded-full ring-1 ring-white/20 transition-all duration-300 peer-focus-visible:ring-2 peer-focus-visible:ring-teal-glow peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-ink hover:scale-110',
                          active && 'ring-2 ring-teal-glow ring-offset-4 ring-offset-ink',
                        )}
                        style={{ background: `radial-gradient(circle at 30% 30%, color-mix(in oklab, ${r.hex} 100%, white 25%), ${r.hex} 60%)` }}
                        aria-hidden="true"
                      />
                    </label>
                  )
                })}
              </div>
              <p className="mt-4 text-xs leading-relaxed text-steel">
                Цвета на экране приблизительны — образцы покажем при замере.
              </p>
            </fieldset>
          </Reveal>
        </div>

        <Reveal className="mt-16 grid items-center gap-10 rounded-3xl border border-white/8 bg-ink-2 p-6 md:mt-24 md:grid-cols-[1.3fr_1fr] md:p-10">
          <div className="overflow-clip rounded-2xl bg-[#cfcfcf]">
            <img src={publicAsset('media/construction.webp')} alt="Схема конструкции откатных ворот на консольной балке" loading="lazy" className="w-full" />
          </div>
          <div>
            <p className="eyebrow mb-4">Конструкция</p>
            <h3 className="text-xl leading-snug font-medium md:text-2xl">Полотно на консольной балке, которое сдвигается вдоль оси забора</h3>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
              Ворота из цельнометаллического профиля считаются самыми прочными. Облегчённая алюминиевая рама без сварных
              швов и опорные ролики дают плавный и бесшумный ход.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

