/**
 * Initial services, migrated from the old site (legacy/i18n/*.json) plus the services the
 * owner listed. Nothing here is invented: what we do not know yet is a [TODO: …] for the
 * owner to fill in from the admin.
 *
 * FR uses a non-breaking space (\u00a0) before : ; ! ? and in "10 %".
 */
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
    texto: {
      pt: [
        'É peregrino de Santiago de Compostela? Caminhe só com o essencial: nós levamos a mochila ou a mala até ao seu próximo alojamento.',
        'Peregrinos têm 10% de desconto. Diga-nos que está a fazer o Caminho quando nos contactar.',
        '[TODO: confirmar etapas e localidades servidas, hora para deixar a mochila e preço por etapa]',
      ],
      en: [
        'Walking the Camino to Santiago de Compostela? Walk with just the essentials: we take your backpack or suitcase to your next place to stay.',
        'Pilgrims get a 10% discount. Tell us you are walking the Camino when you contact us.',
        '[TODO: confirmar etapas e localidades servidas, hora para deixar a mochila e preço por etapa]',
      ],
      fr: [
        `Vous êtes pèlerin de Saint-Jacques-de-Compostelle${nb}? Marchez avec l’essentiel${nb}: nous portons votre sac ou votre valise jusqu’à votre prochain hébergement.`,
        `Les pèlerins bénéficient de 10${nb}% de réduction. Dites-nous que vous faites le Chemin quand vous nous contactez.`,
        '[TODO: confirmar etapas e localidades servidas, hora para deixar a mochila e preço por etapa]',
      ],
      it: [
        'Sei un pellegrino diretto a Santiago de Compostela? Cammina solo con l’essenziale: portiamo noi il tuo zaino o la tua valigia al prossimo alloggio.',
        'I pellegrini hanno il 10% di sconto. Dicci che stai facendo il Cammino quando ci contatti.',
        '[TODO: confirmar etapas e localidades servidas, hora para deixar a mochila e preço por etapa]',
      ],
    },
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
    texto: {
      pt: ['[TODO: confirmar zona servida, tamanho/peso máximo e preços]'],
      en: ['[TODO: confirmar zona servida, tamanho/peso máximo e preços]'],
      fr: ['[TODO: confirmar zona servida, tamanho/peso máximo e preços]'],
      it: ['[TODO: confirmar zona servida, tamanho/peso máximo e preços]'],
    },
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
    texto: {
      pt: ['[TODO: confirmar aeroportos servidos (Porto? Vigo? Santiago de Compostela?) e preços]'],
      en: ['[TODO: confirmar aeroportos servidos (Porto? Vigo? Santiago de Compostela?) e preços]'],
      fr: ['[TODO: confirmar aeroportos servidos (Porto? Vigo? Santiago de Compostela?) e preços]'],
      it: ['[TODO: confirmar aeroportos servidos (Porto? Vigo? Santiago de Compostela?) e preços]'],
    },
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
    texto: {
      pt: [
        '[TODO: descrever o serviço (noivos, convidados, decoração do carro?) e como pedir orçamento]',
      ],
      en: [
        '[TODO: descrever o serviço (noivos, convidados, decoração do carro?) e como pedir orçamento]',
      ],
      fr: [
        '[TODO: descrever o serviço (noivos, convidados, decoração do carro?) e como pedir orçamento]',
      ],
      it: [
        '[TODO: descrever o serviço (noivos, convidados, decoração do carro?) e como pedir orçamento]',
      ],
    },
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
    texto: {
      pt: ['[TODO: sugerir percursos (ex.: Ponte de Lima, Gerês, Porto) e duração/preço]'],
      en: ['[TODO: sugerir percursos (ex.: Ponte de Lima, Gerês, Porto) e duração/preço]'],
      fr: ['[TODO: sugerir percursos (ex.: Ponte de Lima, Gerês, Porto) e duração/preço]'],
      it: ['[TODO: sugerir percursos (ex.: Ponte de Lima, Gerês, Porto) e duração/preço]'],
    },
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
    texto: {
      pt: ['[TODO: confirmar escolas/zonas servidas e como pedir]'],
      en: ['[TODO: confirmar escolas/zonas servidas e como pedir]'],
      fr: ['[TODO: confirmar escolas/zonas servidas e como pedir]'],
      it: ['[TODO: confirmar escolas/zonas servidas e como pedir]'],
    },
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
    texto: {
      pt: ['[TODO: confirmar condições para empresas (faturação mensal? contratos?)]'],
      en: ['[TODO: confirmar condições para empresas (faturação mensal? contratos?)]'],
      fr: ['[TODO: confirmar condições para empresas (faturação mensal? contratos?)]'],
      it: ['[TODO: confirmar condições para empresas (faturação mensal? contratos?)]'],
    },
    mensagemWhatsapp: {
      pt: 'Olá! Gostaria de saber mais sobre o transporte para empresas.',
      en: 'Hello! I would like to know more about business transport.',
      fr: `Bonjour${nb}! Je voudrais en savoir plus sur le transport pour entreprises.`,
      it: 'Ciao! Vorrei sapere di più sul trasporto aziendale.',
    },
  },
]
