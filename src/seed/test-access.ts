/**
 * Checks who can do what (Admin / Editora / visitor, with and without the 2FA code).
 *
 *   npm run test:access
 *
 * Creates two temporary accounts and one temporary contact request, runs the checks with
 * access control switched on (overrideAccess: false), then deletes everything it created.
 */
import { randomBytes } from 'node:crypto'
import { getPayload, type PayloadRequest } from 'payload'

import config from '../payload.config'

const payload = await getPayload({ config })

type User = NonNullable<PayloadRequest['user']>
let failures = 0
const check = (label: string, ok: boolean) => {
  if (!ok) failures++
  console.log(`${ok ? 'OK  ' : 'FAIL'}  ${label}`)
}
/** true if the call was refused (Forbidden / not allowed). */
const refused = async (fn: () => Promise<unknown>) => {
  try {
    await fn()
    return false
  } catch (error) {
    return (error as { status?: number }).status === 403
  }
}

const stamp = randomBytes(4).toString('hex')
const password = randomBytes(18).toString('base64url')
const created = {
  users: [] as (number | string)[],
  pedidos: [] as (number | string)[],
  testemunhos: [] as (number | string)[],
}

const makeUser = async (role: 'admin' | 'editora') => {
  const doc = await payload.create({
    collection: 'users',
    data: { name: `Teste ${role}`, email: `teste-${role}-${stamp}@example.com`, password, role },
  })
  created.users.push(doc.id)
  return doc
}

// If the database has no account yet, the first one would be forced to Admin; make sure
// the test accounts are not the first.
const before = await payload.count({ collection: 'users' })

try {
  const adminDoc = await makeUser('admin')
  const editoraDoc = await makeUser('editora')
  if (before.totalDocs === 0) {
    check('primeira conta criada fica Admin', adminDoc.role === 'admin')
  }

  /** As the 2FA plugin sees a user: after the code (strategy "totp") or before it. */
  const as = (doc: typeof adminDoc, verified: boolean): User =>
    ({
      ...doc,
      collection: 'users',
      _strategy: verified ? 'totp' : 'local-jwt',
      hasTotp: verified,
    }) as unknown as User
  const admin = as(adminDoc, true)
  const editora = as(editoraDoc, true)
  const editoraSem2fa = as(editoraDoc, false)

  const pedido = await payload.create({
    collection: 'pedidos-contacto',
    data: { nome: 'Cliente teste', email: 'cliente@example.com', lingua: 'fr', estado: 'novo' },
  })
  created.pedidos.push(pedido.id)
  const santiago = (
    await payload.find({
      collection: 'servicos',
      where: { slug: { equals: 'caminho-de-santiago' } },
      limit: 1,
    })
  ).docs[0]

  console.log('\nVisitante (sem login)')
  const pub = await payload.find({ collection: 'servicos', overrideAccess: false })
  check('vê os serviços', pub.totalDocs >= 7)
  check(
    'vê as definições',
    !(await refused(() => payload.findGlobal({ slug: 'definicoes', overrideAccess: false }))),
  )
  check(
    'não vê pedidos de contacto',
    await refused(() => payload.find({ collection: 'pedidos-contacto', overrideAccess: false })),
  )
  check(
    'não vê utilizadores',
    await refused(() => payload.find({ collection: 'users', overrideAccess: false })),
  )
  check(
    'não cria serviços',
    await refused(() =>
      payload.create({
        collection: 'servicos',
        overrideAccess: false,
        data: { titulo: 'x', resumo: 'x', icone: 'carro', ordem: 99 },
      }),
    ),
  )
  check(
    'não cria pedidos pela API (só o formulário do site)',
    await refused(() =>
      payload.create({
        collection: 'pedidos-contacto',
        overrideAccess: false,
        data: { nome: 'x', estado: 'novo' },
      }),
    ),
  )

  const testemunho = await payload.create({
    collection: 'testemunhos',
    data: {
      nome: `Teste ${stamp}`,
      texto: 'x',
      lingua: 'pt',
      data: '2026-01-01',
      autorizado: false,
    },
  })
  created.testemunhos.push(testemunho.id)
  const publicTestemunhos = await payload.find({
    collection: 'testemunhos',
    overrideAccess: false,
    where: { id: { equals: testemunho.id } },
  })
  check('não vê testemunhos sem autorização', publicTestemunhos.totalDocs === 0)

  console.log('\nEditora sem o código 2FA')
  check(
    'não vê pedidos de contacto',
    await refused(() =>
      payload.find({ collection: 'pedidos-contacto', overrideAccess: false, user: editoraSem2fa }),
    ),
  )
  check(
    'não edita serviços',
    await refused(() =>
      payload.update({
        collection: 'servicos',
        id: santiago.id,
        overrideAccess: false,
        user: editoraSem2fa,
        data: { ordem: santiago.ordem },
      }),
    ),
  )

  console.log('\nEditora com o código 2FA')
  check(
    'edita serviços',
    !(await refused(() =>
      payload.update({
        collection: 'servicos',
        id: santiago.id,
        overrideAccess: false,
        user: editora,
        data: { ordem: santiago.ordem },
      }),
    )),
  )
  check(
    'edita definições',
    !(await refused(() =>
      payload.updateGlobal({
        slug: 'definicoes',
        overrideAccess: false,
        user: editora,
        data: { email: 'booking@taxiaraujo.com' },
      }),
    )),
  )
  const usersSeen = await payload.find({
    collection: 'users',
    overrideAccess: false,
    user: editora,
  })
  check(
    'só vê a própria conta',
    usersSeen.totalDocs === 1 && usersSeen.docs[0].id === editoraDoc.id,
  )
  check(
    'não cria contas',
    await refused(() =>
      payload.create({
        collection: 'users',
        overrideAccess: false,
        user: editora,
        data: { name: 'x', email: `x-${stamp}@example.com`, password, role: 'admin' },
      }),
    ),
  )
  check(
    'não edita a conta do Admin',
    await refused(() =>
      payload.update({
        collection: 'users',
        id: adminDoc.id,
        overrideAccess: false,
        user: editora,
        data: { name: 'x' },
      }),
    ),
  )
  const self = await payload.update({
    collection: 'users',
    id: editoraDoc.id,
    overrideAccess: false,
    user: editora,
    data: { role: 'admin' },
  })
  check('não se promove a Admin', self.role === 'editora')
  const pedidoEditado = await payload.update({
    collection: 'pedidos-contacto',
    id: pedido.id,
    overrideAccess: false,
    user: editora,
    data: { estado: 'respondido', nome: 'Outro nome' },
  })
  check('muda o estado do pedido', pedidoEditado.estado === 'respondido')
  check('não altera os dados do cliente', pedidoEditado.nome === 'Cliente teste')
  check(
    'não apaga pedidos',
    await refused(() =>
      payload.delete({
        collection: 'pedidos-contacto',
        id: pedido.id,
        overrideAccess: false,
        user: editora,
      }),
    ),
  )

  const editoraTestemunhos = await payload.find({
    collection: 'testemunhos',
    overrideAccess: false,
    user: editora,
    where: { id: { equals: testemunho.id } },
  })
  check('vê testemunhos por autorizar no painel', editoraTestemunhos.totalDocs === 1)

  console.log('\nAdmin com o código 2FA')
  const allUsers = await payload.find({ collection: 'users', overrideAccess: false, user: admin })
  check('vê todas as contas', allUsers.totalDocs >= 2)
  const promoted = await payload.update({
    collection: 'users',
    id: editoraDoc.id,
    overrideAccess: false,
    user: admin,
    data: { role: 'admin' },
  })
  check('muda o papel de outra conta', promoted.role === 'admin')
  check(
    'apaga pedidos',
    !(await refused(() =>
      payload.delete({
        collection: 'pedidos-contacto',
        id: pedido.id,
        overrideAccess: false,
        user: admin,
      }),
    )),
  )
  created.pedidos = []
} finally {
  for (const id of created.pedidos) await payload.delete({ collection: 'pedidos-contacto', id })
  for (const id of created.testemunhos) await payload.delete({ collection: 'testemunhos', id })
  for (const id of created.users) await payload.delete({ collection: 'users', id })
}

console.log(
  failures ? `\n${failures} verificação(ões) falharam.` : '\nTodas as verificações passaram.',
)
process.exit(failures ? 1 : 0)
