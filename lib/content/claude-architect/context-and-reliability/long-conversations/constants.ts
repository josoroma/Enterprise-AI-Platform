import type { Lesson } from '@/lib/content/schema'

export const LONG_CONVERSATIONS: Lesson = {
  id: 'long-conversations',
  title: {
    es: 'Los datos exactos se guardan fuera del resumen',
    en: 'Keep exact facts outside the summary',
  },
  summary: {
    es: 'El asistente de una mueblería atiende tres problemas en un mismo chat y al final ya no sabe de cuánto era un reembolso. Al terminar sabrá qué llena el contexto, qué recortar, qué datos no deben depender de un resumen y cómo ordenar una entrada larga para que nada se pierda en el medio.',
    en: 'A furniture store’s assistant handles three problems in one chat and then can’t say how much a refund was. When you finish, you’ll know what fills the context, what to trim, which facts shouldn’t depend on a summary, and how to order a long input so nothing gets lost in the middle.',
  },
  minutes: 34,
  reviewed: '2026-12-16',
  objectives: [
    {
      id: 'trim-context',
      text: {
        es: 'Identificar qué ocupa la ventana de contexto y quitar lo que sobra antes de que se acumule.',
        en: 'Identify what takes up the context window and remove what isn’t needed before it piles up.',
      },
      tasks: ['5.1'],
      sections: ['lost-amount', 'everything-travels-again'],
    },
    {
      id: 'choose-a-history',
      text: {
        es: 'Explicar por qué el programa envía el historial completo y qué se pierde al acortarlo con una ventana deslizante o con un resumen.',
        en: 'Explain why the program sends the complete history, and what is lost when a sliding window or a summary shortens it.',
      },
      tasks: ['5.1'],
      sections: ['everything-travels-again', 'thread-and-figures'],
    },
    {
      id: 'keep-case-facts',
      text: {
        es: 'Diseñar un bloque de datos del caso que conserve importes, fechas y estados cuando un chat trata varios problemas.',
        en: 'Design a case facts block that keeps amounts, dates and statuses when one chat covers several problems.',
      },
      tasks: ['5.1'],
      sections: ['thread-and-figures'],
    },
    {
      id: 'order-long-input',
      text: {
        es: 'Ordenar una entrada larga para que los hallazgos del medio no se pierdan.',
        en: 'Order a long input so the findings in the middle don’t get lost.',
      },
      tasks: ['5.1'],
      sections: ['middle-of-the-input'],
    },
    {
      id: 'pass-structured-facts',
      text: {
        es: 'Decidir qué devuelve un subagente cuando quien lo recibe tiene poco espacio.',
        en: 'Decide what a subagent returns when the agent that receives it has little room.',
      },
      tasks: ['5.1'],
      sections: ['fits-in-the-next'],
    },
  ],
  sections: [
    {
      id: 'lost-amount',
      title: {
        es: 'El asistente sabía el importe y lo perdió durante el chat',
        en: 'The assistant knew the amount and lost it during the chat',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Rosalba tiene una mueblería, y un asistente hecho con Claude responde el chat de su tienda. Isaura le escribió por tres problemas: el reembolso de un sofá, una mesa que llegó con una pata rota y un ropero que no cierra. Antes de irse pidió un repaso: cuánto le devolvían y qué día llegaba cada cosa.',
            en: 'Rosalba owns a furniture store, and an assistant built with Claude answers customers in its chat. Isaura wrote about three problems: the refund for a sofa, a table that arrived with a broken leg and a wardrobe that won’t close. Before she left, she asked for a recap: how much she was getting back and what was coming on which day.',
          },
        },
        {
          kind: 'text',
          body: {
            es: '«Tiene un reembolso de marzo, hay un repuesto en camino y la visitará un técnico», respondió el asistente. No dio ningún importe ni ningún día. Al principio del chat le había dicho la cifra exacta: 1,284.50 dólares, enviados el 3 de marzo.',
            en: '“You have a refund from March, a spare part is on its way and a technician will visit you,” the assistant answered. It gave no amount and no dates. At the start of the chat, it had told her the exact figure: $1,284.50, sent on March 3.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'De Isaura, Claude solo sabe lo que el programa le envía en cada solicitud: las instrucciones, los mensajes y lo que devolvió cada [[tool|herramienta]] (tool), una operación que Claude pide y el programa ejecuta, como consultar un pedido. Todo tiene que caber en la [[context-window|ventana de contexto]] (context window),[^api-context-windows] que se mide en tokens: palabras o partes de palabras. Como el chat crecía, el programa cambió los mensajes antiguos por un resumen.',
            en: 'All Claude knows about Isaura is what the program sends it in each request: the instructions, the messages and whatever each [[tool|tool]] (herramienta) returned. A tool is an operation that Claude asks for and the program runs, such as looking up an order. All of it has to fit in the [[context-window|context window]] (ventana de contexto),[^api-context-windows] which is measured in tokens: words or parts of words. As the chat grew, the program replaced the older messages with a summary.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En el laboratorio, la ventana es mucho más pequeña que una real, para que se llene en pocos turnos. Un turno (turn) es un mensaje de Isaura con la respuesta de Claude. Haga estas pruebas en orden:',
            en: 'In the lab, the window is much smaller than a real one, so that it fills up in a few turns. A turn (turno) is one message from Isaura and Claude’s answer to it. Try these in order:',
          },
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              es: 'Avance al turno 3 sin activar nada y mire cuánto ocupan los resultados de las herramientas.',
              en: 'Go to turn 3 with nothing turned on, and look at how much space the tool results take up.',
            },
            {
              es: 'Ponga el historial en «Resumen», vaya al turno 8 y lea «Lo que Claude sabe ahora».',
              en: 'Set the history to “Summary”, go to turn 8 and read “What Claude knows now”.',
            },
            {
              es: 'Cambie a «Deslizante», que conserva los dos últimos turnos, y compare.',
              en: 'Switch to “Sliding”, which keeps the last two turns, and compare.',
            },
            {
              es: 'Busque la combinación que llega al turno 8 con todo lo que Isaura necesita y sin solicitudes rechazadas.',
              en: 'Find the combination that reaches turn 8 with everything Isaura needs and no rejected request.',
            },
          ],
        },
        {
          kind: 'lab',
          lab: {
            id: 'context-window',
            story: {
              es: 'Rosalba tiene una mueblería. Una clienta le escribe al asistente de la tienda por tres problemas en un mismo chat: un reembolso, una mesa y un ropero.',
              en: 'Rosalba owns a furniture store. One customer writes to the store’s assistant about three problems in the same chat: a refund, a table and a wardrobe.',
            },
            capacity: 6000,
            whenFull: 'reject',
            instructions: 450,
            tools: 650,
            summary: 400,
            turns: [
              {
                id: 'refund',
                title: {
                  es: 'El reembolso',
                  en: 'The refund',
                },
                text: {
                  es: 'La clienta devolvió un sofá y pregunta por su dinero. Claude consulta la devolución, que trae 42 campos.',
                  en: 'The customer returned a sofa and asks about her money. Claude looks up the return, which has 42 fields.',
                },
                messages: 480,
                result: {
                  tokens: 1900,
                  note: {
                    es: '42 campos',
                    en: '42 fields',
                  },
                  trimmed: 180,
                },
                fact: {
                  id: 'refund',
                  from: 'result',
                  name: {
                    es: 'el reembolso',
                    en: 'the refund',
                  },
                  exact: {
                    es: '1,284.50 dólares, enviados el 3 de marzo',
                    en: '$1,284.50, sent on March 3',
                  },
                  vague: {
                    es: 'Un reembolso de marzo',
                    en: 'A refund from March',
                  },
                  lost: {
                    es: 'No le consta ningún reembolso',
                    en: 'It has no record of a refund',
                  },
                },
              },
              {
                id: 'bank',
                title: {
                  es: 'La demora del banco',
                  en: 'The bank’s delay',
                },
                text: {
                  es: 'Pregunta por qué no lo ve en su cuenta. Claude explica cuánto tarda el banco.',
                  en: 'She asks why it isn’t in her account yet. Claude explains how long the bank takes.',
                },
                messages: 620,
              },
              {
                id: 'table',
                title: {
                  es: 'La mesa rota',
                  en: 'The broken table',
                },
                text: {
                  es: 'Su mesa llegó con una pata rota. Claude consulta el pedido y el repuesto.',
                  en: 'Her table arrived with a broken leg. Claude looks up the order and the spare part.',
                },
                messages: 540,
                result: {
                  tokens: 2100,
                  note: {
                    es: '51 campos',
                    en: '51 fields',
                  },
                  trimmed: 200,
                },
                fact: {
                  id: 'table',
                  from: 'result',
                  name: {
                    es: 'la mesa',
                    en: 'the table',
                  },
                  exact: {
                    es: 'Pedido 40718: la pata nueva llega el 11 de marzo',
                    en: 'Order 40718: the new leg arrives on March 11',
                  },
                  vague: {
                    es: 'Hay un repuesto en camino',
                    en: 'A spare part is on its way',
                  },
                  lost: {
                    es: 'Vuelve a pedirle el número de pedido',
                    en: 'It asks for the order number again',
                  },
                },
              },
              {
                id: 'wardrobe',
                title: {
                  es: 'El ropero',
                  en: 'The wardrobe',
                },
                text: {
                  es: 'La puerta del ropero no cierra. Cuenta que ya ajustó las bisagras dos veces.',
                  en: 'The wardrobe door won’t close. She says she has already adjusted the hinges twice.',
                },
                messages: 560,
                fact: {
                  id: 'hinges',
                  from: 'messages',
                  isGist: true,
                  name: {
                    es: 'las bisagras',
                    en: 'the hinges',
                  },
                  exact: {
                    es: 'Ya las ajustó dos veces, sin resultado',
                    en: 'She adjusted them twice, and it didn’t help',
                  },
                  vague: {
                    es: 'Ya intentó arreglar la puerta',
                    en: 'She has tried to fix the door',
                  },
                  lost: {
                    es: 'Le pide que las ajuste otra vez',
                    en: 'It asks her to adjust them again',
                  },
                },
              },
              {
                id: 'warranty',
                title: {
                  es: 'La garantía',
                  en: 'The warranty',
                },
                text: {
                  es: 'Pregunta si la garantía cubre la puerta. Claude consulta las condiciones.',
                  en: 'She asks whether the warranty covers the door. Claude looks up the terms.',
                },
                messages: 520,
                result: {
                  tokens: 1700,
                  note: {
                    es: '38 campos',
                    en: '38 fields',
                  },
                  trimmed: 170,
                },
              },
              {
                id: 'visit',
                title: {
                  es: 'La visita',
                  en: 'The visit',
                },
                text: {
                  es: 'Acepta que vaya un técnico. Claude consulta la agenda y reserva la visita.',
                  en: 'She agrees to a technician’s visit. Claude checks the calendar and books it.',
                },
                messages: 540,
                result: {
                  tokens: 1800,
                  note: {
                    es: '35 campos',
                    en: '35 fields',
                  },
                  trimmed: 160,
                },
                fact: {
                  id: 'visit',
                  from: 'result',
                  name: {
                    es: 'la visita',
                    en: 'the visit',
                  },
                  exact: {
                    es: 'El técnico va el 14 de marzo, de 9 a 11',
                    en: 'The technician comes on March 14, from 9 to 11',
                  },
                  vague: {
                    es: 'Irá un técnico en marzo',
                    en: 'A technician will come in March',
                  },
                  lost: {
                    es: 'No le consta ninguna visita',
                    en: 'It has no record of a visit',
                  },
                },
              },
              {
                id: 'directions',
                title: {
                  es: 'Cómo llegar',
                  en: 'Finding the door',
                },
                text: {
                  es: 'Explica por dónde se entra al edificio y pide que la llamen antes.',
                  en: 'She explains how to get into the building and asks for a call first.',
                },
                messages: 600,
              },
              {
                id: 'recap',
                title: {
                  es: 'El repaso',
                  en: 'The recap',
                },
                text: {
                  es: 'Antes de irse, pide un repaso: cuánto le devuelven y qué día llega cada cosa.',
                  en: 'Before she leaves, she asks for a recap: how much she gets back and what comes on which day.',
                },
                messages: 560,
              },
            ],
            trim: {
              label: {
                es: 'Recortar los resultados a los campos que hacen falta',
                en: 'Trim the results to the fields that matter',
              },
            },
            keep: {
              label: {
                es: 'Enviar los datos del caso en un bloque aparte',
                en: 'Send the case facts in a separate block',
              },
              name: {
                es: 'Datos del caso',
                en: 'Case facts',
              },
              tokens: 100,
              sent: 'always',
            },
            history: {
              whole: 2,
            },
            finding: {
              es: 'Los resultados van solo con los campos que hacen falta. El resumen conserva el hilo de la conversación, y el bloque guarda cada importe, fecha y pedido tal como es.',
              en: 'Each result carries only the fields that matter. The summary keeps the thread of the conversation, and the block keeps every amount, date and order exactly as it is.',
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Sin cambios, la solicitud del turno 3 mide 6,740 tokens y caben 6,000. Con los resultados recortados mide 3,120, y el chat avanza hasta el turno 8, donde la solicitud mide 6,230 y otra vez no cabe. Para terminar bien hicieron falta tres cambios: recortar los resultados, resumir lo antiguo y enviar los datos exactos en un bloque aparte.',
            en: 'With nothing changed, the request in turn 3 measures 6,740 tokens, and 6,000 fit. With the results trimmed, it measures 3,120, and the chat gets as far as turn 8, where the request measures 6,230 and is too big again. It took three changes to finish well: trim the results, summarize the older turns and send the exact facts in a separate block.',
          },
        },
      ],
    },
    {
      id: 'everything-travels-again',
      title: {
        es: 'Cada solicitud lleva otra vez toda la conversación',
        en: 'Every request carries the whole conversation again',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Por defecto, la API de Claude no guarda la conversación. El programa envía en cada solicitud el historial completo (conversation history), con los mensajes de Isaura y las respuestas de Claude.[^api-working-with-messages] Si enviara solo el último mensaje, Claude leería «¿Y a qué hora viene?» sin saber de quién hablan ni de qué día.',
            en: 'By default, Claude’s API doesn’t store the conversation. With each request, the program sends the complete conversation history (historial), both Isaura’s messages and Claude’s answers.[^api-working-with-messages] If it sent only the last message, Claude would read “And what time is he coming?” without knowing who or on what day.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Las definiciones de las herramientas (tool definitions) también viajan cada vez, aunque el chat no use ninguna. Las de cinco servicios conectados, como GitHub y Slack, pueden gastar unos 55,000 tokens antes del primer mensaje.[^api-tool-search] Si son diez herramientas o más y cada turno usa pocas, la API puede cargar cada definición cuando Claude la busca (tool search). Guardarlas en la caché (prompt caching) baja el costo, pero no libera espacio.[^api-manage-tool-context]',
            en: 'The tool definitions (definiciones de las herramientas) are sent every time too, even if the chat uses none of them. Those of five connected services, such as GitHub and Slack, can use about 55,000 tokens before the first message.[^api-tool-search] If there are ten tools or more and each turn uses only a few, the API can load each definition when Claude searches for it (tool search). Keeping them in the cache (prompt caching) lowers the cost but frees no space.[^api-manage-tool-context]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En el chat de Isaura, lo que más creció fueron los resultados. La consulta de su devolución trajo 42 campos, como la bodega y las medidas de la caja, y para responderle bastaban cinco. La guía del examen pone un caso parecido y advierte que esos resultados se acumulan y gastan muchos más tokens de los que merecen.[^ccar-f-guide]',
            en: 'In Isaura’s chat, the results grew the most. Looking up her return brought back 42 fields, such as the warehouse and the size of the box, and five were enough to answer her. The exam guide gives a similar case and warns that those results pile up and use far more tokens than they are worth.[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El arreglo va dentro de la herramienta, antes de que el resultado entre en la conversación. La línea 9 deja pasar cinco campos de los 42.',
            en: 'The fix goes inside the tool, before the result enters the conversation. Line 9 lets through five of the 42 fields.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'La herramienta recorta la devolución antes de entregarla',
            en: 'The tool trims the return before handing it over',
          },
          code: {
            es: `FIELDS = [
    "return_id", "item", "status",
    "refund_amount", "refund_sent_on",
]

def get_return(return_id):
    # La tienda guarda 42 campos
    record = store.find_return(return_id)
    return {f: record[f] for f in FIELDS}

# Lo que entra en la conversación:
# {"return_id": "D-2207",
#  "item": "sofá", "status": "sent",
#  "refund_amount": "1284.50 USD",
#  "refund_sent_on": "2026-03-03"}`,
            en: `FIELDS = [
    "return_id", "item", "status",
    "refund_amount", "refund_sent_on",
]

def get_return(return_id):
    # The store keeps 42 fields
    record = store.find_return(return_id)
    return {f: record[f] for f in FIELDS}

# What enters the conversation:
# {"return_id": "D-2207",
#  "item": "sofa", "status": "sent",
#  "refund_amount": "1284.50 USD",
#  "refund_sent_on": "2026-03-03"}`,
          },
          highlight: [9],
        },
        {
          kind: 'text',
          body: {
            es: 'Elija los campos que Claude necesita para su paso siguiente.[^api-define-tools] Un resultado sin recortar viaja en cada solicitud hasta el final del chat, aunque las instrucciones digan que no mire los otros 37 campos. Si la herramienta es de otro equipo y no puede cambiarla, en el Agent SDK puede usar un hook `PostToolUse`. Se ejecuta cuando la herramienta termina y puede hacer el mismo recorte antes de que Claude lea el resultado.[^sdk-hooks]',
            en: 'Choose the fields Claude needs for its next step.[^api-define-tools] An untrimmed result is sent again in every request until the chat ends, even if the instructions tell Claude not to look at the other 37 fields. If the tool belongs to another team and you can’t change it, in the Agent SDK you can use a `PostToolUse` hook. It runs when the tool finishes and can do the same trimming before Claude reads the result.[^sdk-hooks]',
          },
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'Una ventana más grande no corrige el desorden',
            en: 'A bigger window doesn’t fix the clutter',
          },
          body: {
            es: 'Cuando crece el número de tokens, Claude recuerda con menos precisión lo que hay en el contexto. Ese efecto se llama deterioro del contexto (context rot).[^api-context-windows] Una ventana mayor evita el rechazo, pero los 37 campos que sobran siguen compitiendo con lo que Isaura pidió.',
            en: 'As the number of tokens grows, Claude recalls what is in the context less accurately. This is called context rot (deterioro del contexto).[^api-context-windows] A bigger window avoids the rejection, but the 37 extra fields still compete with what Isaura asked for.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-trimmed-still-rejected',
            type: 'single',
            objective: 'choose-a-history',
            prompt: {
              es: 'Una inmobiliaria recortó los resultados de su búsqueda de viviendas de 50 campos a 6. Los chats llegan ahora más lejos, pero los que pasan de 300 mensajes todavía son rechazados porque la solicitud no cabe en la ventana. ¿Qué lo explica?',
              en: 'A real estate agency trimmed the results of its home search from 50 fields to 6. Chats now last longer, but those with more than 300 messages are still rejected because the request doesn’t fit in the window. What explains it?',
            },
            options: [
              {
                id: 'history-keeps-growing',
                text: {
                  es: 'Cada solicitud lleva todo el historial, que crece con cada mensaje.',
                  en: 'Each request carries the whole history, which grows with every message.',
                },
                correct: true,
                why: {
                  es: 'Recortar reduce lo que suma cada turno, y el historial sigue creciendo. En chats tan largos hay que resumir lo antiguo y dejar aparte los datos exactos.',
                  en: 'Trimming reduces what each turn adds, and the history keeps growing. In chats this long, the older turns have to be summarized and the exact facts kept apart.',
                },
              },
              {
                id: 'six-too-many',
                text: {
                  es: 'Seis campos por vivienda siguen siendo demasiados, y la agencia tiene que bajarlos a uno o dos.',
                  en: 'Six fields per home are still too many, and the agency has to bring them down to one or two.',
                },
                correct: false,
                why: {
                  es: 'El rechazo llegaría unos mensajes más tarde, y Claude ya no podría comparar las viviendas. Lo que crece ahora es la conversación.',
                  en: 'The rejection would come a few messages later, and Claude could no longer compare the homes. What grows now is the conversation.',
                },
              },
              {
                id: 'definitions-add-up',
                text: {
                  es: 'Las definiciones de las herramientas se suman otra vez con cada llamada hasta llenar la ventana.',
                  en: 'The tool definitions are added again with each call until they fill the window.',
                },
                correct: false,
                why: {
                  es: 'Van una sola vez en cada solicitud, así que ocupan lo mismo en el mensaje 1 que en el 300. Ocupan ese espacio desde el principio y no explican un problema que aparece al final.',
                  en: 'They go once in each request, so they take up the same space in message 1 as in message 300. They use that space from the start and don’t explain a problem that appears at the end.',
                },
              },
              {
                id: 'api-keeps-fields',
                text: {
                  es: 'La API conserva los 50 campos originales y los cuenta, aunque el programa ya no los envíe.',
                  en: 'The API keeps the 50 original fields and counts them, even though the program no longer sends them.',
                },
                correct: false,
                why: {
                  es: 'La API cuenta lo que llega en la solicitud, y por defecto no guarda nada de las anteriores.[^api-working-with-messages] Los 44 campos que el programa quitó no ocupan lugar.',
                  en: 'The API counts what arrives in the request, and by default it keeps nothing from earlier ones.[^api-working-with-messages] The 44 fields the program removed take up no space.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'thread-and-figures',
      title: {
        es: 'El resumen guarda el hilo y el bloque guarda las cifras',
        en: 'The summary keeps the thread and the block keeps the figures',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Mientras el historial completo cabe, el programa lo envía entero. Cuando deja de caber, una [[sliding-window|ventana deslizante]] (sliding window) lo acorta por el principio: quita lo más antiguo y conserva los últimos mensajes, o los últimos resultados recuperados (retrieved results). En el laboratorio borró el turno en que Isaura contó que ya había ajustado las bisagras, y Claude le pidió que las ajustara otra vez.',
            en: 'As long as the complete history fits, the program sends all of it. When it no longer fits, a [[sliding-window|sliding window]] (ventana deslizante) shortens it from the beginning: it removes the oldest part and keeps the latest messages, or the latest retrieved results (resultados recuperados). In the lab, it deleted the turn where Isaura said she had already adjusted the hinges, and Claude asked her to adjust them again.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Otra forma es el [[progressive-summarization|resumen progresivo]] (progressive summarization), que cambia lo antiguo por un texto corto, y más adelante resume también ese texto. Conserva de qué se habló. En cada pasada, los importes, los porcentajes, las fechas y lo que el cliente dijo que esperaba pueden convertirse en frases vagas.[^ccar-f-guide] Así, «1,284.50 dólares, enviados el 3 de marzo» terminó en «un reembolso de marzo».',
            en: 'Another way is [[progressive-summarization|progressive summarization]] (resumen progresivo), which replaces the older turns with a short text and later summarizes that text too. It keeps what was talked about. With each pass, the amounts, percentages, dates and whatever the customer said they expected can turn into vague phrases.[^ccar-f-guide] That is how “$1,284.50, sent on March 3” ended up as “a refund from March”.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Cuatro formas de llevar el historial',
            en: 'Four ways to carry the history',
          },
          columns: [
            { es: 'Historial', en: 'History' },
            { es: 'Qué conserva', en: 'What it keeps' },
            {
              es: 'Qué falla en un chat largo',
              en: 'What fails in a long chat',
            },
          ],
          rows: [
            [
              { es: 'Completo', en: 'Whole' },
              {
                es: 'Todo, palabra por palabra',
                en: 'Everything, word for word',
              },
              {
                es: 'Crece hasta que la solicitud no cabe',
                en: 'It grows until the request doesn’t fit',
              },
            ],
            [
              { es: 'Ventana deslizante', en: 'Sliding window' },
              { es: 'Los últimos turnos', en: 'The latest turns' },
              { es: 'Olvida el principio', en: 'It forgets the beginning' },
            ],
            [
              { es: 'Resumen', en: 'Summary' },
              {
                es: 'El hilo y los últimos turnos',
                en: 'The thread and the latest turns',
              },
              {
                es: 'Las cifras y las fechas se vuelven vagas',
                en: 'Figures and dates turn vague',
              },
            ],
            [
              {
                es: 'Resumen y datos del caso',
                en: 'Summary and case facts',
              },
              {
                es: 'El hilo, los últimos turnos y cada dato exacto',
                en: 'The thread, the latest turns and every exact fact',
              },
              {
                es: 'Lo que no está en el bloque depende del resumen',
                en: 'What isn’t in the block depends on the summary',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'El programa de Rosalba guarda ahora los [[case-facts|datos del caso]] (case facts) en un bloque que va en cada solicitud, fuera del historial resumido.[^ccar-f-guide] Copia cada dato del resultado de la herramienta o del mensaje de Isaura, en cuanto aparece. Si lo copiara del resumen, heredaría lo que el resumen ya perdió.',
            en: 'Rosalba’s program now keeps the [[case-facts|case facts]] (datos del caso) in a block that goes in every request, outside the summarized history.[^ccar-f-guide] It copies each fact from the tool result or from Isaura’s message, as soon as it appears. If it copied them from the summary, it would inherit whatever the summary had already lost.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Cada problema tiene su propio registro, con su número, su importe o su fecha, y su estado. La guía llama a esos registros una capa de contexto aparte (separate context layer).[^ccar-f-guide] Sin ella, el estado de la mesa puede terminar en el ropero. Compare las líneas 2 a 8 con el resumen que va debajo. Los nombres de las etiquetas los eligió la tienda.',
            en: 'Each problem has its own record, with its number, its amount or date, and its status. The guide calls those records a separate context layer (capa de contexto aparte).[^ccar-f-guide] Without it, the table’s status can end up on the wardrobe. Compare lines 2 to 8 with the summary below them. The store chose the names of the tags.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'Lo que Claude recibe en el último turno, sin instrucciones ni herramientas',
            en: 'What Claude receives in the last turn, without instructions or tools',
          },
          code: {
            es: `<case_facts>
Reembolso D-2207
  1284.50 USD | 2026-03-03 | enviado
Pedido 40718: pata nueva de la mesa
  llega 2026-03-11 | en camino
Visita V-118: puerta del ropero
  2026-03-14, 9 a 11 | reservada
Espera que la llamen antes de llegar
</case_facts>

<summary>
Isaura devolvió un sofá, y su banco
tarda en mostrar el dinero. Ajustó dos
veces las bisagras del ropero, y la
puerta no cierra. La garantía lo cubre.
</summary>

[Turnos recientes, palabra por palabra]

Antes de irme, ¿me repasa cuánto me
devuelven y qué día llega cada cosa?`,
            en: `<case_facts>
Refund D-2207
  1284.50 USD | 2026-03-03 | sent
Order 40718: new leg for the table
  arrives 2026-03-11 | on its way
Visit V-118: wardrobe door
  2026-03-14, 9 to 11 | booked
Expects a call before anyone arrives
</case_facts>

<summary>
Isaura returned a sofa, and her bank
is slow to show the money. She adjusted
the wardrobe hinges twice, and the door
won’t close. The warranty covers it.
</summary>

[Recent turns, word for word]

Before I go, can you recap how much I’m
getting back and what comes on which day?`,
          },
          highlight: [2, 3, 4, 5, 6, 7, 8],
        },
        {
          kind: 'text',
          body: {
            es: 'Lo de las bisagras está solo en el resumen, y eso basta para no pedirle a Isaura lo mismo otra vez. El repaso necesita cada importe y cada fecha, y ahora Claude los lee en el bloque.',
            en: 'The hinges are only in the summary, and that is enough to avoid asking Isaura for the same thing again. The recap needs every amount and every date, and now Claude reads them in the block.',
          },
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'Hoy la API también puede resumir el historial',
            en: 'Today the API can summarize the history too',
          },
          body: {
            es: 'En el examen, siga la guía: envíe el historial completo, recorte los resultados y guarde aparte los datos del caso.[^ccar-f-guide] Hoy la API también puede resumir lo antiguo (compaction) o borrar resultados viejos (context editing), las dos en beta.[^api-compaction-threshold][^api-context-editing] Si su propio código acorta los turnos antiguos y conserva el razonamiento (thinking) de los recientes, algunos modelos pueden rechazar la solicitud.[^api-prefix-checks]',
            en: 'In the exam, follow the guide: send the complete history, trim the results and keep the case facts apart.[^ccar-f-guide] Today the API can also summarize the older turns (compaction) or clear old results (context editing), both in beta.[^api-compaction-threshold][^api-context-editing] If your own code shortens the older turns and keeps the thinking (razonamiento) of the recent ones, some models may reject the request.[^api-prefix-checks]',
          },
        },
      ],
    },
    {
      id: 'middle-of-the-input',
      title: {
        es: 'Lo que está en el medio de un texto largo puede perderse',
        en: 'What sits in the middle of a long text can get lost',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Isaura no era la única. Otras clientas se habían quejado de la puerta de ese modelo de ropero, y Rosalba quiso saber por qué. Su programa repartió el trabajo entre tres [[subagent|subagentes]] (subagents), que trabajan cada uno en su propia conversación y devuelven un resultado. Uno leyó los mensajes de las clientas, otro las visitas de los técnicos y otro el manual del fabricante.',
            en: 'Isaura wasn’t the only one. Other customers had complained about the door of that wardrobe model, and Rosalba wanted to know why. Her program split the work among three [[subagent|subagents]] (subagentes), which each work in their own conversation and return a result. One read the customers’ messages, another the technicians’ visits and another the manufacturer’s manual.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Un cuarto agente recibió los tres textos seguidos y escribió el informe. Citó las quejas, que iban al principio, y el manual, que iba al final, y recomendó ajustar las bisagras. De las visitas no dijo nada, y ahí estaba la causa: en las puertas de más de 12 kilos, la bisagra se vuelve a aflojar.',
            en: 'A fourth agent received the three texts in a row and wrote the report. It quoted the complaints, which came first, and the manual, which came last, and recommended adjusting the hinges. It said nothing about the visits, and the cause was there: on doors heavier than 12 kilos, the hinge works loose again.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La guía llama a ese efecto [[lost-in-the-middle|perdido en el medio]] (lost in the middle): los modelos procesan bien el principio y el final de una entrada larga, y pueden omitir lo que está en el medio.[^ccar-f-guide] Un estudio de 2023 encontró ese patrón en preguntas sobre varios documentos.[^paper-lost-in-the-middle] Los modelos actuales fallan menos en esto, según Anthropic, que aun así aconseja poner lo más importante en uno de los dos extremos.[^eng-prompting-2026]',
            en: 'The guide calls this effect [[lost-in-the-middle|lost in the middle]] (perdido en el medio): models handle the beginning and the end of a long input well, and may omit what is in the middle.[^ccar-f-guide] A 2023 study found that pattern in questions about several documents.[^paper-lost-in-the-middle] Today’s models fail less at this, according to Anthropic, which still advises putting what matters most at one of the two ends.[^eng-prompting-2026]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El programa pidió a cada subagente su hallazgo principal y abrió la entrada con esos tres hallazgos principales (key findings). Después va el detalle, cada parte bajo su propio título (section header).[^ccar-f-guide] La pregunta va al final, como recomienda la documentación cuando hay documentos largos.[^api-prompting-best-practices]',
            en: 'The program asked each subagent for its main finding and opened the input with those three key findings (hallazgos principales). The details come next, each part under its own section header (título).[^ccar-f-guide] The question goes at the end, as the documentation recommends when there are long documents.[^api-prompting-best-practices]',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'La entrada del agente que escribe el informe, con los detalles abreviados',
            en: 'The input of the agent that writes the report, with the details cut short',
          },
          code: {
            es: `## Hallazgos principales
1. Con más de 12 kg, la bisagra
   se afloja (visitas)
2. Con más de 12 kg, el fabricante
   pide una bisagra reforzada (manual)
3. Ajustar las bisagras no lo resolvió
   (mensajes)

## Detalle: mensajes de las clientas
...

## Detalle: visitas de los técnicos
...

## Detalle: manual del fabricante
...

¿Por qué no cierran las puertas y qué
debe hacer la tienda?`,
            en: `## Key findings
1. Over 12 kg, the hinge works loose
   (visits)
2. Over 12 kg, the manufacturer asks
   for a stronger hinge (manual)
3. Adjusting the hinges did not solve it
   (messages)

## Details: customers’ messages
...

## Details: technicians’ visits
...

## Details: manufacturer’s manual
...

Why don’t the doors close, and what
should the store do?`,
          },
          highlight: [1, 2, 3, 4, 5, 6, 7],
        },
        {
          kind: 'check',
          question: {
            id: 'check-exit-interviews',
            type: 'single',
            objective: 'order-long-input',
            prompt: {
              es: 'Una cadena de supermercados une 18 entrevistas de salida en un solo texto para que Claude explique por qué renuncia la gente. El análisis cita las primeras y las últimas. Omite la novena, la única que habla de horas extra sin pagar. ¿Qué entrada conviene enviar la próxima vez?',
              en: 'A supermarket chain joins 18 exit interviews into one text so that Claude can explain why people quit. The analysis quotes the first ones and the last ones. It leaves out the ninth, the only one that mentions unpaid overtime. What input should the chain send next time?',
            },
            options: [
              {
                id: 'findings-then-headings',
                text: {
                  es: 'Una lista con el motivo principal de cada entrevista y, después, cada una bajo su propio título.',
                  en: 'A list with the main reason from each interview and then each one under its own heading.',
                },
                correct: true,
                why: {
                  es: 'Las horas extra quedan en la lista del principio, donde es menos probable que se pierdan. Los títulos ayudan a encontrar el detalle, aunque la entrevista siga en el medio.[^ccar-f-guide]',
                  en: 'The overtime is now in the list at the beginning, where it is less likely to get lost. The headings help to find the details, even though the interview is still in the middle.[^ccar-f-guide]',
                },
              },
              {
                id: 'same-attention',
                text: {
                  es: 'Las 18 entrevistas en el mismo orden, con la pregunta al principio del texto y no al final.',
                  en: 'The 18 interviews in the same order, with the question at the start of the text and not at the end.',
                },
                correct: false,
                why: {
                  es: 'La novena sigue en el medio, que es donde se pierde. Además, con documentos largos conviene dejar la pregunta al final.[^api-prompting-best-practices]',
                  en: 'The ninth is still in the middle, which is where it gets lost. With long documents, the question also works better at the end.[^api-prompting-best-practices]',
                },
              },
              {
                id: 'longest-first',
                text: {
                  es: 'Las 18 entrevistas ordenadas por su largo, para empezar por las que dan más detalles.',
                  en: 'The 18 interviews sorted by length, to start with the ones that give the most details.',
                },
                correct: false,
                why: {
                  es: 'El largo no dice qué entrevista importa más, y la de las horas extra podría quedar de nuevo en el medio.',
                  en: 'Length doesn’t say which interview matters most, and the one about overtime could land in the middle again.',
                },
              },
              {
                id: 'summarize-half',
                text: {
                  es: 'Las primeras nueve entrevistas completas y un solo párrafo que resuma lo que dijeron las otras nueve.',
                  en: 'The first nine interviews in full and a single paragraph that sums up what the other nine said.',
                },
                correct: false,
                why: {
                  es: 'Un párrafo sobre nueve personas borra lo que contó una sola. Otra queja única puede estar en la segunda mitad.',
                  en: 'A paragraph about nine people erases what only one of them said. Another one-off complaint may be in the second half.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'fits-in-the-next',
      title: {
        es: 'Lo que entrega un agente tiene que caber en el siguiente',
        en: 'What one agent hands over has to fit in the next',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'El informe ya nombraba la bisagra, pero cada subagente entregaba páginas con todo lo que leyó y cada paso de su razonamiento. Esas páginas gastan el espacio del agente que escribe antes de que empiece.',
            en: 'The report now named the hinge, but each subagent was handing over pages with everything it had read and every step of its reasoning. Those pages use up the room of the agent that writes before it starts.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La guía llama agente anterior (upstream agent) al que entrega y agente siguiente (downstream agent) al que recibe. Si al siguiente le queda poco espacio, el cambio se hace en el anterior.',
            en: 'The guide calls the one that hands over the upstream agent (agente anterior) and the one that receives the downstream agent (agente siguiente). If the downstream agent has little room, the change is made upstream.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Ahora cada subagente devuelve una salida estructurada (structured output) con el hallazgo, la cita que lo respalda y una puntuación de relevancia (relevance score).[^ccar-f-guide] Con esa puntuación, el programa sabe qué dejar fuera cuando no cabe todo.',
            en: 'Each subagent now returns structured output (salida estructurada) with the finding, the citation that backs it up and a relevance score.[^ccar-f-guide] With that score, the program knows what to leave out when not everything fits.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Cada hallazgo lleva también sus [[metadata|metadatos]] (metadata): el lugar exacto de la fuente, la fecha y la forma en que se obtuvo el dato, que la guía llama contexto metodológico (methodological context).[^ccar-f-guide] Están en las líneas 4 a 6, con nombres que eligió la tienda.',
            en: 'Each finding also carries its [[metadata|metadata]] (metadatos): the exact place in the source, the date and how the fact was obtained, which the guide calls methodological context (contexto metodológico).[^ccar-f-guide] They are in lines 4 to 6, under names the store chose.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'Un hallazgo del subagente que leyó las visitas',
            en: 'One finding from the subagent that read the visits',
          },
          code: {
            es: `{
  "claim": "Con más de 12 kg, la bisagra se afloja",
  "citation": "19 de 23 visitas lo anotan",
  "source": "visitas.csv, filas 14 a 36",
  "date": "2026-01-08 a 2026-02-27",
  "method": "Solo puertas que no cierran",
  "relevance": 0.9
}`,
            en: `{
  "claim": "Over 12 kg, the hinge works loose",
  "citation": "19 of 23 visits note it",
  "source": "visits.csv, rows 14 to 36",
  "date": "2026-01-08 to 2026-02-27",
  "method": "Only doors that won’t close",
  "relevance": 0.9
}`,
          },
          highlight: [4, 5, 6],
        },
        {
          kind: 'text',
          body: {
            es: 'Sin la línea 6, el informe podría decir que fallan 19 de cada 23 roperos vendidos. Las 23 visitas eran por puertas que no cerraban, así que la cifra habla de la causa y no de cuántos fallan.',
            en: 'Without line 6, the report could say that 19 of every 23 wardrobes sold fail. All 23 visits were about doors that wouldn’t close, so the figure is about the cause and not about how many fail.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Rosalba leyó el informe el 12 de marzo y pidió la bisagra reforzada. El 14, el técnico la puso, y la puerta del ropero cerró. La tabla reúne los síntomas de esta historia con su causa y su cambio.',
            en: 'Rosalba read the report on March 12 and ordered the stronger hinge. On the 14th, the technician fitted it, and the wardrobe door closed. The table matches the symptoms in this story with their cause and the change each one needs.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Del síntoma al cambio',
            en: 'From the symptom to the change',
          },
          columns: [
            { es: 'Lo que se ve', en: 'What you see' },
            { es: 'La causa', en: 'The cause' },
            { es: 'El cambio', en: 'The change' },
          ],
          rows: [
            [
              {
                es: 'Claude no sabe a qué se refiere el cliente',
                en: 'Claude doesn’t know what the customer means',
              },
              {
                es: 'La solicitud lleva solo el último mensaje',
                en: 'The request carries only the last message',
              },
              {
                es: 'Enviar el historial completo',
                en: 'Send the complete history',
              },
            ],
            [
              {
                es: 'El contexto se llena en pocas consultas',
                en: 'The context fills up after a few lookups',
              },
              {
                es: 'Cada resultado trae decenas de campos',
                en: 'Each result has dozens of fields',
              },
              {
                es: 'Recortar el resultado dentro de la herramienta',
                en: 'Trim the result inside the tool',
              },
            ],
            [
              {
                es: 'Buena parte del contexto está ocupada antes de empezar',
                en: 'Much of the context is taken before the chat starts',
              },
              {
                es: 'Hay muchas definiciones de herramientas',
                en: 'There are many tool definitions',
              },
              {
                es: 'Cargar solo las que el chat necesita',
                en: 'Load only the ones the chat needs',
              },
            ],
            [
              {
                es: 'Repite una pregunta ya contestada',
                en: 'It repeats a question already answered',
              },
              {
                es: 'La ventana deslizante quitó ese turno',
                en: 'The sliding window removed that turn',
              },
              {
                es: 'Resumir lo antiguo',
                en: 'Summarize the older turns',
              },
            ],
            [
              {
                es: 'Habla de «un reembolso» sin importe ni fecha',
                en: 'It mentions “a refund” with no amount or date',
              },
              {
                es: 'El dato estaba solo en el resumen',
                en: 'The fact was only in the summary',
              },
              {
                es: 'Guardarlo en los datos del caso',
                en: 'Keep it in the case facts',
              },
            ],
            [
              {
                es: 'El informe omite una parte de la entrada',
                en: 'The report leaves out part of the input',
              },
              {
                es: 'Esa parte iba en el medio',
                en: 'That part was in the middle',
              },
              {
                es: 'Abrir con los hallazgos y separar con títulos',
                en: 'Open with the findings and separate with headings',
              },
            ],
            [
              {
                es: 'El último agente se queda sin espacio o entiende mal una cifra',
                en: 'The last agent runs out of room or misreads a figure',
              },
              {
                es: 'Los subagentes entregan páginas sin fecha ni método',
                en: 'The subagents hand over pages with no date or method',
              },
              {
                es: 'Pedirles datos con cita, relevancia y metadatos',
                en: 'Ask them for data with a citation, relevance and metadata',
              },
            ],
          ],
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'Por defecto, la API no guarda la conversación. El programa envía el historial completo en cada solicitud.',
      en: 'By default, the API doesn’t store the conversation. The program sends the complete history with each request.',
    },
    {
      es: 'Recorte cada resultado a los campos que hacen falta, dentro de la herramienta y antes de que entre en la conversación.',
      en: 'Trim each result to the fields that matter, inside the tool and before it enters the conversation.',
    },
    {
      es: 'Los importes, las fechas, los números de pedido y los estados van en un bloque de datos del caso, fuera del resumen y en cada solicitud.',
      en: 'Amounts, dates, order numbers and statuses go in a case facts block, outside the summary and in every request.',
    },
    {
      es: 'Una ventana deslizante olvida el principio. Un resumen conserva el hilo, pero puede volver vagas las cifras.',
      en: 'A sliding window forgets the beginning. A summary keeps the thread but can turn the figures vague.',
    },
    {
      es: 'En una entrada larga, abra con los hallazgos principales y ponga cada parte del detalle bajo su título.',
      en: 'In a long input, open with the key findings and put each part of the details under its own heading.',
    },
    {
      es: 'Si el agente que recibe tiene poco espacio, el que entrega devuelve hallazgos con cita, relevancia, fecha, lugar de la fuente y método.',
      en: 'If the receiving agent has little room, the one that hands over returns findings with a citation, relevance, date, place in the source and method.',
    },
  ],
  terms: [
    {
      id: 'context-window',
      term: { es: 'ventana de contexto', en: 'context window' },
      definition: {
        es: 'Todo el texto que el modelo tiene a la vista al responder, incluida la respuesta. Tiene un máximo, que se mide en tokens.',
        en: 'All the text the model has in view when it answers, including the answer. It has a maximum, measured in tokens.',
      },
    },
    {
      id: 'tool',
      term: { es: 'herramienta', en: 'tool' },
      definition: {
        es: 'Operación que Claude puede pedir y que su programa ejecuta. El resultado entra en la conversación.',
        en: 'An operation that Claude can ask for and your program runs. The result enters the conversation.',
      },
    },
    {
      id: 'sliding-window',
      term: { es: 'ventana deslizante', en: 'sliding window' },
      definition: {
        es: 'Forma de acortar el historial que conserva los últimos mensajes o resultados y quita los más antiguos.',
        en: 'A way to shorten the history that keeps the latest messages or results and removes the oldest ones.',
      },
    },
    {
      id: 'progressive-summarization',
      term: { es: 'resumen progresivo', en: 'progressive summarization' },
      definition: {
        es: 'Cambiar los turnos antiguos por un resumen, y más adelante resumir también ese resumen. Las cifras y las fechas pueden volverse vagas en cada pasada.',
        en: 'Replacing older turns with a summary, and later summarizing that summary too. Figures and dates can turn vague each time.',
      },
    },
    {
      id: 'case-facts',
      term: { es: 'datos del caso', en: 'case facts' },
      definition: {
        es: 'Bloque con los importes, las fechas, los números y los estados de cada problema. Va en cada solicitud y nunca se resume.',
        en: 'A block with the amounts, dates, numbers and statuses of each problem. It goes in every request and is never summarized.',
      },
    },
    {
      id: 'lost-in-the-middle',
      term: { es: 'perdido en el medio', en: 'lost in the middle' },
      definition: {
        es: 'Efecto por el que un modelo puede omitir lo que está en el medio de una entrada larga, aunque use bien el principio y el final.',
        en: 'The effect by which a model may omit what is in the middle of a long input, even if it uses the beginning and the end well.',
      },
    },
    {
      id: 'subagent',
      term: { es: 'subagente', en: 'subagent' },
      definition: {
        es: 'Agente que recibe un encargo de otro, trabaja en una conversación propia y devuelve un resultado.',
        en: 'An agent that gets an assignment from another one, works in a conversation of its own and returns a result.',
      },
    },
    {
      id: 'metadata',
      term: { es: 'metadatos', en: 'metadata' },
      definition: {
        es: 'Datos que describen un hallazgo: su fecha, el lugar de la fuente y cómo se obtuvo.',
        en: 'Data that describes a finding: its date, its place in the source and how it was obtained.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-second-fabric',
      type: 'single',
      objective: 'choose-a-history',
      prompt: {
        es: 'Para gastar menos, el chat de una tienda de telas envía a Claude solo el último mensaje. Un cliente pregunta cómo se lavan el lino y la lana, y Claude explica el lino. El cliente escribe «¿Y la otra?», y Claude responde «¿A qué se refiere?». ¿Qué hay que cambiar?',
        en: 'To spend less, a fabric store’s chat sends Claude only the last message. A customer asks how to wash linen and wool, and Claude explains linen. The customer writes “And the other one?” and Claude answers “What do you mean?” What has to change?',
      },
      hint: {
        es: 'Piense en qué sabe Claude del lino y de la lana cuando recibe «¿Y la otra?».',
        en: 'Think about what Claude knows about linen and wool when it receives “And the other one?”',
      },
      options: [
        {
          id: 'send-whole-conversation',
          text: {
            es: 'Enviar en cada solicitud la conversación completa, incluidas las respuestas de Claude.',
            en: 'Send the complete conversation in each request, including Claude’s answers.',
          },
          correct: true,
          why: {
            es: 'Por defecto, la API no guarda nada entre una solicitud y otra, así que el programa envía el historial cada vez.[^api-working-with-messages] Las respuestas de Claude también hacen falta: dicen que el lino ya está explicado.',
            en: 'By default, the API keeps nothing between one request and the next, so the program sends the history every time.[^api-working-with-messages] Claude’s answers are needed too: they show that linen has already been explained.',
          },
        },
        {
          id: 'larger-window-to-remember',
          text: {
            es: 'Pasar a un modelo con una ventana más grande, donde quepan los mensajes anteriores.',
            en: 'Move to a model with a bigger window, with room for the earlier messages.',
          },
          correct: false,
          why: {
            es: 'La ventana es el espacio para lo que llega en una solicitud. Aquí llega un solo mensaje, que cabe en cualquiera.',
            en: 'The window is the room for what arrives in one request. Here a single message arrives, which fits in any window.',
          },
        },
        {
          id: 'instruct-to-remember',
          text: {
            es: 'Indicar en las instrucciones que Claude tenga presente lo que el cliente preguntó antes.',
            en: 'Tell Claude in the instructions to keep in mind what the customer asked earlier.',
          },
          correct: false,
          why: {
            es: 'Claude no recibe esas preguntas, así que no puede tenerlas presentes. La indicación tendría sentido si los mensajes estuvieran en la solicitud.',
            en: 'Claude doesn’t receive those questions, so it can’t keep them in mind. The instruction would make sense if the messages were in the request.',
          },
        },
        {
          id: 'chat-number',
          text: {
            es: 'Añadir a cada mensaje el número del chat, para que Claude sepa a qué conversación pertenece.',
            en: 'Add the chat number to each message, so that Claude knows which conversation it belongs to.',
          },
          correct: false,
          why: {
            es: 'El número no trae el contenido de los mensajes. Al programa sí le sirve, para buscar el historial en su base de datos y enviarlo.',
            en: 'The number doesn’t bring the content of the messages. It does help the program, which can find the history in its database and send it.',
          },
        },
      ],
    },
    {
      id: 'practice-parcel-scans',
      type: 'single',
      objective: 'trim-context',
      prompt: {
        es: 'En una empresa de paquetería, cada consulta de un envío devuelve 70 registros del escáner. Para responder bastan el estado, la última ciudad y la fecha prevista. Tras varias consultas, los registros ocupan casi todo el contexto. ¿En qué momento conviene recortarlos?',
        en: 'At a parcel company, each shipment lookup returns 70 scanner records. The status, the last city and the expected date are enough to answer. After several lookups, the records take up almost all the context. At what point should the company trim them?',
      },
      hint: {
        es: 'Lo que entra en el historial vuelve a viajar en cada solicitud.',
        en: 'Whatever enters the history is sent again in every request.',
      },
      options: [
        {
          id: 'inside-the-tool',
          text: {
            es: 'Dentro de la herramienta, antes de que el resultado se agregue a la conversación.',
            en: 'Inside the tool, before the result is added to the conversation.',
          },
          correct: true,
          why: {
            es: 'Así los 70 registros nunca entran en el historial, y ninguna solicitud posterior los lleva. La herramienta devuelve lo que Claude necesita para su paso siguiente.[^api-define-tools]',
            en: 'That way the 70 records never enter the history, and no later request carries them. The tool returns what Claude needs for its next step.[^api-define-tools]',
          },
        },
        {
          id: 'delete-result-only',
          text: {
            es: 'Después de cada respuesta, quitando del historial el resultado y dejando la llamada.',
            en: 'After each answer, removing the result from the history and leaving the call.',
          },
          correct: false,
          why: {
            es: 'Una llamada sin su resultado produce un error de la API, que espera los dos juntos.[^api-handle-tool-calls] Además, Claude ya habría leído los 70 registros para dar esa respuesta.',
            en: 'A call without its result causes an API error, since the API expects the two together.[^api-handle-tool-calls] Claude would also have read all 70 records already to give that answer.',
          },
        },
        {
          id: 'summary-when-full',
          text: {
            es: 'Cuando la ventana esté por llenarse, con un resumen de todos los registros.',
            en: 'When the window is about to fill up, with a summary of all the records.',
          },
          correct: false,
          why: {
            es: 'Hasta ese momento, cada solicitud llevaría todos los registros. El resumen podría además volver vagas las fechas previstas.',
            en: 'Until then, every request would carry all the records. The summary could also turn the expected dates vague.',
          },
        },
        {
          id: 'instruction-to-skip',
          text: {
            es: 'Cuando Claude lea el resultado, con la instrucción de usar solo tres datos.',
            en: 'When Claude reads the result, with an instruction to use only three facts.',
          },
          correct: false,
          why: {
            es: 'Los 70 registros ya estarían en el contexto y viajarían en cada solicitud. La instrucción puede orientar la respuesta, pero no libera espacio.',
            en: 'The 70 records would already be in the context and would be sent in every request. The instruction can guide the answer, but it frees no space.',
          },
        },
      ],
    },
    {
      id: 'practice-cruise-claims',
      type: 'single',
      objective: 'keep-case-facts',
      prompt: {
        es: 'En el chat de una compañía de cruceros, una pasajera reclama por una maleta dañada y por una excursión cancelada. El programa resume los mensajes antiguos en un párrafo. Al final, el asistente le ofrece por la maleta los 340 dólares que correspondían a la excursión. ¿Qué diseño evita el error?',
        en: 'In a cruise line’s chat, a passenger makes two claims: one for a damaged suitcase and one for a canceled excursion. The program summarizes the older messages in a paragraph. At the end, the assistant offers her, for the suitcase, the $340 that belonged to the excursion. Which design prevents the mistake?',
      },
      hint: {
        es: 'El párrafo juntó datos que pertenecían a dos reclamos. Piense dónde pueden estar sin que nadie los vuelva a redactar.',
        en: 'The paragraph put together facts that belonged to two claims. Think about where they could sit without anyone rewriting them.',
      },
      options: [
        {
          id: 'one-record-per-claim',
          text: {
            es: 'Un registro por reclamo, con su número, su importe y su estado, que va en cada solicitud fuera del resumen.',
            en: 'One record per claim, with its number, amount and status, that goes in every request outside the summary.',
          },
          correct: true,
          why: {
            es: 'Cada importe queda unido a su reclamo, y ningún resumen lo vuelve a escribir. Cuando un reclamo avanza, el programa actualiza el estado de ese registro.[^ccar-f-guide]',
            en: 'Each amount stays attached to its claim, and no summary rewrites it. When a claim moves forward, the program updates the status in that record.[^ccar-f-guide]',
          },
        },
        {
          id: 'two-paragraphs',
          text: {
            es: 'Un resumen con un párrafo para la maleta y otro para la excursión, que se rehace cada diez mensajes.',
            en: 'A summary with one paragraph for the suitcase and one for the excursion, redone every ten messages.',
          },
          correct: false,
          why: {
            es: 'Los importes seguirían en un texto que se redacta de nuevo, y en cada versión pueden cambiar de lugar. Los dos párrafos reducen la confusión sin quitar su causa.',
            en: 'The amounts would still sit in a text that gets rewritten, and each version can move them. The two paragraphs make a mix-up less likely without removing its cause.',
          },
        },
        {
          id: 'separate-chats',
          text: {
            es: 'Un chat distinto para cada reclamo, que la pasajera abre y explica por separado.',
            en: 'A separate chat for each claim, which the passenger opens and explains on its own.',
          },
          correct: false,
          why: {
            es: 'Evita la mezcla, pero le pasa el trabajo a la pasajera. El programa puede separar los datos de los dos reclamos dentro de la misma conversación.',
            en: 'It prevents the mix-up but hands the work to the passenger. The program can keep the facts of the two claims apart within the same conversation.',
          },
        },
        {
          id: 'last-ten-messages',
          text: {
            es: 'Un historial con los diez últimos mensajes, para que el asistente atienda solo el reclamo que está abierto.',
            en: 'A history with the last ten messages, so that the assistant deals only with the claim that is open.',
          },
          correct: false,
          why: {
            es: 'Los 340 dólares desaparecerían en cuanto pasaran diez mensajes.',
            en: 'The $340 would disappear after ten messages.',
          },
        },
      ],
    },
    {
      id: 'practice-club-figures',
      type: 'single',
      objective: 'order-long-input',
      prompt: {
        es: 'Un club de fútbol pide un informe sobre su tienda. Una sola entrada reúne los resultados de tres agentes: ventas, encuesta a socios y comentarios en redes. Van seguidos, sin nada que marque dónde termina cada uno, y el informe atribuye a la encuesta una cifra de ventas. ¿Qué conviene cambiar en la entrada?',
        en: 'A soccer club asks for a report on its store. A single input gathers the results of three agents: sales, a survey of members and comments on social media. They follow one another with nothing to mark where each one ends, and the report attributes a sales figure to the survey. What should change in the input?',
      },
      hint: {
        es: 'Pregúntese cómo sabría usted, al leer esa entrada, de qué parte viene una cifra.',
        en: 'Ask yourself how you would know, reading that input, which part a figure comes from.',
      },
      options: [
        {
          id: 'headings-and-findings',
          text: {
            es: 'Abrir con los hallazgos principales y poner cada resultado bajo un título que diga de dónde sale.',
            en: 'Open with the key findings and put each result under a heading that says where it comes from.',
          },
          correct: true,
          why: {
            es: 'El título marca dónde empieza cada resultado, y así cada cifra queda unida a su origen. Los hallazgos del comienzo evitan además que algo del medio pase inadvertido.[^ccar-f-guide]',
            en: 'The heading marks where each result begins, so each figure stays tied to its origin. The findings at the beginning also keep something in the middle from going unnoticed.[^ccar-f-guide]',
          },
        },
        {
          id: 'check-twice',
          text: {
            es: 'Añadir al final una instrucción para que el agente compruebe dos veces el origen de cada cifra.',
            en: 'Add an instruction at the end that tells the agent to check the origin of each figure twice.',
          },
          correct: false,
          why: {
            es: 'La entrada no dice dónde termina cada texto, así que comprobarlo dos veces sería suponerlo dos veces. La instrucción ayuda cuando el origen está escrito.',
            en: 'The input doesn’t say where each text ends, so checking twice would mean guessing twice. The instruction helps when the origin is written down.',
          },
        },
        {
          id: 'one-paragraph',
          text: {
            es: 'Reducir los tres textos a un solo párrafo, para que el agente lea todas las cifras juntas.',
            en: 'Reduce the three texts to a single paragraph, so that the agent reads all the figures together.',
          },
          correct: false,
          why: {
            es: 'Juntar las cifras en un párrafo borra la poca separación que había.',
            en: 'Putting the figures together in a paragraph erases what little separation there was.',
          },
        },
        {
          id: 'sales-last',
          text: {
            es: 'Pasar las ventas al final de la entrada, para alejarlas de los resultados de la encuesta.',
            en: 'Move the sales to the end of the input, to keep them away from the survey results.',
          },
          correct: false,
          why: {
            es: 'Los tres textos seguirían sin límites entre ellos, y ahora las ventas irían pegadas a los comentarios.',
            en: 'The three texts would still have no boundaries, and now the sales would run into the comments.',
          },
        },
      ],
    },
    {
      id: 'practice-travel-magazine',
      type: 'single',
      objective: 'pass-structured-facts',
      prompt: {
        es: 'Para una revista de viajes, tres subagentes investigan el transporte, los precios y el clima de una región. Cada uno entrega ocho páginas con los sitios que visitó y cómo llegó a cada conclusión. Al agente que escribe le caben doce, y el artículo sale sin el clima. ¿Qué cambio conviene hacer?',
        en: 'For a travel magazine, three subagents research the transport, the prices and the weather of a region. Each one hands over eight pages with the sites it visited and how it reached each conclusion. The agent that writes has room for twelve, and the article comes out without the weather. What change should the team make?',
      },
      hint: {
        es: 'Pregúntese qué parte de las ocho páginas llega a usarse en el artículo.',
        en: 'Ask yourself which part of the eight pages ends up being used in the article.',
      },
      options: [
        {
          id: 'facts-citation-relevance',
          text: {
            es: 'Que cada subagente devuelva los datos clave, con su cita y una puntuación de relevancia.',
            en: 'Have each subagent return the key facts, with their citation and a relevance score.',
          },
          correct: true,
          why: {
            es: 'Quita el texto que nadie usa en el lugar donde se produce, y quien escribe recibe datos que puede citar.[^ccar-f-guide] Si algo todavía no cabe, la relevancia dice qué dejar fuera.',
            en: 'It removes the text nobody uses where it is produced, and the writer receives facts it can cite.[^ccar-f-guide] If something still doesn’t fit, the relevance says what to leave out.',
          },
        },
        {
          id: 'writer-summarizes',
          text: {
            es: 'Que el agente que escribe resuma primero las veinticuatro páginas y redacte después.',
            en: 'Have the agent that writes summarize the twenty-four pages first and write afterwards.',
          },
          correct: false,
          why: {
            es: 'Para resumirlas tendría que recibirlas, y le caben doce. El problema está en lo que le entregan.',
            en: 'To summarize them, it would have to receive them, and it has room for twelve. The problem is in what it is handed.',
          },
        },
        {
          id: 'first-four-pages',
          text: {
            es: 'Que cada subagente entregue las primeras cuatro páginas de su texto y descarte las demás.',
            en: 'Have each subagent hand over the first four pages of its text and discard the others.',
          },
          correct: false,
          why: {
            es: 'Corta por el lugar y no por la importancia. Cabrían las doce páginas, y un dato clave que estaba en la sexta no llegaría al artículo.',
            en: 'It cuts by place and not by importance. The twelve pages would fit, and a key fact that was on page six wouldn’t reach the article.',
          },
        },
        {
          id: 'shorter-sentences',
          text: {
            es: 'Que cada subagente cuente los mismos pasos con frases más cortas y sin ejemplos.',
            en: 'Have each subagent describe the same steps in shorter sentences and without examples.',
          },
          correct: false,
          why: {
            es: 'Los pasos son lo que sobra, porque el artículo no los usa. Contarlos en menos palabras seguiría quitando lugar a los datos del clima.',
            en: 'The steps are what isn’t needed, because the article doesn’t use them. Telling them in fewer words would still take room from the weather facts.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-swimming-thursdays',
      type: 'single',
      objective: 'choose-a-history',
      prompt: {
        es: 'El asistente de una escuela de natación envía a Claude los 12 últimos mensajes de cada chat. Un alumno escribió en el primero que solo puede ir los jueves por la tarde. En el mensaje 30, el asistente le ofrece un grupo los martes por la mañana. ¿Qué explica el error?',
        en: 'A swimming school’s assistant sends Claude the last 12 messages of each chat. A student wrote in the first one that he can only come on Thursday afternoons. In message 30, the assistant offers him a group on Tuesday mornings. What explains the mistake?',
      },
      options: [
        {
          id: 'fell-out',
          text: {
            es: 'El mensaje sobre los jueves ya no está entre los 12 que envía el programa.',
            en: 'The message about Thursdays is no longer among the 12 that the program sends.',
          },
          correct: true,
          why: {
            es: 'Una ventana deslizante quita lo más antiguo, sea importante o no. Un horario así va en los datos del caso, que acompañan a cada solicitud.',
            en: 'A sliding window removes the oldest part, important or not. A constraint like that belongs in the case facts, which go with every request.',
          },
        },
        {
          id: 'less-weight',
          text: {
            es: 'Claude leyó el mensaje sobre los jueves y le dio menos peso por ser antiguo.',
            en: 'Claude read the message about Thursdays and gave it less weight because it was old.',
          },
          correct: false,
          why: {
            es: 'Claude no recibió ese mensaje, así que no pudo darle mucho ni poco peso. Para escribir el mensaje 30 tuvo delante los 12 anteriores, del 18 al 29.',
            en: 'Claude never received that message, so it couldn’t give it much or little weight. To write message 30, it had the 12 before it in view, from 18 to 29.',
          },
        },
        {
          id: 'window-too-small',
          text: {
            es: 'La ventana de contexto del modelo es demasiado pequeña para un chat de 30 mensajes.',
            en: 'The model’s context window is too small for a chat of 30 messages.',
          },
          correct: false,
          why: {
            es: 'El límite de 12 mensajes lo puso el programa y no el modelo. Si la ventana fuera el problema, la API habría rechazado la solicitud por su tamaño.[^api-context-windows]',
            en: 'The program set the limit of 12 messages, not the model. If the window were the problem, the API would have rejected the request for its size.[^api-context-windows]',
          },
        },
        {
          id: 'vague-summary',
          text: {
            es: 'El resumen de los mensajes antiguos convirtió «los jueves por la tarde» en una frase vaga.',
            en: 'The summary of the older messages turned “Thursday afternoons” into a vague phrase.',
          },
          correct: false,
          why: {
            es: 'Este programa no resume: envía 12 mensajes tal como se escribieron y descarta los demás.',
            en: 'This program doesn’t summarize: it sends 12 messages as they were written and discards the rest.',
          },
        },
      ],
    },
    {
      id: 'quiz-before-the-first-message',
      type: 'single',
      objective: 'trim-context',
      prompt: {
        es: 'El asistente interno de un aeropuerto tiene conectadas 70 herramientas, desde los turnos de limpieza hasta la nómina. Antes del primer mensaje, un tercio de la ventana de contexto ya está ocupado. Cada chat usa dos o tres herramientas. ¿Qué cambio libera ese espacio?',
        en: 'An airport’s internal assistant has 70 tools connected, from cleaning shifts to payroll. Before the first message, a third of the context window is already taken. Each chat uses two or three tools. Which change frees that space?',
      },
      options: [
        {
          id: 'load-when-needed',
          text: {
            es: 'Cargar la definición de cada herramienta cuando el chat la necesita y dejar fuera las demás.',
            en: 'Load each tool’s definition when the chat needs it and leave the others out.',
          },
          correct: true,
          why: {
            es: 'Las definiciones van en cada solicitud, se usen o no. La búsqueda de herramientas (tool search) las deja fuera hasta que Claude las busca, a cambio de un paso más.[^api-manage-tool-context]',
            en: 'The definitions go in every request, used or not. Tool search keeps them out until Claude looks for them, at the cost of one extra step.[^api-manage-tool-context]',
          },
        },
        {
          id: 'trim-results',
          text: {
            es: 'Recortar lo que devuelve cada herramienta a los campos que hacen falta para la respuesta.',
            en: 'Trim what each tool returns to the fields that are needed for the answer.',
          },
          correct: false,
          why: {
            es: 'Antes del primer mensaje todavía no hay ningún resultado. Recortarlos ayuda más adelante, cuando las consultas empiezan a acumularse.',
            en: 'Before the first message there are no results yet. Trimming them helps later, when the lookups start to pile up.',
          },
        },
        {
          id: 'prompt-caching',
          text: {
            es: 'Guardar las definiciones en la caché de prompts, para no procesarlas enteras en cada solicitud.',
            en: 'Keep the definitions in the prompt cache, so they aren’t processed in full in every request.',
          },
          correct: false,
          why: {
            es: 'La caché (prompt caching) abarata los tokens que se repiten, pero esos tokens siguen ocupando la ventana.[^api-manage-tool-context] Sirve para el costo y no para el espacio.',
            en: 'Prompt caching makes repeated tokens cheaper, but those tokens still take up the window.[^api-manage-tool-context] It helps with cost and not with space.',
          },
        },
        {
          id: 'summarize-early',
          text: {
            es: 'Resumir los mensajes antiguos desde el quinto turno, sin esperar a que la ventana se llene.',
            en: 'Summarize the older messages from the fifth turn on, instead of waiting for the window to fill up.',
          },
          correct: false,
          why: {
            es: 'Un resumen acorta la conversación, y aquí el espacio se gasta antes de que empiece.',
            en: 'A summary shortens the conversation, and here the space is spent before it starts.',
          },
        },
      ],
    },
    {
      id: 'quiz-what-goes-in-the-block',
      type: 'single',
      objective: 'keep-case-facts',
      prompt: {
        es: 'Una empresa que organiza bodas resume los chats largos y agrega a cada solicitud un bloque de datos del caso. El asistente le dio a una pareja un presupuesto de 4,860 dólares para su boda del 17 de octubre, que falta firmar. La pareja también contó cómo imagina la fiesta y descartó dos salones. ¿Qué reparto conviene?',
        en: 'A wedding planner summarizes long chats and adds a case facts block to every request. The assistant gave one couple a quote of $4,860 for their wedding on October 17, which still has to be signed. The couple also described the party they imagine and ruled out two venues. How should the facts be divided?',
      },
      options: [
        {
          id: 'exact-in-block',
          text: {
            es: 'En el bloque, el importe, la fecha y el estado. En el resumen, las ideas y los salones descartados.',
            en: 'In the block, the amount, the date and the status. In the summary, the ideas and the venues ruled out.',
          },
          correct: true,
          why: {
            es: 'Un importe o una fecha aproximados no sirven, y por eso van donde nadie los vuelve a redactar. De las ideas y los salones basta con que se conserve el sentido.',
            en: 'An approximate amount or date is no use, so those go where nobody rewrites them. For the ideas and the venues, keeping the meaning is enough.',
          },
        },
        {
          id: 'all-customer-messages',
          text: {
            es: 'En el bloque, todos los mensajes de la pareja. En el resumen, lo que respondió el asistente.',
            en: 'In the block, all the couple’s messages. In the summary, what the assistant answered.',
          },
          correct: false,
          why: {
            es: 'El bloque crecería igual que el historial, que es lo que se quería evitar. Además, el importe lo dio el asistente, así que quedaría solo en el resumen.',
            en: 'The block would grow just like the history, which is what the team wanted to avoid. And the assistant gave the amount, so it would be only in the summary.',
          },
        },
        {
          id: 'preferences-in-block',
          text: {
            es: 'En el bloque, las ideas y los salones descartados. En el resumen, el importe, la fecha y el estado, que son breves.',
            en: 'In the block, the ideas and the venues ruled out. In the summary, the amount, the date and the status, which are short.',
          },
          correct: false,
          why: {
            es: 'Deja los datos exactos en el texto que puede volverlos vagos. Que sean breves no los protege: «4,860 dólares» puede terminar en «unos cinco mil».',
            en: 'It leaves the exact facts in the text that can turn them vague. Being short doesn’t protect them: “$4,860” can end up as “about five thousand”.',
          },
        },
        {
          id: 'name-only',
          text: {
            es: 'En el bloque, el nombre de la pareja. En el resumen, lo demás, con la indicación de copiar las cifras sin cambios.',
            en: 'In the block, the couple’s name. In the summary, the rest, with an instruction to copy the figures unchanged.',
          },
          correct: false,
          why: {
            es: 'La indicación ayuda, pero cada resumen vuelve a escribir esas cifras y puede perderlas. En el bloque no dependen de ninguna indicación.',
            en: 'The instruction helps, but each summary writes those figures again and can lose them. In the block, they don’t depend on any instruction.',
          },
        },
      ],
    },
    {
      id: 'quiz-print-shop-window',
      type: 'single',
      objective: 'trim-context',
      prompt: {
        es: 'Una imprenta pasó su asistente a un modelo con una ventana cinco veces más grande, y ya no hay solicitudes rechazadas. Cada consulta al catálogo devuelve 90 campos. Tras muchas consultas, el asistente todavía confunde el papel que pidió el cliente, aunque la ventana va por la mitad. Con pocas consultas acierta. ¿Qué lo explica?',
        en: 'A print shop moved its assistant to a model with a window five times bigger, and no requests are rejected any more. Each catalog lookup returns 90 fields. After many lookups, the assistant still mixes up the paper the customer asked for, even though the window is half empty. With few lookups it gets it right. What explains it?',
      },
      options: [
        {
          id: 'noise-competes',
          text: {
            es: 'Los campos que nadie usa se acumulan, y el modelo recuerda peor el pedido cuando crece el contexto.',
            en: 'The fields nobody uses pile up, and the model recalls the order less accurately as the context grows.',
          },
          correct: true,
          why: {
            es: 'La precisión baja cuando crece el número de tokens, aunque quede espacio.[^api-context-windows] La ventana mayor quitó los rechazos, pero falta recortar los 90 campos dentro de la herramienta.',
            en: 'Accuracy drops as the number of tokens grows, even when there is space left.[^api-context-windows] The bigger window removed the rejections, but the 90 fields still have to be trimmed inside the tool.',
          },
        },
        {
          id: 'drops-at-half',
          text: {
            es: 'El modelo descarta los primeros mensajes por su cuenta en cuanto la ventana llega a la mitad.',
            en: 'The model drops the first messages on its own as soon as the window gets to half.',
          },
          correct: false,
          why: {
            es: 'En la API, los turnos anteriores se conservan completos dentro de la ventana.[^api-context-windows] El pedido llegó a Claude, rodeado de miles de tokens que no hacían falta.',
            en: 'In the API, earlier turns are kept whole inside the window.[^api-context-windows] The order did reach Claude, surrounded by thousands of tokens that weren’t needed.',
          },
        },
        {
          id: 'missing-instruction',
          text: {
            es: 'Las instrucciones no dicen que el papel pedido importa más que los resultados del catálogo.',
            en: 'The instructions don’t say that the paper ordered matters more than the results from the catalog.',
          },
          correct: false,
          why: {
            es: 'Con las mismas instrucciones, el asistente acierta en los chats con pocas consultas. Lo que cambia entre unos chats y otros es cuánto se acumula.',
            en: 'With the same instructions, the assistant gets it right in chats with few lookups. What differs between the chats is how much piles up.',
          },
        },
        {
          id: 'repeated-order',
          text: {
            es: 'Como el historial se envía cada vez, el pedido se repite y el modelo deja de atenderlo.',
            en: 'Because the history is sent every time, the order is repeated and the model stops paying attention to it.',
          },
          correct: false,
          why: {
            es: 'Cada solicitud lleva una sola copia de la conversación. Enviarla otra vez no repite el pedido dentro del contexto.',
            en: 'Each request carries a single copy of the conversation. Sending it again doesn’t repeat the order inside the context.',
          },
        },
      ],
    },
    {
      id: 'quiz-deposit-from-summary',
      type: 'single',
      objective: 'keep-case-facts',
      prompt: {
        es: 'Una empresa que alquila maquinaria de jardín ya envía un bloque de datos del caso. Para llenarlo, el programa extrae los importes y las fechas del resumen del chat cada diez mensajes. El bloque dice «depósito de unos 300 dólares». La herramienta había devuelto 312.75. ¿Qué conviene cambiar?',
        en: 'A company that rents out garden machinery already sends a case facts block. To fill it, the program extracts the amounts and dates from the chat summary every ten messages. The block says “deposit of about $300”. The tool had returned 312.75. What should the company change?',
      },
      options: [
        {
          id: 'fill-from-tool',
          text: {
            es: 'Llenar el bloque con el resultado de la herramienta, en el momento en que llega.',
            en: 'Fill the block from the tool’s result, at the moment it arrives.',
          },
          correct: true,
          why: {
            es: 'El dato es exacto en el resultado y deja de serlo en el resumen. Copiado desde el origen, entra en el bloque antes de que nadie lo redacte otra vez.',
            en: 'The fact is exact in the result and stops being exact in the summary. Copied from the origin, it enters the block before anyone rewrites it.',
          },
        },
        {
          id: 'extract-more-often',
          text: {
            es: 'Extraer los datos del resumen cada dos mensajes, para que el bloque esté más al día.',
            en: 'Extract the facts from the summary every two messages, to keep the block more up to date.',
          },
          correct: false,
          why: {
            es: 'El bloque copiaría antes un dato que ya es vago. Leer más seguido el mismo resumen no devuelve los 12.75 que perdió.',
            en: 'The block would copy a fact that is already vague, only sooner. Reading the same summary more often doesn’t bring back the 12.75 it lost.',
          },
        },
        {
          id: 'compare-with-summary',
          text: {
            es: 'Pedir a Claude que compare el bloque con el resumen y corrija lo que no coincida.',
            en: 'Ask Claude to compare the block with the summary and correct whatever doesn’t match.',
          },
          correct: false,
          why: {
            es: 'Los dos dicen «unos 300 dólares», así que coinciden. Para encontrar el error habría que compararlos con el resultado de la herramienta.',
            en: 'Both say “about $300”, so they match. Finding the mistake would mean comparing them with the tool’s result.',
          },
        },
        {
          id: 'mark-approximate',
          text: {
            es: 'Añadir al bloque un campo que diga si cada importe es exacto o aproximado.',
            en: 'Add a field to the block that says whether each amount is exact or approximate.',
          },
          correct: false,
          why: {
            es: 'Avisa de que falta la cifra exacta, pero no la recupera. El asistente seguiría sin poder decirle al cliente cuánto tiene que pagar.',
            en: 'It warns that the exact figure is missing but doesn’t recover it. The assistant still couldn’t tell the customer how much to pay.',
          },
        },
      ],
    },
    {
      id: 'quiz-report-sixteen',
      type: 'single',
      objective: 'order-long-input',
      prompt: {
        es: 'Una constructora une 30 informes de obra en un texto que ocupa una parte pequeña de la ventana y pide a Claude la lista de riesgos. Siempre falta la grieta del informe 16. El equipo sospecha que la causa es el lugar que ocupa en el texto. ¿Qué prueba permite comprobarlo?',
        en: 'A construction company joins 30 site reports into a text that fills a small part of the window, and asks Claude for a list of risks. The crack in report 16 is missing every time. The team suspects that the cause is its place in the text. Which test would show whether they are right?',
      },
      options: [
        {
          id: 'move-to-front',
          text: {
            es: 'Pasar el informe 16 al primer lugar, delante de los otros 29, y ver si aparece la grieta.',
            en: 'Move report 16 to the front, ahead of the other 29, and see whether the crack appears.',
          },
          correct: true,
          why: {
            es: 'Solo cambia el lugar, que es lo que el equipo quiere probar. Si la grieta aparece, la entrada debe abrir con los hallazgos de los 30 informes y llevar un título para cada uno.',
            en: 'Only the place changes, which is what the team wants to test. If the crack appears, the input should open with the findings from all 30 reports and have a heading for each one.',
          },
        },
        {
          id: 'send-alone',
          text: {
            es: 'Enviar el informe 16 por separado, sin los otros 29, y ver si aparece la grieta.',
            en: 'Send report 16 on its own, without the other 29, and see whether the crack appears.',
          },
          correct: false,
          why: {
            es: 'Cambia dos cosas a la vez, el lugar y el largo de la entrada. Si la grieta aparece, el equipo sabrá que Claude entiende ese informe, sin saber por qué lo omitía.',
            en: 'It changes two things at once, the place and the length of the input. If the crack appears, the team will know that Claude understands the report, but not why it was left out.',
          },
        },
        {
          id: 'ask-claude',
          text: {
            es: 'Preguntar a Claude si leyó los 30 informes y pedirle que diga cuáles dejó fuera.',
            en: 'Ask Claude whether it read all 30 reports, and have it say which ones it left out.',
          },
          correct: false,
          why: {
            es: 'Claude puede contestar que los leyó todos, y esa respuesta no mide nada.',
            en: 'Claude can reply that it read them all, and that answer measures nothing.',
          },
        },
        {
          id: 'bigger-window',
          text: {
            es: 'Repetir la solicitud con un modelo de ventana más grande y comparar las dos listas de riesgos.',
            en: 'Repeat the request with a model that has a bigger window, and compare the two lists of risks.',
          },
          correct: false,
          why: {
            es: 'Los 30 informes ya caben, y el 16 seguiría en el medio. Una lista distinta podría deberse al cambio de modelo.',
            en: 'The 30 reports already fit, and report 16 would still be in the middle. A different list could be due to the change of model.',
          },
        },
      ],
    },
    {
      id: 'quiz-park-satisfaction',
      type: 'single',
      objective: 'pass-structured-facts',
      prompt: {
        es: 'Dos subagentes buscan qué opinan los visitantes de un parque de diversiones. Uno devuelve «82% satisfechos» y el otro, «57% satisfechos». El agente que redacta escribe que la satisfacción cayó. Las dos cifras son del mismo mes: una viene de una encuesta en la aplicación y la otra, de entrevistas a la salida. ¿Qué cambio evita el error?',
        en: 'Two subagents look up what visitors think of an amusement park. One returns “82% satisfied” and the other “57% satisfied”. The agent that writes says that satisfaction fell. The two figures are from the same month: one comes from a survey in the app and the other from interviews at the exit. Which change prevents the mistake?',
      },
      options: [
        {
          id: 'require-metadata',
          text: {
            es: 'Exigir que cada subagente devuelva la cifra con su fecha, su fuente y la forma en que se obtuvo.',
            en: 'Require each subagent to return the figure with its date, its source and how it was obtained.',
          },
          correct: true,
          why: {
            es: 'Con esos tres datos, quien redacta ve dos métodos en un mismo mes y no una caída. La guía pide esos metadatos en la salida estructurada de cada subagente.[^ccar-f-guide]',
            en: 'With those three facts, the writer sees two methods in the same month and not a drop. The guide asks for that metadata in each subagent’s structured output.[^ccar-f-guide]',
          },
        },
        {
          id: 'use-lowest',
          text: {
            es: 'Indicar al agente que redacta que use la cifra más baja cuando dos resultados no coincidan.',
            en: 'Tell the agent that writes to use the lower figure when two results don’t match.',
          },
          correct: false,
          why: {
            es: 'El informe callaría el otro resultado. Las dos cifras pueden ser correctas, porque miden a personas distintas.',
            en: 'The report would keep quiet about the other result. Both figures can be right, because they measure different people.',
          },
        },
        {
          id: 'single-subagent',
          text: {
            es: 'Encargar las dos búsquedas a un mismo subagente, para que devuelva una sola cifra.',
            en: 'Give both searches to the same subagent, so that it returns a single figure.',
          },
          correct: false,
          why: {
            es: 'Ese subagente encontraría las dos cifras y tendría que elegir una. Quien redacta no sabría que había otra.',
            en: 'That subagent would find both figures and would have to choose one. The writer wouldn’t know there was another.',
          },
        },
        {
          id: 'full-reasoning',
          text: {
            es: 'Pedir a cada subagente que entregue su razonamiento completo, con todas las páginas que consultó.',
            en: 'Ask each subagent to hand over its full reasoning, with all the pages it consulted.',
          },
          correct: false,
          why: {
            es: 'La fecha y el método quedarían entre páginas que nadie usa y que llenan el contexto de quien redacta. Bastan tres campos.',
            en: 'The date and the method would sit among pages nobody uses, which fill the writer’s context. Three fields are enough.',
          },
        },
      ],
    },
    {
      id: 'quiz-phone-company-design',
      type: 'single',
      objective: 'choose-a-history',
      prompt: {
        es: 'Los chats de una compañía de telefonía duran varios días y tratan la factura, la línea y el equipo. El programa ya recorta los resultados, y los chats más largos siguen sin caber en la ventana. El asistente tiene que recordar los importes, las citas y qué intentó ya el cliente. ¿Qué conviene enviar en cada solicitud?',
        en: 'A phone company’s chats last several days and cover the bill, the line and the device. The program already trims the results, and the longest chats still don’t fit in the window. The assistant has to remember the amounts, the appointments and what the customer has already tried. What should each request carry?',
      },
      options: [
        {
          id: 'summary-and-block',
          text: {
            es: 'Un resumen de los turnos antiguos, los recientes completos y un bloque con los importes y las citas.',
            en: 'A summary of the older turns, the recent ones in full and a block with the amounts and appointments.',
          },
          correct: true,
          why: {
            es: 'El resumen conserva lo que el cliente ya intentó, y el bloque guarda los importes y las citas tal como son. Los turnos recientes van completos porque tratan lo que está abierto.',
            en: 'The summary keeps what the customer has already tried, and the block holds the amounts and appointments exactly. The recent turns go in full because they deal with what is still open.',
          },
        },
        {
          id: 'sliding-and-block',
          text: {
            es: 'Los últimos veinte turnos completos, sin los anteriores, y un bloque con los importes y las citas.',
            en: 'The last twenty turns in full, without the earlier ones, and a block with the amounts and appointments.',
          },
          correct: false,
          why: {
            es: 'Lo que el cliente intentó el primer día se iría con los turnos antiguos, y el bloque no lo tiene. El asistente volvería a pedirle lo mismo.',
            en: 'What the customer tried on the first day would go with the older turns, and the block doesn’t have it. The assistant would ask for the same things again.',
          },
        },
        {
          id: 'summary-and-instruction',
          text: {
            es: 'Un resumen de los turnos antiguos, los recientes completos y la indicación de copiar bien cada cifra.',
            en: 'A summary of the older turns, the recent ones in full and an instruction to copy every figure correctly.',
          },
          correct: false,
          why: {
            es: 'Los importes y las citas dependerían de un texto que se reescribe varias veces en un chat de días. La indicación reduce los errores, y el bloque quita su causa.',
            en: 'The amounts and appointments would depend on a text that is rewritten several times in a chat that lasts days. The instruction reduces the mistakes, and the block removes their cause.',
          },
        },
        {
          id: 'whole-and-block',
          text: {
            es: 'El historial completo de todos los días y, al comienzo, un bloque con los importes y las citas.',
            en: 'The complete history of all the days and, at the beginning, a block with the amounts and appointments.',
          },
          correct: false,
          why: {
            es: 'Los chats más largos ya no caben enteros, y el bloque suma tokens en lugar de quitarlos. El historial completo va bien mientras quepa en la ventana.',
            en: 'The longest chats no longer fit whole, and the block adds tokens instead of removing them. The complete history works as long as it fits in the window.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-who-keeps-the-history',
      front: {
        es: '¿Quién se encarga de que Claude vea los mensajes anteriores?',
        en: 'Who makes sure Claude sees the earlier messages?',
      },
      back: {
        es: 'Su programa. La API no guarda la conversación por defecto, así que cada solicitud lleva el historial completo.',
        en: 'Your program. By default the API doesn’t store the conversation, so each request carries the complete history.',
      },
    },
    {
      id: 'card-what-fills-it',
      front: {
        es: '¿Qué ocupa la ventana de contexto además de los mensajes?',
        en: 'What takes up the context window besides the messages?',
      },
      back: {
        es: 'Las instrucciones, las definiciones de las herramientas, sus resultados y la respuesta que Claude escribe.',
        en: 'The instructions, the tool definitions, the tool results and the answer Claude writes.',
      },
    },
    {
      id: 'card-forty-fields',
      front: {
        es: 'Una consulta devuelve 40 campos y hacen falta cinco. ¿Dónde se recorta?',
        en: 'A lookup returns 40 fields and five are needed. Where do you trim it?',
      },
      back: {
        es: 'Dentro de la herramienta, antes de que el resultado entre en la conversación.',
        en: 'Inside the tool, before the result enters the conversation.',
      },
    },
    {
      id: 'card-case-facts',
      front: {
        es: '¿Qué va en el bloque de datos del caso (case facts)?',
        en: 'What goes in the case facts block?',
      },
      back: {
        es: 'Importes, fechas, números de pedido, estados y lo que el cliente espera, con un registro por problema. Va en cada solicitud, fuera del resumen.',
        en: 'Amounts, dates, order numbers, statuses and what the customer expects, with one record per problem. It goes in every request, outside the summary.',
      },
    },
    {
      id: 'card-summary-or-sliding',
      front: {
        es: '¿Qué pierde un resumen y qué pierde una ventana deslizante?',
        en: 'What does a summary lose, and what does a sliding window lose?',
      },
      back: {
        es: 'El resumen puede volver vagas las cifras y las fechas. La ventana deslizante quita por completo los turnos más antiguos.',
        en: 'The summary can turn figures and dates vague. The sliding window removes the oldest turns completely.',
      },
    },
    {
      id: 'card-lost-in-the-middle',
      front: {
        es: '¿Cómo se evita que Claude omita lo que está en el medio de una entrada larga?',
        en: 'How do you keep Claude from omitting what is in the middle of a long input?',
      },
      back: {
        es: 'Con un resumen de los hallazgos principales al comienzo y un título para cada parte del detalle.',
        en: 'With a summary of the key findings at the beginning and a heading for each part of the details.',
      },
    },
    {
      id: 'card-small-budget',
      front: {
        es: 'El agente siguiente tiene poco espacio. ¿Qué devuelve el subagente?',
        en: 'The next agent has little room. What does the subagent return?',
      },
      back: {
        es: 'Datos clave con su cita y su relevancia, más la fecha, el lugar de la fuente y el método. Deja fuera el razonamiento paso a paso.',
        en: 'Key facts with their citation and relevance, plus the date, the place in the source and the method. It leaves out the step-by-step reasoning.',
      },
    },
    {
      id: 'card-bigger-window',
      front: {
        es: '¿Por qué una ventana más grande no reemplaza a recortar?',
        en: 'Why doesn’t a bigger window replace trimming?',
      },
      back: {
        es: 'Porque el modelo recuerda con menos precisión cuando crece el contexto, aunque quede espacio.',
        en: 'Because the model recalls less accurately as the context grows, even when there is space left.',
      },
    },
  ],
}
