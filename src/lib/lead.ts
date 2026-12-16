import { CONTACTS } from '@/data'

export type Lead = {
  source: string
  phone: string
  name?: string
  details?: Record<string, string | undefined>
}

/** Форматирует ввод в +7 (XXX) XXX-XX-XX */
export function formatPhone(raw: string) {
  let d = raw.replace(/\D/g, '')
  if (d.startsWith('8')) d = '7' + d.slice(1)
  if (!d.startsWith('7')) d = '7' + d
  d = d.slice(0, 11)
  const p = d.slice(1)
  let out = '+7'
  if (p.length) out += ' (' + p.slice(0, 3)
  if (p.length >= 3) out += ')'
  if (p.length > 3) out += ' ' + p.slice(3, 6)
  if (p.length > 6) out += '-' + p.slice(6, 8)
  if (p.length > 8) out += '-' + p.slice(8, 10)
  return out
}

export const isPhoneValid = (v: string) => v.replace(/\D/g, '').length === 11

function toText(lead: Lead) {
  const lines = [`Заявка с сайта: ${lead.source}`]
  if (lead.name) lines.push(`Имя: ${lead.name}`)
  lines.push(`Телефон: ${lead.phone}`)
  for (const [k, v] of Object.entries(lead.details ?? {})) if (v) lines.push(`${k}: ${v}`)
  return lines.join('\n')
}

/**
 * Отправка заявки. Если задан VITE_LEAD_ENDPOINT — JSON POST на него
 * (CRM, Telegram-бот, форма Tilda и т. п.). Без него заявка
 * открывается готовым сообщением в WhatsApp компании.
 */
export async function sendLead(lead: Lead): Promise<'endpoint' | 'whatsapp'> {
  const endpoint = import.meta.env.VITE_LEAD_ENDPOINT as string | undefined
  if (endpoint) {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...lead, text: toText(lead), page: location.href }),
    })
    if (!res.ok) throw new Error('Не удалось отправить заявку')
    return 'endpoint'
  }
  const url = `${CONTACTS.whatsapp}?text=${encodeURIComponent(toText(lead))}`
  window.open(url, '_blank', 'noopener')
  return 'whatsapp'
}
