import type { Config, Plugin } from 'payload'

/**
 * Payload's Portuguese is Brazilian ("Salvar", "Senha", "arquivo"). These are the strings the
 * Editora sees most often, in European Portuguese. Everything else falls back to Payload's.
 */
const payloadPT = {
  authentication: {
    accountOfCurrentUser: 'A minha conta',
    beginCreateFirstUser:
      'Para começar, crie a primeira conta. Esta conta fica com o papel de Admin.',
    changePassword: 'Mudar a palavra-passe',
    confirmPassword: 'Confirmar a palavra-passe',
    forceUnlock: 'Desbloquear',
    forgotPassword: 'Esqueci-me da palavra-passe',
    forgotPasswordQuestion: 'Esqueceu-se da palavra-passe?',
    loggedOutInactivity: 'A sessão terminou por estar inativa.',
    newPassword: 'Nova palavra-passe',
    resetPassword: 'Repor a palavra-passe',
    resetYourPassword: 'Repor a sua palavra-passe',
    youAreInactive:
      'Não usa o painel há algum tempo e, por segurança, a sessão vai terminar em breve. Quer continuar?',
  },
  error: {
    emailOrPasswordIncorrect: 'O email ou a palavra-passe estão errados.',
    invalidFileType: 'Tipo de ficheiro não aceite',
    noUser: 'Nenhum utilizador',
    notAllowedToAccessPage: 'Não tem permissão para abrir esta página.',
    notAllowedToPerformAction: 'Não tem permissão para fazer isto.',
    problemUploadingFile: 'Houve um problema ao carregar o ficheiro.',
  },
  fields: {
    saveChanges: 'Guardar alterações',
  },
  general: {
    backToDashboard: 'Voltar ao painel',
    createNew: 'Criar novo',
    creating: 'A criar',
    creatingNewLabel: 'Novo: {{label}}',
    dashboard: 'Painel',
    delete: 'Apagar',
    leaveWithoutSaving: 'Sair sem guardar',
    loading: 'A carregar',
    newPassword: 'Nova palavra-passe',
    password: 'Palavra-passe',
    permanentlyDelete: 'Apagar de vez',
    perPage: 'Por página: {{limit}}',
    save: 'Guardar',
    saveChanges: 'Guardar alterações',
    searchBy: 'Procurar por {{label}}',
    selectLabel: 'Escolha {{label}}',
    selectValue: 'Escolha uma opção',
    unsavedChanges: 'Tem alterações por guardar. Guarde-as ou descarte-as antes de continuar.',
    updatedAt: 'Atualizado em',
    updatedSuccessfully: 'Guardado.',
  },
  upload: {
    addFile: 'Adicionar ficheiro',
    dragAndDrop: 'Arraste e largue uma foto',
    dragAndDropHere: 'ou arraste uma foto para aqui',
    noFile: 'Sem ficheiro',
    selectFile: 'Escolher foto',
  },
}

/** payload-totp's own strings, also in European Portuguese. */
const totpPT = {
  totpPlugin: {
    authApp: 'Aplicação de autenticação (2FA)',
    configured: 'Configurada',
    errors: { alreadySet: 'Já tem a verificação em dois passos configurada.' },
    fieldDescription:
      'Ao entrar, além da palavra-passe, pedimos um código de 6 números da aplicação no telemóvel.',
    setup: {
      addCodeManually: 'Não consigo ler o código QR: mostrar o código para escrever',
      button: 'Configurar',
      description:
        'Instale no telemóvel uma aplicação de autenticação, por exemplo o <a href="https://play.google.com/store/apps/details?id=com.google.android.apps.authenticator2" target="_blank" rel="nofollow noopener noreferrer">Google Authenticator</a>. Abra-a, escolha “Ler código QR” e aponte a câmara para o quadrado abaixo.',
      enterCode: 'Escreva o código de {digits} números que aparece na aplicação:',
      incorrectCode:
        'Código errado. Confirme que o relógio do telemóvel está certo e tente outra vez.',
      title: 'Ativar a verificação em dois passos',
    },
    verify: { title: 'Código de verificação' },
  },
}

/**
 * Applied after payload-totp, which writes its own Portuguese strings; it only touches i18n,
 * so it does not affect the plugin's access wrapping.
 */
export const ptPTAdmin: Plugin = (config: Config): Config => {
  const current = (config.i18n?.translations ?? {}) as Record<string, Record<string, unknown>>
  return {
    ...config,
    i18n: {
      ...config.i18n,
      translations: {
        ...current,
        pt: { ...(current.pt ?? {}), ...payloadPT, ...totpPT },
      } as NonNullable<Config['i18n']>['translations'],
    },
  }
}
