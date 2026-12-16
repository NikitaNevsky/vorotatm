import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Check, ChevronLeft, Loader2 } from 'lucide-react'
import { useId, useState, type FormEvent, type ReactNode } from 'react'
import { toast } from 'sonner'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { CONTACTS, PROFILES, RAL } from '@/data'
import { isPhoneValid, sendLead, type Lead } from '@/lib/lead'
import { useUI, type LeadKind } from '@/lib/ui-store'
import { cn } from '@/lib/utils'
import { ArrowRight, PhoneField, WhatsAppIcon } from './primitives'

type Status = 'idle' | 'sending' | 'endpoint' | 'whatsapp'

function useSubmit() {
  const [status, setStatus] = useState<Status>('idle')
  const submit = async (lead: Lead) => {
    setStatus('sending')
    try {
      const r = await sendLead(lead)
      setStatus(r)
      toast.success(r === 'endpoint' ? 'Заявка отправлена' : 'Сообщение подготовлено в WhatsApp')
    } catch {
      setStatus('idle')
      toast.error(`Не удалось отправить. Позвоните нам: ${CONTACTS.phone}`)
    }
  }
  return { status, submit }
}

function Success({ via, onClose }: { via: Status; onClose: () => void }) {
  return (
    <div className="py-6 text-center">
      <span className="mx-auto grid size-14 place-items-center rounded-full bg-teal-deep text-white">
        <Check className="size-6" />
      </span>
      <p className="mt-6 font-display text-xl">Спасибо!</p>
      <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
        {via === 'whatsapp'
          ? 'Мы открыли WhatsApp с готовым сообщением — отправьте его, и менеджер ответит в ближайшее время.'
          : 'Заявка принята. Мы перезвоним в ближайшее время.'}
      </p>
      <button type="button" onClick={onClose} className="btn btn-ghost mt-8">
        Закрыть
      </button>
    </div>
  )
}

function Consent() {
  return (
    <p className="text-xs leading-relaxed text-steel">
      Отправляя заявку, вы соглашаетесь на обработку персональных данных для связи с вами.
    </p>
  )
}

const shell =
  'max-h-[92svh] overflow-y-auto border border-white/10 bg-ink-2 p-6 text-foreground sm:max-w-lg sm:p-8 [&>[data-slot=dialog-close]]:top-4 [&>[data-slot=dialog-close]]:right-4 [&>[data-slot=dialog-close]]:size-10 [&>[data-slot=dialog-close]]:rounded-full'

/* ———————————— Заявки ———————————— */

const LEAD_COPY: Record<LeadKind, { title: string; text: string; cta: string; source: string }> = {
  order: {
    title: 'Заказать откатные ворота',
    text: 'Укажите номер телефона и отправьте заявку. Мы перезвоним в ближайшее время.',
    cta: 'Отправить заявку',
    source: 'Заказать ворота',
  },
  price: {
    title: 'Актуальный прайс',
    text: 'Цена откатных ворот у нас — одна из самых доступных в Московской области. Оставьте контакты, и мы пришлём полный прайс.',
    cta: 'Получить прайс',
    source: 'Запрос прайса',
  },
  kit: {
    title: 'Комплексное решение',
    text: 'Что вы хотите заказать? Отметьте нужное — подготовим расчёт для всего участка.',
    cta: 'Продолжить',
    source: 'Комплексное решение',
  },
}
const KIT_OPTIONS = ['Откатные ворота', 'Отдельно стоящая калитка', 'Встроенная калитка', 'Забор', 'Гаражные ворота', 'Свой вариант']

function LeadBody() {
  const { lead, closeLead } = useUI()
  const [phone, setPhone] = useState('')
  const [name, setName] = useState('')
  const [kit, setKit] = useState<string[]>(['Откатные ворота'])
  const [touched, setTouched] = useState(false)
  const { status, submit } = useSubmit()
  const id = useId()
  const kind = lead
  const copy = LEAD_COPY[kind]

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    setTouched(true)
    if (!isPhoneValid(phone)) return
    submit({
      source: copy.source,
      phone,
      name: name || undefined,
      details: kind === 'kit' ? { 'Состав заказа': kit.join(', ') } : undefined,
    })
  }

  return (
    <>
        {status === 'endpoint' || status === 'whatsapp' ? (
          <>
            <DialogTitle className="sr-only">{copy.title}</DialogTitle>
            <DialogDescription className="sr-only">Заявка отправлена</DialogDescription>
            <Success via={status} onClose={closeLead} />
          </>
        ) : (
          <form onSubmit={onSubmit} noValidate className="grid gap-5">
            <div className="pr-10">
              <DialogTitle className="font-display text-2xl leading-tight font-medium">{copy.title}</DialogTitle>
              <DialogDescription className="mt-3 text-sm leading-relaxed text-muted-foreground">{copy.text}</DialogDescription>
            </div>
            {kind === 'kit' && (
              <fieldset className="flex flex-wrap gap-2">
                <legend className="sr-only">Состав заказа</legend>
                {KIT_OPTIONS.map((o) => {
                  const on = kit.includes(o)
                  return (
                    <label
                      key={o}
                      className={cn(
                        'cursor-pointer rounded-full border px-4 py-2.5 text-sm transition-colors has-focus-visible:ring-2 has-focus-visible:ring-teal-glow',
                        on ? 'border-teal-glow bg-teal/15 text-foreground' : 'border-white/15 text-foreground/70 hover:border-white/35',
                      )}
                    >
                      <input
                        type="checkbox"
                        className="sr-only"
                        checked={on}
                        onChange={() => setKit((k) => (on ? k.filter((x) => x !== o) : [...k, o]))}
                      />
                      {o}
                    </label>
                  )
                })}
              </fieldset>
            )}
            {kind !== 'order' && (
              <div className="grid gap-2">
                <label htmlFor={`${id}-name`} className="text-sm font-medium">
                  Ваше имя
                </label>
                <input id={`${id}-name`} className="field" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
              </div>
            )}
            <div className="grid gap-2">
              <label htmlFor={`${id}-phone`} className="text-sm font-medium">
                Телефон
              </label>
              <PhoneField id={`${id}-phone`} value={phone} onValueChange={setPhone} invalid={touched && !isPhoneValid(phone)} />
              {touched && !isPhoneValid(phone) && (
                <p role="alert" className="text-xs text-destructive">
                  Введите номер полностью
                </p>
              )}
            </div>
            <button type="submit" className="btn btn-primary w-full" disabled={status === 'sending'}>
              {status === 'sending' ? <Loader2 className="size-4 animate-spin" /> : null}
              {copy.cta}
              <ArrowRight />
            </button>
            <Consent />
          </form>
        )}
    </>
  )
}

/* ———————————— Квиз ———————————— */

const CONTROL = ['Ручное управление', 'Автоматическое управление', 'Необходима консультация']
const WICKET = ['Да', 'Нет', 'Свой вариант']
const WHEN = ['Можно уже сейчас', '1–2 недели', '1–2 месяца', 'В течение полугода', 'Пока просто узнаю цену']

function Choice({ name, options, value, onChange }: { name: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div role="radiogroup" className="grid gap-2.5">
      {options.map((o) => {
        const on = value === o
        return (
          <label
            key={o}
            className={cn(
              'flex min-h-13 cursor-pointer items-center justify-between gap-4 rounded-2xl border px-5 py-3 text-[0.95rem] transition-all has-focus-visible:ring-2 has-focus-visible:ring-teal-glow',
              on ? 'border-teal-glow bg-teal/12' : 'border-white/12 hover:border-white/30 hover:bg-white/3',
            )}
          >
            <input type="radio" name={name} className="sr-only" checked={on} onChange={() => onChange(o)} />
            {o}
            <span className={cn('grid size-5 shrink-0 place-items-center rounded-full border transition-colors', on ? 'border-teal-glow bg-teal-glow text-ink' : 'border-white/25')}>
              {on && <Check className="size-3" strokeWidth={3} />}
            </span>
          </label>
        )
      })}
    </div>
  )
}

function QuizBody() {
  const { setQuizOpen, profileId, setProfileId, ralCode, setRalCode } = useUI()
  const reduce = useReducedMotion()
  const [step, setStep] = useState(0)
  const [width, setWidth] = useState('')
  const [height, setHeight] = useState('')
  const [control, setControl] = useState(CONTROL[1])
  const [wicket, setWicket] = useState('')
  const [when, setWhen] = useState('')
  const [phone, setPhone] = useState('')
  const [touched, setTouched] = useState(false)
  const { status, submit } = useSubmit()
  const id = useId()

  const TOTAL = 6
  const profile = PROFILES.find((p) => p.id === profileId)!
  const steps: { title: string; body: ReactNode; ok: boolean }[] = [
    {
      title: 'Укажите ширину и высоту ворот',
      ok: true,
      body: (
        <div className="grid grid-cols-2 gap-3">
          {[
            ['Ширина, м', width, setWidth, `${id}-w`],
            ['Высота, м', height, setHeight, `${id}-h`],
          ].map(([label, v, set, fid]) => (
            <div key={fid as string} className="grid gap-2">
              <label htmlFor={fid as string} className="text-sm text-muted-foreground">
                {label as string}
              </label>
              <input
                id={fid as string}
                className="field"
                inputMode="decimal"
                placeholder="например, 4"
                value={v as string}
                onChange={(e) => (set as (s: string) => void)(e.target.value.replace(/[^\d.,]/g, '').slice(0, 5))}
              />
            </div>
          ))}
          <p className="col-span-2 text-xs text-steel">Можно пропустить — уточним на замере.</p>
        </div>
      ),
    },
    {
      title: 'Выберите тип профиля',
      ok: true,
      body: (
        <div role="radiogroup" className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {PROFILES.map((p) => {
            const on = p.id === profileId
            return (
              <label
                key={p.id}
                className={cn(
                  'cursor-pointer overflow-clip rounded-2xl border p-1.5 transition-all has-focus-visible:ring-2 has-focus-visible:ring-teal-glow',
                  on ? 'border-teal-glow bg-teal/12' : 'border-white/12 hover:border-white/30',
                )}
              >
                <input type="radio" name="q-profile" className="sr-only" checked={on} onChange={() => setProfileId(p.id)} />
                <img src={p.src} alt="" className="aspect-[7/4] w-full rounded-xl bg-[#d9d6d0] object-cover" />
                <span className="block px-1.5 pt-2 pb-1 text-xs leading-tight">
                  {p.name}
                  <span className="block text-steel">{p.dir}</span>
                </span>
              </label>
            )
          })}
        </div>
      ),
    },
    {
      title: 'Выберите цвет ворот',
      ok: true,
      body: (
        <div role="radiogroup" className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {RAL.map((r) => {
            const on = r.code === ralCode
            return (
              <label
                key={r.code}
                className={cn(
                  'flex cursor-pointer items-center gap-3 rounded-2xl border p-3 transition-all has-focus-visible:ring-2 has-focus-visible:ring-teal-glow',
                  on ? 'border-teal-glow bg-teal/12' : 'border-white/12 hover:border-white/30',
                )}
              >
                <input type="radio" name="q-ral" className="sr-only" checked={on} onChange={() => setRalCode(r.code)} />
                <span className="size-9 shrink-0 rounded-full ring-1 ring-white/20" style={{ background: r.hex }} aria-hidden="true" />
                <span className="text-sm leading-tight">
                  {r.code}
                  <span className="block text-xs text-steel">{r.name}</span>
                </span>
              </label>
            )
          })}
        </div>
      ),
    },
    { title: 'Какой будет тип управления воротами?', ok: true, body: <Choice name="q-control" options={CONTROL} value={control} onChange={setControl} /> },
    { title: 'Нужна ли вам калитка?', ok: !!wicket, body: <Choice name="q-wicket" options={WICKET} value={wicket} onChange={setWicket} /> },
    { title: 'Когда бы вы хотели приступить к работе?', ok: !!when, body: <Choice name="q-when" options={WHEN} value={when} onChange={setWhen} /> },
    {
      title: 'Скидка 10% закреплена за вами',
      ok: true,
      body: (
        <div className="grid gap-3">
          <p className="text-sm leading-relaxed text-muted-foreground">Укажите номер телефона, на который мы сообщим результат расчёта.</p>
          <label htmlFor={`${id}-phone`} className="sr-only">
            Телефон
          </label>
          <PhoneField id={`${id}-phone`} value={phone} onValueChange={setPhone} invalid={touched && !isPhoneValid(phone)} />
          {touched && !isPhoneValid(phone) && (
            <p role="alert" className="text-xs text-destructive">
              Введите номер полностью
            </p>
          )}
          <Consent />
        </div>
      ),
    },
  ]

  const last = step === steps.length - 1
  const next = (e: FormEvent) => {
    e.preventDefault()
    if (!last) {
      if (steps[step].ok) setStep((s) => s + 1)
      return
    }
    setTouched(true)
    if (!isPhoneValid(phone)) return
    submit({
      source: 'Квиз: расчёт стоимости со скидкой 10%',
      phone,
      details: {
        Размер: width || height ? `${width || '?'} × ${height || '?'} м` : undefined,
        Профиль: `${profile.name} (${profile.dir})`,
        Цвет: ralCode,
        Управление: control,
        Калитка: wicket,
        Сроки: when,
      },
    })
  }

  return (
    <>
        {status === 'endpoint' || status === 'whatsapp' ? (
          <>
            <DialogTitle className="sr-only">Расчёт стоимости</DialogTitle>
            <DialogDescription className="sr-only">Заявка отправлена</DialogDescription>
            <Success via={status} onClose={() => setQuizOpen(false)} />
          </>
        ) : (
          <form onSubmit={next} noValidate>
            <div className="pr-12">
              <p className="eyebrow mb-3">Расчёт стоимости · −10%</p>
              <DialogTitle className="font-display text-xl leading-tight font-medium md:text-2xl">{steps[step].title}</DialogTitle>
              <DialogDescription className="sr-only">
                Ответьте на 6 вопросов, и мы подберём ворота для вашего участка с учётом пожеланий и бюджета.
              </DialogDescription>
            </div>

            <div className="mt-5 flex items-center gap-3" aria-hidden="true">
              <div className="h-1 flex-1 overflow-clip rounded-full bg-white/10">
                <div className="h-full rounded-full bg-teal-glow transition-[width] duration-500" style={{ width: `${(Math.min(step + 1, TOTAL) / TOTAL) * 100}%` }} />
              </div>
              <span className="text-xs text-steel tabular-nums">
                {Math.min(step + 1, TOTAL)}/{TOTAL}
              </span>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={step}
                initial={reduce ? false : { opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduce ? undefined : { opacity: 0, x: -16 }}
                transition={{ duration: 0.25 }}
                className="mt-6 min-h-[14rem]"
              >
                {steps[step].body}
              </motion.div>
            </AnimatePresence>

            <div className="mt-6 flex items-center gap-3">
              {step > 0 && (
                <button type="button" onClick={() => setStep((s) => s - 1)} className="btn btn-ghost px-4" aria-label="Назад">
                  <ChevronLeft className="size-4" />
                </button>
              )}
              <button type="submit" className="btn btn-primary flex-1" disabled={!steps[step].ok || status === 'sending'}>
                {status === 'sending' && <Loader2 className="size-4 animate-spin" />}
                {last ? 'Получить расчёт' : 'Далее'}
                <ArrowRight />
              </button>
            </div>
            {!steps[step].ok && <p className="mt-3 text-center text-xs text-steel">Выберите вариант, чтобы продолжить</p>}
          </form>
        )}
    </>
  )
}

export function LeadDialog() {
  const { leadOpen, closeLead } = useUI()
  return (
    <Dialog open={leadOpen} onOpenChange={(o) => !o && closeLead()}>
      <DialogContent className={shell}>
        <LeadBody />
      </DialogContent>
    </Dialog>
  )
}

export function QuizDialog() {
  const { quizOpen, setQuizOpen } = useUI()
  return (
    <Dialog open={quizOpen} onOpenChange={setQuizOpen}>
      <DialogContent className={cn(shell, 'sm:max-w-2xl')}>
        <QuizBody />
      </DialogContent>
    </Dialog>
  )
}

/* ———————————— Быстрый расчёт (в потоке страницы) ———————————— */

export function QuickCalc({ tone = 'dark' }: { tone?: 'dark' | 'bone' }) {
  const [w, setW] = useState('')
  const [h, setH] = useState('')
  const [phone, setPhone] = useState('')
  const [touched, setTouched] = useState(false)
  const { status, submit } = useSubmit()
  const id = useId()

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    setTouched(true)
    if (!isPhoneValid(phone)) return
    submit({ source: 'Быстрый расчёт', phone, details: { Ширина: w && `${w} м`, Высота: h && `${h} м` } })
  }

  if (status === 'endpoint' || status === 'whatsapp')
    return (
      <div role="status" className="rounded-2xl border border-teal-glow/40 bg-teal/10 p-6 text-sm leading-relaxed">
        <Check className="mb-3 size-5 text-teal-glow" />
        {status === 'whatsapp'
          ? 'Открыли WhatsApp с вашими размерами — отправьте сообщение, и мы быстро рассчитаем стоимость.'
          : 'Спасибо! Перезвоним с расчётом в ближайшее время.'}
      </div>
    )

  return (
    <form onSubmit={onSubmit} noValidate className={cn('grid gap-3 sm:grid-cols-[1fr_1fr_1.6fr_auto]', tone)}>
      <div className="grid gap-1.5">
        <label htmlFor={`${id}-w`} className="text-xs text-steel">
          Ширина, м
        </label>
        <input id={`${id}-w`} className="field" inputMode="decimal" placeholder="4" value={w} onChange={(e) => setW(e.target.value.replace(/[^\d.,]/g, '').slice(0, 5))} />
      </div>
      <div className="grid gap-1.5">
        <label htmlFor={`${id}-h`} className="text-xs text-steel">
          Высота, м
        </label>
        <input id={`${id}-h`} className="field" inputMode="decimal" placeholder="2" value={h} onChange={(e) => setH(e.target.value.replace(/[^\d.,]/g, '').slice(0, 5))} />
      </div>
      <div className="grid gap-1.5">
        <label htmlFor={`${id}-p`} className="text-xs text-steel">
          Телефон
        </label>
        <PhoneField id={`${id}-p`} value={phone} onValueChange={setPhone} invalid={touched && !isPhoneValid(phone)} />
      </div>
      <button type="submit" className="btn btn-primary self-end" disabled={status === 'sending'}>
        {status === 'sending' && <Loader2 className="size-4 animate-spin" />}
        Быстрый расчёт
      </button>
      {touched && !isPhoneValid(phone) && (
        <p role="alert" className="text-xs text-destructive sm:col-span-4">
          Введите номер телефона полностью
        </p>
      )}
    </form>
  )
}

export function WhatsAppButton({ className }: { className?: string }) {
  return (
    <a href={CONTACTS.whatsapp} target="_blank" rel="noopener" className={cn('btn btn-ghost', className)}>
      <WhatsAppIcon /> Написать в WhatsApp
    </a>
  )
}
