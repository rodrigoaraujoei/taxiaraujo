import type { LegalTexts } from './types'

/**
 * Accessibility statement (a11y skill, section 5): target standard, how it was checked,
 * known issues and a contact. Only what was really tested is claimed here.
 */
const email = '[booking@taxiaraujo.com](mailto:booking@taxiaraujo.com)'
const phone = '[926 045 402](tel:+351926045402)'
const phoneIntl = '[+351 926 045 402](tel:+351926045402)'

export const accessibility: LegalTexts = {
  pt: {
    title: 'Declaração de acessibilidade',
    description:
      'O compromisso da Táxi Araújo com um site acessível: a norma seguida, o que já funciona, o que falta e como nos avisar de problemas.',
    intro: [
      'A Táxi Araújo quer que este site possa ser usado por todas as pessoas, incluindo quem usa leitor de ecrã, só o teclado, ampliação ou outras tecnologias de apoio.',
    ],
    sections: [
      {
        heading: 'Norma e estado',
        paragraphs: [
          'O objetivo é cumprir as Diretrizes de Acessibilidade para Conteúdo Web (WCAG) 2.2, nível AA.',
          'O site está parcialmente conforme: cumpre na maior parte, mas ainda não teve uma auditoria completa feita por uma entidade externa.',
        ],
      },
      {
        heading: 'O que já funciona',
        list: [
          'o site pode ser usado só com o teclado e tem uma ligação para saltar diretamente para o conteúdo;',
          'o texto tem um contraste de cor de pelo menos 4,5:1;',
          'as fotos têm descrição em texto, e as imagens decorativas são ignoradas pelos leitores de ecrã;',
          'o formulário indica os campos obrigatórios e explica cada erro;',
          'as animações param quando o sistema pede menos movimento;',
          'as páginas existem em seis línguas, com a língua indicada aos leitores de ecrã;',
          'os botões e as ligações têm pelo menos 44 × 44 píxeis.',
        ],
      },
      {
        heading: 'Como verificámos',
        paragraphs: [
          'Revisão feita pela própria empresa: testes automáticos (axe) em todas as páginas e línguas, no telemóvel e no computador, e testes manuais com o teclado.',
        ],
      },
      {
        heading: 'Limitações conhecidas',
        list: [
          'as descrições das fotos novas são escritas por nós; uma descrição pouco clara pode ficar publicada até a corrigirmos;',
          'os campos de data e hora do formulário usam os controlos do navegador, que mudam de navegador para navegador;',
          'o WhatsApp, o Facebook, o Instagram e o Google Maps são serviços de outras empresas: não controlamos a sua acessibilidade;',
          'o site está em alemão e espanhol, mas respondemos aos pedidos em português, inglês, francês ou italiano.',
        ],
      },
      {
        heading: 'Encontrou um problema?',
        paragraphs: [
          `Se encontrar uma barreira ou precisar da informação noutro formato, diga-nos: ${email} ou ${phone} (também por WhatsApp). Respondemos assim que possível e, se for preciso, tratamos do seu pedido por telefone.`,
        ],
      },
    ],
  },

  en: {
    title: 'Accessibility statement',
    description:
      'Táxi Araújo’s commitment to an accessible website: the standard we follow, what already works, what is missing and how to report problems.',
    intro: [
      'Táxi Araújo wants everyone to be able to use this website, including people who use a screen reader, only a keyboard, magnification or other assistive technology.',
    ],
    sections: [
      {
        heading: 'Standard and status',
        paragraphs: [
          'Our goal is to meet the Web Content Accessibility Guidelines (WCAG) 2.2, level AA.',
          'The website is partially conformant: most of it meets the standard, but it has not yet had a full audit by an external organisation.',
        ],
      },
      {
        heading: 'What already works',
        list: [
          'the website can be used with a keyboard only, and has a link to skip straight to the content;',
          'text has a colour contrast of at least 4.5:1;',
          'photos have a text description, and decorative images are ignored by screen readers;',
          'the form shows which fields are required and explains each error;',
          'animations stop when your system asks for reduced motion;',
          'pages exist in six languages, with the language announced to screen readers;',
          'buttons and links are at least 44 × 44 pixels.',
        ],
      },
      {
        heading: 'How we checked',
        paragraphs: [
          'Review by the company itself: automated tests (axe) on every page and language, on mobile and desktop, and manual keyboard tests.',
        ],
      },
      {
        heading: 'Known limitations',
        list: [
          'descriptions of new photos are written by us; an unclear description may stay online until we fix it;',
          'the date and time fields in the form use the browser’s own controls, which differ between browsers;',
          'WhatsApp, Facebook, Instagram and Google Maps are run by other companies: we do not control their accessibility;',
          'the website is available in German and Spanish, but we reply to requests in Portuguese, English, French or Italian.',
        ],
      },
      {
        heading: 'Found a problem?',
        paragraphs: [
          `If you find a barrier or need the information in another format, tell us: ${email} or ${phoneIntl} (also on WhatsApp). We reply as soon as we can and, if needed, handle your request by phone.`,
        ],
      },
    ],
  },

  fr: {
    title: 'Déclaration d’accessibilité',
    description:
      'L’engagement de Táxi Araújo pour un site accessible : la norme suivie, ce qui fonctionne déjà, ce qui manque et comment signaler un problème.',
    intro: [
      'Táxi Araújo veut que ce site puisse être utilisé par tout le monde, y compris les personnes qui utilisent un lecteur d’écran, seulement le clavier, un agrandissement ou d’autres aides techniques.',
    ],
    sections: [
      {
        heading: 'Norme et état',
        paragraphs: [
          'Notre objectif est de respecter les Règles pour l’accessibilité des contenus Web (WCAG) 2.2, niveau AA.',
          'Le site est partiellement conforme : il respecte la norme pour l’essentiel, mais n’a pas encore fait l’objet d’un audit complet par un organisme externe.',
        ],
      },
      {
        heading: 'Ce qui fonctionne déjà',
        list: [
          'le site peut être utilisé uniquement au clavier et propose un lien pour aller directement au contenu ;',
          'le texte a un contraste de couleur d’au moins 4,5:1 ;',
          'les photos ont une description textuelle, et les images décoratives sont ignorées par les lecteurs d’écran ;',
          'le formulaire indique les champs obligatoires et explique chaque erreur ;',
          'les animations s’arrêtent quand votre système demande moins de mouvement ;',
          'les pages existent en six langues, et la langue est indiquée aux lecteurs d’écran ;',
          'les boutons et les liens mesurent au moins 44 × 44 pixels.',
        ],
      },
      {
        heading: 'Comment nous avons vérifié',
        paragraphs: [
          'Contrôle réalisé par l’entreprise elle-même : tests automatiques (axe) sur toutes les pages et dans toutes les langues, sur mobile et sur ordinateur, et tests manuels au clavier.',
        ],
      },
      {
        heading: 'Limites connues',
        list: [
          'les descriptions des nouvelles photos sont écrites par nous ; une description peu claire peut rester en ligne jusqu’à ce que nous la corrigions ;',
          'les champs de date et d’heure du formulaire utilisent les contrôles du navigateur, qui varient d’un navigateur à l’autre ;',
          'WhatsApp, Facebook, Instagram et Google Maps sont gérés par d’autres entreprises : nous ne contrôlons pas leur accessibilité ;',
          'le site existe en allemand et en espagnol, mais nous répondons aux demandes en portugais, anglais, français ou italien.',
        ],
      },
      {
        heading: 'Vous avez trouvé un problème ?',
        paragraphs: [
          `Si vous rencontrez un obstacle ou avez besoin de l’information dans un autre format, dites-le-nous : ${email} ou ${phoneIntl} (aussi sur WhatsApp). Nous répondons dès que possible et, si nécessaire, traitons votre demande par téléphone.`,
        ],
      },
    ],
  },

  it: {
    title: 'Dichiarazione di accessibilità',
    description:
      'L’impegno di Táxi Araújo per un sito accessibile: lo standard seguito, cosa funziona già, cosa manca e come segnalare un problema.',
    intro: [
      'Táxi Araújo vuole che questo sito possa essere usato da tutti, comprese le persone che usano un lettore di schermo, solo la tastiera, l’ingrandimento o altre tecnologie assistive.',
    ],
    sections: [
      {
        heading: 'Standard e stato',
        paragraphs: [
          'L’obiettivo è rispettare le Linee guida per l’accessibilità dei contenuti Web (WCAG) 2.2, livello AA.',
          'Il sito è parzialmente conforme: rispetta lo standard nella maggior parte dei casi, ma non ha ancora avuto una verifica completa da parte di un ente esterno.',
        ],
      },
      {
        heading: 'Cosa funziona già',
        list: [
          'il sito si può usare solo con la tastiera e ha un link per andare subito al contenuto;',
          'il testo ha un contrasto di colore di almeno 4,5:1;',
          'le foto hanno una descrizione testuale, e le immagini decorative sono ignorate dai lettori di schermo;',
          'il modulo indica i campi obbligatori e spiega ogni errore;',
          'le animazioni si fermano quando il sistema chiede meno movimento;',
          'le pagine esistono in sei lingue, con la lingua indicata ai lettori di schermo;',
          'pulsanti e link misurano almeno 44 × 44 pixel.',
        ],
      },
      {
        heading: 'Come abbiamo verificato',
        paragraphs: [
          'Verifica fatta dall’azienda stessa: test automatici (axe) su tutte le pagine e lingue, su telefono e computer, e test manuali con la tastiera.',
        ],
      },
      {
        heading: 'Limiti noti',
        list: [
          'le descrizioni delle nuove foto sono scritte da noi; una descrizione poco chiara può restare online finché non la correggiamo;',
          'i campi data e ora del modulo usano i controlli del browser, che cambiano da browser a browser;',
          'WhatsApp, Facebook, Instagram e Google Maps sono servizi di altre aziende: non ne controlliamo l’accessibilità;',
          'il sito è disponibile in tedesco e spagnolo, ma rispondiamo alle richieste in portoghese, inglese, francese o italiano.',
        ],
      },
      {
        heading: 'Hai trovato un problema?',
        paragraphs: [
          `Se trovi un ostacolo o hai bisogno dell’informazione in un altro formato, scrivici: ${email} o ${phoneIntl} (anche su WhatsApp). Rispondiamo appena possibile e, se serve, gestiamo la tua richiesta per telefono.`,
        ],
      },
    ],
  },

  de: {
    title: 'Erklärung zur Barrierefreiheit',
    description:
      'Wie Táxi Araújo eine barrierefreie Website umsetzt: der Standard, was schon funktioniert, was fehlt und wie Sie Probleme melden.',
    intro: [
      'Táxi Araújo möchte, dass alle Menschen diese Website nutzen können, auch mit Screenreader, nur mit der Tastatur, mit Vergrößerung oder anderen Hilfsmitteln.',
    ],
    sections: [
      {
        heading: 'Standard und Stand',
        paragraphs: [
          'Unser Ziel sind die Richtlinien für barrierefreie Webinhalte (WCAG) 2.2, Stufe AA.',
          'Die Website ist teilweise konform: Sie erfüllt den Standard größtenteils, wurde aber noch nicht vollständig von einer externen Stelle geprüft.',
        ],
      },
      {
        heading: 'Was schon funktioniert',
        list: [
          'die Website lässt sich nur mit der Tastatur bedienen und hat einen Link, der direkt zum Inhalt springt;',
          'Text hat einen Farbkontrast von mindestens 4,5:1;',
          'Fotos haben eine Textbeschreibung, und dekorative Bilder werden von Screenreadern übersprungen;',
          'das Formular zeigt Pflichtfelder an und erklärt jeden Fehler;',
          'Animationen stoppen, wenn Ihr System weniger Bewegung verlangt;',
          'die Seiten gibt es in sechs Sprachen, und die Sprache wird Screenreadern mitgeteilt;',
          'Schaltflächen und Links sind mindestens 44 × 44 Pixel groß.',
        ],
      },
      {
        heading: 'Wie wir geprüft haben',
        paragraphs: [
          'Prüfung durch das Unternehmen selbst: automatische Tests (axe) auf allen Seiten und in allen Sprachen, auf dem Handy und am Computer, sowie manuelle Tests mit der Tastatur.',
        ],
      },
      {
        heading: 'Bekannte Einschränkungen',
        list: [
          'die Beschreibungen neuer Fotos schreiben wir selbst; eine unklare Beschreibung kann online bleiben, bis wir sie korrigieren;',
          'die Datums- und Zeitfelder im Formular nutzen die Bedienelemente des Browsers, die sich je nach Browser unterscheiden;',
          'WhatsApp, Facebook, Instagram und Google Maps werden von anderen Unternehmen betrieben: Ihre Barrierefreiheit liegt nicht in unserer Hand;',
          'die Website gibt es auf Deutsch und Spanisch, wir antworten aber auf Portugiesisch, Englisch, Französisch oder Italienisch.',
        ],
      },
      {
        heading: 'Ein Problem gefunden?',
        paragraphs: [
          `Wenn Sie auf eine Barriere stoßen oder die Informationen in einem anderen Format brauchen, melden Sie sich: ${email} oder ${phoneIntl} (auch per WhatsApp). Wir antworten so bald wie möglich und erledigen Ihre Anfrage bei Bedarf telefonisch.`,
        ],
      },
    ],
  },

  es: {
    title: 'Declaración de accesibilidad',
    description:
      'El compromiso de Táxi Araújo con un sitio accesible: la norma que seguimos, lo que ya funciona, lo que falta y cómo avisarnos de problemas.',
    intro: [
      'Táxi Araújo quiere que todas las personas puedan usar este sitio, incluidas quienes usan lector de pantalla, solo el teclado, ampliación u otras tecnologías de apoyo.',
    ],
    sections: [
      {
        heading: 'Norma y estado',
        paragraphs: [
          'El objetivo es cumplir las Pautas de Accesibilidad para el Contenido Web (WCAG) 2.2, nivel AA.',
          'El sitio es parcialmente conforme: cumple en su mayor parte, pero aún no ha tenido una auditoría completa por una entidad externa.',
        ],
      },
      {
        heading: 'Lo que ya funciona',
        list: [
          'el sitio se puede usar solo con el teclado y tiene un enlace para saltar directamente al contenido;',
          'el texto tiene un contraste de color de al menos 4,5:1;',
          'las fotos tienen una descripción en texto, y los lectores de pantalla ignoran las imágenes decorativas;',
          'el formulario indica los campos obligatorios y explica cada error;',
          'las animaciones se detienen cuando el sistema pide menos movimiento;',
          'las páginas existen en seis idiomas, con el idioma indicado a los lectores de pantalla;',
          'los botones y enlaces miden al menos 44 × 44 píxeles.',
        ],
      },
      {
        heading: 'Cómo lo comprobamos',
        paragraphs: [
          'Revisión hecha por la propia empresa: pruebas automáticas (axe) en todas las páginas e idiomas, en móvil y ordenador, y pruebas manuales con el teclado.',
        ],
      },
      {
        heading: 'Limitaciones conocidas',
        list: [
          'las descripciones de las fotos nuevas las escribimos nosotros; una descripción poco clara puede quedar publicada hasta que la corrijamos;',
          'los campos de fecha y hora del formulario usan los controles del navegador, que cambian de un navegador a otro;',
          'WhatsApp, Facebook, Instagram y Google Maps son servicios de otras empresas: no controlamos su accesibilidad;',
          'el sitio está en alemán y español, pero respondemos a las solicitudes en portugués, inglés, francés o italiano.',
        ],
      },
      {
        heading: '¿Ha encontrado un problema?',
        paragraphs: [
          `Si encuentra una barrera o necesita la información en otro formato, díganoslo: ${email} o ${phoneIntl} (también por WhatsApp). Respondemos lo antes posible y, si hace falta, atendemos su solicitud por teléfono.`,
        ],
      },
    ],
  },
}
