import { motion, useReducedMotion, type HTMLMotionProps } from 'motion/react'
import { forwardRef, type ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { formatPhone } from '@/lib/lead'

const EASE = [0.2, 0.7, 0.2, 1] as const

/** Сдержанное появление при входе в viewport */
export function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
  ...rest
}: { children: ReactNode; delay?: number; y?: number } & HTMLMotionProps<'div'>) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.8, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </motion.div>
  )
}

export function SectionHead({
  eyebrow,
  title,
  lead,
  className,
  align = 'left',
}: {
  eyebrow: string
  title: ReactNode
  lead?: ReactNode
  className?: string
  align?: 'left' | 'split'
}) {
  return (
    <Reveal
      className={cn(
        'mb-10 md:mb-16',
        align === 'split' && 'grid gap-6 md:grid-cols-[1.2fr_1fr] md:items-end md:gap-16',
        className,
      )}
    >
      <div>
        <p className="eyebrow mb-5">{eyebrow}</p>
        <h2 className="h-section">{title}</h2>
      </div>
      {lead && <p className="max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">{lead}</p>}
    </Reveal>
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <svg viewBox="0 0 40 28" className="h-6 w-auto" aria-hidden="true">
        <rect x="0" y="2" width="4" height="26" rx="1" fill="currentColor" />
        <rect x="36" y="2" width="4" height="26" rx="1" fill="currentColor" />
        {[7, 12, 17, 22, 27].map((x, i) => (
          <rect key={x} x={x} y={6 + i * 0.6} width="3" height={20 - i * 1.2} rx="0.6" fill="var(--teal-glow)" />
        ))}
        <rect x="6" y="27" width="28" height="1" fill="currentColor" opacity=".5" />
      </svg>
      <span className="font-display text-[1.05rem] font-semibold tracking-tight">
        Ворота<span className="text-teal-glow">ТМ</span>
      </span>
    </span>
  )
}

export const PhoneField = forwardRef<
  HTMLInputElement,
  { value: string; onValueChange: (v: string) => void; invalid?: boolean; id: string; className?: string }
>(function PhoneField({ value, onValueChange, invalid, id, className }, ref) {
  return (
    <input
      ref={ref}
      id={id}
      type="tel"
      inputMode="tel"
      autoComplete="tel"
      placeholder="+7 (___) ___-__-__"
      className={cn('field', className)}
      value={value}
      aria-invalid={invalid || undefined}
      onFocus={() => !value && onValueChange('+7 (')}
      onChange={(e) => onValueChange(e.target.value.length < 4 ? '' : formatPhone(e.target.value))}
    />
  )
})

export function ArrowRight({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={cn('arrow size-4', className)} aria-hidden="true">
      <path d="M4 10h11m-4.5-4.5L15 10l-4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn('size-4', className)} aria-hidden="true" fill="currentColor">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.23 8.23 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24a8.24 8.24 0 0 1 8.24 8.25c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.29Z" />
    </svg>
  )
}
