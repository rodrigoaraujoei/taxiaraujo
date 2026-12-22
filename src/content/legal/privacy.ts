import type { LegalTexts } from './types'

/**
 * Privacy policy. Facts: owner's answers (2026-12-22: requests kept 12 months, server in the
 * EU) and what the site really does (contact form, NEXT_LOCALE cookie, no analytics, no
 * third-party fonts or maps). Update UPDATED in the privacidade page after any change.
 */
const email = '[booking@taxiaraujo.com](mailto:booking@taxiaraujo.com)'
const phone = '[926 045 402](tel:+351926045402)'
const phoneIntl = '[+351 926 045 402](tel:+351926045402)'
const legal = 'JOSÉ ALEXANDRE PEREIRA DE OLIVEIRA ARAÚJO, LDA'

export const privacy: LegalTexts = {
  pt: {
    title: 'Política de privacidade',
    description:
      'Que dados pessoais a Táxi Araújo recolhe no site, para quê, durante quanto tempo e como pode exercer os seus direitos.',
    intro: [
      'Esta política explica que dados pessoais recolhemos através deste site, para que os usamos e quais são os seus direitos, de acordo com o Regulamento Geral sobre a Proteção de Dados (RGPD).',
    ],
    sections: [
      {
        heading: 'Quem é o responsável',
        paragraphs: [
          `${legal} (Táxi Araújo), NIF 515308668, Viana do Castelo, Portugal.`,
          `Para qualquer questão sobre os seus dados: ${email} ou ${phone}.`,
        ],
      },
      {
        heading: 'Que dados recolhemos',
        paragraphs: ['Só recolhemos os dados que nos dá no formulário de contacto:'],
        list: [
          'nome;',
          'telefone e/ou email;',
          'detalhes da viagem: serviço, data, hora, local de recolha, destino e número de passageiros;',
          'se viaja com cadeira de rodas (só se assinalar);',
          'a mensagem que escrever;',
          'a língua do site e a data do pedido.',
        ],
      },
      {
        heading: 'Para que usamos os dados',
        paragraphs: [
          'Usamos os dados apenas para responder ao seu pedido, preparar um orçamento e organizar a viagem. Não os usamos para publicidade e não os vendemos nem cedemos a ninguém.',
          'A indicação de cadeira de rodas serve só para prepararmos a viagem de acordo com as suas necessidades.',
        ],
      },
      {
        heading: 'Fundamento legal',
        paragraphs: [
          'Tratamos os dados para responder ao seu pedido, antes de qualquer contrato (artigo 6.º, n.º 1, alínea b) do RGPD), e com o consentimento que dá ao assinalar a caixa no formulário.',
          'A informação sobre cadeira de rodas pode revelar dados de saúde: só a tratamos com o seu consentimento explícito (artigo 9.º, n.º 2, alínea a) do RGPD). Pode retirar o consentimento a qualquer momento, sem afetar o que foi feito antes.',
        ],
      },
      {
        heading: 'Durante quanto tempo',
        paragraphs: [
          'Os pedidos de contacto são guardados durante 12 meses e depois apagados automaticamente. Os emails de aviso com os mesmos dados são apagados no mesmo prazo.',
          'Se o pedido der origem a um serviço faturado, a fatura é guardada pelo prazo exigido pela lei fiscal, fora deste site.',
        ],
      },
      {
        heading: 'Quem tem acesso',
        paragraphs: [
          'Só a Táxi Araújo, num painel protegido por palavra-passe e código de verificação em dois passos. Usamos estes prestadores de serviços, que tratam os dados apenas por nossa conta:',
        ],
        list: [
          'Railway: alojamento do site e da base de dados, em servidores na União Europeia (Países Baixos);',
          'Hostinger: envio e receção de email.',
        ],
      },
      {
        heading: 'WhatsApp, redes sociais e mapas',
        paragraphs: [
          'Se nos contactar pelo WhatsApp, a conversa passa pelos serviços da Meta e aplica-se também a política de privacidade do WhatsApp. O mesmo vale para o Facebook e o Instagram. As ligações para o mapa abrem o site da Google, que tem as suas próprias regras.',
        ],
      },
      {
        heading: 'Cookies',
        paragraphs: [
          'Este site não usa cookies de publicidade nem de estatística, e não carrega conteúdos de outras empresas (tipos de letra, mapas ou vídeos).',
          'Usamos apenas um cookie técnico, NEXT_LOCALE, que guarda a língua escolhida e é apagado quando fecha o navegador. Quem entra no painel de gestão recebe também um cookie de sessão. Como são necessários para o site funcionar, não pedem consentimento.',
        ],
      },
      {
        heading: 'Segurança',
        paragraphs: [
          'A ligação ao site é cifrada (HTTPS). Para travar envios automáticos (spam), o endereço IP de quem envia o formulário fica na memória do servidor durante 10 minutos, sem ser guardado.',
        ],
      },
      {
        heading: 'Os seus direitos',
        paragraphs: ['Pode pedir-nos a qualquer momento:'],
        list: [
          'acesso aos seus dados;',
          'correção de dados errados;',
          'apagamento dos seus dados;',
          'limitação do tratamento ou oposição ao tratamento;',
          'uma cópia dos dados num formato de uso corrente (portabilidade);',
          'retirar o consentimento.',
        ],
      },
      {
        heading: 'Como pedir',
        paragraphs: [
          `Basta escrever para ${email}. Respondemos no prazo máximo de um mês.`,
          'Se considerar que os seus dados não foram bem tratados, pode apresentar queixa à Comissão Nacional de Proteção de Dados ([www.cnpd.pt](https://www.cnpd.pt)).',
        ],
      },
      {
        heading: 'Alterações',
        paragraphs: [
          'Se mudarmos esta política, publicamos aqui a nova versão com a data de atualização.',
        ],
      },
    ],
  },

  en: {
    title: 'Privacy policy',
    description:
      'What personal data Táxi Araújo collects on this website, why, for how long, and how to exercise your rights.',
    intro: [
      'This policy explains what personal data we collect through this website, what we use it for and what your rights are, under the General Data Protection Regulation (GDPR).',
    ],
    sections: [
      {
        heading: 'Who is responsible',
        paragraphs: [
          `${legal} (Táxi Araújo), tax number (NIF) 515308668, Viana do Castelo, Portugal.`,
          `For any question about your data: ${email} or ${phoneIntl}.`,
        ],
      },
      {
        heading: 'What data we collect',
        paragraphs: ['We only collect the data you give us in the contact form:'],
        list: [
          'name;',
          'phone number and/or email;',
          'trip details: service, date, time, pickup place, destination and number of passengers;',
          'whether you travel with a wheelchair (only if you tick it);',
          'the message you write;',
          'the website language and the date of the request.',
        ],
      },
      {
        heading: 'What we use the data for',
        paragraphs: [
          'We only use the data to reply to your request, prepare a quote and organise the trip. We do not use it for advertising, and we do not sell or pass it on to anyone.',
          'The wheelchair information is only used to prepare the trip for your needs.',
        ],
      },
      {
        heading: 'Legal basis',
        paragraphs: [
          'We process the data to reply to your request before any contract (Article 6(1)(b) GDPR), and with the consent you give by ticking the box in the form.',
          'The wheelchair information may reveal health data: we only process it with your explicit consent (Article 9(2)(a) GDPR). You can withdraw your consent at any time, without affecting what was done before.',
        ],
      },
      {
        heading: 'How long we keep it',
        paragraphs: [
          'Contact requests are kept for 12 months and then deleted automatically. The notification emails with the same data are deleted within the same period.',
          'If the request leads to an invoiced service, the invoice is kept for the period required by tax law, outside this website.',
        ],
      },
      {
        heading: 'Who has access',
        paragraphs: [
          'Only Táxi Araújo, in an admin area protected by a password and a two-step verification code. We use these service providers, who process the data only on our behalf:',
        ],
        list: [
          'Railway: hosting of the website and the database, on servers in the European Union (Netherlands);',
          'Hostinger: sending and receiving email.',
        ],
      },
      {
        heading: 'WhatsApp, social media and maps',
        paragraphs: [
          'If you contact us on WhatsApp, the conversation goes through Meta’s services and WhatsApp’s privacy policy also applies. The same goes for Facebook and Instagram. Links to the map open Google’s website, which has its own rules.',
        ],
      },
      {
        heading: 'Cookies',
        paragraphs: [
          'This website uses no advertising or statistics cookies, and loads no content from other companies (fonts, maps or videos).',
          'We only use one technical cookie, NEXT_LOCALE, which remembers the language you chose and is deleted when you close the browser. People who sign in to the admin area also get a session cookie. As they are needed for the website to work, they do not require consent.',
        ],
      },
      {
        heading: 'Security',
        paragraphs: [
          'The connection to the website is encrypted (HTTPS). To stop automated submissions (spam), the IP address of whoever sends the form is held in the server’s memory for 10 minutes and is not stored.',
        ],
      },
      {
        heading: 'Your rights',
        paragraphs: ['You can ask us at any time for:'],
        list: [
          'access to your data;',
          'correction of wrong data;',
          'deletion of your data;',
          'restriction of, or objection to, the processing;',
          'a copy of the data in a commonly used format (portability);',
          'withdrawal of your consent.',
        ],
      },
      {
        heading: 'How to ask',
        paragraphs: [
          `Just write to ${email}. We reply within one month at the latest.`,
          'If you believe your data has not been handled properly, you can complain to the Portuguese data protection authority, CNPD ([www.cnpd.pt](https://www.cnpd.pt)), or to the authority in your own country.',
        ],
      },
      {
        heading: 'Changes',
        paragraphs: [
          'If we change this policy, we will publish the new version here with the date of the update.',
        ],
      },
    ],
  },

  fr: {
    title: 'Politique de confidentialité',
    description:
      'Quelles données personnelles Táxi Araújo collecte sur ce site, pourquoi, pendant combien de temps et comment exercer vos droits.',
    intro: [
      'Cette politique explique quelles données personnelles nous collectons sur ce site, à quoi elles servent et quels sont vos droits, conformément au Règlement général sur la protection des données (RGPD).',
    ],
    sections: [
      {
        heading: 'Responsable du traitement',
        paragraphs: [
          `${legal} (Táxi Araújo), numéro fiscal (NIF) 515308668, Viana do Castelo, Portugal.`,
          `Pour toute question sur vos données : ${email} ou ${phoneIntl}.`,
        ],
      },
      {
        heading: 'Données collectées',
        paragraphs: [
          'Nous ne collectons que les données que vous nous donnez dans le formulaire de contact :',
        ],
        list: [
          'nom ;',
          'téléphone et/ou e-mail ;',
          'détails du trajet : service, date, heure, lieu de prise en charge, destination et nombre de passagers ;',
          'si vous voyagez en fauteuil roulant (seulement si vous le cochez) ;',
          'le message que vous écrivez ;',
          'la langue du site et la date de la demande.',
        ],
      },
      {
        heading: 'Utilisation des données',
        paragraphs: [
          'Nous utilisons les données uniquement pour répondre à votre demande, préparer un devis et organiser le trajet. Nous ne les utilisons pas à des fins publicitaires et nous ne les vendons ni ne les cédons à personne.',
          'L’information sur le fauteuil roulant sert uniquement à préparer le trajet selon vos besoins.',
        ],
      },
      {
        heading: 'Base juridique',
        paragraphs: [
          'Nous traitons les données pour répondre à votre demande, avant tout contrat (article 6, paragraphe 1, point b) du RGPD), et avec le consentement que vous donnez en cochant la case du formulaire.',
          'L’information sur le fauteuil roulant peut révéler des données de santé : nous ne la traitons qu’avec votre consentement explicite (article 9, paragraphe 2, point a) du RGPD). Vous pouvez retirer votre consentement à tout moment, sans effet sur ce qui a été fait auparavant.',
        ],
      },
      {
        heading: 'Durée de conservation',
        paragraphs: [
          'Les demandes de contact sont conservées 12 mois, puis supprimées automatiquement. Les e-mails de notification contenant les mêmes données sont supprimés dans le même délai.',
          'Si la demande donne lieu à un service facturé, la facture est conservée pendant la durée exigée par la loi fiscale, en dehors de ce site.',
        ],
      },
      {
        heading: 'Qui a accès aux données',
        paragraphs: [
          'Seulement Táxi Araújo, dans un espace d’administration protégé par un mot de passe et un code de vérification en deux étapes. Nous faisons appel à ces prestataires, qui traitent les données uniquement pour notre compte :',
        ],
        list: [
          'Railway : hébergement du site et de la base de données, sur des serveurs dans l’Union européenne (Pays-Bas) ;',
          'Hostinger : envoi et réception des e-mails.',
        ],
      },
      {
        heading: 'WhatsApp, réseaux sociaux et cartes',
        paragraphs: [
          'Si vous nous contactez sur WhatsApp, la conversation passe par les services de Meta et la politique de confidentialité de WhatsApp s’applique aussi. Il en va de même pour Facebook et Instagram. Les liens vers la carte ouvrent le site de Google, qui a ses propres règles.',
        ],
      },
      {
        heading: 'Cookies',
        paragraphs: [
          'Ce site n’utilise aucun cookie publicitaire ou statistique et ne charge aucun contenu d’autres entreprises (polices, cartes ou vidéos).',
          'Nous utilisons un seul cookie technique, NEXT_LOCALE, qui mémorise la langue choisie et est supprimé à la fermeture du navigateur. Les personnes qui se connectent à l’espace d’administration reçoivent aussi un cookie de session. Comme ils sont nécessaires au fonctionnement du site, ils ne demandent pas de consentement.',
        ],
      },
      {
        heading: 'Sécurité',
        paragraphs: [
          'La connexion au site est chiffrée (HTTPS). Pour bloquer les envois automatiques (spam), l’adresse IP de la personne qui envoie le formulaire reste dans la mémoire du serveur pendant 10 minutes, sans être enregistrée.',
        ],
      },
      {
        heading: 'Vos droits',
        paragraphs: ['Vous pouvez nous demander à tout moment :'],
        list: [
          'l’accès à vos données ;',
          'la rectification de données inexactes ;',
          'l’effacement de vos données ;',
          'la limitation du traitement ou l’opposition au traitement ;',
          'une copie des données dans un format couramment utilisé (portabilité) ;',
          'le retrait de votre consentement.',
        ],
      },
      {
        heading: 'Comment faire une demande',
        paragraphs: [
          `Il suffit d’écrire à ${email}. Nous répondons dans un délai maximal d’un mois.`,
          'Si vous estimez que vos données n’ont pas été traitées correctement, vous pouvez déposer une plainte auprès de l’autorité portugaise de protection des données, la CNPD ([www.cnpd.pt](https://www.cnpd.pt)), ou de l’autorité de votre pays (en France, la CNIL).',
        ],
      },
      {
        heading: 'Modifications',
        paragraphs: [
          'Si nous modifions cette politique, nous publierons ici la nouvelle version avec sa date de mise à jour.',
        ],
      },
    ],
  },

  it: {
    title: 'Informativa sulla privacy',
    description:
      'Quali dati personali raccoglie Táxi Araújo su questo sito, perché, per quanto tempo e come esercitare i tuoi diritti.',
    intro: [
      'Questa informativa spiega quali dati personali raccogliamo tramite questo sito, a cosa servono e quali sono i tuoi diritti, secondo il Regolamento generale sulla protezione dei dati (GDPR).',
    ],
    sections: [
      {
        heading: 'Titolare del trattamento',
        paragraphs: [
          `${legal} (Táxi Araújo), codice fiscale portoghese (NIF) 515308668, Viana do Castelo, Portogallo.`,
          `Per qualsiasi domanda sui tuoi dati: ${email} o ${phoneIntl}.`,
        ],
      },
      {
        heading: 'Quali dati raccogliamo',
        paragraphs: ['Raccogliamo solo i dati che ci dai nel modulo di contatto:'],
        list: [
          'nome;',
          'telefono e/o email;',
          'dettagli del viaggio: servizio, data, ora, luogo di partenza, destinazione e numero di passeggeri;',
          'se viaggi in sedia a rotelle (solo se lo indichi);',
          'il messaggio che scrivi;',
          'la lingua del sito e la data della richiesta.',
        ],
      },
      {
        heading: 'Per cosa usiamo i dati',
        paragraphs: [
          'Usiamo i dati solo per rispondere alla tua richiesta, preparare un preventivo e organizzare il viaggio. Non li usiamo per pubblicità e non li vendiamo né li cediamo a nessuno.',
          'L’informazione sulla sedia a rotelle serve solo a preparare il viaggio secondo le tue esigenze.',
        ],
      },
      {
        heading: 'Base giuridica',
        paragraphs: [
          'Trattiamo i dati per rispondere alla tua richiesta, prima di qualsiasi contratto (articolo 6, paragrafo 1, lettera b) del GDPR), e con il consenso che dai spuntando la casella del modulo.',
          'L’informazione sulla sedia a rotelle può rivelare dati sulla salute: la trattiamo solo con il tuo consenso esplicito (articolo 9, paragrafo 2, lettera a) del GDPR). Puoi revocare il consenso in qualsiasi momento, senza effetti su quanto fatto prima.',
        ],
      },
      {
        heading: 'Per quanto tempo',
        paragraphs: [
          'Le richieste di contatto sono conservate per 12 mesi e poi cancellate automaticamente. Le email di notifica con gli stessi dati sono cancellate entro lo stesso termine.',
          'Se la richiesta porta a un servizio fatturato, la fattura è conservata per il periodo previsto dalla legge fiscale, al di fuori di questo sito.',
        ],
      },
      {
        heading: 'Chi ha accesso',
        paragraphs: [
          'Solo Táxi Araújo, in un’area di gestione protetta da password e codice di verifica in due passaggi. Usiamo questi fornitori di servizi, che trattano i dati solo per nostro conto:',
        ],
        list: [
          'Railway: hosting del sito e del database, su server nell’Unione europea (Paesi Bassi);',
          'Hostinger: invio e ricezione delle email.',
        ],
      },
      {
        heading: 'WhatsApp, social network e mappe',
        paragraphs: [
          'Se ci contatti su WhatsApp, la conversazione passa per i servizi di Meta e si applica anche l’informativa sulla privacy di WhatsApp. Lo stesso vale per Facebook e Instagram. I link alla mappa aprono il sito di Google, che ha regole proprie.',
        ],
      },
      {
        heading: 'Cookie',
        paragraphs: [
          'Questo sito non usa cookie pubblicitari o statistici e non carica contenuti di altre aziende (caratteri, mappe o video).',
          'Usiamo solo un cookie tecnico, NEXT_LOCALE, che ricorda la lingua scelta e viene cancellato alla chiusura del browser. Chi accede all’area di gestione riceve anche un cookie di sessione. Poiché sono necessari al funzionamento del sito, non richiedono consenso.',
        ],
      },
      {
        heading: 'Sicurezza',
        paragraphs: [
          'La connessione al sito è cifrata (HTTPS). Per bloccare gli invii automatici (spam), l’indirizzo IP di chi invia il modulo resta nella memoria del server per 10 minuti, senza essere salvato.',
        ],
      },
      {
        heading: 'I tuoi diritti',
        paragraphs: ['Puoi chiederci in qualsiasi momento:'],
        list: [
          'l’accesso ai tuoi dati;',
          'la correzione di dati errati;',
          'la cancellazione dei tuoi dati;',
          'la limitazione del trattamento o l’opposizione al trattamento;',
          'una copia dei dati in un formato di uso comune (portabilità);',
          'la revoca del consenso.',
        ],
      },
      {
        heading: 'Come fare richiesta',
        paragraphs: [
          `Basta scrivere a ${email}. Rispondiamo entro un mese al massimo.`,
          'Se ritieni che i tuoi dati non siano stati trattati correttamente, puoi presentare reclamo all’autorità portoghese per la protezione dei dati, la CNPD ([www.cnpd.pt](https://www.cnpd.pt)), o all’autorità del tuo Paese (in Italia, il Garante per la protezione dei dati personali).',
        ],
      },
      {
        heading: 'Modifiche',
        paragraphs: [
          'Se modifichiamo questa informativa, pubblicheremo qui la nuova versione con la data di aggiornamento.',
        ],
      },
    ],
  },

  de: {
    title: 'Datenschutzerklärung',
    description:
      'Welche personenbezogenen Daten Táxi Araújo auf dieser Website erhebt, wozu, wie lange und wie Sie Ihre Rechte ausüben.',
    intro: [
      'Diese Erklärung beschreibt, welche personenbezogenen Daten wir über diese Website erheben, wofür wir sie verwenden und welche Rechte Sie nach der Datenschutz-Grundverordnung (DSGVO) haben.',
    ],
    sections: [
      {
        heading: 'Verantwortlicher',
        paragraphs: [
          `${legal} (Táxi Araújo), Steuernummer (NIF) 515308668, Viana do Castelo, Portugal.`,
          `Bei Fragen zu Ihren Daten: ${email} oder ${phoneIntl}.`,
        ],
      },
      {
        heading: 'Welche Daten wir erheben',
        paragraphs: ['Wir erheben nur die Daten, die Sie uns im Kontaktformular geben:'],
        list: [
          'Name;',
          'Telefonnummer und/oder E-Mail;',
          'Angaben zur Fahrt: Leistung, Datum, Uhrzeit, Abholort, Ziel und Anzahl der Fahrgäste;',
          'ob Sie mit Rollstuhl reisen (nur wenn Sie es ankreuzen);',
          'Ihre Nachricht;',
          'die Sprache der Website und das Datum der Anfrage.',
        ],
      },
      {
        heading: 'Wozu wir die Daten verwenden',
        paragraphs: [
          'Wir verwenden die Daten nur, um Ihre Anfrage zu beantworten, ein Angebot zu erstellen und die Fahrt zu organisieren. Wir nutzen sie nicht für Werbung und verkaufen oder geben sie an niemanden weiter.',
          'Die Angabe zum Rollstuhl dient nur dazu, die Fahrt nach Ihren Bedürfnissen vorzubereiten.',
        ],
      },
      {
        heading: 'Rechtsgrundlage',
        paragraphs: [
          'Wir verarbeiten die Daten, um Ihre Anfrage vor einem Vertrag zu beantworten (Art. 6 Abs. 1 lit. b DSGVO), und mit der Einwilligung, die Sie durch das Ankreuzen im Formular geben.',
          'Die Angabe zum Rollstuhl kann Gesundheitsdaten enthalten: Wir verarbeiten sie nur mit Ihrer ausdrücklichen Einwilligung (Art. 9 Abs. 2 lit. a DSGVO). Sie können die Einwilligung jederzeit widerrufen; das berührt nicht, was vorher geschehen ist.',
        ],
      },
      {
        heading: 'Speicherdauer',
        paragraphs: [
          'Kontaktanfragen werden 12 Monate gespeichert und danach automatisch gelöscht. Benachrichtigungs-E-Mails mit denselben Daten werden in derselben Frist gelöscht.',
          'Führt die Anfrage zu einer berechneten Leistung, wird die Rechnung so lange aufbewahrt, wie das Steuerrecht es verlangt, außerhalb dieser Website.',
        ],
      },
      {
        heading: 'Wer Zugriff hat',
        paragraphs: [
          'Nur Táxi Araújo, in einem Verwaltungsbereich, der durch Passwort und einen Bestätigungscode in zwei Schritten geschützt ist. Wir nutzen diese Dienstleister, die die Daten nur in unserem Auftrag verarbeiten:',
        ],
        list: [
          'Railway: Hosting der Website und der Datenbank auf Servern in der Europäischen Union (Niederlande);',
          'Hostinger: Versand und Empfang von E-Mails.',
        ],
      },
      {
        heading: 'WhatsApp, soziale Netzwerke und Karten',
        paragraphs: [
          'Wenn Sie uns über WhatsApp kontaktieren, läuft das Gespräch über die Dienste von Meta, und es gilt auch die Datenschutzrichtlinie von WhatsApp. Dasselbe gilt für Facebook und Instagram. Links zur Karte öffnen die Website von Google, für die eigene Regeln gelten.',
        ],
      },
      {
        heading: 'Cookies',
        paragraphs: [
          'Diese Website verwendet keine Werbe- oder Statistik-Cookies und lädt keine Inhalte anderer Unternehmen (Schriften, Karten oder Videos).',
          'Wir verwenden nur ein technisches Cookie, NEXT_LOCALE, das die gewählte Sprache speichert und beim Schließen des Browsers gelöscht wird. Wer sich im Verwaltungsbereich anmeldet, erhält zusätzlich ein Sitzungs-Cookie. Da sie für den Betrieb der Website nötig sind, ist keine Einwilligung erforderlich.',
        ],
      },
      {
        heading: 'Sicherheit',
        paragraphs: [
          'Die Verbindung zur Website ist verschlüsselt (HTTPS). Um automatische Einsendungen (Spam) zu stoppen, bleibt die IP-Adresse der Person, die das Formular sendet, 10 Minuten im Arbeitsspeicher des Servers und wird nicht gespeichert.',
        ],
      },
      {
        heading: 'Ihre Rechte',
        paragraphs: ['Sie können jederzeit Folgendes verlangen:'],
        list: [
          'Auskunft über Ihre Daten;',
          'Berichtigung falscher Daten;',
          'Löschung Ihrer Daten;',
          'Einschränkung der Verarbeitung oder Widerspruch gegen die Verarbeitung;',
          'eine Kopie der Daten in einem gängigen Format (Datenübertragbarkeit);',
          'Widerruf Ihrer Einwilligung.',
        ],
      },
      {
        heading: 'So stellen Sie eine Anfrage',
        paragraphs: [
          `Schreiben Sie einfach an ${email}. Wir antworten spätestens innerhalb eines Monats.`,
          'Wenn Sie meinen, dass Ihre Daten nicht korrekt behandelt wurden, können Sie sich bei der portugiesischen Datenschutzbehörde CNPD ([www.cnpd.pt](https://www.cnpd.pt)) oder bei der Behörde in Ihrem Land beschweren.',
        ],
      },
      {
        heading: 'Änderungen',
        paragraphs: [
          'Wenn wir diese Erklärung ändern, veröffentlichen wir hier die neue Fassung mit dem Datum der Aktualisierung.',
        ],
      },
    ],
  },

  es: {
    title: 'Política de privacidad',
    description:
      'Qué datos personales recoge Táxi Araújo en este sitio, para qué, durante cuánto tiempo y cómo ejercer sus derechos.',
    intro: [
      'Esta política explica qué datos personales recogemos a través de este sitio, para qué los usamos y cuáles son sus derechos, según el Reglamento General de Protección de Datos (RGPD).',
    ],
    sections: [
      {
        heading: 'Responsable del tratamiento',
        paragraphs: [
          `${legal} (Táxi Araújo), número fiscal (NIF) 515308668, Viana do Castelo, Portugal.`,
          `Para cualquier pregunta sobre sus datos: ${email} o ${phoneIntl}.`,
        ],
      },
      {
        heading: 'Qué datos recogemos',
        paragraphs: ['Solo recogemos los datos que nos da en el formulario de contacto:'],
        list: [
          'nombre;',
          'teléfono y/o email;',
          'detalles del viaje: servicio, fecha, hora, lugar de recogida, destino y número de pasajeros;',
          'si viaja en silla de ruedas (solo si lo marca);',
          'el mensaje que escriba;',
          'el idioma del sitio y la fecha de la solicitud.',
        ],
      },
      {
        heading: 'Para qué usamos los datos',
        paragraphs: [
          'Usamos los datos solo para responder a su solicitud, preparar un presupuesto y organizar el viaje. No los usamos para publicidad y no los vendemos ni los cedemos a nadie.',
          'La información sobre la silla de ruedas sirve solo para preparar el viaje según sus necesidades.',
        ],
      },
      {
        heading: 'Base jurídica',
        paragraphs: [
          'Tratamos los datos para responder a su solicitud, antes de cualquier contrato (artículo 6, apartado 1, letra b) del RGPD), y con el consentimiento que da al marcar la casilla del formulario.',
          'La información sobre la silla de ruedas puede revelar datos de salud: solo la tratamos con su consentimiento explícito (artículo 9, apartado 2, letra a) del RGPD). Puede retirar el consentimiento en cualquier momento, sin afectar a lo hecho antes.',
        ],
      },
      {
        heading: 'Durante cuánto tiempo',
        paragraphs: [
          'Las solicitudes de contacto se guardan durante 12 meses y después se borran automáticamente. Los emails de aviso con los mismos datos se borran en el mismo plazo.',
          'Si la solicitud da lugar a un servicio facturado, la factura se guarda durante el plazo que exige la ley fiscal, fuera de este sitio.',
        ],
      },
      {
        heading: 'Quién tiene acceso',
        paragraphs: [
          'Solo Táxi Araújo, en un panel protegido con contraseña y código de verificación en dos pasos. Usamos estos proveedores de servicios, que tratan los datos solo por nuestra cuenta:',
        ],
        list: [
          'Railway: alojamiento del sitio y de la base de datos, en servidores en la Unión Europea (Países Bajos);',
          'Hostinger: envío y recepción de email.',
        ],
      },
      {
        heading: 'WhatsApp, redes sociales y mapas',
        paragraphs: [
          'Si nos contacta por WhatsApp, la conversación pasa por los servicios de Meta y también se aplica la política de privacidad de WhatsApp. Lo mismo vale para Facebook e Instagram. Los enlaces al mapa abren el sitio de Google, que tiene sus propias normas.',
        ],
      },
      {
        heading: 'Cookies',
        paragraphs: [
          'Este sitio no usa cookies de publicidad ni de estadística, y no carga contenidos de otras empresas (tipos de letra, mapas o vídeos).',
          'Solo usamos una cookie técnica, NEXT_LOCALE, que guarda el idioma elegido y se borra al cerrar el navegador. Quien entra en el panel de gestión recibe además una cookie de sesión. Como son necesarias para que el sitio funcione, no requieren consentimiento.',
        ],
      },
      {
        heading: 'Seguridad',
        paragraphs: [
          'La conexión al sitio está cifrada (HTTPS). Para frenar los envíos automáticos (spam), la dirección IP de quien envía el formulario queda en la memoria del servidor durante 10 minutos, sin guardarse.',
        ],
      },
      {
        heading: 'Sus derechos',
        paragraphs: ['Puede pedirnos en cualquier momento:'],
        list: [
          'acceso a sus datos;',
          'corrección de datos erróneos;',
          'supresión de sus datos;',
          'limitación del tratamiento u oposición al tratamiento;',
          'una copia de los datos en un formato de uso común (portabilidad);',
          'retirar el consentimiento.',
        ],
      },
      {
        heading: 'Cómo solicitarlo',
        paragraphs: [
          `Basta con escribir a ${email}. Respondemos en el plazo máximo de un mes.`,
          'Si considera que sus datos no se han tratado bien, puede presentar una reclamación ante la autoridad portuguesa de protección de datos, la CNPD ([www.cnpd.pt](https://www.cnpd.pt)), o ante la autoridad de su país (en España, la AEPD).',
        ],
      },
      {
        heading: 'Cambios',
        paragraphs: [
          'Si cambiamos esta política, publicaremos aquí la nueva versión con la fecha de actualización.',
        ],
      },
    ],
  },
}
