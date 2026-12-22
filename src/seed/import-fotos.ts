/**
 * Imports the company's own photos (real, taken by Alexandre Araújo) into the Fotos collection,
 * with descriptions in the six languages. Safe to run more than once: a file already imported
 * (same original name) is skipped.
 *
 *   node scripts/esconder-matriculas.mjs "C:/path/to/photos" fotos-para-importar
 *   FOTOS_DIR=fotos-para-importar npx payload run src/seed/import-fotos.ts
 *
 * Always import the output of esconder-matriculas.mjs (number plates covered in black), never the
 * original folder.
 *
 * Choices agreed with the owner (2026-12-21): photos of the previous (non-electric) fleet only
 * appear in the tourist-trips gallery, captioned as the previous fleet; photos of the family
 * home's surroundings, the old logo and a photo of the driver holding a phone are not imported.
 * A few tourist photos are shown on the home page; the electric Kia at Santa Luzia goes in
 * "Sobre nós". All of this can be changed in the admin afterwards.
 */
import { existsSync } from 'node:fs'
import path from 'node:path'

import { getPayload } from 'payload'

import config from '../payload.config'

const locales = ['pt', 'en', 'fr', 'it', 'de', 'es'] as const
type Locale = (typeof locales)[number]
type T = Record<Locale, string>

const FROTA_ANTERIOR: T = {
  pt: 'Viatura da frota anterior',
  en: 'Previous fleet vehicle',
  fr: 'Véhicule de l’ancienne flotte',
  it: 'Veicolo della flotta precedente',
  de: 'Fahrzeug der früheren Flotte',
  es: 'Vehículo de la flota anterior',
}

type Entry = {
  file: string
  alt: T
  turismo?: boolean
  frotaAnterior?: boolean
  /** Caption of its own, instead of the "previous fleet" one. */
  legenda?: T
  destaque?: boolean
  /** Focal point in % (x, y): where crops stay centred. */
  foco?: [number, number]
}

const FROTA_ANTERIOR_AO_FUNDO: T = {
  pt: 'Ao fundo, viaturas da frota anterior',
  en: 'Behind it, vehicles from the previous fleet',
  fr: 'Derrière, des véhicules de l’ancienne flotte',
  it: 'Dietro, veicoli della flotta precedente',
  de: 'Dahinter Fahrzeuge der früheren Flotte',
  es: 'Detrás, vehículos de la flota anterior',
}

const entries: Entry[] = [
  {
    file: 'sl.jpg',
    // The car is on the left: keep it whole in the portrait crop of "Sobre nós".
    foco: [4, 50],
    alt: {
      pt: 'Táxi Kia e-Niro 100% elétrico da Táxi Araújo em frente ao Santuário de Santa Luzia, em Viana do Castelo',
      en: 'Táxi Araújo’s 100% electric Kia e-Niro taxi in front of the Santa Luzia Sanctuary, Viana do Castelo',
      fr: 'Taxi Kia e-Niro 100 % électrique de Táxi Araújo devant le sanctuaire de Santa Luzia, à Viana do Castelo',
      it: 'Taxi Kia e-Niro 100% elettrico di Táxi Araújo davanti al Santuario di Santa Luzia, a Viana do Castelo',
      de: '100 % elektrisches Kia-e-Niro-Taxi von Táxi Araújo vor dem Heiligtum Santa Luzia in Viana do Castelo',
      es: 'Taxi Kia e-Niro 100 % eléctrico de Táxi Araújo frente al Santuario de Santa Luzia, en Viana do Castelo',
    },
  },
  {
    file: '3.jpg',
    // Only the Kia in front is electric; the VW and the car behind it are the previous fleet.
    legenda: FROTA_ANTERIOR_AO_FUNDO,
    alt: {
      pt: 'Três táxis da Táxi Araújo estacionados lado a lado; à frente, um Kia e-Niro 100% elétrico',
      en: 'Three Táxi Araújo taxis parked side by side, with a 100% electric Kia e-Niro in front',
      fr: 'Trois taxis de Táxi Araújo garés côte à côte, avec au premier plan un Kia e-Niro 100 % électrique',
      it: 'Tre taxi di Táxi Araújo parcheggiati uno accanto all’altro, con in primo piano una Kia e-Niro 100% elettrica',
      de: 'Drei Taxis von Táxi Araújo nebeneinander geparkt, vorne ein 100 % elektrischer Kia e-Niro',
      es: 'Tres taxis de Táxi Araújo aparcados uno junto a otro, con un Kia e-Niro 100 % eléctrico delante',
    },
  },
  {
    file: 'araujo.jpg',
    frotaAnterior: true,
    alt: {
      pt: 'Motorista da Táxi Araújo junto ao táxi, em frente ao Santuário de Santa Luzia',
      en: 'Táxi Araújo driver next to the taxi, in front of the Santa Luzia Sanctuary',
      fr: 'Chauffeur de Táxi Araújo à côté du taxi, devant le sanctuaire de Santa Luzia',
      it: 'Autista di Táxi Araújo accanto al taxi, davanti al Santuario di Santa Luzia',
      de: 'Fahrer von Táxi Araújo neben dem Taxi vor dem Heiligtum Santa Luzia',
      es: 'Conductor de Táxi Araújo junto al taxi, frente al Santuario de Santa Luzia',
    },
  },
  {
    file: 'afonsohenrique.jpg',
    turismo: true,
    alt: {
      pt: 'Estátua de D. Afonso Henriques, em Guimarães',
      en: 'Statue of Afonso Henriques, the first king of Portugal, in Guimarães',
      fr: 'Statue d’Alphonse Ier, premier roi du Portugal, à Guimarães',
      it: 'Statua di Alfonso I, primo re del Portogallo, a Guimarães',
      de: 'Statue von Afonso Henriques, dem ersten König Portugals, in Guimarães',
      es: 'Estatua de Alfonso Enríquez, primer rey de Portugal, en Guimarães',
    },
  },
  {
    file: 'castelo.jpg',
    turismo: true,
    alt: {
      pt: 'Fachada do Paço dos Duques de Bragança, em Guimarães',
      en: 'Front of the Palace of the Dukes of Braganza, Guimarães',
      fr: 'Façade du palais des ducs de Bragance, à Guimarães',
      it: 'Facciata del Palazzo dei Duchi di Braganza, a Guimarães',
      de: 'Fassade des Palasts der Herzöge von Braganza in Guimarães',
      es: 'Fachada del Palacio de los Duques de Braganza, en Guimarães',
    },
  },
  {
    file: 'castelo1.jpg',
    turismo: true,
    destaque: true,
    alt: {
      pt: 'Paço dos Duques de Bragança e as suas chaminés, em Guimarães, com visitantes no pátio',
      en: 'The Palace of the Dukes of Braganza and its chimneys, Guimarães, with visitors in the courtyard',
      fr: 'Le palais des ducs de Bragance et ses cheminées, à Guimarães, avec des visiteurs dans la cour',
      it: 'Il Palazzo dei Duchi di Braganza con i suoi camini, a Guimarães, con visitatori nel cortile',
      de: 'Der Palast der Herzöge von Braganza mit seinen Schornsteinen in Guimarães, Besucher im Hof',
      es: 'El Palacio de los Duques de Braganza y sus chimeneas, en Guimarães, con visitantes en el patio',
    },
  },
  {
    file: 'aveiro.jpg',
    turismo: true,
    destaque: true,
    alt: {
      pt: 'Casas às riscas coloridas e passeio na Costa Nova, em Ílhavo, perto de Aveiro',
      en: 'Colourful striped houses and promenade at Costa Nova, Ílhavo, near Aveiro',
      fr: 'Maisons à rayures colorées et promenade à Costa Nova, à Ílhavo, près d’Aveiro',
      it: 'Case a righe colorate e passeggiata a Costa Nova, a Ílhavo, vicino ad Aveiro',
      de: 'Bunt gestreifte Häuser und Promenade in Costa Nova, Ílhavo, bei Aveiro',
      es: 'Casas de rayas de colores y paseo en Costa Nova, en Ílhavo, cerca de Aveiro',
    },
  },
  {
    file: 'aveiro1.jpg',
    turismo: true,
    frotaAnterior: true,
    alt: {
      pt: 'Táxi da Táxi Araújo junto às palmeiras e às casas às riscas da Costa Nova',
      en: 'Táxi Araújo taxi by the palm trees and striped houses of Costa Nova',
      fr: 'Taxi de Táxi Araújo près des palmiers et des maisons à rayures de Costa Nova',
      it: 'Taxi di Táxi Araújo accanto alle palme e alle case a righe di Costa Nova',
      de: 'Taxi von Táxi Araújo bei den Palmen und gestreiften Häusern von Costa Nova',
      es: 'Taxi de Táxi Araújo junto a las palmeras y las casas de rayas de Costa Nova',
    },
  },
  {
    file: 'costanova.jpg',
    turismo: true,
    destaque: true,
    alt: {
      pt: 'Placa da Praia da Costa Nova junto ao passeio',
      en: 'Praia da Costa Nova beach sign by the promenade',
      fr: 'Panneau de la plage de Costa Nova près de la promenade',
      it: 'Cartello della spiaggia di Costa Nova lungo la passeggiata',
      de: 'Schild des Strandes Praia da Costa Nova an der Promenade',
      es: 'Cartel de la playa de Costa Nova junto al paseo',
    },
  },
  {
    file: 'fatima.jpg',
    turismo: true,
    destaque: true,
    alt: {
      pt: 'Recinto do Santuário de Fátima, com a Basílica ao fundo',
      en: 'The Sanctuary of Fátima, with the Basilica in the background',
      fr: 'L’esplanade du sanctuaire de Fátima, avec la basilique au fond',
      it: 'Il piazzale del Santuario di Fátima, con la Basilica sullo sfondo',
      de: 'Der Platz des Heiligtums von Fátima, im Hintergrund die Basilika',
      es: 'La explanada del Santuario de Fátima, con la Basílica al fondo',
    },
  },
  {
    file: 'guarda.png',
    turismo: true,
    destaque: true,
    alt: {
      pt: 'Letras gigantes "GUARDA" em frente à Sé da Guarda',
      en: 'Giant "GUARDA" letters in front of Guarda Cathedral',
      fr: 'Lettres géantes « GUARDA » devant la cathédrale de Guarda',
      it: 'Lettere giganti "GUARDA" davanti alla Cattedrale di Guarda',
      de: 'Riesige Buchstaben „GUARDA“ vor der Kathedrale von Guarda',
      es: 'Letras gigantes «GUARDA» frente a la catedral de Guarda',
    },
  },
  {
    file: 'regua.jpg',
    turismo: true,
    destaque: true,
    alt: {
      pt: 'Placa da estrada N108 a indicar Régua a 10 km, com o vale do Douro ao fundo',
      en: 'N108 road sign showing Régua 10 km, with the Douro valley behind',
      fr: 'Panneau de la route N108 indiquant Régua à 10 km, avec la vallée du Douro au fond',
      it: 'Cartello della strada N108 che indica Régua a 10 km, con la valle del Douro sullo sfondo',
      de: 'Schild der Straße N108 mit Régua 10 km, dahinter das Douro-Tal',
      es: 'Señal de la carretera N108 que indica Régua a 10 km, con el valle del Duero al fondo',
    },
  },
  {
    file: 'faro.jpg',
    turismo: true,
    alt: {
      pt: 'Três pessoas junto às letras gigantes de Faro, na marina',
      en: 'Three people by the giant Faro letters at the marina',
      fr: 'Trois personnes près des lettres géantes de Faro, à la marina',
      it: 'Tre persone accanto alle lettere giganti di Faro, al porto turistico',
      de: 'Drei Personen bei den riesigen Faro-Buchstaben am Jachthafen',
      es: 'Tres personas junto a las letras gigantes de Faro, en el puerto deportivo',
    },
  },
  {
    file: 'faro1.jpg',
    turismo: true,
    frotaAnterior: true,
    alt: {
      pt: 'Táxi da Táxi Araújo na marina de Faro',
      en: 'Táxi Araújo taxi at Faro marina',
      fr: 'Taxi de Táxi Araújo à la marina de Faro',
      it: 'Taxi di Táxi Araújo al porto turistico di Faro',
      de: 'Taxi von Táxi Araújo am Jachthafen von Faro',
      es: 'Taxi de Táxi Araújo en el puerto deportivo de Faro',
    },
  },
  {
    file: 'farol.jpg',
    turismo: true,
    frotaAnterior: true,
    alt: {
      pt: 'Táxi da Táxi Araújo junto ao Farol da Barra, em Ílhavo',
      en: 'Táxi Araújo taxi by the Barra Lighthouse, Ílhavo',
      fr: 'Taxi de Táxi Araújo près du phare de Barra, à Ílhavo',
      it: 'Taxi di Táxi Araújo accanto al faro di Barra, a Ílhavo',
      de: 'Taxi von Táxi Araújo am Leuchtturm von Barra in Ílhavo',
      es: 'Taxi de Táxi Araújo junto al faro de Barra, en Ílhavo',
    },
  },
  {
    file: 'marine.jpg',
    turismo: true,
    frotaAnterior: true,
    alt: {
      pt: 'Táxi da Táxi Araújo no cais, junto a um navio de cruzeiro',
      en: 'Táxi Araújo taxi on the quay next to a cruise ship',
      fr: 'Taxi de Táxi Araújo sur le quai, à côté d’un bateau de croisière',
      it: 'Taxi di Táxi Araújo sulla banchina, accanto a una nave da crociera',
      de: 'Taxi von Táxi Araújo am Kai neben einem Kreuzfahrtschiff',
      es: 'Taxi de Táxi Araújo en el muelle, junto a un crucero',
    },
  },
  {
    file: 'mosteiro.jpg',
    turismo: true,
    frotaAnterior: true,
    alt: {
      pt: 'Táxi da Táxi Araújo em frente ao Mosteiro de Alcobaça',
      en: 'Táxi Araújo taxi in front of Alcobaça Monastery',
      fr: 'Taxi de Táxi Araújo devant le monastère d’Alcobaça',
      it: 'Taxi di Táxi Araújo davanti al Monastero di Alcobaça',
      de: 'Taxi von Táxi Araújo vor dem Kloster Alcobaça',
      es: 'Taxi de Táxi Araújo frente al Monasterio de Alcobaça',
    },
  },
  {
    file: 'palaciodofreixo.jpg',
    turismo: true,
    frotaAnterior: true,
    alt: {
      pt: 'Táxi da Táxi Araújo à entrada do Pestana Palácio do Freixo, no Porto',
      en: 'Táxi Araújo taxi at the entrance of Pestana Palácio do Freixo, Porto',
      fr: 'Taxi de Táxi Araújo à l’entrée du Pestana Palácio do Freixo, à Porto',
      it: 'Taxi di Táxi Araújo all’ingresso del Pestana Palácio do Freixo, a Porto',
      de: 'Taxi von Táxi Araújo am Eingang des Pestana Palácio do Freixo in Porto',
      es: 'Taxi de Táxi Araújo en la entrada del Pestana Palácio do Freixo, en Oporto',
    },
  },
  {
    file: 'solardarede.jpg',
    turismo: true,
    frotaAnterior: true,
    alt: {
      pt: 'Táxi da Táxi Araújo à entrada do Solar da Rede, no Douro',
      en: 'Táxi Araújo taxi at the entrance of Solar da Rede, in the Douro',
      fr: 'Taxi de Táxi Araújo à l’entrée du Solar da Rede, dans le Douro',
      it: 'Taxi di Táxi Araújo all’ingresso del Solar da Rede, nel Douro',
      de: 'Taxi von Táxi Araújo am Eingang des Solar da Rede im Douro-Tal',
      es: 'Taxi de Táxi Araújo en la entrada del Solar da Rede, en el Duero',
    },
  },
  {
    file: 'turism.jpg',
    turismo: true,
    frotaAnterior: true,
    alt: {
      pt: 'Táxi da Táxi Araújo junto aos arcos de um aqueduto de pedra',
      en: 'Táxi Araújo taxi by the arches of a stone aqueduct',
      fr: 'Taxi de Táxi Araújo près des arches d’un aqueduc en pierre',
      it: 'Taxi di Táxi Araújo accanto agli archi di un acquedotto in pietra',
      de: 'Taxi von Táxi Araújo an den Bögen eines steinernen Aquädukts',
      es: 'Taxi de Táxi Araújo junto a los arcos de un acueducto de piedra',
    },
  },
]

/** "marine.webp" or "marine-1.webp" (a replaced file) both come from marine.jpg. */
const sameBase = (filename: string | null | undefined, base: string) =>
  Boolean(filename) && new RegExp(`^${base}(-\\d+)?$`).test(path.parse(filename!).name)

const dir = process.env.FOTOS_DIR
if (!dir) throw new Error('Set FOTOS_DIR to the folder with the photos.')

const payload = await getPayload({ config })

const turismo = (
  await payload.find({
    collection: 'servicos',
    where: { slug: { equals: 'viagens-turisticas' } },
    locale: 'pt',
    limit: 1,
  })
).docs[0]
if (!turismo) throw new Error('Service "viagens-turisticas" not found: run npm run seed first.')

let created = 0
for (const e of entries) {
  const filePath = path.join(dir, e.file)
  if (!existsSync(filePath)) {
    payload.logger.warn(`Missing file, skipped: ${e.file}`)
    continue
  }
  const base = path.parse(e.file).name
  const existing = await payload.find({
    collection: 'fotos',
    where: { filename: { like: `${base}` } },
    limit: 50,
  })
  if (existing.docs.some((d) => sameBase(d.filename, base))) {
    payload.logger.info(`Already imported: ${e.file}`)
    continue
  }

  const doc = await payload.create({
    collection: 'fotos',
    locale: 'pt',
    filePath,
    data: {
      alt: e.alt.pt,
      legenda: e.legenda?.pt ?? (e.frotaAnterior ? FROTA_ANTERIOR.pt : undefined),
      servico: e.turismo ? turismo.id : undefined,
      destaque: Boolean(e.destaque),
      credito: 'Alexandre Araújo',
      fotoReal: true,
      ...(e.foco ? { focalX: e.foco[0], focalY: e.foco[1] } : {}),
    },
  })
  for (const locale of locales.filter((l) => l !== 'pt')) {
    await payload.update({
      collection: 'fotos',
      id: doc.id,
      locale,
      data: {
        alt: e.alt[locale],
        legenda: e.legenda?.[locale] ?? (e.frotaAnterior ? FROTA_ANTERIOR[locale] : undefined),
      },
    })
  }
  created++
  payload.logger.info(`Imported: ${e.file}`)
}

// The tourist-trips page gets a main photo if it has none yet (a photo without the old fleet).
if (!turismo.fotoPrincipal) {
  const capa = await payload.find({
    collection: 'fotos',
    where: { filename: { like: 'aveiro' } },
    limit: 5,
  })
  const foto = capa.docs.find((d) => sameBase(d.filename, 'aveiro'))
  if (foto) {
    await payload.update({
      collection: 'servicos',
      id: turismo.id,
      data: { fotoPrincipal: foto.id },
    })
    payload.logger.info('Main photo of "Viagens turísticas": aveiro')
  }
}

// "Sobre nós" gets the electric Kia at Santa Luzia if it has none yet (its text says the fleet
// is 100% electric, so it must not show a previous-fleet car).
const definicoes = await payload.findGlobal({ slug: 'definicoes', depth: 0 })
if (!definicoes.sobreNos?.foto) {
  const res = await payload.find({ collection: 'fotos', where: { filename: { like: 'sl' } } })
  const foto = res.docs.find((d) => sameBase(d.filename, 'sl'))
  if (foto) {
    await payload.updateGlobal({
      slug: 'definicoes',
      data: { sobreNos: { ...definicoes.sobreNos, foto: foto.id } },
    })
    payload.logger.info('Photo of "Sobre nós": sl')
  }
}

payload.logger.info(`Photos imported: ${created}`)
process.exit(0)
