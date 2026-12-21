/**
 * Real recommendations from the company's Facebook page (VIANA Táxi Araújo), copied by the owner
 * on 2026-12-21. Text, name and date exactly as on Facebook.
 *
 * They are seeded with autorizado: false, so they do NOT appear on the site until the owner's
 * father has asked each person for permission and ticked the box in the admin.
 */
export type SeedTestemunho = {
  nome: string
  texto: string
  lingua: 'pt' | 'en' | 'de'
  data: string
}

export const seedTestemunhos: SeedTestemunho[] = [
  {
    nome: 'Katie Beagarie',
    texto:
      'Very helpful, responsive, attentive taxi’s with friendly service. Would very much recommend 😊',
    lingua: 'en',
    data: '2023-06-02',
  },
  {
    nome: 'Sarah Taylor',
    texto:
      'Fantastic service - safe, on time, beautiful clean cars and friendly drivers!  Highly recommend!',
    lingua: 'en',
    data: '2023-06-02',
  },
  {
    nome: 'Stephen Roszell',
    texto: 'These guys are the best! Reliable, honest, fast, funny.',
    lingua: 'en',
    data: '2023-06-01',
  },
  {
    nome: 'Michel Fernandes',
    texto:
      'Excelente empresa cm serviços d qualidade e confiança,já sou cliente d longa data,e em relação ao S.Araújo não a palavras para a descrição do bom ser humano q o define,já não é uma relação d cliente e empresário mas sim uma grande amizade,mt sucesso amigo Araújo abraço.',
    lingua: 'pt',
    data: '2023-06-01',
  },
  {
    nome: 'Berto E Tixa',
    texto: 'Melhor taxista de Viana do Castelo sem duvida !',
    lingua: 'pt',
    data: '2018-10-21',
  },
  {
    nome: 'Charlie Denton',
    texto:
      'Great service and excellent driver. Would recommend. Speaks perfect English and a good guy.',
    lingua: 'en',
    data: '2018-10-05',
  },
  {
    nome: 'Juzicka Eva',
    texto:
      'sehr freundlich, zuvorkommend und zuverlässig ... ein toller, liebenswerter mensch und chauffeur 👍',
    lingua: 'de',
    data: '2018-08-14',
  },
  {
    nome: 'Rami El-Zein',
    texto:
      'I have knows Alexandre for close to a year and he is a professional and meticulous driver and caring friend. I highly recommend that you book him for any taxi service that requires attention to details and we should all encourage entrepreneurs starting a new business.',
    lingua: 'en',
    data: '2018-08-13',
  },
]
