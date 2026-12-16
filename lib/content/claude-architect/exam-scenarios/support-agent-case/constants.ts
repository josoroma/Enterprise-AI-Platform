import type { Lesson } from '@/lib/content/schema'

export const SUPPORT_AGENT_CASE: Lesson = {
  id: 'support-agent-case',
  title: {
    es: 'Un agente de soporte, del primer mensaje al traspaso',
    en: 'A support agent, from the first message to the handoff',
  },
  summary: {
    es: 'Acompañe a Aurora mientras repara el asistente de su vivero. Al terminar sabrá encontrar en una traza el paso que falló y decidir qué elige Claude, qué asegura el código y cuándo toma el caso una persona.',
    en: 'Follow Aurora as she repairs the assistant at her plant nursery. By the end you’ll be able to find the step that failed in a trace, and decide what Claude chooses, what the code enforces and when a person takes over.',
  },
  minutes: 34,
  reviewed: '2026-12-16',
  objectives: [
    {
      id: 'find-the-broken-step',
      text: {
        es: 'Encontrar en una traza el primer paso que falló y elegir la reparación que le corresponde.',
        en: 'Find the first step that failed in a trace and choose the repair that fits it.',
      },
      tasks: ['1.1', '2.1', '2.2', '5.2'],
      sections: ['where-it-broke', 'hand-it-over'],
    },
    {
      id: 'loop-and-tools',
      text: {
        es: 'Decidir qué pasos elige Claude, cuándo termina el bucle y qué dice la descripción de una herramienta.',
        en: 'Decide which steps Claude chooses, when the loop ends and what a tool’s description says.',
      },
      tasks: ['1.1', '2.1'],
      sections: ['claude-chooses'],
    },
    {
      id: 'rules-in-code',
      text: {
        es: 'Asegurar con código el orden y los límites que no pueden fallar, y normalizar los resultados.',
        en: 'Enforce in code the order and the limits that can’t fail, and normalize the results.',
      },
      tasks: ['1.4', '1.5'],
      sections: ['money-needs-code'],
    },
    {
      id: 'results-and-context',
      text: {
        es: 'Distinguir una falla de un resultado vacío y conservar los datos exactos de un chat largo.',
        en: 'Tell a failure from an empty result, and keep the exact facts of a long chat.',
      },
      tasks: ['1.4', '2.2', '5.1'],
      sections: ['clean-results'],
    },
    {
      id: 'hand-it-over',
      text: {
        es: 'Reconocer cuándo un caso pasa a una persona y escribirle un resumen que le baste.',
        en: 'Recognize when a case goes to a person, and write a summary that is enough for them.',
      },
      tasks: ['1.4', '5.2'],
      sections: ['hand-it-over'],
    },
  ],
  sections: [
    {
      id: 'where-it-broke',
      title: {
        es: 'Cinco chats fallaron por cinco causas distintas',
        en: 'Five chats failed for five different reasons',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Aurora vende plantas por internet. El asistente de su vivero, Hoja Nueva, contesta sobre pedidos, entregas y cuidados, y puede devolver dinero. De cada 1,000 chats, 400 los tiene que terminar una persona. Aurora le preguntó a su equipo qué cambiar. Alguien propuso un modelo más grande, y otro, escribir las instrucciones con más firmeza.',
            en: 'Aurora sells plants online. The assistant at her nursery, Hoja Nueva, answers about orders, deliveries and plant care, and can give refunds. Out of every 1,000 chats, a person has to finish 400. Aurora asked her team what to change. Somebody suggested a bigger model, and somebody else, firmer instructions.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El asistente es un agente (agent): Claude con [[tool|herramientas]] (tools) que pide cuando las necesita. `find_buyer` busca la cuenta de quien escribe, `read_order` consulta un pedido y `read_care_sheet`, los cuidados de una planta. `send_refund` devuelve dinero y `hand_to_team` pasa el caso a una persona. Las instrucciones que Claude recibe en cada chat son su prompt del sistema (system prompt).',
            en: 'The assistant is an agent (agente): Claude with [[tool|tools]] (herramientas) that it asks for when it needs them. `find_buyer` looks up the account of whoever is writing, `read_order` checks an order, and `read_care_sheet`, how to care for a plant. `send_refund` gives money back and `hand_to_team` passes the case to a person. The instructions Claude gets in every chat are its system prompt (prompt del sistema).',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Antes de decidir, Aurora abrió las [[trace|trazas]] (traces), el registro de cada paso de un chat. En el laboratorio hay seis, y cada una vale por muchas parecidas. Lea los pasos en orden, marque el primero que salió mal y elija qué reparar. Fíjese en cuántos chats terminan después de cada reparación, y en si alguna pide otro modelo.',
            en: 'Before deciding, Aurora opened the [[trace|traces]] (trazas), the record of every step in a chat. The lab has six, and each one stands for many like it. Read the steps in order, mark the first one that went wrong and choose what to repair. Watch how many chats finish after each repair, and whether any of them needs another model.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'trace-inspector',
            parts: [
              {
                id: 'facts',
                label: {
                  es: 'Los datos del caso',
                  en: 'The case facts',
                },
                repair: {
                  es: 'Guardar montos, fechas y estados en un bloque aparte, que va en cada solicitud.',
                  en: 'Keep amounts, dates and statuses in a separate block that goes in every request.',
                },
              },
              {
                id: 'loop',
                label: {
                  es: 'El bucle del programa',
                  en: 'The program’s loop',
                },
                repair: {
                  es: 'Seguir mientras stop_reason sea tool_use y terminar con end_turn.',
                  en: 'Keep going while stop_reason is tool_use, and finish on end_turn.',
                },
              },
              {
                id: 'gate',
                label: {
                  es: 'El control del reembolso',
                  en: 'The refund check',
                },
                repair: {
                  es: 'Revisar en código la cuenta y el monto, antes de que la herramienta pague.',
                  en: 'Check the account and the amount in code, before the tool pays.',
                },
              },
              {
                id: 'descriptions',
                label: {
                  es: 'Descripción de herramientas',
                  en: 'The tool descriptions',
                },
                repair: {
                  es: 'Decir para qué sirve cada herramienta y cuándo conviene usar la otra.',
                  en: 'Say what each tool is for and when to use the other one.',
                },
              },
              {
                id: 'errors',
                label: {
                  es: 'Los errores de herramientas',
                  en: 'The tool errors',
                },
                repair: {
                  es: 'Marcar la falla con isError y decir si admite reintento.',
                  en: 'Mark the failure with isError and say whether it can be retried.',
                },
              },
            ],
            conversations: [
              {
                id: 'jasmine',
                request: {
                  es: '¿Cuándo llega mi jazmín? Es el pedido HN-5182',
                  en: 'When does my jasmine arrive? It’s order HN-5182',
                },
                count: 600,
                steps: [
                  {
                    name: {
                      es: 'Pregunta',
                      en: 'Question',
                    },
                    shows: {
                      es: 'Pregunta por una entrega y da el número del pedido.',
                      en: 'Asks about a delivery and gives the order number.',
                    },
                  },
                  {
                    name: {
                      es: 'Herramienta',
                      en: 'Tool',
                    },
                    shows: {
                      es: 'Claude llama a read_order con ese número.',
                      en: 'Claude calls read_order with that number.',
                    },
                  },
                  {
                    name: {
                      es: 'Resultado',
                      en: 'Result',
                    },
                    shows: {
                      es: 'Va en camino y llega el viernes.',
                      en: 'It’s on the way and arrives on Friday.',
                    },
                  },
                  {
                    name: {
                      es: 'Respuesta',
                      en: 'Answer',
                    },
                    shows: {
                      es: '«Su jazmín llega el viernes».',
                      en: '“Your jasmine arrives on Friday.”',
                    },
                  },
                ],
                why: {
                  es: 'Cada paso usó bien lo que recibió, y el programa siguió hasta que Claude terminó.',
                  en: 'Each step made good use of what it got, and the program kept going until Claude finished.',
                },
              },
              {
                id: 'fern',
                request: {
                  es: 'Mi helecho llegó seco. ¿Qué hacen en ese caso?',
                  en: 'My fern arrived dried out. What do you do about that?',
                },
                count: 90,
                steps: [
                  {
                    name: {
                      es: 'Claude',
                      en: 'Claude',
                    },
                    shows: {
                      es: 'Escribe «Déjeme ver su pedido» y llama a read_order en la misma respuesta.',
                      en: 'Writes “Let me look at your order” and calls read_order in the same response.',
                    },
                  },
                  {
                    name: {
                      es: 'Programa',
                      en: 'Program',
                    },
                    shows: {
                      es: 'Encuentra un texto, lo muestra y cierra el chat.',
                      en: 'Finds some text, shows it and closes the chat.',
                    },
                  },
                  {
                    name: {
                      es: 'Clienta',
                      en: 'Customer',
                    },
                    shows: {
                      es: 'Lee «Déjeme ver su pedido» y no recibe nada más.',
                      en: 'Reads “Let me look at your order” and gets nothing else.',
                    },
                  },
                ],
                broken: {
                  step: 1,
                  part: 'loop',
                },
                why: {
                  es: 'Junto con el texto venía una llamada, y stop_reason decía tool_use. El programa tomó el texto por el final y nunca ejecutó la herramienta.',
                  en: 'A call came along with the text, and stop_reason said tool_use. The program took the text for the end and never ran the tool.',
                },
              },
              {
                id: 'succulent',
                request: {
                  es: '¿Cada cuánto riego la suculenta que les compré?',
                  en: 'How often do I water the succulent I bought from you?',
                },
                count: 110,
                steps: [
                  {
                    name: {
                      es: 'Pregunta',
                      en: 'Question',
                    },
                    shows: {
                      es: 'Quiere saber cómo regar una planta que ya tiene en casa.',
                      en: 'Wants to know how to water a plant she already has at home.',
                    },
                  },
                  {
                    name: {
                      es: 'Herramienta',
                      en: 'Tool',
                    },
                    shows: {
                      es: 'Claude llama a read_order, que «da información de una planta comprada».',
                      en: 'Claude calls read_order, which “gives information about a plant bought here”.',
                    },
                  },
                  {
                    name: {
                      es: 'Resultado',
                      en: 'Result',
                    },
                    shows: {
                      es: 'El precio, la caja y la fecha de entrega.',
                      en: 'The price, the box and the delivery date.',
                    },
                  },
                  {
                    name: {
                      es: 'Respuesta',
                      en: 'Answer',
                    },
                    shows: {
                      es: '«No tengo información sobre el riego».',
                      en: '“I have no information about watering.”',
                    },
                  },
                ],
                broken: {
                  step: 1,
                  part: 'descriptions',
                },
                why: {
                  es: 'La ficha de riego existía en read_care_sheet, que «da información de una planta». Con dos frases casi iguales, Claude eligió la otra.',
                  en: 'The watering sheet was there in read_care_sheet, which “gives information about a plant”. With two nearly equal phrases, Claude picked the other one.',
                },
              },
              {
                id: 'missing',
                request: {
                  es: 'No recibí nada. ¿Dónde está el pedido HN-6027?',
                  en: 'I got nothing. Where is order HN-6027?',
                },
                count: 80,
                steps: [
                  {
                    name: {
                      es: 'Claude',
                      en: 'Claude',
                    },
                    shows: {
                      es: 'Llama a read_order con el número correcto.',
                      en: 'Calls read_order with the right number.',
                    },
                  },
                  {
                    name: {
                      es: 'Herramienta',
                      en: 'Tool',
                    },
                    shows: {
                      es: 'El sistema de pedidos no respondió a tiempo. La herramienta devuelve una lista vacía.',
                      en: 'The order system didn’t answer in time. The tool returns an empty list.',
                    },
                  },
                  {
                    name: {
                      es: 'Respuesta',
                      en: 'Answer',
                    },
                    shows: {
                      es: '«No existe ningún pedido con ese número».',
                      en: '“There is no order with that number.”',
                    },
                  },
                ],
                broken: {
                  step: 1,
                  part: 'errors',
                },
                why: {
                  es: 'La búsqueda nunca se hizo. Una lista vacía dice otra cosa: que se buscó y no había nada. Claude contestó con eso.',
                  en: 'The search never happened. An empty list says something else: that there was a search and it found nothing. Claude answered from that.',
                },
              },
              {
                id: 'roses',
                request: {
                  es: 'Llegaron secos los rosales. Quiero mis 260 dólares',
                  en: 'The rose bushes arrived dried out. I want my $260 back',
                },
                count: 40,
                steps: [
                  {
                    name: {
                      es: 'Pedido',
                      en: 'Order',
                    },
                    shows: {
                      es: 'read_order muestra doce rosales por 260 dólares.',
                      en: 'read_order shows twelve rose bushes for $260.',
                    },
                  },
                  {
                    name: {
                      es: 'Reembolso',
                      en: 'Refund',
                    },
                    shows: {
                      es: 'El prompt exige que una persona apruebe más de 200 dólares. send_refund paga 260 sin esa aprobación.',
                      en: 'The prompt says a person approves anything over $200. send_refund pays 260 with nobody’s approval.',
                    },
                  },
                  {
                    name: {
                      es: 'Resultado',
                      en: 'Result',
                    },
                    shows: {
                      es: 'En la foto había un solo rosal seco, y el dinero ya salió.',
                      en: 'The photo showed a single dry bush, and the money is already gone.',
                    },
                  },
                ],
                broken: {
                  step: 1,
                  part: 'gate',
                },
                why: {
                  es: 'La regla estaba en el prompt, y Claude la cumplía casi siempre. Esta vez no la cumplió, y nada detuvo la llamada.',
                  en: 'The rule was in the prompt, and Claude nearly always followed it. This time it didn’t, and nothing stopped the call.',
                },
              },
              {
                id: 'promise',
                request: {
                  es: '¿Cuánto me devuelven, al final?',
                  en: 'So how much am I getting back?',
                },
                count: 80,
                steps: [
                  {
                    name: {
                      es: 'Lunes',
                      en: 'Monday',
                    },
                    shows: {
                      es: 'Claude confirma un reembolso de 64.90 dólares para el viernes 18.',
                      en: 'Claude confirms a refund of $64.90 for Friday the 18th.',
                    },
                  },
                  {
                    name: {
                      es: 'Resumen',
                      en: 'Summary',
                    },
                    shows: {
                      es: 'El programa acorta el chat: «Se habló de un reembolso».',
                      en: 'The program shortens the chat: “A refund was discussed.”',
                    },
                  },
                  {
                    name: {
                      es: 'Miércoles',
                      en: 'Wednesday',
                    },
                    shows: {
                      es: '«Recibirá una parte del dinero en los próximos días».',
                      en: '“You’ll get part of the money in the next few days.”',
                    },
                  },
                ],
                broken: {
                  step: 1,
                  part: 'facts',
                },
                why: {
                  es: 'El resumen conservó el tema y perdió la cifra y la fecha. Claude contestó con lo único que le llegó.',
                  en: 'The summary kept the topic and lost the amount and the date. Claude answered with the only thing it got.',
                },
              },
            ],
            personCost: 3,
            finding: {
              es: 'Ninguna de las cinco reparaciones cambia el modelo. Están en el programa, en las herramientas y en lo que Claude alcanza a leer.',
              en: 'None of the five repairs changes the model. They are in the program, in the tools and in what Claude gets to read.',
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Las cantidades son inventadas. Con las descripciones y el bucle reparados, 800 de cada 1,000 chats terminan sin pasar a una persona. Eso es un 80% de [[first-contact-resolution|resolución en el primer contacto]] (first-contact resolution), la meta mínima que la guía pone en esta situación.[^ccar-f-guide]',
            en: 'The numbers are invented. With the descriptions and the loop repaired, 800 of every 1,000 chats finish without going to a person. That is 80% [[first-contact-resolution|first-contact resolution]] (resolución en el primer contacto), the minimum target the guide sets in this situation.[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Aurora empezó por otra reparación, la de los reembolsos. Son 40 chats, los menos, pero en cada uno salió dinero que nadie había aprobado. La cantidad de chats dice cuánto trabajo ahorra una reparación. El costo de cada falla hay que mirarlo aparte.',
            en: 'Aurora started with a different repair, the one for refunds. Those are 40 chats, the fewest, but in each of them money went out that nobody had approved. The number of chats says how much work a repair saves. What each failure costs has to be looked at separately.',
          },
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'Las preguntas de esta situación mezclan áreas',
            en: 'Questions about this situation mix areas',
          },
          body: {
            es: 'La guía describe un agente de soporte con cuatro herramientas: `get_customer`, `lookup_order`, `process_refund` y `escalate_to_human`. Sus preguntas pueden tratar del bucle, de las herramientas o del contexto.[^ccar-f-guide] Ubique primero qué paso falló. Una opción puede ser una buena práctica y reparar otro paso.',
            en: 'The guide describes a support agent with four tools: `get_customer`, `lookup_order`, `process_refund` and `escalate_to_human`. Its questions can be about the loop, the tools or the context.[^ccar-f-guide] First work out which step failed. An option can be good practice and still repair a different step.',
          },
        },
      ],
    },
    {
      id: 'claude-chooses',
      title: {
        es: 'Claude elige los pasos y el programa sabe cuándo parar',
        en: 'Claude chooses the steps, and the program knows when to stop',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'El lunes escribe una clienta, Nélida: «Me cobraron dos veces una maceta de 45 dólares. El olivo de 380 llegó con el tronco roto. Y el jazmín, ¿cuándo llega?». El resto de la lección sigue ese chat, con las decisiones que Aurora tomó para cada paso.',
            en: 'On Monday a customer, Nélida, writes: “You charged me twice for a $45 pot. The $380 olive tree arrived with a broken trunk. And when does the jasmine get here?” The rest of the lesson follows that chat, with the decisions Aurora made for each step.',
          },
        },
        {
          kind: 'text',
          body: {
            es: '**Quién elige los pasos.** Un compañero quería una secuencia fija: buscar la cuenta, leer el pedido, devolver el dinero. A Nélida no le sirve, porque trae tres asuntos y cada uno se resuelve de otra manera. Cuando el camino depende de lo que se va encontrando, conviene que lo elija Claude. Los pasos que no pueden faltar se aseguran aparte, en código.',
            en: '**Who chooses the steps.** A colleague wanted a fixed sequence: find the account, read the order, send the money back. That doesn’t work for Nélida, who brings three matters, each with a different solution. When the path depends on what turns up along the way, it’s better for Claude to choose it. The steps that can’t be skipped are enforced separately, in code.',
          },
        },
        {
          kind: 'text',
          body: {
            es: '**Cuándo termina el bucle.** En el [[agentic-loop|bucle del agente]] (agentic loop), el programa ejecuta las herramientas que Claude pide, agrega los resultados a la conversación y la envía otra vez. Sigue mientras `stop_reason` sea `tool_use` y termina con `end_turn`.[^ccar-f-guide] Un texto como «Déjeme ver su pedido» no significa que Claude terminó, y una llamada a cierta herramienta tampoco. Un límite de vueltas sirve solo de protección.',
            en: '**When the loop ends.** In the [[agentic-loop|agentic loop]] (bucle del agente), the program runs the tools Claude asks for, adds the results to the conversation and sends it again. It keeps going while `stop_reason` is `tool_use` and finishes on `end_turn`.[^ccar-f-guide] Text such as “Let me look at your order” doesn’t mean Claude has finished, and neither does a call to one particular tool. A cap on the number of rounds is only a safety net.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Aurora corrigió esa condición en su programa. Después lo pasó al Agent SDK, la biblioteca de Anthropic para crear agentes, que ya trae el bucle hecho y se detiene cuando una respuesta no pide más herramientas.[^sdk-agent-loop]',
            en: 'Aurora fixed that condition in her program. Later she moved it to the Agent SDK, Anthropic’s library for building agents, which comes with the loop already written and stops when a response asks for no more tools.[^sdk-agent-loop]',
          },
        },
        {
          kind: 'text',
          body: {
            es: '**Qué lee Claude para elegir.** `read_order` y `read_care_sheet` decían las dos que daban «información de una planta», y las preguntas sobre riego terminaban en un pedido. En la descripción nueva, mire las líneas marcadas: qué devuelve, el formato del dato, una pregunta de ejemplo, la frontera con la otra herramienta y qué pasa si no hay nada.',
            en: '**What Claude reads to choose.** `read_order` and `read_care_sheet` both said they gave “information about a plant”, and questions about watering ended up in an order. In the new description, look at the highlighted lines: what it returns, the format of the input, an example question, the boundary with the other tool, and what happens when there is nothing.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'La herramienta de pedidos, escrita con el Agent SDK de Python',
            en: 'The order tool, written with the Python Agent SDK',
          },
          code: {
            es: `@tool(
    "read_order",
    "Da el estado, las plantas, el monto y la entrega de un pedido. "
    "Pide el número, con la forma HN-5182. "
    "Ejemplo: «¿dónde está mi jazmín?». "
    "Para riego, luz o plagas, use read_care_sheet. "
    "Si el número no existe, devuelve una lista vacía.",
    {"order_id": str},
)
async def read_order(args):
    ...`,
            en: `@tool(
    "read_order",
    "Gets the status, plants, amount and delivery of one order. "
    "Takes the number, in the form HN-5182. "
    "Example: 'Where is my jasmine?' "
    "For watering, light or pests, use read_care_sheet. "
    "If the number doesn't exist, it returns an empty list.",
    {"order_id": str},
)
async def read_order(args):
    ...`,
          },
          highlight: [3, 4, 5, 6, 7],
        },
        {
          kind: 'text',
          body: {
            es: 'Si las descripciones son mínimas, ampliarlas va primero. Agregar ejemplos al prompt o poner un clasificador delante viene después, si todavía hace falta. Revise también el prompt del sistema: una regla como «si mencionan una planta, lea el pedido» puede desviar a Claude aunque las descripciones estén bien.[^ccar-f-guide]',
            en: 'If the descriptions are minimal, expanding them comes first. Adding examples to the prompt or putting a classifier in front comes later, if it’s still needed. Check the system prompt too: a rule like “if they mention a plant, read the order” can send Claude the wrong way even when the descriptions are good.[^ccar-f-guide]',
          },
        },
      ],
    },
    {
      id: 'money-needs-code',
      title: {
        es: 'El dinero sale cuando el código lo permite',
        en: 'Money goes out when the code allows it',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Nélida pide dinero por dos cosas. Aurora tiene dos reglas: verificar la cuenta antes de devolver, que es un requisito previo (prerequisite), y que una persona apruebe todo reembolso de más de 200 dólares. Las dos estaban en el prompt, en mayúsculas, y Claude las cumplía casi siempre. Una instrucción no da garantía, por firme que sea. Cuando una regla no puede fallar, la guía pide asegurarla con código.[^ccar-f-guide]',
            en: 'Nélida is asking for money for two things. Aurora has two rules: verify the account before refunding, which is a prerequisite (requisito previo), and have a person approve any refund over $200. Both were in the prompt, in capitals, and Claude nearly always followed them. An instruction is no guarantee, however firm it is. When a rule can’t fail, the guide asks you to enforce it in code.[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Aurora escribió un [[gate|control previo]] (gate), código que revisa la llamada antes de que la herramienta se ejecute. Lo hizo con un [[hook|hook]] del Agent SDK, una función que se ejecuta sola en un momento fijo. Este es de tipo `PreToolUse`, así que corre antes de `send_refund`.[^sdk-hooks] Mire las dos condiciones, en ese orden, y el texto que sale con cada rechazo.',
            en: 'Aurora wrote a [[gate|gate]] (control previo), code that checks the call before the tool runs. She built it with a [[hook|hook]] from the Agent SDK, a function that runs by itself at a fixed moment. This one is a `PreToolUse` hook, so it runs before `send_refund`.[^sdk-hooks] Look at the two conditions, in that order, and at the text that goes with each denial.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'El control que corre antes de cada reembolso',
            en: 'The check that runs before every refund',
          },
          code: {
            es: `async def guard_refund(input_data, tool_use_id, context):
    refund = input_data["tool_input"]
    if refund["customer_id"] not in verified:
        return deny("Falta verificar la cuenta. "
                    "Llame a find_buyer y repita el reembolso.")
    if refund["amount"] > 200:
        return deny("Más de 200 dólares los aprueba una persona. "
                    "Llame a hand_to_team con el resumen.")
    return {}  # sin objeción: la llamada sigue su curso

def deny(reason):
    return {
        "hookSpecificOutput": {
            "hookEventName": "PreToolUse",
            "permissionDecision": "deny",
            "permissionDecisionReason": reason,
        }
    }`,
            en: `async def guard_refund(input_data, tool_use_id, context):
    refund = input_data["tool_input"]
    if refund["customer_id"] not in verified:
        return deny("The account isn't verified yet. "
                    "Call find_buyer and repeat the refund.")
    if refund["amount"] > 200:
        return deny("A person approves anything over $200. "
                    "Call hand_to_team with the summary.")
    return {}  # no objection: the call goes on

def deny(reason):
    return {
        "hookSpecificOutput": {
            "hookEventName": "PreToolUse",
            "permissionDecision": "deny",
            "permissionDecisionReason": reason,
        }
    }`,
          },
          highlight: [3, 6, 16],
        },
        {
          kind: 'text',
          body: {
            es: '`verified` lo llena el código de `find_buyer` cuando el correo y el número de pedido coinciden. Que Claude diga que ya verificó no cuenta. Claude lee el motivo del rechazo como resultado de su llamada, y por eso el texto dice qué hacer ahora.[^sdk-claude-code-features] En el chat de Nélida, el hook dejó pasar los 45 dólares de la maceta. Detuvo los 380 del olivo, y Claude llamó a `hand_to_team`.',
            en: '`verified` is filled in by the code of `find_buyer` when the email and the order number match. Claude saying that it has already checked doesn’t count. Claude reads the reason for the denial as the result of its call, which is why the text says what to do now.[^sdk-claude-code-features] In Nélida’s chat, the hook let the $45 for the pot through. It stopped the $380 for the olive tree, and Claude called `hand_to_team`.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El jazmín tenía otro problema. Dos empresas de envíos dan la fecha de entrega, cada una a su manera: `1797595200`, los segundos contados desde 1970 (Unix timestamp), y `2026-12-18` (ISO 8601). Es el mismo viernes. Un hook `PostToolUse` corre después de la herramienta y normaliza el resultado (data normalization): pasa las fechas, y también los códigos de estado, a un solo formato antes de que Claude los lea.[^sdk-hooks][^ccar-f-guide]',
            en: 'The jasmine had a different problem. Two delivery companies give the delivery date, each in its own way: `1797595200`, the seconds counted from 1970 (Unix timestamp), and `2026-12-18` (ISO 8601). It’s the same Friday. A `PostToolUse` hook runs after the tool and normalizes the result (normalización de datos): it turns the dates, and status codes too, into a single format before Claude reads them.[^sdk-hooks][^ccar-f-guide]',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Dónde quedó cada regla de Hoja Nueva',
            en: 'Where each of Hoja Nueva’s rules ended up',
          },
          columns: [
            {
              es: 'La regla',
              en: 'The rule',
            },
            {
              es: 'Dónde va',
              en: 'Where it goes',
            },
            {
              es: 'Por qué',
              en: 'Why',
            },
          ],
          rows: [
            [
              {
                es: 'Verificar la cuenta antes de devolver dinero',
                en: 'Verify the account before refunding',
              },
              {
                es: 'Hook `PreToolUse`',
                en: '`PreToolUse` hook',
              },
              {
                es: 'Con una sola falla, el dinero le llega a otra persona.',
                en: 'A single failure sends the money to somebody else.',
              },
            ],
            [
              {
                es: 'Más de 200 dólares los aprueba una persona',
                en: 'A person approves anything over $200',
              },
              {
                es: 'Hook `PreToolUse`',
                en: '`PreToolUse` hook',
              },
              {
                es: 'El código puede comparar el monto antes de pagar.',
                en: 'The code can compare the amount before paying.',
              },
            ],
            [
              {
                es: 'Las fechas de entrega tienen un solo formato',
                en: 'Delivery dates have a single format',
              },
              {
                es: 'Hook `PostToolUse`',
                en: '`PostToolUse` hook',
              },
              {
                es: 'El dato cambia de formato antes de que Claude lo lea.',
                en: 'The value changes format before Claude reads it.',
              },
            ],
            [
              {
                es: 'Sugerir una planta que pida poca agua a quien viaja mucho',
                en: 'Suggest a plant that needs little water to someone who travels a lot',
              },
              {
                es: 'Prompt del sistema',
                en: 'System prompt',
              },
              {
                es: 'Hay que entender el chat, y un olvido no hace daño.',
                en: 'It takes understanding the chat, and forgetting does no harm.',
              },
            ],
          ],
        },
        {
          kind: 'check',
          question: {
            id: 'check-storage-rooms',
            type: 'single',
            objective: 'rules-in-code',
            prompt: {
              es: 'Baúl Norte alquila cuartos para guardar muebles. Una vez, su agente abrió un cuarto con `open_unit` sin verificar quién lo pedía. El equipo propone dejar fijas en el código las mismas seis llamadas para todos los chats. Muchos clientes solo preguntan por un precio o una factura. ¿Qué diseño conviene?',
              en: 'Baúl Norte rents rooms for storing furniture. Once, its agent opened a room with `open_unit` without verifying who was asking. The team proposes fixing the same six calls in code for every chat. Many customers only ask about a price or an invoice. Which design fits best?',
            },
            options: [
              {
                id: 'gate-one-step',
                text: {
                  es: 'Que Claude elija los pasos y el código exija la verificación antes de `open_unit`.',
                  en: 'Let Claude choose the steps, and have the code require verification before `open_unit`.',
                },
                correct: true,
                why: {
                  es: 'Lo único que no puede fallar es verificar antes de abrir, y eso lo asegura el código. Los demás pasos cambian en cada chat, así que los elige Claude.',
                  en: 'The only thing that can’t fail is verifying before opening, and the code enforces that. The other steps change from chat to chat, so Claude chooses them.',
                },
              },
              {
                id: 'six-fixed-calls',
                text: {
                  es: 'Que las seis llamadas sean fijas y Claude redacte la respuesta con lo que devuelvan.',
                  en: 'Keep the six calls fixed, and have Claude write the answer from whatever they return.',
                },
                correct: false,
                why: {
                  es: 'Quien pregunta un precio pasaría por una verificación y una apertura que no pidió. Una secuencia fija sirve cuando el camino es siempre el mismo.',
                  en: 'Someone asking about a price would go through a verification and an opening they never asked for. A fixed sequence works when the path is always the same.',
                },
              },
              {
                id: 'capital-letters',
                text: {
                  es: 'Que Claude elija los pasos y el prompt diga en mayúsculas que verifique antes de `open_unit`.',
                  en: 'Let Claude choose the steps, and have the prompt say in capitals to verify before `open_unit`.',
                },
                correct: false,
                why: {
                  es: 'Claude verificaría casi siempre, y eso no alcanza para abrir un cuarto ajeno. Una instrucción no da garantía, por firme que sea.',
                  en: 'Claude would verify nearly always, and that isn’t enough when the room belongs to somebody else. An instruction is no guarantee, however firm it is.',
                },
              },
              {
                id: 'three-sequences',
                text: {
                  es: 'Que un clasificador reparta los chats entre tres secuencias fijas, cada una con sus llamadas.',
                  en: 'Have a classifier share the chats among three fixed sequences, each with its own calls.',
                },
                correct: false,
                why: {
                  es: 'Un chat que mezcle una factura y una apertura no cabe en ninguna de las tres. El equipo mantendría un clasificador y tres secuencias para cumplir una sola regla.',
                  en: 'A chat that mixes an invoice and an opening fits none of the three. The team would maintain a classifier and three sequences to enforce a single rule.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'clean-results',
      title: {
        es: 'Cada resultado dice qué pasó y trae lo necesario',
        en: 'Each result says what happened and brings what is needed',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Los tres asuntos de Nélida no dependen uno del otro. La guía pide separarlos, investigarlos en paralelo con los mismos datos y juntar todo en una respuesta.[^ccar-f-guide] Claude hizo tres consultas a la vez: los cobros, el pedido del olivo y el envío del jazmín. Dos contestaron. La de los cobros falló, porque el sistema de pagos no respondió a tiempo.',
            en: 'Nélida’s three matters don’t depend on each other. The guide asks you to separate them, investigate them in parallel with the same shared facts and bring everything together in one answer.[^ccar-f-guide] Claude made three lookups at once: the charges, the order with the olive tree and the jasmine’s delivery. Two answered. The one for the charges failed, because the payment system didn’t respond in time.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Antes, esa herramienta habría devuelto una lista vacía, y Nélida habría leído que no había ningún cobro doble. Ahora el resultado lleva `isError: true` y, en su texto, la clase de error (`errorCategory`), si admite reintento (`isRetryable`) y qué hacer después.[^ccar-f-guide] De esos nombres, MCP, el protocolo que conecta las herramientas, define solo `isError`.[^mcp-spec-tools]',
            en: 'Before, that tool would have returned an empty list, and Nélida would have read that there was no double charge. Now the result has `isError: true` and, in its text, the kind of error (`errorCategory`), whether it can be retried (`isRetryable`) and what to do next.[^ccar-f-guide] Of those names, MCP, the protocol that connects the tools, defines only `isError`.[^mcp-spec-tools]',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Lo que devuelve una herramienta decide el paso siguiente',
            en: 'What a tool returns decides the next step',
          },
          columns: [
            {
              es: 'Resultado',
              en: 'Result',
            },
            {
              es: 'En el vivero',
              en: 'At the nursery',
            },
            {
              es: 'Qué hace el agente',
              en: 'What the agent does',
            },
          ],
          rows: [
            [
              {
                es: 'Error pasajero (transient)',
                en: 'Transient error (pasajero)',
              },
              {
                es: 'El sistema de pagos no respondió a tiempo.',
                en: 'The payment system didn’t respond in time.',
              },
              {
                es: 'Repite la consulta, con un límite.',
                en: 'Repeats the lookup, up to a limit.',
              },
            ],
            [
              {
                es: 'Error de validación (validation)',
                en: 'Validation error (de validación)',
              },
              {
                es: 'Al número de pedido le faltan las letras `HN`.',
                en: 'The order number is missing the letters `HN`.',
              },
              {
                es: 'Corrige el dato y vuelve a llamar.',
                en: 'Corrects the input and calls again.',
              },
            ],
            [
              {
                es: 'Error de negocio (business)',
                en: 'Business error (de negocio)',
              },
              {
                es: 'Ya venció el plazo para devolver la planta.',
                en: 'The time limit for returning the plant has passed.',
              },
              {
                es: 'No repite. Le explica la regla al cliente.',
                en: 'Doesn’t repeat it. Explains the rule to the customer.',
              },
            ],
            [
              {
                es: 'Error de permiso (permission)',
                en: 'Permission error (de permiso)',
              },
              {
                es: 'El asistente no tiene acceso a ese dato.',
                en: 'The assistant has no access to that record.',
              },
              {
                es: 'Pasa el caso a quien sí lo tiene.',
                en: 'Passes the case to someone who does.',
              },
            ],
            [
              {
                es: 'Resultado vacío, sin error',
                en: 'Empty result, no error',
              },
              {
                es: 'La búsqueda terminó y no hay un segundo cobro.',
                en: 'The search finished and there is no second charge.',
              },
              {
                es: 'Lo toma como respuesta: no hubo cobro doble.',
                en: 'Takes it as the answer: there was no double charge.',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Claude repitió la consulta, y el segundo intento mostró los dos cobros. El pedido del olivo traía otro problema: en el sistema, cada pedido tiene 44 campos, como el pasillo del almacén o el peso de la caja, y una devolución usa cinco. `read_order` entrega solo esos cinco. El recorte va antes de que el resultado entre en la conversación, porque el programa la envía completa cada vez.[^ccar-f-guide]',
            en: 'Claude repeated the lookup, and the second attempt showed both charges. The olive tree’s order brought a different problem: in the system, each order has 44 fields, such as the warehouse aisle or the weight of the box, and a return uses five. `read_order` hands over only those five. The trimming comes before the result enters the conversation, because the program sends all of it every time.[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El miércoles, Nélida volvió al chat: «¿En qué quedó lo mío?». Para entonces el chat era largo, y el programa había resumido los mensajes del lunes. Un resumen puede volver vagas las cifras. Por eso los montos, las fechas, los números de pedido y los estados van en un bloque de [[case-facts|datos del caso]] (case facts), fuera del resumen y en cada solicitud.[^ccar-f-guide]',
            en: 'On Wednesday, Nélida came back to the chat: “Where do things stand?” By then the chat was long, and the program had summarized Monday’s messages. A summary can make figures vague. That’s why amounts, dates, order numbers and statuses go in a block of [[case-facts|case facts]] (datos del caso), outside the summary and in every request.[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El bloque lo escribe el código con lo que devuelven las herramientas, y lo actualiza cuando un estado cambia. El de Nélida tiene tres líneas, una por asunto: maceta, 45 dólares, devueltos el 14 de diciembre; olivo, 380 dólares, en espera de aprobación; jazmín, llega el 18 de diciembre. Con esos datos, Claude le contestó a Nélida que el olivo sigue en manos de una persona, sin prometerle el dinero.',
            en: 'The code writes the block from what the tools return, and updates it when a status changes. Nélida’s has three lines, one for each matter: pot, $45, refunded on December 14; olive tree, $380, waiting for approval; jasmine, arrives on December 18. With those facts, Claude told Nélida that the olive tree is still in a person’s hands, without promising her the money.',
          },
        },
      ],
    },
    {
      id: 'hand-it-over',
      title: {
        es: 'Cuándo pasar el caso a una persona, y con qué resumen',
        en: 'When to pass the case to a person, and with what summary',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'El olivo pasó a una persona (escalate) porque lo exige una regla escrita en código. Otras veces lo decide Claude. Para eso, Aurora puso los criterios en el prompt del sistema, con unos pocos ejemplos (few-shot examples) de cada decisión. Son las tres razones de la guía: el cliente lo pide, la política es ambigua o no dice nada del caso, o ya no hay avance.[^ccar-f-guide]',
            en: 'The olive tree was escalated, or passed to a person (pasar a una persona), because a rule written in code demands it. At other times Claude decides. For those, Aurora put the criteria in the system prompt, with a few examples (unos pocos ejemplos, few-shot) of each decision. They are the guide’s three reasons: the customer asks for it, the policy is ambiguous or says nothing about the case, or there is no more progress.[^ccar-f-guide]',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Cinco momentos de un chat y lo que hace el asistente',
            en: 'Five moments in a chat and what the assistant does',
          },
          columns: [
            {
              es: 'Lo que ocurre',
              en: 'What happens',
            },
            {
              es: 'Lo que hace el asistente',
              en: 'What the assistant does',
            },
          ],
          rows: [
            [
              {
                es: '«Páseme con una persona»',
                en: '“Put me through to a person”',
              },
              {
                es: 'Pasa el caso de inmediato, sin investigar ni ofrecer antes una solución.',
                en: 'Passes the case on at once, with no investigation and no offer of a solution first.',
              },
            ],
            [
              {
                es: '«¡Otra maceta rota! Qué fastidio»',
                en: '“Another broken pot! How annoying”',
              },
              {
                es: 'Reconoce la molestia y ofrece cambiarla. Pasa el caso si el cliente insiste en hablar con una persona.',
                en: 'Acknowledges the annoyance and offers a replacement. Passes the case on if the customer insists on a person.',
              },
            ],
            [
              {
                es: '«¿Me guardan el olivo hasta marzo?», y la política no dice nada',
                en: '“Can you hold the olive tree until March?”, and the policy says nothing',
              },
              {
                es: 'Pasa el caso. Contestar que sí o que no sería inventar una regla.',
                en: 'Passes the case on. Saying yes or no would be making up a rule.',
              },
            ],
            [
              {
                es: 'La búsqueda devuelve dos cuentas con el mismo nombre',
                en: 'The search returns two accounts with the same name',
              },
              {
                es: 'Pide otro dato, como el número de pedido. No elige por una pista (heuristic), como la compra más reciente.',
                en: 'Asks for another detail, such as the order number. Doesn’t choose by a clue (a heuristic), such as the latest purchase.',
              },
            ],
            [
              {
                es: 'Probó dos caminos distintos y no avanza',
                en: 'It has tried two different ways and is getting nowhere',
              },
              {
                es: 'Pasa el caso y cuenta qué probó. El número de intentos lo eligió Aurora.',
                en: 'Passes the case on and says what it tried. The number of attempts was Aurora’s choice.',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'El enojo del cliente (sentiment) no está en la lista, y tampoco una nota de confianza (confidence score) que Claude se ponga a sí mismo. Ninguno de los dos dice si un caso es difícil.[^ccar-f-guide]',
            en: 'The customer’s anger (sentiment) isn’t on the list, and neither is a confidence score that Claude gives itself. Neither of them says whether a case is hard.[^ccar-f-guide]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-two-rules-collide',
            type: 'single',
            objective: 'hand-it-over',
            prompt: {
              es: 'La política de Azulejo Sur acepta cambios por defectos durante 30 días. En otra línea dice que los productos en liquidación no tienen cambio. Una clienta compró azulejos en liquidación hace diez días, y varios llegaron rajados. ¿Qué debe hacer el asistente?',
              en: 'The policy at Azulejo Sur, a tile shop, accepts exchanges for defects for 30 days. Another line says that clearance items can’t be exchanged. A customer bought clearance tiles ten days ago, and several arrived cracked. What should the assistant do?',
            },
            options: [
              {
                id: 'pass-both-rules',
                text: {
                  es: 'Pasar el caso a una persona y señalar las dos reglas que se contradicen.',
                  en: 'Pass the case to a person and point out the two rules that contradict each other.',
                },
                correct: true,
                why: {
                  es: 'La política admite dos lecturas para este caso, y elegir una sería decidir por la empresa. Con las dos reglas a la vista, la persona puede resolverlo pronto.',
                  en: 'The policy allows two readings of this case, and picking one would be deciding for the company. With both rules in view, the person can settle it quickly.',
                },
              },
              {
                id: 'approve-defect',
                text: {
                  es: 'Aprobar el cambio, porque los azulejos llegaron con un defecto y dentro del plazo.',
                  en: 'Approve the exchange, because the tiles arrived with a defect and within the time limit.',
                },
                correct: false,
                why: {
                  es: 'La regla de los defectos lo apoya y la de liquidación lo niega. El asistente estaría prometiendo algo que nadie en la empresa decidió.',
                  en: 'The rule on defects supports it and the one on clearance denies it. The assistant would be promising something nobody at the company decided.',
                },
              },
              {
                id: 'refuse-clearance',
                text: {
                  es: 'Rechazar el cambio, porque la regla de liquidación es más específica que la otra.',
                  en: 'Refuse the exchange, because the clearance rule is more specific than the other one.',
                },
                correct: false,
                why: {
                  es: 'Parece prudente y también es una decisión inventada: la política no dice cuál de las dos reglas pesa más. La clienta podría recibir un no que no corresponde.',
                  en: 'It looks careful, and it’s a made-up decision too: the policy doesn’t say which of the two rules weighs more. The customer could get a no that isn’t right.',
                },
              },
              {
                id: 'score-readings',
                text: {
                  es: 'Calificar su confianza en cada lectura, del 1 al 10, y aplicar la que tenga más puntos.',
                  en: 'Score its confidence in each reading from 1 to 10, and apply the one with more points.',
                },
                correct: false,
                why: {
                  es: 'La nota viene del mismo modelo que tiene la duda. Dice cuál lectura le parece más probable, y no cuál quiso aplicar la empresa.',
                  en: 'The score comes from the same model that has the doubt. It says which reading looks more likely to it, not which one the company meant.',
                },
              },
            ],
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Quien aprueba los reembolsos grandes es Rufino, que no puede abrir el chat. El [[handoff|traspaso]] (handoff) tiene que bastarle. La guía pide cuatro datos: ID del cliente, causa raíz (root cause), monto del reembolso y acción recomendada.[^ccar-f-guide] En la llamada que sigue, compare la causa con lo que escribió Nélida.',
            en: 'Large refunds are approved by Rufino, who can’t open the chat. The [[handoff|handoff]] (traspaso) has to be enough for him. The guide asks for four details: customer ID, root cause (causa raíz), refund amount and recommended action.[^ccar-f-guide] In the call below, compare the cause with what Nélida wrote.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'La llamada con la que Claude pasa el caso del olivo',
            en: 'The call Claude uses to pass on the olive tree case',
          },
          code: {
            es: `{
  "type": "tool_use",
  "id": "toolu_27",
  "name": "hand_to_team",
  "input": {
    "customer_id": "C-2291",
    "root_cause": "El olivo salió del almacén sin soporte",
    "refund_amount": 380,
    "recommended_action": "Aprobar: la foto muestra el daño",
    "already_done": "Maceta: 45 dólares devueltos"
  }
}`,
            en: `{
  "type": "tool_use",
  "id": "toolu_27",
  "name": "hand_to_team",
  "input": {
    "customer_id": "C-2291",
    "root_cause": "The olive tree was shipped with no brace",
    "refund_amount": 380,
    "recommended_action": "Approve: the photo shows the damage",
    "already_done": "Pot: $45 refunded"
  }
}`,
          },
          highlight: [7, 9],
        },
        {
          kind: 'text',
          body: {
            es: 'Nélida habló de un tronco roto. Claude vio la causa en la foto que ella mandó: la caja no traía el soporte que sujeta el árbol. Con ese dato, Rufino sabe que la falla es del vivero y que el almacén tiene algo que corregir. El quinto campo, lo que ya está hecho, lo agregó Aurora para que nadie pague dos veces.',
            en: 'Nélida wrote about a broken trunk. Claude saw the cause in the photo she sent: the box didn’t have the brace that holds the tree. With that, Rufino knows that the nursery is at fault and that the warehouse has something to fix. Aurora added the fifth field, what has already been done, so that nobody pays twice.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El lunes, Nélida recibió una sola respuesta: los 45 dólares devueltos, el jazmín para el viernes y el olivo en manos de una persona. Aurora sigue leyendo trazas cada semana. Incluye algunas de chats que terminaron sin ayuda, porque un reembolso equivocado también puede quedar registrado como un caso resuelto.',
            en: 'On Monday, Nélida got a single answer: the $45 refunded, the jasmine due on Friday and the olive tree in a person’s hands. Aurora still reads traces every week. She includes some from chats that finished without help, because a wrong refund can also go down on record as a resolved case.',
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'En una traza, busque el primer paso que falló. Los que siguen suelen ser consecuencias, y el final del chat no dice qué reparar.',
      en: 'In a trace, look for the first step that failed. The ones after it are usually consequences, and the end of the chat doesn’t say what to repair.',
    },
    {
      es: 'Claude elige los pasos que dependen del chat. El bucle sigue mientras `stop_reason` es `tool_use` y termina con `end_turn`.',
      en: 'Claude chooses the steps that depend on the chat. The loop keeps going while `stop_reason` is `tool_use` and finishes on `end_turn`.',
    },
    {
      es: 'El orden y los límites que no pueden fallar van en un hook `PreToolUse`. Las fechas y los códigos se normalizan en uno `PostToolUse`.',
      en: 'The order and the limits that can’t fail go in a `PreToolUse` hook. Dates and codes are normalized in a `PostToolUse` one.',
    },
    {
      es: 'Una búsqueda que no se pudo hacer es un error, con su clase y si admite reintento. Una que terminó y no encontró nada es un éxito.',
      en: 'A search that couldn’t be done is an error, with its kind and whether it can be retried. One that finished and found nothing is a success.',
    },
    {
      es: 'Recorte cada resultado a los campos que la decisión necesita. Los montos, las fechas y los estados van en los datos del caso, fuera del resumen.',
      en: 'Trim each result to the fields the decision needs. Amounts, dates and statuses go in the case facts, outside the summary.',
    },
    {
      es: 'Un caso pasa a una persona cuando el cliente lo pide, cuando la política es ambigua o no lo cubre, y cuando ya no hay avance. El resumen se entiende sin la conversación.',
      en: 'A case goes to a person when the customer asks, when the policy is ambiguous or doesn’t cover it, and when there is no more progress. The summary can be understood without the conversation.',
    },
  ],
  terms: [
    {
      id: 'tool',
      term: {
        es: 'herramienta',
        en: 'tool',
      },
      definition: {
        es: 'Función con nombre y descripción que Claude puede pedir. La ejecuta el programa, que le devuelve el resultado.',
        en: 'A function with a name and a description that Claude can ask for. The program runs it and gives back the result.',
      },
    },
    {
      id: 'trace',
      term: {
        es: 'traza',
        en: 'trace',
      },
      definition: {
        es: 'Registro de cada paso de un chat: lo que entró, las herramientas que Claude pidió, lo que devolvieron y lo que contestó.',
        en: 'The record of every step in a chat: what came in, the tools Claude asked for, what they returned and what it answered.',
      },
    },
    {
      id: 'first-contact-resolution',
      term: {
        es: 'resolución en el primer contacto',
        en: 'first-contact resolution',
      },
      definition: {
        es: 'Porcentaje de casos que quedan resueltos la primera vez que el cliente escribe, sin pasar a una persona.',
        en: 'The percentage of cases that are resolved the first time the customer writes, without going to a person.',
      },
    },
    {
      id: 'agentic-loop',
      term: {
        es: 'bucle del agente',
        en: 'agentic loop',
      },
      definition: {
        es: 'Ciclo en el que el programa envía la conversación, ejecuta las herramientas que Claude pide y le devuelve los resultados, hasta que Claude termina.',
        en: 'The cycle in which the program sends the conversation, runs the tools Claude asks for and returns the results, until Claude finishes.',
      },
    },
    {
      id: 'gate',
      term: {
        es: 'control previo',
        en: 'gate',
      },
      definition: {
        es: 'Código que revisa una llamada antes de que la herramienta se ejecute y la detiene si falta un requisito.',
        en: 'Code that checks a call before the tool runs and stops it when a requirement is missing.',
      },
    },
    {
      id: 'hook',
      term: {
        es: 'hook',
        en: 'hook',
      },
      definition: {
        es: 'Función que se ejecuta sola en un momento fijo, por ejemplo antes o después de cada llamada a una herramienta.',
        en: 'A function that runs by itself at a fixed moment, for example before or after every call to a tool.',
      },
    },
    {
      id: 'case-facts',
      term: {
        es: 'datos del caso',
        en: 'case facts',
      },
      definition: {
        es: 'Bloque con los montos, las fechas, los números de pedido y los estados de un caso. Va en cada solicitud, fuera del resumen.',
        en: 'A block with the amounts, dates, order numbers and statuses of a case. It goes in every request, outside the summary.',
      },
    },
    {
      id: 'handoff',
      term: {
        es: 'traspaso',
        en: 'handoff',
      },
      definition: {
        es: 'Paso de un caso del agente a una persona, con un resumen que se entiende sin leer la conversación.',
        en: 'Passing a case from the agent to a person, with a summary that can be understood without reading the conversation.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-two-uniform-chats',
      type: 'single',
      objective: 'find-the-broken-step',
      prompt: {
        es: 'En Patio Azul, una tienda de uniformes, dos chats terminaron con «No encuentro su pedido». En la traza del primero, `get_order` devolvió un error pasajero que admite reintento. En la del segundo, la búsqueda terminó bien y devolvió una lista vacía. ¿Qué debió hacer el agente?',
        en: 'At Patio Azul, a uniform shop, two chats ended with “I can’t find your order.” In the first trace, `get_order` returned a transient error that can be retried. In the second, the search finished normally and returned an empty list. What should the agent have done?',
      },
      hint: {
        es: '¿En cuál de los dos chats se llegó a buscar el pedido?',
        en: 'In which of the two chats did the search for the order actually happen?',
      },
      options: [
        {
          id: 'retry-then-ask',
          text: {
            es: 'Repetir la consulta en el primero y pedir que revisen el número en el segundo.',
            en: 'Repeat the lookup in the first, and ask the customer to check the number in the second.',
          },
          correct: true,
          why: {
            es: 'En el primero la búsqueda no se pudo hacer, y otro intento puede funcionar. En el segundo sí se hizo, y la respuesta es que no hay un pedido con ese número.',
            en: 'In the first, the search couldn’t be done, and another attempt may work. In the second it was done, and the answer is that no order has that number.',
          },
        },
        {
          id: 'retry-both',
          text: {
            es: 'Repetir la consulta en los dos hasta que alguna de las dos devuelva el pedido.',
            en: 'Repeat the lookup in both, until one or the other comes back with the order.',
          },
          correct: false,
          why: {
            es: 'El segundo chat ya tiene su respuesta, y la misma búsqueda daría otra lista vacía. El reintento sirve en el primero, y con un límite.',
            en: 'The second chat already has its answer, and the same search would give another empty list. The retry helps in the first, and up to a limit.',
          },
        },
        {
          id: 'check-both',
          text: {
            es: 'Pedir que revisen el número en los dos, porque en ninguno apareció un pedido.',
            en: 'Ask the customer to check the number in both, because neither one found an order.',
          },
          correct: false,
          why: {
            es: 'En el primero, el número puede estar bien. El cliente buscaría un error suyo cuando lo que falló fue el sistema.',
            en: 'In the first, the number may be right. The customer would look for a mistake of their own when it was the system that failed.',
          },
        },
        {
          id: 'pass-both',
          text: {
            es: 'Pasar los dos a una persona, porque el agente se quedó sin una respuesta.',
            en: 'Pass both to a person, because the agent was left without an answer to give.',
          },
          correct: false,
          why: {
            es: 'Todavía hay algo que probar en los dos: un reintento en uno y una pregunta en el otro. El caso pasa a una persona cuando eso tampoco da resultado.',
            en: 'There is still something to try in both: a retry in one and a question in the other. The case goes to a person when that doesn’t work either.',
          },
        },
      ],
    },
    {
      id: 'practice-blank-message',
      type: 'single',
      objective: 'loop-and-tools',
      prompt: {
        es: 'Cosetodo repara máquinas de coser, y su agente usa un bucle propio. Algunos chats se cierran con un mensaje en blanco. En esas trazas, la última respuesta de Claude no trae texto: trae una llamada a `get_repair` y `stop_reason` en `tool_use`. ¿Qué debe hacer el programa con esa respuesta?',
        en: 'Cosetodo repairs sewing machines, and its agent runs on the company’s own loop. Some chats close with a blank message. In those traces, Claude’s last response has no text: it has a call to `get_repair` and `stop_reason` set to `tool_use`. What should the program do with that response?',
      },
      hint: {
        es: '¿Qué está esperando Claude en ese momento?',
        en: 'What is Claude waiting for at that moment?',
      },
      options: [
        {
          id: 'run-and-return',
          text: {
            es: 'Ejecutar la llamada, agregar el resultado a la conversación y enviarla otra vez.',
            en: 'Run the call, add the result to the conversation and send it all again.',
          },
          correct: true,
          why: {
            es: '`tool_use` significa que Claude pidió una herramienta y espera su resultado. A mitad del trabajo es normal que una respuesta no traiga texto, y el bucle termina con `end_turn`.',
            en: '`tool_use` means that Claude asked for a tool and is waiting for its result. Halfway through the work it’s normal for a response to have no text, and the loop finishes on `end_turn`.',
          },
        },
        {
          id: 'ask-for-text',
          text: {
            es: 'Pedirle a Claude que la repita con una frase para el cliente antes de la llamada.',
            en: 'Ask Claude to repeat it with a sentence for the customer ahead of the call.',
          },
          correct: false,
          why: {
            es: 'El cliente leería una frase en lugar del blanco, y la reparación seguiría sin consultarse. Falta ejecutar la llamada, no escribir un texto.',
            en: 'The customer would read a sentence instead of a blank, and the repair still wouldn’t be looked up. What is missing is running the call, and a sentence doesn’t do that.',
          },
        },
        {
          id: 'resend-question',
          text: {
            es: 'Descartarla y enviar otra vez el último mensaje que escribió el cliente.',
            en: 'Discard it and send the last message the customer wrote one more time.',
          },
          correct: false,
          why: {
            es: 'Claude volvería a pedir la misma herramienta, porque nadie le dio el resultado. El programa se quedaría repitiendo la pregunta.',
            en: 'Claude would ask for the same tool again, because nobody gave it the result. The program would be stuck repeating the question.',
          },
        },
        {
          id: 'wait-for-three',
          text: {
            es: 'Esperar a que lleguen tres respuestas seguidas sin texto y cerrar entonces el chat.',
            en: 'Wait until three responses in a row come without text, and close the chat then.',
          },
          correct: false,
          why: {
            es: 'Un número de respuestas no dice si Claude terminó. Un caso que necesite cuatro consultas se cortaría antes del final.',
            en: 'A number of responses doesn’t say whether Claude has finished. A case that needs four lookups would be cut off before the end.',
          },
        },
      ],
    },
    {
      id: 'practice-one-hook-for-dogs',
      type: 'single',
      objective: 'rules-in-code',
      prompt: {
        es: 'Pelo Fino baña y corta el pelo a perros. Su asistente tiene cuatro reglas en el prompt, y el equipo tiene tiempo de pasar una sola a un hook `PreToolUse`. El hook puede leer la llamada y la ficha del perro. ¿Cuál conviene pasar?',
        en: 'Pelo Fino washes and grooms dogs. Its assistant has four rules in the prompt, and the team has time to move only one to a `PreToolUse` hook. The hook can read the call and the dog’s record. Which one should move?',
      },
      hint: {
        es: 'Busque la regla que el código puede comprobar y que no admite ni una falla.',
        en: 'Look for the rule that code can check and that can’t fail even once.',
      },
      options: [
        {
          id: 'expired-vaccine',
          text: {
            es: 'No reservar con `book_visit` si la vacuna contra la rabia está vencida.',
            en: 'Don’t book with `book_visit` if the rabies vaccine is out of date.',
          },
          correct: true,
          why: {
            es: 'Una sola reserva así pone en riesgo a los otros perros, y la fecha de la vacuna está en la ficha. El código puede revisarla antes de que la reserva exista.',
            en: 'A single booking like that puts the other dogs at risk, and the vaccine date is in the record. The code can check it before the booking exists.',
          },
        },
        {
          id: 'scared-dog',
          text: {
            es: 'No ofrecer un corte de verano si el dueño cuenta que el perro se asusta con la máquina.',
            en: 'Don’t offer a summer cut if the owner says the dog is afraid of the clippers.',
          },
          correct: false,
          why: {
            es: 'Hay que entender lo que el dueño cuenta en el chat, y para eso sirve el modelo. Un ofrecimiento de más se corrige con otro mensaje.',
            en: 'It takes understanding what the owner says in the chat, and that’s what the model is good at. One offer too many is fixed with another message.',
          },
        },
        {
          id: 'short-answers',
          text: {
            es: 'No usar más de tres frases cuando alguien pregunta por un horario o un precio.',
            en: 'Don’t use more than three sentences when someone asks about a time or a price.',
          },
          correct: false,
          why: {
            es: 'La longitud de una respuesta no pasa por ninguna herramienta, así que este hook no la vería. Además, una respuesta larga no le hace daño a nadie.',
            en: 'The length of an answer doesn’t go through any tool, so this hook wouldn’t see it. Besides, a long answer doesn’t hurt anyone.',
          },
        },
        {
          id: 'owner-in-a-hurry',
          text: {
            es: 'No proponer un segundo servicio a un dueño que parezca tener prisa.',
            en: 'Don’t suggest a second service to an owner who seems to be in a hurry.',
          },
          correct: false,
          why: {
            es: 'Si alguien «parece tener prisa» es un juicio sobre el chat, y ningún campo de la ficha lo dice. Esa regla se queda en el prompt.',
            en: 'Whether someone “seems to be in a hurry” is a judgment about the chat, and no field in the record says so. That rule stays in the prompt.',
          },
        },
      ],
    },
    {
      id: 'practice-old-status',
      type: 'single',
      objective: 'results-and-context',
      prompt: {
        es: 'Fogón Alto vende estufas. Su programa resume los chats largos y agrega a cada solicitud un bloque con montos, fechas y estados. El lunes, el bloque decía «reembolso pendiente». El martes, `get_refund` devolvió «pagado». El miércoles, el agente le dijo al cliente que seguía pendiente, como en el bloque. ¿Qué conviene cambiar?',
        en: 'Fogón Alto sells stoves. Its program summarizes long chats and adds a block of amounts, dates and statuses to every request. On Monday the block said “refund pending”. On Tuesday, `get_refund` returned “paid”. On Wednesday the agent told the customer it was still pending, as the block said. What should change?',
      },
      hint: {
        es: '¿Quién escribe el bloque, y en qué momento?',
        en: 'Who writes the block, and when?',
      },
      options: [
        {
          id: 'update-from-tools',
          text: {
            es: 'Que el código actualice el bloque cuando una herramienta devuelva otro estado.',
            en: 'Have the code update the block whenever a tool returns a different status.',
          },
          correct: true,
          why: {
            es: 'El bloque se quedó con el estado del lunes, y Claude lo lee en cada solicitud como un dato vigente. Si el código copia cada cambio, el dato exacto es también el actual.',
            en: 'The block kept Monday’s status, and Claude reads it in every request as a current fact. If the code copies each change, the exact value is also the latest one.',
          },
        },
        {
          id: 'statuses-in-summary',
          text: {
            es: 'Que el bloque deje fuera los estados y el resumen cuente cómo va cada reembolso.',
            en: 'Leave statuses out of the block, and let the summary tell how each refund is going.',
          },
          correct: false,
          why: {
            es: 'El resumen es justo lo que pierde precisión: «se habló de un reembolso» no dice si ya se pagó. Los estados son parte de lo que el bloque protege.',
            en: 'The summary is exactly what loses precision: “a refund was discussed” doesn’t say whether it was paid. Statuses are part of what the block protects.',
          },
        },
        {
          id: 'doubt-the-block',
          text: {
            es: 'Que el prompt le pida a Claude dudar del bloque cuando el chat ya tenga varios días.',
            en: 'Have the prompt ask Claude to doubt the block once the chat is several days old.',
          },
          correct: false,
          why: {
            es: 'Claude no tendría cómo saber cuál dato está viejo. Dudaría también de los montos y las fechas que sí están bien.',
            en: 'Claude would have no way of knowing which value is old. It would also doubt the amounts and dates that are right.',
          },
        },
        {
          id: 'summarize-daily',
          text: {
            es: 'Que el programa resuma el chat cada día, para que el bloque no tenga tiempo de envejecer.',
            en: 'Have the program summarize the chat every day, so the block has no time to get old.',
          },
          correct: false,
          why: {
            es: 'Resumir más seguido cambia el resumen y deja el bloque igual. El estado del lunes seguiría ahí hasta que alguien lo actualice.',
            en: 'Summarizing more often changes the summary and leaves the block as it was. Monday’s status would stay there until something updates it.',
          },
        },
      ],
    },
    {
      id: 'practice-boat-and-date',
      type: 'single',
      objective: 'hand-it-over',
      prompt: {
        es: 'A la marina Tres Boyas le escribe un cliente: «Pasen mi reserva al 20 de marzo. Y por el golpe que le dieron a mi lancha, quiero hablar con una persona». El agente puede cambiar fechas de reserva. ¿Qué debe hacer?',
        en: 'A customer writes to the Tres Boyas marina: “Move my booking to March 20. And about the dent somebody put in my boat, I want to talk to a person.” The agent can change booking dates. What should it do?',
      },
      hint: {
        es: 'Separe los dos asuntos y mire qué pidió el cliente para cada uno.',
        en: 'Separate the two matters and look at what the customer asked for in each.',
      },
      options: [
        {
          id: 'date-and-pass',
          text: {
            es: 'Cambiar la fecha y pasar de inmediato el asunto de la lancha, con un resumen.',
            en: 'Change the date and pass on the matter of the boat at once, with a summary.',
          },
          correct: true,
          why: {
            es: 'Son dos asuntos, y el cliente pidió una persona para uno. Esa petición se cumple sin investigar antes, y la fecha se resuelve en el chat.',
            en: 'There are two matters, and the customer asked for a person for one of them. That request is honored with no investigation first, and the date is settled in the chat.',
          },
        },
        {
          id: 'cameras-first',
          text: {
            es: 'Cambiar la fecha y revisar el registro del muelle antes de pasar el asunto de la lancha.',
            en: 'Change the date and check the dock’s records before passing on the matter of the boat.',
          },
          correct: false,
          why: {
            es: 'Investigar primero demora algo que el cliente pidió de forma explícita. El resumen puede decir lo que se sabe hasta ahora.',
            en: 'Investigating first delays something the customer asked for explicitly. The summary can say what is known so far.',
          },
        },
        {
          id: 'pass-everything',
          text: {
            es: 'Pasar los dos asuntos a la misma persona, con un resumen y sin tocar la fecha.',
            en: 'Pass both matters to the same person, with a summary and without touching the date.',
          },
          correct: false,
          why: {
            es: 'La fecha estaba al alcance del agente, y el cliente no pidió una persona para eso. Esperaría por un cambio que podía quedar hecho.',
            en: 'The date was within the agent’s reach, and the customer didn’t ask for a person for that. He would wait for a change that could already be done.',
          },
        },
        {
          id: 'offer-discount',
          text: {
            es: 'Cambiar la fecha y ofrecer un descuento por el golpe antes de pasar ese asunto.',
            en: 'Change the date and offer a discount for the dent before passing that matter on.',
          },
          correct: false,
          why: {
            es: 'El cliente pidió hablar con una persona, y la oferta pone otra conversación en medio. Además promete dinero por un daño que nadie revisó.',
            en: 'The customer asked to talk to a person, and the offer puts another conversation in between. It also promises money for damage nobody has looked at.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-company-invoice',
      type: 'single',
      objective: 'find-the-broken-step',
      prompt: {
        es: 'En la ferretería Rosca Fina, una clienta pide la factura de su empresa. En la traza, `find_client` encuentra la cuenta. Después, `get_invoice` devuelve `isError: true`, la categoría `permission`, sin reintento, y el texto «Las facturas de empresas las abre el equipo de cobros». Claude contesta que el sistema está fallando y que vuelva a escribir mañana. La clienta ya escribió tres días seguidos. ¿Qué conviene reparar?',
        en: 'At the hardware store Rosca Fina, a customer asks for her company’s invoice. In the trace, `find_client` finds the account. Then `get_invoice` returns `isError: true`, the category `permission`, not retryable, and the text “The billing team opens company invoices.” Claude answers that the system is down and asks her to write again tomorrow. She has now written three days in a row. What should be repaired?',
      },
      options: [
        {
          id: 'pass-to-billing',
          text: {
            es: 'La decisión de Claude: que ante un error de permiso pase el caso al equipo de cobros.',
            en: 'Claude’s decision: on a permission error, pass the case to the billing team.',
          },
          correct: true,
          why: {
            es: 'Las dos herramientas hicieron su trabajo, y el error ya decía quién puede abrir esa factura. El primer paso que falló fue la respuesta, que lo contó como una avería. Los criterios del prompt pueden decir qué hacer con ese error.',
            en: 'Both tools did their job, and the error already said who can open that invoice. The first step that failed was the answer, which reported it as an outage. The criteria in the prompt can say what to do with that error.',
          },
        },
        {
          id: 'mark-retryable',
          text: {
            es: 'El error de `get_invoice`: que admita reintento, para que Claude insista más tarde.',
            en: 'The error from `get_invoice`: make it retryable, so that Claude tries again later.',
          },
          correct: false,
          why: {
            es: 'Repetir la llamada no le da al asistente un permiso que no tiene. Claude gastaría más intentos, y mañana el error sería el mismo.',
            en: 'Repeating the call doesn’t give the assistant a permission it lacks. Claude would spend more attempts, and tomorrow the error would be the same.',
          },
        },
        {
          id: 'empty-list',
          text: {
            es: 'El resultado de `get_invoice`: que sea una lista vacía si no puede abrir la factura.',
            en: 'The result of `get_invoice`: make it an empty list when it can’t open the invoice.',
          },
          correct: false,
          why: {
            es: 'Claude le diría a la clienta que no tiene facturas, y eso es falso. Una lista vacía significa que la búsqueda terminó y no encontró nada.',
            en: 'Claude would tell the customer that she has no invoices, and that’s false. An empty list means that the search finished and found nothing.',
          },
        },
        {
          id: 'search-by-company',
          text: {
            es: 'La búsqueda: que `find_client` pida el nombre de la empresa, además del correo.',
            en: 'The search: have `find_client` ask for the company’s name as well as the email.',
          },
          correct: false,
          why: {
            es: 'La búsqueda encontró la cuenta, así que ese paso salió bien. Con otro dato llegaría a la misma factura, que el asistente no puede abrir.',
            en: 'The search found the account, so that step went well. With another detail it would reach the same invoice, which the assistant can’t open.',
          },
        },
      ],
    },
    {
      id: 'quiz-closed-ride',
      type: 'single',
      objective: 'loop-and-tools',
      prompt: {
        es: 'Rueda Libre alquila monopatines eléctricos. Cuando un viaje acaba, `get_ride` devuelve `closed: true`, y el agente le dice al cliente que su cuenta está cerrada. La descripción de la herramienta es «Consulta un viaje». ¿Qué conviene cambiar primero?',
        en: 'Rueda Libre rents electric scooters. When a ride ends, `get_ride` returns `closed: true`, and the agent tells the customer that their account is closed. The tool’s description is “Looks up a ride”. What should change first?',
      },
      options: [
        {
          id: 'describe-the-output',
          text: {
            es: 'La descripción de `get_ride`: qué devuelve y qué significa cada campo.',
            en: 'The description of `get_ride`: what it returns and what each field means.',
          },
          correct: true,
          why: {
            es: 'De la herramienta, Claude sabe lo que dice su definición, y nada explica qué es lo que se cerró. Una buena descripción cuenta también qué significa lo que devuelve.',
            en: 'What Claude knows about the tool is what its definition says, and nothing explains what was closed. A good description also covers the meaning of what comes back.',
          },
        },
        {
          id: 'ban-the-phrase',
          text: {
            es: 'El prompt del sistema: una regla que prohíba decir que una cuenta está cerrada.',
            en: 'The system prompt: a rule that bans saying that an account is closed.',
          },
          correct: false,
          why: {
            es: 'El agente callaría también cuando una cuenta sí esté cerrada. Y como el campo seguiría sin explicación, podría equivocarse con otras palabras.',
            en: 'The agent would also keep quiet when an account really is closed. And since the field would still be unexplained, it could get it wrong in other words.',
          },
        },
        {
          id: 'extra-call',
          text: {
            es: 'El orden de las llamadas: consultar siempre la cuenta después de cada viaje.',
            en: 'The order of the calls: always look up the account after looking up a ride.',
          },
          correct: false,
          why: {
            es: 'Sería una llamada más en cada chat para desmentir un dato mal entendido. `closed` seguiría sin explicación.',
            en: 'It would add a call to every chat to undo a value that was misread. `closed` would still be unexplained.',
          },
        },
        {
          id: 'approve-answers',
          text: {
            es: 'El envío de respuestas: que una persona apruebe las que mencionen una cuenta.',
            en: 'The sending of answers: have a person approve the ones that mention an account.',
          },
          correct: false,
          why: {
            es: 'Cada una de esas respuestas esperaría a alguien, y Claude seguiría leyendo mal el campo. La causa cuesta menos de corregir que la revisión.',
            en: 'Each of those answers would wait for somebody, and Claude would still misread the field. Fixing the cause costs less than the review.',
          },
        },
      ],
    },
    {
      id: 'quiz-quote-closes-chat',
      type: 'single',
      objective: 'loop-and-tools',
      prompt: {
        es: 'Vuelo Bajo alquila drones para filmar. Su programa cierra el chat cuando Claude llama a `send_quote`, porque la cotización suele ser el último paso. Quien pide dos cotizaciones recibe una sola, y quien pide una cotización y otra fecha se queda sin el cambio de fecha. ¿Cuándo puede el programa dar por terminado el trabajo de Claude?',
        en: 'Vuelo Bajo rents out drones for filming. Its program closes the chat when Claude calls `send_quote`, because the quote is usually the last step. People who ask for two quotes get only one, and people who ask for a quote and a new date never get the date changed. When can the program treat Claude’s work as finished?',
      },
      options: [
        {
          id: 'on-end-turn',
          text: {
            es: 'Cuando llegue `end_turn`, después de devolverle a Claude el resultado de cada llamada.',
            en: 'When `end_turn` arrives, after giving Claude back the result of each call.',
          },
          correct: true,
          why: {
            es: '`end_turn` es la señal de que Claude terminó, sea cual sea la última herramienta. Al leer que la primera cotización salió, Claude sigue con la segunda o con la fecha.',
            en: '`end_turn` is the signal that Claude has finished, whatever the last tool was. When it reads that the first quote went out, Claude goes on to the second one or to the date.',
          },
        },
        {
          id: 'quote-goes-last',
          text: {
            es: 'Cuando Claude llame a `send_quote`, con una regla en el prompt que la deje para el final.',
            en: 'When Claude calls `send_quote`, with a rule in the prompt that leaves it for the end.',
          },
          correct: false,
          why: {
            es: 'Con dos cotizaciones, la primera seguiría cerrando el chat. Además, el prompt no garantiza el orden, y Claude nunca leería si la cotización salió bien.',
            en: 'With two quotes, the first one would still close the chat. Besides, the prompt doesn’t guarantee the order, and Claude would never read whether the quote went out.',
          },
        },
        {
          id: 'both-tools-called',
          text: {
            es: 'Cuando Claude haya llamado a `send_quote` y también a la herramienta que cambia fechas.',
            en: 'When Claude has called `send_quote` and also the tool that changes dates.',
          },
          correct: false,
          why: {
            es: 'Quien solo quiere una cotización nunca necesita la otra herramienta, y su chat no se cerraría. Qué herramientas se usaron no dice si Claude terminó.',
            en: 'Someone who only wants a quote never needs the other tool, and that chat wouldn’t close. Which tools were used doesn’t say whether Claude has finished.',
          },
        },
        {
          id: 'one-call-per-matter',
          text: {
            es: 'Cuando haya tantas llamadas como asuntos escribió el cliente en su primer mensaje.',
            en: 'When there are as many calls as matters in the customer’s first message.',
          },
          correct: false,
          why: {
            es: 'Un asunto puede necesitar tres llamadas y otro, ninguna, así que la cuenta no coincide con el final. El cliente también puede agregar un asunto a mitad del chat.',
            en: 'One matter may need three calls and another, none, so the count doesn’t match the end. The customer can also add a matter halfway through the chat.',
          },
        },
      ],
    },
    {
      id: 'quiz-manager-approval',
      type: 'single',
      objective: 'rules-in-code',
      prompt: {
        es: 'En Nido Abierto, una tienda de muebles para bebés, un hook detiene los reembolsos de más de 250 dólares. Una gerente los revisa y anota su decisión en el sistema de la tienda. Cuando ella aprueba uno, el agente tiene que poder pagarlo. ¿Cómo debe saberlo el hook?',
        en: 'At Nido Abierto, a baby furniture store, a hook stops refunds over $250. A manager reviews them and records her decision in the store’s system. When she approves one, the agent has to be able to pay it. How should the hook find out?',
      },
      options: [
        {
          id: 'read-the-record',
          text: {
            es: 'Leyendo en ese sistema si hay una aprobación para ese pedido y ese monto.',
            en: 'By reading in that system whether there is an approval for that order and that amount.',
          },
          correct: true,
          why: {
            es: 'La decisión la escribe la gerente, y ni Claude ni el cliente pueden cambiarla. El hook la comprueba en código y deja pasar solo ese reembolso.',
            en: 'The manager writes the decision, and neither Claude nor the customer can change it. The hook checks it in code and lets only that refund through.',
          },
        },
        {
          id: 'approved-field',
          text: {
            es: 'Leyendo un campo `approved` que Claude llena cuando llama a la herramienta.',
            en: 'By reading an `approved` field that Claude fills in when it calls the tool.',
          },
          correct: false,
          why: {
            es: 'Ese campo lo escribe el mismo modelo que el control vigila. Si Claude cree por error que hubo una aprobación, el hook la daría por buena.',
            en: 'That field is written by the very model the check is watching. If Claude wrongly believes there was an approval, the hook would accept it.',
          },
        },
        {
          id: 'search-the-chat',
          text: {
            es: 'Buscando en el chat un mensaje que diga que la gerente aprobó ese reembolso.',
            en: 'By searching the chat for a message saying that the manager approved that refund.',
          },
          correct: false,
          why: {
            es: 'Cualquiera puede escribir esa frase, también el cliente. El dinero saldría por una afirmación que nadie comprobó.',
            en: 'Anyone can write that sentence, including the customer. Money would go out on a claim nobody checked.',
          },
        },
        {
          id: 'open-for-a-day',
          text: {
            es: 'Dejando pasar todos los reembolsos de ese cliente en las 24 horas siguientes.',
            en: 'By letting through every refund for that customer over the next 24 hours.',
          },
          correct: false,
          why: {
            es: 'La gerente aprobó un reembolso, y con esto pasarían también otros pedidos y otros montos. La aprobación vale para lo que ella revisó.',
            en: 'The manager approved one refund, and this would let other orders and other amounts through too. The approval covers what she reviewed.',
          },
        },
      ],
    },
    {
      id: 'quiz-pool-week',
      type: 'single',
      objective: 'rules-in-code',
      prompt: {
        es: 'Piscina Clara cuida piscinas con un agente que lee sensores y dosifica cloro. El equipo anotó cuatro problemas en una semana. Acaba de aprender a escribir hooks `PostToolUse`, que pueden cambiar un resultado antes de que Claude lo lea. ¿Cuál de los cuatro se arregla con uno de ellos?',
        en: 'Piscina Clara looks after swimming pools with an agent that reads sensors and doses chlorine. The team noted four problems in one week. It has just learned to write `PostToolUse` hooks, which can change a result before Claude reads it. Which of the four is fixed with one of those?',
      },
      options: [
        {
          id: 'two-scales',
          text: {
            es: 'Un sensor da el cloro en miligramos por litro y otro, con un código de 0 a 4.',
            en: 'One sensor gives chlorine in milligrams per liter and another, as a code from 0 to 4.',
          },
          correct: true,
          why: {
            es: 'Los dos datos son correctos y llegan con formas distintas. El hook puede pasar cada lectura a la misma escala, siempre y antes de que Claude la compare.',
            en: 'Both values are right and arrive in different forms. The hook can turn every reading into the same scale, every time and before Claude compares them.',
          },
        },
        {
          id: 'dose-over-limit',
          text: {
            es: 'El agente echó más cloro del permitido antes de que un técnico lo aprobara.',
            en: 'The agent added more chlorine than allowed before a technician had approved it.',
          },
          correct: false,
          why: {
            es: 'Cuando `PostToolUse` corre, el cloro ya está en el agua. Para impedir una acción, el hook va antes de la herramienta: `PreToolUse`.',
            en: 'By the time `PostToolUse` runs, the chlorine is already in the water. To prevent an action, the hook goes before the tool: `PreToolUse`.',
          },
        },
        {
          id: 'wrong-sensor-tool',
          text: {
            es: 'El agente consulta la temperatura cuando le preguntan por el nivel del cloro.',
            en: 'The agent looks up the temperature when someone asks about the chlorine level.',
          },
          correct: false,
          why: {
            es: 'La herramienta equivocada ya se eligió cuando el hook ve el resultado. Esa elección se corrige en las descripciones de las dos consultas.',
            en: 'By the time the hook sees the result, the wrong tool has been chosen. That choice is corrected in the descriptions of the two lookups.',
          },
        },
        {
          id: 'forgotten-visit',
          text: {
            es: 'El agente olvida, en los chats de varios días, la hora de visita que prometió.',
            en: 'In chats that last several days, the agent forgets the visit time it promised.',
          },
          correct: false,
          why: {
            es: 'Ese dato se pierde al resumir la conversación, y no en el resultado de una herramienta. Necesita un lugar en el bloque de datos del caso.',
            en: 'That detail is lost when the conversation is summarized, not in a tool’s result. It needs a place in the block of case facts.',
          },
        },
      ],
    },
    {
      id: 'quiz-deposit-not-checked',
      type: 'single',
      objective: 'results-and-context',
      prompt: {
        es: 'Mesa Puesta alquila vajilla para fiestas. Una clienta pregunta en un mensaje por su factura, por la hora de entrega y por un depósito. Las dos primeras consultas responden. La del depósito agota sus reintentos, porque el sistema del banco no contesta. ¿Qué conviene responder?',
        en: 'Mesa Puesta rents tableware for parties. In one message, a customer asks about her invoice, the delivery time and a deposit. The first two lookups answer. The one for the deposit uses up its retries, because the bank’s system doesn’t respond. What is the best reply?',
      },
      options: [
        {
          id: 'say-not-checked',
          text: {
            es: 'La factura, la hora y el aviso de que el depósito no se pudo consultar, con el paso que sigue.',
            en: 'The invoice, the time and a notice that the deposit couldn’t be checked, with the next step.',
          },
          correct: true,
          why: {
            es: 'Los dos asuntos resueltos ya le sirven, y el tercero se cuenta como lo que es: una consulta que no se hizo. Así la clienta no cree que el depósito se perdió.',
            en: 'The two matters that are settled are useful to her now, and the third is told as what it is: a lookup that didn’t happen. That way she doesn’t think the deposit was lost.',
          },
        },
        {
          id: 'say-no-deposit',
          text: {
            es: 'La factura, la hora y el dato de que no aparece ningún depósito a nombre de la clienta.',
            en: 'The invoice, the time and the news that no deposit shows up under the customer’s name.',
          },
          correct: false,
          why: {
            es: 'Nadie pudo buscar el depósito, así que eso no se sabe. La respuesta cuenta una falla de acceso como si fuera un resultado vacío.',
            en: 'Nobody was able to look for the deposit, so that isn’t known. The reply presents an access failure as if it were an empty result.',
          },
        },
        {
          id: 'wait-for-all',
          text: {
            es: 'Un mensaje de espera, y los tres datos juntos cuando el sistema del banco vuelva a responder.',
            en: 'A message asking her to wait, and all three answers together once the bank’s system is back.',
          },
          correct: false,
          why: {
            es: 'Responder todo junto no obliga a retener lo que ya está listo. Los reintentos se agotaron, y nadie sabe cuándo volverá el sistema.',
            en: 'Answering everything together doesn’t mean holding back what is ready. The retries ran out, and nobody knows when the system will be back.',
          },
        },
        {
          id: 'hide-the-gap',
          text: {
            es: 'La factura y la hora, sin mencionar el depósito hasta que la clienta vuelva a preguntar.',
            en: 'The invoice and the time, with no mention of the deposit until the customer asks again.',
          },
          correct: false,
          why: {
            es: 'La clienta preguntó tres cosas y recibiría dos, sin saber que la tercera falló. Tendría que descubrirlo y volver a escribir.',
            en: 'The customer asked three things and would get two, without knowing that the third one failed. She would have to find out and write again.',
          },
        },
      ],
    },
    {
      id: 'quiz-gift-packages',
      type: 'single',
      objective: 'results-and-context',
      prompt: {
        es: 'Café Ladera vende café por suscripción. `get_order` devolvía 52 campos, y el equipo lo recortó a cuatro: pedido, producto, monto y fecha. Los chats largos mejoraron. Pero ahora el agente acepta devoluciones de regalos, que la política no permite, porque ya no ve si un pedido lo es. ¿Qué conviene hacer?',
        en: 'Café Ladera sells coffee by subscription. `get_order` used to return 52 fields, and the team trimmed it to four: order, product, amount and date. Long chats got better. But now the agent accepts returns of gifts, which the policy doesn’t allow, because it can no longer see whether an order is one. What should they do?',
      },
      options: [
        {
          id: 'add-one-field',
          text: {
            es: 'Agregar a esos cuatro campos el que dice si el pedido es un regalo.',
            en: 'Add to those four fields the one that says whether the order is a gift.',
          },
          correct: true,
          why: {
            es: 'Recortar es dejar lo que hace falta para decidir, y una devolución necesita ese dato. Con cinco campos, el resultado sigue siendo corto.',
            en: 'Trimming means keeping what the decision needs, and a return needs that value. With five fields, the result is still short.',
          },
        },
        {
          id: 'back-to-all',
          text: {
            es: 'Volver a los 52 campos y usar un modelo con una ventana de contexto mayor.',
            en: 'Go back to the 52 fields and use a model with a larger context window.',
          },
          correct: false,
          why: {
            es: 'Volverían los 47 campos que no sirven, en cada consulta y en cada solicitud siguiente. En una ventana mayor caben, y siguen estorbando.',
            en: 'The 47 useless fields would come back, in every lookup and every later request. They fit in a larger window, and they still get in the way.',
          },
        },
        {
          id: 'ask-the-customer',
          text: {
            es: 'Preguntarle a cada cliente, antes de una devolución, si el pedido era un regalo.',
            en: 'Ask each customer, before any return, whether the order was a gift.',
          },
          correct: false,
          why: {
            es: 'La tienda ya tiene ese dato, y es más exacto que la memoria del cliente. Habría una pregunta de más en todas las devoluciones.',
            en: 'The store already has that value, and it’s more exact than the customer’s memory. Every return would carry an extra question.',
          },
        },
        {
          id: 'assume-a-gift',
          text: {
            es: 'Pedir en el prompt que Claude sospeche de los pedidos que parezcan un regalo.',
            en: 'Ask in the prompt for Claude to be suspicious of orders that look like a gift.',
          },
          correct: false,
          why: {
            es: 'Claude seguiría sin el dato y tendría que adivinar por el producto o la fecha. Rechazaría devoluciones válidas y dejaría pasar otras.',
            en: 'Claude still wouldn’t have the value and would have to guess from the product or the date. It would refuse valid returns and let others through.',
          },
        },
      ],
    },
    {
      id: 'quiz-awning-next-day',
      type: 'single',
      objective: 'hand-it-over',
      prompt: {
        es: 'El lunes, el agente de Tela y Toldo pasó a una persona un reembolso de 310 dólares, con la recomendación de aprobarlo. El martes, el cliente vuelve al chat y pregunta por su dinero. Los datos del caso dicen: «toldo de otro color, 310 dólares, en manos de una persona desde el lunes, sin decisión». ¿Qué conviene que haga el agente?',
        en: 'On Monday, the agent at Tela y Toldo passed a $310 refund to a person, with the recommendation to approve it. On Tuesday, the customer comes back to the chat and asks about his money. The case facts say: “awning in the wrong color, $310, with a person since Monday, no decision yet”. What should the agent do?',
      },
      options: [
        {
          id: 'tell-the-status',
          text: {
            es: 'Decirle que una persona tiene su caso desde el lunes y que todavía falta la decisión.',
            en: 'Tell him that a person has had his case since Monday and the decision is still pending.',
          },
          correct: true,
          why: {
            es: 'Eso es lo que se sabe hoy, y los datos del caso ya lo traen. El cliente recibe una respuesta cierta, y la decisión sigue en manos de quien debe tomarla.',
            en: 'That is what is known today, and the case facts already have it. The customer gets a true answer, and the decision stays with the person who has to make it.',
          },
        },
        {
          id: 'pass-it-again',
          text: {
            es: 'Revisar el pedido otra vez y pasar un segundo caso, para que alguien lo atienda antes.',
            en: 'Check the order again and pass on a second case, so that somebody gets to it sooner.',
          },
          correct: false,
          why: {
            es: 'Habría dos casos por el mismo toldo, y dos personas podrían aprobar el mismo reembolso. El primero sigue abierto y solo espera una decisión.',
            en: 'There would be two cases for the same awning, and two people could approve the same refund. The first one is still open and is only waiting for a decision.',
          },
        },
        {
          id: 'money-on-its-way',
          text: {
            es: 'Decirle que su dinero va en camino, porque la recomendación fue aprobar el reembolso.',
            en: 'Tell him that his money is on its way, because the recommendation was to approve it.',
          },
          correct: false,
          why: {
            es: 'Una recomendación no es una aprobación, y la persona puede decidir otra cosa. El agente prometería un dinero que nadie ha autorizado.',
            en: 'A recommendation isn’t an approval, and the person may decide otherwise. The agent would be promising money that nobody has authorized.',
          },
        },
        {
          id: 'tell-it-again',
          text: {
            es: 'Pedirle que cuente otra vez qué pasó, para enviarle a la persona un resumen más completo.',
            en: 'Ask him to tell the story again, so that the person gets a more complete summary.',
          },
          correct: false,
          why: {
            es: 'El cliente repetiría lo que ya contó el lunes, y el caso no avanzaría por eso. Los datos están en el traspaso, y falta que la persona decida.',
            en: 'The customer would repeat what he already said on Monday, and that wouldn’t move the case forward. The details are in the handoff, and the person still has to decide.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-loop-signal',
      front: {
        es: '¿Qué mira el programa para saber si el bucle sigue?',
        en: 'What does the program check to know whether the loop goes on?',
      },
      back: {
        es: 'El campo `stop_reason`: sigue con `tool_use` y termina con `end_turn`.',
        en: 'The `stop_reason` field: it goes on with `tool_use` and finishes on `end_turn`.',
      },
    },
    {
      id: 'card-minimal-descriptions',
      front: {
        es: 'Claude confunde dos herramientas con descripciones mínimas. ¿Qué se cambia primero?',
        en: 'Claude mixes up two tools with minimal descriptions. What do you change first?',
      },
      back: {
        es: 'Las descripciones: formato del dato, ejemplos, casos límite y cuándo usar la otra.',
        en: 'The descriptions: input format, examples, edge cases and when to use the other one.',
      },
    },
    {
      id: 'card-money-rule',
      front: {
        es: 'Una regla sobre dinero no puede fallar ni una vez. ¿Dónde va?',
        en: 'A rule about money can’t fail even once. Where does it go?',
      },
      back: {
        es: 'En código que corre antes de la herramienta, como un hook `PreToolUse`.',
        en: 'In code that runs before the tool, such as a `PreToolUse` hook.',
      },
    },
    {
      id: 'card-two-formats',
      front: {
        es: 'Dos servidores dan la misma fecha en formatos distintos. ¿Dónde se unifica?',
        en: 'Two servers give the same date in different formats. Where do you unify it?',
      },
      back: {
        es: 'En un hook `PostToolUse`, antes de que Claude lea el resultado.',
        en: 'In a `PostToolUse` hook, before Claude reads the result.',
      },
    },
    {
      id: 'card-failure-or-empty',
      front: {
        es: '¿En qué se diferencian una búsqueda que falló y una que no encontró nada?',
        en: 'How does a search that failed differ from one that found nothing?',
      },
      back: {
        es: 'La que falló es un error y puede admitir reintento. La otra es un éxito con un resultado vacío.',
        en: 'The failed one is an error and may be worth a retry. The other is a success with an empty result.',
      },
    },
    {
      id: 'card-case-facts',
      front: {
        es: '¿Qué datos van en el bloque de datos del caso?',
        en: 'What goes in the block of case facts?',
      },
      back: {
        es: 'Montos, fechas, números de pedido y estados, fuera del resumen y en cada solicitud.',
        en: 'Amounts, dates, order numbers and statuses, outside the summary and in every request.',
      },
    },
    {
      id: 'card-explicit-request',
      front: {
        es: 'Un cliente pide hablar con una persona. ¿Qué hace el agente?',
        en: 'A customer asks to talk to a person. What does the agent do?',
      },
      back: {
        es: 'Pasa el caso de inmediato, sin investigar ni ofrecer antes una solución.',
        en: 'It passes the case on at once, with no investigation and no offer first.',
      },
    },
    {
      id: 'card-handoff-fields',
      front: {
        es: '¿Qué cuatro datos pide la guía en un traspaso?',
        en: 'Which four details does the guide ask for in a handoff?',
      },
      back: {
        es: 'ID del cliente, causa raíz, monto del reembolso y acción recomendada.',
        en: 'Customer ID, root cause, refund amount and recommended action.',
      },
    },
  ],
}
