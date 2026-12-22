import { getTranslations } from 'next-intl/server'
import Image from 'next/image'

import heroPhoto from '@/assets/hero-frota.jpeg'
import { HeroSymbol } from '@/components/home/HeroSymbol'
import { Icon } from '@/components/Icon'
import { btn, container } from '@/components/ui'
import { Signature } from '@/components/Signature'
import type { Locale } from '@/i18n/routing'
import { telHref, whatsappWithText } from '@/lib/site'

/** The four languages the owner's father answers in (not the six site languages). */
const spoken = ['PT', 'EN', 'FR', 'IT']

export async function Hero({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale })

  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      {/* Owner-approved exception: the current fleet photo until a real one replaces it. */}
      <Image
        src={heroPhoto}
        alt=""
        fill
        priority
        placeholder="blur"
        sizes="100vw"
        className="-z-20 object-cover object-[55%_75%]"
      />
      {/* Preto Araújo at 70% keeps white text above 4.5:1 over the brightest sky. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/70" />

      <div className={`${container} pt-14 pb-16 sm:pt-20 sm:pb-24 lg:pt-28 lg:pb-32`}>
        <HeroSymbol className="size-16 sm:size-20" />
        <h1 className="hero-reveal hero-reveal-1 mt-6 text-5xl font-extrabold tracking-[-0.03em] text-white sm:text-7xl">
          Táxi Araújo
        </h1>
        <p className="hero-reveal hero-reveal-2 mt-4 max-w-xl text-xl leading-snug sm:text-2xl">
          {t('home.heroSubtitle')}
        </p>
        <p className="hero-reveal hero-reveal-3 mt-3 font-display text-lg font-semibold text-white">
          <Signature text={t('footer.signature')} />
        </p>

        <div className="hero-reveal hero-reveal-4 mt-8 flex flex-col gap-3 sm:flex-row">
          <a href={telHref} className={btn.primary}>
            <Icon name="phone" />
            {t('cta.call')} {t('phone.display')}
          </a>
          <a href={whatsappWithText(t('home.whatsappDefault'))} className={btn.onDark}>
            <Icon name="message" />
            {t('cta.whatsapp')}
          </a>
        </div>

        <p className="hero-reveal hero-reveal-5 mt-8 text-base text-white">
          <span aria-hidden="true">
            {t('home.spokenLead')}{' '}
            <span className="font-display font-semibold tracking-wide text-white">
              {spoken.join(' · ')}
            </span>
          </span>
          <span className="sr-only">{t('home.spokenFull')}</span>
        </p>
      </div>
    </section>
  )
}
