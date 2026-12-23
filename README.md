# Táxi Araújo: site

Site da Táxi Araújo (Viana do Castelo), em 6 línguas (PT-PT, EN, FR, IT, DE, ES), com painel de gestão para o dono mudar textos, fotos, serviços e tarifas sem ajuda técnica.

- **Next.js 16** (App Router, TypeScript) e **Payload CMS 3** na mesma aplicação.
- **next-intl** para as línguas e os endereços traduzidos.
- **Tailwind CSS v4**, com as cores e os tipos de letra de `brand_assets/`.
- Base de dados **SQLite** no PC e **Postgres** no Railway.

Guias para quem gere o site (em português simples):

- [docs/guia-admin.md](docs/guia-admin.md): como usar o painel.
- [docs/whatsapp-business.md](docs/whatsapp-business.md): como preparar o WhatsApp Business.

As regras do projeto (sem morada da rua, sem fotos feitas com IA, sem alegações ambientais genéricas…) estão em [CLAUDE.md](CLAUDE.md).

---

## 1. Trabalhar no PC

Precisa de **Node 24** (ver `engines` em `package.json`).

```bash
npm install
cp .env.example .env      # e preencher PAYLOAD_SECRET (as instruções estão no ficheiro)
npm run seed              # conteúdo inicial: serviços, textos, testemunhos (escondidos)
npm run dev               # http://localhost:3000 e http://localhost:3000/admin
```

Na primeira visita a `/admin`, crie a conta de administrador. Depois ative o código de verificação (2FA) com uma aplicação de autenticação.

### Fotos

As fotos originais nunca entram no Git. Para as importar:

```bash
# 1. Esconder as matrículas (tapa zonas fixas com um retângulo preto; não é IA)
node scripts/esconder-matriculas.mjs "C:/caminho/para/as/fotos" fotos-para-importar
# 2. Importar com as descrições nas 6 línguas (pode correr mais de uma vez: não duplica)
FOTOS_DIR=fotos-para-importar npx payload run src/seed/import-fotos.ts
```

### Comandos

| Comando                                                     | Para quê                                                  |
| ----------------------------------------------------------- | --------------------------------------------------------- |
| `npm run dev`                                               | Servidor de desenvolvimento                               |
| `npm run build` / `npm start`                               | Versão de produção                                        |
| `npm run lint`, `npm run typecheck`, `npm run format:check` | Verificações antes de cada commit                         |
| `npm run a11y`                                              | Testes de acessibilidade (axe) nas várias línguas         |
| `npm run seed`                                              | Conteúdo inicial                                          |
| `npm run generate:types`                                    | Atualizar `src/payload-types.ts` depois de mudar coleções |
| `npm run generate:importmap`                                | Atualizar o mapa de componentes do painel                 |
| `node scripts/screenshot.mjs <página>`                      | Capturas a 375 e 1440 px                                  |
| `node scripts/keyboard-check.mjs`                           | Ordem do Tab, menus, ligação para saltar ao conteúdo      |

### Onde está cada coisa

| Pasta                              | Conteúdo                                                                        |
| ---------------------------------- | ------------------------------------------------------------------------------- |
| `src/app/(frontend)/[locale]/`     | Páginas públicas                                                                |
| `src/app/(payload)/`               | Painel e API (gerado pelo Payload: não editar à mão)                            |
| `src/collections/`, `src/globals/` | Estrutura do conteúdo no painel                                                 |
| `src/i18n/`                        | Línguas, endereços traduzidos (`routing.ts`) e textos fixos (`messages/*.json`) |
| `src/content/legal/`               | Política de privacidade e declaração de acessibilidade (6 línguas)              |
| `src/migrations/`                  | Migrações da base de dados de produção                                          |
| `src/seed/`                        | Scripts de conteúdo inicial e importação de fotos                               |
| `brand_assets/`                    | Logótipos, cores e tipos de letra (copiados para `public/brand/` ao arrancar)   |

### Mudar a estrutura do conteúdo

No PC, o SQLite atualiza-se sozinho. Para a produção é preciso uma migração:

```bash
# depois de mudar src/collections ou src/globals:
npm run generate:types
npm run generate:importmap
DATABASE_URL=postgresql://x:x@127.0.0.1:1/x npm run payload migrate:create nome-da-mudanca
```

O `migrate:create` não precisa de ligação à base de dados: compara com a migração anterior. Faça commit da migração. O site aplica-a sozinho quando arranca em produção (`prodMigrations` em `src/payload.config.ts`).

---

## 2. Publicar no Railway

> Ainda não está publicado. Estes passos são para quando o dono der autorização.

### Criar os serviços (uma vez)

1. Crie um projeto no Railway na região **EU West (Amsterdão)**: a política de privacidade diz que os dados ficam na União Europeia.
2. Adicione uma base de dados **Postgres**.
3. Adicione um **Storage Bucket**, para as fotos. Sem ele, as fotos enviadas perdem-se a cada deploy.
4. Adicione o serviço do site a partir do GitHub (este repositório). Em **Settings → Source**, escolha o branch onde está o site Next.js. O `railway.json` já define o build e o arranque; as migrações correm quando o site arranca.
5. Em **Settings → Networking**, carregue em **Generate Domain** para ter um endereço `….up.railway.app` de teste.

No Railway, o build não tem acesso à base de dados (a rede privada só existe com o site a correr). Por isso o `railway.json` faz o build com `SKIP_DB_AT_BUILD=1`: as páginas não são geradas no build, mas na primeira visita, e ficam guardadas em cache. Quando alguém grava no painel, a cache é renovada.

### Variáveis do serviço do site

| Variável                                                                            | Valor                                                |
| ----------------------------------------------------------------------------------- | ---------------------------------------------------- |
| `DATABASE_URL`                                                                      | Referência ao Postgres: `${{Postgres.DATABASE_URL}}` |
| `PAYLOAD_SECRET`                                                                    | Texto aleatório longo (ver `.env.example`)           |
| `NEXT_PUBLIC_SITE_URL`                                                              | `https://taxiaraujo.com`                             |
| `S3_BUCKET`, `S3_ENDPOINT`, `S3_REGION`, `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY` | Do separador "Credentials" do bucket                 |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`                     | Email da Hostinger (ver `.env.example`)              |

As palavras-passe só vão para as variáveis do Railway ou para o `.env`: nunca para o código, nunca para um chat. **Não** defina `TOTP_DISABLED` no Railway.

### Carregar o conteúdo pela primeira vez (a partir do PC)

Use o endereço **público** do Postgres (`DATABASE_PUBLIC_URL`, no separador "Variables" do Postgres) e as variáveis `S3_*` do bucket. Assim as fotos vão diretamente para o bucket. Num terminal PowerShell:

```powershell
$env:DATABASE_URL = "<DATABASE_PUBLIC_URL>"
$env:PAYLOAD_SECRET = "<o mesmo do Railway>"
$env:S3_BUCKET = "..."; $env:S3_ENDPOINT = "..."; $env:S3_REGION = "auto"
$env:S3_ACCESS_KEY_ID = "..."; $env:S3_SECRET_ACCESS_KEY = "..."

npm run payload migrate      # cria as tabelas (normalmente o site já o fez ao arrancar)
npm run seed                 # serviços, textos e testemunhos
$env:FOTOS_DIR = "fotos-para-importar"; npx payload run src/seed/import-fotos.ts
```

Feche o terminal no fim: as variáveis desaparecem com ele. Depois carregue em **Restart** no serviço do site, no Railway: o conteúdo carregado a partir do PC não renova a cache das páginas que já tenham sido abertas. Por fim, em `https://taxiaraujo.com/admin`:

1. Crie a conta de administrador e ative o 2FA.
2. Em **Testemunhos**, assinale "Autorizado a publicar" nos testemunhos que o dono autorizou. O seed cria-os todos escondidos.
3. Apague as contas de teste que tenham passado do PC.

### Domínio

Hoje `taxiaraujo.com` aponta para o GitHub Pages (ficheiro `CNAME`). Para mudar para o Railway, adicione o domínio no serviço do site e troque os registos DNS pelos que o Railway indicar.

### Depois de publicar

- Envie `https://taxiaraujo.com/sitemap.xml` na Google Search Console.
- Faça um pedido de teste no formulário e confirme que o email chega.
- Os pedidos de contacto com mais de 12 meses são apagados automaticamente sempre que entra um pedido novo, como diz a política de privacidade.
