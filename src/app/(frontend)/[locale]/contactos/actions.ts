'use server'

import { headers } from 'next/headers'
import { getPayload } from 'payload'

import { routing, type Locale } from '@/i18n/routing'
import { site } from '@/lib/site'
import config from '@payload-config'

export type FieldName = 'nome' | 'telefone' | 'email' | 'passageiros' | 'mensagem' | 'consentimento'

/** Keys of the "contact" messages; the form translates them. */
export type ErrorKey =
  | 'nameRequired'
  | 'contactRequired'
  | 'emailInvalid'
  | 'phoneInvalid'
  | 'passengersInvalid'
  | 'consentRequired'
  | 'messageTooLong'

export type FormState = {
  status: 'idle' | 'error' | 'success'
  errors?: Partial<Record<FieldName, ErrorKey>>
  formError?: 'tooFast' | 'rateLimited' | 'failed'
  values?: Record<string, string>
  name?: string
}

const MIN_FILL_MS = 3000
const LIMIT = 5
const WINDOW_MS = 10 * 60 * 1000
/** How long requests are kept (privacy policy, decided by the owner on 2026-12-22). */
const RETENTION_MONTHS = 12
/** Requests per address in the last 10 minutes (one server; enough for a small site). */
const recent = new Map<string, number[]>()

function rateLimited(ip: string) {
  const now = Date.now()
  const hits = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  hits.push(now)
  recent.set(ip, hits)
  if (recent.size > 5000) recent.clear()
  return hits.length > LIMIT
}

const text = (form: FormData, key: string, max = 200) =>
  String(form.get(key) ?? '')
    .trim()
    .slice(0, max)

const escapeHtml = (s: string) =>
  s.replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!,
  )

const LINGUAS: Record<Locale, string> = {
  pt: 'Português',
  en: 'Inglês',
  fr: 'Francês',
  it: 'Italiano',
  de: 'Alemão',
  es: 'Espanhol',
}

export async function sendContactRequest(_prev: FormState, form: FormData): Promise<FormState> {
  const localeRaw = String(form.get('locale') ?? '')
  const locale: Locale = (routing.locales as readonly string[]).includes(localeRaw)
    ? (localeRaw as Locale)
    : routing.defaultLocale

  const values = {
    nome: text(form, 'nome', 100),
    telefone: text(form, 'telefone', 40),
    email: text(form, 'email', 200),
    servico: text(form, 'servico', 12),
    data: text(form, 'data', 10),
    hora: text(form, 'hora', 5),
    origem: text(form, 'origem'),
    destino: text(form, 'destino'),
    passageiros: text(form, 'passageiros', 3),
    cadeiraRodas: form.get('cadeiraRodas') ? 'on' : '',
    mensagem: String(form.get('mensagem') ?? '').trim(),
    consentimento: form.get('consentimento') ? 'on' : '',
  }

  // Spam traps: a hidden field people never fill, and a minimum time on the page (set by the
  // browser; without JavaScript the field is empty and this check is skipped).
  if (text(form, 'website')) return { status: 'success', name: values.nome }
  const startedAt = Number(form.get('startedAt'))
  if (startedAt && Date.now() - startedAt < MIN_FILL_MS) {
    return { status: 'error', formError: 'tooFast', values }
  }

  const errors: FormState['errors'] = {}
  if (!values.nome) errors.nome = 'nameRequired'
  const digits = values.telefone.replace(/\D/g, '')
  if (
    values.telefone &&
    (!/^[+\d\s().-]+$/.test(values.telefone) || digits.length < 6 || digits.length > 15)
  ) {
    errors.telefone = 'phoneInvalid'
  }
  if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email)) {
    errors.email = 'emailInvalid'
  }
  if (!values.telefone && !values.email) errors.telefone = 'contactRequired'
  const passageiros = values.passageiros ? Number(values.passageiros) : undefined
  if (
    passageiros !== undefined &&
    (!Number.isInteger(passageiros) || passageiros < 1 || passageiros > 20)
  ) {
    errors.passageiros = 'passengersInvalid'
  }
  if (values.mensagem.length > 2000) errors.mensagem = 'messageTooLong'
  if (!values.consentimento) errors.consentimento = 'consentRequired'
  if (Object.keys(errors).length) return { status: 'error', errors, values }

  const ip = (await headers()).get('x-forwarded-for')?.split(',')[0]?.trim() || 'local'
  if (rateLimited(ip)) return { status: 'error', formError: 'rateLimited', values }

  try {
    const payload = await getPayload({ config })

    const servicoId = Number(values.servico) || undefined
    const servico = servicoId
      ? await payload
          .findByID({ collection: 'servicos', id: servicoId, locale: 'pt' })
          .catch(() => null)
      : null

    const pedido = await payload.create({
      collection: 'pedidos-contacto',
      overrideAccess: true,
      data: {
        estado: 'novo',
        nome: values.nome,
        telefone: values.telefone || undefined,
        email: values.email || undefined,
        servico: servico?.id,
        dataPretendida: /^\d{4}-\d{2}-\d{2}$/.test(values.data) ? values.data : undefined,
        horaPretendida: /^\d{2}:\d{2}$/.test(values.hora) ? values.hora : undefined,
        origem: values.origem || undefined,
        destino: values.destino || undefined,
        passageiros,
        cadeiraRodas: Boolean(values.cadeiraRodas),
        mensagem: values.mensagem || undefined,
        lingua: locale,
        consentimento: true,
      },
    })

    // Privacy policy: requests are kept for 12 months, then deleted. Done here (on each new
    // request) so no scheduled job is needed; a failure here never blocks the new request.
    try {
      const limit = new Date()
      limit.setMonth(limit.getMonth() - RETENTION_MONTHS)
      await payload.delete({
        collection: 'pedidos-contacto',
        overrideAccess: true,
        where: { createdAt: { less_than: limit.toISOString() } },
      })
    } catch (error) {
      payload.logger.error({ err: error, msg: 'Could not delete old contact requests' })
    }

    // Notification to the company. A failed email never loses the request: it is in the admin.
    try {
      const definicoes = await payload.findGlobal({ slug: 'definicoes', depth: 0 })
      const to = process.env.CONTACT_TO || definicoes.email || site.email
      const rows: [string, string | undefined][] = [
        ['Nome', values.nome],
        ['Telefone', values.telefone],
        ['Email', values.email],
        ['Serviço', servico?.titulo],
        ['Data', values.data],
        ['Hora', values.hora],
        ['Recolha', values.origem],
        ['Destino', values.destino],
        ['Passageiros', values.passageiros],
        ['Cadeira de rodas', values.cadeiraRodas ? 'Sim' : undefined],
        ['Língua do site', LINGUAS[locale]],
        ['Mensagem', values.mensagem],
      ]
      const filled = rows.filter((r): r is [string, string] => Boolean(r[1]))
      const adminUrl = `${site.url}/admin/collections/pedidos-contacto/${pedido.id}`
      await payload.sendEmail({
        to,
        replyTo: values.email || undefined,
        subject: `Novo pedido de ${values.nome}${servico ? ` · ${servico.titulo}` : ''}`,
        text: [
          'Novo pedido pelo site.',
          '',
          ...filled.map(([k, v]) => `${k}: ${v}`),
          '',
          `Responder em: ${LINGUAS[locale]}`,
          `Ver no admin: ${adminUrl}`,
        ].join('\n'),
        html: `<p>Novo pedido pelo site.</p><table cellpadding="4">${filled
          .map(
            ([k, v]) =>
              `<tr><th align="left" valign="top">${escapeHtml(k)}</th><td>${escapeHtml(v).replace(/\n/g, '<br>')}</td></tr>`,
          )
          .join('')}</table><p><a href="${escapeHtml(adminUrl)}">Ver no admin</a></p>`,
      })
    } catch (error) {
      payload.logger.error({ err: error, msg: 'Contact request saved, but the email failed' })
    }

    return { status: 'success', name: values.nome }
  } catch (error) {
    console.error('Contact request failed', error)
    return { status: 'error', formError: 'failed', values }
  }
}
