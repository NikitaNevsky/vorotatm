import { useEffect, useState } from 'react'
import { Menu, Phone } from 'lucide-react'
import { Sheet, SheetContent, SheetTitle, SheetDescription } from '@/components/ui/sheet'
import { CONTACTS, NAV } from '@/data'
import { useUI } from '@/lib/ui-store'
import { cn } from '@/lib/utils'
import { ArrowRight, Logo, WhatsAppIcon } from './primitives'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { setQuizOpen } = useUI()

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-500',
        scrolled
          ? 'border-b border-white/8 bg-ink/75 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-teal-deep focus:px-4 focus:py-2"
      >
        К содержанию
      </a>
      <div className="container-x flex h-16 items-center gap-6 md:h-20">
        <a href="#top" aria-label="ВоротаТМ — на главную" className="shrink-0 text-foreground">
          <Logo />
        </a>

        <nav aria-label="Основная навигация" className="hidden flex-1 justify-center xl:flex">
          <ul className="flex items-center gap-1">
            {NAV.filter((n) => n.href !== '#preimushchestva' && n.href !== '#fundament').map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  className="rounded-full px-3 py-2 text-sm whitespace-nowrap text-foreground/70 transition-colors hover:bg-white/5 hover:text-foreground"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2 md:gap-3 xl:ml-0">
          <a
            href={CONTACTS.phoneHref}
            className="hidden items-center gap-2.5 text-sm font-semibold tracking-wide whitespace-nowrap md:flex xl:hidden 2xl:flex"
          >
            <span className="pulse-dot size-2 rounded-full bg-teal-glow" aria-hidden="true" />
            {CONTACTS.phone}
          </a>
          <a
            href={CONTACTS.phoneHref}
            aria-label={`Позвонить ${CONTACTS.phone}`}
            className="grid size-11 place-items-center rounded-full border border-white/15 md:hidden"
          >
            <Phone className="size-4" />
          </a>
          <button type="button" onClick={() => setQuizOpen(true)} className="btn btn-primary hidden min-h-11 px-5 text-sm sm:inline-flex">
            Рассчитать стоимость
            <ArrowRight />
          </button>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Открыть меню"
            aria-expanded={open}
            className="grid size-11 place-items-center rounded-full border border-white/15 transition-colors hover:bg-white/5 xl:hidden"
          >
            <Menu className="size-5" />
          </button>
        </div>
      </div>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="right" className="w-full max-w-full border-white/10 bg-ink-2 p-0 sm:max-w-md">
          <div className="flex h-full flex-col overflow-y-auto px-6 pt-6 pb-8">
            <SheetTitle className="mb-1">
              <Logo />
            </SheetTitle>
            <SheetDescription className="sr-only">Разделы сайта и контакты</SheetDescription>
            <nav aria-label="Мобильная навигация" className="mt-8">
              <ul className="divide-y divide-white/8 border-y border-white/8">
                {NAV.map((n, i) => (
                  <li key={n.href}>
                    <a
                      href={n.href}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline gap-4 py-3.5 font-display text-lg transition-colors hover:text-teal-glow"
                    >
                      <span className="w-6 text-xs text-steel tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                      {n.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="mt-auto space-y-3 pt-8">
              <button
                type="button"
                className="btn btn-primary w-full"
                onClick={() => {
                  setOpen(false)
                  setQuizOpen(true)
                }}
              >
                Рассчитать стоимость −10%
                <ArrowRight />
              </button>
              <a href={CONTACTS.whatsapp} target="_blank" rel="noopener" className="btn btn-ghost w-full">
                <WhatsAppIcon /> Написать в WhatsApp
              </a>
              <a href={CONTACTS.phoneHref} className="block pt-2 text-center font-display text-xl">
                {CONTACTS.phone}
              </a>
              <p className="text-center text-xs text-muted-foreground">{CONTACTS.hours}</p>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  )
}
