import { Mail, MapPin, Phone } from 'lucide-react'
import { BorderBeam } from '@/components/ui/border-beam'
import { CONTACTS, NAV } from '@/data'
import { useUI } from '@/lib/ui-store'
import { ArrowRight, Logo, Reveal, WhatsAppIcon } from './primitives'
import { QuickCalc, WhatsAppButton } from './Forms'

const YEAR = new Date().getFullYear()

export function Promo() {
  const { setQuizOpen } = useUI()
  return (
    <section aria-labelledby="promo-title" className="relative py-20 md:py-28">
      <div className="container-x">
        <Reveal className="grain relative overflow-clip rounded-[2rem] border border-white/10 bg-gradient-to-br from-teal-deep/50 via-ink-2 to-ink-2 p-7 md:p-14">
          <BorderBeam size={220} duration={9} colorFrom="#2fd3b4" colorTo="#088a74" borderWidth={1.5} />
          <div className="pointer-events-none absolute -right-24 -bottom-32 size-[30rem] rounded-full bg-teal/30 blur-[120px]" aria-hidden="true" />
          <div className="relative grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-end">
            <div className="min-w-0">
              <p className="eyebrow mb-5">Акция</p>
              <h2 id="promo-title" className="h-section">
                Ответьте на 6 вопросов — и получите скидку до 10%
              </h2>
              <p className="mt-5 max-w-xl leading-relaxed text-foreground/75">
                Подберём ворота, которые лучше всего подойдут для вашего участка, с учётом пожеланий, бюджета и
                особенностей территории.
              </p>
              <button type="button" className="btn btn-primary mt-8" onClick={() => setQuizOpen(true)}>
                Рассчитать стоимость и получить скидку
                <ArrowRight />
              </button>
            </div>
            <div>
              <p className="mb-4 text-sm text-foreground/70">А также вы получите:</p>
              <ul className="grid gap-3">
                {['Расширенная гарантия 2 года', 'Дополнительная скидка на монтаж'].map((b) => (
                  <li key={b} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-ink/40 p-4 backdrop-blur-sm">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-teal-deep font-display text-sm text-white">+</span>
                    <span className="font-medium">{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        <Reveal className="mt-6 rounded-[2rem] border border-white/8 bg-ink-2 p-6 md:p-10">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <h3 className="text-lg font-medium md:text-xl">Рассчитать стоимость ворот для вашего участка</h3>
            <p className="text-xs text-steel">Перезвоним с расчётом</p>
          </div>
          <QuickCalc />
        </Reveal>
      </div>
    </section>
  )
}

export function Contacts() {
  const { openLead } = useUI()
  return (
    <footer id="kontakty" aria-labelledby="contacts-title" className="relative overflow-clip border-t border-white/8 pt-20 md:pt-32">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow mb-5">Контакты</p>
            <h2 id="contacts-title" className="h-section">
              Проконсультируем и быстро рассчитаем стоимость работ
            </h2>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <button type="button" className="btn btn-primary" onClick={() => openLead('order')}>
                Заказать откатные ворота
                <ArrowRight />
              </button>
              <WhatsAppButton />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <address className="grid gap-px overflow-clip rounded-3xl border border-white/8 bg-white/8 not-italic">
              <a href={CONTACTS.phoneHref} className="group flex gap-4 bg-ink-2 p-6 transition-colors hover:bg-ink-3">
                <Phone className="mt-1 size-5 text-teal-glow" aria-hidden="true" />
                <span>
                  <span className="block text-xs text-steel">Телефон</span>
                  <span className="mt-1 block font-display text-lg md:text-xl">{CONTACTS.phone}</span>
                  <span className="mt-1 block text-xs text-steel">{CONTACTS.hours}</span>
                </span>
              </a>
              <a href={CONTACTS.phone2Href} className="flex gap-4 bg-ink-2 p-6 transition-colors hover:bg-ink-3">
                <Phone className="mt-1 size-5 text-teal-glow" aria-hidden="true" />
                <span>
                  <span className="block text-xs text-steel">Дополнительный номер</span>
                  <span className="mt-1 block font-display text-base">{CONTACTS.phone2}</span>
                </span>
              </a>
              <a href={`mailto:${CONTACTS.email}`} className="flex gap-4 bg-ink-2 p-6 transition-colors hover:bg-ink-3">
                <Mail className="mt-1 size-5 text-teal-glow" aria-hidden="true" />
                <span>
                  <span className="block text-xs text-steel">Эл. почта</span>
                  <span className="mt-1 block">{CONTACTS.email}</span>
                </span>
              </a>
              <a href={CONTACTS.mapHref} target="_blank" rel="noopener" className="flex gap-4 bg-ink-2 p-6 transition-colors hover:bg-ink-3">
                <MapPin className="mt-1 size-5 text-teal-glow" aria-hidden="true" />
                <span>
                  <span className="block text-xs text-steel">Адрес · открыть на карте</span>
                  <span className="mt-1 block">{CONTACTS.address}</span>
                </span>
              </a>
            </address>
          </Reveal>
        </div>

        <div className="mt-20 flex flex-col gap-8 border-t border-white/8 py-10 md:mt-28 lg:flex-row lg:items-center lg:justify-between">
          <Logo />
          <nav aria-label="Навигация в подвале">
            <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-foreground/60">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="link-u transition-colors hover:text-foreground">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="flex flex-col gap-2 pb-28 text-xs text-steel sm:flex-row sm:justify-between md:pb-10">
          <p>© ВоротаТМ, {YEAR}. Откатные ворота под ключ в Москве и Московской области.</p>
          <p>Использование материалов сайта возможно только с разрешения правообладателя.</p>
        </div>
      </div>

      <p
        className="pointer-events-none -mb-[0.18em] text-center font-display text-[19vw] leading-none font-semibold tracking-tighter text-white/[0.035] select-none"
        aria-hidden="true"
      >
        ВоротаТМ
      </p>
    </footer>
  )
}

/** Плавающая панель действий на мобильных */
export function MobileBar() {
  const { setQuizOpen } = useUI()
  return (
    <div className="fixed inset-x-3 bottom-3 z-30 flex gap-2 rounded-full border border-white/10 bg-ink/85 p-1.5 shadow-2xl backdrop-blur-xl md:hidden">
      <a href={CONTACTS.whatsapp} target="_blank" rel="noopener" aria-label="Написать в WhatsApp" className="grid size-12 shrink-0 place-items-center rounded-full bg-white/8">
        <WhatsAppIcon className="size-5" />
      </a>
      <button type="button" className="btn btn-primary min-h-12 flex-1 px-4 text-sm" onClick={() => setQuizOpen(true)}>
        Рассчитать −10%
        <ArrowRight />
      </button>
    </div>
  )
}
