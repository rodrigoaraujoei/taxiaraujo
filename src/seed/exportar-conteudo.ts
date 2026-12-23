/**
 * Writes conteudo-para-o-painel.html: every piece of content of the local database, field by
 * field and in the six languages, with a "Copiar" button on each value. Used to type the content
 * into another admin (e.g. production) by hand.
 *
 *   npx payload run src/seed/exportar-conteudo.ts
 *
 * Reads only; writes nothing to the database. The output file is git-ignored.
 */
import { readdirSync, writeFileSync } from 'node:fs'
import path from 'node:path'

import { getPayload } from 'payload'

import config from '../payload.config'

const locales = ['pt', 'en', 'fr', 'it', 'de', 'es'] as const
type Locale = (typeof locales)[number]
const localeName: Record<Locale, string> = {
  pt: 'Português',
  en: 'English',
  fr: 'Français',
  it: 'Italiano',
  de: 'Deutsch',
  es: 'Español',
}

const payload = await getPayload({ config })

const esc = (s: unknown) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

/** Plain text of a Lexical rich text value: one line per paragraph (pasting makes each a paragraph). */
type LexicalNode = { text?: string; children?: LexicalNode[] }
const lexicalText = (value: unknown): string => {
  const root = (value as { root?: LexicalNode } | null)?.root
  if (!root?.children) return ''
  const textOf = (n: LexicalNode): string =>
    n.text ?? (n.children ? n.children.map(textOf).join('') : '')
  return root.children.map(textOf).join('\n')
}

let fieldId = 0
/** One value with a copy button. Empty values are shown as "(vazio)". */
const value = (v: unknown) => {
  const text = v === null || v === undefined ? '' : String(v)
  if (!text.trim()) return '<span class="empty">(vazio, deixe em branco)</span>'
  const id = `v${fieldId++}`
  return `<div class="val"><pre id="${id}">${esc(text)}</pre><button type="button" data-copy="${id}">Copiar</button></div>`
}
const row = (label: string, v: unknown, hint = '') =>
  `<tr><th scope="row">${esc(label)}${hint ? `<span class="hint">${esc(hint)}</span>` : ''}</th><td>${value(v)}</td></tr>`
const plain = (label: string, text: string) =>
  `<tr><th scope="row">${esc(label)}</th><td>${esc(text)}</td></tr>`
const yes = (b: unknown) => (b ? 'Sim, marcar' : 'Não marcar')

/** A localized field: one sub-table with the six languages. */
const localizedRows = (label: string, byLocale: Record<Locale, unknown>, hint = '') =>
  `<tr><th scope="row">${esc(label)}${hint ? `<span class="hint">${esc(hint)}</span>` : ''}</th><td><table class="langs">${locales
    .map((l) => `<tr><th scope="row">${localeName[l]}</th><td>${value(byLocale[l])}</td></tr>`)
    .join('')}</table></td></tr>`

const perLocale = async <T>(fn: (l: Locale) => Promise<T>) => {
  const out = {} as Record<Locale, T>
  for (const l of locales) out[l] = await fn(l)
  return out
}

// ---- Photos (first: services and "Sobre nós" pick them) ----
const fotosPt = (
  await payload.find({ collection: 'fotos', locale: 'pt', limit: 500, depth: 0, sort: 'id' })
).docs
const fotoName = new Map<number | string, string>()
for (const f of fotosPt) fotoName.set(f.id, f.filename ?? `foto ${f.id}`)
/** The photo files ready to upload (plates already covered). */
const ready = readdirSync(path.resolve('fotos-para-importar'))
const readyFile = (base: string) =>
  ready.find((f) => path.parse(f).name === base) ?? `${base} (ficheiro não encontrado)`
const originalName = (filename?: string | null) =>
  filename ? filename.replace(/\.webp$/i, '').replace(/-\d+$/, '') : ''

const servicosPt = (
  await payload.find({ collection: 'servicos', locale: 'pt', limit: 100, depth: 0, sort: 'ordem' })
).docs
const servicoTitulo = new Map<number | string, string>()
for (const s of servicosPt) servicoTitulo.set(s.id, s.titulo)
const relName = (v: unknown, map: Map<number | string, string>) => {
  if (v === null || v === undefined) return ''
  const id = typeof v === 'object' ? (v as { id: number }).id : (v as number)
  return map.get(id) ?? ''
}

const fotoSections: string[] = []
for (const f of fotosPt) {
  const byLocale = await perLocale(async (l) =>
    payload.findByID({ collection: 'fotos', id: f.id, locale: l, depth: 0 }),
  )
  const file = originalName(f.filename)
  fotoSections.push(`<section class="item"><h3>Foto: ${esc(file)}</h3><table>
    ${plain('Ficheiro a carregar', `fotos-para-importar\\${readyFile(file)}`)}
    ${localizedRows('Descrição da foto (texto alternativo)', {
      pt: byLocale.pt.alt,
      en: byLocale.en.alt,
      fr: byLocale.fr.alt,
      it: byLocale.it.alt,
      de: byLocale.de.alt,
      es: byLocale.es.alt,
    })}
    ${localizedRows('Legenda (opcional)', {
      pt: byLocale.pt.legenda,
      en: byLocale.en.legenda,
      fr: byLocale.fr.legenda,
      it: byLocale.it.legenda,
      de: byLocale.de.legenda,
      es: byLocale.es.legenda,
    })}
    ${plain('Serviço', relName(f.servico, servicoTitulo) || '(nenhum)')}
    ${plain('Mostrar na página inicial', yes(f.destaque))}
    ${row('Crédito (quem tirou a foto)', f.credito)}
    ${plain('Confirmo que é uma foto real…', yes(f.fotoReal))}
    ${
      f.focalX !== null && f.focalX !== undefined && (f.focalX !== 50 || f.focalY !== 50)
        ? plain(
            'Ponto de foco',
            `${Math.round(f.focalX)}% da esquerda, ${Math.round(f.focalY ?? 50)}% do topo (clique nesse ponto da foto, em "Editar imagem")`,
          )
        : ''
    }
  </table></section>`)
}

// ---- Services ----
const servicoSections: string[] = []
for (const s of servicosPt) {
  const byLocale = await perLocale(async (l) =>
    payload.findByID({ collection: 'servicos', id: s.id, locale: l, depth: 0 }),
  )
  const pick = <K extends keyof (typeof byLocale)['pt']>(k: K, map?: (v: unknown) => unknown) =>
    Object.fromEntries(
      locales.map((l) => [l, map ? map(byLocale[l][k]) : byLocale[l][k]]),
    ) as Record<Locale, unknown>
  servicoSections.push(`<section class="item"><h3>Serviço: ${esc(s.titulo)}</h3><table>
    ${localizedRows('Título', pick('titulo'))}
    ${localizedRows('Endereço da página (slug)', pick('slug'))}
    ${localizedRows('Resumo', pick('resumo'))}
    ${localizedRows('Texto completo', pick('texto', lexicalText), 'Cole tudo de uma vez: cada linha passa a ser um parágrafo.')}
    ${localizedRows('Mensagem WhatsApp pré-escrita', pick('mensagemWhatsapp'))}
    ${plain('Ícone', String(s.icone ?? ''))}
    ${row('Ordem', s.ordem)}
    ${plain('Foto principal', relName(s.fotoPrincipal, fotoName) ? `"Escolher entre os existentes": ${originalName(relName(s.fotoPrincipal, fotoName))}` : '(nenhuma)')}
    ${plain('Destacar na página inicial', yes(s.destaque))}
    ${plain('Texto confirmado pela empresa', yes(s.revisto))}
  </table></section>`)
}

// ---- Contactos e definições ----
const def = await perLocale(async (l) =>
  payload.findGlobal({ slug: 'definicoes', locale: l, depth: 0 }),
)
const defPt = def.pt
const defSection = `<section class="item"><h3>Contactos e definições</h3><table>
  ${row('Telefone (como aparece)', defPt.telefone)}
  ${row('Telefone internacional', defPt.telefoneInternacional)}
  ${row('Número de WhatsApp', defPt.whatsapp)}
  ${row('Email', defPt.email)}
  ${localizedRows('Horário', Object.fromEntries(locales.map((l) => [l, def[l].horario])) as Record<Locale, unknown>)}
  ${localizedRows('Localização', Object.fromEntries(locales.map((l) => [l, def[l].morada])) as Record<Locale, unknown>, 'Só a cidade. Nunca a rua.')}
  ${plain('Línguas em que atendemos', (defPt.linguasFaladas ?? []).map((l) => localeName[l as Locale] ?? l).join(', '))}
  ${localizedRows('Sobre nós: Título', Object.fromEntries(locales.map((l) => [l, def[l].sobreNos?.titulo])) as Record<Locale, unknown>)}
  ${localizedRows('Sobre nós: Texto', Object.fromEntries(locales.map((l) => [l, def[l].sobreNos?.texto])) as Record<Locale, unknown>, 'Os ** à volta de uma expressão põem-na a negrito.')}
  ${plain('Sobre nós: Foto', relName(defPt.sobreNos?.foto, fotoName) ? `"Escolher entre os existentes": ${originalName(relName(defPt.sobreNos?.foto, fotoName))}` : '(nenhuma)')}
  ${row('Facebook: % que recomendam', defPt.facebookAvaliacao?.percentagem)}
  ${row('Facebook: Número de críticas', defPt.facebookAvaliacao?.total)}
  ${plain('Facebook: Verificado em', defPt.facebookAvaliacao?.verificadoEm ? new Date(defPt.facebookAvaliacao.verificadoEm).toLocaleDateString('pt-PT') : '')}
  ${row('Redes: Facebook', defPt.redes?.facebook)}
  ${row('Redes: Instagram', defPt.redes?.instagram)}
</table></section>`

// ---- Frota ----
const frota = await perLocale(async (l) =>
  payload.findGlobal({ slug: 'frota', locale: l, depth: 0 }),
)
const frotaSection = `<section class="item"><h3>Frota 100% elétrica</h3><table>
  ${row('Número de veículos 100% elétricos', frota.pt.veiculosEletricos)}
  ${(frota.pt.veiculos ?? [])
    .map(
      (v, i) =>
        `${row(`Modelo ${i + 1}: Modelo`, v.modelo)}${row(`Modelo ${i + 1}: Lugares para passageiros`, v.lugares)}`,
    )
    .join('')}
  ${(frota.pt.numeros ?? [])
    .map(
      (n, i) =>
        `${localizedRows(`Número ${i + 1}: O que é`, Object.fromEntries(locales.map((l) => [l, frota[l].numeros?.[i]?.rotulo])) as Record<Locale, unknown>)}${row(`Número ${i + 1}: Valor`, n.valor)}${row(`Número ${i + 1}: Fonte`, n.fonte)}${plain(`Número ${i + 1}: Data`, n.dataFonte ? new Date(n.dataFonte).toLocaleDateString('pt-PT') : '')}`,
    )
    .join('')}
</table></section>`

// ---- Testemunhos ----
const testemunhos = (
  await payload.find({ collection: 'testemunhos', limit: 200, depth: 0, sort: 'id' })
).docs
const testSections = testemunhos.map(
  (t) => `<section class="item"><h3>Testemunho: ${esc(t.nome)}</h3><table>
    ${row('Nome do cliente', t.nome)}
    ${row('Testemunho', t.texto)}
    ${plain('Língua do testemunho', localeName[t.lingua as Locale] ?? String(t.lingua ?? ''))}
    ${plain('Data', t.data ? new Date(t.data).toLocaleDateString('pt-PT') : '')}
    ${row('Onde foi escrito (opcional)', t.origem)}
    ${row('Nome a mostrar no site (opcional)', t.nomePublico)}
    ${plain('Tenho autorização do cliente para publicar', yes(t.autorizado))}
  </table></section>`,
)

// ---- Tarifas ----
const tarifas = (await payload.find({ collection: 'tarifas', limit: 200, depth: 0 })).docs

const toc = [
  ['fotos', `1. Fotos (${fotoSections.length})`],
  ['servicos', `2. Serviços (${servicoSections.length})`],
  ['definicoes', '3. Contactos e definições'],
  ['frota', '4. Frota 100% elétrica'],
  ['testemunhos', `5. Testemunhos (${testSections.length})`],
]

const html = `<!DOCTYPE html>
<html lang="pt-PT">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Conteúdo para o painel · Táxi Araújo</title>
<style>
  :root { --ink: #342e2c; --soft: #6b625e; --line: #e4dedb; --mist: #f5f2f0; --brand: #1b7a99; }
  * { box-sizing: border-box; }
  body { margin: 0; font: 16px/1.6 system-ui, sans-serif; color: var(--ink); background: #fff; }
  header, main { max-width: 1100px; margin: 0 auto; padding: 24px; }
  h1 { font-size: 2rem; line-height: 1.2; margin: 0 0 8px; }
  h2 { font-size: 1.5rem; margin: 48px 0 8px; padding-top: 16px; border-top: 2px solid var(--ink); }
  h3 { font-size: 1.125rem; margin: 0 0 12px; }
  .steps { background: var(--mist); padding: 16px 24px; border-radius: 16px; }
  nav ul { columns: 2; list-style: none; padding: 0; }
  a { color: var(--brand); }
  .item { border: 1px solid var(--line); border-radius: 16px; padding: 16px; margin: 16px 0; }
  table { width: 100%; border-collapse: collapse; }
  th, td { text-align: left; vertical-align: top; padding: 8px; border-top: 1px solid var(--line); }
  th { width: 240px; font-weight: 600; }
  table.langs th { width: 110px; font-weight: 500; color: var(--soft); }
  .hint { display: block; font-weight: 400; font-size: 0.875rem; color: var(--soft); }
  .val { display: flex; gap: 12px; align-items: flex-start; }
  pre { flex: 1; margin: 0; white-space: pre-wrap; font: inherit; }
  .empty { color: var(--soft); font-style: italic; }
  button { flex: none; min-height: 36px; padding: 4px 14px; border: 1px solid var(--ink); border-radius: 8px; background: #fff; color: var(--ink); font: inherit; font-size: 0.875rem; cursor: pointer; }
  button:hover { background: var(--mist); }
  button:focus-visible { outline: 3px solid var(--brand); outline-offset: 2px; }
  button.done { background: var(--ink); color: #fff; }
  @media (max-width: 700px) { th { width: auto; display: block; border: 0; padding-bottom: 0; } td { display: block; border: 0; } nav ul { columns: 1; } }
</style>
</head>
<body>
<header>
  <h1>Conteúdo para o painel</h1>
  <p>Tudo o que está no site do PC, campo a campo, para passar para o painel de produção. Gerado a ${new Date().toLocaleString('pt-PT')}.</p>
  <div class="steps">
    <p><strong>Como usar</strong></p>
    <ol>
      <li>Siga a ordem abaixo: as fotos primeiro, porque os serviços e o "Sobre nós" escolhem uma foto já carregada.</li>
      <li>Em cada item, preencha primeiro a versão <strong>Português</strong> e carregue em <strong>Guardar</strong>.</li>
      <li>Depois mude <strong>Local</strong>, no topo direito do painel, para cada uma das outras línguas, cole os textos dessa língua e guarde outra vez.</li>
      <li>Os campos sem língua (ordem, ícone, caixas de seleção, foto) só se preenchem uma vez.</li>
      <li>As fotos estão em <code>C:\\Users\\rodri\\Desktop\\Projetos\\Claude\\taxiaraujo\\fotos-para-importar</code>, já com as matrículas tapadas.</li>
    </ol>
  </div>
  <nav aria-label="Secções"><ul>${toc.map(([id, label]) => `<li><a href="#${id}">${esc(label)}</a></li>`).join('')}</ul></nav>
</header>
<main>
  <h2 id="fotos">1. Fotos</h2>
  <p>Em <strong>Fotos → Criar novo</strong>: arraste o ficheiro, preencha e guarde em Português; depois as outras línguas.</p>
  ${fotoSections.join('\n')}
  <h2 id="servicos">2. Serviços</h2>
  <p>Em <strong>Serviços → Criar novo</strong>.</p>
  ${servicoSections.join('\n')}
  <h2 id="definicoes">3. Contactos e definições</h2>
  <p>Em <strong>Configuração → Contactos e definições</strong>.</p>
  ${defSection}
  <h2 id="frota">4. Frota 100% elétrica</h2>
  <p>Em <strong>Configuração → Frota 100% elétrica</strong>.</p>
  ${frotaSection}
  <h2 id="testemunhos">5. Testemunhos</h2>
  <p>Em <strong>Testemunhos → Criar novo</strong>.</p>
  ${testSections.join('\n')}
  ${tarifas.length ? `<h2>6. Tarifas</h2><p>Há ${tarifas.length} tarifas no PC: veja-as no painel local.</p>` : ''}
</main>
<script>
  document.addEventListener('click', async (e) => {
    const b = e.target.closest('button[data-copy]')
    if (!b) return
    const text = document.getElementById(b.dataset.copy).textContent
    try { await navigator.clipboard.writeText(text) } catch {
      const r = document.createRange(); r.selectNodeContents(document.getElementById(b.dataset.copy))
      const s = getSelection(); s.removeAllRanges(); s.addRange(r); document.execCommand('copy'); s.removeAllRanges()
    }
    b.textContent = 'Copiado'; b.classList.add('done')
  })
</script>
</body>
</html>
`

const out = path.resolve('conteudo-para-o-painel.html')
writeFileSync(out, html)
payload.logger.info(`Escrito: ${out}`)
process.exit(0)
