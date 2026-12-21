/**
 * EXAMPLE texts for the service pages, written at the owner's request (2026-12-21) so the site
 * can be reviewed as a whole. They are NOT confirmed facts: every service is seeded with
 * "revisto: false" and the owner's father reviews and corrects them in the admin before launch.
 *
 * Confirmed by the owner: 10% pilgrim discount, the four languages spoken, 24-hour service.
 * Everything else here (routes, airports, procedures) is an example to check.
 *
 * FR: non-breaking space (\u00a0) before : ; ! ? and in "10 %". IT uses "tu".
 */
type Locale = 'pt' | 'en' | 'fr' | 'it'
const nb = '\u00a0'

export const textosExemplo: Record<string, Record<Locale, string[]>> = {
  santiago: {
    pt: [
      'É peregrino de Santiago de Compostela? Caminhe só com o essencial: nós levamos a mochila ou a mala até ao seu próximo alojamento.',
      'De manhã, deixe a bagagem na receção do alojamento com uma etiqueta com o seu nome, o telefone e o destino. Ao fim do dia, está à sua espera na etapa seguinte.',
      'Fazemos as etapas do Caminho Português da Costa entre o Porto e a Galiza, e também o Caminho Central. Diga-nos as etapas que vai fazer e dizemos-lhe o preço.',
      'Peregrinos têm 10% de desconto. Diga-nos que está a fazer o Caminho quando nos contactar.',
    ],
    en: [
      'Walking the Camino to Santiago de Compostela? Walk with just the essentials: we take your backpack or suitcase to your next place to stay.',
      'In the morning, leave your bag at reception with a tag showing your name, phone number and destination. By the end of the day it is waiting for you at your next stop.',
      'We cover the stages of the Portuguese Coastal Way between Porto and Galicia, and the Central Way too. Tell us which stages you are walking and we will give you a price.',
      'Pilgrims get a 10% discount. Tell us you are walking the Camino when you contact us.',
    ],
    fr: [
      `Vous êtes pèlerin de Saint-Jacques-de-Compostelle${nb}? Marchez avec l’essentiel${nb}: nous portons votre sac ou votre valise jusqu’à votre prochain hébergement.`,
      'Le matin, laissez votre bagage à la réception avec une étiquette indiquant votre nom, votre téléphone et votre destination. En fin de journée, il vous attend à l’étape suivante.',
      `Nous desservons les étapes du Chemin portugais de la côte entre Porto et la Galice, ainsi que le Chemin central. Indiquez-nous vos étapes et nous vous donnons le prix.`,
      `Les pèlerins bénéficient de 10${nb}% de réduction. Dites-nous que vous faites le Chemin quand vous nous contactez.`,
    ],
    it: [
      'Sei un pellegrino diretto a Santiago de Compostela? Cammina solo con l’essenziale: portiamo noi il tuo zaino o la tua valigia al prossimo alloggio.',
      'La mattina lascia il bagaglio alla reception con un’etichetta con il tuo nome, il telefono e la destinazione. A fine giornata ti aspetta alla tappa successiva.',
      'Copriamo le tappe del Cammino portoghese della costa tra Porto e la Galizia, e anche il Cammino centrale. Dicci quali tappe farai e ti diamo il prezzo.',
      'I pellegrini hanno il 10% di sconto. Dicci che stai facendo il Cammino quando ci contatti.',
    ],
  },
  entregas: {
    pt: [
      'Precisa de enviar alguma coisa com rapidez, em Viana do Castelo ou para outra cidade? Recolhemos e entregamos objetos, encomendas, malas e mochilas, de porta a porta.',
      'Ligue ou envie uma mensagem com a morada de recolha, a morada de entrega e o tamanho aproximado. Combinamos a hora e confirmamos o preço antes de sairmos.',
    ],
    en: [
      'Need something delivered quickly, in Viana do Castelo or to another town? We collect and deliver items, parcels, suitcases and backpacks, door to door.',
      'Call or send a message with the pick-up address, the delivery address and the rough size. We agree on a time and confirm the price before we set off.',
    ],
    fr: [
      `Besoin d’envoyer quelque chose rapidement, à Viana do Castelo ou dans une autre ville${nb}? Nous récupérons et livrons objets, colis, valises et sacs à dos, de porte à porte.`,
      'Appelez-nous ou envoyez un message avec l’adresse de retrait, l’adresse de livraison et la taille approximative. Nous convenons de l’heure et confirmons le prix avant de partir.',
    ],
    it: [
      'Devi spedire qualcosa in fretta, a Viana do Castelo o in un’altra città? Ritiriamo e consegniamo oggetti, pacchi, valigie e zaini, porta a porta.',
      'Chiamaci o mandaci un messaggio con l’indirizzo di ritiro, quello di consegna e la misura approssimativa. Concordiamo l’orario e ti confermiamo il prezzo prima di partire.',
    ],
  },
  aeroporto: {
    pt: [
      'Levamo-lo e vamos buscá-lo aos aeroportos do Porto, de Vigo e de Santiago de Compostela, a qualquer hora do dia ou da noite.',
      'Diga-nos o número do voo: acompanhamos a hora de chegada e esperamos por si se o voo se atrasar.',
      'O preço fica combinado antes da viagem.',
    ],
    en: [
      'We drive you to and from the airports of Porto, Vigo and Santiago de Compostela, at any time of day or night.',
      'Give us your flight number: we follow the arrival time and wait for you if your flight is late.',
      'The price is agreed before the trip.',
    ],
    fr: [
      'Nous vous conduisons aux aéroports de Porto, de Vigo et de Saint-Jacques-de-Compostelle, et venons vous y chercher, à toute heure du jour et de la nuit.',
      `Donnez-nous votre numéro de vol${nb}: nous suivons l’heure d’arrivée et nous vous attendons si le vol a du retard.`,
      'Le prix est convenu avant le trajet.',
    ],
    it: [
      'Ti portiamo e veniamo a prenderti negli aeroporti di Porto, Vigo e Santiago de Compostela, a qualsiasi ora del giorno e della notte.',
      'Dacci il numero del volo: seguiamo l’orario di arrivo e ti aspettiamo se il volo è in ritardo.',
      'Il prezzo si concorda prima del viaggio.',
    ],
  },
  casamentos: {
    pt: [
      'No dia do casamento, levamos os noivos, a família e os convidados entre casa, a igreja ou o registo e o local da festa.',
      'Combinamos consigo os horários e os percursos com antecedência, para ninguém se atrasar.',
      'Peça um orçamento com a data, os locais e o número de pessoas.',
    ],
    en: [
      'On your wedding day, we drive the couple, the family and the guests between home, the church or registry office and the venue.',
      'We plan the times and routes with you in advance, so nobody is late.',
      'Ask for a quote with the date, the places and the number of people.',
    ],
    fr: [
      'Le jour du mariage, nous conduisons les mariés, la famille et les invités entre la maison, l’église ou la mairie et le lieu de la fête.',
      'Nous préparons avec vous les horaires et les trajets à l’avance, pour que personne ne soit en retard.',
      'Demandez un devis en indiquant la date, les lieux et le nombre de personnes.',
    ],
    it: [
      'Nel giorno del matrimonio portiamo gli sposi, la famiglia e gli invitati tra casa, la chiesa o il comune e il luogo della festa.',
      'Concordiamo con te orari e percorsi in anticipo, così nessuno arriva in ritardo.',
      'Chiedi un preventivo indicando la data, i luoghi e il numero di persone.',
    ],
  },
  turismo: {
    pt: [
      'Conheça o Minho e a Galiza sem se preocupar com a condução: Viana do Castelo, Ponte de Lima, o Gerês, Braga, Guimarães ou Santiago de Compostela.',
      'Fazemos o percurso ao seu ritmo, com paragens onde quiser. Atendemos em português, inglês, francês e italiano.',
      'Diga-nos o que gostaria de ver e propomos um percurso e um preço.',
    ],
    en: [
      'Discover the Minho and Galicia without worrying about driving: Viana do Castelo, Ponte de Lima, Gerês, Braga, Guimarães or Santiago de Compostela.',
      'We go at your pace and stop wherever you like. We speak Portuguese, English, French and Italian.',
      'Tell us what you would like to see and we will suggest a route and a price.',
    ],
    fr: [
      `Découvrez le Minho et la Galice sans vous soucier de la conduite${nb}: Viana do Castelo, Ponte de Lima, le Gerês, Braga, Guimarães ou Saint-Jacques-de-Compostelle.`,
      'Nous suivons votre rythme, avec des arrêts où vous voulez. Nous parlons portugais, anglais, français et italien.',
      'Dites-nous ce que vous aimeriez voir et nous vous proposons un itinéraire et un prix.',
    ],
    it: [
      'Scopri il Minho e la Galizia senza pensare alla guida: Viana do Castelo, Ponte de Lima, il Gerês, Braga, Guimarães o Santiago de Compostela.',
      'Andiamo al tuo ritmo, con soste dove vuoi. Parliamo portoghese, inglese, francese e italiano.',
      'Dicci cosa ti piacerebbe vedere e ti proponiamo un percorso e un prezzo.',
    ],
  },
  escolar: {
    pt: [
      'Levamos as crianças de casa para a escola e da escola para casa, ou para atividades como desporto e música.',
      'Os nossos motoristas são credenciados para o transporte de crianças. Os pais combinam connosco os horários e quem pode receber a criança.',
      'Contacte-nos para saber se servimos a sua zona e a escola.',
    ],
    en: [
      'We take children from home to school and back, or to activities such as sports and music.',
      'Our drivers are licensed to transport children. Parents agree with us the times and who may collect the child.',
      'Contact us to check whether we cover your area and school.',
    ],
    fr: [
      'Nous conduisons les enfants de la maison à l’école et de l’école à la maison, ou à leurs activités comme le sport et la musique.',
      'Nos chauffeurs sont agréés pour le transport d’enfants. Les parents conviennent avec nous des horaires et des personnes autorisées à accueillir l’enfant.',
      'Contactez-nous pour savoir si nous desservons votre quartier et l’école.',
    ],
    it: [
      'Portiamo i bambini da casa a scuola e da scuola a casa, o alle attività come sport e musica.',
      'I nostri autisti sono abilitati al trasporto di bambini. I genitori concordano con noi gli orari e chi può accogliere il bambino.',
      'Contattaci per sapere se serviamo la tua zona e la scuola.',
    ],
  },
  empresas: {
    pt: [
      'Transporte para administradores, diretores, colaboradores e clientes da sua empresa: reuniões, visitas, aeroporto e eventos.',
      'Podemos combinar serviços regulares e faturação em nome da empresa.',
      'Fale connosco para preparar uma proposta.',
    ],
    en: [
      'Transport for your company’s board members, directors, staff and clients: meetings, visits, airport runs and events.',
      'We can arrange regular trips and invoice your company directly.',
      'Get in touch and we will prepare a proposal.',
    ],
    fr: [
      `Transport pour les administrateurs, directeurs, collaborateurs et clients de votre entreprise${nb}: réunions, visites, aéroport et événements.`,
      'Nous pouvons organiser des trajets réguliers et facturer directement votre entreprise.',
      'Contactez-nous pour préparer une proposition.',
    ],
    it: [
      'Trasporto per amministratori, direttori, collaboratori e clienti della tua azienda: riunioni, visite, aeroporto ed eventi.',
      'Possiamo organizzare servizi regolari e fatturare direttamente all’azienda.',
      'Contattaci per preparare una proposta.',
    ],
  },
}
