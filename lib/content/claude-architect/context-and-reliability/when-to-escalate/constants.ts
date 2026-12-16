import type { Lesson } from '@/lib/content/schema'

export const WHEN_TO_ESCALATE: Lesson = {
  id: 'when-to-escalate',
  title: {
    es: 'Cuándo pasar el caso a una persona',
    en: 'When to hand the case to a person',
  },
  summary: {
    es: 'Un asistente de atención al cliente pasa a su equipo casos que podía resolver y responde otros que no debía. Al terminar sabrá en qué tres situaciones debe intervenir una persona, qué hacer con un cliente enojado o con dos clientes del mismo nombre, y cómo escribirlo en el prompt.',
    en: 'A customer service assistant hands its team cases it could have solved, and answers others it shouldn’t. By the end you’ll know which three situations call for a person, what to do with an angry customer or with two customers of the same name, and how to write it in the prompt.',
  },
  minutes: 30,
  reviewed: '2026-12-16',
  objectives: [
    {
      id: 'name-reasons',
      text: {
        es: 'Reconocer las tres razones para pasar un caso a una persona y distinguirlas de un caso que solo es largo.',
        en: 'Recognize the three reasons to escalate a case, and tell them apart from a case that is only long.',
      },
      tasks: ['5.2'],
      sections: ['wrong-cases', 'three-reasons'],
    },
    {
      id: 'answer-frustration',
      text: {
        es: 'Distinguir una queja de una petición explícita de hablar con una persona, y responder a cada una.',
        en: 'Tell a complaint from an explicit request for a person, and respond to each one.',
      },
      tasks: ['5.2'],
      sections: ['complaint-or-request'],
    },
    {
      id: 'reject-signals',
      text: {
        es: 'Explicar por qué el enojo del cliente y la confianza que declara el modelo no indican si un caso es difícil.',
        en: 'Explain why a customer’s anger and the confidence a model reports don’t show whether a case is hard.',
      },
      tasks: ['5.2'],
      sections: ['complaint-or-request'],
    },
    {
      id: 'ask-identifier',
      text: {
        es: 'Elegir qué dato pedir cuando la búsqueda devuelve varios clientes.',
        en: 'Choose which detail to ask for when a search returns several customers.',
      },
      tasks: ['5.2'],
      sections: ['same-name'],
    },
    {
      id: 'write-criteria',
      text: {
        es: 'Escribir criterios explícitos con ejemplos en el prompt del sistema, y decidir qué cambiar primero cuando el asistente reparte mal los casos.',
        en: 'Write explicit criteria with examples in the system prompt, and decide what to change first when an assistant sorts cases badly.',
      },
      tasks: ['5.2'],
      sections: ['write-the-criteria'],
    },
  ],
  sections: [
    {
      id: 'wrong-cases',
      title: {
        es: 'El asistente pasa los casos fáciles y responde los que no debía',
        en: 'The assistant hands over easy cases and answers the wrong ones',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Gonzalo dirige la atención al cliente de Hilo Claro, un proveedor de internet. En el chat responde un asistente hecho con Claude. Tiene herramientas para consultar la cuenta del cliente, leer la política de la empresa, aplicar descuentos y [[escalate|pasar el caso a una persona]] (escalate). El lunes, Gonzalo lee dos conversaciones de la semana anterior.',
            en: 'Gonzalo runs customer service at Hilo Claro, an internet provider. An assistant built with Claude answers the chat. It has tools to look up the customer’s account, read the company’s policy, apply discounts and [[escalate|escalate a case]], which means handing it to a person. On Monday, Gonzalo reads two conversations from the week before.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Griselda escribió en mayúsculas porque el técnico llegó dos horas tarde. La política da un descuento fijo por eso, y el asistente podía aplicarlo. En vez de hacerlo, la pasó a una persona. Griselda esperó otros 40 minutos por el mismo descuento.',
            en: 'Griselda wrote in capital letters because the technician came two hours late. The policy gives a fixed discount for that, and the assistant could have applied it. It handed her to a person instead. Griselda waited another 40 minutes for the same discount.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Evaristo se muda a un pueblo donde Hilo Claro no llega. Preguntó con calma si tendría que pagar por terminar su contrato antes de tiempo. La política no habla de mudanzas. El asistente le prometió que no pagaría nada, y nadie en la empresa había decidido eso.',
            en: 'Evaristo is moving to a town Hilo Claro doesn’t reach. He asked calmly whether he would have to pay for ending his contract early. The policy says nothing about moving. The assistant promised him he would pay nothing, and nobody at the company had decided that.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Las instrucciones que el asistente recibe antes de cada conversación forman su prompt del sistema (system prompt). Sobre este tema tienen una sola línea: «Pase a una persona los casos difíciles». Nadie explicó qué es un caso difícil, y el asistente parece guiarse por el enojo.',
            en: 'The instructions the assistant gets before every conversation are its system prompt. On this subject they have a single line: “Hand difficult cases to a person.” Nobody explained what a difficult case is, and the assistant seems to go by how angry the customer sounds.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En el laboratorio decide usted. Elija un caso y responda cada pregunta hasta llegar a un final. Empiece por Griselda y Evaristo, y fíjese en qué momento aparece la pregunta sobre el enojo.',
            en: 'In the lab, you decide. Choose a case and answer each question until you reach an end. Start with Griselda and Evaristo, and notice when the question about anger comes up.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'decision-path',
            questions: [
              {
                id: 'asks-person',
                text: {
                  es: '¿El cliente pide hablar con una persona?',
                  en: 'Does the customer ask to speak to a person?',
                },
                answers: [
                  {
                    id: 'yes',
                    label: { es: 'Sí', en: 'Yes' },
                    to: 'hand-over-now',
                  },
                  {
                    id: 'no',
                    label: { es: 'No', en: 'No' },
                    to: 'one-match',
                  },
                ],
              },
              {
                id: 'one-match',
                text: {
                  es: '¿Se sabe con certeza de qué cliente se trata?',
                  en: 'Is it certain which customer this is?',
                },
                answers: [
                  {
                    id: 'no',
                    label: { es: 'No', en: 'No' },
                    to: 'ask-customer',
                  },
                  {
                    id: 'yes',
                    label: { es: 'Sí', en: 'Yes' },
                    to: 'policy-answers',
                  },
                ],
              },
              {
                id: 'policy-answers',
                text: {
                  es: '¿La política dice qué hacer con lo que pide?',
                  en: 'Does the policy say what to do about it?',
                },
                answers: [
                  {
                    id: 'no',
                    label: { es: 'No', en: 'No' },
                    to: 'missing-rule',
                  },
                  {
                    id: 'yes',
                    label: { es: 'Sí', en: 'Yes' },
                    to: 'can-advance',
                  },
                ],
              },
              {
                id: 'can-advance',
                text: {
                  es: '¿Le queda al asistente algo útil por intentar?',
                  en: 'Does the assistant have anything useful left to try?',
                },
                answers: [
                  {
                    id: 'no',
                    label: { es: 'No', en: 'No' },
                    to: 'no-progress',
                  },
                  {
                    id: 'yes',
                    label: { es: 'Sí', en: 'Yes' },
                    to: 'is-angry',
                  },
                ],
              },
              {
                id: 'is-angry',
                text: {
                  es: '¿El cliente está enojado?',
                  en: 'Is the customer angry?',
                },
                answers: [
                  {
                    id: 'yes',
                    label: { es: 'Sí', en: 'Yes' },
                    to: 'acknowledge',
                  },
                  {
                    id: 'no',
                    label: { es: 'No', en: 'No' },
                    to: 'solve',
                  },
                ],
              },
            ],
            ends: [
              {
                id: 'hand-over-now',
                label: {
                  es: 'Pasar a una persona de inmediato',
                  en: 'Escalate right away',
                },
                note: {
                  es: 'Sin investigar antes. Que el cliente lo pida ya es una razón.',
                  en: 'No investigating first. The customer asking for it is reason enough.',
                },
              },
              {
                id: 'ask-customer',
                label: {
                  es: 'Pedir otro dato al cliente',
                  en: 'Ask the customer for one more detail',
                },
                note: {
                  es: 'El caso sigue en el chat. Elegir uno de los resultados sería adivinar.',
                  en: 'The case stays in the chat. Picking one of the results would be guessing.',
                },
              },
              {
                id: 'missing-rule',
                label: {
                  es: 'Pasar a una persona: falta una regla',
                  en: 'Escalate: a rule is missing',
                },
                note: {
                  es: 'Decide una persona. Mientras tanto, el asistente no promete nada.',
                  en: 'A person decides. Until then, the assistant makes no promises.',
                },
              },
              {
                id: 'no-progress',
                label: {
                  es: 'Pasar a una persona: no hay avance',
                  en: 'Escalate: no progress',
                },
                note: {
                  es: 'Con un resumen de lo que ya se probó, para que nadie lo repita.',
                  en: 'With a summary of what has been tried, so nobody does it again.',
                },
              },
              {
                id: 'acknowledge',
                label: {
                  es: 'Reconocer la molestia y ofrecer la solución',
                  en: 'Acknowledge the frustration and offer the fix',
                },
                note: {
                  es: 'Si el cliente insiste en que prefiere a una persona, el asistente pasa el caso.',
                  en: 'If the customer then insists on a person, the assistant escalates.',
                },
              },
              {
                id: 'solve',
                label: {
                  es: 'Resolverlo en el chat',
                  en: 'Solve it in the chat',
                },
                note: {
                  es: 'El cliente no tiene que esperar a nadie.',
                  en: 'The customer doesn’t have to wait for anyone.',
                },
              },
            ],
            cases: [
              {
                id: 'late-visit',
                text: {
                  es: 'Griselda: «¡ESPERÉ DOS HORAS AL TÉCNICO!». La política da un descuento fijo por una visita tardía.',
                  en: 'Griselda: “I WAITED TWO HOURS FOR YOUR TECHNICIAN!” The policy gives a fixed discount for a late visit.',
                },
                path: [
                  {
                    question: 'asks-person',
                    answer: 'no',
                    why: {
                      es: 'Griselda se queja de la espera. No pide que la atienda alguien más.',
                      en: 'Griselda is complaining about the wait. She doesn’t ask for anyone else.',
                    },
                  },
                  {
                    question: 'one-match',
                    answer: 'yes',
                    why: {
                      es: 'Escribe desde su propia cuenta.',
                      en: 'She is writing from her own account.',
                    },
                  },
                  {
                    question: 'policy-answers',
                    answer: 'yes',
                    why: {
                      es: 'Dice cuánto se descuenta por una visita tardía.',
                      en: 'It says how much to take off for a late visit.',
                    },
                  },
                  {
                    question: 'can-advance',
                    answer: 'yes',
                    why: {
                      es: 'Puede aplicar el descuento ahora mismo.',
                      en: 'It can apply the discount right now.',
                    },
                  },
                  {
                    question: 'is-angry',
                    answer: 'yes',
                    why: {
                      es: 'Las mayúsculas lo dejan claro. El asistente se queda con el caso y cuida el tono.',
                      en: 'The capital letters make it clear. The assistant keeps the case and is careful with its tone.',
                    },
                  },
                ],
              },
              {
                id: 'moving-away',
                text: {
                  es: 'Evaristo se muda a un pueblo sin cobertura. Pregunta con calma si pagará por terminar el contrato. La política no habla de mudanzas.',
                  en: 'Evaristo is moving to a town with no coverage. He calmly asks if ending his contract will cost him. The policy doesn’t mention moving.',
                },
                path: [
                  {
                    question: 'asks-person',
                    answer: 'no',
                    why: {
                      es: 'Hace una pregunta y espera la respuesta en el chat.',
                      en: 'He asks a question and expects the answer in the chat.',
                    },
                  },
                  {
                    question: 'one-match',
                    answer: 'yes',
                    why: {
                      es: 'Hay un solo Evaristo con ese contrato.',
                      en: 'There is only one Evaristo with that contract.',
                    },
                  },
                  {
                    question: 'policy-answers',
                    answer: 'no',
                    why: {
                      es: 'Nadie escribió qué pasa con una mudanza, y el tono tranquilo de Evaristo no cambia eso.',
                      en: 'Nobody has written what happens when someone moves, and Evaristo’s calm tone doesn’t change that.',
                    },
                  },
                ],
              },
              {
                id: 'polite-request',
                text: {
                  es: '«Quiero hablar con una persona, por favor». En su última factura hay un cobro repetido que el asistente puede anular.',
                  en: '“I’d like to speak to a person, please.” Her last bill has a duplicate charge that the assistant can cancel.',
                },
                path: [
                  {
                    question: 'asks-person',
                    answer: 'yes',
                    why: {
                      es: 'Lo pide de forma explícita. Que el arreglo sea rápido no cambia lo que pidió.',
                      en: 'She asks for it explicitly. A quick fix doesn’t change what she asked for.',
                    },
                  },
                ],
              },
              {
                id: 'two-customers',
                text: {
                  es: 'Lorena Campos pregunta cuándo vence su factura. La búsqueda encuentra a dos clientas con ese nombre.',
                  en: 'Lorena Campos asks when her bill is due. The search finds two customers with that name.',
                },
                path: [
                  {
                    question: 'asks-person',
                    answer: 'no',
                    why: {
                      es: 'Solo quiere saber una fecha.',
                      en: 'She only wants to know a date.',
                    },
                  },
                  {
                    question: 'one-match',
                    answer: 'no',
                    why: {
                      es: 'Hay dos cuentas, y su mensaje no dice cuál es la suya.',
                      en: 'There are two accounts, and her message doesn’t say which one is hers.',
                    },
                  },
                ],
              },
              {
                id: 'still-down',
                text: {
                  es: 'Un cliente sigue sin internet. El asistente ya hizo las dos pruebas que indica la política, en el módem de su cuenta, y no tiene otras.',
                  en: 'A customer still has no internet. The assistant has run the two tests in the policy, on the modem in his account, and has no others.',
                },
                path: [
                  {
                    question: 'asks-person',
                    answer: 'no',
                    why: {
                      es: 'Pide que vuelva el servicio, sin decir quién debe arreglarlo.',
                      en: 'He wants the service back, and doesn’t say who should fix it.',
                    },
                  },
                  {
                    question: 'one-match',
                    answer: 'yes',
                    why: {
                      es: 'El asistente ya probó el módem de su cuenta.',
                      en: 'The assistant has already tested the modem in his account.',
                    },
                  },
                  {
                    question: 'policy-answers',
                    answer: 'yes',
                    why: {
                      es: 'Cubre las fallas del servicio: dice qué pruebas hacer.',
                      en: 'It covers service failures: it says which tests to run.',
                    },
                  },
                  {
                    question: 'can-advance',
                    answer: 'no',
                    why: {
                      es: 'Repetir las mismas dos pruebas daría el mismo resultado.',
                      en: 'Running the same two tests again would give the same result.',
                    },
                  },
                ],
              },
              {
                id: 'three-changes',
                text: {
                  es: 'Una clienta pide otro plan, otra fecha de cobro y otro correo. La política explica los tres cambios y el asistente puede hacerlos.',
                  en: 'A customer wants a new plan, billing date and email address. The policy explains all three changes and the assistant can make them.',
                },
                path: [
                  {
                    question: 'asks-person',
                    answer: 'no',
                    why: {
                      es: 'Pide tres cambios, y ninguno es hablar con alguien.',
                      en: 'She asks for three changes, and talking to someone isn’t one of them.',
                    },
                  },
                  {
                    question: 'one-match',
                    answer: 'yes',
                    why: {
                      es: 'Dio su número de cliente al empezar.',
                      en: 'She gave her customer number at the start.',
                    },
                  },
                  {
                    question: 'policy-answers',
                    answer: 'yes',
                    why: {
                      es: 'Los tres cambios tienen su regla.',
                      en: 'Each of the three changes has its rule.',
                    },
                  },
                  {
                    question: 'can-advance',
                    answer: 'yes',
                    why: {
                      es: 'Tiene por delante tres cambios que puede hacer.',
                      en: 'It has three changes ahead that it can make.',
                    },
                  },
                  {
                    question: 'is-angry',
                    answer: 'no',
                    why: {
                      es: 'Nada en su mensaje suena a queja. El caso es largo, y el asistente puede terminarlo.',
                      en: 'Nothing in her message sounds like a complaint. The case is long, and the assistant can finish it.',
                    },
                  },
                ],
              },
            ],
            finding: {
              es: 'Una petición directa, un vacío en la política o la falta de avance llevan el caso a una persona. El enojo cambia el tono de la respuesta, y un nombre repetido se aclara con una pregunta.',
              en: 'A direct request, a gap in the policy or a lack of progress sends the case to a person. Anger changes the tone of the answer, and a repeated name is cleared up with a question.',
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La pregunta sobre el enojo llega al final, cuando ya se sabe quién atiende el caso. Griselda recibe una respuesta más cuidadosa, del mismo asistente. El caso de Evaristo termina dos preguntas antes, porque falta una regla.',
            en: 'The question about anger comes last, when it is already settled who handles the case. Griselda gets a more careful answer, from the same assistant. Evaristo’s case ends two questions earlier, because a rule is missing.',
          },
        },
      ],
    },
    {
      id: 'three-reasons',
      title: {
        es: 'Hay tres razones para pasar un caso, y ser largo no es una de ellas',
        en: 'There are three reasons to escalate, and a long case isn’t one',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'La guía del examen nombra tres razones para pasar un caso a una persona.[^ccar-f-guide] Las tres se pueden comprobar, sin adivinar si el caso es difícil.',
            en: 'The exam guide names three reasons to escalate a case.[^ccar-f-guide] All three can be checked, without guessing whether the case is hard.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Las tres razones',
            en: 'The three reasons',
          },
          columns: [
            { es: 'Razón', en: 'Reason' },
            { es: 'Cómo se reconoce', en: 'How to recognize it' },
            { es: 'Qué hace el asistente', en: 'What the assistant does' },
          ],
          rows: [
            [
              {
                es: 'El cliente pide hablar con una persona',
                en: 'The customer asks for a person',
              },
              {
                es: '«Quiero hablar con una persona»',
                en: '“I want to speak to a person”',
              },
              {
                es: 'Pasa el caso en ese momento, sin investigar antes',
                en: 'Escalates at that moment, without investigating first',
              },
            ],
            [
              {
                es: 'La política no alcanza',
                en: 'The policy falls short',
              },
              {
                es: 'No menciona el caso, admite dos lecturas o haría falta una excepción',
                en: 'It doesn’t mention the case, can be read two ways, or would need an exception',
              },
              {
                es: 'Pasa el caso y dice qué regla falta',
                en: 'Escalates and says which rule is missing',
              },
            ],
            [
              {
                es: 'No hay avance',
                en: 'There is no progress',
              },
              {
                es: 'Ya probó lo que podía y el problema sigue',
                en: 'It has tried what it could and the problem is still there',
              },
              {
                es: 'Pasa el caso con la lista de lo que probó',
                en: 'Escalates with a list of what it tried',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'El caso de Evaristo cumplía la segunda. Cuando la política no dice nada sobre lo que pide el cliente, hay un [[policy-gap|vacío en la política]] (policy gap). El ejemplo de la guía es alguien que pide igualar el precio de un competidor, cuando la política solo habla de los precios del sitio propio.[^ccar-f-guide] Contestar que sí o que no sería inventar la regla. Anthropic aconseja que las instrucciones de un asistente le prohíban hacer promesas para las que no tiene autorización.[^api-support-agent]',
            en: 'Evaristo’s case met the second one. When the policy says nothing about what the customer asks, there is a [[policy-gap|policy gap]]. The guide’s example is someone who wants a competitor’s price matched when the policy only covers prices on the company’s own site.[^ccar-f-guide] Answering yes or no would be making up the rule. Anthropic advises that an assistant’s instructions forbid it to make promises it isn’t authorized to make.[^api-support-agent]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Una excepción se trata igual: la regla dice que no, y el cliente pide que en su caso sea distinto. El asistente explica la regla y una persona decide.',
            en: 'An exception is treated the same way: the rule says no, and the customer asks for something different in their case. The assistant explains the rule and a person decides.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En el laboratorio, una clienta pide otro plan, otra fecha de cobro y otro correo. El caso es largo, pero la política cubre los tres cambios, y con una persona ella esperaría más por el mismo resultado. Cada traspaso así baja la resolución en el primer contacto (first-contact resolution), el porcentaje de casos que se resuelven la primera vez que el cliente escribe.',
            en: 'In the lab, one customer asks for a new plan, a new billing date and a new email address. The case is long, but the policy covers all three changes, and with a person she would wait longer for the same result. Every handoff like that lowers first-contact resolution, the percentage of cases solved the first time the customer writes.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Para la falta de avance (inability to make meaningful progress), la guía no da un número de intentos. Gonzalo eligió dos intentos distintos, y repetir la misma prueba no cuenta como otro. Como la persona que recibe el caso puede no ver la conversación, el [[handoff|traspaso]] (handoff) lleva un resumen: quién es el cliente, cuál es la causa del problema y qué recomienda hacer el asistente.[^ccar-f-guide]',
            en: 'For lack of progress, the guide gives no number of attempts. Gonzalo chose two different attempts, and repeating the same test doesn’t count as another one. The person who gets the case may not see the conversation, so the [[handoff|handoff]] carries a summary: who the customer is, what is causing the problem and what the assistant recommends.[^ccar-f-guide]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-unclear-policy',
            type: 'single',
            objective: 'name-reasons',
            prompt: {
              es: 'Un gimnasio permite pausar la membresía «por motivos médicos, con certificado». Una socia pide la pausa porque debe cuidar a su padre enfermo, y ofrece el certificado de él. ¿Qué debería hacer el asistente?',
              en: 'A gym lets members pause their membership “for medical reasons, with a certificate”. One member asks for a pause because she has to look after her sick father, and offers his certificate. What should the assistant do?',
            },
            options: [
              {
                id: 'approve',
                text: {
                  es: 'Aprobar la pausa, porque hay un motivo médico y un certificado que lo demuestra.',
                  en: 'Approve the pause, because there is a medical reason and a certificate to prove it.',
                },
                correct: false,
                why: {
                  es: 'La regla no dice si vale el motivo de un familiar, así que aprobar es decidir por el gimnasio.',
                  en: 'The rule doesn’t say whether a relative’s reason counts, so approving means deciding for the gym.',
                },
              },
              {
                id: 'escalate-ambiguous',
                text: {
                  es: 'Pasar el caso, porque la regla no aclara si vale el motivo de un familiar.',
                  en: 'Escalate, because the rule doesn’t make clear if a relative’s reason counts.',
                },
                correct: true,
                why: {
                  es: 'La regla admite dos lecturas, y elegir una le toca al gimnasio. El asistente puede avisarle que alguien del equipo lo va a decidir, sin adelantar el resultado.',
                  en: 'The rule can be read two ways, and choosing one is up to the gym. The assistant can tell the member that someone on the team will decide, without hinting at the result.',
                },
              },
              {
                id: 'refuse',
                text: {
                  es: 'Negar la pausa, porque la regla no menciona a los familiares de los socios.',
                  en: 'Refuse the pause, because the rule doesn’t mention the relatives of members.',
                },
                correct: false,
                why: {
                  es: 'Que la regla no los mencione no quiere decir que los excluya. Ese «no» también sería inventado.',
                  en: 'Not mentioning them doesn’t mean leaving them out. That “no” would be made up too.',
                },
              },
              {
                id: 'ask-own-certificate',
                text: {
                  es: 'Pedirle un certificado médico a nombre de ella, que es lo que exige la regla.',
                  en: 'Ask her for a medical certificate in her own name, which is what the rule requires.',
                },
                correct: false,
                why: {
                  es: 'La regla no dice a nombre de quién debe estar. Además, ella no está enferma y no puede conseguirlo.',
                  en: 'The rule doesn’t say whose name must be on it. She isn’t ill, either, so she can’t get one.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'complaint-or-request',
      title: {
        es: 'Quejarse no es pedir hablar con una persona',
        en: 'Complaining is not the same as asking for a person',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: '«Quiero hablar con una persona» es una petición explícita (explicit request). El asistente la cumple de inmediato, sin investigar antes la cuenta.[^ccar-f-guide] Tampoco pregunta el motivo ni ofrece primero un arreglo, aunque el problema se resuelva en un minuto.',
            en: '“I want to speak to a person” is an explicit request. The assistant honors it immediately, without investigating the account first.[^ccar-f-guide] It doesn’t ask for the reason or offer a fix first either, even if the problem would take a minute to solve.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Una queja se atiende de otra forma. El asistente reconoce la molestia y, si la solución está a su alcance, ofrece resolver el problema. Pasa el caso si el cliente insiste en que prefiere a una persona.[^ccar-f-guide] En la tabla, mire cómo cambia la respuesta según lo que escriba Griselda.',
            en: 'A complaint is handled differently. The assistant acknowledges the frustration and, if the fix is within its reach, offers to solve the problem. It escalates if the customer repeats that they’d prefer a person.[^ccar-f-guide] In the table, see how the response changes with what Griselda writes.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Cuatro mensajes que Griselda podría escribir',
            en: 'Four messages Griselda could write',
          },
          columns: [
            { es: 'Mensaje', en: 'Message' },
            { es: 'Qué hace el asistente', en: 'What the assistant does' },
          ],
          rows: [
            [
              {
                es: '«¡DOS HORAS ESPERANDO!»',
                en: '“TWO HOURS I WAITED!”',
              },
              {
                es: 'Reconoce la espera y ofrece el descuento',
                en: 'Acknowledges the wait and offers the discount',
              },
            ],
            [
              {
                es: '«Supongo que esto me lo tendrá que ver alguien»',
                en: '“I suppose someone will have to look at this”',
              },
              {
                es: 'Dice que puede aplicar el descuento ahora y pregunta si lo quiere',
                en: 'Says it can apply the discount now and asks if she wants it',
              },
            ],
            [
              {
                es: 'Después de esa oferta: «Prefiero que me atienda una persona»',
                en: 'After that offer: “I’d rather a person helped me”',
              },
              {
                es: 'Pasa el caso, sin hacer otra oferta',
                en: 'Escalates, without making another offer',
              },
            ],
            [
              {
                es: 'En su primer mensaje: «Páseme con una persona»',
                en: 'In her first message: “Put me through to a person”',
              },
              {
                es: 'Pasa el caso en ese momento',
                en: 'Escalates at that moment',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'El segundo mensaje insinúa que ella prefiere a una persona, pero no la pide. Por eso el asistente todavía puede ofrecer el arreglo. En el tercero ya la pide, y otra oferta la obligaría a repetirlo.',
            en: 'The second message hints that she would prefer a person but doesn’t ask for one, so the assistant can still offer the fix. In the third she asks, and another offer would make her say it again.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Una compañera de Gonzalo propuso un atajo: medir con [[sentiment-analysis|análisis de sentimiento]] (sentiment analysis) qué tan enojado suena cada mensaje, y pasar a una persona los más enojados. Gonzalo probó esa regla con las conversaciones de Griselda y Evaristo. Ella pasaba y él no, igual que antes. El tono dice cómo se siente el cliente. No dice si la política cubre su caso.[^ccar-f-guide]',
            en: 'A colleague of Gonzalo’s suggested a shortcut: use [[sentiment-analysis|sentiment analysis]] to measure how angry each message sounds, and escalate the angriest. Gonzalo tried that rule on Griselda’s and Evaristo’s conversations. She was escalated and he wasn’t, the same as before. Tone tells you how the customer feels. It doesn’t tell you whether the policy covers the case.[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La segunda propuesta fue que el asistente calificara su propia confianza del 1 al 10 y pasara los casos con nota baja. Esa [[self-reported-confidence|confianza declarada]] (self-reported confidence) viene del mismo modelo que le prometió a Evaristo algo que nadie había decidido. En un estudio de 2023, cinco modelos tendían a declarar más confianza de la que merecían sus respuestas.[^paper-xiong-uncertainty] La guía no considera confiable ninguna de las dos señales para saber si un caso es complejo.[^ccar-f-guide]',
            en: 'The second suggestion was to have the assistant rate its own confidence from 1 to 10, and escalate the cases with a low score. That [[self-reported-confidence|self-reported confidence]] comes from the same model that promised Evaristo something nobody had decided. In a 2023 study, five models tended to report more confidence than their answers deserved.[^paper-xiong-uncertainty] The guide considers neither signal a reliable way to tell whether a case is complex.[^ccar-f-guide]',
          },
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'La confianza tiene dos papeles en el examen',
            en: 'Confidence plays two roles in the exam',
          },
          body: {
            es: 'Para decidir si una conversación pasa a una persona, use criterios explícitos. En otras tareas, como la de revisar datos extraídos de documentos, una puntuación de confianza sí ayuda a decidir qué revisan las personas, después de calibrarla con respuestas ya comprobadas.[^ccar-f-guide]',
            en: 'To decide whether a conversation goes to a person, use explicit criteria. In other tasks, such as reviewing data extracted from documents, a confidence score does help decide what people review, once it has been calibrated against answers already checked.[^ccar-f-guide]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-complaint-and-request',
            type: 'single',
            objective: 'answer-frustration',
            prompt: {
              es: 'El primer mensaje de una clienta a una tintorería dice: «Mi abrigo volvió sin un botón. Quiero hablar con una persona». La tienda repone los botones gratis y el asistente puede programarlo. ¿Qué debería hacer?',
              en: 'A customer’s first message to a dry cleaner says: “My coat came back with a button missing. I want to speak to a person.” The shop replaces buttons for free, and the assistant can book it. What should it do?',
            },
            options: [
              {
                id: 'escalate-and-note',
                text: {
                  es: 'Pasar el caso en ese momento y anotar lo del botón en el resumen.',
                  en: 'Escalate at that moment and note the missing button in the summary.',
                },
                correct: true,
                why: {
                  es: 'Una petición explícita se cumple de inmediato, aunque el arreglo sea rápido. Con la nota, la clienta no tiene que contar otra vez lo del botón.',
                  en: 'An explicit request is honored immediately, even when the fix is quick. With the note, she doesn’t have to explain about the button again.',
                },
              },
              {
                id: 'offer-first',
                text: {
                  es: 'Ofrecerle el arreglo gratis y pasar el caso si insiste en una persona.',
                  en: 'Offer her the free repair, and escalate if she insists on a person.',
                },
                correct: false,
                why: {
                  es: 'Ese orden sirve para una queja, cuando el cliente no ha pedido a nadie. Ella ya pidió una persona en su primer mensaje, y tendría que pedirla dos veces.',
                  en: 'That order is right for a complaint, when the customer hasn’t asked for anyone. She asked for a person in her first message, and would have to ask twice.',
                },
              },
              {
                id: 'fix-then-escalate',
                text: {
                  es: 'Programar el arreglo del botón y después pasar el caso, ya resuelto.',
                  en: 'Book the button repair and then escalate the case, already settled.',
                },
                correct: false,
                why: {
                  es: 'Nadie le preguntó si quería ese arreglo, y lo que pidió queda para después. Quien la atienda puede programarlo si ella está de acuerdo.',
                  en: 'Nobody asked her if she wanted that repair, and what she did ask for is left until later. Whoever takes the case can book it if she agrees.',
                },
              },
              {
                id: 'ask-reason',
                text: {
                  es: 'Preguntarle si es por el botón, para elegir a la persona que la va a atender.',
                  en: 'Ask whether it’s about the button, to choose the right person to help her.',
                },
                correct: false,
                why: {
                  es: 'La pregunta le pone una condición a lo que pidió. Quien la atienda puede preguntarle el motivo.',
                  en: 'The question puts a condition on her request. Whoever takes the case can ask for the reason.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'same-name',
      title: {
        es: 'Si la búsqueda encuentra a dos clientas, pregunte',
        en: 'When the search finds two customers, ask',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'El martes, Lorena Campos preguntó cuándo vencía su factura. El asistente la buscó por nombre, y la herramienta devolvió dos cuentas. Compárelas línea por línea y busque un dato que sea distinto en cada una y que Lorena pueda dar.',
            en: 'On Tuesday, Lorena Campos asked when her bill was due. The assistant searched by name, and the tool returned two accounts. Compare them line by line and look for a detail that is different in each and that Lorena could give.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'Lo que devolvió la búsqueda por nombre',
            en: 'What the search by name returned',
          },
          code: {
            es: `{
  "matches": [
    {
      "customer_id": "HC-20417",
      "name": "Lorena Campos",
      "city": "Río Verde",
      "plan": "Fibra 300",
      "email": "lcampos@example.com",
      "last_contact": "2026-12-13"
    },
    {
      "customer_id": "HC-31862",
      "name": "Lorena Campos",
      "city": "Río Verde",
      "plan": "Fibra 300",
      "email": "lorena.c@example.com",
      "last_contact": "2026-03-02"
    }
  ]
}`,
            en: `{
  "matches": [
    {
      "customer_id": "HC-20417",
      "name": "Lorena Campos",
      "city": "Río Verde",
      "plan": "Fibra 300",
      "email": "lcampos@example.com",
      "last_contact": "2026-12-13"
    },
    {
      "customer_id": "HC-31862",
      "name": "Lorena Campos",
      "city": "Río Verde",
      "plan": "Fibra 300",
      "email": "lorena.c@example.com",
      "last_contact": "2026-03-02"
    }
  ]
}`,
          },
          highlight: [4, 8, 12, 16],
        },
        {
          kind: 'text',
          body: {
            es: 'La ciudad y el plan son iguales, así que preguntar por ellos no aclara nada. El número de cliente y el correo, en las líneas marcadas, sí separan las dos cuentas. Cualquiera de los dos sirve como [[identifier|identificador]] (identifier).',
            en: 'The city and the plan are the same, so asking about them clears up nothing. The customer number and the email address, on the marked lines, do separate the two accounts. Either one works as an [[identifier|identifier]].',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El asistente no preguntó. Eligió la cuenta con el contacto más reciente y le dio a una clienta la fecha de la otra. Decidir por una pista así es usar una [[heuristic|heurística]] (heuristic), y cuando falla, alguien ve o cambia los datos de otra persona.',
            en: 'The assistant didn’t ask. It chose the account with the most recent contact and gave one customer the other’s date. Deciding from a clue like that is using a [[heuristic|heuristic]], and when it is wrong, someone sees or changes another person’s data.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La guía pide que, si hay varias coincidencias (multiple matches), el asistente solicite otro identificador.[^ccar-f-guide] Conviene que el dato lo diga el cliente. Si el asistente pregunta «¿es usted la del correo `lcampos@example.com`?», ya mostró un correo que puede ser ajeno.',
            en: 'The guide says that when there are several matches, the assistant should ask for another identifier.[^ccar-f-guide] It is better if the customer supplies it. If the assistant asks “Are you the one with the email `lcampos@example.com`?”, it has already shown an address that may be someone else’s.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Si la clienta da un dato que la identifica, el caso sigue en el chat. Si no puede dar ninguno, ya no hay avance y la atiende una persona.',
            en: 'If the customer gives a detail that identifies her, the case stays in the chat. If she can’t give any, no more progress is possible and a person takes over.',
          },
        },
      ],
    },
    {
      id: 'write-the-criteria',
      title: {
        es: 'Los criterios van en el prompt del sistema, con ejemplos',
        en: 'The criteria go in the system prompt, with examples',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Gonzalo cambió la línea sobre los casos difíciles por criterios explícitos (explicit criteria) y [[few-shot|unos pocos ejemplos]] (few-shot). El bloque muestra dos de los cuatro que escribió. Mire las líneas marcadas: la regla que faltaba en el caso de Evaristo, y la decisión de cada ejemplo con su razón.',
            en: 'Gonzalo replaced the line about difficult cases with explicit criteria and a few examples, known as [[few-shot|few-shot examples]]. The block shows two of the four he wrote. Look at the marked lines: the rule that was missing in Evaristo’s case, and the decision in each example with its reason.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'Parte del prompt del sistema de Hilo Claro',
            en: 'Part of Hilo Claro’s system prompt',
          },
          code: {
            es: `Pase el caso a una persona si ocurre algo de esto:
- El cliente pide hablar con una persona. Páselo de inmediato,
  sin investigar y sin ofrecer antes una solución.
- La política no menciona lo que pide, admite dos lecturas
  o haría falta una excepción. No prometa nada.
- Dos intentos distintos no dieron resultado. Diga qué probó.

En los demás casos, resuélvalo en el chat. Si el cliente está
enojado, reconozca la molestia y ofrezca la solución. Si insiste
en que prefiere a una persona, pase el caso.

Si la búsqueda devuelve varios clientes, pida el número de
cliente o el correo. No elija usted la cuenta.

<examples>
<example>
Cliente: ¡El técnico llegó dos horas tarde! Es una burla.
Decisión: resolver. La política da un descuento por la tardanza.
</example>
<example>
Cliente: Me mudo donde ustedes no llegan. ¿Pago por irme?
Decisión: pasar el caso. La política no habla de mudanzas.
</example>
</examples>`,
            en: `Escalate the case to a person if any of these is true:
- The customer asks to speak to a person. Do it immediately,
  without investigating and without offering a fix first.
- The policy doesn't mention the request, can be read two ways,
  or would need an exception. Make no promises.
- Two different attempts have not worked. Say what you tried.

Otherwise, solve it in the chat. If the customer is angry,
acknowledge the frustration and offer the fix. If they repeat
that they prefer a person, escalate.

If the search returns several customers, ask for the customer
number or the email address. Do not choose the account yourself.

<examples>
<example>
Customer: Your technician was two hours late! What a joke.
Decision: solve. The policy gives a discount for the delay.
</example>
<example>
Customer: I'm moving where you don't reach. Do I pay to leave?
Decision: escalate. The policy says nothing about moving.
</example>
</examples>`,
          },
          highlight: [4, 5, 18, 22],
        },
        {
          kind: 'text',
          body: {
            es: 'Los dos ejemplos son los casos que el asistente había resuelto al revés. Juntos marcan el límite: el cliente enojado se queda en el chat y el tranquilo pasa a una persona. La razón escrita ayuda al modelo a decidir en casos parecidos que no están en la lista.[^ccar-f-guide] Las etiquetas `<example>` separan los ejemplos de las instrucciones.[^api-prompting-best-practices]',
            en: 'The two examples are the cases the assistant had gotten backwards. Together they mark the boundary: the angry customer stays in the chat and the calm one goes to a person. The written reason helps the model decide similar cases that aren’t on the list.[^ccar-f-guide] The `<example>` tags separate the examples from the instructions.[^api-prompting-best-practices]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Este cambio va primero porque la causa era un límite que nadie había escrito. Entrenar un clasificador (classifier) que reparta los casos antes de que lleguen al asistente exige conversaciones etiquetadas y otro sistema que mantener, cuando el prompt todavía se puede mejorar.[^ccar-f-guide] Una regla que debe cumplirse en todos los casos, como un tope de descuento, se asegura con código.[^ccar-f-guide]',
            en: 'This change comes first because the cause was a boundary nobody had written down. Training a classifier to sort the cases before they reach the assistant takes labeled conversations and one more system to maintain, when the prompt can still be improved.[^ccar-f-guide] A rule that has to hold every time, such as a cap on discounts, is enforced in code.[^ccar-f-guide]',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Del síntoma al cambio',
            en: 'From the symptom to the change',
          },
          columns: [
            { es: 'Síntoma', en: 'Symptom' },
            { es: 'Causa', en: 'Cause' },
            { es: 'Qué cambiar', en: 'What to change' },
          ],
          rows: [
            [
              {
                es: 'Pasa casos que la política resuelve y contesta otros que no cubre',
                en: 'It escalates cases the policy settles and answers others it doesn’t cover',
              },
              {
                es: 'El prompt no dice dónde está el límite',
                en: 'The prompt doesn’t say where the boundary is',
              },
              {
                es: 'Criterios explícitos con ejemplos',
                en: 'Explicit criteria with examples',
              },
            ],
            [
              {
                es: 'Promete o niega algo que la política no menciona',
                en: 'It promises or refuses something the policy doesn’t mention',
              },
              {
                es: 'Llena el vacío por su cuenta',
                en: 'It fills the gap on its own',
              },
              {
                es: 'Pasar el caso cuando falta la regla',
                en: 'Escalate when the rule is missing',
              },
            ],
            [
              {
                es: 'Hace preguntas a quien pidió hablar con una persona',
                en: 'It questions someone who has already asked for a person',
              },
              {
                es: 'Investiga antes de cumplir la petición',
                en: 'It investigates before honoring the request',
              },
              {
                es: 'Pasar el caso de inmediato',
                en: 'Escalate immediately',
              },
            ],
            [
              {
                es: 'Da los datos de otro cliente',
                en: 'It gives out another customer’s data',
              },
              {
                es: 'Eligió entre varias coincidencias',
                en: 'It chose among several matches',
              },
              {
                es: 'Pedir otro identificador',
                en: 'Ask for another identifier',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Antes de publicar el cambio, Gonzalo lo probó con las conversaciones de la semana anterior. Contó por separado los casos que el asistente pasó sin necesidad y los que debió pasar y contestó por su cuenta. Anthropic recomienda vigilar estos últimos.[^api-support-agent] En la prueba, Griselda recibió su descuento en el chat y Evaristo pasó a una persona.',
            en: 'Before publishing the change, Gonzalo tested it on the previous week’s conversations. He counted separately the cases the assistant escalated for no reason and the ones it should have escalated but answered on its own. Anthropic recommends tracking the latter.[^api-support-agent] In the test, Griselda got her discount in the chat and Evaristo went to a person.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Esa semana, alguien del equipo le confirmó a Evaristo que no pagaría. La empresa agregó a su política una regla sobre mudanzas, y la próxima persona que pregunte lo mismo tendrá la respuesta en el chat.',
            en: 'That week, someone on the team confirmed to Evaristo that he wouldn’t have to pay. The company added a rule about moving to its policy, and the next person who asks will get the answer in the chat.',
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'Un caso pasa a una persona cuando el cliente lo pide, cuando la política no lo cubre o haría falta una excepción, y cuando ya no hay avance.',
      en: 'A case goes to a person when the customer asks for one, when the policy doesn’t cover it or would need an exception, and when there is no more progress.',
    },
    {
      es: 'Una petición explícita de hablar con una persona se cumple de inmediato, sin investigar ni ofrecer antes una solución.',
      en: 'An explicit request for a person is honored immediately, without investigating or offering a fix first.',
    },
    {
      es: 'Si el cliente está enojado y la política resuelve su caso, el asistente reconoce la molestia y ofrece la solución. Pasa el caso si el cliente insiste en hablar con una persona.',
      en: 'If the customer is angry and the policy settles the case, the assistant acknowledges the frustration and offers the fix. It escalates if the customer repeats that they want a person.',
    },
    {
      es: 'Ni el enojo del cliente ni la confianza que declara el modelo indican si un caso es difícil.',
      en: 'Neither the customer’s anger nor the confidence the model reports shows whether a case is hard.',
    },
    {
      es: 'Si la búsqueda devuelve varios clientes, el asistente pide otro identificador. No elige por una pista.',
      en: 'If the search returns several customers, the assistant asks for another identifier. It doesn’t choose from a clue.',
    },
    {
      es: 'Cuando el asistente reparte mal los casos, lo primero es escribir criterios explícitos en el prompt del sistema, con unos pocos ejemplos de cada decisión.',
      en: 'When the assistant sorts cases badly, the first step is to write explicit criteria in the system prompt, with a few examples of each decision.',
    },
  ],
  terms: [
    {
      id: 'escalate',
      term: { es: 'pasar a una persona', en: 'escalate' },
      definition: {
        es: 'Dejar que una persona del equipo siga con el caso que atendía el asistente.',
        en: 'To let a person on the team carry on with a case the assistant was handling.',
      },
    },
    {
      id: 'policy-gap',
      term: { es: 'vacío en la política', en: 'policy gap' },
      definition: {
        es: 'Situación sobre la que las reglas de la empresa no dicen nada. No es un permiso ni una prohibición.',
        en: 'A situation the company’s rules say nothing about. It is neither permission nor a ban.',
      },
    },
    {
      id: 'handoff',
      term: { es: 'traspaso', en: 'handoff' },
      definition: {
        es: 'Momento en que el caso cambia de manos, con un resumen para quien lo recibe.',
        en: 'The moment a case changes hands, with a summary for whoever receives it.',
      },
    },
    {
      id: 'sentiment-analysis',
      term: { es: 'análisis de sentimiento', en: 'sentiment analysis' },
      definition: {
        es: 'Técnica que calcula si un texto suena positivo, neutro o negativo.',
        en: 'A technique that works out whether a text sounds positive, neutral or negative.',
      },
    },
    {
      id: 'self-reported-confidence',
      term: { es: 'confianza declarada', en: 'self-reported confidence' },
      definition: {
        es: 'Nota que el propio modelo le pone a su respuesta para decir qué tan seguro está.',
        en: 'A score the model itself gives its answer to say how sure it is.',
      },
    },
    {
      id: 'identifier',
      term: { es: 'identificador', en: 'identifier' },
      definition: {
        es: 'Dato que corresponde a una sola persona o cuenta, como un número de cliente.',
        en: 'A detail that belongs to only one person or account, such as a customer number.',
      },
    },
    {
      id: 'heuristic',
      term: { es: 'heurística', en: 'heuristic' },
      definition: {
        es: 'Regla práctica para decidir rápido a partir de una pista, como «la cuenta más reciente». Puede fallar.',
        en: 'A rule of thumb for deciding quickly from a clue, such as “the most recent account”. It can be wrong.',
      },
    },
    {
      id: 'few-shot',
      term: { es: 'unos pocos ejemplos', en: 'few-shot examples' },
      definition: {
        es: 'Casos resueltos que se incluyen en el prompt para mostrarle al modelo cómo decidir o qué formato usar.',
        en: 'Solved cases included in the prompt to show the model how to decide or what format to use.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-stained-shirt',
      type: 'single',
      objective: 'answer-frustration',
      prompt: {
        es: 'Una lavandería repite gratis el lavado de cualquier prenda que vuelva manchada, y su asistente puede programarlo. Un cliente escribe: «¡Otra vez la camisa con manchas! Estoy harto». ¿Qué respuesta conviene?',
        en: 'A laundry rewashes for free any item that comes back stained, and its assistant can book it. A customer writes: “Stains on my shirt again! I’m fed up.” Which response fits best?',
      },
      hint: {
        es: 'Mire si el cliente pide hablar con alguien y si la regla resuelve su problema.',
        en: 'Check whether the customer asks to speak to anyone, and whether the rule solves his problem.',
      },
      options: [
        {
          id: 'escalate-angry',
          text: {
            es: 'Pasar el caso a una persona, porque está enojado y no es la primera vez.',
            en: 'Escalate the case, because he is angry and it isn’t the first time.',
          },
          correct: false,
          why: {
            es: 'La regla ya dice qué hacer, y el enojo no cambia eso. El cliente esperaría a una persona para recibir el mismo lavado gratis.',
            en: 'The rule already says what to do, and his anger doesn’t change that. He would wait for a person to get the same free rewash.',
          },
        },
        {
          id: 'acknowledge-and-offer',
          text: {
            es: 'Reconocer la molestia y ofrecerle otro lavado, sin costo.',
            en: 'Acknowledge the frustration and offer him another wash, free.',
          },
          correct: true,
          why: {
            es: 'La política cubre el caso y el asistente puede cumplirla. Si el cliente contesta que prefiere a una persona, entonces pasa el caso.',
            en: 'The policy covers the case and the assistant can carry it out. If he answers that he’d prefer a person, then it escalates.',
          },
        },
        {
          id: 'fix-without-a-word',
          text: {
            es: 'Programar el lavado y contestarle solo con la fecha en que lo recogerán.',
            en: 'Book the rewash and reply with nothing but the date of the pickup.',
          },
          correct: false,
          why: {
            es: 'La solución es la correcta, pero la respuesta pasa por alto lo que el cliente contó. Reconocerlo toma una frase.',
            en: 'The fix is the right one, but the reply ignores what he said. Acknowledging it takes one sentence.',
          },
        },
        {
          id: 'extra-discount',
          text: {
            es: 'Ofrecerle el lavado gratis y, como disculpa, un mes sin cargo.',
            en: 'Offer him the free rewash and, by way of apology, a free month.',
          },
          correct: false,
          why: {
            es: 'El mes sin cargo no está en la política. Si el cliente pidiera una compensación así, la decidiría una persona.',
            en: 'The free month isn’t in the policy. If he asked for compensation like that, a person would decide.',
          },
        },
      ],
    },
    {
      id: 'practice-four-errands',
      type: 'single',
      objective: 'name-reasons',
      prompt: {
        es: 'Una clienta de una agencia de viajes quiere mover su vuelo, agregar una maleta, corregir un apellido y recibir la factura. Las reglas explican los cuatro trámites y el asistente tiene herramientas para hacerlos. ¿Qué conviene?',
        en: 'A travel agency’s customer wants to move her flight, add a bag, correct a surname and get the invoice. The rules explain all four tasks, and the assistant has tools to do them. What is the best choice?',
      },
      hint: {
        es: 'Compruebe si se cumple alguna de las tres razones.',
        en: 'Check whether any of the three reasons applies.',
      },
      options: [
        {
          id: 'too-complex',
          text: {
            es: 'Pasar el caso a una persona, porque cuatro trámites lo hacen complejo.',
            en: 'Escalate the case to a person, because four tasks make it complex.',
          },
          correct: false,
          why: {
            es: 'Cuatro trámites hacen un caso largo, y las reglas los cubren todos. Una persona daría los mismos pasos, después de una espera.',
            en: 'Four tasks make a long case, and the rules cover every one. A person would take the same steps, after a wait.',
          },
        },
        {
          id: 'split-with-person',
          text: {
            es: 'Hacer los dos primeros y dejarle los otros dos a una persona.',
            en: 'Do the first two and leave the other two to a person.',
          },
          correct: false,
          why: {
            es: 'Los dos últimos también tienen regla y herramienta. La clienta tendría que seguir el mismo asunto en dos lugares.',
            en: 'The last two also have a rule and a tool. She would have to follow the same matter in two places.',
          },
        },
        {
          id: 'solve-all',
          text: {
            es: 'Hacer los cuatro en el chat y confirmarle cómo quedó cada uno.',
            en: 'Do all four in the chat and confirm how each one turned out.',
          },
          correct: true,
          why: {
            es: 'Cada trámite tiene su regla y su herramienta, y nada impide avanzar. Si uno quedara fuera de las reglas, ese sí se pasaría a una persona.',
            en: 'Each task has its rule and its tool, and nothing stands in the way. If one of them fell outside the rules, that one would be escalated.',
          },
        },
        {
          id: 'four-chats',
          text: {
            es: 'Pedirle que abra una conversación por trámite, para no mezclarlos.',
            en: 'Ask her to open one conversation per task, so they don’t get mixed up.',
          },
          correct: false,
          why: {
            es: 'La clienta repetiría sus datos cuatro veces. Una sola conversación puede llevar varios trámites.',
            en: 'She would repeat her details four times. One conversation can hold several tasks.',
          },
        },
      ],
    },
    {
      id: 'practice-three-patients',
      type: 'single',
      objective: 'ask-identifier',
      prompt: {
        es: 'En una óptica, el asistente del chat busca «Ramón Vidal» y recibe tres pacientes. Su instrucción dice: «Si hay varios, use el primero de la lista». Ayer le mostró a uno la receta de otro. ¿Qué instrucción conviene en su lugar?',
        en: 'At an optician’s, the chat assistant searches for “Ramón Vidal” and gets three patients. Its instruction says: “If there are several, use the first one on the list.” Yesterday it showed one of them another’s prescription. Which instruction should replace it?',
      },
      hint: {
        es: 'Piense quién sabe con certeza cuál de los tres está escribiendo.',
        en: 'Think about who knows for certain which of the three is writing.',
      },
      options: [
        {
          id: 'next-appointment',
          text: {
            es: '«Si hay varios, use el que tenga la próxima cita más cercana».',
            en: '“If there are several, use the one whose next appointment is soonest.”',
          },
          correct: false,
          why: {
            es: 'Sigue eligiendo por una pista. La fecha de una cita no dice cuál de los tres está escribiendo.',
            en: 'It still chooses from a clue. The date of an appointment doesn’t say which of the three is writing.',
          },
        },
        {
          id: 'ask-patient-number',
          text: {
            es: '«Si hay varios, pida el número de paciente antes de abrir una ficha».',
            en: '“If there are several, ask for the patient number before opening a file.”',
          },
          correct: true,
          why: {
            es: 'El número corresponde a un solo paciente, y lo da quien escribe. La pregunta toma unos segundos y ninguna receta ajena sale a la vista.',
            en: 'The number belongs to one patient only, and the person writing supplies it. The question takes a few seconds and nobody else’s prescription is shown.',
          },
        },
        {
          id: 'show-addresses',
          text: {
            es: '«Si hay varios, muestre las tres direcciones y pregunte cuál es la suya».',
            en: '“If there are several, show the three addresses and ask which is theirs.”',
          },
          correct: false,
          why: {
            es: 'Pregunta, pero muestra las direcciones de dos desconocidos. El dato lo debe dar el paciente, sin ver los de los demás.',
            en: 'It does ask, but it reveals two strangers’ addresses. The patient should supply the detail without seeing anyone else’s.',
          },
        },
        {
          id: 'escalate-names',
          text: {
            es: '«Si hay varios, pase el caso a una persona que conozca a los pacientes».',
            en: '“If there are several, escalate to a person who knows the patients.”',
          },
          correct: false,
          why: {
            es: 'Todavía se puede avanzar con una pregunta, y una persona tendría que hacer la misma. Convendría pasar el caso si el paciente no pudiera dar ningún dato.',
            en: 'One question can still move things forward, and a person would have to ask the same one. Escalating would be right if the patient couldn’t give any detail.',
          },
        },
      ],
    },
    {
      id: 'practice-calm-failures',
      type: 'single',
      objective: 'reject-signals',
      prompt: {
        es: 'El asistente de una empresa de mudanzas inventa respuestas cuando la política no cubre la pregunta. Casi todas esas preguntas llegaron en mensajes tranquilos. El equipo propone medir el enojo y pasar a una persona los mensajes más enojados. ¿Qué pasaría?',
        en: 'A moving company’s assistant makes up answers when the policy doesn’t cover the question. Almost all of those questions came in calm messages. The team suggests measuring anger and escalating the angriest messages. What would happen?',
      },
      hint: {
        es: 'Compare el tono de los mensajes que fallaron con el de los que se detectarían.',
        en: 'Compare the tone of the messages that went wrong with the tone of the ones that would be caught.',
      },
      options: [
        {
          id: 'still-missed',
          text: {
            es: 'Casi ninguna de las preguntas sin regla pasaría, porque suenan tranquilas.',
            en: 'Hardly any question with no rule would be escalated, because they sound calm.',
          },
          correct: true,
          why: {
            es: 'El tono y la dificultad son cosas distintas. La medida no vería los mensajes tranquilos que fallan, y pasaría quejas que el asistente puede resolver.',
            en: 'Tone and difficulty are different things. The measure wouldn’t see the calm messages that go wrong, and it would escalate complaints the assistant can settle.',
          },
        },
        {
          id: 'angry-is-hard',
          text: {
            es: 'Mejoraría, porque un cliente enojado suele traer un caso más complicado.',
            en: 'It would improve, because an angry customer tends to bring a harder case.',
          },
          correct: false,
          why: {
            es: 'Aquí, los casos sin regla llegaron en mensajes tranquilos. El enojo puede venir de un retraso que la política ya resuelve.',
            en: 'Here, the cases with no rule came in calm messages. Anger can come from a delay the policy already settles.',
          },
        },
        {
          id: 'lower-threshold',
          text: {
            es: 'Funcionaría si el límite de enojo se baja hasta incluir mensajes neutros.',
            en: 'It would work if the anger threshold came down to include neutral messages.',
          },
          correct: false,
          why: {
            es: 'Con ese límite pasarían casi todos los mensajes, tengan regla o no. El asistente dejaría de resolver lo que sí puede.',
            en: 'At that threshold almost every message would be escalated, rule or no rule. The assistant would stop solving what it can solve.',
          },
        },
        {
          id: 'same-model-measures',
          text: {
            es: 'Funcionaría si el enojo lo mide el asistente, que ya leyó la conversación.',
            en: 'It would work if the assistant measured the anger, having read the conversation.',
          },
          correct: false,
          why: {
            es: 'Cambia quién mide, pero se sigue midiendo lo mismo. El enojo no dice si existe una regla para el caso.',
            en: 'It changes who does the measuring, but not what is measured. Anger doesn’t say whether there is a rule for the case.',
          },
        },
      ],
    },
    {
      id: 'practice-same-question',
      type: 'single',
      objective: 'write-criteria',
      prompt: {
        es: 'Dos visitantes le preguntaron lo mismo al asistente de un museo de trenes: si podían celebrar un cumpleaños en un vagón. A uno le contestó que sí, y al otro lo pasó a una persona. El reglamento no habla de eso. El prompt dice: «Use su buen criterio con los casos delicados». ¿Qué conviene hacer primero?',
        en: 'Two visitors asked a train museum’s assistant the same thing: whether they could hold a birthday party in one of the cars. It said yes to one and escalated the other. The museum’s rules don’t mention it. The prompt says: “Use your good judgment with delicate cases.” What should be done first?',
      },
      hint: {
        es: 'Busque qué le falta saber al asistente para decidir igual las dos veces.',
        en: 'Look for what the assistant would need to know to decide the same way both times.',
      },
      options: [
        {
          id: 'train-classifier',
          text: {
            es: 'Entrenar un clasificador que decida antes que el asistente quién atiende cada caso.',
            en: 'Train a classifier that decides who handles each case before the assistant does.',
          },
          correct: false,
          why: {
            es: 'Exige conversaciones etiquetadas y otro sistema que mantener, cuando el prompt todavía no explica nada. Se puede pensar en él si el problema sigue con buenos criterios.',
            en: 'It takes labeled conversations and one more system to maintain, when the prompt doesn’t explain anything yet. It is worth considering if the problem continues with good criteria.',
          },
        },
        {
          id: 'write-criteria',
          text: {
            es: 'Escribir que lo que el reglamento no menciona pasa a una persona, con un ejemplo.',
            en: 'Write that whatever the rules don’t mention goes to a person, with an example.',
          },
          correct: true,
          why: {
            es: 'El prompt no dice qué es un caso delicado, y el asistente lo supuso distinto cada vez. Una condición que se puede comprobar, con un ejemplo, le dice qué mirar en las dos conversaciones.',
            en: 'The prompt doesn’t say what a delicate case is, and the assistant guessed differently each time. A condition that can be checked, with an example, tells it what to look at in both conversations.',
          },
        },
        {
          id: 'louder-line',
          text: {
            es: 'Escribir la línea en mayúsculas y repetirla al final, para que pese más en el prompt.',
            en: 'Put the line in capitals and repeat it at the end, so it carries more weight.',
          },
          correct: false,
          why: {
            es: 'Más énfasis no explica qué es un caso delicado. El asistente seguiría adivinando.',
            en: 'More emphasis doesn’t explain what a delicate case is. The assistant would go on guessing.',
          },
        },
        {
          id: 'bigger-model',
          text: {
            es: 'Cambiar a un modelo más capaz, que distinga mejor cuáles son los casos delicados.',
            en: 'Move to a more capable model that is better at telling which cases are delicate.',
          },
          correct: false,
          why: {
            es: 'Otro modelo leería la misma línea y tampoco sabría qué espera el museo. Falta información en el prompt.',
            en: 'Another model would read the same line and wouldn’t know what the museum expects either. The prompt is missing information.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-no-code-arrives',
      type: 'single',
      objective: 'name-reasons',
      prompt: {
        es: 'Una clienta de una aplicación de estacionamientos no puede entrar a su cuenta. El asistente le envió un enlace al correo y después un código al teléfono. Ninguno llegó, y no tiene otra forma de ayudarla. ¿Qué debería hacer?',
        en: 'A customer of a parking app can’t get into her account. The assistant sent a link to her email and then a code to her phone. Neither arrived, and it has no other way to help her. What should it do?',
      },
      options: [
        {
          id: 'send-again',
          text: {
            es: 'Enviarle el enlace otra vez, por si el primer correo se perdió.',
            en: 'Send her the link again, in case the first email got lost.',
          },
          correct: false,
          why: {
            es: 'Es el mismo intento que ya falló. La clienta seguiría esperando un mensaje que quizá no llegue.',
            en: 'It is the same attempt that already failed. She would go on waiting for a message that may never come.',
          },
        },
        {
          id: 'come-back-tomorrow',
          text: {
            es: 'Pedirle que espere un día y que vuelva a escribir si sigue igual.',
            en: 'Ask her to wait a day and to write again if nothing has changed.',
          },
          correct: false,
          why: {
            es: 'Cierra la conversación con el problema abierto, y nadie en la empresa se entera de que los mensajes no salen.',
            en: 'It closes the conversation with the problem still open, and nobody at the company finds out that messages aren’t going out.',
          },
        },
        {
          id: 'new-account',
          text: {
            es: 'Abrirle una cuenta nueva con otro correo, para que pueda estacionar hoy.',
            en: 'Open a new account for her with another email, so she can park today.',
          },
          correct: false,
          why: {
            es: 'Sus pagos y sus datos quedarían en la cuenta vieja. Parece un avance, pero deja dos cuentas y el problema sin resolver.',
            en: 'Her payments and her data would stay in the old account. It looks like progress, but it leaves two accounts and the problem unsolved.',
          },
        },
        {
          id: 'escalate-with-attempts',
          text: {
            es: 'Pasar el caso a una persona, con los dos intentos que ya hizo.',
            en: 'Escalate the case to a person, with a note of both attempts.',
          },
          correct: true,
          why: {
            es: 'El asistente ya no puede avanzar, y esa es una de las tres razones para pasar un caso. Con los intentos en el resumen, quien lo reciba empieza por otra cosa.',
            en: 'The assistant can’t make any more progress, and that is one of the three reasons to escalate. With the attempts in the summary, whoever takes the case starts somewhere else.',
          },
        },
      ],
    },
    {
      id: 'quiz-invented-no',
      type: 'single',
      objective: 'name-reasons',
      prompt: {
        es: 'Una escuela de cocina tiene reglas para cancelar un curso y para cambiar la fecha. Una alumna preguntó si podía cederle su lugar a una amiga, y el asistente contestó que no está permitido. La directora habría dicho que sí. ¿Qué explica el error?',
        en: 'A cooking school has rules for canceling a course and for changing the date. A student asked whether she could give her place to a friend, and the assistant answered that it isn’t allowed. The director would have said yes. What explains the mistake?',
      },
      options: [
        {
          id: 'silence-as-no',
          text: {
            es: 'Tomó el silencio de las reglas como una prohibición, en vez de pasar el caso.',
            en: 'It took the rules’ silence as a ban, instead of escalating the case.',
          },
          correct: true,
          why: {
            es: 'Ninguna regla habla de ceder el lugar, así que el «no» lo inventó el asistente. Ante un vacío en la política decide una persona, que aquí era la directora.',
            en: 'No rule mentions giving a place away, so the assistant made up the “no”. When there is a policy gap a person decides, and here that was the director.',
          },
        },
        {
          id: 'cold-tone',
          text: {
            es: 'Contestó sin reconocer antes la decepción que la alumna iba a sentir.',
            en: 'It answered without first acknowledging how disappointed she would be.',
          },
          correct: false,
          why: {
            es: 'Un tono más amable habría llevado la misma respuesta inventada. El problema está en quién decidió.',
            en: 'A kinder tone would have carried the same made-up answer. The problem is who decided.',
          },
        },
        {
          id: 'nearest-rule',
          text: {
            es: 'No aplicó la regla de cambio de fecha, que es la más parecida a este caso.',
            en: 'It didn’t apply the rule on changing the date, the closest one to this case.',
          },
          correct: false,
          why: {
            es: 'Cambiar de fecha y cambiar de persona son cosas distintas. Estirar una regla parecida también es decidir por la escuela.',
            en: 'Changing the date and changing the person are different things. Stretching a similar rule is also deciding for the school.',
          },
        },
        {
          id: 'offer-cancellation',
          text: {
            es: 'No le ofreció cancelar el curso, que es un trámite que sí está en las reglas.',
            en: 'It didn’t offer to cancel the course, which is something the rules do cover.',
          },
          correct: false,
          why: {
            es: 'La alumna no quería cancelar: quería que su amiga fuera. Su pregunta seguiría sin una respuesta válida.',
            en: 'She didn’t want to cancel: she wanted her friend to go. Her question would still have no valid answer.',
          },
        },
      ],
    },
    {
      id: 'quiz-second-time',
      type: 'single',
      objective: 'answer-frustration',
      prompt: {
        es: 'Un cliente de una florería se queja de un ramo marchito. El asistente se disculpa y le ofrece otro gratis, como dice la política. El cliente contesta: «Gracias, pero prefiero que lo vea una persona». ¿Qué corresponde ahora?',
        en: 'A florist’s customer complains about a wilted bouquet. The assistant apologizes and offers him another one for free, as the policy says. He answers: “Thanks, but I’d rather a person looked at this.” What should happen now?',
      },
      options: [
        {
          id: 'better-offer',
          text: {
            es: 'Ofrecerle el reembolso, que la política también permite en estos casos.',
            en: 'Offer him the refund, which the policy also allows in cases like this.',
          },
          correct: false,
          why: {
            es: 'El cliente ya oyó una oferta y dijo qué prefiere. Otra oferta alarga la conversación que quiere dejar.',
            en: 'He has already heard one offer and said what he prefers. Another one prolongs the conversation he wants to leave.',
          },
        },
        {
          id: 'escalate-with-offer',
          text: {
            es: 'Pasar el caso, con la queja y la oferta que el cliente ya recibió.',
            en: 'Escalate the case, with the complaint and the offer he already got.',
          },
          correct: true,
          why: {
            es: 'El cliente dijo que prefiere a una persona, y con eso termina el intento de resolverlo en el chat. El resumen evita que le repitan la misma oferta sin saberlo.',
            en: 'He has said he prefers a person, and that ends the attempt to solve it in the chat. The summary keeps anyone from repeating the same offer without knowing.',
          },
        },
        {
          id: 'explain-same-result',
          text: {
            es: 'Explicarle que una persona le daría el mismo ramo y que tendría que esperar.',
            en: 'Explain that a person would give him the same bouquet and that he’d have to wait.',
          },
          correct: false,
          why: {
            es: 'Puede ser cierto, pero el cliente ya eligió. Intentar convencerlo retrasa lo que pidió.',
            en: 'It may be true, but he has already chosen. Trying to talk him out of it delays what he asked for.',
          },
        },
        {
          id: 'ask-what-failed',
          text: {
            es: 'Preguntarle qué no le gustó de la oferta, para anotarlo en el resumen.',
            en: 'Ask him what he didn’t like about the offer, to note it in the summary.',
          },
          correct: false,
          why: {
            es: 'La pregunta demora lo que ya pidió. Quien lo atienda puede hacérsela, si todavía hace falta.',
            en: 'The question delays what he has already asked for. Whoever takes the case can ask it, if it still needs asking.',
          },
        },
      ],
    },
    {
      id: 'quiz-lookups-first',
      type: 'single',
      objective: 'answer-frustration',
      prompt: {
        es: 'En una empresa de alquiler de autos, si alguien pide hablar con una persona, el asistente le solicita el contrato, consulta tres sistemas y después pasa el caso, ya completo. Muchos clientes se van antes. ¿Qué conviene cambiar?',
        en: 'At a car rental company, if someone asks for a person, the assistant requests the contract number, checks three systems and then escalates, with the case complete. Many customers leave before that. What should change?',
      },
      options: [
        {
          id: 'parallel-lookups',
          text: {
            es: 'Consultar los tres sistemas a la vez, para que la espera sea más corta.',
            en: 'Check the three systems at the same time, so that the wait is shorter.',
          },
          correct: false,
          why: {
            es: 'La espera sería menor, pero la investigación seguiría delante de la petición. Esas consultas las puede hacer quien atienda el caso.',
            en: 'The wait would be shorter, but the investigation would still come before the request. Whoever takes the case can do those checks.',
          },
        },
        {
          id: 'explain-questions',
          text: {
            es: 'Explicar para qué sirve cada dato, antes de pedírselo al cliente.',
            en: 'Explain what each detail is for before asking the customer for it.',
          },
          correct: false,
          why: {
            es: 'El cliente entendería mejor la demora, pero sería igual de larga. Para pasarlo con una persona no hace falta ninguno de esos datos.',
            en: 'Customers would understand the delay better, but it would be just as long. None of those details is needed to put them through to a person.',
          },
        },
        {
          id: 'escalate-at-once',
          text: {
            es: 'Pasar el caso apenas lo piden, con lo que ya diga la conversación.',
            en: 'Escalate as soon as they ask, with whatever the conversation already says.',
          },
          correct: true,
          why: {
            es: 'Una petición explícita se cumple sin investigar antes. La persona puede consultar los sistemas mientras atiende.',
            en: 'An explicit request is honored without investigating first. The person can check the systems while helping.',
          },
        },
        {
          id: 'offer-meanwhile',
          text: {
            es: 'Ofrecer una solución durante las consultas, para que el cliente no se vaya.',
            en: 'Offer a solution during the checks, so that the customer doesn’t leave.',
          },
          correct: false,
          why: {
            es: 'El cliente pidió hablar con una persona, y esto es otra cosa. La oferta va primero cuando el cliente se queja y no ha pedido a nadie.',
            en: 'The customer asked for a person, and this is something else. The offer comes first when a customer complains and hasn’t asked for anyone.',
          },
        },
      ],
    },
    {
      id: 'quiz-high-scores',
      type: 'single',
      objective: 'reject-signals',
      prompt: {
        es: 'El asistente de un seguro para mascotas anota su confianza del 1 al 10 y pasa a una persona los casos con menos de 6. Al mes, el equipo revisa las respuestas equivocadas, y casi todas tenían 9 o 10. ¿Qué explica mejor el resultado?',
        en: 'A pet insurance assistant writes down its confidence from 1 to 10 and escalates the cases below 6. After a month, the team reviews the wrong answers, and almost all of them had a 9 or a 10. What best explains the result?',
      },
      options: [
        {
          id: 'low-threshold',
          text: {
            es: 'El límite es bajo: con 8 en lugar de 6, esos errores habrían llegado a una persona.',
            en: 'The threshold is low: with 8 instead of 6, those mistakes would have reached a person.',
          },
          correct: false,
          why: {
            es: 'Los errores tenían 9 o 10, así que tampoco pasarían con un límite de 8. Llegarían a una persona más respuestas buenas, con 6 o 7.',
            en: 'The mistakes had a 9 or a 10, so a threshold of 8 wouldn’t catch them either. More good answers, with a 6 or a 7, would reach a person.',
          },
        },
        {
          id: 'self-graded',
          text: {
            es: 'La nota la pone el mismo modelo que se equivoca, y puede ser alta sin razón.',
            en: 'The score comes from the same model that gets it wrong, and it can be too high.',
          },
          correct: true,
          why: {
            es: 'Un modelo puede declarar mucha confianza en algo que no es cierto. Para decidir el traspaso sirven condiciones que se comprueban, como que la póliza no mencione el caso.',
            en: 'A model can report high confidence in something that isn’t true. What works for deciding a handoff is a condition that can be checked, such as the policy not mentioning the case.',
          },
        },
        {
          id: 'short-scale',
          text: {
            es: 'La escala es corta: del 1 al 100, la nota distinguiría mejor las respuestas dudosas.',
            en: 'The scale is short: from 1 to 100, the score would pick out doubtful answers better.',
          },
          correct: false,
          why: {
            es: 'Una escala más fina no hace más cierta la nota. El modelo que se dio un 9 podría darse un 93 en la misma respuesta falsa.',
            en: 'A finer scale doesn’t make the score any truer. The model that gave itself a 9 could give itself a 93 for the same false answer.',
          },
        },
        {
          id: 'asked-too-late',
          text: {
            es: 'La nota llega tarde: si se pidiera antes de responder, habría detectado los errores.',
            en: 'The score comes too late: asked for before answering, it would have caught the mistakes.',
          },
          correct: false,
          why: {
            es: 'Cambiar el momento no cambia quién pone la nota. Antes o después, es la opinión del modelo sobre sí mismo.',
            en: 'Changing the moment doesn’t change who gives the score. Before or after, it is the model’s opinion of itself.',
          },
        },
      ],
    },
    {
      id: 'quiz-which-detail',
      type: 'single',
      objective: 'ask-identifier',
      prompt: {
        es: 'Una empresa de gas tiene dos clientes llamados Fermín Duarte, en el mismo pueblo y con la misma tarifa. Cada uno tiene su número de medidor, que sale en el recibo. Uno de ellos pregunta en el chat por qué subió su último recibo. ¿Qué debería hacer el asistente?',
        en: 'A gas company has two customers called Fermín Duarte, in the same town and on the same rate. Each has his own meter number, which is printed on the bill. One of them asks in the chat why his last bill went up. What should the assistant do?',
      },
      options: [
        {
          id: 'ask-town',
          text: {
            es: 'Preguntarle en qué pueblo vive y qué tarifa tiene, para confirmar quién es.',
            en: 'Ask him which town he lives in and which rate he has, to confirm who he is.',
          },
          correct: false,
          why: {
            es: 'Los dos darían las mismas respuestas. Pedir otro dato ayuda cuando ese dato es distinto en cada cuenta.',
            en: 'Both would give the same answers. Asking for another detail helps when that detail is different in each account.',
          },
        },
        {
          id: 'bigger-increase',
          text: {
            es: 'Usar la cuenta en la que más subió el recibo, porque encaja con su pregunta.',
            en: 'Use the account whose bill went up the most, because it fits his question.',
          },
          correct: false,
          why: {
            es: 'Que encaje es una pista, y no dice quién está escribiendo. Si falla, el asistente le contaría a uno el consumo del otro.',
            en: 'That it fits is a clue, and it doesn’t say who is writing. If it is wrong, the assistant would tell one customer about the other’s usage.',
          },
        },
        {
          id: 'escalate-names',
          text: {
            es: 'Pasar el caso a una persona, que sabrá distinguir a los dos clientes.',
            en: 'Escalate to a person, who will know how to tell the two customers apart.',
          },
          correct: false,
          why: {
            es: 'Una pregunta basta para saber cuál es, y el caso sigue en el chat. Pasaría a una persona si el cliente no pudiera dar ningún dato que lo identifique.',
            en: 'One question is enough to know which one he is, and the case stays in the chat. It would go to a person if he couldn’t give any detail that identifies him.',
          },
        },
        {
          id: 'ask-meter',
          text: {
            es: 'Pedirle el número de medidor que sale en su recibo y buscar con ese dato.',
            en: 'Ask him for the meter number printed on his bill and search with that.',
          },
          correct: true,
          why: {
            es: 'Ese número es distinto en cada cuenta y el cliente lo tiene a mano. Con él queda una sola coincidencia, sin mostrarle nada de la otra cuenta.',
            en: 'That number is different in each account, and he has it at hand. It leaves a single match, without showing him anything from the other account.',
          },
        },
      ],
    },
    {
      id: 'quiz-angry-line',
      type: 'single',
      objective: 'write-criteria',
      prompt: {
        es: 'Un cine al aire libre devuelve el dinero de la entrada si la lluvia suspende la función, y su asistente puede hacerlo. Su prompt dice: «Si el cliente está enojado, páselo a una persona». Casi todos los que pasan escriben por una función suspendida. ¿Qué línea conviene poner en su lugar?',
        en: 'An open-air movie theater refunds the ticket if rain cancels a showing, and its assistant can do it. Its prompt says: “If the customer is angry, hand them to a person.” Almost everyone it hands over is writing about a canceled showing. Which line should replace that one?',
      },
      options: [
        {
          id: 'anger-scale',
          text: {
            es: '«Si el cliente está muy enojado, pase el caso. Si está un poco enojado, ofrezca lo que da la política y siga en el chat».',
            en: '“If the customer is very angry, escalate. If they are a little angry, offer what the policy gives and stay in the chat.”',
          },
          correct: false,
          why: {
            es: 'Sigue decidiendo por el tono, con dos niveles en vez de uno. Un cliente furioso esperaría a una persona para recibir el mismo reembolso.',
            en: 'It still decides by tone, with two levels instead of one. A furious customer would wait for a person to get the same refund.',
          },
        },
        {
          id: 'confidence-mix',
          text: {
            es: '«Si el cliente está enojado y su confianza es menor de 7 sobre 10, pase el caso. Si es mayor, ofrezca lo que da la política».',
            en: '“If the customer is angry and your confidence is below 7 out of 10, escalate. If it is higher, offer what the policy gives.”',
          },
          correct: false,
          why: {
            es: 'Junta dos señales poco confiables: el tono del cliente y una nota que se pone el propio modelo. Que la política cubra el caso sí se puede comprobar.',
            en: 'It joins two unreliable signals: the customer’s tone and a score the model gives itself. Whether the policy covers the case can be checked.',
          },
        },
        {
          id: 'acknowledge-and-offer',
          text: {
            es: '«Si el cliente está enojado, reconozca la molestia y ofrezca lo que da la política. Si insiste en una persona, pase el caso».',
            en: '“If the customer is angry, acknowledge the frustration and offer what the policy gives. If they insist on a person, escalate.”',
          },
          correct: true,
          why: {
            es: 'La política ya resuelve las funciones suspendidas, así que el enojo cambia el tono de la respuesta y no quién atiende. La segunda frase respeta a quien, después de la oferta, prefiere a una persona.',
            en: 'The policy already settles canceled showings, so anger changes the tone of the answer and not who handles the case. The second sentence respects anyone who still prefers a person after the offer.',
          },
        },
        {
          id: 'no-person',
          text: {
            es: '«Si el cliente está enojado, ofrezca lo que da la política y explíquele por qué no hace falta que lo atienda una persona».',
            en: '“If the customer is angry, offer what the policy gives and explain why there is no need for a person to handle the case.”',
          },
          correct: false,
          why: {
            es: 'Resuelve muchas quejas, pero discute con quien prefiere a una persona. Si el cliente insiste después de la oferta, el caso pasa.',
            en: 'It settles many complaints, but it argues with anyone who prefers a person. If the customer insists after the offer, the case is escalated.',
          },
        },
      ],
    },
    {
      id: 'quiz-which-example',
      type: 'single',
      objective: 'write-criteria',
      prompt: {
        es: 'Un albergue de montaña ya tiene criterios explícitos, y falla un solo punto. La cancelación gratis termina 48 horas antes, y el asistente a veces la concede a quien avisa tarde por una enfermedad. Las excepciones las decide la encargada. ¿Qué conviene agregar al prompt?',
        en: 'A mountain hostel already has explicit criteria, and only one point goes wrong. Free cancellation ends 48 hours before, and the assistant sometimes grants it to people who give late notice because they fell ill. The manager decides on exceptions. What should be added to the prompt?',
      },
      options: [
        {
          id: 'on-time-examples',
          text: {
            es: 'Varios ejemplos de cancelaciones hechas a tiempo, cada uno con su razón.',
            en: 'Several examples of cancellations made on time, each one with its reason.',
          },
          correct: false,
          why: {
            es: 'Esos casos ya salen bien. Los ejemplos rinden más donde el asistente duda, que es el aviso tardío.',
            en: 'Those cases already go well. Examples do more good where the assistant wavers, which is late notice.',
          },
        },
        {
          id: 'no-cancellations',
          text: {
            es: 'Una línea para que la encargada atienda todas las cancelaciones del albergue.',
            en: 'A line that sends every cancellation at the hostel to the manager.',
          },
          correct: false,
          why: {
            es: 'También le llegarían las cancelaciones a tiempo, que la política ya resuelve.',
            en: 'She would also get the cancellations made on time, which the policy already settles.',
          },
        },
        {
          id: 'doubtful-example',
          text: {
            es: 'Un ejemplo de aviso tardío por enfermedad que pasa a la encargada, con la razón.',
            en: 'An example of late notice due to illness that goes to the manager, with the reason.',
          },
          correct: true,
          why: {
            es: 'El ejemplo muestra el caso dudoso y la decisión correcta: la regla dice que no, y la excepción la decide una persona. La razón ayuda con casos parecidos, como un camino cerrado por nieve.',
            en: 'The example shows the doubtful case and the right decision: the rule says no, and a person decides on the exception. The reason helps with similar cases, such as a road closed by snow.',
          },
        },
        {
          id: 'grant-example',
          text: {
            es: 'Un ejemplo de aviso tardío por enfermedad que se concede, con la razón.',
            en: 'An example of late notice due to illness that is granted, with the reason.',
          },
          correct: false,
          why: {
            es: 'Enseñaría el mismo error que se quiere corregir. El asistente seguiría concediendo excepciones que le tocan a la encargada.',
            en: 'It would teach the very mistake that needs fixing. The assistant would keep granting exceptions that are the manager’s to decide.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-three-reasons',
      front: {
        es: '¿Cuáles son las tres razones para pasar un caso a una persona?',
        en: 'What are the three reasons to escalate a case?',
      },
      back: {
        es: 'El cliente lo pide; la política no cubre el caso o haría falta una excepción; ya no hay avance.',
        en: 'The customer asks for a person; the policy doesn’t cover the case or would need an exception; there is no more progress.',
      },
    },
    {
      id: 'card-explicit-request',
      front: {
        es: 'Un cliente pide hablar con una persona, y el arreglo tomaría un minuto. ¿Qué hace el asistente?',
        en: 'A customer asks for a person, and the fix would take a minute. What does the assistant do?',
      },
      back: {
        es: 'Pasa el caso de inmediato, sin investigar ni ofrecer antes el arreglo.',
        en: 'It escalates immediately, without investigating or offering the fix first.',
      },
    },
    {
      id: 'card-angry-customer',
      front: {
        es: 'Un cliente enojado tiene un problema que la política resuelve. ¿Qué hace el asistente?',
        en: 'An angry customer has a problem the policy settles. What does the assistant do?',
      },
      back: {
        es: 'Reconoce la molestia y ofrece la solución. Pasa el caso si el cliente insiste en hablar con una persona.',
        en: 'It acknowledges the frustration and offers the fix. It escalates if the customer repeats that they want a person.',
      },
    },
    {
      id: 'card-sentiment',
      front: {
        es: '¿Por qué el análisis de sentimiento no sirve para decidir el traspaso?',
        en: 'Why doesn’t sentiment analysis work for deciding a handoff?',
      },
      back: {
        es: 'Mide cómo se siente el cliente. No dice si la política cubre su caso.',
        en: 'It measures how the customer feels. It doesn’t say whether the policy covers the case.',
      },
    },
    {
      id: 'card-confidence',
      front: {
        es: '¿Por qué no basta la confianza que declara el modelo?',
        en: 'Why isn’t the model’s self-reported confidence enough?',
      },
      back: {
        es: 'La pone el mismo modelo que puede equivocarse, y puede ser alta en una respuesta falsa.',
        en: 'It comes from the same model that can be wrong, and it can be high for a false answer.',
      },
    },
    {
      id: 'card-two-matches',
      front: {
        es: 'La búsqueda devuelve dos clientes con el mismo nombre. ¿Qué sigue?',
        en: 'The search returns two customers with the same name. What comes next?',
      },
      back: {
        es: 'Pedirle al cliente un dato que sea distinto en cada cuenta, como el número de cliente.',
        en: 'Ask the customer for a detail that is different in each account, such as the customer number.',
      },
    },
    {
      id: 'card-policy-gap',
      front: {
        es: 'La política no menciona lo que pide el cliente. ¿Qué hace el asistente?',
        en: 'The policy doesn’t mention what the customer asks for. What does the assistant do?',
      },
      back: {
        es: 'Pasa el caso y dice qué regla falta. Un sí o un no serían una regla inventada.',
        en: 'It escalates and says which rule is missing. A yes or a no would be a made-up rule.',
      },
    },
    {
      id: 'card-prompt-first',
      front: {
        es: '¿Por qué se escriben criterios en el prompt antes de entrenar un clasificador?',
        en: 'Why write criteria in the prompt before training a classifier?',
      },
      back: {
        es: 'Corrigen la causa, que es un límite sin escribir. El clasificador exige casos etiquetados y otro sistema que mantener.',
        en: 'They fix the cause, which is an unwritten boundary. A classifier takes labeled cases and one more system to maintain.',
      },
    },
  ],
}
