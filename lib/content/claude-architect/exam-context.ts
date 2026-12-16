import type { ExamQuestion } from '@/lib/content/schema'

/** The practice exam's questions about context and reliability. */
export const CONTEXT_QUESTIONS: ExamQuestion[] = [
  {
    id: 'exam-order-lookup-fields',
    type: 'single',
    task: '5.1',
    lesson: 'long-conversations',
    scenario: 'lamp-shop-support',
    prompt: {
      es: 'En Casa Lumbre, cada consulta con `get_order` devuelve 48 campos, entre ellos el almacén, los códigos de la empresa de mensajería y las medidas de la caja. Para una devolución hacen falta seis. En los chats con cinco pedidos o más, esos resultados ocupan la mayor parte del contexto, y el agente empieza a olvidar lo que el cliente pidió al principio. ¿Qué conviene cambiar primero?',
      en: 'At Casa Lumbre, each `get_order` call returns 48 fields, such as the warehouse, the courier’s codes and the box measurements. A return needs six of them. In chats with five or more orders, those results take up most of the context, and the agent starts to forget what the customer asked for at the beginning. What should the team change first?',
    },
    options: [
      {
        id: 'drop-oldest',
        correct: false,
        text: {
          es: 'Quitar los mensajes más antiguos cuando la conversación pase de cierto tamaño',
          en: 'Remove the oldest messages when the conversation goes over a certain size',
        },
        why: {
          es: 'Borraría primero lo que el agente ya está olvidando: la petición del comienzo. Una ventana deslizante (sliding window) conserva lo más reciente, y aquí lo más reciente son sobre todo campos que nadie usa.',
          en: 'It would delete first what the agent is already forgetting: the request from the beginning. A sliding window keeps the most recent content, and here that is mostly fields nobody uses.',
        },
      },
      {
        id: 'trim-results',
        correct: true,
        text: {
          es: 'Reducir cada resultado a los campos útiles antes de que entre en la conversación',
          en: 'Cut each result down to the useful fields before it enters the conversation',
        },
        why: {
          es: 'Quita el ruido antes de que se acumule: seis campos por pedido en lugar de 48. Los resultados de las herramientas suelen gastar muchos más tokens de los que merecen,[^ccar-f-guide] y por eso una herramienta debe devolver lo que Claude necesita para el paso siguiente.[^api-define-tools]',
          en: 'It removes the noise before it piles up: six fields per order instead of 48. Tool results tend to take far more tokens than they are worth,[^ccar-f-guide] so a tool should return what Claude needs for its next step.[^api-define-tools]',
        },
      },
      {
        id: 'ignore-fields',
        correct: false,
        text: {
          es: 'Indicar en el prompt del sistema que no preste atención a los campos sobrantes',
          en: 'Tell the agent in the system prompt to pay no attention to the extra fields',
        },
        why: {
          es: 'Los 48 campos seguirían en el contexto y volverían a enviarse en cada turno. Una instrucción puede orientar cómo usa Claude esos datos, pero no los saca de la ventana.',
          en: 'The 48 fields would still be in the context, and they would be sent again on every turn. An instruction can guide how Claude uses that data, but it doesn’t take it out of the window.',
        },
      },
      {
        id: 'larger-window',
        correct: false,
        text: {
          es: 'Pasar a un modelo con una ventana de contexto en la que quepan más pedidos',
          en: 'Move to a model with a context window that has room for more orders',
        },
        why: {
          es: 'Haría sitio para más ruido, con la petición del cliente enterrada en él. Cuando crece la cantidad de tokens, el modelo recuerda con menos precisión lo que hay en el contexto, aunque todavía quede espacio.[^api-context-windows]',
          en: 'It would make room for more noise, with the customer’s request buried in it. As the number of tokens grows, the model recalls what is in its context less accurately, even when there is space left.[^api-context-windows]',
        },
      },
    ],
  },
  {
    id: 'exam-promised-refund-date',
    type: 'single',
    task: '5.1',
    lesson: 'long-conversations',
    scenario: 'lamp-shop-support',
    prompt: {
      es: 'Cuando un chat se alarga, la aplicación de Casa Lumbre resume los mensajes antiguos, y más adelante vuelve a resumir ese resumen. Un cliente escribió: «Me prometieron 86.40 dólares antes del 22 de diciembre». Cuarenta mensajes después, el agente le dice que su reembolso llegará «en las próximas semanas». El prompt del resumen ya pide conservar las cifras, y algunas se pierden de todos modos. ¿Qué diseño resuelve el problema?',
      en: 'When a chat gets long, Casa Lumbre’s application summarizes the older messages, and later it summarizes that summary again. One customer wrote, “I was promised $86.40 before December 22.” Forty messages later, the agent tells him that his refund will arrive “in the coming weeks.” The summary prompt already asks to keep the figures, and some get lost anyway. Which design solves the problem?',
    },
    options: [
      {
        id: 'summary-examples',
        correct: false,
        text: {
          es: 'Añadir al prompt del resumen ejemplos de las cifras y fechas que debe conservar',
          en: 'Add examples to the summary prompt of the figures and dates it has to keep',
        },
        why: {
          es: 'Los datos seguirían dentro de un texto que se reescribe cada vez, y cada reescritura es otra ocasión de perderlos. Los ejemplos pueden mejorar el primer resumen. El siguiente ya parte de ese resumen y no de lo que escribió el cliente.',
          en: 'The facts would still sit in a text that gets rewritten each time, and every rewrite is another chance to lose them. Examples may improve the first summary. The next one starts from that summary and not from what the customer wrote.',
        },
      },
      {
        id: 'recent-window',
        correct: false,
        text: {
          es: 'Cambiar el resumen por una ventana con los treinta mensajes más recientes',
          en: 'Replace the summary with a window of the thirty most recent messages',
        },
        why: {
          es: 'La promesa se escribió cuarenta mensajes antes, así que quedaría fuera de la ventana. El agente pasaría de recordarla mal a no tener ningún rastro de ella.',
          en: 'The promise was written forty messages earlier, so it would fall outside the window. The agent would go from remembering it badly to having no trace of it.',
        },
      },
      {
        id: 'summarize-later',
        correct: false,
        text: {
          es: 'Resumir más tarde, cuando el chat llegue al doble de la longitud actual',
          en: 'Summarize later, once the chat reaches twice the length it has today',
        },
        why: {
          es: 'Retrasa la pérdida sin evitarla. Cuando llegue el resumen, el monto y la fecha pasarán por él igual que hoy, y los chats más largos son los que más promesas acumulan.',
          en: 'It delays the loss without preventing it. When the summary comes, the amount and the date will go through it just as they do today, and the longest chats are the ones that gather the most promises.',
        },
      },
      {
        id: 'case-facts-block',
        correct: true,
        text: {
          es: 'Guardar montos, fechas y promesas en un bloque aparte que va en cada solicitud',
          en: 'Keep amounts, dates and promises in a separate block that goes in every request',
        },
        why: {
          es: 'Los datos exactos quedan fuera del texto que se resume, y ningún resumen puede volverlos vagos. La guía del examen llama a ese bloque datos del caso (case facts): montos, fechas, números de pedido y estados que acompañan a cada prompt.[^ccar-f-guide] El resumen se ocupa del resto del chat, donde perder un detalle importa menos.',
          en: 'The exact facts stay out of the text that gets summarized, so no summary can make them vague. The exam guide calls that block “case facts”: amounts, dates, order numbers and statuses that go with every prompt.[^ccar-f-guide] The summary covers the rest of the chat, where losing a detail matters less.',
        },
      },
    ],
  },
  {
    id: 'exam-hotel-delivery-reports',
    type: 'single',
    task: '5.1',
    lesson: 'long-conversations',
    scenario: 'lamp-shop-support',
    prompt: {
      es: 'Un hotel compró 400 lámparas a Casa Lumbre y reclama por las que llegaron rotas. La aplicación une los 32 informes de entrega, uno detrás de otro, y el agente escribe la respuesta al reclamo. Menciona los daños de los primeros y los últimos informes, y omite casi todos los del medio. Los 32 informes ocupan una parte pequeña de la ventana de contexto, y cada uno trae los daños en un campo aparte. ¿Qué cambio ataca la causa?',
      en: 'A hotel bought 400 lamps from Casa Lumbre and is claiming for the ones that arrived broken. The application joins the 32 delivery reports one after another, and the agent writes the reply to the claim. It mentions the damage in the first and last reports, and leaves out almost everything in the middle ones. The 32 reports fill a small part of the context window, and each one has the damage in a field of its own. Which change addresses the cause?',
    },
    options: [
      {
        id: 'summary-first',
        correct: true,
        text: {
          es: 'Abrir con los daños de los 32 y poner cada informe bajo su propio título',
          en: 'Open with the damage from all 32, and put each report under its own heading',
        },
        why: {
          es: 'Saca lo importante del medio, que es donde un modelo puede pasar por alto datos en una entrada larga. Ese efecto se llama «perdido en el medio» (lost in the middle), y la guía del examen propone abrir con un resumen de los hallazgos y separar los detalles con títulos.[^ccar-f-guide] Un estudio con textos largos vio el mismo patrón: el acierto solía ser mayor cuando el dato estaba al principio o al final.[^paper-lost-in-the-middle]',
          en: 'It takes what matters out of the middle, which is where a model can miss facts in a long input. The effect is called “lost in the middle”, and the exam guide suggests opening with a summary of the findings and separating the details with headings.[^ccar-f-guide] A study of long inputs saw the same pattern: accuracy was often highest when the fact was at the beginning or the end.[^paper-lost-in-the-middle]',
        },
      },
      {
        id: 'larger-window',
        correct: false,
        text: {
          es: 'Pasar a un modelo con una ventana de contexto mayor para leer los 32 a la vez',
          en: 'Move to a model with a larger context window that can read all 32 at once',
        },
        why: {
          es: 'Los informes ya caben y sobra lugar, así que el espacio no es lo que falta. En una ventana mayor, los informes del medio seguirían en el medio.',
          en: 'The reports already fit with room to spare, so space isn’t what is missing. In a larger window, the middle reports would still be in the middle.',
        },
      },
      {
        id: 'equal-attention',
        correct: false,
        text: {
          es: 'Pedir en el prompt que lea los 32 con la misma atención y no se salte ninguno',
          en: 'Ask in the prompt for all 32 to be read with equal attention, skipping none',
        },
        why: {
          es: 'Pide el resultado y deja igual la causa, que es la posición de los datos. El agente no nota que se saltó un informe, y pedirle que no lo haga no le dice cuál le falta.',
          en: 'It asks for the result and leaves the cause as it was, which is the position of the facts. The agent doesn’t notice that it skipped a report, and telling it not to doesn’t say which one is missing.',
        },
      },
      {
        id: 'newest-first',
        correct: false,
        text: {
          es: 'Ordenar los informes por fecha, con los más recientes al comienzo del texto',
          en: 'Sort the reports by date, with the most recent ones at the start of the text',
        },
        why: {
          es: 'Cambia cuáles se pierden, porque otros informes pasarían a estar en el medio. Serviría si al caso le importaran las últimas entregas, y en este reclamo cuentan las 32.',
          en: 'It changes which ones get lost, because other reports would end up in the middle. It would help if the case depended on the latest deliveries, and in this claim all 32 count.',
        },
      },
    ],
  },
  {
    id: 'exam-shared-phone-number',
    type: 'single',
    task: '5.2',
    lesson: 'when-to-escalate',
    scenario: 'lamp-shop-support',
    prompt: {
      es: 'Una clienta pregunta en el chat de Casa Lumbre cuándo llega su lámpara, y da su teléfono. `find_customer` encuentra cinco cuentas con ese número, que es el de la recepción de un edificio de oficinas. El agente toma la cuenta con la compra más reciente y le da a la clienta los datos de la entrega de otra persona. ¿Qué debe hacer cuando la búsqueda devuelve varias cuentas?',
      en: 'In Casa Lumbre’s chat, a customer asks when her lamp will arrive and gives her phone number. `find_customer` finds five accounts with that number, which belongs to the front desk of an office building. The agent takes the account with the most recent purchase, and tells the customer about somebody else’s delivery. What should it do when the search returns several accounts?',
    },
    options: [
      {
        id: 'confirm-latest',
        correct: false,
        text: {
          es: 'Preguntarle si la compra más reciente es suya y probar con otra cuenta si dice que no',
          en: 'Ask her if the most recent purchase is hers, and try another account if she says no',
        },
        why: {
          es: 'Para preguntarlo tiene que contarle la compra de otra persona, y puede hacerlo varias veces antes de acertar. Confirmar un dato protege cuando lo aporta la clienta, y aquí lo aporta el agente.',
          en: 'To ask, it has to tell her about another person’s purchase, and it may do so several times before it gets to hers. Confirming a detail protects people when the customer supplies it, and here the agent does.',
        },
      },
      {
        id: 'closest-match',
        correct: false,
        text: {
          es: 'Comparar lo que escribió con las cinco cuentas y seguir con la que más coincida',
          en: 'Compare what she wrote with the five accounts and go on with the closest match',
        },
        why: {
          es: 'Sigue siendo una suposición, aunque use más pistas que la fecha de compra. En un mismo edificio, dos personas pueden haber pedido la misma lámpara, y el agente volvería a dar los datos equivocados.',
          en: 'It’s still a guess, even if it uses more clues than the purchase date. In one building, two people may have ordered the same lamp, and the agent would describe the wrong delivery again.',
        },
      },
      {
        id: 'ask-identifier',
        correct: true,
        text: {
          es: 'Pedirle otro dato, como el correo o el número de pedido, antes de abrir una cuenta',
          en: 'Ask for another detail, such as her email or order number, before opening an account',
        },
        why: {
          es: 'Un dato más distingue las cinco cuentas, y pedirlo cuesta un mensaje. Cuando hay varias coincidencias, la guía del examen indica pedir otro identificador en lugar de elegir con una regla aproximada, como la compra más reciente.[^ccar-f-guide] Hasta tenerlo, el agente no sabe con quién habla.',
          en: 'One more detail tells the five accounts apart, and asking for it costs one message. When there are several matches, the exam guide says to ask for another identifier instead of choosing by a rule of thumb, such as the most recent purchase.[^ccar-f-guide] Until it has one, the agent doesn’t know who it is talking to.',
        },
      },
      {
        id: 'hand-over',
        correct: false,
        text: {
          es: 'Pasar el chat a una persona, que revise las cinco cuentas y decida cuál corresponde',
          en: 'Hand the chat to a person, who checks the five accounts and decides which one it is',
        },
        why: {
          es: 'Esa persona vería las mismas cinco cuentas y tendría que hacerle la misma pregunta. Pasar el caso tiene sentido cuando el agente no puede avanzar,[^ccar-f-guide] y aquí avanza con un dato.',
          en: 'That person would see the same five accounts and would have to ask her the same question. Handing over makes sense when the agent can’t make progress,[^ccar-f-guide] and here one detail lets it go on.',
        },
      },
    ],
  },
  {
    id: 'exam-asks-for-a-person',
    type: 'single',
    task: '5.2',
    lesson: 'when-to-escalate',
    scenario: 'lamp-shop-support',
    prompt: {
      es: 'Un chat de Casa Lumbre empieza así: «No quiero un asistente automático. Páseme con una persona. Es por el pedido 5523». El agente busca el pedido, ve que la devolución procede y ofrece el reembolso. La oferta es correcta, pero muchos clientes tienen que pedirlo dos o tres veces. El personal ve cada pedido en su propia pantalla. ¿Qué regla conviene poner en el prompt del sistema?',
      en: 'A Casa Lumbre chat starts like this: “I don’t want an automated assistant. Put me through to a person. It’s about order 5523.” The agent looks up the order, sees that the return is allowed and offers the refund. The offer is right, but many customers have to ask for a person two or three times. The staff see each order on their own screen. Which rule should go in the system prompt?',
    },
    options: [
      {
        id: 'hand-over-now',
        correct: true,
        text: {
          es: 'Si el cliente pide hablar con una persona, pasar el chat en ese momento, sin consultar nada',
          en: 'If the customer asks for a person, hand over the chat at once, with no lookup first',
        },
        why: {
          es: 'Una petición explícita de hablar con una persona se cumple a la primera, sin investigar antes el caso.[^ccar-f-guide] Que el agente sepa resolverlo no cambia lo que el cliente decidió. Puede pasar el chat con el número de pedido que ya recibió.',
          en: 'An explicit request for a person is honored the first time, without investigating the case first.[^ccar-f-guide] The agent being able to solve it doesn’t change what the customer decided. It can hand over the chat with the order number it was given.',
        },
      },
      {
        id: 'offer-once',
        correct: false,
        text: {
          es: 'Si el cliente pide hablar con una persona, ofrecer una solución y pasar el chat si insiste',
          en: 'If the customer asks for a person, offer a solution and hand over if they insist',
        },
        why: {
          es: 'Esa oferta es la que hoy obliga a los clientes a pedirlo dos o tres veces. Ofrecer primero una solución es correcto con otro cliente: el que está molesto por algo que el agente puede resolver y no ha exigido una persona.[^ccar-f-guide]',
          en: 'That offer is what makes customers ask two or three times today. Offering a solution first is right for a different customer: one who is upset about something the agent can solve and hasn’t demanded a person.[^ccar-f-guide]',
        },
      },
      {
        id: 'look-up-first',
        correct: false,
        text: {
          es: 'Si el cliente pide hablar con una persona, consultar el pedido y pasar el chat con un resumen',
          en: 'If the customer asks for a person, look up the order and hand over with a summary',
        },
        why: {
          es: 'Retrasa lo que el cliente pidió para reunir datos que el personal ya ve en su pantalla. Un resumen ayuda cuando el agente ya lleva un rato con el caso y pasa lo que averiguó. Este chat acaba de empezar.',
          en: 'It delays what the customer asked for in order to gather facts the staff already see on their screen. A summary helps when the agent has been working on the case and passes on what it found. This chat has only just started.',
        },
      },
      {
        id: 'ask-reason',
        correct: false,
        text: {
          es: 'Si el cliente pide hablar con una persona, preguntar el motivo y pasar lo que la política no cubra',
          en: 'If the customer asks for a person, ask why and hand over what the policy doesn’t cover',
        },
        why: {
          es: 'Obliga al cliente a justificarse y le permite al agente negarse. Un vacío en la política es otro motivo para pasar el caso, y cada motivo basta por separado.[^ccar-f-guide]',
          en: 'It makes the customer justify the request and lets the agent refuse it. A gap in the policy is another reason to hand over a case, and each reason is enough by itself.[^ccar-f-guide]',
        },
      },
    ],
  },
  {
    id: 'exam-four-chats-one-handoff',
    type: 'single',
    task: '5.2',
    lesson: 'when-to-escalate',
    scenario: 'lamp-shop-support',
    prompt: {
      es: 'La política de Casa Lumbre cubre tres casos: reembolsa las lámparas que llegan rotas si hay una foto, acepta devoluciones durante 30 días y reembolsa el envío cuando una entrega se atrasa. El agente puede hacer los tres trámites con sus herramientas. En estos cuatro chats, ningún cliente ha pedido hablar con una persona. ¿Cuál debe pasar el agente a una persona?',
      en: 'Casa Lumbre’s policy covers three cases: it refunds lamps that arrive broken if there is a photo, it accepts returns for 30 days, and it refunds the shipping when a delivery is late. The agent can do all three with its tools. In these four chats, no customer has asked for a person. Which one should the agent hand to a person?',
    },
    options: [
      {
        id: 'angry-with-photo',
        correct: false,
        text: {
          es: 'Un cliente furioso escribe en mayúsculas y manda la foto de la lámpara que llegó rota',
          en: 'A furious customer writes in capitals and sends a photo of the lamp that arrived broken',
        },
        why: {
          es: 'La política resuelve este caso: hay una foto, así que procede el reembolso. El agente reconoce la molestia, lo ofrece y pasa el chat si el cliente prefiere hablar con una persona. El enojo no mide lo difícil que es un caso.[^ccar-f-guide]',
          en: 'The policy settles this case: there is a photo, so the refund applies. The agent acknowledges the frustration, offers it, and hands over if the customer prefers a person. Anger doesn’t measure how hard a case is.[^ccar-f-guide]',
        },
      },
      {
        id: 'three-orders',
        correct: false,
        text: {
          es: 'Una clienta reclama por un pedido roto, con foto, otro atrasado y otro que devuelve el día 12',
          en: 'A customer writes about one broken order, with a photo, one late, and one to return on day 12',
        },
        why: {
          es: 'El caso es largo, pero cada una de sus tres partes tiene una regla y una herramienta. Que un caso sea complejo no es por sí mismo un motivo para pasarlo.[^ccar-f-guide] El agente puede resolver los tres pedidos uno por uno y responder todo junto.',
          en: 'The case is long, but each of its three parts has a rule and a tool. A case being complex isn’t by itself a reason to hand it over.[^ccar-f-guide] The agent can solve the three orders one by one and answer them together.',
        },
      },
      {
        id: 'low-self-score',
        correct: false,
        text: {
          es: 'Un cliente quiere devolver una lámpara el día 20, y el agente se pone un 4 de 10 en confianza',
          en: 'A customer wants to return a lamp on day 20, and the agent rates its confidence 4 out of 10',
        },
        why: {
          es: 'El día 20 está dentro del plazo, y eso basta para decidir. La confianza que un modelo se asigna a sí mismo es una mala medida de la dificultad del caso:[^ccar-f-guide] puede salir baja en uno fácil y alta en uno que está resolviendo mal.',
          en: 'Day 20 is within the limit, and that is enough to decide. The confidence a model gives itself is a poor measure of how hard a case is:[^ccar-f-guide] it can be low in an easy one and high in one it is getting wrong.',
        },
      },
      {
        id: 'policy-gap',
        correct: true,
        text: {
          es: 'Una clienta tranquila pregunta si la tienda paga al electricista que instaló su lámpara defectuosa',
          en: 'A calm customer asks if the shop pays the electrician who installed her faulty lamp',
        },
        why: {
          es: 'La política no dice nada de ese costo, y el agente tendría que inventar la respuesta. Un vacío en la política es motivo para pasar el caso, aunque la pregunta sea corta y el tono amable.[^ccar-f-guide] Ante cualquier chat, mire si una regla escrita lo responde.',
          en: 'The policy says nothing about that cost, and the agent would have to make up an answer. A gap in the policy is a reason to hand over, even if the question is short and the tone is friendly.[^ccar-f-guide] With any chat, check whether a written rule answers it.',
        },
      },
    ],
  },
  {
    id: 'exam-two-searches-with-nothing',
    type: 'single',
    task: '5.3',
    lesson: 'error-propagation',
    scenario: 'ocean-research',
    prompt: {
      es: 'En el Observatorio Marea, dos búsquedas vuelven al coordinador con cero resultados. La de varamientos de ballenas en una bahía dice: «Consulta completa del registro oficial, que anota todos los casos: ninguno en 2025». La de ruido de barcos dice: «El archivo del puerto no respondió en dos intentos. Hay un anuario en PDF con las mismas mediciones». El informe se entrega en dos horas. ¿Qué debe hacer el coordinador?',
      en: 'At Observatorio Marea, two searches come back to the coordinator with zero results. The one on whale strandings in a bay says, “Full query of the official registry, which records every case: none in 2025.” The one on ship noise says, “The port’s archive didn’t answer in two attempts. There is a yearbook in PDF with the same measurements.” The report is due in two hours. What should the coordinator do?',
    },
    options: [
      {
        id: 'treatments-swapped',
        correct: false,
        text: {
          es: 'Ampliar los términos de la de varamientos y anotar la de ruido como un vacío',
          en: 'Broaden the terms of the one on strandings and note the one on noise as a gap',
        },
        why: {
          es: 'Le da a cada búsqueda el trato equivocado. El registro anota todos los casos, así que otros términos no encontrarán más varamientos, y para el ruido queda un anuario sin leer. Ampliar los términos sirve cuando la búsqueda pudo dejar algo fuera, y anotar un vacío es correcto cuando ya no quedan otras vías.',
          en: 'It gives each search the wrong treatment. The registry records every case, so other terms won’t find more strandings, and for the noise there is a yearbook nobody has read. Broader terms help when the search may have left something out, and noting a gap is right when no other route is left.',
        },
      },
      {
        id: 'accept-and-redirect',
        correct: true,
        text: {
          es: 'Dar por respondida la de varamientos y encargar la lectura del anuario del puerto',
          en: 'Take the one on strandings as answered and have the port’s yearbook read',
        },
        why: {
          es: 'Cero casos en un registro completo es un hallazgo que se puede citar. Lo otro es un fallo de acceso (access failure): no dice nada sobre el ruido, y obliga a decidir si conviene reintentar o ir por otro camino.[^ccar-f-guide] El subagente ya lo intentó dos veces y propuso uno.',
          en: 'Zero cases in a complete registry is a finding that can be cited. The other one is an access failure: it says nothing about the noise, and it calls for a decision between retrying and taking another route.[^ccar-f-guide] The subagent already tried twice and suggested one.',
        },
      },
      {
        id: 'no-data-on-either',
        correct: false,
        text: {
          es: 'Escribir en el informe que no hay datos disponibles sobre ninguno de los dos temas',
          en: 'Write in the report that there is no data available on either of the two topics',
        },
        why: {
          es: 'Sería falso en los dos casos: hay un recuento de varamientos, que es cero, y hay mediciones de ruido en el anuario. Esa frase trata igual un resultado vacío válido y un fallo de acceso, que piden decisiones distintas.[^ccar-f-guide]',
          en: 'It would be false for both: there is a count of strandings, which is zero, and there are noise measurements in the yearbook. That sentence treats a valid empty result and an access failure as the same thing, and they call for different decisions.[^ccar-f-guide]',
        },
      },
      {
        id: 'stop-the-report',
        correct: false,
        text: {
          es: 'Detener el informe y avisar al equipo de que dos búsquedas no trajeron nada',
          en: 'Stop the report and tell the team that two searches came back with nothing',
        },
        why: {
          es: 'Pararía todo el informe por una sola fuente que falló, cuando hay otra con las mismas mediciones y quedan dos horas. Llamar al equipo tiene sentido si el coordinador se queda sin opciones.',
          en: 'It would stop the whole report over one source that failed, when there is another with the same measurements and two hours left. Calling the team makes sense if the coordinator runs out of options.',
        },
      },
    ],
  },
  {
    id: 'exam-failed-with-no-details',
    type: 'single',
    task: '5.3',
    lesson: 'error-propagation',
    scenario: 'ocean-research',
    prompt: {
      es: 'En el Observatorio Marea, el subagente de lectura recibe 26 documentos y devuelve `{"status": "failed"}`. El coordinador lo lanza tres veces más con el mismo encargo, recibe lo mismo y quita el tema del informe. El registro del subagente muestra que leyó 18 documentos sin problemas. Los otros ocho tienen contraseña, y el archivo ofrece una versión abierta de cada uno. ¿Qué explica que el informe perdiera el tema?',
      en: 'At Observatorio Marea, the reading subagent gets 26 documents and returns `{"status": "failed"}`. The coordinator launches it three more times with the same brief, gets the same answer and drops the topic from the report. The subagent’s log shows that it read 18 documents without trouble. The other eight have a password, and the archive offers an open version of each. What explains why the report lost the topic?',
    },
    options: [
      {
        id: 'gave-up-early',
        correct: false,
        text: {
          es: 'El coordinador se rindió pronto: un fallo así puede necesitar más intentos',
          en: 'The coordinator gave up early: a failure like this may need more attempts',
        },
        why: {
          es: 'La contraseña sigue ahí en el intento cuatro y en el diez. Insistir ayuda con un fallo pasajero, como un servidor saturado, y el coordinador no tenía forma de saber que este era de otra clase.',
          en: 'The password is still there on the fourth attempt and on the tenth. Trying again helps with a transient failure, such as an overloaded server, and the coordinator had no way to know that this was another kind.',
        },
      },
      {
        id: 'too-many-documents',
        correct: false,
        text: {
          es: 'Veintiséis documentos son demasiados para un subagente, que se quedó sin espacio',
          en: 'Twenty-six documents are too many for one subagent, which ran out of room',
        },
        why: {
          es: 'El registro muestra otra causa: leyó 18 sin problemas, y los ocho que faltan tienen contraseña. Repartirlos entre varios serviría si el contexto se hubiera llenado. Aquí los mismos ocho seguirían cerrados para cualquiera de ellos.',
          en: 'The log shows another cause: it read 18 without trouble, and the eight that are missing have a password. Splitting them among several subagents would help if the context had filled up. Here the same eight would stay locked for any of them.',
        },
      },
      {
        id: 'no-rule-for-topics',
        correct: false,
        text: {
          es: 'El prompt del coordinador no le prohíbe quitar del informe un tema ya asignado',
          en: 'The coordinator’s prompt doesn’t forbid dropping a topic it has already assigned',
        },
        why: {
          es: 'Esa prohibición lo dejaría con un tema obligatorio y la misma falta de información. Seguiría sin saber que hay 18 documentos leídos ni que los otros ocho tienen una versión abierta.',
          en: 'That rule would leave it with a topic it has to keep and the same lack of information. It still wouldn’t know that 18 documents had been read, or that the other eight have an open version.',
        },
      },
      {
        id: 'status-without-cause',
        correct: true,
        text: {
          es: 'El estado que recibió no dice qué falló ni que había 18 lecturas aprovechables',
          en: 'The status it received doesn’t say what failed or that 18 readings were usable',
        },
        why: {
          es: 'Con un `failed` sin más datos, el coordinador podía repetir el encargo o abandonar el tema, y probó las dos cosas. La guía del examen pide que un fallo llegue con su tipo, lo que se intentó, los resultados parciales y las alternativas (structured error context).[^ccar-f-guide] Con esos datos habría pedido las ocho versiones abiertas, sin perder las 18 lecturas.',
          en: 'With a `failed` and nothing else, the coordinator could repeat the brief or drop the topic, and it did both. The exam guide asks for a failure to arrive with its type, what was attempted, the partial results and the alternatives, which it calls structured error context.[^ccar-f-guide] With those facts it would have asked for the eight open versions, without losing the 18 readings.',
        },
      },
    ],
  },
  {
    id: 'exam-fifth-coast',
    type: 'single',
    task: '5.3',
    lesson: 'error-propagation',
    scenario: 'ocean-research',
    prompt: {
      es: 'Un informe del Observatorio Marea compara la erosión de cinco costas. El archivo con las mediciones de la quinta no respondió en todo el día. El informe salió a tiempo, con cuatro secciones basadas en mediciones y la quinta en una nota de prensa, todas con la misma seguridad. Un municipio tomó una decisión a partir de esa quinta sección. Las fechas de entrega no se pueden mover, y cada municipio quiere saber qué se averiguó de su costa. ¿Qué debe cambiar en los informes?',
      en: 'An Observatorio Marea report compares erosion on five coasts. The archive with the measurements for the fifth one didn’t answer all day. The report went out on time, with four sections based on measurements and the fifth based on a press release, all sounding equally sure. A town made a decision based on that fifth section. The delivery dates can’t be moved, and each town wants to know what was found out about its coast. What should change in the reports?',
    },
    options: [
      {
        id: 'coverage-notes',
        correct: true,
        text: {
          es: 'Que cada sección indique en qué se apoya y qué fuente no se pudo consultar',
          en: 'Each section says what supports it and which source couldn’t be consulted',
        },
        why: {
          es: 'El lector ve qué partes están bien respaldadas y cuáles tienen un vacío. La guía del examen llama notas de cobertura (coverage annotations) a esas indicaciones: separan los hallazgos bien respaldados de los temas con vacíos por una fuente que no estaba disponible.[^ccar-f-guide] El municipio habría sabido que su sección no tenía mediciones.',
          en: 'The reader sees which parts are well supported and which have a gap. The exam guide calls such notes coverage annotations: they separate well-supported findings from topics with gaps because a source was unavailable.[^ccar-f-guide] The town would have known that its section had no measurements.',
        },
      },
      {
        id: 'wait-for-all',
        correct: false,
        text: {
          es: 'Que el informe se entregue cuando hayan respondido las fuentes de las cinco',
          en: 'The report is delivered once the sources for all five coasts have answered',
        },
        why: {
          es: 'Una fuente caída detendría cuatro secciones que ya están listas, y la fecha no se puede mover. Parar todo el trabajo por un solo fallo es uno de los errores de diseño que señala la guía del examen.[^ccar-f-guide]',
          en: 'One source that is down would hold back four sections that are ready, and the date can’t be moved. Stopping the whole job for a single failure is one of the design mistakes the exam guide points out.[^ccar-f-guide]',
        },
      },
      {
        id: 'drop-section',
        correct: false,
        text: {
          es: 'Que se retire del informe toda sección cuya fuente principal no respondiera',
          en: 'Any section whose main source didn’t answer is taken out of the report',
        },
        why: {
          es: 'El municipio recibiría un informe sobre cuatro costas, sin una palabra de por qué falta la suya. Tampoco sabría que existen mediciones que puede pedir cuando el archivo vuelva a responder.',
          en: 'The town would get a report on four coasts, with nothing about why its own is missing. It wouldn’t know either that there are measurements it can ask for once the archive answers again.',
        },
      },
      {
        id: 'cautious-tone',
        correct: false,
        text: {
          es: 'Que todas las secciones usen un tono más prudente y sin afirmaciones tajantes',
          en: 'All the sections use a more cautious tone and avoid any firm statements',
        },
        why: {
          es: 'Resta fuerza a cuatro secciones con mediciones, y la quinta sigue pareciendo igual que ellas. Si todo suena dudoso, el lector tampoco puede distinguir qué está bien respaldado.',
          en: 'It weakens four sections that have measurements, and the fifth still looks the same as them. If everything sounds doubtful, the reader can’t tell what is well supported either.',
        },
      },
    ],
  },
  {
    id: 'exam-typical-service-answer',
    type: 'single',
    task: '5.4',
    lesson: 'large-codebases',
    scenario: 'old-system-tools',
    prompt: {
      es: 'El agente interno de la Cooperativa Andes lleva tres horas explorando el sistema de créditos en una sola sesión. Al principio encontró que la clase `LoanCapRules` decide el monto máximo de cada crédito. Ahora, ante la misma pregunta, responde que «estos sistemas suelen tener un servicio de límites», y dos respuestas seguidas no coinciden. Quedan varios días de exploración, y cada uno parte de lo que ya se encontró. ¿Qué cambio conviene?',
      en: 'Cooperativa Andes’s internal agent has spent three hours exploring the loan system in a single session. Early on, it found that the `LoanCapRules` class decides the maximum amount of each loan. Now, asked the same question, it answers that “these systems usually have a limits service”, and two answers in a row don’t agree. There are several days of exploration left, and each one builds on what was already found. Which change fits best?',
    },
    options: [
      {
        id: 'demand-class-names',
        correct: false,
        text: {
          es: 'Que el prompt le exija nombrar clases concretas y evitar respuestas generales',
          en: 'Have the prompt require specific class names and forbid general answers',
        },
        why: {
          es: 'Pide precisión sobre algo que el agente ya no recupera bien de su contexto. Obligado a dar un nombre, puede inventar una clase que suene creíble, y ese error se nota menos que una respuesta vaga.',
          en: 'It demands precision about something the agent no longer recalls well from its context. Forced to give a name, it may invent a class that sounds right, and that mistake is harder to notice than a vague answer.',
        },
      },
      {
        id: 'reread-module',
        correct: false,
        text: {
          es: 'Que vuelva a leer los archivos de todo el módulo antes de dar cada respuesta',
          en: 'Have it read the files of the whole module again before it gives each answer',
        },
        why: {
          es: 'Añade miles de líneas a un contexto que ya está lleno de lecturas, que es lo que causa el problema. Cada respuesta tardaría más, y la siguiente partiría de un contexto todavía más lleno.',
          en: 'It adds thousands of lines to a context already full of files, which is what causes the problem. Each answer would take longer, and the next one would start from an even fuller context.',
        },
      },
      {
        id: 'blank-session',
        correct: false,
        text: {
          es: 'Que empiece cada día con una sesión en blanco, para tener el contexto limpio',
          en: 'Have it start each day with a blank session, so that its context is clean',
        },
        why: {
          es: 'El contexto quedaría limpio, y también vacío: cada mañana habría que descubrir otra vez `LoanCapRules`. Empezar de nuevo funciona si la sesión recibe antes lo que ya se sabe.',
          en: 'The context would be clean, and empty too: every morning it would have to discover `LoanCapRules` again. Starting over works if the session first receives what is already known.',
        },
      },
      {
        id: 'notes-file',
        correct: true,
        text: {
          es: 'Que anote cada hallazgo en un archivo y lo consulte antes de responder',
          en: 'Have it write each finding to a file and check that file before it answers',
        },
        why: {
          es: 'Los hallazgos dejan de depender de un contexto que se va llenando. Hablar de lo «típico» en lugar de las clases que encontró es señal de un contexto degradado, y la guía del examen lo contrarresta con un archivo de notas (scratchpad).[^ccar-f-guide] Las notas quedan fuera de la ventana, y el agente puede volver a leerlas en otra sesión.[^eng-context-engineering]',
          en: 'The findings stop depending on a context that keeps filling up. Talking about what is “typical” instead of the classes it found is a sign of a degraded context, and the exam guide counters it with a scratchpad file.[^ccar-f-guide] The notes live outside the window, and the agent can read them again in another session.[^eng-context-engineering]',
        },
      },
    ],
  },
  {
    id: 'exam-restart-at-three',
    type: 'single',
    task: '5.4',
    lesson: 'large-codebases',
    scenario: 'old-system-tools',
    prompt: {
      es: 'De noche, un agente coordinador de la Cooperativa Andes reparte 40 módulos entre cinco subagentes para documentarlos. El servidor se reinició a las 3:00, con 28 módulos terminados. Al volver, el coordinador no sabía cuáles estaban listos ni qué había descubierto cada subagente, y empezó de cero. ¿Qué diseño le permite continuar desde donde quedó?',
      en: 'At night, a coordinator agent at Cooperativa Andes splits 40 modules among five subagents, which document them. The server restarted at 3:00 a.m., with 28 modules finished. When it came back, the coordinator didn’t know which ones were ready or what each subagent had found, and it started from scratch. Which design lets it go on from where it stopped?',
    },
    options: [
      {
        id: 'full-conversations',
        correct: false,
        text: {
          es: 'El servidor guarda la conversación completa de cada agente, y el coordinador las lee todas al volver',
          en: 'The server saves the full conversation of each agent, and the coordinator reads them all on its return',
        },
        why: {
          es: 'Estaría todo, enterrado en horas de búsquedas y lecturas de cinco agentes. El coordinador podría llenar su contexto antes de averiguar qué falta. Para retomar hace falta el estado, que cabe en unas líneas por módulo.',
          en: 'Everything would be there, buried in hours of searches and file reads by five agents. The coordinator could fill its context before working out what is missing. To resume, it needs the state, which fits in a few lines per module.',
        },
      },
      {
        id: 'state-and-index',
        correct: true,
        text: {
          es: 'Cada agente guarda su estado en un lugar conocido, y el coordinador carga un índice al volver',
          en: 'Each agent saves its state in a known location, and the coordinator loads an index on its return',
        },
        why: {
          es: 'Al volver, el coordinador sabe qué está listo, qué falta y qué encontró cada uno. La guía del examen llama manifiesto (manifest) a ese índice: el coordinador lo carga y pone el estado en el prompt de cada agente.[^ccar-f-guide] Los 28 módulos terminados no se repiten.',
          en: 'On its return, the coordinator knows what is ready, what is missing and what each one found. The exam guide calls that index a manifest: the coordinator loads it and puts the state in each agent’s prompt.[^ccar-f-guide] The 28 finished modules aren’t repeated.',
        },
      },
      {
        id: 'progress-count',
        correct: false,
        text: {
          es: 'El coordinador anota cada hora cuántos módulos van listos, y al volver lee la última cifra',
          en: 'The coordinator logs every hour how many modules are ready, and reads the last figure on its return',
        },
        why: {
          es: 'Un 28 no dice cuáles están listos ni qué se encontró en ellos. Con cinco subagentes a la vez, los terminados no son los primeros 28 de la lista, y el coordinador tendría que revisarlos todos.',
          en: 'A 28 doesn’t say which ones are ready or what was found in them. With five subagents working at once, the finished ones aren’t the first 28 on the list, and the coordinator would have to check them all.',
        },
      },
      {
        id: 'auto-restart',
        correct: false,
        text: {
          es: 'Un proceso vigila el servidor y, si se reinicia, lanza otra vez al coordinador con el mismo encargo',
          en: 'A process watches the server and, if it restarts, launches the coordinator again with the same task',
        },
        why: {
          es: 'Volvería a arrancar sin ayuda de nadie, y otra vez desde el primer módulo. Relanzar el proceso es útil cuando hay un estado guardado que cargar, y aquí no lo hay.',
          en: 'It would start again without anyone’s help, and from the first module once more. Relaunching the process is useful when there is a saved state to load, and here there isn’t one.',
        },
      },
    ],
  },
  {
    id: 'exam-second-phase-rereads',
    type: 'single',
    task: '5.4',
    lesson: 'large-codebases',
    scenario: 'old-system-tools',
    prompt: {
      es: 'En una primera fase, el agente de la Cooperativa Andes leyó 400 archivos. Descubrió que todos los créditos pasan por tres clases y que una carpeta entera ya no se usa. En la segunda lanzó tres subagentes, para intereses, pagos y mora, con cientos de archivos cada uno. Los tres leyeron la carpeta abandonada y buscaron las tres clases antes de empezar. ¿Cómo convenía preparar la segunda fase?',
      en: 'In a first phase, Cooperativa Andes’s agent read 400 files. It found that all loans go through three classes and that one whole folder is no longer used. In the second, it launched three subagents, for interest, payments and late fees, with hundreds of files each. All three read the abandoned folder and looked for the three classes before they started. How should the second phase have been prepared?',
    },
    options: [
      {
        id: 'do-not-repeat',
        correct: false,
        text: {
          es: 'Indicar en el encargo de cada subagente que no repita el trabajo que ya está hecho',
          en: 'Tell each subagent in its prompt not to repeat the work that is already done',
        },
        why: {
          es: 'El subagente no sabe qué trabajo está hecho, porque empieza en un contexto propio, sin la conversación anterior.[^sdk-subagents] Para que la instrucción sirviera, tendría que decirle qué carpeta saltarse y cuáles son las tres clases.',
          en: 'The subagent doesn’t know what work has been done, because it starts in a context of its own, without the earlier conversation.[^sdk-subagents] For the instruction to help, it would have to say which folder to skip and what the three classes are.',
        },
      },
      {
        id: 'full-transcript',
        correct: false,
        text: {
          es: 'Pasar a cada subagente la conversación completa de la primera fase, con sus lecturas',
          en: 'Give each subagent the full conversation of the first phase, with all it had read',
        },
        why: {
          es: 'Tendrían los dos hallazgos, perdidos entre 400 archivos que no necesitan. Cada subagente empezaría con el contexto cargado justo antes de leer cientos de archivos más.',
          en: 'They would have the two findings, lost among 400 files they don’t need. Each subagent would begin with a loaded context, right before reading hundreds of files more.',
        },
      },
      {
        id: 'inject-summary',
        correct: true,
        text: {
          es: 'Resumir los hallazgos de la primera y ponerlos en el encargo inicial de cada subagente',
          en: 'Summarize the findings of the first phase and put them in each subagent’s prompt',
        },
        why: {
          es: 'Cada subagente habría empezado sabiendo qué clases mirar y qué carpeta saltarse. La guía del examen propone resumir los hallazgos de una fase antes de lanzar los subagentes de la siguiente, y poner el resumen en su contexto inicial.[^ccar-f-guide] Dos frases habrían evitado tres exploraciones repetidas.',
          en: 'Each subagent would have started out knowing which classes to look at and which folder to skip. The exam guide suggests summarizing the findings of one phase before launching the subagents of the next, and putting the summary in their initial context.[^ccar-f-guide] Two sentences would have prevented three repeated explorations.',
        },
      },
      {
        id: 'main-agent-alone',
        correct: false,
        text: {
          es: 'Dejar la segunda fase al agente principal, que ya conoce las tres clases y la carpeta',
          en: 'Leave the second phase to the main agent, which knows the classes and the folder',
        },
        why: {
          es: 'Ya leyó 400 archivos, y tendría que sumar cientos más por cada tema en el mismo contexto. Los subagentes existen para dejar esas lecturas aparte, mientras el agente principal conserva la visión general.[^ccar-f-guide]',
          en: 'It has already read 400 files, and it would have to add hundreds more per topic to the same context. Subagents are there to keep that reading apart while the main agent holds the overall picture.[^ccar-f-guide]',
        },
      },
    ],
  },
  {
    id: 'exam-ninety-eight-overall',
    type: 'single',
    task: '5.5',
    lesson: 'human-review',
    scenario: 'customs-documents',
    prompt: {
      es: 'En la agencia Puerto Sereno, la extracción acierta en el 98% de los datos, según 10,000 valores del último mes revisados a mano. Ocho de cada diez de esos valores vienen de facturas, y el resto, de guías de carga y certificados. La gerencia quiere dejar de revisar los documentos que salen con confianza alta. ¿Qué hay que comprobar antes?',
      en: 'At the Puerto Sereno agency, the extraction gets 98% of the data right, based on 10,000 values from last month checked by hand. Eight out of ten of those values come from invoices, and the rest from bills of lading and certificates. Management wants to stop reviewing the documents that come out with high confidence. What should be checked first?',
    },
    options: [
      {
        id: 'by-type-and-field',
        correct: true,
        text: {
          es: 'El porcentaje de aciertos de cada campo dentro de cada tipo de documento',
          en: 'The accuracy of each field within each type of document',
        },
        why: {
          es: 'Un buen promedio puede esconder un tipo de documento que sale mal. Con ocho de cada diez valores en facturas, un 99.5% en ellas y un 92% en el resto dan ese mismo 98%. La guía del examen pide validar por tipo de documento y por campo antes de reducir la revisión humana.[^ccar-f-guide]',
          en: 'A good average can hide a document type that comes out badly. With eight out of ten values from invoices, 99.5% on those and 92% on the rest give that same 98%. The exam guide asks for accuracy to be validated by document type and field before human review is reduced.[^ccar-f-guide]',
        },
      },
      {
        id: 'larger-sample',
        correct: false,
        text: {
          es: 'El porcentaje general de aciertos, con una muestra el doble de grande del mismo mes',
          en: 'The overall accuracy, with a sample twice as large taken from the same month',
        },
        why: {
          es: 'Daría el mismo promedio con más precisión, y seguiría siendo un promedio. En la muestra volverían a pesar sobre todo las facturas, y taparían igual lo que pasa con los certificados.',
          en: 'It would give the same average more precisely, and it would still be an average. Invoices would again carry most of the weight in the sample, and cover up what happens with the certificates in the same way.',
        },
      },
      {
        id: 'three-months',
        correct: false,
        text: {
          es: 'El porcentaje general de aciertos, durante tres meses seguidos sin bajar del 98%',
          en: 'The overall accuracy, over three months in a row without falling below 98%',
        },
        why: {
          es: 'Mostraría que el promedio es estable, y un fallo constante en los certificados también lo es. Podrían pasar tres meses con el mismo campo mal leído y el mismo 98%.',
          en: 'It would show that the average is stable, and so is a constant failure on certificates. Three months could go by with the same field read wrong and the same 98%.',
        },
      },
      {
        id: 'average-confidence',
        correct: false,
        text: {
          es: 'La confianza media que el modelo asignó a los datos de los documentos del mes',
          en: 'The average confidence that the model gave to the data in the month’s documents',
        },
        why: {
          es: 'La confianza es lo que el modelo dice de sí mismo, y nadie la ha comparado todavía con los datos correctos. Además es otro promedio: los documentos que salen mal quedarían igual de escondidos.',
          en: 'Confidence is what the model says about itself, and nobody has compared it with the correct data yet. It’s also another average: the documents that come out badly would stay just as hidden.',
        },
      },
    ],
  },
  {
    id: 'exam-threshold-by-eye',
    type: 'single',
    task: '5.5',
    lesson: 'human-review',
    scenario: 'customs-documents',
    prompt: {
      es: 'El sistema de Puerto Sereno da a cada campo una confianza de 0 a 1, y deja pasar sin revisión lo que llega a 0.90, un número que el equipo eligió a ojo. Los números de contenedor con 0.95 salen mal a menudo, mientras que los totales con 0.80 casi nunca fallan. Los revisores no dan abasto. ¿Cómo debe fijar el equipo los umbrales?',
      en: 'Puerto Sereno’s system gives each field a confidence from 0 to 1, and lets through without review whatever reaches 0.90, a number the team picked by eye. Container numbers at 0.95 often come out wrong, while totals at 0.80 are almost never wrong. The reviewers can’t keep up. How should the team set the thresholds?',
    },
    options: [
      {
        id: 'raise-shared',
        correct: false,
        text: {
          es: 'Subir el umbral común a 0.97, para que los revisores vean más campos dudosos',
          en: 'Raise the shared threshold to 0.97, so that reviewers see more doubtful fields',
        },
        why: {
          es: 'Mandaría a revisión muchos más totales que están bien, a un equipo que ya no da abasto. Y 0.97 volvería a ser un número elegido a ojo, sin saber cuántos contenedores salen mal por encima de él.',
          en: 'It would send many more correct totals to a team that already can’t keep up. And 0.97 would be another number picked by eye, with no idea of how many container numbers are wrong above it.',
        },
      },
      {
        id: 'explain-scores',
        correct: false,
        text: {
          es: 'Pedir al modelo que sea más estricto y que explique cada confianza que asigna',
          en: 'Ask the model to be stricter and to explain each confidence score that it gives',
        },
        why: {
          es: 'Cambiaría los números sin decir a qué porcentaje de aciertos corresponden. Una explicación convincente puede acompañar a un número de contenedor equivocado, y el equipo seguiría sin saber dónde poner el corte.',
          en: 'It would change the numbers without saying what accuracy they stand for. A convincing explanation can come with a wrong container number, and the team still wouldn’t know where to set the cutoff.',
        },
      },
      {
        id: 'document-average',
        correct: false,
        text: {
          es: 'Usar la confianza media del documento, para que un campo suelto pese menos',
          en: 'Use the document’s average confidence, so that a single field carries less weight',
        },
        why: {
          es: 'Un número de contenedor equivocado quedaría tapado por otros veinte campos fáciles. El problema está en campos concretos, y por eso la confianza se pide y se ajusta campo por campo.[^ccar-f-guide]',
          en: 'One wrong container number would be covered up by twenty other easy fields. The problem is in specific fields, which is why confidence is requested and adjusted field by field.[^ccar-f-guide]',
        },
      },
      {
        id: 'labeled-set',
        correct: true,
        text: {
          es: 'Medir con documentos verificados cuánto acierta cada campo según su confianza',
          en: 'Measure on verified documents how often each field is right at each score',
        },
        why: {
          es: 'Así cada número pasa a significar un porcentaje de aciertos conocido, y cada campo recibe su propio umbral. Eso es calibrar con un conjunto etiquetado (labeled validation set).[^ccar-f-guide] Una confianza está calibrada cuando cerca del 80% de los casos con 0.8 son correctos.[^paper-sklearn-calibration] Los totales podrían pasar con menos, y los contenedores pedirían más.',
          en: 'Each number then stands for a known accuracy, and each field gets its own threshold. That is calibrating with a labeled validation set.[^ccar-f-guide] A confidence score is calibrated when about 80% of the cases at 0.8 are right.[^paper-sklearn-calibration] Totals could pass with less, and container numbers would need more.',
        },
      },
    ],
  },
  {
    id: 'exam-swapped-weights',
    type: 'single',
    task: '5.5',
    lesson: 'human-review',
    scenario: 'customs-documents',
    prompt: {
      es: 'En Puerto Sereno, los datos con confianza baja van a una persona y los demás pasan solos. Un organismo cambió el formato de su certificado, y durante cinco semanas el sistema intercambió el peso neto y el bruto, con confianza alta. Los certificados son el 2% de los documentos. Ahora hay tiempo para revisar 200 documentos más por semana. ¿Cómo conviene usarlo para detectar pronto el próximo error nuevo, sea donde sea?',
      en: 'At Puerto Sereno, data with low confidence goes to a person and the rest goes straight through. One agency changed the format of its certificate, and for five weeks the system swapped the net and gross weights, with high confidence. Certificates are 2% of the documents. Now there is time to review 200 more documents a week. What is the best use of it to catch the next new mistake early, wherever it is?',
    },
    options: [
      {
        id: 'raise-threshold',
        correct: false,
        text: {
          es: 'Subir el umbral hasta que lleguen a revisión los 200 documentos siguientes en confianza',
          en: 'Raise the threshold until the next 200 documents by confidence are sent to review',
        },
        why: {
          es: 'Los revisores verían los menos seguros de los que hoy pasan, y este error llegó con confianza alta. Subir el umbral sirve cuando la confianza avisa del fallo, y aquí no avisó.',
          en: 'Reviewers would see the least confident of those that pass today, and this mistake came with high confidence. Raising the threshold helps when confidence warns of the failure, and here it didn’t.',
        },
      },
      {
        id: 'stratified-sample',
        correct: true,
        text: {
          es: 'Revisar al azar documentos con confianza alta, con un mínimo de cada tipo de documento',
          en: 'Review high-confidence documents at random, with a minimum from each document type',
        },
        why: {
          es: 'Mira justo lo que pasa sin que nadie lo vea, y se asegura de que cada semana haya certificados. Es un muestreo estratificado (stratified sampling), que la guía del examen usa para medir los errores en lo que sale con confianza alta y descubrir patrones nuevos.[^ccar-f-guide] Dividir en grupos permite asegurar que los poco frecuentes aparezcan en la muestra.[^paper-epa-sampling]',
          en: 'It looks at exactly what goes through unseen, and makes sure there are certificates every week. This is stratified random sampling, which the exam guide uses to measure errors in high-confidence extractions and to find new patterns.[^ccar-f-guide] Dividing into groups can make sure that the rare ones appear in the sample.[^paper-epa-sampling]',
        },
      },
      {
        id: 'simple-random',
        correct: false,
        text: {
          es: 'Revisar 200 documentos al azar entre todos los que pasan, sean del tipo que sean',
          en: 'Review 200 documents at random from all those that go through, whatever their type',
        },
        why: {
          es: 'Con un 2% de certificados, saldrían unos cuatro por semana, y quizá ninguno del organismo que cambió. El azar es buena idea, pero sin un mínimo por tipo casi toda la revisión se va en los documentos más comunes.',
          en: 'With certificates at 2%, about four a week would come up, and perhaps none from the agency that changed. Choosing at random is a good idea, but without a minimum per type nearly all the review goes to the most common documents.',
        },
      },
      {
        id: 'latest-certificates',
        correct: false,
        text: {
          es: 'Revisar los 200 certificados más recientes, el tipo de documento donde apareció el error',
          en: 'Review the 200 most recent certificates, the document type where the mistake appeared',
        },
        why: {
          es: 'Vigila el lugar del último error, y el próximo puede estar en una factura o en una guía de carga. Sirve una vez, para comprobar que el intercambio de pesos quedó corregido.',
          en: 'It watches the place of the last mistake, and the next one may be in an invoice or a bill of lading. It is useful once, to check that the swapped weights were fixed.',
        },
      },
    ],
  },
  {
    id: 'exam-twelve-samples-one-beach',
    type: 'single',
    task: '5.6',
    lesson: 'source-tracking',
    scenario: 'ocean-research',
    prompt: {
      es: 'Un informe del Observatorio Marea reúne seis hallazgos sobre la arena de las playas. Cinco se apoyan en varios estudios que coinciden, con años de mediciones. El sexto viene de un estudio que se declara «preliminar, con 12 muestras de una sola playa», y otros dos grupos lo cuestionan. El informe presenta los seis seguidos, todos con «los estudios demuestran». Las citas son correctas, y aun así una revista publicó el sexto como un hecho. ¿Qué cambio conviene?',
      en: 'An Observatorio Marea report brings together six findings about beach sand. Five rest on several studies that agree, with years of measurements. The sixth comes from a study that calls itself “preliminary, with 12 samples from a single beach”, and two other groups question it. The report lists the six in a row, all with “studies show”. The citations are correct, and even so a magazine published the sixth as a fact. Which change fits best?',
    },
    options: [
      {
        id: 'general-notice',
        correct: false,
        text: {
          es: 'Abrir el informe con un aviso general de que los resultados pueden cambiar con el tiempo',
          en: 'Open the report with a general notice that the results it contains may change over time',
        },
        why: {
          es: 'Reparte la misma duda entre los seis, también entre los cinco bien respaldados. La revista habría leído el aviso sin saber cuál de los hallazgos era el débil.',
          en: 'It spreads the same doubt over all six, the five well-supported ones included. The magazine would have read the notice without knowing which finding was the weak one.',
        },
      },
      {
        id: 'writer-score',
        correct: false,
        text: {
          es: 'Añadir a cada hallazgo una nota del 1 al 5, según lo fiable que le parezca al redactor',
          en: 'Add a score from 1 to 5 to each finding, based on how reliable it seems to the writer',
        },
        why: {
          es: 'La nota sería una opinión del redactor, sin un método que el lector pueda comprobar. «12 muestras de una sola playa» informa más que un 2 de 5, y lo dice la propia fuente.',
          en: 'The score would be the writer’s opinion, with no method a reader can check. “12 samples from a single beach” says more than a 2 out of 5, and it comes from the source itself.',
        },
      },
      {
        id: 'established-and-contested',
        correct: true,
        text: {
          es: 'Separar lo bien establecido de lo discutido, con lo que cada fuente dice de su método',
          en: 'Separate the well established from the contested, with what each source says of its method',
        },
        why: {
          es: 'El lector ve cuáles puede usar como hechos y cuál sigue en discusión. La guía del examen pide secciones distintas para lo bien establecido y lo discutido (contested), y que se conserve cómo describe cada fuente su resultado y su método.[^ccar-f-guide] La palabra «preliminar» estaba en el estudio y se perdió al redactar.',
          en: 'The reader sees which ones can be used as facts and which one is still under discussion. The exam guide asks for separate sections for well-established and contested findings, and for keeping the way each source describes its result and its method.[^ccar-f-guide] The word “preliminary” was in the study and got lost in the writing.',
        },
      },
      {
        id: 'drop-small-studies',
        correct: false,
        text: {
          es: 'Dejar fuera los hallazgos que vengan de un solo estudio o de menos de treinta muestras',
          en: 'Leave out any finding that comes from a single study or from fewer than thirty samples',
        },
        why: {
          es: 'Le oculta al lector un resultado que existe y que dos grupos están discutiendo. Un hallazgo nuevo suele empezar con un solo estudio, y el lector puede valorarlo si el informe dice en qué se apoya.',
          en: 'It hides from the reader a result that exists and that two groups are discussing. A new finding often starts with a single study, and readers can weigh it if the report says what it rests on.',
        },
      },
    ],
  },
  {
    id: 'exam-two-reef-surveys',
    type: 'single',
    task: '5.6',
    lesson: 'source-tracking',
    scenario: 'ocean-research',
    prompt: {
      es: 'Un informe del Observatorio Marea dice que «los expertos discrepan» sobre un arrecife: un estudio halla coral vivo en el 34% del fondo, y otro en el 18%. Cada hallazgo llegó con su cifra, su enlace y su fecha de publicación, y los dos estudios son de 2025. Una bióloga los abre y ve que el primero usa mediciones de 2011 y el segundo, de 2024. ¿Qué cambio evita este error?',
      en: 'An Observatorio Marea report says that “experts disagree” about a reef: one study finds live coral on 34% of the seabed, and another on 18%. Each finding arrived with its figure, its link and its publication date, and both studies are from 2025. A biologist opens them and sees that the first uses measurements from 2011 and the second from 2024. Which change prevents this mistake?',
    },
    options: [
      {
        id: 'latest-publication',
        correct: false,
        text: {
          es: 'Usar la cifra del estudio publicado más tarde cuando dos no coincidan',
          en: 'Use the figure from the study published later when two don’t match',
        },
        why: {
          es: 'La fecha de publicación no dice de cuándo son los datos, y aquí las dos son del mismo año. Aunque acertara con la cifra más nueva, el informe perdería lo que las dos muestran juntas: cuánto cambió el arrecife.',
          en: 'The publication date doesn’t say when the data is from, and here both are from the same year. Even if it landed on the newer figure, the report would lose what the two show together: how much the reef changed.',
        },
      },
      {
        id: 'third-study',
        correct: false,
        text: {
          es: 'Buscar un tercer estudio que desempate cuando dos cifras no coincidan',
          en: 'Look for a third study to break the tie when two figures don’t match',
        },
        why: {
          es: 'El tercer estudio tendría también su propio año de medición, y nadie lo estaría mirando. Con datos de 2017 daría quizá una tercera cifra, y el desacuerdo parecería mayor.',
          en: 'The third study would have its own year of measurement too, and nobody would be looking at it. With data from 2017 it might give a third figure, and the disagreement would look bigger.',
        },
      },
      {
        id: 'contested-section',
        correct: false,
        text: {
          es: 'Presentar las dos cifras, con su fuente, en una sección de datos en disputa',
          en: 'Present both figures, with their sources, in a section on contested findings',
        },
        why: {
          es: 'Aquí no hay disputa, porque las cifras describen el mismo arrecife con 13 años de diferencia. Esa sección es la respuesta correcta cuando dos fuentes serias miden lo mismo en el mismo periodo y no coinciden.',
          en: 'There is no dispute here, because the figures describe the same reef 13 years apart. That section is the right answer when two credible sources measure the same thing in the same period and don’t agree.',
        },
      },
      {
        id: 'collection-date',
        correct: true,
        text: {
          es: 'Exigir que cada hallazgo traiga la fecha en que se tomaron los datos',
          en: 'Require each finding to carry the date when its data was collected',
        },
        why: {
          es: 'Con los años 2011 y 2024 a la vista, las dos cifras se leen como un cambio en el tiempo. La guía del examen pide fechas de publicación o de toma de datos en la salida de los subagentes, para que una diferencia de época no parezca una contradicción.[^ccar-f-guide] En este caso, la de publicación no bastaba.',
          en: 'With 2011 and 2024 in view, the two figures read as a change over time. The exam guide asks for publication or data collection dates in the subagents’ output, so that a difference in time isn’t taken for a contradiction.[^ccar-f-guide] In this case, the publication date wasn’t enough.',
        },
      },
    ],
  },
  {
    id: 'exam-two-plastic-figures',
    type: 'single',
    task: '5.6',
    lesson: 'source-tracking',
    scenario: 'ocean-research',
    prompt: {
      es: 'El subagente de lectura del Observatorio Marea encuentra dos informes de institutos serios sobre el plástico de una misma bahía en 2024: uno calcula 4,100 toneladas y el otro 6,700, con redes de distinto tipo. Le quedan 25 documentos por leer. Hoy elige la cifra del instituto más citado, y nadie más en el equipo se entera de la otra. ¿Cómo debe tratar el conflicto?',
      en: 'Observatorio Marea’s reading subagent finds two reports from respected institutes about plastic in the same bay in 2024: one estimates 4,100 tons and the other 6,700, using different kinds of nets. It still has 25 documents to read. Today it picks the figure from the most cited institute, and nobody else on the team hears about the other one. How should it treat the conflict?',
    },
    options: [
      {
        id: 'both-annotated',
        correct: true,
        text: {
          es: 'Seguir leyendo y entregar las dos cifras, con su fuente y su método, marcadas como conflicto',
          en: 'Keep reading and deliver both figures, with their source and method, marked as a conflict',
        },
        why: {
          es: 'La decisión queda en manos del coordinador, que ve los hallazgos de todo el equipo. La guía del examen pide terminar el análisis con los dos valores incluidos y anotados, y que el coordinador decida cómo conciliarlos antes de la síntesis.[^ccar-f-guide] El tipo de red viaja con cada cifra, y puede explicar la diferencia.',
          en: 'The decision stays with the coordinator, which sees the whole team’s findings. The exam guide asks for the analysis to be completed with both values included and annotated, and for the coordinator to decide how to reconcile them before the synthesis.[^ccar-f-guide] The kind of net travels with each figure, and may explain the difference.',
        },
      },
      {
        id: 'stop-and-ask',
        correct: false,
        text: {
          es: 'Detener la lectura y preguntar al coordinador cuál de las dos cifras debe usar en sus hallazgos',
          en: 'Stop reading and ask the coordinator which of the two figures it should use in its findings',
        },
        why: {
          es: 'Deja esperando 25 documentos que no dependen de la respuesta, y alguno podría ayudar a explicar la diferencia. El coordinador decide mejor con el análisis completo, y puede recibir el conflicto al final.',
          en: 'It leaves 25 documents waiting that don’t depend on the answer, and one of them might help explain the difference. The coordinator decides better with the full analysis, and can receive the conflict at the end.',
        },
      },
      {
        id: 'average',
        correct: false,
        text: {
          es: 'Seguir leyendo y entregar el promedio de las dos cifras, con una nota que explique el cálculo',
          en: 'Keep reading and deliver the average of the two figures, with a note that explains the math',
        },
        why: {
          es: 'El promedio, 5,400 toneladas, es una cifra que ningún instituto midió y que no tiene fuente. También borra la pista más útil: cada tipo de red puede recoger cosas distintas.',
          en: 'The average, 5,400 tons, is a figure that neither institute measured and that has no source. It also erases the most useful clue: each kind of net may pick up different things.',
        },
      },
      {
        id: 'best-method',
        correct: false,
        text: {
          es: 'Seguir leyendo y entregar la cifra del método que le parezca mejor, con la razón de su elección',
          en: 'Keep reading and deliver the figure from the method it finds better, with the reason for its choice',
        },
        why: {
          es: 'La razón quedaría escrita, y la otra cifra se perdería igual que hoy. El subagente ve una parte de la investigación, y elegir entre dos fuentes serias le quita esa decisión a quien tiene el resto.',
          en: 'The reason would be on record, and the other figure would be lost just as it is today. The subagent sees one part of the research, and choosing between two credible sources takes that decision away from whoever has the rest.',
        },
      },
    ],
  },
]
