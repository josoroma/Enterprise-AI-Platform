import type { Lesson } from '@/lib/content/schema'

const TODAYS_ERROR = `{
  "content": [
    {
      "type": "text",
      "text": "Operation failed"
    }
  ],
  "isError": true
}`

const BUSINESS_ERROR = {
  es: `const twoNights = {
  errorCategory: 'business',
  isRetryable: false,
  message:
    'En temporada alta, mínimo dos noches. Ofrezca sábado y domingo.',
  customerMessage:
    'En temporada alta reservamos dos noches como mínimo.',
}

return {
  content: [{ type: 'text', text: JSON.stringify(twoNights) }],
  isError: true,
}`,
  en: `const twoNights = {
  errorCategory: 'business',
  isRetryable: false,
  message:
    'High season: two-night minimum. Offer Saturday and Sunday.',
  customerMessage:
    'In high season we have a two-night minimum.',
}

return {
  content: [{ type: 'text', text: JSON.stringify(twoNights) }],
  isError: true,
}`,
}

const EMPTY_AND_FAILED = {
  es: `// 14 de febrero: la búsqueda terminó
// y no hay cuartos libres
const nothingFree = { rooms: [] }
return {
  content: [{ type: 'text', text: JSON.stringify(nothingFree) }],
}

// Viernes: el sistema no contestó
// y no se sabe si hay cuartos
const timedOut = {
  errorCategory: 'transient',
  isRetryable: true,
  message:
    'El sistema no contestó. Espere 5 segundos y repita una vez.',
}
return {
  content: [{ type: 'text', text: JSON.stringify(timedOut) }],
  isError: true,
}`,
  en: `// February 14: the search finished
// and no rooms are free
const nothingFree = { rooms: [] }
return {
  content: [{ type: 'text', text: JSON.stringify(nothingFree) }],
}

// Friday: the system didn’t answer,
// so nobody knows about rooms
const timedOut = {
  errorCategory: 'transient',
  isRetryable: true,
  message:
    'The system didn’t answer. Wait 5 seconds and try once more.',
}
return {
  content: [{ type: 'text', text: JSON.stringify(timedOut) }],
  isError: true,
}`,
}

export const TOOL_ERRORS: Lesson = {
  id: 'tool-errors',
  title: {
    es: 'Un buen error le dice al agente qué hacer',
    en: 'A good error tells the agent what to do',
  },
  summary: {
    es: 'El asistente de unos hoteles contesta «problema técnico» a todo lo que sale mal. Al terminar sabrá escribir un error que le diga al agente si conviene repetir, corregir, explicar una regla o llamar a una persona, y sabrá cuándo no hay ningún error.',
    en: 'A hotel assistant answers “technical problem” to everything that goes wrong. By the end you’ll be able to write an error that tells the agent whether to repeat the call, correct it, explain a rule or bring in a person, and you’ll know when there is no error at all.',
  },
  minutes: 32,
  reviewed: '2026-12-16',
  objectives: [
    {
      id: 'explain-uniform',
      text: {
        es: 'Explicar por qué un mensaje igual para todos los errores deja al agente sin saber cómo recuperarse.',
        en: 'Explain why one message for every error leaves the agent not knowing how to recover.',
      },
      tasks: ['2.2'],
      sections: ['one-message-for-all', 'four-kinds'],
    },
    {
      id: 'classify-errors',
      text: {
        es: 'Distinguir un error pasajero, uno de validación, uno de negocio y uno de permiso, y decir qué hace el agente con cada uno.',
        en: 'Tell apart a transient, a validation, a business and a permission error, and say what the agent does with each.',
      },
      tasks: ['2.2'],
      sections: ['four-kinds', 'solve-it-nearby'],
    },
    {
      id: 'write-error',
      text: {
        es: 'Escribir un error que lleve la marca, la clase, si admite reintento y una explicación que les sirva al agente y al cliente.',
        en: 'Write an error with its flag, its category, whether a retry can help, and an explanation the agent and the customer can use.',
      },
      tasks: ['2.2'],
      sections: ['flag-kind-explanation'],
    },
    {
      id: 'empty-or-error',
      text: {
        es: 'Distinguir una búsqueda que no encontró nada de una que no se pudo hacer, y devolver cada una como corresponde.',
        en: 'Tell a search that found nothing from one that couldn’t run, and return each one the right way.',
      },
      tasks: ['2.2'],
      sections: ['nothing-found'],
    },
    {
      id: 'recover-nearby',
      text: {
        es: 'Decidir qué errores resuelve un subagente por su cuenta y qué le informa al coordinador sobre los demás.',
        en: 'Decide which errors a subagent solves on its own and what it tells the coordinator about the rest.',
      },
      tasks: ['2.2'],
      sections: ['solve-it-nearby'],
    },
  ],
  sections: [
    {
      id: 'one-message-for-all',
      title: {
        es: '«Operation failed» no dice qué hacer',
        en: '“Operation failed” doesn’t say what to do',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Lidia administra cuatro hoteles pequeños, y un asistente contesta los mensajes de los huéspedes. El lunes lee lo que escribió el fin de semana. Un señor quería un cuarto solo para el sábado. El asistente le respondió: «Tenemos un problema técnico. Intente más tarde». El señor no volvió a escribir.',
            en: 'Lidia runs four small hotels, and an assistant answers the guests’ messages. On Monday she reads what it wrote over the weekend. A man wanted a room for Saturday only. The assistant told him, “We’re having a technical problem. Please try later.” He didn’t write again.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Ese día no hubo ningún problema técnico. En temporada alta, los hoteles piden dos noches como mínimo. La herramienta que busca cuartos, `search_rooms`, conoce esa regla y rechazó la búsqueda. Esto fue todo lo que le contestó al asistente:',
            en: 'There was no technical problem that day. In high season, the hotels ask for a minimum of two nights. The tool that searches for rooms, `search_rooms`, knows that rule and turned the search down. This is all it told the assistant:',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'La respuesta de search_rooms, igual para cualquier problema',
            en: 'What search_rooms answers, whatever the problem is',
          },
          code: { es: TODAYS_ERROR, en: TODAYS_ERROR },
          highlight: [5, 8],
        },
        {
          kind: 'text',
          body: {
            es: '`search_rooms` está en un servidor MCP (Model Context Protocol), un programa que ofrece herramientas a las aplicaciones con un protocolo común. En ese protocolo, `isError: true` es la [[error-flag|marca de error]] (error flag): avisa que la llamada falló. Si falta, la llamada cuenta como exitosa.[^mcp-spec-schema]',
            en: '`search_rooms` is on an MCP (Model Context Protocol) server, a program that offers tools to applications through a common protocol. In that protocol, `isError: true` is the [[error-flag|error flag]] (marca de error): it says that the call failed. If it is missing, the call counts as successful.[^mcp-spec-schema]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El asistente es un agente: Claude pide una herramienta, lee lo que devuelve y decide el paso siguiente. Aquí supo que algo había fallado, y nada más. Repitió la búsqueda tres veces, leyó tres veces lo mismo y se rindió. Con un mensaje uniforme (uniform error response), el agente no puede elegir bien cómo recuperarse.[^ccar-f-guide]',
            en: 'The assistant is an agent: Claude asks for a tool, reads what comes back and decides the next step. Here it knew that something had failed, and nothing else. It repeated the search three times, read the same thing three times and gave up. With a uniform error response (mensaje uniforme), the agent can’t choose well how to recover.[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Lidia encontró cinco situaciones distintas detrás de ese mensaje. Para distinguirlas, el error puede llevar tres datos más. `errorCategory` dice qué clase de problema es. `isRetryable` dice si sirve repetir la misma llamada. `message` cuenta qué pasó y qué sigue.',
            en: 'Lidia found five different situations behind that message. To tell them apart, the error can carry three more facts. `errorCategory` says what kind of problem it is. `isRetryable` says whether the same call is worth repeating. `message` says what happened and what to do next.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En el laboratorio, usted escribe la respuesta de la herramienta para cada situación. Agregue los datos de uno en uno y mire qué caminos se le cierran al agente y qué termina leyendo el huésped. En el primer caso, apague también `isError` y lea qué pasa cuando nadie avisa de la falla. Uno de los cinco casos no es un error. Encuéntrelo.',
            en: 'In the lab, you write the tool’s answer for each situation. Add the facts one at a time, and watch which roads close for the agent and what the guest ends up reading. In the first case, also turn off `isError` and read what happens when nobody mentions the failure. One of the five cases is not an error. Find it.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'error-report',
            from: 'tool',
            sender: 'search_rooms',
            flag: {
              name: 'isError',
              on: 'true',
              move: 'go-on',
            },
            fields: [
              {
                kind: 'choice',
                id: 'category',
                name: 'errorCategory',
                asks: {
                  es: '¿Qué clase de problema es?',
                  en: 'What kind of problem is it?',
                },
                options: [
                  {
                    id: 'transient',
                    code: 'transient',
                    means: {
                      es: 'Algo pasajero, que puede arreglarse solo',
                      en: 'Something temporary that may clear up by itself',
                    },
                    closes: ['fix', 'explain'],
                  },
                  {
                    id: 'validation',
                    code: 'validation',
                    means: {
                      es: 'Un dato de la llamada no sirve',
                      en: 'Something in the input is wrong',
                    },
                    closes: ['explain', 'hand-over'],
                  },
                  {
                    id: 'business',
                    code: 'business',
                    means: {
                      es: 'Una regla del hotel no lo permite',
                      en: 'A hotel rule does not allow it',
                    },
                    closes: ['fix', 'hand-over'],
                  },
                  {
                    id: 'permission',
                    code: 'permission',
                    means: {
                      es: 'A la herramienta le falta acceso',
                      en: 'The tool does not have access',
                    },
                    closes: ['fix', 'explain'],
                  },
                ],
              },
              {
                kind: 'choice',
                id: 'retryable',
                name: 'isRetryable',
                asks: {
                  es: '¿Sirve repetir la misma llamada?',
                  en: 'Is the same call worth repeating?',
                },
                options: [
                  {
                    id: 'yes',
                    code: 'true',
                    means: {
                      es: 'Sí, la misma llamada puede funcionar',
                      en: 'Yes, the same call may work',
                    },
                    closes: ['fix', 'explain', 'hand-over'],
                  },
                  {
                    id: 'no',
                    code: 'false',
                    means: {
                      es: 'No, la misma llamada fallará otra vez',
                      en: 'No, the same call will fail again',
                    },
                    closes: ['retry'],
                  },
                ],
              },
              {
                kind: 'text',
                id: 'message',
                name: 'message',
                without: 'Operation failed',
                asks: {
                  es: '¿Qué pasó y qué sigue?',
                  en: 'What happened, and what’s next?',
                },
                closes: [],
              },
            ],
            detail: 'message',
            moves: [
              {
                id: 'go-on',
                icon: 'accept',
                label: {
                  es: 'Da la llamada por buena',
                  en: 'Takes it as a success',
                },
              },
              {
                id: 'retry',
                icon: 'repeat',
                label: {
                  es: 'Repite la misma llamada',
                  en: 'Repeats the same call',
                },
                tries: 3,
              },
              {
                id: 'fix',
                icon: 'edit',
                label: {
                  es: 'Corrige un dato y llama',
                  en: 'Corrects the input',
                },
              },
              {
                id: 'explain',
                icon: 'explain',
                label: {
                  es: 'Explica una regla',
                  en: 'Explains a rule',
                },
              },
              {
                id: 'hand-over',
                icon: 'person',
                label: {
                  es: 'Lo pasa a una persona',
                  en: 'Hands it to a person',
                },
              },
            ],
            reader: {
              es: 'El huésped lee',
              en: 'The guest reads',
            },
            cases: [
              {
                id: 'date',
                happened: {
                  es: 'El agente escribió la fecha como «7 de marzo», y la herramienta solo entiende «2027-03-07».',
                  en: 'The agent wrote the date as “March 7”, and the tool only understands “2027-03-07”.',
                },
                right: 'fix',
                truth: {
                  category: 'validation',
                  retryable: 'no',
                },
                plain: '{"rooms": []}',
                texts: {
                  message: {
                    es: 'La fecha va como AAAA-MM-DD, por ejemplo 2027-03-07. Corríjala y llame otra vez.',
                    en: 'Write the date as YYYY-MM-DD, such as 2027-03-07. Correct it and call again.',
                  },
                },
                ends: {
                  'go-on': {
                    says: {
                      es: 'El 7 de marzo no hay cuartos.',
                      en: 'There are no rooms on March 7.',
                    },
                    why: {
                      es: 'La herramienta nunca buscó, porque no entendió la fecha. Había dos cuartos libres.',
                      en: 'The tool never searched, because it did not understand the date. Two rooms were free.',
                    },
                  },
                  retry: {
                    says: {
                      es: 'Tenemos un problema técnico. Intente más tarde.',
                      en: 'We’re having a technical problem. Please try later.',
                    },
                    why: {
                      es: 'Manda «7 de marzo» tres veces, y las tres fallan por lo mismo.',
                      en: 'It sends “March 7” three times, and all three fail for the same reason.',
                    },
                  },
                  fix: {
                    says: {
                      es: 'El 7 de marzo hay dos cuartos libres.',
                      en: 'Two rooms are free on March 7.',
                    },
                    why: {
                      es: 'Escribe la fecha como 2027-03-07, llama otra vez y la búsqueda funciona.',
                      en: 'It writes the date as 2027-03-07, calls again, and the search works.',
                    },
                  },
                  explain: {
                    says: {
                      es: 'Nuestras reglas no permiten esa fecha.',
                      en: 'Our rules don’t allow that date.',
                    },
                    why: {
                      es: 'Ninguna regla lo impedía. La fecha estaba mal escrita.',
                      en: 'No rule was in the way. The date was in the wrong format.',
                    },
                  },
                  'hand-over': {
                    says: {
                      es: 'Lo paso con recepción.',
                      en: 'Let me connect you with the front desk.',
                    },
                    why: {
                      es: 'Ocupa a una persona con una fecha que el agente podía corregir.',
                      en: 'It takes up a person’s time with a date the agent could correct.',
                    },
                  },
                },
                vague: {
                  says: {
                    es: '¿Me repite todos sus datos, por favor?',
                    en: 'Could you give me all your details again, please?',
                  },
                  why: {
                    es: 'Sabe que un dato está mal, pero no cuál, y los pide todos otra vez.',
                    en: 'It knows that something in the input is wrong but not what, so it asks for everything again.',
                  },
                },
              },
              {
                id: 'timeout',
                happened: {
                  es: 'El sistema de reservas tardó más de 10 segundos, y la búsqueda se cortó.',
                  en: 'The booking system took more than 10 seconds, and the search was cut off.',
                },
                right: 'retry',
                truth: {
                  category: 'transient',
                  retryable: 'yes',
                },
                plain: '{"rooms": []}',
                texts: {
                  message: {
                    es: 'El sistema de reservas no contestó. Espere 5 segundos y repita una vez.',
                    en: 'The booking system did not answer. Wait 5 seconds and try once more.',
                  },
                },
                ends: {
                  'go-on': {
                    says: {
                      es: 'No nos quedan cuartos para el viernes.',
                      en: 'We have no rooms left for Friday.',
                    },
                    why: {
                      es: 'Sin la marca de error, la lista vacía parece una respuesta. Había tres cuartos libres.',
                      en: 'Without the error mark, the empty list looks like an answer. Three rooms were free.',
                    },
                  },
                  retry: {
                    says: {
                      es: 'El viernes hay un cuarto doble por 64 dólares.',
                      en: 'There’s a double room on Friday for $64.',
                    },
                    why: {
                      es: 'Espera 5 segundos, repite la búsqueda una vez y el sistema contesta.',
                      en: 'It waits 5 seconds, repeats the search once, and the system answers.',
                    },
                  },
                  fix: {
                    says: {
                      es: '¿Le sirve el sábado? El viernes no pude buscarlo.',
                      en: 'Would Saturday work? I couldn’t search for Friday.',
                    },
                    why: {
                      es: 'Cambia una fecha que estaba bien escrita.',
                      en: 'It changes a date that was correct.',
                    },
                  },
                  explain: {
                    says: {
                      es: 'Nuestras reglas no permiten esa reserva.',
                      en: 'Our rules don’t allow that booking.',
                    },
                    why: {
                      es: 'Le habla al huésped de una regla que no existe.',
                      en: 'It tells the guest about a rule that does not exist.',
                    },
                  },
                  'hand-over': {
                    says: {
                      es: 'Una persona le escribirá mañana.',
                      en: 'Someone will write to you tomorrow.',
                    },
                    why: {
                      es: 'El huésped espera hasta mañana por algo que se arreglaba en 5 segundos.',
                      en: 'The guest waits until tomorrow for something 5 seconds would have solved.',
                    },
                  },
                },
                vague: {
                  says: {
                    es: 'Tenemos un problema técnico. Intente más tarde.',
                    en: 'We’re having a technical problem. Please try later.',
                  },
                  why: {
                    es: 'Repite tres veces seguidas, sin esperar, y el sistema todavía no contesta.',
                    en: 'It repeats three times in a row without waiting, and the system still does not answer.',
                  },
                },
              },
              {
                id: 'two-nights',
                happened: {
                  es: 'El huésped quiere solo el sábado, y en temporada alta el hotel exige dos noches.',
                  en: 'The guest wants only Saturday, and in high season the hotel requires two nights.',
                },
                right: 'explain',
                truth: {
                  category: 'business',
                  retryable: 'no',
                },
                plain: '{"rooms": []}',
                texts: {
                  message: {
                    es: 'En temporada alta son dos noches como mínimo. Dígaselo y ofrezca sábado y domingo.',
                    en: 'High season has a two-night minimum. Tell the guest and offer Saturday and Sunday.',
                  },
                },
                ends: {
                  'go-on': {
                    says: {
                      es: 'El sábado no quedan cuartos.',
                      en: 'There are no rooms left on Saturday.',
                    },
                    why: {
                      es: 'Sí quedaban. El huésped se va sin saber que podía reservar dos noches.',
                      en: 'There were rooms. The guest leaves without knowing that two nights were possible.',
                    },
                  },
                  retry: {
                    says: {
                      es: 'Tenemos un problema técnico. Intente más tarde.',
                      en: 'We’re having a technical problem. Please try later.',
                    },
                    why: {
                      es: 'Pide lo mismo tres veces. La regla no cambia por insistir.',
                      en: 'It asks for the same thing three times. The rule does not change.',
                    },
                  },
                  fix: {
                    says: {
                      es: 'Listo, le aparté sábado y domingo.',
                      en: 'Done. I’m holding Saturday and Sunday for you.',
                    },
                    why: {
                      es: 'Cambia la reserva sin preguntar y le aparta una noche que no pidió.',
                      en: 'It changes the booking without asking and holds a night the guest did not want.',
                    },
                  },
                  explain: {
                    says: {
                      es: 'En temporada alta reservamos dos noches como mínimo. ¿Le sirve sábado y domingo?',
                      en: 'In high season we have a two-night minimum. Would Saturday and Sunday work?',
                    },
                    why: {
                      es: 'No repite la llamada. Explica la regla y ofrece lo que sí se puede.',
                      en: 'It does not repeat the call. It explains the rule and offers what is possible.',
                    },
                  },
                  'hand-over': {
                    says: {
                      es: 'Una persona revisará su caso.',
                      en: 'Someone will look into your case.',
                    },
                    why: {
                      es: 'La regla es clara, y el agente podía explicarla en el momento.',
                      en: 'The rule is clear, and the agent could have explained it right away.',
                    },
                  },
                },
                vague: {
                  says: {
                    es: 'No podemos reservarle esa noche.',
                    en: 'We can’t book that night for you.',
                  },
                  why: {
                    es: 'Dice que no, sin saber por qué ni qué ofrecer.',
                    en: 'It says no without knowing why or what to offer.',
                  },
                },
              },
              {
                id: 'island',
                happened: {
                  es: 'El hotel de la isla lleva sus reservas en otro sistema, y la herramienta no tiene acceso.',
                  en: 'The island hotel keeps its bookings in another system, and the tool has no access to it.',
                },
                right: 'hand-over',
                truth: {
                  category: 'permission',
                  retryable: 'no',
                },
                plain: '{"rooms": []}',
                texts: {
                  message: {
                    es: 'Sin acceso a las reservas del hotel de la isla. Pase el caso a su recepción.',
                    en: 'No access to the island hotel’s bookings. Pass the case to its front desk.',
                  },
                },
                ends: {
                  'go-on': {
                    says: {
                      es: 'El hotel de la isla está lleno.',
                      en: 'The island hotel is full.',
                    },
                    why: {
                      es: 'La herramienta no pudo mirar, y el agente lo cuenta como un hotel sin cuartos.',
                      en: 'The tool could not look, and the agent reports it as a hotel with no rooms.',
                    },
                  },
                  retry: {
                    says: {
                      es: 'Tenemos un problema técnico. Intente más tarde.',
                      en: 'We’re having a technical problem. Please try later.',
                    },
                    why: {
                      es: 'Pregunta tres veces a un sistema que siempre le negará el acceso.',
                      en: 'It asks three times, and the system will always deny access.',
                    },
                  },
                  fix: {
                    says: {
                      es: 'Le busqué un cuarto en otro de nuestros hoteles.',
                      en: 'I looked for a room at another of our hotels.',
                    },
                    why: {
                      es: 'Cambia el hotel que pidió el huésped, y ese dato estaba bien.',
                      en: 'It changes the hotel the guest asked for, and that part was correct.',
                    },
                  },
                  explain: {
                    says: {
                      es: 'No aceptamos reservas en ese hotel.',
                      en: 'We don’t take bookings for that hotel.',
                    },
                    why: {
                      es: 'Sí las aceptan. Lo que falta es el acceso de la herramienta.',
                      en: 'They do take them. What is missing is the tool’s access.',
                    },
                  },
                  'hand-over': {
                    says: {
                      es: 'La recepción del hotel de la isla le confirma hoy mismo.',
                      en: 'The island hotel’s front desk will confirm today.',
                    },
                    why: {
                      es: 'El caso llega a quien sí puede ver esas reservas.',
                      en: 'The case reaches someone who can see those bookings.',
                    },
                  },
                },
                vague: {
                  says: {
                    es: 'Lo paso con una persona.',
                    en: 'Let me connect you with someone.',
                  },
                  why: {
                    es: 'Sabe que necesita a una persona, pero no a cuál, y el caso llega a otra oficina.',
                    en: 'It knows it needs a person but not which one, so the case goes to another office.',
                  },
                },
              },
              {
                id: 'full',
                happened: {
                  es: 'La búsqueda funcionó bien. El 14 de febrero no queda ningún cuarto libre.',
                  en: 'The search worked fine. No rooms are free on February 14.',
                },
                right: 'go-on',
                truth: {},
                plain: '{"rooms": []}',
                texts: {
                  message: {
                    es: 'No hay cuartos libres el 14 de febrero.',
                    en: 'No rooms are free on February 14.',
                  },
                },
                ends: {
                  'go-on': {
                    says: {
                      es: 'El 14 ya no quedan cuartos. ¿Busco el 13 o el 15?',
                      en: 'We’re full on the 14th. Shall I look at the 13th or the 15th?',
                    },
                    why: {
                      es: 'Una lista vacía es una respuesta. El agente la da por buena y ofrece otra fecha.',
                      en: 'An empty list is an answer. The agent takes it as good and offers another date.',
                    },
                  },
                  retry: {
                    says: {
                      es: 'Tenemos un problema técnico. Intente más tarde.',
                      en: 'We’re having a technical problem. Please try later.',
                    },
                    why: {
                      es: 'Repite una búsqueda que funcionó y se disculpa por una falla que no hubo.',
                      en: 'It repeats a search that worked and apologizes for a failure that never happened.',
                    },
                  },
                  fix: {
                    says: {
                      es: 'Le busqué en marzo, y sí hay.',
                      en: 'I looked in March instead, and there are rooms.',
                    },
                    why: {
                      es: 'La fecha estaba bien. El agente cambió lo que pidió el huésped.',
                      en: 'The date was correct. The agent changed what the guest asked for.',
                    },
                  },
                  explain: {
                    says: {
                      es: 'Nuestras reglas no permiten reservar ese día.',
                      en: 'Our rules don’t allow bookings that day.',
                    },
                    why: {
                      es: 'Ninguna regla lo impide. El hotel está lleno.',
                      en: 'No rule is in the way. The hotel is full.',
                    },
                  },
                  'hand-over': {
                    says: {
                      es: 'Una persona revisará la falla.',
                      en: 'Someone will look into the failure.',
                    },
                    why: {
                      es: 'Manda a revisar una herramienta que funcionó bien.',
                      en: 'It sends someone to check a tool that worked fine.',
                    },
                  },
                },
              },
            ],
            finding: {
              es: 'Cada campo le respondió una pregunta al agente: si la llamada falló, qué clase de problema es, si sirve repetir y qué sigue. La lista vacía no era una falla, y llegó sin isError.',
              en: 'Each field answered one of the agent’s questions: whether the call failed, what kind of problem it is, whether to repeat it and what’s next. The empty list was not a failure, so it came without isError.',
            },
            note: {
              es: 'De estos campos, solo isError es parte de MCP. Los otros son una convención y viajan como texto dentro del resultado.',
              en: 'Of these fields, only isError is part of MCP. The others are a convention and travel as text inside the result.',
            },
          },
        },
      ],
    },
    {
      id: 'four-kinds',
      title: {
        es: 'La clase de error decide el paso siguiente',
        en: 'The kind of error decides the next step',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'El agente del laboratorio sigue una regla fija: si nada se lo impide, repite. Claude es menos rígido y a veces acierta con un mensaje pobre, pero lo que el mensaje calla lo tiene que adivinar.',
            en: 'The agent in the lab follows a fixed rule: if nothing stops it, it repeats. Claude is less rigid and sometimes gets it right with a poor message, but it has to guess whatever the message leaves out.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En los dos primeros casos del laboratorio la llamada falla, y solo en uno conviene repetirla. Un sistema que no contestó puede contestar 5 segundos después. «7 de marzo» falla hoy y falla mañana, porque la herramienta espera `2027-03-07`.',
            en: 'In the first two cases in the lab the call fails, and only one of them is worth repeating. A system that didn’t answer may answer 5 seconds later. “March 7” fails today and fails tomorrow, because the tool expects `2027-03-07`.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La guía del examen distingue cuatro clases de error (error categories).[^ccar-f-guide] Lidia anotó qué debe hacer su agente con cada una.',
            en: 'The exam guide describes four kinds of error, or error categories (clases de error).[^ccar-f-guide] Lidia wrote down what her agent should do with each.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Las cuatro clases de error en los hoteles de Lidia',
            en: 'The four kinds of error at Lidia’s hotels',
          },
          columns: [
            { es: 'Clase', en: 'Kind' },
            { es: 'Qué pasó', en: 'What happened' },
            { es: 'Qué hace el agente', en: 'What the agent does' },
          ],
          rows: [
            [
              {
                es: '[[transient-error|Pasajero]] (transient)',
                en: '[[transient-error|Transient]] (pasajero)',
              },
              {
                es: 'El sistema de reservas tardó demasiado (timeout) o estaba caído (service unavailable)',
                en: 'The booking system took too long (timeout) or was down (service unavailable)',
              },
              {
                es: 'Espera y repite la misma llamada, con un límite',
                en: 'Waits and repeats the same call, up to a limit',
              },
            ],
            [
              {
                es: '[[validation-error|De validación]] (validation)',
                en: '[[validation-error|Validation]] (de validación)',
              },
              {
                es: 'La fecha llegó en un formato que la herramienta no lee (invalid input)',
                en: 'The date came in a format the tool can’t read (invalid input)',
              },
              {
                es: 'Corrige el dato y llama otra vez',
                en: 'Corrects the input and calls again',
              },
            ],
            [
              {
                es: '[[business-error|De negocio]] (business)',
                en: '[[business-error|Business]] (de negocio)',
              },
              {
                es: 'Pidieron una noche, y la regla del hotel exige dos (policy violation)',
                en: 'The guest wanted one night, and the hotel’s rule requires two (policy violation)',
              },
              {
                es: 'No repite. Explica la regla y ofrece lo que sí se puede',
                en: 'Doesn’t repeat. Explains the rule and offers what is possible',
              },
            ],
            [
              {
                es: '[[permission-error|De permiso]] (permission)',
                en: '[[permission-error|Permission]] (de permiso)',
              },
              {
                es: 'La herramienta no tiene acceso a las reservas de la isla',
                en: 'The tool has no access to the island hotel’s bookings',
              },
              {
                es: 'No repite. Pasa el caso a quien sí tiene acceso',
                en: 'Doesn’t repeat. Hands the case to someone with access',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Un error [[retryable|admite reintento]] (retryable) cuando la misma llamada, sin cambiarle nada, puede funcionar más tarde. Por eso la fecha mal escrita lleva `isRetryable: false`. El agente vuelve a llamar, pero con otra fecha. Saberlo de antemano evita reintentos inútiles.[^ccar-f-guide]',
            en: 'An error is [[retryable|retryable]] (admite reintento) when the same call, with nothing changed, may work later. That is why the date in the wrong format has `isRetryable: false`. The agent does call again, but with another date. Knowing this in advance avoids wasted retries.[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Las dos últimas clases se confunden, porque en ambas la respuesta es no. En el error de negocio, la herramienta pudo mirar y una regla de la empresa lo impide. El agente puede explicarla en el momento. En el de permiso, la herramienta no pudo entrar. Hace falta alguien con acceso.',
            en: 'The last two kinds get mixed up, because the answer is no in both. With a business error, the tool was able to look, and a company rule says no. The agent can explain it right away. With a permission error, the tool couldn’t get in. It takes someone with access.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-rule-or-access',
            type: 'single',
            objective: 'classify-errors',
            prompt: {
              es: 'Una escuela de buceo exige un certificado avanzado para bajar a 30 metros. Un alumno sin ese certificado pide una inmersión a esa profundidad. La herramienta `book_dive` ve el calendario y el perfil del alumno, y no hace la reserva. ¿Qué error debe devolver?',
              en: 'A diving school requires an advanced certificate to go down to 30 meters. A student without it asks for a dive at that depth. The `book_dive` tool can see the calendar and the student’s profile, and it doesn’t make the booking. Which error should it return?',
            },
            options: [
              {
                id: 'business',
                text: {
                  es: 'De negocio, sin reintento, con el requisito explicado para el alumno',
                  en: 'Business, not retryable, with the requirement explained for the student',
                },
                correct: true,
                why: {
                  es: 'La herramienta tuvo acceso a todo y aplicó una regla de la escuela. El agente puede explicarla y ofrecer una inmersión menos profunda.',
                  en: 'The tool had access to everything and applied a rule of the school. The agent can explain it and offer a shallower dive.',
                },
              },
              {
                id: 'permission',
                text: {
                  es: 'De permiso, sin reintento, con el nombre de quien da acceso al calendario',
                  en: 'Permission, not retryable, with the name of whoever gives access to the calendar',
                },
                correct: false,
                why: {
                  es: 'A la herramienta no le falta acceso: vio el calendario y el perfil. Lo que no cumple el alumno es un requisito, y el agente puede decírselo sin esperar a nadie.',
                  en: 'The tool isn’t missing any access: it saw the calendar and the profile. What the student doesn’t meet is a requirement, and the agent can say so without waiting for anyone.',
                },
              },
              {
                id: 'validation',
                text: {
                  es: 'De validación, sin reintento, con la profundidad que el agente debe poner en su lugar',
                  en: 'Validation, not retryable, with the depth that the agent should put in its place',
                },
                correct: false,
                why: {
                  es: 'El dato estaba bien escrito: 30 metros es lo que pidió el alumno. Con este error, el agente podría reservarle otra profundidad sin preguntarle.',
                  en: 'The input was written correctly: 30 meters is what the student asked for. With this error, the agent might book another depth without asking.',
                },
              },
              {
                id: 'transient',
                text: {
                  es: 'Pasajero, con reintento, porque el alumno puede obtener el certificado más adelante',
                  en: 'Transient, retryable, because the student may get the certificate later on',
                },
                correct: false,
                why: {
                  es: 'El agente repetiría la llamada ahora, y el alumno sigue sin el certificado. Un error pasajero es el que puede resolverse solo en poco tiempo, como una demora del sistema.',
                  en: 'The agent would repeat the call now, and the student still has no certificate. A transient error is one that may clear up on its own in a short time, such as a slow system.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'flag-kind-explanation',
      title: {
        es: 'El error lleva una marca, una clase y una explicación',
        en: 'The error carries a flag, a kind and an explanation',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Esto responde ahora `search_rooms`, en TypeScript, cuando alguien quiere solo el sábado. Mire las líneas marcadas: la clase, si admite reintento, un texto para el agente, otro para el huésped y la marca.',
            en: 'This is what `search_rooms` now returns, in TypeScript, when someone wants only Saturday. Look at the highlighted lines: the kind, whether it is retryable, one text for the agent, another for the guest, and the flag.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'El error de las dos noches, escrito para que el agente decida',
            en: 'The two-night error, written so the agent can decide',
          },
          code: BUSINESS_ERROR,
          highlight: [2, 3, 5, 7, 12],
        },
        {
          kind: 'text',
          body: {
            es: '`message` es para el agente. Le dice qué pasó y qué puede hacer. La documentación de Claude aconseja lo mismo para cualquier herramienta: decir qué salió mal y qué probar después, en vez de un error genérico como `"failed"`.[^api-handle-tool-calls]',
            en: '`message` is for the agent. It says what happened and what the agent can do. Claude’s documentation gives the same advice for any tool: say what went wrong and what to try next, instead of a generic error such as `"failed"`.[^api-handle-tool-calls]',
          },
        },
        {
          kind: 'text',
          body: {
            es: '`customerMessage` es para el huésped, y el nombre lo puso Lidia. Cuando una regla de la empresa impide algo, el agente necesita una explicación que el cliente entienda (customer-friendly explanation).[^ccar-f-guide] Ahí no van códigos internos ni nombres de sistemas. Si una persona puede autorizar una excepción, el error también lo dice.',
            en: '`customerMessage` is for the guest, and Lidia chose the name. When a company rule is in the way, the agent needs a customer-friendly explanation (explicación que el cliente entienda).[^ccar-f-guide] Internal codes and system names don’t belong there. If a person can approve an exception, the error says that too.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Estos [[error-metadata|datos del error]] (structured error metadata) van dentro del texto de `content`, donde Claude los puede leer. Claude Code, por ejemplo, le entrega a Claude el texto de un resultado con `isError: true` como mensaje de error de la herramienta.[^cc-mcp]',
            en: 'This [[error-metadata|structured error metadata]] (datos del error) goes inside the text of `content`, where Claude can read it. Claude Code, for example, gives Claude the text of a result with `isError: true` as the tool’s error message.[^cc-mcp]',
          },
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'Solo `isError` es de MCP',
            en: 'Only `isError` belongs to MCP',
          },
          body: {
            es: 'La guía espera que usted reconozca `errorCategory`, `isRetryable` y una descripción legible (human-readable description). Para las reglas de negocio escribe `retriable: false`, que significa lo mismo que `isRetryable: false`.[^ccar-f-guide] Esos nombres son un acuerdo entre su herramienta y su agente: MCP solo define `isError`.[^mcp-spec-schema] En la API de Claude, la marca se llama `is_error`.[^api-handle-tool-calls]',
            en: 'The guide expects you to recognize `errorCategory`, `isRetryable` and a human-readable description (descripción legible). For business rules it writes `retriable: false`, which means the same as `isRetryable: false`.[^ccar-f-guide] Those names are an agreement between your tool and your agent: MCP defines only `isError`.[^mcp-spec-schema] In the Claude API, the flag is called `is_error`.[^api-handle-tool-calls]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'MCP tiene además errores de protocolo (protocol errors), para una solicitud mal formada o una herramienta que no existe. La aplicación puede no mostrárselos a Claude y, si se los muestra, es menos probable que los resuelva.[^mcp-spec-tools] Las cuatro clases de Lidia ocurren dentro de la herramienta, y por eso van en el resultado, con `isError: true`.[^mcp-spec-schema]',
            en: 'MCP also has protocol errors (errores de protocolo), for a malformed request or a tool that doesn’t exist. The application may not show them to Claude and, if it does, Claude is less likely to solve them.[^mcp-spec-tools] Lidia’s four kinds happen inside the tool, so they go in the result, with `isError: true`.[^mcp-spec-schema]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El Agent SDK es la biblioteca de Anthropic para crear agentes. Si una herramienta que usted hizo con él lanza una excepción y nadie la atrapa, Claude recibe el mensaje técnico sin cambios.[^sdk-custom-tools] Un texto como «HTTP 500» no dice qué hacer con el huésped. Atrape la excepción y escriba usted el error.',
            en: 'The Agent SDK is Anthropic’s library for building agents. If a tool you made with it throws an exception and nothing catches it, Claude gets the raw technical message.[^sdk-custom-tools] A text such as “HTTP 500” doesn’t say what to do about the guest. Catch the exception and write the error yourself.',
          },
        },
      ],
    },
    {
      id: 'nothing-found',
      title: {
        es: 'No encontrar cuartos no es un error',
        en: 'Finding no rooms is not an error',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'El quinto caso del laboratorio no era un error. El 14 de febrero la búsqueda funcionó, y los hoteles estaban llenos. Como la herramienta respondió `Operation failed`, el agente se disculpó por una falla que no hubo. Nadie le ofreció a la huésped el 13 ni el 15.',
            en: 'The fifth case in the lab was not an error. On February 14 the search worked, and the hotels were full. Because the tool answered `Operation failed`, the agent apologized for a failure that never happened. Nobody offered the guest the 13th or the 15th.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Una búsqueda que termina y no encuentra nada da un [[valid-empty-result|resultado vacío válido]] (valid empty result). Es un éxito. Una que no se pudo hacer es un fallo de acceso (access failure), y el agente tiene que decidir si la repite.[^ccar-f-guide] Compare lo que devuelve la herramienta en cada caso. La marca está solo en el segundo.',
            en: 'A search that finishes and finds nothing gives a [[valid-empty-result|valid empty result]] (resultado vacío válido). It is a success. One that couldn’t run is an access failure (fallo de acceso), and the agent has to decide whether to retry.[^ccar-f-guide] Compare what the tool returns in each case. Only the second one has the flag.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'Nada libre y no se pudo mirar: dos resultados distintos',
            en: 'Nothing free and couldn’t look: two different results',
          },
          code: EMPTY_AND_FAILED,
          highlight: [3, 18],
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'Una lista vacía puede esconder una falla',
            en: 'An empty list can hide a failure',
          },
          body: {
            es: 'A veces se programa la herramienta para que devuelva `[]` si algo sale mal, y así nada se detiene. Como no lleva `isError`, la llamada cuenta como exitosa.[^mcp-spec-schema] En el laboratorio, quítele `isError` al caso del sistema que no contestó. El huésped lee que no quedan cuartos para el viernes, y había tres libres.',
            en: 'Sometimes a tool is written to return `[]` if something goes wrong, so that nothing stops. With no `isError`, the call counts as successful.[^mcp-spec-schema] In the lab, take `isError` off the case where the system didn’t answer. The guest reads that no rooms are left for Friday, and three were free.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Para decidir, Lidia se hace una pregunta: ¿la búsqueda se pudo hacer? Si la respuesta es sí, lo que encontró es un dato, aunque sea una lista vacía. Si es no, es un error.',
            en: 'To decide, Lidia asks one question: was the search able to run? If it was, whatever it found is a fact, even an empty list. If it wasn’t, it is an error.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-needs-the-flag',
            type: 'single',
            objective: 'empty-or-error',
            prompt: {
              es: 'Un club de parapente usa `find_instructor` para saber quién puede dar una clase el domingo. ¿En cuál de estas situaciones debe llevar el resultado `isError: true`?',
              en: 'A paragliding club uses `find_instructor` to learn who can give a lesson on Sunday. In which of these situations should the result have `isError: true`?',
            },
            options: [
              {
                id: 'no-answer',
                text: {
                  es: 'La agenda no contestó, y no se sabe si el domingo hay instructores libres.',
                  en: 'The calendar didn’t answer, and nobody knows if an instructor is free on Sunday.',
                },
                correct: true,
                why: {
                  es: 'La búsqueda no se pudo hacer. Sin la marca, el agente podría decir que no hay instructores, y nadie lo ha comprobado.',
                  en: 'The search couldn’t run. Without the flag, the agent might say that no instructor is free, and nobody has checked.',
                },
              },
              {
                id: 'all-busy',
                text: {
                  es: 'La agenda contestó, y todos los instructores están ocupados el domingo.',
                  en: 'The calendar answered, and all the instructors are busy on Sunday.',
                },
                correct: false,
                why: {
                  es: 'La búsqueda terminó y la respuesta es «ninguno». Es un resultado vacío válido, y el agente puede ofrecer otro día.',
                  en: 'The search finished, and the answer is “none”. It is a valid empty result, and the agent can offer another day.',
                },
              },
              {
                id: 'holiday',
                text: {
                  es: 'La agenda contestó que el domingo es feriado y que el club no abre.',
                  en: 'The calendar answered that Sunday is a holiday and that the club is closed.',
                },
                correct: false,
                why: {
                  es: 'La herramienta averiguó lo que le pidieron. Que el club cierre es información para el cliente, y la llamada no falló.',
                  en: 'The tool found out what it was asked. The closure is information for the customer, and the call didn’t fail.',
                },
              },
              {
                id: 'one-not-suitable',
                text: {
                  es: 'La agenda contestó con un solo instructor, que no da clases a principiantes.',
                  en: 'The calendar answered with one instructor, who doesn’t teach beginners.',
                },
                correct: false,
                why: {
                  es: 'El resultado es correcto, aunque no le sirva a este cliente. El agente lo lee y decide qué ofrecer.',
                  en: 'The result is right, even if it doesn’t suit this customer. The agent reads it and decides what to offer.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'solve-it-nearby',
      title: {
        es: 'El subagente resuelve lo pasajero e informa el resto',
        en: 'The subagent solves transient errors and reports the rest',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Con los errores arreglados, Lidia agrega un agente que arma viajes completos. Un coordinador (coordinator) reparte el trabajo entre varios subagentes (subagents), que son otros agentes con un solo encargo. Uno de ellos busca cuartos en los cuatro hoteles.',
            en: 'With the errors fixed, Lidia adds an agent that plans whole trips. A coordinator (coordinador) hands out the work to several subagents (subagentes), which are other agents with a single job each. One of them looks for rooms at the four hotels.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Si el sistema de reservas tarda, el subagente espera y repite la búsqueda. El coordinador recibe los cuartos y no se entera de la demora. La guía lo llama recuperación local (local error recovery).[^ccar-f-guide]',
            en: 'If the booking system is slow, the subagent waits and repeats the search. The coordinator gets the rooms and never hears about the delay. The guide calls this local error recovery (recuperación local).[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Los reintentos necesitan un límite, y lo pone el programa, porque Claude puede volver a llamar a una herramienta que falló.[^api-handle-tool-calls] Lidia permite uno por búsqueda. Si también falla, el subagente deja de insistir y lo informa.',
            en: 'Retries need a limit, and the program sets it, because Claude may call a failed tool again.[^api-handle-tool-calls] Lidia allows one per search. If that fails too, the subagent stops trying and reports it.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Con el hotel de la isla, repetir no sirve. Ese error sí llega al coordinador, acompañado de los resultados parciales (partial results) y de lo que se intentó.[^ccar-f-guide] El subagente entrega los cuartos de los otros tres hoteles y dice que las reservas de la isla le negaron el acceso. El coordinador conserva lo que ya está hecho y le escribe a la recepción de la isla.',
            en: 'With the island hotel, repeating doesn’t help. That error does go up to the coordinator, along with the partial results (resultados parciales) and what was attempted.[^ccar-f-guide] The subagent hands over the rooms at the other three hotels and says that the island’s booking system denied it access. The coordinator keeps the work already done and writes to the island’s front desk.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Cuando un agente reacciona mal ante una falla, lo que hace muestra qué le falta al resultado de la herramienta.',
            en: 'When an agent reacts badly to a failure, what it does shows what the tool’s result is missing.',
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
            { es: 'Qué cambiar', en: 'What to change' },
          ],
          rows: [
            [
              {
                es: 'Repite sin éxito, sea cual sea el problema',
                en: 'It repeats to no effect, whatever the problem',
              },
              {
                es: 'Todos los errores dicen lo mismo',
                en: 'Every error says the same thing',
              },
              {
                es: 'La clase, `isRetryable` y una explicación en cada error',
                en: 'The kind, `isRetryable` and an explanation in each error',
              },
            ],
            [
              {
                es: 'Cambia un dato que estaba bien',
                en: 'It changes input that was correct',
              },
              {
                es: 'Una regla o una falta de acceso llega como error de validación',
                en: 'A rule or a lack of access arrives as a validation error',
              },
              {
                es: 'La clase correcta, y quién puede resolverlo',
                en: 'The right kind, and who can solve it',
              },
            ],
            [
              {
                es: 'El cliente oye «no» sin saber por qué',
                en: 'The customer hears “no” and not why',
              },
              {
                es: 'El error de negocio solo trae un código interno',
                en: 'The business error carries only an internal code',
              },
              {
                es: 'Una explicación que el cliente entienda',
                en: 'A customer-friendly explanation',
              },
            ],
            [
              {
                es: 'Dice que no hay nada, y sí había',
                en: 'It says there is nothing, and there was',
              },
              {
                es: 'Una falla llega como lista vacía',
                en: 'A failure arrives as an empty list',
              },
              {
                es: '`isError: true` si la búsqueda no se pudo hacer',
                en: '`isError: true` if the search couldn’t run',
              },
            ],
            [
              {
                es: 'Se disculpa por una falla que no hubo',
                en: 'It apologizes for a failure that didn’t happen',
              },
              {
                es: 'Un resultado vacío válido llega como error',
                en: 'A valid empty result arrives as an error',
              },
              {
                es: 'La lista vacía, sin `isError`',
                en: 'The empty list, without `isError`',
              },
            ],
            [
              {
                es: 'El coordinador encarga todo de nuevo',
                en: 'The coordinator asks for everything again',
              },
              {
                es: 'El subagente solo dijo que falló',
                en: 'The subagent only said that it failed',
              },
              {
                es: 'Los resultados parciales y lo que se intentó',
                en: 'The partial results and what was attempted',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Escribir «si algo falla, repita» en el prompt del sistema (system prompt) no arregla ninguno de los seis. El agente obedecería también con la fecha mal escrita y con el hotel de la isla.',
            en: 'Writing “if something fails, try again” in the system prompt (prompt del sistema) fixes none of the six. The agent would also obey when the date is in the wrong format, and with the island hotel.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En la siguiente temporada alta, otro huésped pidió un cuarto solo para el sábado. El asistente le contestó: «En temporada alta reservamos dos noches como mínimo. ¿Le sirve sábado y domingo?». Reservó las dos noches.',
            en: 'The next high season, another guest asked for a room for Saturday only. The assistant answered, “In high season we have a two-night minimum. Would Saturday and Sunday work?” He booked both nights.',
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'Con un mensaje igual para todo, como «Operation failed», el agente no sabe si repetir, corregir, explicar o llamar a una persona.',
      en: 'With one message for everything, such as “Operation failed”, the agent doesn’t know whether to repeat, correct, explain or bring in a person.',
    },
    {
      es: 'Un error pasajero se repite con un límite. Uno de validación se corrige. Uno de negocio se explica. Uno de permiso pasa a quien tiene acceso.',
      en: 'A transient error is repeated, up to a limit. A validation error is corrected. A business error is explained. A permission error goes to someone with access.',
    },
    {
      es: 'El error lleva `isError: true` y, en su texto, `errorCategory`, `isRetryable` y qué hacer después. MCP solo define `isError`.',
      en: 'The error has `isError: true` and, in its text, `errorCategory`, `isRetryable` and what to do next. MCP defines only `isError`.',
    },
    {
      es: 'Una regla del negocio no admite reintento y necesita una explicación que el cliente entienda.',
      en: 'A business rule is not retryable and needs an explanation the customer can understand.',
    },
    {
      es: 'Una búsqueda que terminó y no encontró nada es un éxito. Una que no se pudo hacer es un error, aunque devuelva una lista vacía.',
      en: 'A search that finished and found nothing is a success. One that couldn’t run is an error, even if it returns an empty list.',
    },
    {
      es: 'El subagente resuelve lo pasajero. Al coordinador le informa lo que no pudo resolver, con los resultados parciales y lo que intentó.',
      en: 'The subagent solves transient errors. It tells the coordinator what it couldn’t solve, with the partial results and what it attempted.',
    },
  ],
  terms: [
    {
      id: 'error-flag',
      term: { es: 'marca de error (isError)', en: 'error flag (isError)' },
      definition: {
        es: 'Campo del resultado de una herramienta MCP que dice si la llamada falló. Si falta, la llamada cuenta como exitosa.',
        en: 'A field in the result of an MCP tool that says whether the call failed. If it is missing, the call counts as successful.',
      },
    },
    {
      id: 'error-metadata',
      term: { es: 'datos del error', en: 'structured error metadata' },
      definition: {
        es: 'Lo que el error cuenta además de que algo falló: la clase de problema, si admite reintento y una descripción que se entienda.',
        en: 'What the error says besides the fact that something failed: the kind of problem, whether it is retryable, and a readable description.',
      },
    },
    {
      id: 'retryable',
      term: { es: 'que admite reintento', en: 'retryable' },
      definition: {
        es: 'Se dice del error en el que repetir la misma llamada, sin cambiarle nada, puede funcionar más tarde.',
        en: 'Describes an error where repeating the same call, with nothing changed, may work later.',
      },
    },
    {
      id: 'transient-error',
      term: { es: 'error pasajero', en: 'transient error' },
      definition: {
        es: 'Falla que puede resolverse sola en poco tiempo, como una demora (timeout) o un servicio caído.',
        en: 'A failure that may clear up on its own in a short time, such as a timeout or a service that is down.',
      },
    },
    {
      id: 'validation-error',
      term: { es: 'error de validación', en: 'validation error' },
      definition: {
        es: 'La llamada trae un dato que la herramienta no puede usar, como una fecha en otro formato. Se arregla con el dato corregido.',
        en: 'The call has input that the tool can’t use, such as a date in another format. Correcting the input fixes it.',
      },
    },
    {
      id: 'business-error',
      term: { es: 'error de negocio', en: 'business error' },
      definition: {
        es: 'Una regla de la empresa no permite lo que se pidió. La herramienta funcionó, y repetir la llamada no cambia la regla.',
        en: 'A company rule doesn’t allow what was asked. The tool worked, and repeating the call doesn’t change the rule.',
      },
    },
    {
      id: 'permission-error',
      term: { es: 'error de permiso', en: 'permission error' },
      definition: {
        es: 'La herramienta no tiene acceso a lo que necesita. Solo lo resuelve alguien que tenga ese acceso o pueda darlo.',
        en: 'The tool has no access to what it needs. It takes someone who has that access or can grant it.',
      },
    },
    {
      id: 'valid-empty-result',
      term: { es: 'resultado vacío válido', en: 'valid empty result' },
      definition: {
        es: 'Respuesta de una búsqueda que terminó bien y no encontró nada. Se devuelve como éxito.',
        en: 'The answer of a search that finished and found nothing. It is returned as a success.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-same-call-again',
      type: 'single',
      objective: 'classify-errors',
      prompt: {
        es: 'Anoche, la herramienta `book_truck` de una empresa de fletes devolvió cuatro errores distintos. ¿En cuál le conviene al agente repetir la misma llamada?',
        en: 'Last night, a freight company’s `book_truck` tool returned four different errors. For which one should the agent repeat the same call?',
      },
      hint: {
        es: 'Suponga que pasan unos segundos y la llamada es idéntica. ¿Qué habría cambiado?',
        en: 'Suppose a few seconds go by and the call is identical. What would have changed?',
      },
      options: [
        {
          id: 'routes-timeout',
          text: {
            es: 'El servicio que calcula las rutas tardó más de 8 segundos, y la llamada se cortó.',
            en: 'The service that works out the routes took more than 8 seconds, and the call was cut off.',
          },
          correct: true,
          why: {
            es: 'La demora puede pasar sola, y entonces la misma llamada funciona. Es un error pasajero: el agente espera un poco y repite, con un límite.',
            en: 'The delay may pass on its own, and then the same call works. It is a transient error: the agent waits a little and repeats, up to a limit.',
          },
        },
        {
          id: 'short-postal-code',
          text: {
            es: 'El código postal de destino llegó con tres cifras, y en ese país todos tienen cinco.',
            en: 'The destination postal code came with three digits, and in that country they all have five.',
          },
          correct: false,
          why: {
            es: 'El código seguiría teniendo tres cifras. Es un error de validación: el agente tiene que conseguir el código completo y hacer otra llamada.',
            en: 'The code would still have three digits. It is a validation error: the agent has to get the full code and make a different call.',
          },
        },
        {
          id: 'load-not-covered',
          text: {
            es: 'El contrato de este cliente cubre hasta 10 toneladas, y la carga que pidió mover pesa 14.',
            en: 'This customer’s contract covers up to 10 tons, and the load they want to move weighs 14.',
          },
          correct: false,
          why: {
            es: 'El contrato no cambia por insistir. Es un error de negocio, y el agente debe explicarle el límite al cliente.',
            en: 'The contract doesn’t change if the agent insists. It is a business error, and the agent should explain the limit to the customer.',
          },
        },
        {
          id: 'other-branch',
          text: {
            es: 'La credencial de la herramienta no sirve para ver los camiones de la sucursal del puerto.',
            en: 'The tool’s credential doesn’t let it see the trucks at the branch by the port.',
          },
          correct: false,
          why: {
            es: 'La credencial será rechazada otra vez. Es un error de permiso: hace falta alguien que vea esos camiones o que dé el acceso.',
            en: 'The credential will be turned down again. It is a permission error: it takes someone who can see those trucks or grant the access.',
          },
        },
      ],
    },
    {
      id: 'practice-asked-for-address',
      type: 'single',
      objective: 'explain-uniform',
      prompt: {
        es: 'El agente de una empresa de fumigación agenda visitas con `schedule_visit`. Cuando algo falla, la herramienta devuelve `isError: true` y el texto «Error». Ayer el agente le pidió la dirección tres veces a una clienta. La dirección estaba bien: la que no contestaba era la agenda. ¿Qué explica mejor lo que hizo el agente?',
        en: 'A pest control company’s agent books visits with `schedule_visit`. When something fails, the tool returns `isError: true` and the text “Error”. Yesterday the agent asked a customer for her address three times. The address was fine: it was the calendar that wasn’t answering. What best explains what the agent did?',
      },
      hint: {
        es: 'Haga una lista de lo que el agente pudo leer en el resultado.',
        en: 'List what the agent was able to read in the result.',
      },
      options: [
        {
          id: 'guessed-the-cause',
          text: {
            es: 'Supo que la llamada había fallado, pero no por qué, y supuso que la causa era la dirección.',
            en: 'It knew that the call had failed but not why, and it guessed that the address was the cause.',
          },
          correct: true,
          why: {
            es: '«Error» no distingue una agenda caída de una dirección mal escrita. El agente eligió una causa posible y se equivocó. Con la clase y una explicación, habría esperado y repetido la llamada.',
            en: '“Error” doesn’t tell a calendar that is down from a mistyped address. The agent picked a possible cause and got it wrong. With the kind and an explanation, it would have waited and repeated the call.',
          },
        },
        {
          id: 'thought-it-worked',
          text: {
            es: 'Creyó que la llamada había salido bien, porque nada en el resultado le avisó de la falla.',
            en: 'It thought the call had worked, because nothing in the result told it about the failure.',
          },
          correct: false,
          why: {
            es: 'El resultado llevaba `isError: true`, así que la falla sí estaba avisada. Sin esa marca, lo más probable es que hubiera confirmado la visita.',
            en: 'The result had `isError: true`, so the failure was reported. Without that flag, it would most likely have confirmed the visit.',
          },
        },
        {
          id: 'bad-description',
          text: {
            es: 'Eligió mal la herramienta, porque la descripción de `schedule_visit` no dice qué datos necesita.',
            en: 'It picked the wrong tool, because the description of `schedule_visit` doesn’t say what input it needs.',
          },
          correct: false,
          why: {
            es: 'La herramienta era la correcta y los datos también. Una descripción mejor ayuda a elegir y a llamar bien, y aquí el problema vino después, en la respuesta.',
            en: 'The tool was the right one, and so was the input. A better description helps the agent choose and call well, and here the problem came afterwards, in the answer.',
          },
        },
        {
          id: 'forgot-the-address',
          text: {
            es: 'Olvidó la dirección, porque los tres errores ocuparon el espacio de la conversación.',
            en: 'It forgot the address, because the three errors took up the space in the conversation.',
          },
          correct: false,
          why: {
            es: 'Tres mensajes de una palabra casi no ocupan espacio. El agente tenía la dirección a la vista y dudó de ella porque el error no señalaba otra causa.',
            en: 'Three one-word messages take up almost no space. The agent had the address in view and doubted it because the error pointed to no other cause.',
          },
        },
      ],
    },
    {
      id: 'practice-fields-outside-text',
      type: 'single',
      objective: 'write-error',
      prompt: {
        es: 'Un taller de alfarería alquila sus hornos con `reserve_kiln`. El equipo agregó `errorCategory` e `isRetryable` a los errores, al lado de `isError` y fuera de `content`. La aplicación le pasa a Claude solo el texto de `content`. El agente sigue repitiendo llamadas que fallaron con `isRetryable: false`. ¿Qué conviene cambiar?',
        en: 'A pottery workshop rents out its kilns with `reserve_kiln`. The team added `errorCategory` and `isRetryable` to the errors, next to `isError` and outside `content`. The application passes Claude only the text in `content`. The agent keeps repeating calls that failed with `isRetryable: false`. What should the team change?',
      },
      hint: {
        es: 'Siga el camino de `isRetryable` desde la herramienta hasta Claude.',
        en: 'Follow the path of `isRetryable` from the tool to Claude.',
      },
      options: [
        {
          id: 'inside-the-text',
          text: {
            es: 'Escribir los dos datos dentro del texto de `content`, junto con la explicación',
            en: 'Write the two fields inside the text of `content`, along with the explanation',
          },
          correct: true,
          why: {
            es: 'Claude decide con lo que lee, y esos dos datos no le llegaban. MCP no los define, así que ninguna aplicación está obligada a entregarlos. En el texto sí los ve.',
            en: 'Claude decides from what it reads, and those two fields weren’t reaching it. MCP doesn’t define them, so no application has to pass them on. In the text, Claude does see them.',
          },
        },
        {
          id: 'prompt-reminder',
          text: {
            es: 'Pedirle a Claude en el prompt del sistema que revise `isRetryable` antes de repetir',
            en: 'Ask Claude in the system prompt to check `isRetryable` before it repeats a call',
          },
          correct: false,
          why: {
            es: 'Claude buscaría un dato que no recibe. Esa instrucción ayuda cuando `isRetryable` ya está en el texto que lee.',
            en: 'Claude would look for a field it doesn’t get. That instruction helps once `isRetryable` is in the text it reads.',
          },
        },
        {
          id: 'rename-the-field',
          text: {
            es: 'Cambiar el nombre `isRetryable` por `retriable` en todos los errores de la herramienta',
            en: 'Change the name `isRetryable` to `retriable` in all of the tool’s errors',
          },
          correct: false,
          why: {
            es: 'El dato seguiría fuera del texto, con otro nombre. Las dos formas significan lo mismo y ninguna es parte de MCP.',
            en: 'The field would still be outside the text, under another name. Both forms mean the same, and neither is part of MCP.',
          },
        },
        {
          id: 'drop-the-flag',
          text: {
            es: 'Quitar `isError`, para que la aplicación lea los dos datos nuevos en su lugar',
            en: 'Remove `isError`, so the application reads the two new fields in its place',
          },
          correct: false,
          why: {
            es: 'Sin `isError`, la llamada contaría como exitosa, y el agente podría confirmar un horno que nadie reservó.',
            en: 'Without `isError`, the call would count as successful, and the agent might confirm a kiln that nobody booked.',
          },
        },
      ],
    },
    {
      id: 'practice-zero-errors',
      type: 'single',
      objective: 'empty-or-error',
      prompt: {
        es: 'El panel de una red de campings cuenta los resultados con `isError: true`. En todo julio, `find_sites` aparece con cero errores. Sin embargo, la contraseña con la que la herramienta entra al sistema de reservas venció un sábado, y ese fin de semana el agente les dijo a 30 familias que no quedaban lugares. ¿Qué explica mejor las dos cosas?',
        en: 'A campground network’s dashboard counts the results that have `isError: true`. For all of July, `find_sites` shows zero errors. Yet the password the tool uses for the booking system expired one Saturday, and that weekend the agent told 30 families that no sites were left. What best explains both facts?',
      },
      hint: {
        es: 'La herramienta contestó algo ese fin de semana, aunque no pudiera entrar al sistema.',
        en: 'The tool answered something that weekend, even though it couldn’t get into the system.',
      },
      options: [
        {
          id: 'empty-on-failure',
          text: {
            es: 'La herramienta devuelve una lista vacía, sin la marca, cuando no logra entrar al sistema.',
            en: 'The tool returns an empty list, without the flag, when it can’t get into the system.',
          },
          correct: true,
          why: {
            es: 'Esa lista vacía engaña a los dos: el panel la cuenta como éxito y el agente la lee como «no hay lugares». Si la herramienta no pudo entrar, el resultado debe llevar `isError: true`.',
            en: 'That empty list misleads both of them: the dashboard counts it as a success, and the agent reads it as “no sites left”. If the tool couldn’t get in, the result should have `isError: true`.',
          },
        },
        {
          id: 'vague-message',
          text: {
            es: 'La herramienta marca la falla, pero con un texto tan breve que el agente no la entiende.',
            en: 'The tool flags the failure, but with a text so short that the agent doesn’t understand it.',
          },
          correct: false,
          why: {
            es: 'Si la falla estuviera marcada, el panel la habría contado, aunque el texto fuera malo. El panel dice cero.',
            en: 'If the failure were flagged, the dashboard would have counted it, however poor the text was. The dashboard says zero.',
          },
        },
        {
          id: 'agent-kept-quiet',
          text: {
            es: 'El agente recibió el error y prefirió no mencionarlo para no preocupar a las familias.',
            en: 'The agent got the error and chose not to mention it, so as not to worry the families.',
          },
          correct: false,
          why: {
            es: 'En ese caso el panel mostraría los errores, porque cuenta lo que devuelve la herramienta y no lo que dice el agente.',
            en: 'In that case the dashboard would show the errors, because it counts what the tool returns, not what the agent says.',
          },
        },
        {
          id: 'really-full',
          text: {
            es: 'Los campings estaban llenos esos días, y la herramienta lo comprobó antes de contestar.',
            en: 'The campgrounds were full on those days, and the tool checked before it answered.',
          },
          correct: false,
          why: {
            es: 'Con la contraseña vencida, la herramienta no tenía cómo comprobarlo. Tal vez estuvieran llenos, pero nadie podía saberlo.',
            en: 'With an expired password, the tool had no way to check. They may have been full, but nobody could know.',
          },
        },
      ],
    },
    {
      id: 'practice-what-goes-up',
      type: 'single',
      objective: 'recover-nearby',
      prompt: {
        es: 'Una fábrica de sombreros compara precios de lana. Un coordinador le encarga a un subagente consultar a cuatro proveedores, y con cada uno pasa algo distinto. ¿Cuál de estas situaciones debe informar el subagente como un error?',
        en: 'A hat factory compares wool prices. A coordinator asks a subagent to check four suppliers, and something different happens with each one. Which of these situations should the subagent report as an error?',
      },
      hint: {
        es: 'Busque la que quedó sin resolver cuando el subagente terminó.',
        en: 'Look for the one that was still unsolved when the subagent finished.',
      },
      options: [
        {
          id: 'access-denied',
          text: {
            es: 'El primer proveedor pide una cuenta que el subagente no tiene, y no entrega sus precios.',
            en: 'The first supplier asks for an account the subagent doesn’t have, and gives no prices.',
          },
          correct: true,
          why: {
            es: 'El subagente no puede darse ese acceso, y repetir no cambia nada. El coordinador puede pedir la cuenta o seguir sin ese proveedor, y para decidirlo tiene que saberlo.',
            en: 'The subagent can’t give itself that access, and repeating changes nothing. The coordinator can ask for the account or go on without that supplier, and it has to know in order to decide.',
          },
        },
        {
          id: 'second-try-worked',
          text: {
            es: 'El segundo proveedor no contestó al principio, y dio sus precios en el segundo intento.',
            en: 'The second supplier didn’t answer at first, and gave its prices on the second try.',
          },
          correct: false,
          why: {
            es: 'Ya está resuelto. El subagente se recuperó solo de un error pasajero, y al coordinador le bastan los precios.',
            en: 'That one is solved. The subagent recovered from a transient error on its own, and the prices are all the coordinator needs.',
          },
        },
        {
          id: 'format-corrected',
          text: {
            es: 'El tercer proveedor rechazó el peso en libras, y aceptó la consulta con el peso en kilos.',
            en: 'The third supplier turned down the weight in pounds, and accepted the query with the weight in kilos.',
          },
          correct: false,
          why: {
            es: 'El subagente corrigió el dato y obtuvo la respuesta. Un error de validación que ya se arregló no exige ninguna decisión del coordinador.',
            en: 'The subagent corrected the input and got the answer. A validation error that is already fixed needs no decision from the coordinator.',
          },
        },
        {
          id: 'no-stock',
          text: {
            es: 'El cuarto proveedor contestó que este mes no tiene lana de ese grosor para la venta.',
            en: 'The fourth supplier answered that it has no wool of that thickness for sale this month.',
          },
          correct: false,
          why: {
            es: 'La consulta funcionó, y «no tiene» es la respuesta. Va en el informe como un dato. Marcarla como error haría que alguien la repitiera.',
            en: 'The query worked, and “none” is the answer. It goes in the report as a fact. Flagging it as an error would make someone repeat it.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-more-retries',
      type: 'single',
      objective: 'explain-uniform',
      prompt: {
        es: 'Una empresa alquila andamios con un agente que usa `create_rental`. Ante cualquier problema, la herramienta responde «No se pudo completar». El equipo subió los reintentos de 2 a 6, y los clientes ahora esperan más para oír lo mismo. El registro del servidor muestra que casi todas las fallas son zonas que la empresa no atiende y fechas mal escritas. ¿Qué conviene cambiar primero?',
        en: 'A company rents out scaffolding with an agent that uses `create_rental`. Whatever the problem, the tool answers “Could not complete”. The team raised the retries from 2 to 6, and customers now wait longer to hear the same thing. The server log shows that almost all the failures are areas the company doesn’t serve and dates in the wrong format. What should the team change first?',
      },
      options: [
        {
          id: 'say-which-problem',
          text: {
            es: 'El error, para que diga cuál de los dos problemas ocurrió y qué puede hacer el agente',
            en: 'The error, so it says which of the two problems happened and what the agent can do',
          },
          correct: true,
          why: {
            es: 'Ninguno de los dos problemas se arregla repitiendo, y el agente no tiene cómo saberlo. Si el error los distingue, corrige la fecha en un caso y explica la zona en el otro.',
            en: 'Neither problem is fixed by repeating, and the agent has no way to know that. If the error tells them apart, it corrects the date in one case and explains the area in the other.',
          },
        },
        {
          id: 'longer-waits',
          text: {
            es: 'El tiempo entre los reintentos, para que cada uno espere más que el anterior (backoff)',
            en: 'The time between retries, so that each one waits longer than the one before (backoff)',
          },
          correct: false,
          why: {
            es: 'La zona y la fecha serían las mismas después de cada espera. Espaciar los intentos ayuda con un servicio saturado, que es un error pasajero.',
            en: 'The area and the date would be the same after each wait. Spacing out the tries helps with an overloaded service, which is a transient error.',
          },
        },
        {
          id: 'polite-prompt',
          text: {
            es: 'El prompt del sistema, para que el agente pida disculpas y avise que va a repetir la llamada',
            en: 'The system prompt, so the agent apologizes and says that it is going to repeat the call',
          },
          correct: false,
          why: {
            es: 'El cliente esperaría lo mismo, con una disculpa. Nadie le diría que su zona no se atiende o que la fecha está mal.',
            en: 'The customer would wait just as long, with an apology. Nobody would say that the area isn’t served or that the date is wrong.',
          },
        },
        {
          id: 'stronger-model',
          text: {
            es: 'El modelo, por uno más capaz de deducir la causa a partir del mismo mensaje',
            en: 'The model, for one that is better at working out the cause from the same message',
          },
          correct: false,
          why: {
            es: 'El mensaje es idéntico en los dos casos, así que no hay de dónde deducir la causa. Un modelo mejor también tendría que adivinar.',
            en: 'The message is identical in both cases, so there is nothing to work the cause out from. A better model would have to guess too.',
          },
        },
      ],
    },
    {
      id: 'quiz-wrong-building',
      type: 'single',
      objective: 'classify-errors',
      prompt: {
        es: 'En un archivo municipal, un agente entrega planos con `get_blueprint`. Los planos de edificios públicos solo los puede abrir la oficina legal. Cuando alguien pide uno, la herramienta devuelve `errorCategory: validation` y «Solicitud no válida». El agente prueba con direcciones parecidas y termina entregando el plano de otro edificio. ¿Qué cambio lo evita mejor?',
        en: 'In a city archive, an agent hands out building plans with `get_blueprint`. Only the legal office can open the plans of public buildings. When someone asks for one, the tool returns `errorCategory: validation` and “Invalid request”. The agent tries similar addresses and ends up handing over the plan of another building. Which change best prevents this?',
      },
      options: [
        {
          id: 'permission-and-who',
          text: {
            es: 'Devolver `permission`, sin reintento, y decir que la oficina legal puede abrir ese plano',
            en: 'Return `permission`, not retryable, and say that the legal office can open that plan',
          },
          correct: true,
          why: {
            es: 'La dirección estaba bien, y lo que falta es acceso. Con la clase correcta, el agente deja de cambiar el dato y manda a la persona a la oficina que sí puede ayudarla.',
            en: 'The address was right, and what is missing is access. With the correct kind, the agent stops changing the input and sends the person to the office that can help.',
          },
        },
        {
          id: 'address-example',
          text: {
            es: 'Mantener `validation` y agregar al mensaje un ejemplo de cómo se escribe una dirección',
            en: 'Keep `validation` and add to the message an example of how an address is written',
          },
          correct: false,
          why: {
            es: 'Le confirmaría al agente que el problema es la dirección, y seguiría probando otras. Un ejemplo del formato ayuda cuando el dato de verdad está mal escrito.',
            en: 'It would confirm to the agent that the address is the problem, and it would go on trying others. An example of the format helps when the input really is in the wrong format.',
          },
        },
        {
          id: 'transient-and-wait',
          text: {
            es: 'Devolver `transient`, con reintento, y pedirle al agente que espere antes de repetir',
            en: 'Return `transient`, retryable, and ask the agent to wait before it repeats the call',
          },
          correct: false,
          why: {
            es: 'El agente dejaría de cambiar la dirección, pero repetiría una llamada que será rechazada cada vez. El acceso no aparece por esperar.',
            en: 'The agent would stop changing the address, but it would repeat a call that will be turned down each time. Waiting doesn’t grant access.',
          },
        },
        {
          id: 'one-more-address',
          text: {
            es: 'Mantener `validation` y permitir como máximo un intento con otra dirección',
            en: 'Keep `validation` and allow at most one more try with a different address',
          },
          correct: false,
          why: {
            es: 'Con un intento basta para entregar el plano de otro edificio. El límite reduce los intentos y deja igual la causa: el error dice que la dirección está mal.',
            en: 'One try is enough to hand over the plan of another building. The limit cuts the number of tries and leaves the cause alone: the error says that the address is wrong.',
          },
        },
      ],
    },
    {
      id: 'quiz-retry-without-end',
      type: 'single',
      objective: 'classify-errors',
      prompt: {
        es: 'El agente de un viñedo consulta el pronóstico con `get_forecast`. Ayer el servicio cerró seis horas por mantenimiento. La herramienta devolvió, con razón, `transient` e `isRetryable: true`, y el agente repitió la llamada 400 veces sin contestarle al encargado. Casi todos los cortes del servicio duran segundos. ¿Qué cambio conviene más?',
        en: 'A vineyard’s agent checks the weather with `get_forecast`. Yesterday the service closed for six hours of maintenance. The tool correctly returned `transient` and `isRetryable: true`, and the agent repeated the call 400 times without answering the manager. Almost all the service’s outages last seconds. Which change fits best?',
      },
      options: [
        {
          id: 'cap-then-tell',
          text: {
            es: 'Que el programa limite los reintentos y que, al llegar al límite, el agente le avise al encargado',
            en: 'Have the program limit the retries and, when the limit is reached, have the agent tell the manager',
          },
          correct: true,
          why: {
            es: 'Que un error admita reintento no quiere decir que haya que repetir sin fin. Con un límite, los cortes de segundos se resuelven solos y en los largos el encargado se entera pronto.',
            en: 'An error being retryable doesn’t mean repeating without end. With a limit, the outages of a few seconds clear up, and in the long ones the manager finds out soon.',
          },
        },
        {
          id: 'never-retry',
          text: {
            es: 'Que la herramienta devuelva `isRetryable: false` siempre que el servicio del pronóstico no conteste',
            en: 'Have the tool return `isRetryable: false` whenever the forecast service doesn’t answer',
          },
          correct: false,
          why: {
            es: 'El agente se rendiría también en los cortes de segundos, que son casi todos y se resuelven con otro intento.',
            en: 'The agent would also give up in the outages that last seconds, which are nearly all of them and are solved by another try.',
          },
        },
        {
          id: 'success-after-three',
          text: {
            es: 'Que la herramienta quite `isError` después de tres fallas seguidas, para que el agente siga adelante',
            en: 'Have the tool remove `isError` after three failures in a row, so the agent moves on',
          },
          correct: false,
          why: {
            es: 'El agente seguiría como si tuviera un pronóstico, y no lo tiene. La falla quedaría escondida justo cuando el encargado necesita saber de ella.',
            en: 'The agent would go on as if it had a forecast, and it doesn’t. The failure would be hidden at the very moment the manager needs to know about it.',
          },
        },
        {
          id: 'validation-instead',
          text: {
            es: 'Que la herramienta devuelva `validation`, para que el agente pruebe con otra fecha u otro lugar',
            en: 'Have the tool return `validation`, so the agent tries another date or another place',
          },
          correct: false,
          why: {
            es: 'La fecha y el lugar estaban bien. El agente gastaría llamadas en un servicio cerrado y podría dar el pronóstico de otro sitio.',
            en: 'The date and the place were right. The agent would waste calls on a service that is closed, and might give the forecast for somewhere else.',
          },
        },
      ],
    },
    {
      id: 'quiz-message-to-correct',
      type: 'single',
      objective: 'write-error',
      prompt: {
        es: 'Un molino de arroz registra entregas con `register_delivery`, que espera el peso como un número en kilos. El agente mandó «dos toneladas y media». La herramienta devuelve `isError: true` con la categoría `validation`. ¿Qué texto le sirve más al agente para resolverlo?',
        en: 'A rice mill records deliveries with `register_delivery`, which expects the weight as a number in kilos. The agent sent “two and a half tons”. The tool returns `isError: true` with the category `validation`. Which text helps the agent most to solve it?',
      },
      options: [
        {
          id: 'field-and-example',
          text: {
            es: '«El peso va en kilos y con cifras, por ejemplo 2500. Corríjalo y llame otra vez».',
            en: '“The weight goes in kilos, as a number, such as 2500. Correct it and call again.”',
          },
          correct: true,
          why: {
            es: 'Nombra el dato, muestra el formato con un ejemplo y dice qué hacer. El agente puede convertir el peso y llamar otra vez sin molestar a nadie.',
            en: 'It names the field, shows the format with an example and says what to do. The agent can convert the weight and call again without bothering anyone.',
          },
        },
        {
          id: 'stack-trace',
          text: {
            es: '«ValueError en deliveries.py, línea 88: no se pudo convertir el texto a número».',
            en: '“ValueError in deliveries.py, line 88: could not convert the text to a number.”',
          },
          correct: false,
          why: {
            es: 'Le habla a quien mantiene el código. No dice cuál de los datos falló ni en qué unidad va. Anthropic aconseja mejoras concretas en lugar de códigos o trazas de error.[^eng-writing-tools]',
            en: 'It speaks to whoever maintains the code. It doesn’t say which field failed or what unit it goes in. Anthropic advises specific improvements over error codes or tracebacks.[^eng-writing-tools]',
          },
        },
        {
          id: 'check-everything',
          text: {
            es: '«Los datos de la entrega no son válidos. Revíselos todos y vuelva a enviarlos».',
            en: '“The delivery details are not valid. Check all of them and send them again.”',
          },
          correct: false,
          why: {
            es: 'El agente sabe que algo está mal, pero no qué. Podría cambiar un dato correcto o pedírselos todos otra vez al agricultor.',
            en: 'The agent knows that something is wrong but not what. It might change a correct field, or ask the farmer for all of them again.',
          },
        },
        {
          id: 'wait-and-repeat',
          text: {
            es: '«No se pudo registrar la entrega. Espere un minuto y repita la misma llamada».',
            en: '“The delivery could not be recorded. Wait a minute and repeat the same call.”',
          },
          correct: false,
          why: {
            es: 'El peso seguiría escrito con palabras, y la llamada fallaría igual dentro de un minuto. Ese texto es para un error pasajero.',
            en: 'The weight would still be written in words, and the call would fail just the same a minute later. That text is for a transient error.',
          },
        },
      ],
    },
    {
      id: 'quiz-reason-for-the-mother',
      type: 'single',
      objective: 'write-error',
      prompt: {
        es: 'Una empresa de paseos en lancha no lleva niños menores de cinco años en la lancha rápida, y sí en la panorámica. Cuando una madre pide la rápida para su hijo de tres, `book_ride` devuelve `business`, `isRetryable: false` y «min_age_check failed». El agente no repite la llamada. Le dice a la madre «No puedo hacer esa reserva», ella pregunta por qué, y él no sabe contestar. ¿Qué le falta al error?',
        en: 'A boat tour company doesn’t take children under five on its speedboat, but does on its sightseeing boat. When a mother asks for the speedboat for her three-year-old, `book_ride` returns `business`, `isRetryable: false` and “min_age_check failed”. The agent doesn’t repeat the call. It tells the mother, “I can’t make that booking.” She asks why, and it has no answer. What is the error missing?',
      },
      options: [
        {
          id: 'reason-and-option',
          text: {
            es: 'Una explicación para la clienta: la edad mínima y que el niño puede ir en la panorámica',
            en: 'An explanation for the customer: the minimum age, and that the child can go on the other boat',
          },
          correct: true,
          why: {
            es: 'El error ya impide los reintentos, pero no trae palabras que el agente pueda usar con la clienta. Con la regla y la alternativa, contesta la pregunta y quizá haga la reserva.',
            en: 'The error already prevents retries, but it has no words that the agent can use with the customer. With the rule and the alternative, it answers the question and may even make the booking.',
          },
        },
        {
          id: 'send-to-person',
          text: {
            es: 'La categoría `permission`, para que el agente le pase el caso a alguien de la empresa',
            en: 'The category `permission`, so the agent hands the case to someone at the company',
          },
          correct: false,
          why: {
            es: 'A la herramienta no le falta acceso a nada, y la persona le diría a la madre lo mismo que pudo decirle el agente. `business` es la clase correcta.',
            en: 'The tool isn’t missing access to anything, and the person would tell the mother what the agent could have told her. `business` is the right kind.',
          },
        },
        {
          id: 'allow-another-age',
          text: {
            es: 'El dato `isRetryable: true`, para que el agente pueda probar con otros datos del niño',
            en: 'The field `isRetryable: true`, so the agent can try again with other details for the child',
          },
          correct: false,
          why: {
            es: 'Invitaría al agente a cambiar una edad que es correcta. La regla protege a los niños pequeños, y repetir la llamada no la cambia.',
            en: 'It would invite the agent to change an age that is correct. The rule protects small children, and repeating the call doesn’t change it.',
          },
        },
        {
          id: 'full-check-log',
          text: {
            es: 'El registro completo de las comprobaciones, para que el agente encuentre la que falló',
            en: 'The full log of the checks, so the agent can find the one that failed',
          },
          correct: false,
          why: {
            es: 'El error ya dice qué comprobación falló. El registro suma texto interno, y el agente todavía tendría que adivinar qué decirle a la madre.',
            en: 'The error already says which check failed. The log adds internal text, and the agent would still have to guess what to tell the mother.',
          },
        },
      ],
    },
    {
      id: 'quiz-no-such-piano',
      type: 'single',
      objective: 'empty-or-error',
      prompt: {
        es: 'Una tienda vende pianos usados. Cuando la búsqueda termina y no hay pianos de la marca pedida, `find_piano` devuelve `isError: true` y «Sin resultados». El agente repite la búsqueda tres veces y le dice al cliente que el catálogo está fallando. ¿Qué debe devolver la herramienta en ese caso?',
        en: 'A shop sells used pianos. When the search finishes and there are no pianos of the brand requested, `find_piano` returns `isError: true` and “No results”. The agent repeats the search three times and tells the customer that the catalog is failing. What should the tool return in that case?',
      },
      options: [
        {
          id: 'plain-empty',
          text: {
            es: 'Una lista vacía como resultado normal, sin `isError`, porque la búsqueda funcionó',
            en: 'An empty list as a normal result, without `isError`, because the search worked',
          },
          correct: true,
          why: {
            es: 'La búsqueda terminó, y «ninguno» es la respuesta. Sin la marca, el agente la toma como un dato y puede ofrecer otra marca o avisar cuando llegue un piano.',
            en: 'The search finished, and “none” is the answer. Without the flag, the agent takes it as a fact and can offer another brand or let the customer know when one comes in.',
          },
        },
        {
          id: 'error-no-retry',
          text: {
            es: 'El mismo error con `isRetryable: false`, para que el agente no repita la búsqueda',
            en: 'The same error with `isRetryable: false`, so the agent doesn’t repeat the search',
          },
          correct: false,
          why: {
            es: 'Se acabarían las repeticiones, y el agente seguiría creyendo que la búsqueda falló. Podría culpar otra vez al catálogo.',
            en: 'The repeats would end, and the agent would still believe that the search failed. It might blame the catalog again.',
          },
        },
        {
          id: 'transient-error',
          text: {
            es: 'El mismo error con la categoría `transient`, porque un piano puede llegar mañana',
            en: 'The same error with the category `transient`, because a piano may come in tomorrow',
          },
          correct: false,
          why: {
            es: 'Le pediría al agente que repita ahora una búsqueda que dará lo mismo. Pasajera es la falla de un servicio, y aquí ningún servicio falló.',
            en: 'It would ask the agent to repeat now a search that will give the same result. Transient describes a service that fails, and here no service failed.',
          },
        },
        {
          id: 'other-brands',
          text: {
            es: 'Una lista con pianos de otras marcas, para que el resultado nunca quede vacío',
            en: 'A list of pianos from other brands, so the result is never left empty',
          },
          correct: false,
          why: {
            es: 'La herramienta contestaría otra pregunta sin avisar, y el agente podría presentar esos pianos como los de la marca pedida. Ofrecer otra marca es decisión del agente.',
            en: 'The tool would answer a different question without saying so, and the agent might present those pianos as the brand requested. Offering another brand is for the agent to decide.',
          },
        },
      ],
    },
    {
      id: 'quiz-window-never-opened',
      type: 'single',
      objective: 'write-error',
      prompt: {
        es: 'En un invernadero, `open_vent` abre las ventanas del techo por MCP. Cuando una se traba, la herramienta devuelve un resultado normal con el texto «Error: la ventana 12 no respondió». La aplicación cuenta esas llamadas como exitosas, y a veces el agente informa que la ventana se abrió. ¿Qué cambio corrige la causa?',
        en: 'In a greenhouse, `open_vent` opens the roof vents through MCP. When one gets stuck, the tool returns a normal result with the text “Error: vent 12 did not respond”. The application counts those calls as successful, and the agent sometimes reports that the vent opened. Which change fixes the cause?',
      },
      options: [
        {
          id: 'set-the-flag',
          text: {
            es: 'Devolver el texto con `isError: true`, para que la llamada cuente como una falla',
            en: 'Return the text with `isError: true`, so the call counts as a failure',
          },
          correct: true,
          why: {
            es: 'En MCP, un resultado sin `isError` es un éxito, diga lo que diga su texto.[^mcp-spec-schema] Con la marca, la aplicación cuenta la falla y Claude la recibe como un error.',
            en: 'In MCP, a result without `isError` is a success, whatever its text says.[^mcp-spec-schema] With the flag, the application counts the failure and Claude gets it as an error.',
          },
        },
        {
          id: 'louder-text',
          text: {
            es: 'Empezar el texto con «ERROR CRÍTICO», para que Claude no lo confunda con un éxito',
            en: 'Start the text with “CRITICAL ERROR”, so Claude doesn’t mistake it for a success',
          },
          correct: false,
          why: {
            es: 'Para la aplicación, la llamada seguiría siendo un éxito. Claude tal vez lo note más, pero dependería de cómo lea una frase.',
            en: 'To the application, the call would still be a success. Claude might notice it more, but that would depend on how it reads a sentence.',
          },
        },
        {
          id: 'protocol-error',
          text: {
            es: 'Devolver un error de protocolo de MCP, en lugar de un resultado con la falla',
            en: 'Return an MCP protocol error, in place of a result that reports the failure',
          },
          correct: false,
          why: {
            es: 'Esos errores son para una solicitud mal formada o una herramienta que no existe, y la aplicación puede no mostrárselos a Claude.[^mcp-spec-tools] La ventana falló dentro de la herramienta.',
            en: 'Those errors are for a malformed request or a tool that doesn’t exist, and the application may not show them to Claude.[^mcp-spec-tools] The vent failed inside the tool.',
          },
        },
        {
          id: 'category-without-flag',
          text: {
            es: 'Agregar `errorCategory: transient` al texto, y dejar el resultado como está',
            en: 'Add `errorCategory: transient` to the text, and leave the result as it is',
          },
          correct: false,
          why: {
            es: 'La clase le ayuda a Claude a decidir, pero la aplicación seguiría contando un éxito. Los datos del error acompañan a la marca y no la reemplazan.',
            en: 'The kind helps Claude decide, but the application would still count a success. The metadata goes along with the flag and doesn’t replace it.',
          },
        },
      ],
    },
    {
      id: 'quiz-sixth-train-company',
      type: 'single',
      objective: 'recover-nearby',
      prompt: {
        es: 'Una editorial de guías de viaje junta los horarios de seis compañías de trenes por medio de un subagente. Cinco contestan. La sexta exige un permiso que el subagente no tiene. Al coordinador le llega solo `permission` y «Acceso denegado», y encarga las seis consultas otra vez, desde cero. ¿Qué debió incluir el informe del subagente?',
        en: 'A travel guide publisher collects the timetables of six train companies through a subagent. Five answer. The sixth requires a permission that the subagent doesn’t have. All the coordinator gets is `permission` and “Access denied”, and it orders the six queries again from scratch. What should the subagent’s report have included?',
      },
      options: [
        {
          id: 'partial-and-attempted',
          text: {
            es: 'Los cinco horarios que ya tenía, qué compañía falta y qué intentó con ella',
            en: 'The five timetables it had, which company is missing and what it attempted with it',
          },
          correct: true,
          why: {
            es: 'Con los resultados parciales, el coordinador conserva cinco horarios y se ocupa solo del sexto. Saber qué se intentó evita que encargue otra vez lo mismo.',
            en: 'With the partial results, the coordinator keeps five timetables and deals only with the sixth. Knowing what was attempted keeps it from asking for the same thing again.',
          },
        },
        {
          id: 'retry-allowed',
          text: {
            es: 'El dato `isRetryable: true`, para que el coordinador sepa que puede insistir',
            en: 'The field `isRetryable: true`, so the coordinator knows that it can try again',
          },
          correct: false,
          why: {
            es: 'La compañía negaría el acceso otra vez. El coordinador ya está repitiendo de más, y seguiría sin saber que hay cinco horarios listos.',
            en: 'The company would deny access again. The coordinator is already repeating too much, and it still wouldn’t know that five timetables are ready.',
          },
        },
        {
          id: 'five-as-complete',
          text: {
            es: 'Los cinco horarios como un resultado completo, sin mencionar a la sexta compañía',
            en: 'The five timetables as a complete result, with no mention of the sixth company',
          },
          correct: false,
          why: {
            es: 'El coordinador daría la guía por terminada con cinco compañías. Los horarios sirven, y el informe tiene que decir cuál falta.',
            en: 'The coordinator would take the guide as finished with five companies. The timetables are useful, and the report has to say which one is missing.',
          },
        },
        {
          id: 'every-message',
          text: {
            es: 'Todos los mensajes que cruzó con las compañías, para que el coordinador los revise',
            en: 'Every message it exchanged with the companies, for the coordinator to go over',
          },
          correct: false,
          why: {
            es: 'El coordinador tendría que buscar los horarios entre páginas de mensajes. Necesita el resumen de lo que hay, lo que falta y lo que se intentó.',
            en: 'The coordinator would have to look for the timetables among pages of messages. It needs a summary of what there is, what is missing and what was attempted.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-flag',
      front: {
        es: '¿Qué dice `isError: true` en el resultado de una herramienta MCP, y qué pasa si falta?',
        en: 'What does `isError: true` say in an MCP tool’s result, and what if it is missing?',
      },
      back: {
        es: 'Que la llamada falló. Si falta, la llamada cuenta como exitosa.',
        en: 'That the call failed. If it is missing, the call counts as successful.',
      },
    },
    {
      id: 'card-four-kinds',
      front: {
        es: '¿Cuáles son las cuatro clases de error de la guía?',
        en: 'What are the guide’s four kinds of error?',
      },
      back: {
        es: 'Pasajero (transient), de validación (validation), de negocio (business) y de permiso (permission).',
        en: 'Transient, validation, business and permission.',
      },
    },
    {
      id: 'card-next-step',
      front: {
        es: '¿Qué hace el agente con cada clase de error?',
        en: 'What does the agent do with each kind of error?',
      },
      back: {
        es: 'Pasajero: repite, con un límite. Validación: corrige el dato. Negocio: explica la regla. Permiso: pasa el caso a quien tiene acceso.',
        en: 'Transient: repeats, up to a limit. Validation: corrects the input. Business: explains the rule. Permission: hands the case to someone with access.',
      },
    },
    {
      id: 'card-three-facts',
      front: {
        es: 'Además de la marca, ¿qué tres datos ayudan al agente a elegir?',
        en: 'Besides the flag, which three facts help the agent choose?',
      },
      back: {
        es: '`errorCategory`, `isRetryable` y una descripción que diga qué pasó y qué sigue. Van en el texto de `content`.',
        en: '`errorCategory`, `isRetryable` and a description of what happened and what’s next. They go in the text of `content`.',
      },
    },
    {
      id: 'card-business-rule',
      front: {
        es: '¿Qué debe llevar el error cuando una regla del negocio impide algo?',
        en: 'What should the error have when a business rule is in the way?',
      },
      back: {
        es: '`isRetryable: false` (la guía escribe `retriable: false`) y una explicación que el cliente entienda.',
        en: '`isRetryable: false` (the guide writes `retriable: false`) and a customer-friendly explanation.',
      },
    },
    {
      id: 'card-empty',
      front: {
        es: 'Una búsqueda terminó y no encontró nada. ¿Es un error?',
        en: 'A search finished and found nothing. Is it an error?',
      },
      back: {
        es: 'No. Es un resultado vacío válido y va sin `isError`. Si la búsqueda no se pudo hacer, sí es un error.',
        en: 'No. It is a valid empty result and goes without `isError`. If the search couldn’t run, then it is an error.',
      },
    },
    {
      id: 'card-uniform',
      front: {
        es: '¿Por qué «Operation failed» es un mal error para un agente?',
        en: 'Why is “Operation failed” a bad error for an agent?',
      },
      back: {
        es: 'Es igual para todas las causas. El agente no puede saber si debe repetir, corregir, explicar o llamar a una persona.',
        en: 'It is the same for every cause. The agent can’t know whether to repeat, correct, explain or bring in a person.',
      },
    },
    {
      id: 'card-subagent',
      front: {
        es: '¿Qué errores le informa un subagente al coordinador?',
        en: 'Which errors does a subagent report to the coordinator?',
      },
      back: {
        es: 'Los que no pudo resolver, junto con los resultados parciales y lo que intentó.',
        en: 'The ones it couldn’t solve, along with the partial results and what it attempted.',
      },
    },
  ],
}
