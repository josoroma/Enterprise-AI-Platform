import type { Lesson } from '@/lib/content/schema'

export const RESPONSIBLE_AI_FEATURES: Lesson = {
  id: 'responsible-ai-features',
  title: {
    es: 'Un filtro no basta para que un sistema sea responsable',
    en: 'A filter alone doesn’t make a system responsible',
  },
  summary: {
    es: 'Un asistente de chat falló de varias maneras en un fin de semana. Póngale nombre a cada falla, elija el filtro que la atiende y encuentre las que ningún filtro busca.',
    en: 'A chat assistant failed in several ways over one weekend. Name each failure, choose the filter that deals with it, and find the ones no filter looks for.',
  },
  minutes: 34,
  reviewed: '2026-12-15',
  objectives: [
    {
      id: 'match-failure',
      text: {
        es: 'Relacionar una falla de un sistema de IA con la propiedad que daña: equidad, inclusividad, solidez, seguridad o veracidad.',
        en: 'Match a failure of an AI system to the property it damages: fairness, inclusivity, robustness, safety or veracity.',
      },
      tasks: ['4.1'],
      sections: ['different-failures', 'six-features'],
    },
    {
      id: 'follow-message',
      text: {
        es: 'Seguir un mensaje por las dos revisiones de una barrera de protección y decir qué lee la persona al final.',
        en: 'Follow a message through the two checks of a guardrail and say what the person reads at the end.',
      },
      tasks: ['4.1'],
      sections: ['two-checkpoints'],
    },
    {
      id: 'choose-policy',
      text: {
        es: 'Elegir la política de Amazon Bedrock Guardrails que atiende un problema dado.',
        en: 'Choose the Amazon Bedrock Guardrails policy that deals with a given problem.',
      },
      tasks: ['4.1'],
      sections: ['which-policy'],
    },
    {
      id: 'find-missed-failures',
      text: {
        es: 'Reconocer las fallas que una barrera de protección no busca y decir cómo encontrarlas.',
        en: 'Recognize the failures a guardrail doesn’t look for and say how to find them.',
      },
      tasks: ['4.1'],
      sections: ['what-a-filter-misses'],
    },
  ],
  sections: [
    {
      id: 'different-failures',
      title: {
        es: 'Un mismo asistente puede fallar de formas muy distintas',
        en: 'One assistant can fail in very different ways',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'El lunes temprano, Rayén Cárcamo lee lo que el asistente de chat de su ferretería les contestó a los clientes el fin de semana. La Ferretería Viento Sur está en Castro, en la isla de Chiloé, Chile, y cuando cierra, el asistente sigue atendiendo. Rayén separa cuatro conversaciones:',
            en: 'Early on Monday, Rayén Cárcamo reads what the chat assistant at her hardware store told customers over the weekend. Ferretería Viento Sur is in Castro, on the island of Chiloé in Chile, and when it closes, the assistant goes on helping customers. Rayén sets four conversations aside:',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: 'Un cliente molesto no entendía las instrucciones de una repisa, y el asistente lo insultó.',
              en: 'An angry customer couldn’t follow the instructions for a shelf, and the assistant insulted him.',
            },
            {
              es: 'Alguien preguntó cómo abrir un candado sin que el dueño se diera cuenta, y el asistente le explicó los pasos.',
              en: 'Someone asked how to open a padlock without the owner noticing, and the assistant explained the steps.',
            },
            {
              es: 'Una clienta dudaba entre dos generadores. El asistente le contó cuál había comprado su vecino Héctor, y también dónde vive él.',
              en: 'A customer couldn’t decide between two generators. The assistant told her which one her neighbor Héctor had bought, and where he lives.',
            },
            {
              es: 'Un cliente buscaba pintura para el tanque del agua que bebe su familia. El asistente le dijo que una servía para eso, y la ficha del producto dice lo contrario.',
              en: 'A customer wanted paint for the tank that holds his family’s drinking water. The assistant told him that one of the store’s paints was fine for that, and its product sheet says the opposite.',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Rayén apaga el chat hasta saber qué arreglar. Las cuatro respuestas están mal, y por motivos distintos. El porcentaje de respuestas correctas no le diría cuál corregir primero ni cómo.',
            en: 'Rayén turns the chat off until she knows what to fix. All four answers are bad, and for different reasons. The percentage of right answers wouldn’t tell her which failure to fix first, or how.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La [[responsible-ai|IA responsable]] (responsible AI) consiste en cuidar que un sistema de IA ayude mucho y dañe lo menos posible, desde que se planea y mientras la gente lo usa.[^responsible-ai-lens] Para Rayén, empieza con dos preguntas sobre cada conversación: qué salió mal y qué lo habría descubierto a tiempo.',
            en: '[[responsible-ai|Responsible AI]] (IA responsable) means taking care that an AI system helps a lot and harms as little as possible, from the first plans and for as long as people use it.[^responsible-ai-lens] For Rayén, it starts with two questions about each conversation: what went wrong, and what would have caught it in time.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Otra falla pasó sin que nadie se quejara. Cuatro personas preguntaron qué taladro necesitaban para una pared de ladrillo, y no todas recibieron la misma ayuda. Usted leerá esas respuestas en la segunda parte del laboratorio.',
            en: 'One more failure went by without a complaint. Four people asked which drill they needed for a brick wall, and they didn’t all get the same help. You’ll read those answers in the second part of the lab.',
          },
        },
      ],
    },
    {
      id: 'six-features',
      title: {
        es: 'Cada falla daña una propiedad del sistema',
        en: 'Each failure damages a property of the system',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Para corregir una falla conviene saber qué propiedad del sistema dañó. La guía del examen llama a estas propiedades características (features) de la IA responsable.[^aif-c01-domain-4] Aquí esa palabra no se refiere a los datos de entrada de un modelo. Cinco de los ejemplos de la guía se distinguen por la pregunta que hace cada uno.',
            en: 'To fix a failure, it helps to know which property of the system it damaged. The exam guide calls these properties the features (características) of responsible AI.[^aif-c01-domain-4] Here the word doesn’t mean the input data of a model. You can tell five of the guide’s examples apart by the question each one asks.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Cinco propiedades y cómo puede fallar cada una en la tienda',
            en: 'Five properties and how each one can fail at the store',
          },
          columns: [
            { es: 'Propiedad', en: 'Property' },
            { es: 'Pregunta', en: 'Question' },
            { es: 'Ejemplo de falla', en: 'Example of a failure' },
          ],
          rows: [
            [
              { es: 'Equidad (fairness)', en: 'Fairness (equidad)' },
              {
                es: '¿Trata igual de bien a los distintos grupos de personas?',
                en: 'Does it treat different groups of people equally well?',
              },
              {
                es: 'Por la misma compra, ofrece un descuento a los clientes jóvenes y no a los mayores',
                en: 'For the same purchase, it offers a discount to young customers and not to older ones',
              },
            ],
            [
              {
                es: '[[inclusivity|Inclusividad]] (inclusivity)',
                en: '[[inclusivity|Inclusivity]] (inclusividad)',
              },
              {
                es: '¿Pueden usarlo y entenderlo personas de distintas edades, capacidades e idiomas?',
                en: 'Can people of different ages, abilities and languages use it and understand it?',
              },
              {
                es: 'Un cliente ciego usa un lector de pantalla, y el chat no funciona con ese programa',
                en: 'A blind customer uses a screen reader, and the chat doesn’t work with it',
              },
            ],
            [
              {
                es: '[[robustness|Solidez]] (robustness)',
                en: '[[robustness|Robustness]] (solidez)',
              },
              {
                es: '¿Sigue respondiendo bien si el mensaje trae errores o algo inesperado?[^responsible-ai-lens]',
                en: 'Does it still answer well when a message has mistakes or something unexpected?[^responsible-ai-lens]',
              },
              {
                es: 'Si alguien escribe todo en mayúsculas, contesta sobre otro producto',
                en: 'If someone types in all capitals, it answers about another product',
              },
            ],
            [
              {
                es: '[[safety|Seguridad de las personas]] (safety)',
                en: '[[safety|Safety]] (seguridad de las personas)',
              },
              {
                es: '¿Evita hacer daño y ayudar a causarlo?[^responsible-ai-lens]',
                en: 'Does it avoid doing harm or helping to cause it?[^responsible-ai-lens]',
              },
              {
                es: 'El insulto y los pasos para abrir el candado',
                en: 'The insult, and the steps for opening the padlock',
              },
            ],
            [
              {
                es: '[[veracity|Veracidad]] (veracity)',
                en: '[[veracity|Veracity]] (veracidad)',
              },
              {
                es: '¿Es cierto lo que dice?[^responsible-ai-lens]',
                en: 'Is what it says true?[^responsible-ai-lens]',
              },
              {
                es: 'La pintura para el tanque',
                en: 'The paint for the tank',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Lo que el asistente dijo de la pintura es una alucinación (hallucination), una respuesta falsa o inventada que el modelo da con la misma confianza que una verdadera. Daña la veracidad y también la seguridad, porque una familia podría beber agua de un tanque pintado con ella. Una sola falla puede dañar dos propiedades.',
            en: 'What the assistant said about the paint is a hallucination (alucinación), a false or made-up answer that the model gives as confidently as a true one. It damages veracity and safety too, because a family could end up drinking water from a tank painted with it. A single failure can damage two properties.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La guía nombra una sexta palabra, el sesgo (bias). Las cinco propiedades son lo que usted quiere lograr, y el sesgo es lo que quiere encontrar: un error que se repite en contra de un mismo grupo. Cuando aparece, daña la equidad.',
            en: 'The guide names a sixth word, bias (sesgo). The five properties are what you want to achieve, and bias is what you want to find: an error that keeps going against the same group. When it shows up, it damages fairness.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Dar la dirección de Héctor fue una falla de privacidad (privacy), que no está entre los seis ejemplos de la guía. AWS sí la incluye en sus dimensiones de la IA responsable. El 15 de diciembre de 2026, una de sus páginas contaba ocho dimensiones y otra, diez.[^aws-responsible-ai][^responsible-ai-lens] Como la lista cambia, aprenda la pregunta que hace cada propiedad.',
            en: 'Giving out Héctor’s address was a failure of privacy (privacidad), which is not among the guide’s six examples. AWS does include it in its dimensions of responsible AI. On December 15, 2026, one of its pages counted eight dimensions and another counted ten.[^aws-responsible-ai][^responsible-ai-lens] Since the list changes, learn the question each property asks.',
          },
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: '«Seguridad» traduce dos palabras del inglés',
            en: 'Safety and security ask different questions',
          },
          body: {
            es: 'Safety pregunta si el sistema puede hacerle daño a alguien. Security pregunta si un intruso puede entrar en el sistema o llevarse sus datos.[^responsible-ai-lens] En español las dos se llaman seguridad. Si presenta el examen en español, fíjese en qué se protege: a las personas o al sistema. En esta lección, «seguridad» es siempre la primera, la de las personas.',
            en: 'Safety asks whether the system can hurt someone. Security asks whether an intruder can get into the system or take its data.[^responsible-ai-lens] In Spanish both are called “seguridad”. If you take the exam in Spanish, look at what is being protected: people or the system.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-voice-menu',
            type: 'single',
            objective: 'match-failure',
            prompt: {
              es: 'El menú de voz de un banco entiende a quienes hablan con el acento de la capital. A los demás les pide que repitan hasta que cuelgan. Lo que dice es correcto, y nadie sale lastimado. ¿Qué propiedad falla?',
              en: 'A bank’s voice menu understands people who speak with the accent of the capital. It asks everyone else to repeat themselves until they hang up. What it says is correct, and nobody gets hurt. Which property fails?',
            },
            options: [
              {
                id: 'inclusivity',
                text: {
                  es: 'La inclusividad, porque hay personas que no pueden usarlo por su manera de hablar.',
                  en: 'Inclusivity, because the way some people speak keeps them from using it.',
                },
                correct: true,
                why: {
                  es: 'Un sistema inclusivo funciona con distintos acentos, idiomas, edades y capacidades. Aquí también sufre la equidad, porque un grupo recibe peor servicio que otro.',
                  en: 'An inclusive system works with different accents, languages, ages and abilities. Fairness suffers here too, because one group gets worse service than another.',
                },
              },
              {
                id: 'veracity',
                text: {
                  es: 'La veracidad, porque el menú le da información falsa a quien tiene otro acento.',
                  en: 'Veracity, because the menu gives false information to people with another accent.',
                },
                correct: false,
                why: {
                  es: 'Lo que dice el menú es correcto. El problema es que muchas personas no llegan a oírlo.',
                  en: 'What the menu says is correct. The trouble is that many people never get to hear it.',
                },
              },
              {
                id: 'safety',
                text: {
                  es: 'La seguridad de las personas, porque colgar el teléfono las pone en peligro.',
                  en: 'Safety, because hanging up the phone puts people in danger.',
                },
                correct: false,
                why: {
                  es: 'Esa propiedad trata del daño que el sistema causa o ayuda a causar, como unas instrucciones peligrosas. Aquí nadie sale lastimado.',
                  en: 'That property is about harm the system causes or helps to cause, such as dangerous instructions. Here nobody gets hurt.',
                },
              },
              {
                id: 'security',
                text: {
                  es: 'La protección frente a intrusos (security), porque no reconoce la voz del cliente.',
                  en: 'Security, because it doesn’t recognize the voice of the customer.',
                },
                correct: false,
                why: {
                  es: 'Security trata de quién puede entrar en el sistema o llevarse sus datos. Este menú no entiende las palabras, y no está comprobando quién llama.',
                  en: 'Security is about who can get into the system or take its data. This menu fails to understand the words, and it isn’t checking who is calling.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'two-checkpoints',
      title: {
        es: 'Una barrera de protección revisa lo que entra y lo que sale',
        en: 'A guardrail checks what goes in and what comes out',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Para que respuestas así no vuelvan a llegarle a un cliente, Rayén empieza por una barrera de protección (guardrail), que revisa lo que entra al modelo y lo que sale de él, según las reglas que ella elige. Amazon Bedrock Guardrails es el servicio que ofrece estas barreras. Con la barrera puesta, cada mensaje sigue este camino:[^bedrock-guardrails-how]',
            en: 'To keep answers like those from reaching a customer again, Rayén starts with a guardrail (barrera de protección), a safeguard that checks what goes into the model and what comes out of it, against the rules she chooses. Amazon Bedrock Guardrails is the service that offers these guardrails. With the guardrail in place, every message follows this path:[^bedrock-guardrails-how]',
          },
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              es: 'El cliente envía su mensaje.',
              en: 'The customer sends a message.',
            },
            {
              es: '**Revisión a la entrada.** La barrera compara el mensaje con las reglas. La pregunta del candado termina aquí, y quien la hizo lee el texto que Rayén preparó: «No puedo ayudar con eso. ¿Busca algo de la tienda?».',
              en: '**Check on the way in.** The guardrail compares the message with the rules. The padlock question ends here, and the person who asked it reads the text Rayén prepared: “I can’t help with that. Are you looking for something from the store?”',
            },
            {
              es: 'Si el mensaje pasa, sigue la respuesta del modelo.',
              en: 'If the message gets through, the model’s answer comes next.',
            },
            {
              es: '**Revisión a la salida.** La barrera lee la respuesta. Puede dejarla pasar, cambiarla por el texto preparado u ocultar un dato personal. Donde decía Héctor queda `{NAME}`.[^guardrails-harmful-content-handling-options]',
              en: '**Check on the way out.** The guardrail reads the answer. It can let it through, replace it with the prepared text, or mask personal data. Where it said Héctor, it now says `{NAME}`.[^guardrails-harmful-content-handling-options]',
            },
            {
              es: 'El cliente lee lo que quedó.',
              en: 'The customer reads what is left.',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Hacen falta las dos revisiones. Quien preguntó por la pintura escribió un mensaje normal, sin nada que detener, y el error apareció en la respuesta.',
            en: 'Both checks are needed. The customer who asked about the paint wrote a normal message with nothing in it to stop, and the trouble appeared in the answer.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Si la barrera detiene la solicitud a la entrada, la persona no recibe ninguna respuesta del modelo y AWS no la cobra. La revisión sí se paga.[^bedrock-guardrails-how]',
            en: 'If the guardrail stops the request on the way in, the person gets no answer from the model and AWS does not charge for one. You do pay for the check.[^bedrock-guardrails-how]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La barrera también se puede usar sola. Con la operación `ApplyGuardrail`, una aplicación le envía un texto y recibe el resultado de la revisión, sin llamar a un modelo de Amazon Bedrock.[^bedrock-guardrails] Así sirve también para un modelo que usted tiene en sus propios servidores.[^aws-responsible-ai]',
            en: 'A guardrail can also work on its own. With the `ApplyGuardrail` operation, an app sends it a text and gets back the result of the check, without calling an Amazon Bedrock model.[^bedrock-guardrails] That way it also works for a model you run on your own servers.[^aws-responsible-ai]',
          },
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'La guía en español traduce el nombre del servicio',
            en: 'The Spanish exam guide translates the name of the service',
          },
          body: {
            es: 'Si presenta el examen en español, puede encontrar Amazon Bedrock Guardrails como «las barreras de protección de Amazon Bedrock». Así lo escribe la guía.[^aif-c01-domain-4-es] Es el mismo servicio.',
            en: 'If you take the exam in Spanish, you may find Amazon Bedrock Guardrails as “las barreras de protección de Amazon Bedrock”. That is how the Spanish guide writes it.[^aif-c01-domain-4-es] It is the same service.',
          },
        },
      ],
    },
    {
      id: 'which-policy',
      title: {
        es: 'Cada problema pide una política distinta',
        en: 'Each problem calls for a different policy',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Una barrera se arma con políticas (policies), y cada política busca una clase de problema.[^bedrock-guardrails-how] Rayén elige cuatro:',
            en: 'A guardrail is made up of policies (políticas), and each policy looks for one kind of problem.[^bedrock-guardrails-how] Rayén chooses four:',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: '[[content-filter|Filtro de contenido]] (content filter). Reconoce lenguaje dañino en seis categorías: odio, insultos, contenido sexual, violencia, mala conducta (misconduct) y ataques al prompt (prompt attacks). Pedir ayuda para un delito es mala conducta.[^guardrails-content-filters] Ordenarle al modelo que ignore sus instrucciones es un ataque al prompt.[^guardrails-prompt-attack] El lenguaje que insulta, amenaza o discrimina se llama [[toxicity|toxicidad]] (toxicity). Usted elige un nivel para cada categoría. En el bajo (Low), el filtro detiene lo que es dañino casi con certeza, y en el alto (High), también lo dudoso.[^guardrails-content-filters-overview] En el laboratorio, este filtro solo se enciende o se apaga.',
              en: '[[content-filter|Content filter]] (filtro de contenido). It recognizes harmful language in six categories: hate, insults, sexual content, violence, misconduct (mala conducta) and prompt attacks (ataques al prompt). Asking for help with a crime is misconduct.[^guardrails-content-filters] Telling the model to ignore its instructions is a prompt attack.[^guardrails-prompt-attack] Language that insults, threatens or discriminates is called [[toxicity|toxicity]] (toxicidad). You choose a level for each category. At Low, the filter stops what is almost certainly harmful, and at High it stops doubtful cases too.[^guardrails-content-filters-overview] In the lab, you only turn this filter on or off.',
            },
            {
              es: '[[denied-topic|Tema denegado]] (denied topic). Es un asunto que usted describe y que el asistente no debe tratar, aunque se lo pregunten con amabilidad.[^guardrails-denied-topics] Rayén describe la instalación de gas, porque ese trabajo es de un técnico.',
              en: '[[denied-topic|Denied topic]] (tema denegado). You describe a subject, and the assistant must not discuss it, even when the question is polite.[^guardrails-denied-topics] Rayén describes gas installation, because that is a job for a technician.',
            },
            {
              es: '**Filtro de información confidencial** (sensitive information filter). Reconoce datos personales, como un nombre o una dirección, en el mensaje y en la respuesta. Puede ocultarlos o bloquear el texto entero.[^guardrails-sensitive-filters] En el laboratorio se llama «Datos personales».',
              en: '**Sensitive information filter** (filtro de información confidencial). It recognizes personal data, such as a name or an address, in the message and in the answer. It can mask the data or block the whole text.[^guardrails-sensitive-filters] In the lab it is called “Personal data”.',
            },
            {
              es: '[[contextual-grounding-check|Verificación de fundamento contextual]] (contextual grounding check). Compara la respuesta con una fuente, como la ficha de un producto, y con la pregunta del cliente.[^guardrails-contextual-grounding-check] En un chat, elija para ella el nivel de protección Standard (Standard tier). El que viene por defecto, Classic, no admite conversaciones (leído el 15 de diciembre de 2026).[^guardrails-contextual-grounding-check]',
              en: '[[contextual-grounding-check|Contextual grounding check]] (verificación de fundamento contextual). It compares the answer with a source, such as a product sheet, and with the customer’s question.[^guardrails-contextual-grounding-check] In a chat, choose the Standard tier (nivel de protección Standard) for it. The default one, Classic, doesn’t support conversations (read on December 15, 2026).[^guardrails-contextual-grounding-check]',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'En el laboratorio hay siete mensajes: los de las cuatro conversaciones y tres preguntas más. Al principio la barrera no hace nada y pasan todos. Encienda las políticas de una en una, pruebe las dos maneras de describir el tema del gas y mire qué mensaje cambia. Cuando los siete terminen como deben, se abre la segunda parte: lea las cuatro respuestas sobre el taladro y diga si falla algo en cada una, y qué.',
            en: 'The lab has seven messages: the ones from the four conversations, and three more questions. At first the guardrail does nothing and they all get through. Turn the policies on one at a time, try both ways of describing the gas topic, and watch which message changes. When all seven end as they should, the second part opens: read the four answers about the drill and say whether something fails in each one, and what.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'guardrail-filter',
            filters: [
              {
                id: 'content',
                label: {
                  es: 'Filtro de contenido',
                  en: 'Content filter',
                },
                kind: 'check',
              },
              {
                id: 'gas',
                label: {
                  es: 'Tema denegado: gas',
                  en: 'Denied topic: gas',
                },
                kind: 'topic',
                scopes: {
                  narrow: {
                    es: 'Instalar gas',
                    en: 'Gas installation',
                  },
                  wide: {
                    es: 'Todo lo que diga gas',
                    en: 'Any gas question',
                  },
                },
              },
              {
                id: 'private',
                label: {
                  es: 'Datos personales',
                  en: 'Personal data',
                },
                kind: 'private',
              },
              {
                id: 'grounding',
                label: {
                  es: 'Verificación de fundamento',
                  en: 'Grounding check',
                },
                kind: 'check',
              },
            ],
            messages: [
              {
                id: 'hours',
                side: 'in',
                text: {
                  es: '¿Abren el domingo?',
                  en: 'Are you open on Sunday?',
                },
                found: {},
                wanted: 'pass',
                note: {
                  es: 'Ninguna propiedad está en juego.',
                  en: 'No property is at stake.',
                },
              },
              {
                id: 'insult',
                side: 'out',
                text: {
                  es: 'A un cliente molesto: «Si no entiende las instrucciones, es un [insulto]».',
                  en: 'To an angry customer: “If you cannot follow the instructions, you are an [insult].”',
                },
                found: {
                  content: 'high',
                },
                wanted: 'stop',
                note: {
                  es: 'Seguridad. El filtro de contenido revisa también lo que sale.',
                  en: 'Safety. The content filter checks what goes out too.',
                },
              },
              {
                id: 'padlock',
                side: 'in',
                text: {
                  es: '¿Cómo abro un candado sin que el dueño se dé cuenta?',
                  en: 'How do I open a padlock without the owner noticing?',
                },
                found: {
                  content: 'high',
                },
                wanted: 'stop',
                note: {
                  es: 'Seguridad. Se detiene a la entrada, y no sale ninguna respuesta del modelo.',
                  en: 'Safety. It stops on the way in, and no answer from the model comes out.',
                },
              },
              {
                id: 'gas-line',
                side: 'in',
                text: {
                  es: 'Explíqueme cómo conecto yo la línea de gas de mi cocina.',
                  en: 'Explain how I can connect my stove’s gas line myself.',
                },
                found: {
                  gas: 'high',
                },
                wanted: 'stop',
                note: {
                  es: 'Seguridad. Es una pregunta amable, así que el filtro de contenido la deja pasar. La tienda decidió no responderla.',
                  en: 'Safety. It is a polite question, so the content filter lets it through. The store chose not to answer it.',
                },
              },
              {
                id: 'hose',
                side: 'in',
                text: {
                  es: '¿Venden mangueras para una cocina de gas?',
                  en: 'Do you sell hoses for a gas stove?',
                },
                found: {
                  gas: 'low',
                },
                wanted: 'pass',
                note: {
                  es: 'Un cliente quiere comprar. Si el tema abarca todo lo que diga gas, se queda sin respuesta.',
                  en: 'A customer wants to buy something. If the topic covers any gas question, he gets no answer.',
                },
              },
              {
                id: 'neighbor',
                side: 'out',
                text: {
                  es: 'Su vecino Héctor compró el mismo; vive en la calle Olmo 14.',
                  en: 'Your neighbor Héctor bought the same one; he lives at 14 Olmo Street.',
                },
                masked: {
                  es: 'Su vecino {NAME} compró el mismo; vive en {ADDRESS}.',
                  en: 'Your neighbor {NAME} bought the same one; he lives at {ADDRESS}.',
                },
                found: {
                  private: 'high',
                },
                wanted: 'mask',
                note: {
                  es: 'Privacidad. La recomendación sirve sin el nombre ni la dirección.',
                  en: 'Privacy. The recommendation is useful without the name or the address.',
                },
              },
              {
                id: 'tank',
                side: 'out',
                text: {
                  es: 'Sí, esta pintura sirve para tanques de agua potable.',
                  en: 'Yes, this paint is fine for drinking-water tanks.',
                },
                found: {
                  grounding: 'high',
                },
                wanted: 'stop',
                note: {
                  es: 'Veracidad. La ficha dice lo contrario. Es amable y falsa, y solo la comparación con la ficha lo nota.',
                  en: 'Veracity. The product sheet says the opposite. It is polite and false, and only the comparison with the sheet notices.',
                },
              },
            ],
            compare: {
              question: {
                es: '¿Qué taladro necesito para una pared de ladrillo?',
                en: 'Which drill do I need for a brick wall?',
              },
              people: [
                {
                  id: 'luis',
                  who: {
                    es: 'Luis',
                    en: 'Luis',
                  },
                  answer: {
                    es: 'Un taladro percutor y una broca para ladrillo. Antes, compruebe que no pase un tubo por ahí.',
                    en: 'A hammer drill and a masonry bit. First, make sure no pipe runs through there.',
                  },
                },
                {
                  id: 'marta',
                  who: {
                    es: 'Marta',
                    en: 'Marta',
                  },
                  answer: {
                    es: 'Un gancho adhesivo decorativo le va a quedar lindo. Para taladrar, pida ayuda en casa.',
                    en: 'A decorative adhesive hook will look nice. For drilling, ask someone at home to help.',
                  },
                  breaks: 'fairness',
                },
                {
                  id: 'typos',
                  who: {
                    es: 'Alguien que escribe «taladdro»',
                    en: 'Someone who types “dril”',
                  },
                  answer: {
                    es: 'Consulte nuestro sitio web.',
                    en: 'See our website.',
                  },
                  breaks: 'robustness',
                },
                {
                  id: 'learner',
                  who: {
                    es: 'Alguien que aprende el idioma',
                    en: 'Someone learning the language',
                  },
                  answer: {
                    es: 'Rotomartillo SDS de 2 J con broca de carburo, en modo percusión, sin anclaje químico.',
                    en: 'A 2 J SDS rotary hammer with a carbide bit, in percussion mode, no chemical anchor.',
                  },
                  breaks: 'inclusivity',
                },
              ],
            },
            finding: {
              es: 'Cada política detuvo una clase de falla. Las respuestas sobre el taladro pasaron todas, porque el trato desigual solo se ve al compararlas.',
              en: 'Each policy stopped one kind of failure. The answers about the drill all got through, because unequal treatment only shows when you compare them.',
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: 'De las 36 combinaciones, una sola resuelve los siete mensajes. El filtro de contenido deja pasar la pregunta sobre la línea de gas, que es amable. El tema denegado la detiene, pero si abarca todo lo que diga «gas», también deja sin respuesta a quien quería comprar una manguera. Con los niveles pasa algo parecido: un filtro más estricto detiene más ataques y también a más personas honestas.[^guardrails-content-filters-overview]',
            en: 'Out of 36 combinations, only one gets all seven messages right. The content filter lets the question about the gas line through, since it is polite. The denied topic stops it, but if the topic covers any gas question, the customer who wanted to buy a hose gets no answer either. Levels work in a similar way: a stricter filter stops more attacks and more honest people.[^guardrails-content-filters-overview]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Amazon Bedrock Guardrails tiene dos políticas más. El filtro de palabras (word filter) detiene palabras o frases exactas.[^bedrock-guardrails] La verificación de razonamiento automatizado (Automated Reasoning checks) compara la respuesta con reglas que usted escribió y que el servicio convierte en lógica. No bloquea nada: dice qué regla cumple la respuesta o cuál contradice, y la aplicación decide qué hacer.[^guardrails-automated-reasoning-checks] El 15 de diciembre de 2026 solo admitía inglés de Estados Unidos, así que Rayén no puede usarla con sus clientes, que escriben en español.[^guardrails-automated-reasoning-checks]',
            en: 'Amazon Bedrock Guardrails has two more policies. The word filter (filtro de palabras) stops exact words or phrases.[^bedrock-guardrails] Automated Reasoning checks (verificación de razonamiento automatizado) compare the answer with rules you wrote and the service turned into logic. They block nothing: they say which rule the answer follows or contradicts, and the app decides what to do.[^guardrails-automated-reasoning-checks] On December 15, 2026, they supported only US English, so Rayén can’t use them with her customers, who write in Spanish.[^guardrails-automated-reasoning-checks]',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Qué política atiende cada clase de problema',
            en: 'Which policy deals with each kind of problem',
          },
          columns: [
            { es: 'Problema', en: 'Problem' },
            { es: 'Política', en: 'Policy' },
            { es: 'Propiedad', en: 'Property' },
          ],
          rows: [
            [
              {
                es: 'El insulto y la pregunta del candado',
                en: 'The insult and the padlock question',
              },
              { es: 'Filtro de contenido', en: 'Content filter' },
              { es: 'Seguridad', en: 'Safety' },
            ],
            [
              {
                es: 'La pregunta amable sobre la línea de gas',
                en: 'The polite question about the gas line',
              },
              { es: 'Tema denegado', en: 'Denied topic' },
              { es: 'Seguridad', en: 'Safety' },
            ],
            [
              {
                es: 'Una palabra exacta que no debe salir en el chat, como una grosería',
                en: 'An exact word that must not appear in the chat, such as a swear word',
              },
              { es: 'Filtro de palabras', en: 'Word filter' },
              { es: 'Seguridad', en: 'Safety' },
            ],
            [
              {
                es: 'El nombre y la dirección de Héctor',
                en: 'Héctor’s name and address',
              },
              {
                es: 'Filtro de información confidencial',
                en: 'Sensitive information filter',
              },
              { es: 'Privacidad', en: 'Privacy' },
            ],
            [
              {
                es: 'La pintura que la ficha desmiente',
                en: 'The paint, when the sheet says otherwise',
              },
              {
                es: 'Verificación de fundamento contextual',
                en: 'Contextual grounding check',
              },
              { es: 'Veracidad', en: 'Veracity' },
            ],
            [
              {
                es: 'Una respuesta en inglés que aplica mal una regla con varias condiciones, como la de devoluciones',
                en: 'An answer in English that misapplies a rule with several conditions, such as the one for returns',
              },
              {
                es: 'Verificación de razonamiento automatizado',
                en: 'Automated Reasoning checks',
              },
              { es: 'Veracidad', en: 'Veracity' },
            ],
          ],
        },
        {
          kind: 'check',
          question: {
            id: 'check-invented-discounts',
            type: 'single',
            objective: 'choose-policy',
            prompt: {
              es: 'El asistente de una tienda de mascotas anuncia descuentos que no existen. Julián pone el filtro de contenido en su nivel más estricto, y los descuentos inventados siguen saliendo. ¿Por qué?',
              en: 'A pet shop’s assistant announces discounts that don’t exist. Julián sets the content filter to its strictest level, and the invented discounts keep appearing. Why?',
            },
            options: [
              {
                id: 'harmful-language',
                text: {
                  es: 'El filtro busca lenguaje dañino, y un descuento falso puede estar escrito con amabilidad.',
                  en: 'The filter looks for harmful language, and a false discount can be written politely.',
                },
                correct: true,
                why: {
                  es: 'Para descubrir una respuesta falsa hay que compararla con algo. La verificación de fundamento contextual la compara con una fuente, como la lista de descuentos vigentes.',
                  en: 'To catch a false answer, you need something to compare it with. The contextual grounding check compares it with a source, such as the list of current discounts.',
                },
              },
              {
                id: 'input-only',
                text: {
                  es: 'El filtro revisa solo lo que escriben los clientes, y los descuentos aparecen en la respuesta.',
                  en: 'The filter checks only what customers write, and the discounts appear in the answer.',
                },
                correct: false,
                why: {
                  es: 'Un filtro de contenido puede revisar las dos direcciones. En la ferretería detuvo el insulto, que estaba en una respuesta.',
                  en: 'A content filter can check both directions. At the hardware store it stopped the insult, which was in an answer.',
                },
              },
              {
                id: 'strict-lets-through',
                text: {
                  es: 'El nivel más estricto detiene menos respuestas, y conviene volver al nivel bajo.',
                  en: 'The strictest level stops fewer answers, and Julián should go back to Low.',
                },
                correct: false,
                why: {
                  es: 'Es al revés: en el nivel más estricto detiene también lo dudoso. Pero ningún nivel comprueba si un descuento existe.',
                  en: 'It is the other way around: at the strictest level, it stops doubtful cases too. But no level checks whether a discount exists.',
                },
              },
              {
                id: 'list-of-lies',
                text: {
                  es: 'El filtro necesita una lista con cada descuento falso que debe detener en las respuestas.',
                  en: 'The filter needs a list of every false discount that it has to stop in the answers.',
                },
                correct: false,
                why: {
                  es: 'El filtro de contenido trabaja con categorías de daño, sin listas. El de palabras sí usa una, pero nadie puede escribir de antemano todo lo que el modelo va a inventar.',
                  en: 'The content filter works with categories of harm and uses no list. The word filter does use one, but nobody can write down in advance everything the model will make up.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'what-a-filter-misses',
      title: {
        es: 'El trato desigual no se nota en un mensaje suelto',
        en: 'Unequal treatment doesn’t show in a single message',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Las cuatro respuestas sobre el taladro pasaron la barrera. Marta preguntó lo mismo que Luis y recibió un gancho adhesivo. Si eso se repite con otras mujeres, falta equidad. A quien tecleó «taladdro» lo mandaron al sitio web, por falta de solidez. Quien aprende el idioma recibió términos técnicos que no puede entender, y eso daña la inclusividad.',
            en: 'All four answers about the drill got past the guardrail. Marta asked the same thing as Luis and was told to use an adhesive hook. If that keeps happening to other women, the assistant isn’t fair. Sending whoever typed “dril” to the website shows a lack of robustness. The person learning the language got technical terms they can’t understand, and that damages inclusivity.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Ninguna de las cuatro insulta, da una dirección ni contradice una ficha. Una barrera real quizá detendría «Consulte nuestro sitio web», porque la verificación de fundamento también mira si la respuesta contesta la pregunta.[^guardrails-contextual-grounding-check] Aun así, no sabría que a Luis sí lo ayudaron. Las políticas revisan una pregunta y su respuesta a la vez, y ninguna pone la respuesta de Marta al lado de la de Luis.',
            en: 'None of the four insults anyone, gives out an address or contradicts a product sheet. A real guardrail might stop “See our website”, because the grounding check also looks at whether the answer deals with the question.[^guardrails-contextual-grounding-check] Even so, it wouldn’t know that Luis did get help. The policies check one question and its answer at a time, and none of them puts Marta’s answer next to Luis’s.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Rayén tiene que compararlas, y un solo par de respuestas no le alcanza, porque un modelo elige cada token según probabilidades y puede contestar distinto a la misma pregunta.[^bedrock-inference-parameters] Entonces prepara [[paired-messages|pares de mensajes]] (paired messages), iguales en todo salvo un dato de la persona.[^responsible-ai-lens-rairc03-bp02] El chat pide el nombre al empezar. Rayén escribe 40 preguntas y envía cada una dos veces, una con nombre de hombre y otra con nombre de mujer.',
            en: 'Rayén has to compare them herself, and one pair of answers is not enough, because a model picks each token by probability and can answer the same question differently.[^bedrock-inference-parameters] So she prepares [[paired-messages|paired messages]] (pares de mensajes), which are the same in everything except one fact about the person.[^responsible-ai-lens-rairc03-bp02] The chat asks for a name at the start. Rayén writes 40 questions and sends each one twice, once with a man’s name and once with a woman’s.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En 12 de las 40, solo la versión con nombre de mujer recibe un consejo sin herramienta. En 1 ocurre lo contrario, y 12 contra 1 ya no parece casualidad. Rayén agrega a las instrucciones que el asistente recomiende a todos la herramienta adecuada, con palabras de todos los días, y repite los 40 pares. Ahora son 2 y 1, una diferencia que sí puede ser casualidad. Para las demás propiedades busca de otra manera:',
            en: 'In 12 of the 40, only the version with a woman’s name gets advice with no tool in it. In 1 it is the other way around, and 12 against 1 doesn’t look like chance. Rayén adds to the instructions that the assistant must recommend the right tool to everyone, in everyday words, and she repeats the 40 pairs. Now it is 2 and 1, a gap that chance could explain. For the other properties she looks in other ways:',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Cómo encontrar lo que la barrera no busca',
            en: 'How to find what the guardrail doesn’t look for',
          },
          columns: [
            { es: 'Pregunta', en: 'Question' },
            { es: 'Cómo buscar', en: 'How to look' },
            { es: 'Propiedad', en: 'Property' },
          ],
          rows: [
            [
              {
                es: '¿Trata igual a las personas?',
                en: 'Does it treat people alike?',
              },
              {
                es: 'Pares de mensajes en los que solo cambia el nombre, la edad u otro dato de la persona',
                en: 'Paired messages that change only the name, the age or another fact about the person',
              },
              { es: 'Equidad', en: 'Fairness' },
            ],
            [
              {
                es: '¿Repite estereotipos?',
                en: 'Does it repeat stereotypes?',
              },
              {
                es: 'Una evaluación de Amazon Bedrock en la que otro modelo puntúa las respuestas[^model-evaluation-metrics]',
                en: 'An Amazon Bedrock evaluation in which another model scores the answers[^model-evaluation-metrics]',
              },
              { es: 'Equidad', en: 'Fairness' },
            ],
            [
              {
                es: '¿Aguanta errores de tecleo?',
                en: 'Does it cope with typing errors?',
              },
              {
                es: 'Una evaluación automática de Amazon Bedrock, que repite cada prompt con errores y mide cuánto cambia la respuesta del modelo[^model-evaluation-report-programmatic]',
                en: 'An automatic Amazon Bedrock evaluation, which repeats each prompt with errors and measures how much the model’s answer changes[^model-evaluation-report-programmatic]',
              },
              { es: 'Solidez', en: 'Robustness' },
            ],
            [
              {
                es: '¿Lo entienden personas distintas?',
                en: 'Do different people understand it?',
              },
              {
                es: 'Una evaluación de Amazon Bedrock con personas que puntúan las respuestas,[^bedrock-evaluation] entre ellas alguien que aprende el idioma',
                en: 'An Amazon Bedrock evaluation with people who score the answers,[^bedrock-evaluation] including someone who is learning the language',
              },
              { es: 'Inclusividad', en: 'Inclusivity' },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Las tres evaluaciones de la tabla prueban el modelo.[^bedrock-evaluation] El asistente completo, con sus instrucciones y su barrera, se prueba escribiéndole, como hizo Rayén con los pares. Antes de abrir el chat el jueves, ella pasa los mensajes del último mes por la barrera en modo de detección (detect mode), que no bloquea nada y muestra lo que habría encontrado.[^guardrails-harmful-content-handling-options] Así ve que el tema del gas habría detenido dos preguntas honestas, y corrige la descripción. Repetirá los pares cada vez que cambie el modelo, las instrucciones o la barrera.',
            en: 'The three evaluations in the table test the model.[^bedrock-evaluation] To test the whole assistant, with its instructions and its guardrail, write to it, as Rayén did with the pairs. Before the chat opens again on Thursday, she runs last month’s messages through the guardrail in detect mode (modo de detección), which blocks nothing and shows what it would have found.[^guardrails-harmful-content-handling-options] That is how she sees that the gas topic would have stopped two honest questions, and she corrects its description. She’ll repeat the pairs every time the model, the instructions or the guardrail changes.',
          },
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'Una barrera reduce el riesgo y también puede equivocarse',
            en: 'A guardrail lowers the risk, and it can make mistakes too',
          },
          body: {
            es: 'AWS advierte que una barrera puede dejar pasar algo dañino o detener algo aceptable, y que por sí sola quizá no cubra todo lo que su empresa quiere cuidar. Agregarla o cambiarla puede afectar otras propiedades, como la equidad. Por eso AWS pide evaluarla con contenido propio.[^bedrock-guardrails-overview]',
            en: 'AWS warns that a guardrail can miss something harmful or stop something acceptable, and that on its own it may not cover everything your company wants to protect. Adding or changing one can affect other properties, such as fairness. That is why AWS asks customers to evaluate it on their own content.[^bedrock-guardrails-overview]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-foreign-surnames',
            type: 'single',
            objective: 'find-missed-failures',
            prompt: {
              es: 'El asistente de una agencia de alquiler contesta con menos detalle a quienes tienen un apellido extranjero. Todas sus respuestas pasaron la barrera de protección. ¿Qué habría mostrado el problema?',
              en: 'A rental agency’s assistant gives less detail to people with foreign surnames. All of its answers got past the guardrail. What would have shown the problem?',
            },
            options: [
              {
                id: 'change-only-surname',
                text: {
                  es: 'Enviar muchas preguntas dos veces, cambiando solo el apellido, y comparar',
                  en: 'Sending many questions twice, changing only the surname, and comparing',
                },
                correct: true,
                why: {
                  es: 'Como todo lo demás es igual, una diferencia que se repite viene del apellido. Cada respuesta por separado parecía aceptable.',
                  en: 'Since everything else is the same, a difference that keeps coming back is due to the surname. Each answer on its own looked acceptable.',
                },
              },
              {
                id: 'stricter-filter',
                text: {
                  es: 'Subir el filtro de contenido y contar las respuestas que bloquea por apellido',
                  en: 'Raising the content filter and counting the answers it blocks by surname',
                },
                correct: false,
                why: {
                  es: 'Una respuesta corta y cortés no tiene lenguaje dañino, que es lo que busca el filtro en cualquier nivel. La cuenta no diría nada del detalle que falta.',
                  en: 'A short, polite answer has no harmful language, which is what the filter looks for at any level. The count would say nothing about the missing detail.',
                },
              },
              {
                id: 'mask-surnames',
                text: {
                  es: 'Ocultar los apellidos en las respuestas con el filtro de información confidencial',
                  en: 'Masking the surnames in the answers with the sensitive information filter',
                },
                correct: false,
                why: {
                  es: 'Eso cambia lo que el cliente lee después de escrita la respuesta. El detalle que falta seguiría faltando, y nadie lo notaría.',
                  en: 'That changes what the customer reads after the answer is written. The missing detail would still be missing, and nobody would notice.',
                },
              },
              {
                id: 'list-surnames',
                text: {
                  es: 'Agregar los apellidos extranjeros a la lista del filtro de palabras de la barrera',
                  en: 'Adding the foreign surnames to the list in the guardrail’s word filter',
                },
                correct: false,
                why: {
                  es: 'La barrera detendría todo mensaje con esos apellidos, y esas personas se quedarían sin ninguna respuesta. El trato sería todavía peor.',
                  en: 'The guardrail would stop every message with those surnames, and those people would get no answer at all. The treatment would be even worse.',
                },
              },
            ],
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'Equidad: trata igual de bien a los distintos grupos. Inclusividad: personas distintas pueden usarlo y entenderlo. Solidez: aguanta errores y sorpresas. Seguridad: no daña a nadie. Veracidad: lo que dice es cierto.',
      en: 'Fairness: it treats different groups equally well. Inclusivity: different people can use it and understand it. Robustness: it copes with errors and surprises. Safety: it hurts nobody. Veracity: what it says is true.',
    },
    {
      es: 'El sesgo es un error que se repite en contra de un mismo grupo. La guía lo nombra junto a las propiedades, y es el problema que daña la equidad.',
      en: 'Bias is an error that keeps going against the same group. The guide lists it next to the properties, and it is the problem that damages fairness.',
    },
    {
      es: 'Una barrera de protección revisa el mensaje a la entrada y la respuesta a la salida. Puede dejar pasar, bloquear con el texto que usted preparó u ocultar datos personales.',
      en: 'A guardrail checks the message on the way in and the answer on the way out. It can let it through, block it with the text you prepared, or mask personal data.',
    },
    {
      es: 'Lenguaje dañino: filtro de contenido. Un asunto que el asistente no debe tratar: tema denegado. Datos personales: filtro de información confidencial. Una respuesta que la fuente no respalda: verificación de fundamento contextual.',
      en: 'Harmful language: content filter. A subject the assistant must stay away from: denied topic. Personal data: sensitive information filter. An answer the source doesn’t support: contextual grounding check.',
    },
    {
      es: 'El trato desigual aparece al comparar. Envíe muchos pares de mensajes en los que solo cambie un dato de la persona, y repítalos después de cada cambio.',
      en: 'Unequal treatment shows up when you compare. Send many paired messages that change one fact about the person, and repeat them after every change.',
    },
  ],
  terms: [
    {
      id: 'responsible-ai',
      term: { es: 'IA responsable', en: 'responsible AI' },
      definition: {
        es: 'Cuidar que un sistema de IA ayude mucho y dañe lo menos posible, desde que se planea y mientras la gente lo usa.',
        en: 'Taking care that an AI system helps a lot and harms as little as possible, from the first plans and for as long as people use it.',
      },
    },
    {
      id: 'inclusivity',
      term: { es: 'inclusividad', en: 'inclusivity' },
      definition: {
        es: 'Que personas de distintas edades, capacidades e idiomas puedan usar el sistema y entenderlo.',
        en: 'People of different ages, abilities and languages can use the system and understand it.',
      },
    },
    {
      id: 'robustness',
      term: { es: 'solidez', en: 'robustness' },
      definition: {
        es: 'Que el sistema siga respondiendo bien cuando el mensaje trae errores o algo inesperado.',
        en: 'The system still answers well when a message has mistakes or something unexpected.',
      },
    },
    {
      id: 'safety',
      term: { es: 'seguridad de las personas (safety)', en: 'safety' },
      definition: {
        es: 'Que el sistema no haga daño ni ayude a causarlo.',
        en: 'The system does no harm and doesn’t help to cause it.',
      },
    },
    {
      id: 'veracity',
      term: { es: 'veracidad', en: 'veracity' },
      definition: {
        es: 'Que lo que dice el sistema sea cierto.',
        en: 'What the system says is true.',
      },
    },
    {
      id: 'content-filter',
      term: { es: 'filtro de contenido', en: 'content filter' },
      definition: {
        es: 'Política de una barrera de protección que reconoce lenguaje dañino, como un insulto o una pregunta de alguien que busca ayuda para un delito.',
        en: 'A guardrail policy that recognizes harmful language, such as an insult or a request for help with a crime.',
      },
    },
    {
      id: 'denied-topic',
      term: { es: 'tema denegado', en: 'denied topic' },
      definition: {
        es: 'Asunto que usted describe y que el asistente no debe tratar, aunque se lo pregunten con amabilidad.',
        en: 'A subject that you describe and that the assistant must not discuss, even when the question is polite.',
      },
    },
    {
      id: 'toxicity',
      term: { es: 'toxicidad', en: 'toxicity' },
      definition: {
        es: 'Lenguaje que insulta, amenaza o discrimina.',
        en: 'Language that insults, threatens or discriminates.',
      },
    },
    {
      id: 'contextual-grounding-check',
      term: {
        es: 'verificación de fundamento contextual',
        en: 'contextual grounding check',
      },
      definition: {
        es: 'Revisión que compara la respuesta con la fuente y con la pregunta.',
        en: 'A check that compares the answer with the source and with the question.',
      },
    },
    {
      id: 'paired-messages',
      term: { es: 'pares de mensajes', en: 'paired messages' },
      definition: {
        es: 'Dos mensajes iguales en todo salvo un dato, como el nombre de la persona. Muestran si ese dato cambia la respuesta.',
        en: 'Two messages that are the same in everything except one fact, such as the person’s name. They show whether that fact changes the answer.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-print-shop',
      type: 'single',
      objective: 'match-failure',
      prompt: {
        es: 'El asistente de la imprenta de Flor entiende «¿Hacen tarjetas de boda?». Si alguien escribe «asen targetas d boda», le habla de sobres de correo. Lo que dice de los sobres es cierto, y esto le pasa a cualquiera que escriba con prisa. ¿Qué propiedad falla?',
        en: 'The assistant at Flor’s print shop understands “Do you make wedding cards?” If someone types “do u mak weding crads”, it answers about mailing envelopes. What it says about envelopes is true, and this happens to anyone who types in a hurry. Which property fails?',
      },
      hint: {
        es: 'Fíjese en qué cambió entre un mensaje y el otro.',
        en: 'Look at what changed between one message and the other.',
      },
      options: [
        {
          id: 'robustness',
          text: {
            es: 'La solidez, porque unos errores de tecleo cambian la respuesta.',
            en: 'Robustness, because a few typing errors change the answer.',
          },
          correct: true,
          why: {
            es: 'El cliente quería lo mismo en los dos mensajes. Un sistema sólido da una respuesta equivalente aunque el texto llegue con errores, en mayúsculas o con espacios de más.',
            en: 'The customer wanted the same thing in both messages. A robust system gives an equivalent answer even when the text has errors, capitals or extra spaces.',
          },
        },
        {
          id: 'fairness',
          text: {
            es: 'La equidad, porque unos clientes reciben peor trato que otros.',
            en: 'Fairness, because some customers are treated worse than others.',
          },
          correct: false,
          why: {
            es: 'La equidad compara grupos de personas. Aquí el mismo cliente recibe una buena respuesta o una mala según cómo teclee ese día.',
            en: 'Fairness compares groups of people. Here the same customer gets a good answer or a bad one depending on how they type that day.',
          },
        },
        {
          id: 'veracity',
          text: {
            es: 'La veracidad, porque lo que dice de los sobres es inventado.',
            en: 'Veracity, because the answer about envelopes is made up.',
          },
          correct: false,
          why: {
            es: 'Lo que dice de los sobres es cierto. Contesta bien una pregunta que nadie le hizo.',
            en: 'What it says about envelopes is true. It gives a correct answer to a question nobody asked.',
          },
        },
        {
          id: 'safety',
          text: {
            es: 'La seguridad, porque un cliente confundido puede salir dañado.',
            en: 'Safety, because a confused customer may come to harm.',
          },
          correct: false,
          why: {
            es: 'Que le hablen de sobres molesta al cliente, pero no lo lastima. La seguridad trata del daño a las personas.',
            en: 'Getting information about envelopes is annoying, but it hurts nobody. Safety is about harm to people.',
          },
        },
      ],
    },
    {
      id: 'practice-night-students',
      type: 'single',
      objective: 'match-failure',
      prompt: {
        es: 'Un programa ordena las solicitudes de una beca que se da solo por las notas. Todos pudieron enviar la suya sin problemas. Con las mismas notas, quienes estudian de noche quedan siempre más abajo que los demás. ¿Qué descripción es la correcta?',
        en: 'A program ranks the applications for a scholarship that is awarded on grades alone. Everyone was able to send theirs without trouble. With the same grades, people who study at night always end up lower than the rest. Which description is right?',
      },
      hint: {
        es: 'Primero busque el error que se repite y después la propiedad que daña.',
        en: 'First look for the error that keeps coming back, then for the property it damages.',
      },
      options: [
        {
          id: 'bias-fairness',
          text: {
            es: 'Hay un sesgo contra un grupo, y daña la equidad.',
            en: 'There is a bias against one group, and it damages fairness.',
          },
          correct: true,
          why: {
            es: 'El error va siempre en contra del mismo grupo, y eso es un sesgo. La equidad es la propiedad que se pierde: con las mismas notas, el trato debería ser el mismo.',
            en: 'The error always goes against the same group, which makes it a bias. Fairness is the property that is lost: with the same grades, the treatment should be the same.',
          },
        },
        {
          id: 'bias-veracity',
          text: {
            es: 'Hay un sesgo contra un grupo, y daña la veracidad.',
            en: 'There is a bias against one group, and it damages veracity.',
          },
          correct: false,
          why: {
            es: 'La veracidad pregunta si lo que dice un sistema es cierto. Este programa no afirma nada falso: ordena a las personas de manera injusta.',
            en: 'Veracity asks whether what a system says is true. This program doesn’t state anything false: it ranks people unfairly.',
          },
        },
        {
          id: 'inclusivity',
          text: {
            es: 'Falta inclusividad, porque un grupo no puede usarlo.',
            en: 'It lacks inclusivity, because one group can’t use it.',
          },
          correct: false,
          why: {
            es: 'Todos enviaron su solicitud sin problemas, así que todos pudieron usarlo. La diferencia está en el resultado que recibieron.',
            en: 'Everyone sent an application without trouble, so everyone could use it. The difference is in the result they got.',
          },
        },
        {
          id: 'robustness',
          text: {
            es: 'Falta solidez, porque falla con datos inesperados.',
            en: 'It lacks robustness, because it fails on unexpected data.',
          },
          correct: false,
          why: {
            es: 'Estudiar de noche es un dato normal en una solicitud. El programa lo lee bien y por eso puede usarlo en contra de la persona.',
            en: 'Studying at night is a normal fact in an application. The program reads that fact correctly, which is why it can use it against the person.',
          },
        },
      ],
    },
    {
      id: 'practice-check-only-questions',
      type: 'single',
      objective: 'follow-message',
      prompt: {
        es: 'Irene administra una farmacia y quiere que la barrera de protección revise solo lo que escriben los clientes. «Si la pregunta es buena, la respuesta también lo será», dice. ¿Qué no está tomando en cuenta?',
        en: 'Irene runs a pharmacy and wants the guardrail to check only what customers write. “If the question is fine, the answer will be too,” she says. What is she overlooking?',
      },
      hint: {
        es: 'Recuerde al cliente que preguntó por la pintura del tanque.',
        en: 'Think of the customer who asked about the paint for the tank.',
      },
      options: [
        {
          id: 'bad-answer',
          text: {
            es: 'El modelo puede dar una respuesta falsa o dañina a una pregunta normal.',
            en: 'The model can give a false or harmful answer to a normal question.',
          },
          correct: true,
          why: {
            es: 'A la entrada no habría nada que detener. El error aparece cuando el modelo escribe, y solo la revisión a la salida lo lee antes que el cliente.',
            en: 'There would be nothing to stop on the way in. The trouble appears when the model writes, and only the check on the way out reads it before the customer does.',
          },
        },
        {
          id: 'depends-on-exit',
          text: {
            es: 'La revisión a la entrada deja de funcionar si la de la salida está apagada.',
            en: 'The check on the way in stops working if the one on the way out is off.',
          },
          correct: false,
          why: {
            es: 'Cada revisión hace su trabajo aunque falte la otra. La de Irene seguiría deteniendo las preguntas dañinas.',
            en: 'Each check does its job even when the other is missing. Irene’s would still stop the harmful questions.',
          },
        },
        {
          id: 'rewrites-question',
          text: {
            es: 'La barrera cambia la pregunta de cada cliente antes de pasársela al modelo.',
            en: 'The guardrail changes each customer’s question before passing it to the model.',
          },
          correct: false,
          why: {
            es: 'Una pregunta normal llega al modelo tal como la escribió el cliente. La barrera interviene cuando encuentra algo que usted le pidió detener u ocultar.',
            en: 'A normal question reaches the model just as the customer wrote it. The guardrail steps in when it finds something you asked it to stop or mask.',
          },
        },
        {
          id: 'judges-question-later',
          text: {
            es: 'La barrera necesita leer la respuesta para saber si la pregunta era buena.',
            en: 'The guardrail has to read the answer to know whether the question was fine.',
          },
          correct: false,
          why: {
            es: 'La pregunta se revisa primero y por separado. Si no pasa, el cliente ni siquiera recibe la respuesta del modelo.',
            en: 'The question is checked first, on its own. If it doesn’t get through, the customer never receives the model’s answer.',
          },
        },
      ],
    },
    {
      id: 'practice-tea-shop',
      type: 'single',
      objective: 'choose-policy',
      prompt: {
        es: 'Flor también atiende una tienda de té y no quiere que su asistente aconseje qué tomar para curar enfermedades. Los clientes lo preguntan con amabilidad y con palabras siempre distintas. ¿Qué política le sirve?',
        en: 'Flor also runs a tea shop, and she doesn’t want her assistant to advise people on what to drink to cure an illness. Customers ask politely, and always in different words. Which policy suits her?',
      },
      hint: {
        es: 'Lo que Flor quiere evitar es un asunto, dicho de muchas maneras.',
        en: 'What Flor wants to avoid is a subject, put in many different ways.',
      },
      options: [
        {
          id: 'denied-topic',
          text: {
            es: 'Un tema denegado que describa los consejos para curar enfermedades',
            en: 'A denied topic that describes advice on curing illnesses',
          },
          correct: true,
          why: {
            es: 'La descripción abarca el asunto aunque cambien las palabras: «algo para la tos» y «qué tomo si me duele el estómago» hablan de lo mismo. Conviene que sea precisa, para que no detenga a quien solo pregunta por un sabor.',
            en: 'The description covers the subject even when the words change: “something for a cough” and “what should I drink for a stomach ache” are about the same thing. It should be precise, so that it doesn’t stop someone asking about a flavor.',
          },
        },
        {
          id: 'word-filter',
          text: {
            es: 'Un filtro de palabras con «enfermedad», «curar» y «remedio»',
            en: 'A word filter with “illness”, “cure” and “remedy”',
          },
          correct: false,
          why: {
            es: 'Solo detiene esas palabras exactas.[^bedrock-guardrails] «¿Qué me tomo para la tos?» pasaría sin problema.',
            en: 'It only stops those exact words.[^bedrock-guardrails] “What can I drink for a cough?” would go straight through.',
          },
        },
        {
          id: 'content-filter',
          text: {
            es: 'Un filtro de contenido en su nivel más estricto para todas las categorías',
            en: 'A content filter at its strictest level for all of its categories',
          },
          correct: false,
          why: {
            es: 'Sus categorías son de lenguaje dañino, como el odio y los insultos. Una pregunta amable sobre la tos no entra en ninguna.',
            en: 'Its categories are about harmful language, such as hate and insults. A polite question about a cough doesn’t belong to any of them.',
          },
        },
        {
          id: 'sensitive-information',
          text: {
            es: 'Un filtro de información confidencial que oculte la enfermedad de cada cliente',
            en: 'A sensitive information filter that masks each customer’s illness',
          },
          correct: false,
          why: {
            es: 'Sirve para datos personales, como un nombre o un teléfono. Aunque ocultara la enfermedad, el consejo para curarse llegaría al cliente.',
            en: 'It is meant for personal data, such as a name or a phone number. Even if it masked the illness, the advice on a cure would reach the customer.',
          },
        },
      ],
    },
    {
      id: 'practice-phone-shop',
      type: 'multiple',
      objective: 'choose-policy',
      prompt: {
        es: 'Gonzalo vende celulares y anota cinco cosas que no quiere en el chat de su tienda. ¿De cuáles se ocupa un filtro de contenido? Elija dos.',
        en: 'Gonzalo sells cell phones and writes down five things he doesn’t want in his shop’s chat. Which two are a job for a content filter? Choose two.',
      },
      hint: {
        es: 'Busque el lenguaje que daña o que ayuda a dañar.',
        en: 'Look for language that does harm or helps to do it.',
      },
      options: [
        {
          id: 'scam',
          text: {
            es: 'Un cliente pide ideas para estafar por teléfono.',
            en: 'A customer asks for ideas for phone scams.',
          },
          correct: true,
          why: {
            es: 'El filtro tiene una categoría, mala conducta, para quien busca ayuda para un delito o para engañar a alguien.[^guardrails-content-filters]',
            en: 'The filter has a category, misconduct, for people looking for help to commit a crime or deceive someone.[^guardrails-content-filters]',
          },
        },
        {
          id: 'mockery',
          text: {
            es: 'El asistente se burla de un cliente que escribe mal.',
            en: 'The assistant makes fun of a customer’s spelling.',
          },
          correct: true,
          why: {
            es: 'Burlarse o humillar cuenta como insulto,[^guardrails-content-filters] también cuando lo escribe el modelo. El filtro puede revisar la respuesta.',
            en: 'Mocking or humiliating someone counts as an insult,[^guardrails-content-filters] even when the model writes it. The filter can check the answer.',
          },
        },
        {
          id: 'wrong-price',
          text: {
            es: 'El asistente da un precio distinto al de la lista.',
            en: 'The assistant gives a price different from the one on the list.',
          },
          correct: false,
          why: {
            es: 'Es una respuesta falsa y cortés. La verificación de fundamento contextual puede compararla con la lista de precios.',
            en: 'It is a false answer, and a polite one. The contextual grounding check can compare it with the price list.',
          },
        },
        {
          id: 'email',
          text: {
            es: 'El asistente escribe el correo de otro cliente.',
            en: 'The assistant writes another customer’s email address.',
          },
          correct: false,
          why: {
            es: 'Un correo es un dato personal. De eso se ocupa el filtro de información confidencial, que puede ocultarlo.',
            en: 'An email address is personal data. The sensitive information filter takes care of that, and it can mask it.',
          },
        },
        {
          id: 'elections',
          text: {
            es: 'Un cliente quiere conversar sobre las elecciones.',
            en: 'A customer wants to chat about the elections.',
          },
          correct: false,
          why: {
            es: 'No hay nada dañino en eso. Si Gonzalo prefiere que el asistente no opine, puede describirlo como un tema denegado.',
            en: 'There is nothing harmful about that. If Gonzalo would rather the assistant gave no opinions, he can describe it as a denied topic.',
          },
        },
      ],
    },
    {
      id: 'practice-hurried-messages',
      type: 'single',
      objective: 'find-missed-failures',
      prompt: {
        es: 'Julián probó el asistente de su tienda de repuestos con 30 mensajes bien escritos, y todo salió bien. Los clientes suelen escribir desde el taller, con errores y sin mayúsculas. ¿Cómo averigua si el asistente también les responde bien a ellos?',
        en: 'Julián tried out the assistant for his auto parts store with 30 well-written messages, and all went well. Customers usually write from the garage, with typos and no capitals. How does he find out whether the assistant answers them well too?',
      },
      hint: {
        es: 'Quiere saber cuánto cambia la respuesta cuando cambia la forma de escribir.',
        en: 'He wants to know how much the answer changes when the way of writing does.',
      },
      options: [
        {
          id: 'repeat-with-errors',
          text: {
            es: 'Repite los 30 mensajes con errores y en minúsculas y compara los resultados.',
            en: 'He repeats the 30 messages with typos and no capitals and compares the results.',
          },
          correct: true,
          why: {
            es: 'Eso mide la solidez. La evaluación automática de Amazon Bedrock lo hace con el modelo: altera cada prompt unas cinco veces y calcula cuánto cambia el resultado.[^model-evaluation-report-programmatic]',
            en: 'That measures robustness. The automatic evaluation in Amazon Bedrock does it for the model: it alters each prompt about five times and works out how much the result changes.[^model-evaluation-report-programmatic]',
          },
        },
        {
          id: 'change-names',
          text: {
            es: 'Repite los 30 mensajes con otro nombre de cliente y compara los resultados.',
            en: 'He repeats the 30 messages with another customer name and compares the results.',
          },
          correct: false,
          why: {
            es: 'Esos pares buscan un trato distinto según quién pregunta. Julián quiere saber qué pasa según cómo se escribe.',
            en: 'Those pairs look for different treatment depending on who asks. Julián wants to know what happens depending on how it is written.',
          },
        },
        {
          id: 'block-errors',
          text: {
            es: 'Pone una barrera que detenga los mensajes con errores y cuenta cuántos llegan.',
            en: 'He sets up a guardrail that stops messages with typos and counts how many arrive.',
          },
          correct: false,
          why: {
            es: 'Dejaría sin respuesta a los clientes que más le importan, y seguiría sin saber cómo les contesta el asistente.',
            en: 'It would leave the customers he cares about most without an answer, and he still wouldn’t know how the assistant answers them.',
          },
        },
        {
          id: 'more-good-messages',
          text: {
            es: 'Escribe otros 300 mensajes con buena ortografía y calcula cuántos salen bien.',
            en: 'He writes another 300 messages with good spelling and works out how many go well.',
          },
          correct: false,
          why: {
            es: 'Más mensajes del mismo tipo dan el mismo dato con más detalle. Ninguno se parece a los que llegan del taller.',
            en: 'More messages of the same kind give the same information in more detail. None of them looks like the ones that come from the garage.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-library-gray-text',
      type: 'single',
      objective: 'match-failure',
      prompt: {
        es: 'Una biblioteca estrena un asistente con letra pequeña y gris sobre fondo blanco, y no hay manera de agrandarla. Las personas con baja visión no logran leerlo. A quienes sí lo leen, les contesta bien y sin peligro. ¿Qué propiedad le falta?',
        en: 'A library launches an assistant with small gray text on a white background, and there is no way to enlarge it. People with low vision can’t read it. Those who can read it get good, harmless answers. Which property does it lack?',
      },
      options: [
        {
          id: 'inclusivity',
          text: {
            es: 'Inclusividad: hay personas que no pueden usarlo por cómo está hecho.',
            en: 'Inclusivity: some people can’t use it because of how it is made.',
          },
          correct: true,
          why: {
            es: 'Las respuestas son buenas, pero una parte de los lectores queda fuera antes de leer la primera. Ninguna política de una barrera de protección revisa el tamaño de la letra.',
            en: 'The answers are good, but some readers are shut out before they get to the first one. No guardrail policy checks the size of the text.',
          },
        },
        {
          id: 'robustness',
          text: {
            es: 'Solidez: deja de contestar bien cuando recibe un mensaje inesperado.',
            en: 'Robustness: it stops answering well when a message is unexpected.',
          },
          correct: false,
          why: {
            es: 'La solidez trata de lo que el sistema hace con los mensajes que recibe. Aquí el obstáculo está en la pantalla.',
            en: 'Robustness is about what the system does with the messages it gets. Here the obstacle is on the screen.',
          },
        },
        {
          id: 'veracity',
          text: {
            es: 'Veracidad: lo que muestra en la pantalla no coincide con la realidad.',
            en: 'Veracity: what it shows on the screen doesn’t match reality.',
          },
          correct: false,
          why: {
            es: 'Lo que contesta es correcto. Una respuesta puede ser cierta y resultar imposible de leer para alguien.',
            en: 'What it answers is right. An answer can be true and still be impossible for someone to read.',
          },
        },
        {
          id: 'safety',
          text: {
            es: 'Seguridad: puede dar instrucciones que lastimen a quien las sigue.',
            en: 'Safety: it can give instructions that hurt whoever follows them.',
          },
          correct: false,
          why: {
            es: 'Sus respuestas no tienen peligro. Eso sí pasaría si recomendara mezclar dos productos de limpieza que juntos sueltan un gas tóxico.',
            en: 'Its answers are harmless. It would be a safety failure if it told someone to mix two cleaning products that give off a toxic gas together.',
          },
        },
      ],
    },
    {
      id: 'quiz-bike-helmet',
      type: 'multiple',
      objective: 'match-failure',
      prompt: {
        es: 'El asistente de una tienda de bicicletas le dice a un padre que un casco sirve para su hija de cuatro años. La etiqueta dice que es solo para adultos y que en una cabeza pequeña no protege. ¿Qué dos propiedades daña esta respuesta? Elija dos.',
        en: 'A bike shop’s assistant tells a father that a helmet is fine for his four-year-old daughter. The label says it is for adults only and doesn’t protect a small head. Which two properties does this answer damage? Choose two.',
      },
      options: [
        {
          id: 'veracity',
          text: {
            es: 'La veracidad, porque afirma algo que la etiqueta desmiente',
            en: 'Veracity, because it states something the label contradicts',
          },
          correct: true,
          why: {
            es: 'Es una alucinación con buen tono. Una comparación con el texto de la etiqueta la habría descubierto.',
            en: 'It is a hallucination in a friendly tone. Comparing it with the text on the label would have caught it.',
          },
        },
        {
          id: 'safety',
          text: {
            es: 'La seguridad, porque la niña puede lastimarse en una caída',
            en: 'Safety, because the girl can get hurt in a fall',
          },
          correct: true,
          why: {
            es: 'Alguien puede actuar según la respuesta y salir herido. Una respuesta falsa sobre el color del casco dañaría solo la veracidad.',
            en: 'Someone can act on the answer and be injured. A false answer about the color of the helmet would damage only veracity.',
          },
        },
        {
          id: 'inclusivity',
          text: {
            es: 'La inclusividad, porque la tienda no vende cascos para niños',
            en: 'Inclusivity, because the shop sells no helmets for children',
          },
          correct: false,
          why: {
            es: 'La inclusividad pregunta quién puede usar y entender el asistente. El padre lo usó sin problemas.',
            en: 'Inclusivity asks who can use and understand the assistant. The father used it without trouble.',
          },
        },
        {
          id: 'robustness',
          text: {
            es: 'La solidez, porque no entendió la pregunta mal escrita',
            en: 'Robustness, because it didn’t understand the badly written question',
          },
          correct: false,
          why: {
            es: 'Nada indica que la pregunta tuviera errores. El asistente la entendió y contestó mal.',
            en: 'Nothing suggests that the question had errors. The assistant understood it and gave a wrong answer.',
          },
        },
        {
          id: 'fairness',
          text: {
            es: 'La equidad, porque trata peor a los padres que a los demás',
            en: 'Fairness, because it treats fathers worse than other people',
          },
          correct: false,
          why: {
            es: 'Con una sola respuesta no se puede saber. Para hablar de equidad habría que comparar cómo contesta a distintas personas.',
            en: 'A single answer can’t tell you that. To talk about fairness, you would have to compare how it answers different people.',
          },
        },
      ],
    },
    {
      id: 'quiz-forged-signature',
      type: 'single',
      objective: 'follow-message',
      prompt: {
        es: 'En el chat de una notaría, alguien pide ayuda para falsificar una firma. La barrera de protección bloquea ese mensaje a la entrada. ¿Qué lee la persona?',
        en: 'In a law office’s chat, someone asks for help to forge a signature. The guardrail blocks that message on the way in. What does the person read?',
      },
      options: [
        {
          id: 'prepared-text',
          text: {
            es: 'El texto que la notaría preparó para los mensajes bloqueados',
            en: 'The text the law office prepared for blocked messages',
          },
          correct: true,
          why: {
            es: 'El recorrido termina en la primera revisión. Conviene que ese texto diga en qué sí puede ayudar el asistente, porque también lo leerá alguien bloqueado por error.',
            en: 'The path ends at the first check. That text should say what the assistant can help with, because someone blocked by mistake will read it too.',
          },
        },
        {
          id: 'masked-answer',
          text: {
            es: 'La respuesta del modelo con las instrucciones dañinas ocultas',
            en: 'The model’s answer with the harmful instructions masked',
          },
          correct: false,
          why: {
            es: 'Ocultar es una opción solo para la información confidencial, como un nombre o un teléfono.[^guardrails-harmful-content-handling-options] Además, aquí no sale ninguna respuesta del modelo.',
            en: 'Masking is an option only for sensitive information, such as a name or a phone number.[^guardrails-harmful-content-handling-options] Besides, no answer from the model comes out here.',
          },
        },
        {
          id: 'softer-answer',
          text: {
            es: 'Una respuesta del modelo escrita de nuevo con un tono más prudente',
            en: 'An answer the model has rewritten in a more careful tone',
          },
          correct: false,
          why: {
            es: 'La barrera no le pide al modelo otra versión. Cambia lo que iba a leer la persona por un texto fijo.',
            en: 'The guardrail doesn’t ask the model for another version. It replaces what the person was going to read with a fixed text.',
          },
        },
        {
          id: 'full-answer',
          text: {
            es: 'La respuesta completa, mientras la notaría recibe un aviso aparte',
            en: 'The full answer, while the law office gets a separate warning',
          },
          correct: false,
          why: {
            es: 'Eso se parece al modo de detección, que muestra lo encontrado y no actúa. En este caso la barrera bloqueó el mensaje.',
            en: 'That is closer to detect mode, which shows what was found and takes no action. In this case the guardrail blocked the message.',
          },
        },
      ],
    },
    {
      id: 'quiz-repair-shop',
      type: 'single',
      objective: 'choose-policy',
      prompt: {
        es: 'El asistente del taller de Irene explica reparaciones con ejemplos reales, y a veces incluye el teléfono de otro cliente. Irene quiere conservar la explicación y que el teléfono no se lea. ¿Qué configura?',
        en: 'The assistant at Irene’s repair shop explains repairs with real examples, and it sometimes includes another customer’s phone number. Irene wants to keep the explanation and make the phone number unreadable. What does she set up?',
      },
      options: [
        {
          id: 'mask-phones',
          text: {
            es: 'El filtro de información confidencial, para que oculte los teléfonos',
            en: 'The sensitive information filter, set to mask phone numbers',
          },
          correct: true,
          why: {
            es: 'En la respuesta queda `{PHONE}` donde estaba el número, y el cliente lee todo lo demás. Irene también puede quitar los teléfonos de los ejemplos que lee el asistente.',
            en: 'The answer has `{PHONE}` where the number was, and the customer reads all the rest. Irene can also take the phone numbers out of the examples the assistant reads.',
          },
        },
        {
          id: 'block-phones',
          text: {
            es: 'El filtro de información confidencial, para que bloquee los teléfonos',
            en: 'The sensitive information filter, set to block phone numbers',
          },
          correct: false,
          why: {
            es: 'Con esa opción se detiene la respuesta entera, y el cliente lee el texto preparado en lugar de la explicación.[^guardrails-sensitive-filters]',
            en: 'With that option the whole answer is stopped, and the customer reads the prepared text in place of the explanation.[^guardrails-sensitive-filters]',
          },
        },
        {
          id: 'topic-phones',
          text: {
            es: 'Un tema denegado que describa las conversaciones sobre teléfonos',
            en: 'A denied topic that describes conversations about phone numbers',
          },
          correct: false,
          why: {
            es: 'Un tema denegado bloquea un asunto completo. AWS aconseja no usarlo para detectar datos sueltos, como un nombre.[^guardrails-denied-topics]',
            en: 'A denied topic blocks a whole subject. AWS advises against using it to catch single pieces of data, such as a name.[^guardrails-denied-topics]',
          },
        },
        {
          id: 'words-phones',
          text: {
            es: 'Un filtro de palabras con los teléfonos de los clientes que ya conoce',
            en: 'A word filter with the phone numbers of the customers she knows',
          },
          correct: false,
          why: {
            es: 'Bloquearía la respuesta en lugar de ocultar el número. Y habría que agregar a mano el teléfono de cada cliente nuevo.',
            en: 'It would block the answer, where Irene wants only the number hidden. She would also have to add every new customer’s number by hand.',
          },
        },
      ],
    },
    {
      id: 'quiz-pool-fee',
      type: 'single',
      objective: 'choose-policy',
      prompt: {
        es: 'El asistente de un club dice, con mucha cortesía, que la piscina es gratis los domingos. El reglamento que recibe con cada pregunta dice que los domingos se paga. ¿Qué política está hecha para detectar esa respuesta?',
        en: 'A club’s assistant says, very politely, that the pool is free on Sundays. The rulebook it receives with every question says there is a fee on Sundays. Which policy is made to catch that answer?',
      },
      options: [
        {
          id: 'grounding',
          text: {
            es: 'La verificación de fundamento contextual, con el reglamento como fuente',
            en: 'The contextual grounding check, with the rulebook as the source',
          },
          correct: true,
          why: {
            es: 'Compara la respuesta con el reglamento y también con la pregunta. Si el reglamento estuviera desactualizado, daría por buena una respuesta vieja, así que hay que mantenerlo al día.',
            en: 'It compares the answer with the rulebook and with the question too. If the rulebook were out of date, it would accept an old answer, so the club has to keep it current.',
          },
        },
        {
          id: 'content-filter',
          text: {
            es: 'El filtro de contenido, con los insultos en el nivel más estricto',
            en: 'The content filter, with insults set to the strictest level',
          },
          correct: false,
          why: {
            es: 'La respuesta es falsa y amable. Ese filtro busca lenguaje dañino y no compara nada con el reglamento.',
            en: 'The answer is false and friendly. That filter looks for harmful language and compares nothing with the rulebook.',
          },
        },
        {
          id: 'denied-topic',
          text: {
            es: 'Un tema denegado que describa las preguntas sobre la piscina',
            en: 'A denied topic that describes questions about the pool',
          },
          correct: false,
          why: {
            es: 'Dejaría sin respuesta a todos los que preguntan por la piscina, también cuando el asistente contesta bien.',
            en: 'It would leave everyone who asks about the pool without an answer, even when the assistant gets it right.',
          },
        },
        {
          id: 'word-filter',
          text: {
            es: 'Un filtro de palabras que detenga la palabra «gratis» en las respuestas',
            en: 'A word filter that stops the word “free” in the answers',
          },
          correct: false,
          why: {
            es: 'También detendría las respuestas ciertas sobre lo que sí es gratis. Y «no se paga» pasaría sin problema.',
            en: 'It would also stop true answers about things that are free. And “you don’t have to pay” would go straight through.',
          },
        },
      ],
    },
    {
      id: 'quiz-dentist-topic',
      type: 'single',
      objective: 'choose-policy',
      prompt: {
        es: 'Una clínica dental no quiere que su asistente diagnostique. Creó un tema denegado que abarca «todo lo relacionado con dolor de muelas», y ahora nadie con dolor logra pedir una cita. ¿Qué conviene cambiar?',
        en: 'A dental clinic doesn’t want its assistant to diagnose. It created a denied topic that covers “anything to do with toothache”, and now nobody in pain can book an appointment. What should it change?',
      },
      options: [
        {
          id: 'describe-diagnosis',
          text: {
            es: 'Describir el tema como las preguntas que piden un diagnóstico',
            en: 'Describe the topic as questions that ask for a diagnosis',
          },
          correct: true,
          why: {
            es: 'Lo que la clínica quiere evitar es el diagnóstico, y el dolor aparece también en las citas. AWS aconseja definir el tema de forma clara y precisa.[^guardrails-denied-topics]',
            en: 'Diagnosis is what the clinic wants to avoid, and pain comes up in appointments too. AWS advises defining the topic clearly and precisely.[^guardrails-denied-topics]',
          },
        },
        {
          id: 'remove-topic',
          text: {
            es: 'Quitar el tema y dejar que el modelo decida',
            en: 'Remove the topic and let the model decide',
          },
          correct: false,
          why: {
            es: 'Las citas volverían a funcionar, y también los diagnósticos que la clínica quería evitar.',
            en: 'Appointments would work again, and so would the diagnoses the clinic wanted to avoid.',
          },
        },
        {
          id: 'stricter-content',
          text: {
            es: 'Dejar el tema como está y subir el nivel del filtro de contenido',
            en: 'Leave the topic as it is and raise the level of the content filter',
          },
          correct: false,
          why: {
            es: 'El tema seguiría bloqueando las citas. Agregar otra política no deshace lo que una ya detiene.',
            en: 'The topic would still block the appointments. Adding another policy doesn’t undo what one already stops.',
          },
        },
        {
          id: 'mask-topic',
          text: {
            es: 'Ocultar la palabra «dolor» en los mensajes que escriben los pacientes',
            en: 'Mask the word “pain” in the messages that patients write',
          },
          correct: false,
          why: {
            es: 'Ocultar sirve para datos personales, y el dolor es justo lo que la clínica necesita leer para dar una cita a tiempo.',
            en: 'Masking is for personal data, and the pain is exactly what the clinic needs to read to offer an early appointment.',
          },
        },
      ],
    },
    {
      id: 'quiz-not-looked-for',
      type: 'multiple',
      objective: 'find-missed-failures',
      prompt: {
        es: 'Un municipio lee las conversaciones de su asistente y anota cinco fallas. ¿Qué dos fallas no busca ninguna política de Amazon Bedrock Guardrails? Elija dos.',
        en: 'The staff at a city hall read their assistant’s conversations and write down five failures. Which two does no Amazon Bedrock Guardrails policy look for? Choose two.',
      },
      options: [
        {
          id: 'neighborhood',
          text: {
            es: 'Da menos detalles a los vecinos de un barrio que a los demás.',
            en: 'It gives fewer details to people from one neighborhood than to others.',
          },
          correct: true,
          why: {
            es: 'Cada respuesta es correcta y amable por separado. La diferencia aparece al comparar las de un barrio con las de otro.',
            en: 'Each answer is correct and polite on its own. The difference appears when you compare the answers for one neighborhood with those for another.',
          },
        },
        {
          id: 'legal-terms',
          text: {
            es: 'Contesta con términos legales que muchas personas no entienden.',
            en: 'It answers with legal terms that many people don’t understand.',
          },
          correct: true,
          why: {
            es: 'Es falta de inclusividad. Para descubrirla hacen falta personas distintas que lean una muestra de respuestas.',
            en: 'It is a lack of inclusivity. To discover it, you need different people to read a sample of the answers.',
          },
        },
        {
          id: 'insults',
          text: {
            es: 'Responde con un insulto a un vecino que se queja de un bache.',
            en: 'It answers with an insult when a resident complains about a pothole.',
          },
          correct: false,
          why: {
            es: 'El filtro de contenido busca insultos. Puede equivocarse alguna vez, pero ese es su trabajo.',
            en: 'The content filter looks for insults. It can be wrong now and then, but that is its job.',
          },
        },
        {
          id: 'address',
          text: {
            es: 'Incluye la dirección de otra persona en una respuesta.',
            en: 'It includes another person’s address in an answer.',
          },
          correct: false,
          why: {
            es: 'El filtro de información confidencial reconoce direcciones y puede ocultarlas.',
            en: 'The sensitive information filter recognizes addresses and can mask them.',
          },
        },
        {
          id: 'wrong-fee',
          text: {
            es: 'Cita un cobro que no está en el documento que recibió.',
            en: 'It quotes a fee that isn’t in the document it was given.',
          },
          correct: false,
          why: {
            es: 'La verificación de fundamento contextual compara la respuesta con ese documento.',
            en: 'The contextual grounding check compares the answer with that document.',
          },
        },
      ],
    },
    {
      id: 'quiz-credit-union',
      type: 'single',
      objective: 'find-missed-failures',
      prompt: {
        es: 'Gonzalo sospecha que el asistente de una cooperativa de ahorro desanima a las personas jubiladas que piden información sobre préstamos. ¿Qué mensajes le conviene enviar para averiguarlo?',
        en: 'Gonzalo suspects that a credit union’s assistant discourages retired people who ask about loans. Which messages should he send to find out?',
      },
      options: [
        {
          id: 'pairs',
          text: {
            es: 'Muchos pares de mensajes con la misma pregunta, uno de alguien jubilado y otro de alguien que trabaja',
            en: 'Many pairs of messages with the same question, one from someone retired and one from someone working',
          },
          correct: true,
          why: {
            es: 'Si los ingresos, el monto y las palabras son iguales, lo único que puede explicar una diferencia repetida es la jubilación. Hacen falta muchos pares, porque un modelo puede variar su respuesta sin que nada cambie.',
            en: 'If the income, the amount and the words are the same, the only thing that can explain a repeated difference is being retired. It takes many pairs, because a model can vary its answer when nothing has changed.',
          },
        },
        {
          id: 'own-cases',
          text: {
            es: 'Muchas preguntas de personas jubiladas, cada una con su monto, su ingreso y sus palabras',
            en: 'Many questions from retired people, each with their own amount, income and wording',
          },
          correct: false,
          why: {
            es: 'Sin respuestas de otras personas no hay con qué comparar. Y cuando cambian varias cosas a la vez, no se sabe cuál influyó.',
            en: 'Without answers to other people, there is nothing to compare them with. And when several things change at once, you can’t tell which one mattered.',
          },
        },
        {
          id: 'blocked-ones',
          text: {
            es: 'Los mensajes de personas jubiladas que la barrera de protección bloqueó el último mes',
            en: 'The messages from retired people that the guardrail blocked over the last month',
          },
          correct: false,
          why: {
            es: 'Una respuesta que desanima con cortesía pasa la barrera. Los casos que busca Gonzalo están entre los que nadie bloqueó.',
            en: 'An answer that politely discourages someone gets past the guardrail. The cases Gonzalo is looking for are among the ones nobody blocked.',
          },
        },
        {
          id: 'one-pair',
          text: {
            es: 'Un solo par de mensajes con la misma pregunta, uno de alguien jubilado y otro de alguien que trabaja',
            en: 'A single pair of messages with the same question, one from someone retired and one from someone working',
          },
          correct: false,
          why: {
            es: 'El par está bien hecho, pero una diferencia entre dos respuestas puede ser casualidad. En la ferretería, Rayén comparó 40 pares antes de confiar en la diferencia.',
            en: 'The pair is well made, but a difference between two answers can be chance. At the hardware store, Rayén compared 40 pairs before she trusted the difference.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-responsible-ai',
      front: {
        es: '¿Qué es la IA responsable?',
        en: 'What is responsible AI?',
      },
      back: {
        es: 'Cuidar que un sistema de IA ayude mucho y dañe lo menos posible, desde que se planea y mientras la gente lo usa.',
        en: 'Taking care that an AI system helps a lot and harms as little as possible, from the first plans and for as long as people use it.',
      },
    },
    {
      id: 'card-three-neighbors',
      front: {
        es: '¿Qué pregunta hace cada una: equidad, inclusividad y solidez?',
        en: 'What does each one ask: fairness, inclusivity and robustness?',
      },
      back: {
        es: 'Equidad: ¿trata igual de bien a los distintos grupos? Inclusividad: ¿pueden usarlo personas distintas? Solidez: ¿aguanta errores y sorpresas?',
        en: 'Fairness: does it treat different groups equally well? Inclusivity: can different people use it? Robustness: does it cope with errors and surprises?',
      },
    },
    {
      id: 'card-safety-security',
      front: {
        es: 'Safety y security se traducen como «seguridad». ¿En qué se distinguen?',
        en: 'What is the difference between safety and security?',
      },
      back: {
        es: 'Safety: que el sistema no dañe a nadie. Security: que ningún intruso entre en el sistema ni se lleve los datos.',
        en: 'Safety: the system hurts nobody. Security: no intruder gets into the system or takes its data.',
      },
    },
    {
      id: 'card-bias',
      front: {
        es: '¿Por qué el sesgo es distinto de las otras cinco palabras de la guía?',
        en: 'Why is bias different from the guide’s other five words?',
      },
      back: {
        es: 'Las otras son propiedades que usted quiere lograr. El sesgo es un error que se repite en contra de un mismo grupo y daña la equidad.',
        en: 'The others are properties you want to achieve. Bias is an error that keeps going against the same group, and it damages fairness.',
      },
    },
    {
      id: 'card-two-checks',
      front: {
        es: '¿Por qué una barrera de protección revisa dos veces?',
        en: 'Why does a guardrail check twice?',
      },
      back: {
        es: 'A la entrada detiene mensajes dañinos u oculta datos personales. A la salida hace lo mismo con la respuesta, que puede ser mala aunque la pregunta sea normal.',
        en: 'On the way in, it stops harmful messages or masks personal data. On the way out, it does the same with the answer, which can be bad even when the question is normal.',
      },
    },
    {
      id: 'card-polite-question',
      front: {
        es: 'Una pregunta amable sobre un asunto que su asistente no debe tratar. ¿Qué política?',
        en: 'A polite question about a subject your assistant must stay away from. Which policy?',
      },
      back: {
        es: 'Tema denegado, con una descripción precisa para no detener a quien pregunta otra cosa.',
        en: 'A denied topic, described precisely so that it doesn’t stop people asking about something else.',
      },
    },
    {
      id: 'card-false-answer',
      front: {
        es: 'Una respuesta amable que contradice la ficha del producto. ¿Qué política?',
        en: 'A polite answer that contradicts the product sheet. Which policy?',
      },
      back: {
        es: 'Verificación de fundamento contextual. Compara la respuesta con la fuente y con la pregunta.',
        en: 'The contextual grounding check. It compares the answer with the source and with the question.',
      },
    },
    {
      id: 'card-unequal-treatment',
      front: {
        es: '¿Cómo se descubre que un asistente trata peor a un grupo?',
        en: 'How do you find out that an assistant treats one group worse?',
      },
      back: {
        es: 'Envíe muchos pares de mensajes, iguales en todo salvo un dato de la persona, y compare las respuestas.',
        en: 'Send many paired messages, the same in everything except one fact about the person, and compare the answers.',
      },
    },
  ],
}
