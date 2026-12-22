'use client'

import { useTranslations } from 'next-intl'
import { useActionState, useEffect, useRef, useState } from 'react'

import {
  sendContactRequest,
  type ErrorKey,
  type FieldName,
  type FormState,
} from '@/app/(frontend)/[locale]/contactos/actions'
import { btn } from '@/components/ui'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'

const input =
  'mt-2 block min-h-12 w-full rounded-s border-2 border-line bg-white px-4 py-3 text-base text-ink hover:border-ink-soft focus-visible:border-ink aria-[invalid=true]:border-danger'
const label = 'block font-display font-semibold'
const hint = 'mt-1 text-sm text-ink-soft'
const errorText = 'mt-2 text-sm font-semibold text-danger'

/** Order of the error summary = order of the fields on the page. */
const ORDER: FieldName[] = ['nome', 'telefone', 'email', 'passageiros', 'mensagem', 'consentimento']

/**
 * Booking / quote request. Works without JavaScript (server action); with JavaScript the page
 * does not reload. Errors are listed at the top (focused, with links to each field) and next to
 * each field; the success message replaces the form and receives focus.
 */
export function ContactForm({
  locale,
  servicos,
  phoneDisplay,
}: {
  locale: Locale
  servicos: { id: number; titulo: string }[]
  phoneDisplay: string
}) {
  const t = useTranslations('contact')
  const [result, action, pending] = useActionState<FormState, FormData>(sendContactRequest, {
    status: 'idle',
  })
  // "Send another request" dismisses the last result and shows an empty form.
  const [dismissed, setDismissed] = useState<FormState | null>(null)
  const state: FormState = result === dismissed ? { status: 'idle' } : result
  const [formKey, setFormKey] = useState(0)
  const started = useRef<HTMLInputElement>(null)
  const summary = useRef<HTMLDivElement>(null)
  const done = useRef<HTMLHeadingElement>(null)

  // Time the form was shown (spam check on the server); a fresh one for each new form.
  useEffect(() => {
    if (started.current) started.current.value = String(Date.now())
  }, [formKey])
  useEffect(() => {
    if (result === dismissed) return
    if (result.status === 'error') summary.current?.focus()
    if (result.status === 'success') done.current?.focus()
  }, [result, dismissed])

  if (state.status === 'success') {
    return (
      <div className="rounded-(--radius-l) bg-mist p-6 sm:p-8" role="status">
        <h3 ref={done} tabIndex={-1} className="text-2xl font-bold outline-none">
          {t('successHeading')}
        </h3>
        <p className="mt-3 text-lg">
          {t('successText', { name: state.name ?? '', phone: phoneDisplay })}
        </p>
        <button
          type="button"
          className={`${btn.onLight} mt-6`}
          onClick={() => {
            setDismissed(result)
            setFormKey((k) => k + 1)
          }}
        >
          {t('sendAnother')}
        </button>
      </div>
    )
  }

  const v = (state.status === 'error' ? state.values : undefined) ?? {}
  const errors = state.errors ?? {}
  const err = (name: FieldName) => errors[name] as ErrorKey | undefined
  const describedBy = (name: FieldName, extra?: string) =>
    [extra, err(name) ? `${name}-error` : undefined].filter(Boolean).join(' ') || undefined
  const listed = ORDER.filter((name) => err(name))
  const formError = state.formError

  return (
    <form key={formKey} action={action} noValidate className="grid gap-6">
      <input type="hidden" name="locale" value={locale} />
      <input ref={started} type="hidden" name="startedAt" defaultValue="" />
      {/* Spam trap: hidden from people and screen readers, filled only by bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">{t('honeypot')}</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {listed.length || formError ? (
        <div
          ref={summary}
          tabIndex={-1}
          role="alert"
          className="rounded-m border-2 border-danger bg-white p-5 outline-none"
        >
          {formError ? (
            <p className="font-semibold">{t(formError, { phone: phoneDisplay })}</p>
          ) : (
            <>
              <p className="font-display font-bold">{t('errorSummary')}</p>
              <ul className="mt-2 list-disc pl-5">
                {listed.map((name) => (
                  <li key={name}>
                    <a href={`#${name}`} className="text-danger underline underline-offset-4">
                      {t(err(name)!)}
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      ) : null}

      <p className="text-ink-soft">{t('formIntro')}</p>

      <div>
        <label htmlFor="nome" className={label}>
          {t('name')} <span aria-hidden="true">*</span>
        </label>
        <input
          id="nome"
          name="nome"
          type="text"
          required
          aria-required="true"
          autoComplete="name"
          maxLength={100}
          defaultValue={v.nome}
          aria-invalid={Boolean(err('nome'))}
          aria-describedby={describedBy('nome')}
          className={input}
        />
        {err('nome') ? (
          <p id="nome-error" className={errorText}>
            {t(err('nome')!)}
          </p>
        ) : null}
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="telefone" className={label}>
            {t('phoneField')}
          </label>
          <input
            id="telefone"
            name="telefone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength={40}
            defaultValue={v.telefone}
            aria-invalid={Boolean(err('telefone'))}
            aria-describedby={describedBy('telefone', 'telefone-hint')}
            className={input}
          />
          <p id="telefone-hint" className={hint}>
            {t('phoneHint')}
          </p>
          {err('telefone') ? (
            <p id="telefone-error" className={errorText}>
              {t(err('telefone')!)}
            </p>
          ) : null}
        </div>
        <div>
          <label htmlFor="email" className={label}>
            {t('emailField')}
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={200}
            defaultValue={v.email}
            aria-invalid={Boolean(err('email'))}
            aria-describedby={describedBy('email')}
            className={input}
          />
          {err('email') ? (
            <p id="email-error" className={errorText}>
              {t(err('email')!)}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <label htmlFor="servico" className={label}>
          {t('service')}
        </label>
        <select id="servico" name="servico" defaultValue={v.servico ?? ''} className={input}>
          <option value="">{t('serviceNone')}</option>
          {servicos.map((s) => (
            <option key={s.id} value={s.id}>
              {s.titulo}
            </option>
          ))}
        </select>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="data" className={label}>
            {t('date')}
          </label>
          <input id="data" name="data" type="date" defaultValue={v.data} className={input} />
        </div>
        <div>
          <label htmlFor="hora" className={label}>
            {t('time')}
          </label>
          <input id="hora" name="hora" type="time" defaultValue={v.hora} className={input} />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="origem" className={label}>
            {t('pickup')}
          </label>
          <input
            id="origem"
            name="origem"
            type="text"
            maxLength={200}
            defaultValue={v.origem}
            className={input}
          />
        </div>
        <div>
          <label htmlFor="destino" className={label}>
            {t('dropoff')}
          </label>
          <input
            id="destino"
            name="destino"
            type="text"
            maxLength={200}
            defaultValue={v.destino}
            className={input}
          />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 sm:items-end">
        <div>
          <label htmlFor="passageiros" className={label}>
            {t('passengers')}
          </label>
          <input
            id="passageiros"
            name="passageiros"
            type="number"
            inputMode="numeric"
            min={1}
            max={20}
            defaultValue={v.passageiros}
            aria-invalid={Boolean(err('passageiros'))}
            aria-describedby={describedBy('passageiros')}
            className={input}
          />
          {err('passageiros') ? (
            <p id="passageiros-error" className={errorText}>
              {t(err('passageiros')!)}
            </p>
          ) : null}
        </div>
        <label className="flex min-h-12 cursor-pointer items-center gap-3 font-semibold">
          <input
            type="checkbox"
            name="cadeiraRodas"
            defaultChecked={v.cadeiraRodas === 'on'}
            className="size-6 shrink-0 accent-brand-deep"
          />
          {t('wheelchair')}
        </label>
      </div>

      <div>
        <label htmlFor="mensagem" className={label}>
          {t('message')}
        </label>
        <textarea
          id="mensagem"
          name="mensagem"
          rows={5}
          maxLength={2000}
          defaultValue={v.mensagem}
          aria-invalid={Boolean(err('mensagem'))}
          aria-describedby={describedBy('mensagem', 'mensagem-hint')}
          className={`${input} min-h-32`}
        />
        <p id="mensagem-hint" className={hint}>
          {t('messageHint')}
        </p>
        {err('mensagem') ? (
          <p id="mensagem-error" className={errorText}>
            {t(err('mensagem')!)}
          </p>
        ) : null}
      </div>

      <div>
        <div className="flex items-start gap-3">
          <input
            id="consentimento"
            name="consentimento"
            type="checkbox"
            required
            aria-required="true"
            defaultChecked={v.consentimento === 'on'}
            aria-invalid={Boolean(err('consentimento'))}
            aria-describedby={describedBy('consentimento')}
            className="mt-0.5 size-6 shrink-0 cursor-pointer accent-brand-deep"
          />
          <label htmlFor="consentimento" className="cursor-pointer">
            {t('consent')} <span aria-hidden="true">*</span>
          </label>
        </div>
        <p className="mt-2 pl-9 text-sm">
          <Link
            href="/privacidade"
            className="font-semibold text-brand-deep underline underline-offset-4 hover:text-ink"
          >
            {t('privacyLink')}
          </Link>
        </p>
        {err('consentimento') ? (
          <p id="consentimento-error" className={`${errorText} pl-9`}>
            {t(err('consentimento')!)}
          </p>
        ) : null}
      </div>

      <div>
        <button type="submit" disabled={pending} className={`${btn.ink} w-full sm:w-auto`}>
          {pending ? t('sending') : t('submit')}
        </button>
      </div>
    </form>
  )
}
