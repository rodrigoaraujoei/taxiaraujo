/**
 * German and Spanish versions of the seeded services (added 2026-12-21 at the owner's request).
 * Same status as the other languages: titles and summaries follow the old site, page texts are
 * EXAMPLES to review, and a native speaker should read them before launch.
 *
 * DE: formal "Sie", "100 %" with a space. ES: "usted".
 */
type Extra = {
  titulo: string
  slug: string
  resumo: string
  texto: string[]
  mensagemWhatsapp: string
}

export const servicosDeEs: Record<string, { de: Extra; es: Extra }> = {
  santiago: {
    de: {
      titulo: 'Jakobsweg: Rucksack- und Gepäcktransport',
      slug: 'jakobsweg',
      resumo:
        'Wir bringen Ihren Rucksack oder Koffer zu Ihrer nächsten Etappe auf dem portugiesischen Küstenweg. Pilger erhalten 10 % Rabatt.',
      texto: [
        'Sie pilgern nach Santiago de Compostela? Gehen Sie nur mit dem Nötigsten: Wir bringen Ihren Rucksack oder Koffer zu Ihrer nächsten Unterkunft.',
        'Lassen Sie Ihr Gepäck morgens an der Rezeption, mit einem Anhänger mit Ihrem Namen, Ihrer Telefonnummer und dem Ziel. Am Abend wartet es an der nächsten Etappe auf Sie.',
        'Wir fahren die Etappen des portugiesischen Küstenwegs zwischen Porto und Galicien und auch den zentralen Weg. Nennen Sie uns Ihre Etappen und wir sagen Ihnen den Preis.',
        'Pilger erhalten 10 % Rabatt. Sagen Sie uns bei der Anfrage, dass Sie auf dem Jakobsweg sind.',
      ],
      mensagemWhatsapp:
        'Hallo! Ich möchte einen Rucksack-/Gepäcktransport auf dem Jakobsweg buchen.',
    },
    es: {
      titulo: 'Camino de Santiago: transporte de mochilas y maletas',
      slug: 'camino-de-santiago',
      resumo:
        'Llevamos su mochila o maleta hasta la siguiente etapa del Camino Portugués por la Costa. Los peregrinos tienen un 10 % de descuento.',
      texto: [
        '¿Peregrina a Santiago de Compostela? Camine solo con lo esencial: nosotros llevamos su mochila o maleta hasta su próximo alojamiento.',
        'Por la mañana, deje el equipaje en la recepción con una etiqueta con su nombre, su teléfono y el destino. Al final del día le espera en la etapa siguiente.',
        'Cubrimos las etapas del Camino Portugués por la Costa entre Oporto y Galicia, y también el Camino Central. Díganos qué etapas va a hacer y le damos el precio.',
        'Los peregrinos tienen un 10 % de descuento. Díganos que está haciendo el Camino cuando nos contacte.',
      ],
      mensagemWhatsapp:
        '¡Hola! Quisiera reservar el transporte de mi mochila/maleta en el Camino de Santiago.',
    },
  },
  entregas: {
    de: {
      titulo: 'Hauszustellungen',
      slug: 'hauszustellung',
      resumo: 'Wir bringen Gegenstände, Pakete, Koffer und Rucksäcke an die Adresse Ihrer Wahl.',
      texto: [
        'Sie müssen schnell etwas verschicken, in Viana do Castelo oder in eine andere Stadt? Wir holen Gegenstände, Pakete, Koffer und Rucksäcke ab und liefern sie von Tür zu Tür.',
        'Rufen Sie an oder schreiben Sie uns mit Abholadresse, Lieferadresse und ungefährer Größe. Wir vereinbaren die Uhrzeit und bestätigen den Preis vor der Abfahrt.',
      ],
      mensagemWhatsapp: 'Hallo! Ich möchte eine Hauszustellung vereinbaren.',
    },
    es: {
      titulo: 'Entregas a domicilio',
      slug: 'entregas-a-domicilio',
      resumo: 'Llevamos objetos, paquetes, maletas y mochilas a la dirección que nos indique.',
      texto: [
        '¿Necesita enviar algo con rapidez, en Viana do Castelo o a otra ciudad? Recogemos y entregamos objetos, paquetes, maletas y mochilas, puerta a puerta.',
        'Llame o envíe un mensaje con la dirección de recogida, la de entrega y el tamaño aproximado. Acordamos la hora y le confirmamos el precio antes de salir.',
      ],
      mensagemWhatsapp: '¡Hola! Quisiera organizar una entrega a domicilio.',
    },
  },
  aeroporto: {
    de: {
      titulo: 'Flughafentransfer',
      slug: 'flughafentransfer',
      resumo:
        'Wir bringen Sie zum Flughafen und holen Sie bei der Ankunft ab, mit Platz für Ihr Gepäck.',
      texto: [
        'Wir fahren Sie zu den Flughäfen Porto, Vigo und Santiago de Compostela und holen Sie dort ab, zu jeder Tages- und Nachtzeit.',
        'Nennen Sie uns Ihre Flugnummer: Wir verfolgen die Ankunftszeit und warten auf Sie, wenn der Flug Verspätung hat.',
        'Der Preis wird vor der Fahrt vereinbart.',
      ],
      mensagemWhatsapp: 'Hallo! Ich möchte einen Flughafentransfer buchen.',
    },
    es: {
      titulo: 'Traslados al aeropuerto',
      slug: 'traslados-aeropuerto',
      resumo:
        'Le llevamos al aeropuerto y le recogemos a su llegada, con espacio para el equipaje.',
      texto: [
        'Le llevamos y le recogemos en los aeropuertos de Oporto, Vigo y Santiago de Compostela, a cualquier hora del día o de la noche.',
        'Díganos el número de vuelo: seguimos la hora de llegada y le esperamos si el vuelo se retrasa.',
        'El precio se acuerda antes del viaje.',
      ],
      mensagemWhatsapp: '¡Hola! Quisiera reservar un traslado al aeropuerto.',
    },
  },
  casamentos: {
    de: {
      titulo: 'Hochzeiten und Feiern',
      slug: 'hochzeiten-und-feiern',
      resumo: 'Fahrten für Hochzeiten, Feste und jede andere Art von Feier.',
      texto: [
        'Am Hochzeitstag fahren wir das Brautpaar, die Familie und die Gäste zwischen Zuhause, Kirche oder Standesamt und dem Ort der Feier.',
        'Wir planen Zeiten und Strecken vorab mit Ihnen, damit niemand zu spät kommt.',
        'Fragen Sie ein Angebot an, mit Datum, Orten und Anzahl der Personen.',
      ],
      mensagemWhatsapp: 'Hallo! Ich hätte gern ein Angebot für eine Hochzeit oder Feier.',
    },
    es: {
      titulo: 'Bodas y ceremonias',
      slug: 'bodas-y-ceremonias',
      resumo: 'Transporte para bodas, fiestas y cualquier otro tipo de ceremonia.',
      texto: [
        'El día de la boda llevamos a los novios, a la familia y a los invitados entre casa, la iglesia o el registro y el lugar de la celebración.',
        'Acordamos con usted los horarios y los recorridos con antelación, para que nadie llegue tarde.',
        'Pida un presupuesto indicando la fecha, los lugares y el número de personas.',
      ],
      mensagemWhatsapp: '¡Hola! Quisiera un presupuesto para una boda o ceremonia.',
    },
  },
  turismo: {
    de: {
      titulo: 'Ausflugsfahrten',
      slug: 'ausflugsfahrten',
      resumo:
        'Bequeme Fahrten für Reisende und ihr Gepäck. Wir sprechen Portugiesisch, Englisch, Französisch und Italienisch.',
      texto: [
        'Entdecken Sie den Minho und Galicien, ohne selbst zu fahren: Viana do Castelo, Ponte de Lima, den Gerês, Braga, Guimarães oder Santiago de Compostela.',
        'Wir fahren in Ihrem Tempo und halten, wo Sie möchten. Wir sprechen Portugiesisch, Englisch, Französisch und Italienisch.',
        'Sagen Sie uns, was Sie sehen möchten, und wir schlagen eine Route und einen Preis vor.',
      ],
      mensagemWhatsapp: 'Hallo! Ich möchte eine Ausflugsfahrt buchen.',
    },
    es: {
      titulo: 'Excursiones turísticas',
      slug: 'excursiones-turisticas',
      resumo:
        'Un transporte cómodo para turistas y su equipaje. Hablamos portugués, inglés, francés e italiano.',
      texto: [
        'Descubra el Miño y Galicia sin preocuparse por conducir: Viana do Castelo, Ponte de Lima, el Gerês, Braga, Guimarães o Santiago de Compostela.',
        'Vamos a su ritmo, con paradas donde quiera. Hablamos portugués, inglés, francés e italiano.',
        'Díganos qué le gustaría ver y le proponemos un recorrido y un precio.',
      ],
      mensagemWhatsapp: '¡Hola! Quisiera reservar una excursión turística.',
    },
  },
  escolar: {
    de: {
      titulo: 'Schülerbeförderung',
      slug: 'schuelerbefoerderung',
      resumo: 'Zugelassene Fahrer für die sichere Beförderung von Kindern.',
      texto: [
        'Wir fahren Kinder von zu Hause zur Schule und zurück oder zu Aktivitäten wie Sport und Musik.',
        'Unsere Fahrer sind für die Beförderung von Kindern zugelassen. Die Eltern vereinbaren mit uns die Zeiten und wer das Kind abholen darf.',
        'Kontaktieren Sie uns, um zu erfahren, ob wir Ihre Gegend und Schule anfahren.',
      ],
      mensagemWhatsapp: 'Hallo! Ich möchte mehr über die Schülerbeförderung erfahren.',
    },
    es: {
      titulo: 'Transporte escolar',
      slug: 'transporte-escolar',
      resumo: 'Conductores acreditados para transportar a los niños con total seguridad.',
      texto: [
        'Llevamos a los niños de casa al colegio y del colegio a casa, o a actividades como deporte y música.',
        'Nuestros conductores están acreditados para el transporte de niños. Los padres acuerdan con nosotros los horarios y quién puede recoger al niño.',
        'Contacte con nosotros para saber si cubrimos su zona y su colegio.',
      ],
      mensagemWhatsapp: '¡Hola! Quisiera saber más sobre el transporte escolar.',
    },
  },
  empresas: {
    de: {
      titulo: 'Firmenfahrten',
      slug: 'firmenfahrten',
      resumo:
        'Professionelle Fahrten für Vorstände, Führungskräfte oder andere Personen Ihres Unternehmens.',
      texto: [
        'Fahrten für Vorstände, Führungskräfte, Mitarbeitende und Kunden Ihres Unternehmens: Termine, Besuche, Flughafen und Veranstaltungen.',
        'Wir können regelmäßige Fahrten vereinbaren und direkt an Ihr Unternehmen fakturieren.',
        'Sprechen Sie uns an, wir erstellen Ihnen ein Angebot.',
      ],
      mensagemWhatsapp: 'Hallo! Ich möchte mehr über Firmenfahrten erfahren.',
    },
    es: {
      titulo: 'Transporte para empresas',
      slug: 'transporte-para-empresas',
      resumo:
        'Transporte profesional para administradores, gerentes, directores o cualquier persona vinculada a su empresa.',
      texto: [
        'Transporte para administradores, directores, empleados y clientes de su empresa: reuniones, visitas, aeropuerto y eventos.',
        'Podemos acordar servicios regulares y facturar directamente a su empresa.',
        'Hable con nosotros para preparar una propuesta.',
      ],
      mensagemWhatsapp: '¡Hola! Quisiera saber más sobre el transporte para empresas.',
    },
  },
}
