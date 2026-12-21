/**
 * Initial services, migrated from the old site (legacy/i18n/*.json) plus the services the
 * owner listed. Titles and summaries come from the old site; the page texts are EXAMPLES
 * (see textos-exemplo.ts) that the owner's father reviews before launch.
 *
 * FR uses a non-breaking space (\u00a0) before : ; ! ? and in "10 %".
 */
import { textosExemplo } from './textos-exemplo'

type Locale = 'pt' | 'en' | 'fr' | 'it'
type PerLocale<T> = Record<Locale, T>

export type SeedServico = {
  key: string
  icone: 'mochila' | 'encomenda' | 'aviao' | 'coracao' | 'mapa' | 'escola' | 'pasta'
  ordem: number
  destaque: boolean
  titulo: PerLocale<string>
  slug: PerLocale<string>
  resumo: PerLocale<string>
  /** Paragraphs for the service page (after the summary). */
  texto: PerLocale<string[]>
  mensagemWhatsapp: PerLocale<string>
}

const nb = '\u00a0'

export const seedServicos: SeedServico[] = [
  {
    key: 'santiago',
    icone: 'mochila',
    ordem: 1,
    destaque: true,
    titulo: {
      pt: 'Caminho de Santiago: transporte de mochilas e malas',
      en: 'Camino de Santiago: backpack and luggage transfer',
      fr: `Chemin de Saint-Jacques${nb}: transport de sacs et valises`,
      it: 'Cammino di Santiago: trasporto di zaini e valigie',
    },
    slug: {
      pt: 'caminho-de-santiago',
      en: 'camino-de-santiago',
      fr: 'chemin-de-saint-jacques',
      it: 'cammino-di-santiago',
    },
    resumo: {
      pt: 'Levamos a sua mochila ou mala até à etapa seguinte do Caminho Português da Costa. Peregrinos têm 10% de desconto.',
      en: 'We carry your backpack or suitcase to your next stop on the Portuguese Coastal Way. Pilgrims get a 10% discount.',
      fr: `Nous transportons votre sac ou votre valise jusqu’à votre prochaine étape sur le Chemin portugais de la côte. 10${nb}% de réduction pour les pèlerins.`,
      it: 'Portiamo il tuo zaino o la tua valigia alla tappa successiva del Cammino portoghese della costa. I pellegrini hanno il 10% di sconto.',
    },
    texto: textosExemplo.santiago,
    mensagemWhatsapp: {
      pt: 'Olá! Gostaria de pedir o transporte da minha mochila/mala no Caminho de Santiago.',
      en: 'Hello! I would like to book a backpack/luggage transfer on the Camino de Santiago.',
      fr: `Bonjour${nb}! Je voudrais réserver le transport de mon sac / ma valise sur le Chemin de Saint-Jacques.`,
      it: 'Ciao! Vorrei prenotare il trasporto del mio zaino/valigia sul Cammino di Santiago.',
    },
  },
  {
    key: 'entregas',
    icone: 'encomenda',
    ordem: 2,
    destaque: false,
    titulo: {
      pt: 'Entregas ao domicílio',
      en: 'Home deliveries',
      fr: 'Livraisons à domicile',
      it: 'Consegne a domicilio',
    },
    slug: {
      pt: 'entregas-ao-domicilio',
      en: 'home-deliveries',
      fr: 'livraisons-a-domicile',
      it: 'consegne-a-domicilio',
    },
    resumo: {
      pt: 'Transportamos objetos, encomendas, malas e mochilas até à morada que indicar.',
      en: 'We take items, parcels, suitcases and backpacks to the address you choose.',
      fr: 'Nous livrons objets, colis, valises et sacs à dos à l’adresse de votre choix.',
      it: 'Portiamo oggetti, pacchi, valigie e zaini all’indirizzo che scegli.',
    },
    texto: textosExemplo.entregas,
    mensagemWhatsapp: {
      pt: 'Olá! Gostaria de pedir uma entrega ao domicílio.',
      en: 'Hello! I would like to arrange a home delivery.',
      fr: `Bonjour${nb}! Je voudrais organiser une livraison à domicile.`,
      it: 'Ciao! Vorrei organizzare una consegna a domicilio.',
    },
  },
  {
    key: 'aeroporto',
    icone: 'aviao',
    ordem: 3,
    destaque: false,
    titulo: {
      pt: 'Viagens para o aeroporto',
      en: 'Airport transfers',
      fr: 'Transferts aéroport',
      it: 'Transfer aeroporto',
    },
    slug: {
      pt: 'aeroporto',
      en: 'airport-transfers',
      fr: 'transferts-aeroport',
      it: 'transfer-aeroporto',
    },
    resumo: {
      pt: 'Levamo-lo ao aeroporto e vamos buscá-lo à chegada, com lugar para a bagagem.',
      en: 'We drive you to the airport and pick you up when you land, with room for your luggage.',
      fr: 'Nous vous conduisons à l’aéroport et venons vous chercher à l’arrivée, avec de la place pour vos bagages.',
      it: 'Ti portiamo in aeroporto e veniamo a prenderti all’arrivo, con spazio per i bagagli.',
    },
    texto: textosExemplo.aeroporto,
    mensagemWhatsapp: {
      pt: 'Olá! Gostaria de marcar uma viagem para o aeroporto.',
      en: 'Hello! I would like to book an airport transfer.',
      fr: `Bonjour${nb}! Je voudrais réserver un transfert pour l’aéroport.`,
      it: 'Ciao! Vorrei prenotare un transfer per l’aeroporto.',
    },
  },
  {
    key: 'casamentos',
    icone: 'coracao',
    ordem: 4,
    destaque: false,
    titulo: {
      pt: 'Casamentos e cerimónias',
      en: 'Weddings and ceremonies',
      fr: 'Mariages et cérémonies',
      it: 'Matrimoni e cerimonie',
    },
    slug: {
      pt: 'casamentos-e-cerimonias',
      en: 'weddings-and-ceremonies',
      fr: 'mariages-et-ceremonies',
      it: 'matrimoni-e-cerimonie',
    },
    resumo: {
      pt: 'Transporte para casamentos, festas e qualquer outro tipo de cerimónia.',
      en: 'Transport for weddings, parties and any other kind of ceremony.',
      fr: 'Transport pour mariages, fêtes et tout autre type de cérémonie.',
      it: 'Trasporto per matrimoni, feste e qualsiasi altro tipo di cerimonia.',
    },
    texto: textosExemplo.casamentos,
    mensagemWhatsapp: {
      pt: 'Olá! Gostaria de pedir um orçamento para um casamento ou cerimónia.',
      en: 'Hello! I would like a quote for a wedding or ceremony.',
      fr: `Bonjour${nb}! Je voudrais un devis pour un mariage ou une cérémonie.`,
      it: 'Ciao! Vorrei un preventivo per un matrimonio o una cerimonia.',
    },
  },
  {
    key: 'turismo',
    icone: 'mapa',
    ordem: 5,
    destaque: false,
    titulo: {
      pt: 'Viagens turísticas',
      en: 'Sightseeing tours',
      fr: 'Circuits touristiques',
      it: 'Tour turistici',
    },
    slug: {
      pt: 'viagens-turisticas',
      en: 'sightseeing-tours',
      fr: 'circuits-touristiques',
      it: 'tour-turistici',
    },
    resumo: {
      pt: 'Um transporte cómodo para turistas e a sua bagagem. Atendemos em português, inglês, francês e italiano.',
      en: 'Comfortable transport for tourists and their luggage. We speak Portuguese, English, French and Italian.',
      fr: 'Un transport confortable pour les touristes et leurs bagages. Nous parlons portugais, anglais, français et italien.',
      it: 'Un trasporto comodo per i turisti e i loro bagagli. Parliamo portoghese, inglese, francese e italiano.',
    },
    texto: textosExemplo.turismo,
    mensagemWhatsapp: {
      pt: 'Olá! Gostaria de marcar uma viagem turística.',
      en: 'Hello! I would like to book a sightseeing tour.',
      fr: `Bonjour${nb}! Je voudrais réserver un circuit touristique.`,
      it: 'Ciao! Vorrei prenotare un tour turistico.',
    },
  },
  {
    key: 'escolar',
    icone: 'escola',
    ordem: 6,
    destaque: false,
    titulo: {
      pt: 'Transporte escolar',
      en: 'School transport',
      fr: 'Transport scolaire',
      it: 'Trasporto scolastico',
    },
    slug: {
      pt: 'transporte-escolar',
      en: 'school-transport',
      fr: 'transport-scolaire',
      it: 'trasporto-scolastico',
    },
    resumo: {
      pt: 'Motoristas credenciados para transporte de crianças com toda a segurança.',
      en: 'Licensed drivers who take children to and from school safely.',
      fr: 'Des chauffeurs agréés pour transporter les enfants en toute sécurité.',
      it: 'Autisti abilitati per trasportare i bambini in tutta sicurezza.',
    },
    texto: textosExemplo.escolar,
    mensagemWhatsapp: {
      pt: 'Olá! Gostaria de saber mais sobre o transporte escolar.',
      en: 'Hello! I would like to know more about school transport.',
      fr: `Bonjour${nb}! Je voudrais en savoir plus sur le transport scolaire.`,
      it: 'Ciao! Vorrei sapere di più sul trasporto scolastico.',
    },
  },
  {
    key: 'empresas',
    icone: 'pasta',
    ordem: 7,
    destaque: false,
    titulo: {
      pt: 'Transporte para empresas',
      en: 'Business transport',
      fr: 'Transport pour entreprises',
      it: 'Trasporto aziendale',
    },
    slug: {
      pt: 'transporte-para-empresas',
      en: 'business-transport',
      fr: 'transport-pour-entreprises',
      it: 'trasporto-aziendale',
    },
    resumo: {
      pt: 'Transporte profissional para administradores, gerentes, diretores ou outra pessoa ligada à empresa.',
      en: 'Professional transport for board members, managers, directors or anyone else linked to your company.',
      fr: 'Un service professionnel pour administrateurs, gérants, directeurs ou toute autre personne liée à l’entreprise.',
      it: 'Servizio professionale per amministratori, manager, direttori o chiunque sia legato all’azienda.',
    },
    texto: textosExemplo.empresas,
    mensagemWhatsapp: {
      pt: 'Olá! Gostaria de saber mais sobre o transporte para empresas.',
      en: 'Hello! I would like to know more about business transport.',
      fr: `Bonjour${nb}! Je voudrais en savoir plus sur le transport pour entreprises.`,
      it: 'Ciao! Vorrei sapere di più sul trasporto aziendale.',
    },
  },
]
