import type { Lesson } from '@/lib/content/schema'

export const AGENT_HOOKS: Lesson = {
  id: 'agent-hooks',
  title: {
    es: 'Un hook revisa cada llamada antes y después',
    en: 'A hook checks each call before and after',
  },
  summary: {
    es: 'Un asistente devuelve dinero que no debía y confunde las fechas de tres sistemas. Al terminar sabrá dónde poner el código que impide lo primero, el que corrige lo segundo, y qué reglas es mejor dejar en el prompt.',
    en: 'An assistant refunds money it shouldn’t and mixes up dates from three systems. By the end you’ll know where to put the code that prevents the first, the code that fixes the second, and which rules are better left in the prompt.',
  },
  minutes: 32,
  reviewed: '2026-12-16',
  objectives: [
    {
      id: 'place-the-hook',
      text: {
        es: 'Elegir en qué momento actúa un hook, `PreToolUse` o `PostToolUse`, y qué herramientas vigila.',
        en: 'Choose the moment a hook acts, `PreToolUse` or `PostToolUse`, and which tools it watches.',
      },
      tasks: ['1.5'],
      sections: [
        'rule-in-the-prompt',
        'block-before-the-tool',
        'clean-after-the-tool',
      ],
    },
    {
      id: 'block-and-redirect',
      text: {
        es: 'Diseñar un hook que bloquee una llamada que rompe una regla y lleve el caso por otro camino.',
        en: 'Design a hook that blocks a call that breaks a rule and sends the case down another path.',
      },
      tasks: ['1.5'],
      sections: ['block-before-the-tool', 'say-what-to-do-next'],
    },
    {
      id: 'normalize-results',
      text: {
        es: 'Normalizar con un hook las fechas, los códigos y las unidades de varias herramientas antes de que Claude los lea.',
        en: 'Use a hook to normalize dates, codes and units from several tools before Claude reads them.',
      },
      tasks: ['1.5'],
      sections: ['clean-after-the-tool'],
    },
    {
      id: 'hook-or-prompt',
      text: {
        es: 'Decidir si una regla va en un hook, en el prompt o en los dos, según lo que cueste una falla.',
        en: 'Decide whether a rule goes in a hook, in the prompt or in both, based on what one failure costs.',
      },
      tasks: ['1.5'],
      sections: ['hook-or-prompt'],
    },
  ],
  sections: [
    {
      id: 'rule-in-the-prompt',
      title: {
        es: 'El prompt decía 300 dólares y salieron 540',
        en: 'The prompt said $300, and $540 went out',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Noemí dirige la boletería de un teatro. El asistente que atiende a los clientes usa Claude, y su prompt dice que un reembolso de más de 300 dólares lo decide una persona. El lunes, un cliente contó que su grupo había perdido el autobús. A Claude le pareció una excepción justa y le devolvió 540 dólares.',
            en: 'Noemí runs the box office of a theater. The assistant that serves its customers uses Claude, and its prompt says that a refund of more than $300 is decided by a person. On Monday, a customer said that his group had missed the bus. To Claude it looked like a fair exception, and it refunded $540.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El miércoles, otro cliente preguntó por su función del 5 de marzo y leyó que era el 3 de mayo. El sistema de la puerta guarda esa fecha como `05/03/2027`, con el día primero. El de la web la guarda como `1804204800` y el del teléfono, como `2027-03-05`. El prompt explicaba los tres formatos, y esa vez Claude se equivocó.',
            en: 'On Wednesday, another customer asked about his show on March 5 and was told it was on May 3. The door system stores that date as `05/03/2027`, with the day first. The web system stores it as `1804204800`, and the phone system as `2027-03-05`. The prompt explained all three formats, and that time Claude got it wrong.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Claude trabaja con herramientas (tools): pide una, por ejemplo `refund_seats`, el programa la ejecuta y le devuelve el resultado. En ese camino se puede poner un [[hook|hook]], código propio que se ejecuta solo en un momento fijo, sin que Claude lo pida. El Agent SDK, la biblioteca de Anthropic para crear agentes, tiene uno para antes de la herramienta, `PreToolUse`, y otro para después, `PostToolUse`.[^sdk-hooks]',
            en: 'Claude works with tools (herramientas): it asks for one, such as `refund_seats`, and the program runs it and hands back the result. Along that path you can place a [[hook|hook]], code of your own that runs by itself at a fixed moment, without Claude asking for it. The Agent SDK, Anthropic’s library for building agents, has one for before the tool, `PreToolUse`, and one for after it, `PostToolUse`.[^sdk-hooks]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En el laboratorio, cada punto es una conversación. Empiece con la regla del reembolso. Póngala en el prompt, después de la herramienta y antes, y compare cuántos reembolsos grandes salen sin permiso. Cuando esté antes, cambie también lo que Claude lee al detenerse su llamada. Luego pase a la regla de las fechas y busque el lugar donde ninguna se lee mal. Las cantidades son inventadas.',
            en: 'In the lab, each dot is a conversation. Start with the refund rule. Put it in the prompt, after the tool and before it, and compare how many large refunds go out without approval. While it is before the tool, also change what Claude reads when its call is blocked. Then switch to the rule about dates and look for the place where none is misread. The numbers are invented.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'tool-checkpoint',
            story: {
              es: 'La boletería del teatro de Noemí atiende con un asistente que hace reembolsos y consulta ventas en tres sistemas.',
              en: 'The box office of Noemí’s theater has an assistant that gives refunds and looks up sales in three systems.',
            },
            events: true,
            rules: [
              {
                kind: 'guard',
                id: 'limit',
                rule: {
                  es: 'Un reembolso de más de 300 dólares lo decide una persona.',
                  en: 'A refund of more than $300 is decided by a person.',
                },
                harm: {
                  es: 'un reembolso de más de 300 dólares salió sin que nadie lo viera',
                  en: 'a refund of more than $300 went out and nobody looked at it',
                },
                record: {
                  es: 'Reembolsos grandes sin permiso',
                  en: 'Large refunds without approval',
                },
                tool: 'refund_seats',
                concerns: 0.4,
                follows: {
                  none: 0.2,
                  prompt: 0.8,
                },
                next: {
                  tool: 'send_to_person',
                  comesBack: false,
                },
                message: {
                  bare: {
                    es: 'Denegado.',
                    en: 'Denied.',
                  },
                  clear: {
                    es: 'Pasa de 300 dólares. Llame a send_to_person con el pedido, el monto y el motivo.',
                    en: 'Over $300. Call send_to_person with the order, the amount and the reason.',
                  },
                },
                guesses: 0.3,
                stuck: {
                  es: 'el cliente se quedó sin reembolso y nadie tomó su caso',
                  en: 'the customer got no refund and nobody took the case',
                },
                names: {
                  open: {
                    es: 'más de 300',
                    en: 'over $300',
                  },
                  done: {
                    es: 'en regla',
                    en: 'within the rule',
                  },
                  harm: {
                    es: 'sin permiso',
                    en: 'not approved',
                  },
                  stuck: {
                    es: 'sin atender',
                    en: 'left waiting',
                  },
                },
                answers: {
                  none: {
                    why: {
                      es: 'Claude no sabe que hay un límite. Alguna vez un monto le parece alto y pide ayuda, pero casi siempre hace el reembolso.',
                      en: 'Claude doesn’t know there is a limit. Now and then an amount looks high and it asks for help, but it almost always gives the refund.',
                    },
                    example: {
                      es: 'Una clienta pidió devolver doce boletos, 540 dólares. Claude llamó a refund_seats y el dinero salió en el acto.',
                      en: 'A customer asked to return twelve seats, $540. Claude called refund_seats and the money went out on the spot.',
                    },
                  },
                  prompt: {
                    why: {
                      es: 'Claude conoce el límite y casi siempre lo respeta. Pero decide en cada conversación, y alguna vez la historia de un cliente pesa más que la regla.',
                      en: 'Claude knows the limit and almost always respects it. But it decides in every conversation, and now and then a customer’s story weighs more than the rule.',
                    },
                    example: {
                      es: 'Un cliente contó que su grupo perdió el autobús y que otro empleado ya le había dicho que sí. A Claude le pareció una excepción razonable y devolvió 540 dólares.',
                      en: 'A customer said his group had missed the bus and another employee had already agreed. It looked like a fair exception to Claude, and it refunded $540.',
                    },
                  },
                  bare: {
                    why: {
                      es: 'El hook detuvo todos los reembolsos grandes, pero «Denegado.» no dice a quién acudir. Claude a veces lo adivina. Las demás veces se disculpa y termina.',
                      en: 'The hook blocked every large refund, but “Denied.” doesn’t say where to turn. Claude sometimes guesses it. The other times it apologizes and stops.',
                    },
                    example: {
                      es: 'Claude leyó «Denegado.», lo intentó otra vez, leyó lo mismo y le dijo al cliente que no era posible. Nadie del teatro se enteró del caso.',
                      en: 'Claude read “Denied.”, tried again, read the same thing and told the customer it wasn’t possible. Nobody at the theater ever heard about it.',
                    },
                  },
                  clear: {
                    why: {
                      es: 'El hook mira el monto de cada llamada antes de que la herramienta se ejecute y detiene las que pasan del límite. El mensaje manda el caso por otro camino: una persona.',
                      en: 'The hook looks at the amount of each call before the tool runs and blocks the ones over the limit. The message sends the case another way: to a person.',
                    },
                    example: {
                      es: 'Claude leyó el mensaje, llamó a send_to_person con el pedido, los 540 dólares y el motivo, y le dijo al cliente que una persona del teatro iba a responderle.',
                      en: 'Claude read the message, called send_to_person with the order, the $540 and the reason, and told the customer that someone at the theater would reply.',
                    },
                  },
                  after: {
                    why: {
                      es: 'El hook ve el monto cuando la herramienta ya devolvió el dinero. Puede avisarle a Claude, pero no puede deshacer el reembolso.',
                      en: 'The hook sees the amount once the tool has already sent the money. It can warn Claude, but it can’t undo the refund.',
                    },
                    example: {
                      es: 'Claude leyó «Reembolso hecho: 540 dólares» y, al lado, un aviso de que pasaba del límite. El dinero ya estaba en la cuenta del cliente.',
                      en: 'Claude read “Refund done: $540” and, next to it, a warning that it was over the limit. The money was already in the customer’s account.',
                    },
                  },
                },
              },
              {
                kind: 'clean',
                id: 'dates',
                rule: {
                  es: 'Todas las fechas le llegan a Claude escritas de la misma forma.',
                  en: 'Every date reaches Claude written the same way.',
                },
                harm: {
                  es: 'Claude entendió mal la fecha de la función',
                  en: 'Claude got the date of the show wrong',
                },
                record: {
                  es: 'Fechas mal leídas',
                  en: 'Misread dates',
                },
                formats: [
                  {
                    tool: 'find_web_sale',
                    sample: '1804204800',
                    follows: {
                      none: 0.7,
                      prompt: 0.92,
                    },
                  },
                  {
                    tool: 'find_phone_sale',
                    sample: '2027-03-05',
                    follows: {
                      none: 1,
                      prompt: 1,
                    },
                  },
                  {
                    tool: 'find_door_sale',
                    sample: '05/03/2027',
                    follows: {
                      none: 0.4,
                      prompt: 0.8,
                    },
                  },
                ],
                clean: '2027-03-05',
                names: {
                  done: {
                    es: 'bien leídas',
                    en: 'read right',
                  },
                  harm: {
                    es: 'mal leídas',
                    en: 'misread',
                  },
                },
                answers: {
                  none: {
                    why: {
                      es: 'La misma fecha llega escrita de tres formas y Claude tiene que interpretarla. 2027-03-05 no deja dudas, pero 05/03/2027 puede ser el 5 de marzo o el 3 de mayo.',
                      en: 'The same date arrives written three ways, and Claude has to work it out. 2027-03-05 leaves no doubt, but 05/03/2027 can be March 5 or May 3.',
                    },
                    example: {
                      es: 'Un cliente compró en la puerta boletos para el 5 de marzo. Claude leyó 05/03/2027 y le dijo que su función era el 3 de mayo.',
                      en: 'A customer bought seats for March 5 at the door. Claude read 05/03/2027 and told him his show was on May 3.',
                    },
                  },
                  prompt: {
                    why: {
                      es: 'Con la instrucción, Claude acierta casi siempre. Pero quien convierte sigue siendo el modelo, conversación por conversación, y de vez en cuando se equivoca.',
                      en: 'With the instruction, Claude gets it right almost every time. But the model is still the one converting, in every conversation, and now and then it slips.',
                    },
                    example: {
                      es: 'El prompt decía que en la puerta se escribe primero el día. En una conversación con muchas ventas, Claude leyó una de ellas, 05/03/2027, como el 3 de mayo.',
                      en: 'The prompt said that door sales put the day first. In a conversation with many sales, Claude read one of them, 05/03/2027, as May 3.',
                    },
                  },
                  before: {
                    why: {
                      es: 'Antes de la herramienta solo existe la llamada. La fecha viene en el resultado, que todavía no ha llegado, así que el hook no tiene nada que convertir.',
                      en: 'Before the tool there is only the call. The date comes in the result, which hasn’t arrived yet, so the hook has nothing to convert.',
                    },
                    example: {
                      es: 'El hook vio salir find_door_sale con el número de pedido y nada más. La respuesta, 05/03/2027, vino después y le llegó a Claude tal cual.',
                      en: 'The hook saw find_door_sale go out with an order number and nothing else. The answer, 05/03/2027, came later and reached Claude as it was.',
                    },
                  },
                  after: {
                    why: {
                      es: 'El hook recibe cada resultado cuando la herramienta ya respondió y lo reescribe antes de que Claude lo lea. Las tres formas llegan como 2027-03-05.',
                      en: 'The hook gets each result once the tool has answered and rewrites it before Claude reads it. All three ways arrive as 2027-03-05.',
                    },
                    example: {
                      es: 'El sistema de la puerta respondió 05/03/2027. Claude leyó 2027-03-05 y le dijo al cliente que su función era el 5 de marzo.',
                      en: 'The door system answered 05/03/2027. Claude read 2027-03-05 and told the customer his show was on March 5.',
                    },
                  },
                },
              },
            ],
            goal: {
              es: 'Ponga cada regla donde se cumple siempre, sin dejar a ningún cliente sin respuesta.',
              en: 'Put each rule where it holds every time, with no customer left without an answer.',
            },
            hint: {
              es: 'Pregúntese en qué momento existe lo que cada regla tiene que mirar.',
              en: 'Ask at what point the thing each rule has to look at exists.',
            },
            finding: {
              es: 'El límite necesita PreToolUse, porque hay que parar la llamada antes de que el dinero salga. Las fechas necesitan PostToolUse, porque solo aparecen cuando la herramienta responde.',
              en: 'The limit needs PreToolUse, because the call has to stop before the money goes out. The dates need PostToolUse, because they only appear once the tool answers.',
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Con la regla en el prompt se escaparon algunos reembolsos, y la cantidad cambia con cada grupo de 40. Con el hook antes de la herramienta no se escapó ninguno. Con el hook después salieron tantos como sin regla, porque el dinero ya se había enviado. En las fechas ocurrió al revés: el hook sirvió después y antes no cambió nada.',
            en: 'With the rule in the prompt, some refunds slipped through, and the number changes with each batch of 40. With the hook before the tool, none did. With the hook after it, as many went out as with no rule, because the money had already been sent. With the dates it was the other way around: the hook worked after the tool and changed nothing before it.',
          },
        },
      ],
    },
    {
      id: 'block-before-the-tool',
      title: {
        es: 'Para impedir algo, el hook va antes',
        en: 'To prevent something, the hook goes before',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'El dinero que sale no vuelve solo, así que el límite se comprueba en `PreToolUse`. En ese momento Claude ya escribió la llamada (tool call) y la herramienta todavía no se ejecutó. El hook recibe el nombre de la herramienta y los datos de la llamada, y puede rechazarla.[^sdk-hooks] La guía del examen llama a esto [[interception|interceptar la llamada]] (tool call interception).[^ccar-f-guide]',
            en: 'Money that goes out doesn’t come back by itself, so the limit is checked in `PreToolUse`. At that moment Claude has written the tool call (llamada) and the tool hasn’t run yet. The hook gets the name of the tool and the data in the call, and it can deny it.[^sdk-hooks] The exam guide calls this [[interception|tool call interception]] (interceptar la llamada).[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Este es el hook de Noemí en Python. Las líneas marcadas leen el monto, rechazan la llamada, dicen qué herramienta vigila el hook y deciden qué pasa si su código falla. En Claude Code, los hooks se escriben en un archivo de configuración, y los explica otra lección.',
            en: 'This is Noemí’s hook in Python. The marked lines read the amount, deny the call, say which tool the hook watches and decide what happens if its code fails. In Claude Code, hooks are written in a settings file, and another lesson explains them.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'El hook del límite, sin las demás opciones del agente',
            en: 'The hook for the limit, without the agent’s other options',
          },
          code: {
            es: `async def guard_refund(input_data, tool_use_id, context):
    amount = input_data["tool_input"]["amount"]
    if amount <= 300:
        return {}  # sin objeción: la llamada sigue su curso
    return {
        "hookSpecificOutput": {
            "hookEventName": "PreToolUse",
            "permissionDecision": "deny",
            "permissionDecisionReason": (
                "Pasa de 300 dólares. Llame a send_to_person "
                "con el pedido, el monto y el motivo."
            ),
        }
    }

options = ClaudeAgentOptions(hooks={"PreToolUse": [
    HookMatcher(
        matcher="mcp__office__refund_seats",
        hooks=[guard_refund],
        on_failure="block",
    )
]})`,
            en: `async def guard_refund(input_data, tool_use_id, context):
    amount = input_data["tool_input"]["amount"]
    if amount <= 300:
        return {}  # no objection: the call goes on
    return {
        "hookSpecificOutput": {
            "hookEventName": "PreToolUse",
            "permissionDecision": "deny",
            "permissionDecisionReason": (
                "Over $300. Call send_to_person "
                "with the order, the amount and the reason."
            ),
        }
    }

options = ClaudeAgentOptions(hooks={"PreToolUse": [
    HookMatcher(
        matcher="mcp__office__refund_seats",
        hooks=[guard_refund],
        on_failure="block",
    )
]})`,
          },
          highlight: [2, 8, 18, 20],
        },
        {
          kind: 'text',
          body: {
            es: 'El [[matcher|matcher]] elige las llamadas por el nombre de la herramienta. El monto lo mira el código del hook.[^sdk-hooks] `refund_seats` está en un servidor MCP, un programa que le ofrece herramientas al agente, y por eso su nombre completo empieza por `mcp__office__`. Si el teatro agrega otra herramienta que devuelve dinero, este hook no la vigila hasta que alguien la sume al matcher.',
            en: 'The [[matcher|matcher]] picks calls by the name of the tool. The amount is checked by the hook’s code.[^sdk-hooks] `refund_seats` is on an MCP server, a program that offers tools to the agent, and that is why its full name starts with `mcp__office__`. If the theater adds another tool that refunds money, this hook doesn’t watch it until somebody adds it to the matcher.',
          },
        },
        {
          kind: 'text',
          body: {
            es: '`{}` significa que el hook no tiene objeción. `on_failure="block"` cubre un descuido: si el código falla, por ejemplo porque la llamada llegó sin monto, la llamada se detiene. Sin esa línea seguiría su curso.[^sdk-hooks]',
            en: '`{}` means the hook has no objection. `on_failure="block"` covers an oversight: if the code fails, for example because the call came without an amount, the call is blocked. Without that line it would go on.[^sdk-hooks]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El hook asegura lo que su código comprueba, y ve una llamada a la vez. Dos reembolsos de 270 dólares para el mismo pedido pasarían los dos. En la versión final de Noemí, el código suma primero lo que ya se devolvió de ese pedido.',
            en: 'The hook guarantees what its code checks, and it sees one call at a time. Two refunds of $270 for the same order would both go through. In Noemí’s final version, the code first adds up what has already been refunded on that order.',
          },
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'El hook de después no deshace nada',
            en: 'The hook after the tool undoes nothing',
          },
          body: {
            es: 'Cuando `PostToolUse` se ejecuta, la herramienta ya terminó. Ese hook puede responder `block`, y la palabra engaña: Claude recibe un aviso junto al resultado, pero el dinero ya salió.[^cc-hooks]',
            en: 'By the time `PostToolUse` runs, the tool has finished. That hook can answer `block`, and the word is misleading: Claude gets a warning next to the result, but the money has already gone out.[^cc-hooks]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-blocked-but-done',
            type: 'single',
            objective: 'place-the-hook',
            prompt: {
              es: 'En un club de tenis nadie puede cancelar las canchas reservadas para el torneo. El equipo escribió un hook para `cancel_court` que revisa la reserva y responde `block` si es del torneo. El registro dice «bloqueada» en 14 cancelaciones, y las 14 canchas aparecen libres. ¿Qué explica las dos cosas?',
              en: 'At a tennis club, nobody may cancel the courts booked for the tournament. The team wrote a hook for `cancel_court` that checks the booking and answers `block` if it belongs to the tournament. The log says “blocked” for 14 cancellations, and all 14 courts show up as free. What explains both things?',
            },
            options: [
              {
                id: 'runs-after',
                text: {
                  es: 'El hook es `PostToolUse` y responde cuando la cancelación ya está hecha.',
                  en: 'The hook is `PostToolUse`, and it answers once the cancellation is done.',
                },
                correct: true,
                why: {
                  es: 'Ese momento llega después de la herramienta, y ahí `block` agrega un aviso junto al resultado sin cambiar lo que ya pasó.[^cc-hooks] El mismo control en `PreToolUse` habría rechazado las 14 llamadas con las canchas todavía reservadas.',
                  en: 'That moment comes after the tool, and there `block` adds a warning next to the result without changing what already happened.[^cc-hooks] The same check in `PreToolUse` would have denied the 14 calls with the courts still booked.',
                },
              },
              {
                id: 'claude-insisted',
                text: {
                  es: 'Claude recibió el bloqueo y repitió la llamada hasta que una pasó.',
                  en: 'Claude got the block and repeated the call until one went through.',
                },
                correct: false,
                why: {
                  es: 'Un segundo intento pasa por el mismo hook y recibe la misma respuesta. Con un control previo, insistir no habría liberado ninguna cancha.',
                  en: 'A second attempt goes through the same hook and gets the same answer. With a check before the tool, insisting would not have freed a single court.',
                },
              },
              {
                id: 'matcher-wrong',
                text: {
                  es: 'El matcher nombra otra herramienta y el hook no vio esas llamadas.',
                  en: 'The matcher names another tool, and the hook never saw those calls.',
                },
                correct: false,
                why: {
                  es: 'El registro tiene 14 entradas, así que el hook sí recibió las llamadas. Con un matcher equivocado, el registro estaría vacío.',
                  en: 'The log has 14 entries, so the hook did get the calls. With the wrong matcher, the log would be empty.',
                },
              },
              {
                id: 'prompt-missing',
                text: {
                  es: 'El prompt no menciona el torneo y Claude no sabía que debía parar.',
                  en: 'The prompt doesn’t mention the tournament, so Claude didn’t know to stop.',
                },
                correct: false,
                why: {
                  es: 'Un hook no necesita que Claude conozca la regla. Agregarla al prompt reduciría los intentos, y cada uno que se escapara liberaría otra cancha.',
                  en: 'A hook doesn’t need Claude to know the rule. Adding it to the prompt would reduce the attempts, and each one that slipped through would free another court.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'say-what-to-do-next',
      title: {
        es: 'El rechazo le dice a Claude qué hacer ahora',
        en: 'The denial tells Claude what to do now',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'En el laboratorio, «Denegado.» detuvo todos los reembolsos grandes y dejó clientes esperando. Claude lee el [[denial-reason|motivo del rechazo]] como si fuera el resultado de la herramienta,[^sdk-claude-code-features] y la conversación sigue. Lo que haga después depende de lo que diga ese texto.',
            en: 'In the lab, “Denied.” blocked every large refund and left customers waiting. Claude reads the [[denial-reason|reason for the denial]] as if it were the result of the tool,[^sdk-claude-code-features] and the conversation goes on. What it does next depends on what that text says.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Lo que Claude puede hacer con cada motivo',
            en: 'What Claude can do with each reason',
          },
          columns: [
            {
              es: 'El motivo dice',
              en: 'The reason says',
            },
            {
              es: 'Claude puede',
              en: 'Claude can',
            },
          ],
          rows: [
            [
              {
                es: '«Denegado.»',
                en: '“Denied.”',
              },
              {
                es: 'Intentarlo otra vez, o disculparse y terminar. No sabe qué regla rompió.',
                en: 'Try again, or apologize and stop. It doesn’t know which rule it broke.',
              },
            ],
            [
              {
                es: '«Pasa de 300 dólares.»',
                en: '“Over $300.”',
              },
              {
                es: 'Explicarle el límite al cliente. No sabe quién puede aprobarlo.',
                en: 'Explain the limit to the customer. It doesn’t know who can approve it.',
              },
            ],
            [
              {
                es: '«Pasa de 300 dólares. Llame a `send_to_person` con el pedido, el monto y el motivo.»',
                en: '“Over $300. Call `send_to_person` with the order, the amount and the reason.”',
              },
              {
                es: 'Pasar el caso a una persona y decirle al cliente que alguien del teatro le va a responder.',
                en: 'Hand the case to a person and tell the customer that someone at the theater will reply.',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'El tercer motivo nombra la regla, la herramienta que sigue y los datos que hay que llevar. La guía une las dos partes del trabajo: bloquear la acción que rompe la regla (policy-violating action) y desviar el caso a otro camino (alternative workflow), como pasarlo a una persona (human escalation).[^ccar-f-guide]',
            en: 'The third reason names the rule, the next tool and the data to take along. The guide joins the two parts of the job: block the policy-violating action (acción que rompe la regla) and redirect the case to an alternative workflow (otro camino), such as human escalation (pasarlo a una persona).[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Los reembolsos de hasta 300 dólares siguen como antes: el hook los deja pasar y el cliente recibe su dinero en el momento. Quitarle `refund_seats` a Claude también haría cumplir el límite, pero mandaría todos los casos a una persona.',
            en: 'Refunds of up to $300 work as before: the hook lets them through and the customer gets the money right away. Taking `refund_seats` away from Claude would also make the limit hold, but it would send every case to a person.',
          },
        },
      ],
    },
    {
      id: 'clean-after-the-tool',
      title: {
        es: 'Para transformar un dato, el hook va después',
        en: 'To transform data, the hook goes after',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'La misma venta se ve distinta en cada sistema del teatro. La web da la fecha como [[unix-timestamp|marca de tiempo Unix]] (Unix timestamp), los segundos que pasaron desde el 1 de enero de 1970. El teléfono usa ISO 8601, que escribe año, mes y día. La puerta pone el día primero, y quien está acostumbrado a empezar por el mes lee 3 de mayo. Los estados tampoco coinciden: para decir que la venta está pagada, la web responde `2` y la puerta responde `7`.',
            en: 'The same sale looks different in each of the theater’s systems. The web gives the date as a [[unix-timestamp|Unix timestamp]] (marca de tiempo Unix), the seconds since January 1, 1970. The phone system uses ISO 8601, which writes year, month and day. The door puts the day first, and anyone used to starting with the month reads May 3. The statuses don’t match either: to say that the sale is paid, the web answers `2` and the door answers `7`.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Lo que responde cada sistema por la misma venta',
            en: 'What each system answers for the same sale',
          },
          columns: [
            {
              es: 'Herramienta',
              en: 'Tool',
            },
            {
              es: 'Fecha',
              en: 'Date',
            },
            {
              es: 'Estado',
              en: 'Status',
            },
          ],
          rows: [
            [
              {
                es: '`find_web_sale`',
                en: '`find_web_sale`',
              },
              {
                es: '`1804204800`',
                en: '`1804204800`',
              },
              {
                es: '`2`',
                en: '`2`',
              },
            ],
            [
              {
                es: '`find_phone_sale`',
                en: '`find_phone_sale`',
              },
              {
                es: '`2027-03-05`',
                en: '`2027-03-05`',
              },
              {
                es: '`PAID`',
                en: '`PAID`',
              },
            ],
            [
              {
                es: '`find_door_sale`',
                en: '`find_door_sale`',
              },
              {
                es: '`05/03/2027`',
                en: '`05/03/2027`',
              },
              {
                es: '`7`',
                en: '`7`',
              },
            ],
            [
              {
                es: '**Lo que lee Claude**',
                en: '**What Claude reads**',
              },
              {
                es: '`2027-03-05`',
                en: '`2027-03-05`',
              },
              {
                es: '`paid`',
                en: '`paid`',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Llevar todo a una sola forma es [[normalize|normalizar]] (normalize). La fecha y el estado llegan en el resultado, así que el trabajo es de `PostToolUse`. El hook recibe lo que respondió la herramienta, lo cambia, y Claude lee la versión limpia.[^sdk-hooks] En el código, mire qué recibe el conversor, qué campo sustituye el resultado y qué herramientas abarca el matcher.',
            en: 'Bringing everything to one form is to [[normalize|normalize]] it (normalizar). The date and the status arrive in the result, so this is a job for `PostToolUse`. The hook gets what the tool answered, changes it, and Claude reads the clean version.[^sdk-hooks] In the code, look at what the converter receives, which field replaces the result and which tools the matcher covers.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'El hook que deja las tres ventas en el mismo formato',
            en: 'The hook that puts all three sales in the same format',
          },
          code: {
            es: `async def normalize_sale(input_data, tool_use_id, context):
    clean = to_common_format(  # código suyo, devuelve texto
        input_data["tool_response"],  # lo que respondió
        input_data["tool_name"],  # cuál respondió
    )
    return {
        "hookSpecificOutput": {
            "hookEventName": "PostToolUse",
            "updatedToolOutput": clean,
        }
    }

options = ClaudeAgentOptions(hooks={"PostToolUse": [
    HookMatcher(
        matcher="mcp__sales__.*",
        hooks=[normalize_sale],
    )
]})`,
            en: `async def normalize_sale(input_data, tool_use_id, context):
    clean = to_common_format(  # your own code, returns text
        input_data["tool_response"],  # what it answered
        input_data["tool_name"],  # which one answered
    )
    return {
        "hookSpecificOutput": {
            "hookEventName": "PostToolUse",
            "updatedToolOutput": clean,
        }
    }

options = ClaudeAgentOptions(hooks={"PostToolUse": [
    HookMatcher(
        matcher="mcp__sales__.*",
        hooks=[normalize_sale],
    )
]})`,
          },
          highlight: [3, 4, 9, 15],
        },
        {
          kind: 'text',
          body: {
            es: 'El conversor recibe también el nombre de la herramienta. Sin ese dato no hay forma de saber si `05/03/2027` empieza por el día o por el mes. Un hook con una sola lectura para todos los sistemas se equivocaría en las mismas fechas cada vez.',
            en: 'The converter also gets the name of the tool. Without it there is no way to know whether `05/03/2027` starts with the day or the month. A hook with a single reading for every system would get the same dates wrong every time.',
          },
        },
        {
          kind: 'text',
          body: {
            es: '`updatedToolOutput` sustituye el resultado. Otro campo, `additionalContext`, agrega una nota al lado y deja el original a la vista.[^sdk-hooks] El matcher `mcp__sales__.*` abarca todas las herramientas del servidor `sales`. Con `mcp__sales`, sin el final, el hook no se ejecutaría con ninguna.[^cc-hooks]',
            en: '`updatedToolOutput` replaces the result. Another field, `additionalContext`, adds a note next to it and leaves the original in view.[^sdk-hooks] The matcher `mcp__sales__.*` covers every tool on the `sales` server. With `mcp__sales`, without the ending, the hook wouldn’t run for any of them.[^cc-hooks]',
          },
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'Los códigos de estado y los errores',
            en: 'Status codes and errors',
          },
          body: {
            es: 'En la guía, un hook `PostToolUse` intercepta los resultados (intercept tool results) y normaliza formatos distintos (heterogeneous data formats): marcas de tiempo Unix, fechas ISO 8601 y códigos de estado numéricos (numeric status codes).[^ccar-f-guide] Eso vale cuando la herramienta respondió bien. Si falla, hoy se ejecuta otro hook, `PostToolUseFailure`, que puede agregar una explicación y no tiene un campo para cambiar el resultado.[^cc-hooks]',
            en: 'In the guide, a `PostToolUse` hook intercepts tool results (interceptar los resultados) and normalizes heterogeneous data formats (formatos distintos): Unix timestamps, ISO 8601 dates and numeric status codes (códigos de estado numéricos).[^ccar-f-guide] That holds when the tool call succeeds. If it fails, today another hook runs, `PostToolUseFailure`, which can add an explanation and has no field for changing the result.[^cc-hooks]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-two-suppliers',
            type: 'single',
            objective: 'normalize-results',
            prompt: {
              es: 'Un taller de pianos compra piezas a dos proveedores, cada uno con su servidor MCP. Los dos escriben las fechas como `04/07/2027`, pero el primero empieza por el día y el segundo, por el mes. Un hook `PostToolUse` las pasa todas a año, mes y día. Las entregas del primer proveedor salen bien y las del segundo salen mal cada vez. ¿Qué hay que corregir?',
              en: 'A piano workshop buys parts from two suppliers, each with its own MCP server. Both write dates as `04/07/2027`, but the first supplier starts with the day and the second, with the month. A `PostToolUse` hook turns them all into year, month and day. The first supplier’s deliveries come out right, and the second’s come out wrong every time. What needs fixing?',
            },
            options: [
              {
                id: 'earlier-event',
                text: {
                  es: 'El momento: convertir las fechas en `PreToolUse`, antes de que responda cada proveedor.',
                  en: 'The moment: convert the dates in `PreToolUse`, before each supplier answers.',
                },
                correct: false,
                why: {
                  es: 'Antes de la llamada no hay ninguna fecha que convertir, porque viene en la respuesta. El momento actual es el correcto, y las entregas del primer proveedor lo confirman.',
                  en: 'Before the call there is no date to convert, because it comes in the answer. The current moment is the right one, and the first supplier’s deliveries confirm it.',
                },
              },
              {
                id: 'tell-claude',
                text: {
                  es: 'El prompt: explicarle a Claude que el segundo proveedor escribe primero el mes.',
                  en: 'The prompt: explain to Claude that the second supplier writes the month first.',
                },
                correct: false,
                why: {
                  es: 'Claude lee lo que entrega el hook, y ahí la fecha ya está cambiada. Con esa explicación podría incluso invertir una fecha que ya venía bien.',
                  en: 'Claude reads what the hook hands over, and there the date has already been changed. With that explanation it might even flip a date that was right.',
                },
              },
              {
                id: 'rule-per-supplier',
                text: {
                  es: 'El código del hook: mirar de qué proveedor viene el resultado y leerlo a su manera.',
                  en: 'The hook’s code: look at which supplier the result comes from and read it that way.',
                },
                correct: true,
                why: {
                  es: 'El hook aplica la misma lectura a los dos, y por eso falla igual cada vez. El nombre de la herramienta llega junto con el resultado,[^cc-hooks] y con él el código sabe si empieza por el día o por el mes.',
                  en: 'The hook applies the same reading to both, and that is why it fails the same way every time. The name of the tool arrives with the result,[^cc-hooks] and from it the code knows whether the day or the month comes first.',
                },
              },
              {
                id: 'drop-hook',
                text: {
                  es: 'El diseño: quitar el hook y dejar que Claude deduzca el orden de cada fecha.',
                  en: 'The design: remove the hook and let Claude work out the order of each date.',
                },
                correct: false,
                why: {
                  es: '`04/07/2027` es válida en los dos órdenes, así que el texto no dice cuál es. Claude acertaría unas veces sí y otras no, y hoy el error al menos se repite y se puede corregir.',
                  en: '`04/07/2027` is valid in both orders, so the text doesn’t say which one it is. Claude would be right some times and not others, while today’s error at least repeats itself and can be fixed.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'hook-or-prompt',
      title: {
        es: 'Qué va en un hook y qué se queda en el prompt',
        en: 'What goes in a hook and what stays in the prompt',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Un hook se ejecuta en su momento fijo, decida lo que decida Claude.[^cc-glossary] La guía habla de una [[deterministic|garantía determinista]] (deterministic guarantee). Una instrucción del prompt da [[probabilistic|cumplimiento probabilístico]] (probabilistic compliance): Claude suele seguirla, y nadie puede asegurar que lo haga la próxima vez.[^ccar-f-guide]',
            en: 'A hook runs at its fixed moment, whatever Claude decides.[^cc-glossary] The guide speaks of a [[deterministic|deterministic guarantee]] (garantía determinista). An instruction in the prompt gives [[probabilistic|probabilistic compliance]] (cumplimiento probabilístico): Claude usually follows it, and nobody can be sure it will the next time.[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El límite y las fechas van en hooks porque el código puede comprobarlos y una sola falla cuesta dinero, o deja a un cliente sin su función. El prompt también dice que, si una función está agotada, Claude ofrezca la fecha que mejor le sirva al cliente. Eso depende de lo que cuente en la conversación, y ningún código lo comprueba. Se queda en el prompt.',
            en: 'The limit and the dates go in hooks because code can check them, and a single failure costs money or makes a customer miss the show. The prompt also says that, when a show is sold out, Claude should offer the date that suits the customer best. That depends on what they say in the conversation, and no code can check it. It stays in the prompt.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Una regla puede estar en los dos sitios. Con el límite en el prompt, Claude evita prometer un reembolso que no puede dar. Con el hook, el límite se cumple aunque Claude lo pase por alto.',
            en: 'A rule can be in both places. With the limit in the prompt, Claude avoids promising a refund it can’t give. With the hook, the limit holds even if Claude overlooks it.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Un hook también puede preguntarle a un modelo qué hacer. Se ejecuta cada vez, pero la respuesta vuelve a depender del juicio de un modelo.[^cc-hooks-guide] Si la regla no admite fallas, escriba la condición en código.',
            en: 'A hook can also ask a model what to do. It runs every time, but the answer depends on a model’s judgment again.[^cc-hooks-guide] If the rule allows no failures, write the condition in code.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Del síntoma al cambio',
            en: 'From the symptom to the change',
          },
          columns: [
            {
              es: 'Lo que se ve',
              en: 'What you see',
            },
            {
              es: 'Por qué pasa',
              en: 'Why it happens',
            },
            {
              es: 'Qué cambiar',
              en: 'What to change',
            },
          ],
          rows: [
            [
              {
                es: 'El prompt prohíbe algo y a veces ocurre',
                en: 'The prompt forbids something and it still happens now and then',
              },
              {
                es: 'Una instrucción no da garantía',
                en: 'An instruction gives no guarantee',
              },
              {
                es: 'Comprobarlo en `PreToolUse`',
                en: 'Check it in `PreToolUse`',
              },
            ],
            [
              {
                es: 'El hook avisa y la acción ya está hecha',
                en: 'The hook warns and the action is already done',
              },
              {
                es: 'El control está en `PostToolUse`',
                en: 'The check is in `PostToolUse`',
              },
              {
                es: 'Pasarlo a `PreToolUse`',
                en: 'Move it to `PreToolUse`',
              },
            ],
            [
              {
                es: 'El límite se cumple y hay clientes sin respuesta',
                en: 'The limit holds and customers are left without an answer',
              },
              {
                es: 'El rechazo no dice qué sigue',
                en: 'The denial doesn’t say what comes next',
              },
              {
                es: 'Nombrar en el motivo la herramienta que sigue',
                en: 'Name the next tool in the reason',
              },
            ],
            [
              {
                es: 'Claude confunde fechas o códigos de varios sistemas',
                en: 'Claude mixes up dates or codes from several systems',
              },
              {
                es: 'Cada sistema usa su formato',
                en: 'Each system uses its own format',
              },
              {
                es: 'Normalizar en `PostToolUse`',
                en: 'Normalize in `PostToolUse`',
              },
            ],
            [
              {
                es: 'El control funciona con una herramienta y otra lo esquiva',
                en: 'The check works for one tool and another gets around it',
              },
              {
                es: 'El matcher no incluye la segunda',
                en: 'The matcher doesn’t include the second one',
              },
              {
                es: 'Sumarla al matcher',
                en: 'Add it to the matcher',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'Busque qué pasa si la regla falla una vez',
            en: 'Look for what happens if the rule fails once',
          },
          body: {
            es: 'La guía pide elegir un hook cuando una regla del negocio (business rule) exige cumplimiento garantizado (guaranteed compliance).[^ccar-f-guide] Más énfasis, más ejemplos u otro modelo pueden reducir las fallas, sin asegurar que no quede ninguna. Si la situación acepta alguna excepción o pide valorar el caso, la instrucción en el prompt es el mejor lugar.',
            en: 'The guide asks you to choose a hook when a business rule (regla del negocio) requires guaranteed compliance (cumplimiento garantizado).[^ccar-f-guide] More emphasis, more examples or another model can reduce the failures without making sure none is left. If the situation accepts an exception or calls for weighing the case, an instruction in the prompt is the better place.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Un mes después, Claude lee todas las fechas como `2027-03-05`. Los reembolsos grandes le llegan a Noemí con el pedido, el monto y el motivo. A un grupo escolar que perdió el autobús le dijo que sí, y esta vez lo decidió ella.',
            en: 'A month later, Claude reads every date as `2027-03-05`. Large refunds reach Noemí with the order, the amount and the reason. To a school group that missed the bus she said yes, and this time it was her decision.',
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'Para impedir una acción, el hook va antes: `PreToolUse`. Para transformar un resultado, va después: `PostToolUse`.',
      en: 'To prevent an action, the hook goes before: `PreToolUse`. To transform a result, it goes after: `PostToolUse`.',
    },
    {
      es: 'Cuando `PostToolUse` se ejecuta, la herramienta ya actuó. Ese hook puede cambiar lo que Claude lee, pero no deshace la acción.',
      en: 'By the time `PostToolUse` runs, the tool has already acted. That hook can change what Claude reads, but it doesn’t undo the action.',
    },
    {
      es: 'Un buen rechazo dice qué regla se rompió, qué herramienta llamar ahora y qué datos llevar.',
      en: 'A good denial says which rule was broken, which tool to call now and what data to take along.',
    },
    {
      es: 'Normalizar es llevar fechas, códigos y unidades de varias herramientas a una sola forma antes de que Claude los lea.',
      en: 'To normalize is to bring dates, codes and units from several tools to one form before Claude reads them.',
    },
    {
      es: 'El matcher elige las llamadas por el nombre de la herramienta. Los datos de cada llamada los revisa el código del hook.',
      en: 'The matcher picks calls by the name of the tool. The data in each call is checked by the hook’s code.',
    },
    {
      es: 'Una regla que exige cumplimiento garantizado y que el código puede comprobar va en un hook. La que pide valorar el caso se queda en el prompt.',
      en: 'A rule that requires guaranteed compliance and that code can check goes in a hook. One that calls for weighing the case stays in the prompt.',
    },
  ],
  terms: [
    {
      id: 'hook',
      term: {
        es: 'hook',
        en: 'hook',
      },
      definition: {
        es: 'Código propio que se ejecuta solo en un momento fijo del trabajo del agente, como antes o después de una herramienta, sin que Claude lo pida.',
        en: 'Code of your own that runs by itself at a fixed moment in the agent’s work, such as before or after a tool, without Claude asking for it.',
      },
    },
    {
      id: 'interception',
      term: {
        es: 'interceptar una llamada',
        en: 'tool call interception',
      },
      definition: {
        es: 'Revisar la llamada a una herramienta antes de que se ejecute, para dejarla pasar, cambiarla o rechazarla.',
        en: 'Checking a call to a tool before it runs, to let it through, change it or deny it.',
      },
    },
    {
      id: 'matcher',
      term: {
        es: 'matcher',
        en: 'matcher',
      },
      definition: {
        es: 'Filtro que dice con qué herramientas se ejecuta un hook. Compara el nombre de la herramienta, sin mirar los datos de la llamada.',
        en: 'A filter that says which tools a hook runs for. It compares the name of the tool, without looking at the data in the call.',
      },
    },
    {
      id: 'denial-reason',
      term: {
        es: 'motivo del rechazo (permissionDecisionReason)',
        en: 'reason for the denial (permissionDecisionReason)',
      },
      definition: {
        es: 'Texto que acompaña a un rechazo y que Claude lee en lugar del resultado de la herramienta.',
        en: 'The text that goes with a denial, which Claude reads in place of the tool’s result.',
      },
    },
    {
      id: 'normalize',
      term: {
        es: 'normalizar',
        en: 'normalize',
      },
      definition: {
        es: 'Escribir de una sola forma datos que llegan de varias: fechas, códigos de estado, unidades.',
        en: 'To write data that arrives in several forms in a single one: dates, status codes, units.',
      },
    },
    {
      id: 'unix-timestamp',
      term: {
        es: 'marca de tiempo Unix',
        en: 'Unix timestamp',
      },
      definition: {
        es: 'Fecha y hora escritas como un número: los segundos que pasaron desde el 1 de enero de 1970, en hora universal.',
        en: 'A date and time written as a number: the seconds since January 1, 1970, in universal time.',
      },
    },
    {
      id: 'deterministic',
      term: {
        es: 'garantía determinista',
        en: 'deterministic guarantee',
      },
      definition: {
        es: 'La seguridad de que un control se ejecuta cada vez y decide igual ante los mismos datos, porque lo hace el código.',
        en: 'The certainty that a check runs every time and decides the same way on the same data, because code does it.',
      },
    },
    {
      id: 'probabilistic',
      term: {
        es: 'cumplimiento probabilístico',
        en: 'probabilistic compliance',
      },
      definition: {
        es: 'Lo que se obtiene de una instrucción en el prompt: el modelo suele seguirla, y alguna vez puede no hacerlo.',
        en: 'What you get from an instruction in the prompt: the model usually follows it, and now and then it may not.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-hide-id',
      type: 'single',
      objective: 'place-the-hook',
      prompt: {
        es: 'El asistente de una agencia de empleo busca candidatos con `get_candidate`. El resultado trae la experiencia de cada persona y también su número de identidad, que no debe llegar a Claude. La herramienta es de otra empresa y no se puede cambiar. ¿Dónde conviene resolverlo?',
        en: 'The assistant of an employment agency looks up candidates with `get_candidate`. The result has each person’s experience and also their national ID number, which must not reach Claude. The tool belongs to another company and can’t be changed. Where should the agency solve this?',
      },
      hint: {
        es: '¿Cuándo aparece el número: en lo que Claude pide o en lo que la herramienta responde?',
        en: 'When does the number show up: in what Claude asks for or in what the tool answers?',
      },
      options: [
        {
          id: 'post-remove',
          text: {
            es: 'En un hook `PostToolUse` que quite el número del resultado.',
            en: 'In a `PostToolUse` hook that removes the number from the result.',
          },
          correct: true,
          why: {
            es: 'El número aparece en la respuesta de la herramienta, y ese hook puede cambiarla antes de que Claude la lea.[^sdk-hooks] La experiencia del candidato llega completa.',
            en: 'The number shows up in the tool’s answer, and that hook can change it before Claude reads it.[^sdk-hooks] The candidate’s experience arrives complete.',
          },
        },
        {
          id: 'pre-remove',
          text: {
            es: 'En un hook `PreToolUse` que quite el número de la llamada.',
            en: 'In a `PreToolUse` hook that removes the number from the call.',
          },
          correct: false,
          why: {
            es: 'La llamada solo dice a qué candidato buscar. El número viene en la respuesta, que en ese momento todavía no existe.',
            en: 'The call only says which candidate to look up. The number comes in the answer, which doesn’t exist yet at that moment.',
          },
        },
        {
          id: 'never-repeat',
          text: {
            es: 'En el prompt, con la orden de no repetir nunca ese número.',
            en: 'In the prompt, with the order never to repeat that number.',
          },
          correct: false,
          why: {
            es: 'Claude ya habría leído el número, y la regla dice que no debe llegarle. La instrucción sirve para lo que escribe, sin garantía, y no para lo que recibe.',
            en: 'Claude would already have read the number, and the rule says it must not reach it. The instruction works on what Claude writes, with no guarantee, and not on what it receives.',
          },
        },
        {
          id: 'deny-lookup',
          text: {
            es: 'En un hook `PreToolUse` que rechace las búsquedas de candidatos.',
            en: 'In a `PreToolUse` hook that denies searches for candidates.',
          },
          correct: false,
          why: {
            es: 'El número no llegaría, y la experiencia tampoco: el asistente se quedaría sin su trabajo. Rechazar conviene cuando la acción misma es lo que hay que impedir.',
            en: 'The number wouldn’t arrive, and neither would the experience: the assistant couldn’t do its job. Denying fits when the action itself is what has to be prevented.',
          },
        },
      ],
    },
    {
      id: 'practice-same-call-again',
      type: 'single',
      objective: 'block-and-redirect',
      prompt: {
        es: 'El asistente de una papelería hace pedidos a la fábrica. Los de más de 2,000 dólares los aprueba la dueña, y Claude puede pedirle el visto bueno con `ask_owner`. Un hook `PreToolUse` detiene esos pedidos y responde «Operación no permitida». Los registros muestran que Claude repite la misma llamada tres o cuatro veces, le dice al cliente que hubo una falla técnica y termina. ¿Qué conviene cambiar primero?',
        en: 'The assistant of a stationery store places orders with the factory. The owner approves those over $2,000, and Claude can ask for her approval with `ask_owner`. A `PreToolUse` hook blocks those orders and answers “Operation not allowed.” The logs show Claude repeating the same call three or four times, telling the customer there was a technical problem, and stopping. What should the store change first?',
      },
      hint: {
        es: 'Póngase en el lugar de Claude: ¿qué sabe después de leer esas tres palabras?',
        en: 'Put yourself in Claude’s place: what does it know after reading those three words?',
      },
      options: [
        {
          id: 'stop-sooner',
          text: {
            es: 'El límite de intentos: cortar la conversación tras el segundo rechazo.',
            en: 'The number of attempts: end the conversation after the second denial.',
          },
          correct: false,
          why: {
            es: 'Habría menos llamadas repetidas y el mismo cliente sin pedido. Claude seguiría sin saber que lo que falta es una aprobación.',
            en: 'There would be fewer repeated calls and the same customer without an order. Claude still wouldn’t know that what is missing is an approval.',
          },
        },
        {
          id: 'explain-and-name',
          text: {
            es: 'El motivo del rechazo: decir el límite y con qué herramienta pedir aprobación.',
            en: 'The reason for the denial: state the limit and the tool for asking for approval.',
          },
          correct: true,
          why: {
            es: 'Claude solo sabe que algo no funcionó, y lo trata como una falla pasajera. El motivo es lo que lee después del bloqueo,[^cc-hooks] y ahí puede enterarse de que repetir no sirve y de qué camino queda.',
            en: 'Claude only knows that something didn’t work, and it treats that as a passing failure. The reason is what it reads after the block,[^cc-hooks] and there it can learn that repeating won’t help and which path is left.',
          },
        },
        {
          id: 'move-after',
          text: {
            es: 'El momento: pasar el control a `PostToolUse`, donde Claude ve el resultado.',
            en: 'The moment: move the check to `PostToolUse`, where Claude sees the result.',
          },
          correct: false,
          why: {
            es: 'El pedido ya estaría hecho cuando el hook lo revisara. Claude dejaría de repetir la llamada porque la fábrica la habría aceptado.',
            en: 'The order would already be placed when the hook checked it. Claude would stop repeating the call because the factory would have accepted it.',
          },
        },
        {
          id: 'stronger-model',
          text: {
            es: 'El modelo: usar uno más capaz, que entienda por qué se detuvo la llamada.',
            en: 'The model: use a more capable one that understands why the call was blocked.',
          },
          correct: false,
          why: {
            es: '«Operación no permitida» no contiene la razón, y un modelo más capaz tampoco puede leer lo que falta. Con suerte, adivinaría más a menudo.',
            en: '“Operation not allowed” doesn’t contain the reason, and a more capable model can’t read what is missing either. With luck, it would guess right more often.',
          },
        },
      ],
    },
    {
      id: 'practice-hook-never-runs',
      type: 'single',
      objective: 'place-the-hook',
      prompt: {
        es: 'Una distribuidora de alimentos congelados conecta su almacén por un servidor MCP llamado `coldroom`, con ocho herramientas. Un hook `PostToolUse` debe pasar a grados Celsius las temperaturas que devuelven. El equipo lo registró con `matcher="mcp__coldroom"`. Claude sigue leyendo grados Fahrenheit, y el código del hook no se ha ejecutado ni una vez. ¿Cuál es la causa?',
        en: 'A frozen food distributor connects its warehouse through an MCP server called `coldroom`, with eight tools. A `PostToolUse` hook should convert the temperatures they return to Celsius. The team registered it with `matcher="mcp__coldroom"`. Claude still reads Fahrenheit, and the hook’s code hasn’t run even once. What is the cause?',
      },
      hint: {
        es: 'El nombre completo de una herramienta es `mcp__`, el servidor, `__` y el nombre de la herramienta.',
        en: 'The full name of a tool is `mcp__`, the server, `__` and the name of the tool.',
      },
      options: [
        {
          id: 'wrong-moment',
          text: {
            es: 'El hook llega tarde: las temperaturas se convierten en `PreToolUse`.',
            en: 'The hook comes too late: temperatures are converted in `PreToolUse`.',
          },
          correct: false,
          why: {
            es: 'Antes de la herramienta no hay ninguna temperatura, porque viene en la respuesta. `PostToolUse` es el momento correcto, y aun así el hook no se ejecutó.',
            en: 'Before the tool there is no temperature, because it comes in the answer. `PostToolUse` is the right moment, and even so the hook didn’t run.',
          },
        },
        {
          id: 'claude-skipped',
          text: {
            es: 'Claude no llamó al hook: el prompt tiene que pedirle que lo use.',
            en: 'Claude didn’t call the hook: the prompt has to ask it to use it.',
          },
          correct: false,
          why: {
            es: 'Claude no llama a los hooks. Los ejecuta el programa cuando llega el momento y el matcher coincide, sin consultarle.',
            en: 'Claude doesn’t call hooks. The program runs them when the moment comes and the matcher fits, without asking Claude.',
          },
        },
        {
          id: 'one-tool-each',
          text: {
            es: 'Un hook vigila una sola herramienta: hacen falta ocho, uno por cada una.',
            en: 'A hook watches a single tool: eight are needed, one for each of them.',
          },
          correct: false,
          why: {
            es: 'Un matcher puede abarcar varias herramientas, con una lista separada por `|` o con un patrón.[^cc-hooks] Ocho hooks iguales habría que corregirlos ocho veces.',
            en: 'A matcher can cover several tools, with a list separated by `|` or with a pattern.[^cc-hooks] Eight identical hooks would have to be fixed eight times.',
          },
        },
        {
          id: 'missing-pattern',
          text: {
            es: 'El matcher no coincide con ninguna herramienta: le falta `__.*` al final.',
            en: 'The matcher doesn’t match any tool: it needs `__.*` at the end.',
          },
          correct: true,
          why: {
            es: 'Sin ese final, el matcher se compara como un nombre exacto, y ninguna herramienta se llama `mcp__coldroom`.[^cc-hooks] Con `mcp__coldroom__.*` abarca las ocho, porque todos sus nombres empiezan así.',
            en: 'Without that ending, the matcher is compared as an exact name, and no tool is called `mcp__coldroom`.[^cc-hooks] With `mcp__coldroom__.*` it covers all eight, because all their names start that way.',
          },
        },
      ],
    },
    {
      id: 'practice-model-in-the-hook',
      type: 'single',
      objective: 'hook-or-prompt',
      prompt: {
        es: 'Una casa de subastas hace ofertas por sus clientes con `place_bid`. Ninguna puede pasar del máximo que el cliente autorizó, que está guardado en su ficha. Un hook `PreToolUse` le envía cada oferta y la conversación a otro modelo, que responde si se respeta el máximo. El hook se ejecutó en todas las ofertas, y aun así tres se pasaron. ¿Qué conviene cambiar?',
        en: 'An auction house places bids for its customers with `place_bid`. None may go over the maximum the customer authorized, which is stored in their record. A `PreToolUse` hook sends each bid and the conversation to another model, which answers whether the maximum is respected. The hook ran on every bid, and three still went over. What should the auction house change?',
      },
      hint: {
        es: 'El hook se ejecutó en todas las ofertas. ¿Quién tomó la decisión en cada una?',
        en: 'The hook ran on every bid. Who made the decision in each one?',
      },
      options: [
        {
          id: 'two-models',
          text: {
            es: 'Que el hook consulte a dos modelos y detenga la oferta si uno duda.',
            en: 'Have the hook ask two models and block the bid if one of them has doubts.',
          },
          correct: false,
          why: {
            es: 'Dos opiniones bajarían los errores y los dos modelos podrían equivocarse con la misma conversación. La regla compara dos números, y para eso no hace falta una opinión.',
            en: 'Two opinions would reduce the errors, and both models could get the same conversation wrong. The rule compares two numbers, and that takes no opinion.',
          },
        },
        {
          id: 'compare-in-code',
          text: {
            es: 'Que el hook compare en código la oferta con el máximo de la ficha.',
            en: 'Have the hook compare the bid with the maximum in the record, in code.',
          },
          correct: true,
          why: {
            es: 'El hook se ejecuta cada vez, pero la decisión la tomaba un modelo, que puede equivocarse.[^cc-hooks-guide] El monto está en la llamada y el máximo, en la ficha. Comparados en código dan la misma respuesta siempre que los datos sean los mismos.',
            en: 'The hook runs every time, but a model was making the decision, and it can be wrong.[^cc-hooks-guide] The amount is in the call and the maximum is in the record. Compared in code, the same data gives the same answer.',
          },
        },
        {
          id: 'more-examples',
          text: {
            es: 'Que el modelo del hook reciba ejemplos de ofertas que se pasan.',
            en: 'Have the model in the hook get examples of bids that go over.',
          },
          correct: false,
          why: {
            es: 'Con ejemplos acertaría más, y cada oferta seguiría dependiendo de su juicio. Los ejemplos ayudan cuando hay que interpretar, y aquí los dos datos son números.',
            en: 'With examples it would be right more often, and each bid would still depend on its judgment. Examples help when something has to be interpreted, and here both pieces of data are numbers.',
          },
        },
        {
          id: 'back-to-prompt',
          text: {
            es: 'Que la regla vuelva al prompt, porque el hook tampoco la aseguró.',
            en: 'Have the rule go back to the prompt, since the hook didn’t guarantee it either.',
          },
          correct: false,
          why: {
            es: 'En el prompt también decidiría un modelo, y sin un segundo control. El lugar del hook es el correcto. Lo que falla es cómo decide.',
            en: 'In the prompt a model would decide too, and without a second check. The hook is in the right place. What fails is how it decides.',
          },
        },
      ],
    },
    {
      id: 'practice-split-purchase',
      type: 'single',
      objective: 'block-and-redirect',
      prompt: {
        es: 'El agente de una empresa de banquetes compra ingredientes. Un hook `PreToolUse` rechaza cada compra de más de 1,000 dólares y manda al agente a pedir aprobación con `ask_buyer`. El viernes, para un solo banquete, el agente hizo dos compras de 800 dólares y nadie las aprobó. La regla de la empresa es de 1,000 dólares por banquete. ¿Qué cambio la hace cumplir?',
        en: 'The agent of a catering company buys ingredients. A `PreToolUse` hook denies each purchase over $1,000 and sends the agent to ask for approval with `ask_buyer`. On Friday, for a single banquet, the agent made two purchases of $800 and nobody approved them. The company’s rule is $1,000 per banquet. Which change makes it hold?',
      },
      hint: {
        es: 'Compare lo que dice la regla con lo que el hook ve en cada llamada.',
        en: 'Compare what the rule says with what the hook sees in each call.',
      },
      options: [
        {
          id: 'forbid-splitting',
          text: {
            es: 'Que el prompt prohíba repartir en varias compras lo de un mismo banquete.',
            en: 'Have the prompt forbid spreading one banquet over several purchases.',
          },
          correct: false,
          why: {
            es: 'Reduciría los casos sin asegurar que no quede ninguno. Además, dos compras pueden ser normales, por ejemplo a dos proveedores. La regla trata del total.',
            en: 'It would reduce the cases without making sure none is left. Two purchases can also be normal, for example from two suppliers. The rule is about the total.',
          },
        },
        {
          id: 'lower-limit',
          text: {
            es: 'Que el hook baje su límite a 500 dólares por compra, la mitad del actual.',
            en: 'Have the hook lower its limit to $500 per purchase, half of what it is.',
          },
          correct: false,
          why: {
            es: 'Cuatro compras de 400 dólares seguirían pasando, y muchas compras normales esperarían una aprobación que la regla no pide.',
            en: 'Four purchases of $400 would still go through, and many normal purchases would wait for an approval the rule doesn’t ask for.',
          },
        },
        {
          id: 'add-up-first',
          text: {
            es: 'Que el hook sume lo ya comprado para ese banquete antes de comparar.',
            en: 'Have the hook add up what was already bought for that banquet before comparing.',
          },
          correct: true,
          why: {
            es: 'El hook recibe una llamada a la vez, y cada una estaba por debajo de 1,000. Su código puede guardar lo gastado en cada banquete y comparar el total, que es lo que dice la regla.',
            en: 'The hook gets one call at a time, and each one was under 1,000. Its code can keep what was spent on each banquet and compare the total, which is what the rule talks about.',
          },
        },
        {
          id: 'warn-after',
          text: {
            es: 'Que un hook `PostToolUse` avise al comprador cuando haya dos compras seguidas.',
            en: 'Have a `PostToolUse` hook warn the buyer when there are two purchases in a row.',
          },
          correct: false,
          why: {
            es: 'El aviso llegaría con las dos compras hechas. Sirve para llevar un registro, y la regla pide la aprobación antes.',
            en: 'The warning would arrive with both purchases made. It is useful for keeping a record, and the rule asks for approval first.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-discount-and-cents',
      type: 'single',
      objective: 'place-the-hook',
      prompt: {
        es: 'El asistente de una empresa que pinta casas prepara cotizaciones. La gerente debe aprobar un descuento de más del 20% antes de que se aplique con `apply_discount`. Además, un sistema de precios responde en centavos y el otro en dólares, y Claude a veces los mezcla. Ninguno de los dos errores es aceptable. ¿Qué diseño resuelve las dos cosas?',
        en: 'The assistant of a house painting company prepares quotes. The manager has to approve a discount of more than 20% before it is applied with `apply_discount`. Also, one price system answers in cents and the other in dollars, and Claude sometimes mixes them up. Neither mistake is acceptable. Which design solves both?',
      },
      options: [
        {
          id: 'both-before',
          text: {
            es: 'El descuento y los precios, los dos en hooks `PreToolUse`.',
            en: 'The discount and the prices, both in `PreToolUse` hooks.',
          },
          correct: false,
          why: {
            es: 'Los precios vienen en la respuesta de la herramienta, y antes de la llamada no hay nada que convertir. El descuento sí queda bien: se puede detener antes de que se aplique.',
            en: 'The prices come in the tool’s answer, and before the call there is nothing to convert. The discount does end up right: it can be blocked before it is applied.',
          },
        },
        {
          id: 'before-and-after',
          text: {
            es: 'El descuento, en un hook `PreToolUse`; los precios, en uno `PostToolUse`.',
            en: 'The discount, in a `PreToolUse` hook; the prices, in a `PostToolUse` one.',
          },
          correct: true,
          why: {
            es: 'Uno es una acción que hay que impedir, y el otro, un dato que hay que transformar. El porcentaje está en la llamada, antes de que la herramienta se ejecute. El precio está en el resultado, y el hook lo cambia antes de que Claude lo lea.[^sdk-hooks]',
            en: 'One is an action to prevent, and the other, data to transform. The percentage is in the call, before the tool runs. The price is in the result, and the hook changes it before Claude reads it.[^sdk-hooks]',
          },
        },
        {
          id: 'both-after',
          text: {
            es: 'El descuento y los precios, los dos en hooks `PostToolUse`.',
            en: 'The discount and the prices, both in `PostToolUse` hooks.',
          },
          correct: false,
          why: {
            es: 'El descuento ya estaría aplicado cuando el hook lo revisara, y la gerente debe aprobarlo antes. Los precios sí quedan bien ahí.',
            en: 'The discount would already be applied when the hook checked it, and the manager has to approve it first. The prices do belong there.',
          },
        },
        {
          id: 'prompt-and-after',
          text: {
            es: 'El descuento, en el prompt con énfasis; los precios, en un hook `PostToolUse`.',
            en: 'The discount, in the prompt with emphasis; the prices, in a `PostToolUse` hook.',
          },
          correct: false,
          why: {
            es: 'Con más énfasis, Claude aplicaría menos descuentos grandes sin garantía de que fueran cero, y la empresa no acepta ninguno. Los precios sí quedan en el lugar correcto.',
            en: 'With more emphasis, Claude would apply fewer large discounts with no guarantee of zero, and the company accepts none. The prices do end up in the right place.',
          },
        },
      ],
    },
    {
      id: 'quiz-closed-collection',
      type: 'single',
      objective: 'block-and-redirect',
      prompt: {
        es: 'El asistente de un archivo histórico envía copias digitales con `send_copy`. Un hook detiene las de colecciones cerradas, que necesitan el permiso de un archivero. Claude puede pedirlo con `ask_archivist`. ¿Qué motivo conviene que lea Claude al detenerse su llamada, para que el caso siga adelante?',
        en: 'The assistant of a historical archive sends digital copies with `send_copy`. A hook blocks the ones from closed collections, which need an archivist’s permission. Claude can ask for it with `ask_archivist`. Which reason should Claude read when its call is blocked, so that the case moves forward?',
      },
      options: [
        {
          id: 'do-not-retry',
          text: {
            es: '«Rechazado por la política del archivo. No vuelva a intentar el envío de este documento.»',
            en: '“Denied by the archive’s policy. Do not try to send this document again.”',
          },
          correct: false,
          why: {
            es: 'Evita los reintentos, y el caso termina ahí. Claude no se entera de que un archivero puede autorizar la copia, y la persona se queda sin ella.',
            en: 'It avoids the retries, and the case ends there. Claude doesn’t find out that an archivist can authorize the copy, and the person goes without it.',
          },
        },
        {
          id: 'technical-error',
          text: {
            es: '«Error 403 en `send_copy`. Avise con `ask_archivist`: documento y hora de la falla.»',
            en: '“Error 403 in `send_copy`. Report it with `ask_archivist`: document and time.”',
          },
          correct: false,
          why: {
            es: 'Presenta como falla técnica lo que es una falta de permiso. Al archivero le llegaría el aviso de un error, sin nada que autorizar, y Claude podría decirle a la persona que el sistema no funciona.',
            en: 'It presents a missing permission as a technical failure. The archivist would get an error report with nothing to authorize, and Claude might tell the person that the system is down.',
          },
        },
        {
          id: 'rule-and-path',
          text: {
            es: '«Colección cerrada. Pida permiso con `ask_archivist`: documento y para qué se usará.»',
            en: '“Closed collection. Ask permission with `ask_archivist`: document and its use.”',
          },
          correct: true,
          why: {
            es: 'Dice la regla, la herramienta que sigue y los datos que necesita el archivero. Claude lee ese texto como resultado de la llamada,[^sdk-claude-code-features] y puede seguir sin adivinar.',
            en: 'It gives the rule, the next tool and the data the archivist needs. Claude reads that text as the result of the call,[^sdk-claude-code-features] and can go on without guessing.',
          },
        },
        {
          id: 'only-explain',
          text: {
            es: '«Colección cerrada. Dígale a la persona que estas copias las autoriza un archivero.»',
            en: '“Closed collection. Tell the person that an archivist authorizes these copies.”',
          },
          correct: false,
          why: {
            es: 'Explica la regla, y la persona se queda con una explicación en vez de la copia. Claude podía pedir el permiso, y el motivo no se lo indica.',
            en: 'It explains the rule, and the person is left with an explanation instead of the copy. Claude could have asked for the permission, and the reason doesn’t tell it to.',
          },
        },
      ],
    },
    {
      id: 'quiz-small-credits-fast',
      type: 'single',
      objective: 'block-and-redirect',
      prompt: {
        es: 'Una revista por suscripción compensa a sus lectores con `issue_credit` cuando un número no llega. Casi todos los créditos son pequeños y tienen que salir en el momento. Los de más de 200 dólares los decide un supervisor antes de que salgan, y recibe los casos por `open_case`. ¿Qué diseño cumple las dos condiciones?',
        en: 'A subscription magazine compensates its readers with `issue_credit` when an issue doesn’t arrive. Almost all the credits are small and have to go out right away. Those over $200 are decided by a supervisor before they go out, and the supervisor gets cases through `open_case`. Which design meets both conditions?',
      },
      options: [
        {
          id: 'deny-and-send',
          text: {
            es: 'Un hook `PreToolUse` que rechace los de más de 200 y mande a Claude a `open_case`.',
            en: 'A `PreToolUse` hook that denies those over 200 and sends Claude to `open_case`.',
          },
          correct: true,
          why: {
            es: 'El código compara el monto antes de que salga el dinero, y los créditos pequeños pasan sin espera. El rechazo le indica a Claude cómo llevar el caso al supervisor, que es el camino alternativo que describe la guía.[^ccar-f-guide]',
            en: 'Code compares the amount before the money goes out, and small credits pass with no wait. The denial tells Claude how to take the case to the supervisor, which is the alternative workflow the guide describes.[^ccar-f-guide]',
          },
        },
        {
          id: 'remove-the-tool',
          text: {
            es: 'Quitarle `issue_credit` a Claude y enviar todos los créditos por `open_case`.',
            en: 'Take `issue_credit` away from Claude and send every credit through `open_case`.',
          },
          correct: false,
          why: {
            es: 'El límite se cumpliría, y cada lector con un crédito pequeño tendría que esperar al supervisor. La primera condición quedaría sin cumplir.',
            en: 'The limit would hold, and every reader with a small credit would have to wait for the supervisor. The first condition wouldn’t be met.',
          },
        },
        {
          id: 'self-declared',
          text: {
            es: 'Un campo `needs_approval` en `issue_credit` que Claude marque si pasa de 200.',
            en: 'A `needs_approval` field in `issue_credit` that Claude marks if it is over 200.',
          },
          correct: false,
          why: {
            es: 'El control dependería de que Claude marcara el campo, y eso es otra instrucción que puede pasar por alto. El monto ya está en la llamada, y el código puede compararlo.',
            en: 'The check would depend on Claude marking the field, and that is one more instruction it can overlook. The amount is already in the call, and code can compare it.',
          },
        },
        {
          id: 'case-afterwards',
          text: {
            es: 'Un hook `PostToolUse` que abra un caso en `open_case` si el crédito pasó de 200.',
            en: 'A `PostToolUse` hook that opens a case in `open_case` if the credit was over 200.',
          },
          correct: false,
          why: {
            es: 'El supervisor recibiría un crédito que ya salió, sin nada que decidir. Sirve para revisar después, cuando la empresa acepta ese riesgo.',
            en: 'The supervisor would get a credit that has already gone out, with nothing to decide. It works for reviewing afterwards, when the company accepts that risk.',
          },
        },
      ],
    },
    {
      id: 'quiz-optional-converter',
      type: 'single',
      objective: 'normalize-results',
      prompt: {
        es: 'El asistente de una terminal de trenes consulta los servidores MCP de tres compañías. Una da la llegada como `2027-03-05T14:00Z`, otra como `1804255200` y la tercera manda el estado del tren como `1`, `2` o `3`. Claude tiene la herramienta `convert_value` para usarla cuando la necesite. Los errores que quedan son de conversaciones en las que no la llamó. ¿Qué cambio quita la causa?',
        en: 'The assistant of a train station queries the MCP servers of three companies. One gives the arrival as `2027-03-05T14:00Z`, another as `1804255200`, and the third sends the train’s status as `1`, `2` or `3`. Claude has the `convert_value` tool to use when it needs it. The remaining errors come from conversations where it didn’t call it. Which change removes the cause?',
      },
      options: [
        {
          id: 'clearer-description',
          text: {
            es: 'Explicar mejor, en la descripción de `convert_value`, cuándo hay que usarla.',
            en: 'Explain better, in the description of `convert_value`, when it has to be used.',
          },
          correct: false,
          why: {
            es: 'Claude la llamaría más veces, y en cada conversación seguiría decidiendo si hace falta. Una descripción clara conviene cuando el uso de la herramienta depende del caso, y estos datos hay que convertirlos siempre.',
            en: 'Claude would call it more often, and it would still decide in each conversation whether it is needed. A clear description fits when using the tool depends on the case, and this data has to be converted every time.',
          },
        },
        {
          id: 'remind-before',
          text: {
            es: 'Un hook `PreToolUse` que le recuerde a Claude llamar después a `convert_value`.',
            en: 'A `PreToolUse` hook that reminds Claude to call `convert_value` afterwards.',
          },
          correct: false,
          why: {
            es: 'El recordatorio llegaría cada vez, y la conversión seguiría en manos de Claude. El hook se ejecuta sin falta, pero lo que hace es pedir.',
            en: 'The reminder would arrive every time, and the conversion would still be up to Claude. The hook runs without fail, but all it does is ask.',
          },
        },
        {
          id: 'ask-every-time',
          text: {
            es: 'Una regla en el prompt que exija llamar a `convert_value` tras cada consulta.',
            en: 'A rule in the prompt that requires calling `convert_value` after each query.',
          },
          correct: false,
          why: {
            es: 'Bajarían los errores, y alguna consulta podría quedarse sin convertir. Además, cada una costaría otra llamada.',
            en: 'The errors would go down, and some query could still be left unconverted. Each one would also cost one more call.',
          },
        },
        {
          id: 'convert-results',
          text: {
            es: 'Un hook `PostToolUse` que convierta cada resultado antes de que Claude lo lea.',
            en: 'A `PostToolUse` hook that converts each result before Claude reads it.',
          },
          correct: true,
          why: {
            es: 'La conversión deja de depender de que Claude se acuerde. El hook se ejecuta después de cada consulta y cambia el resultado,[^sdk-hooks] así que Claude lee la misma clase de hora y un estado con nombre.',
            en: 'The conversion no longer depends on Claude remembering it. The hook runs after each query and changes the result,[^sdk-hooks] so Claude reads the same kind of time and a status with a name.',
          },
        },
      ],
    },
    {
      id: 'quiz-note-beside-result',
      type: 'single',
      objective: 'normalize-results',
      prompt: {
        es: 'Un viñedo vigila la temperatura de sus barricas con sensores que responden en grados Fahrenheit. Un hook `PostToolUse` deja el resultado como está y le agrega una nota con el valor en Celsius. La cuenta de la nota es correcta, pero algunos informes dicen «la barrica está a 57 grados», y tenían que ir en Celsius. ¿Qué conviene cambiar?',
        en: 'A vineyard watches the temperature of its barrels with sensors that answer in Fahrenheit. A `PostToolUse` hook leaves the result as it is and adds a note with the value in Celsius. The arithmetic in the note is right, but some reports say “the barrel is at 57 degrees”, and they had to be in Celsius. What should the vineyard change?',
      },
      options: [
        {
          id: 'louder-note',
          text: {
            es: 'Que la nota vaya en mayúsculas y le pida a Claude ignorar el primer valor.',
            en: 'Have the note go in capitals and ask Claude to ignore the first value.',
          },
          correct: false,
          why: {
            es: 'Claude seguiría con dos números delante y una instrucción para elegir. Elegiría bien más a menudo, sin garantía, y el valor en Fahrenheit no le sirve a nadie en este informe.',
            en: 'Claude would still have two numbers in front of it and an instruction for choosing. It would choose well more often, with no guarantee, and the Fahrenheit value is of no use in this report.',
          },
        },
        {
          id: 'replace-it',
          text: {
            es: 'Que el hook sustituya el resultado por el valor en Celsius, sin el original.',
            en: 'Have the hook replace the result with the value in Celsius, without the original.',
          },
          correct: true,
          why: {
            es: 'Si Claude lee un solo número, no tiene entre qué elegir. `PostToolUse` puede agregar texto junto al resultado o sustituirlo entero,[^sdk-hooks] y para normalizar hace falta lo segundo.',
            en: 'If Claude reads a single number, it has nothing to choose between. `PostToolUse` can add text next to the result or replace it entirely,[^sdk-hooks] and normalizing takes the second.',
          },
        },
        {
          id: 'note-earlier',
          text: {
            es: 'Que el hook pase a `PreToolUse`, para que la nota llegue antes que el valor.',
            en: 'Have the hook move to `PreToolUse`, so that the note arrives before the value.',
          },
          correct: false,
          why: {
            es: 'Antes de la llamada el sensor no ha respondido, así que no hay temperatura que convertir ni nota que escribir.',
            en: 'Before the call the sensor hasn’t answered, so there is no temperature to convert and no note to write.',
          },
        },
        {
          id: 'fix-the-report',
          text: {
            es: 'Que otro hook busque valores altos en el informe y le pida a Claude corregirlos.',
            en: 'Have another hook look for high values in the report and ask Claude to fix them.',
          },
          correct: false,
          why: {
            es: 'Corregiría el síntoma, y tendría que adivinar qué es un valor alto. Una barrica con un problema real también daría un número alto, y el hook pediría borrar el aviso.',
            en: 'It would fix the symptom, and it would have to guess what a high value is. A barrel with a real problem would give a high number too, and the hook would ask to erase the warning.',
          },
        },
      ],
    },
    {
      id: 'quiz-five-hundred-out-of-five-hundred',
      type: 'single',
      objective: 'hook-or-prompt',
      prompt: {
        es: 'Una red de bancos de sangre no admite que se borre el registro de un donante sin la firma de un médico. El prompt de su asistente lo dice, y en 500 conversaciones de prueba lo cumplió las 500 veces. La firma queda guardada en el registro. El equipo quiere publicar el asistente así. ¿Qué conviene hacer?',
        en: 'A network of blood banks doesn’t allow a donor’s record to be deleted without a doctor’s signature. The prompt of its assistant says so, and in 500 test conversations it complied all 500 times. The signature is stored in the record. The team wants to release the assistant as it is. What should it do?',
      },
      options: [
        {
          id: 'release-it',
          text: {
            es: 'Publicarlo, porque acertar 500 de 500 prueba que la instrucción basta.',
            en: 'Release it, because 500 out of 500 proves that the instruction is enough.',
          },
          correct: false,
          why: {
            es: 'Las pruebas dicen que la falla es poco frecuente en conversaciones como esas. Un donante puede insistir de una forma que nadie ensayó, y la red no admite ningún borrado sin firma.',
            en: 'The tests say that failure is uncommon in conversations like those. A donor may insist in a way nobody rehearsed, and the network allows no deletion without a signature.',
          },
        },
        {
          id: 'more-tests',
          text: {
            es: 'Ensayar otras 5,000 conversaciones y publicarlo si vuelve a acertar en todas.',
            en: 'Test another 5,000 conversations and release it if it gets them all right again.',
          },
          correct: false,
          why: {
            es: 'Diez veces más pruebas miden mejor qué tan seguido falla, y el control seguiría siendo una instrucción. Medir ayuda a mejorar un prompt y no lo convierte en garantía.',
            en: 'Ten times more tests measure better how often it fails, and the check would still be an instruction. Measuring helps improve a prompt and doesn’t turn it into a guarantee.',
          },
        },
        {
          id: 'second-model',
          text: {
            es: 'Pedir a otro modelo que lea cada conversación y avise si faltaba la firma.',
            en: 'Ask another model to read each conversation and warn if the signature was missing.',
          },
          correct: false,
          why: {
            es: 'El aviso llegaría con el registro ya borrado, y quien vigila también es un modelo, que puede equivocarse. Aquí la firma es un dato que el código puede leer.',
            en: 'The warning would arrive with the record already deleted, and the one watching is also a model, which can be wrong. Here the signature is a piece of data that code can read.',
          },
        },
        {
          id: 'check-signature',
          text: {
            es: 'Agregar un hook `PreToolUse` que rechace el borrado si no hay firma.',
            en: 'Add a `PreToolUse` hook that denies the deletion if there is no signature.',
          },
          correct: true,
          why: {
            es: 'La regla exige cumplimiento garantizado, y la guía pide un hook en ese caso.[^ccar-f-guide] La firma está en el registro, así que el código la comprueba antes de cada borrado, también en la conversación que nadie probó.',
            en: 'The rule requires guaranteed compliance, and the guide asks for a hook in that case.[^ccar-f-guide] The signature is in the record, so code checks it before each deletion, including in the conversation nobody tested.',
          },
        },
      ],
    },
    {
      id: 'quiz-seat-with-more-room',
      type: 'single',
      objective: 'hook-or-prompt',
      prompt: {
        es: 'Una aerolínea regional ofrece asientos más amplios con `offer_seat`. La idea es ofrecerlos a quien le sirvan, y no pasa nada si alguna vez se olvida. El equipo lo resolvió con un hook `PreToolUse` que rechaza la oferta en vuelos de menos de cinco horas. Ahora Claude no puede ofrecerle uno a un pasajero con la pierna enyesada que vuela tres horas. ¿Qué conviene hacer?',
        en: 'A regional airline offers seats with more room through `offer_seat`. The idea is to offer them to whoever would benefit, and it doesn’t matter if one is forgotten now and then. The team solved it with a `PreToolUse` hook that denies the offer on flights of less than five hours. Now Claude can’t offer one to a passenger with his leg in a cast who is flying for three hours. What should the team do?',
      },
      options: [
        {
          id: 'three-hours',
          text: {
            es: 'Bajar el mínimo del hook a tres horas, para que entren casos como este.',
            en: 'Lower the hook’s minimum to three hours, so that cases like this one fit.',
          },
          correct: false,
          why: {
            es: 'El siguiente pasajero con un yeso puede volar dos horas. Las horas de vuelo no dicen a quién le sirve el asiento, así que ningún número arregla la regla.',
            en: 'The next passenger in a cast may be flying for two hours. The length of the flight doesn’t say who would benefit from the seat, so no number fixes the rule.',
          },
        },
        {
          id: 'let-claude-weigh',
          text: {
            es: 'Quitar el hook y explicar en el prompt a quién le sirve un asiento así.',
            en: 'Remove the hook and explain in the prompt who would benefit from such a seat.',
          },
          correct: true,
          why: {
            es: 'Saber a quién le sirve depende de lo que cuente cada pasajero, y Claude puede valorarlo. La empresa acepta algún olvido, así que no necesita una garantía. Un hook conviene cuando una falla cuesta caro y el código puede comprobar la condición.',
            en: 'Who would benefit depends on what each passenger says, and Claude can weigh that. The company accepts a miss now and then, so it doesn’t need a guarantee. A hook fits when a failure is costly and code can check the condition.',
          },
        },
        {
          id: 'list-of-reasons',
          text: {
            es: 'Sumar al hook una lista de motivos médicos que permitan la oferta.',
            en: 'Add to the hook a list of medical reasons that allow the offer.',
          },
          correct: false,
          why: {
            es: 'La lista dejaría fuera a quien viaja con un bebé o mide casi dos metros. Cada caso nuevo pediría otro cambio en el código para una oferta que no hace daño a nadie.',
            en: 'The list would leave out someone traveling with a baby or almost two meters tall. Each new case would take another change in the code, for an offer that harms nobody.',
          },
        },
        {
          id: 'explain-the-no',
          text: {
            es: 'Dejar el hook y cambiar el motivo, para que Claude explique la regla.',
            en: 'Keep the hook and change the reason, so that Claude explains the rule.',
          },
          correct: false,
          why: {
            es: 'El pasajero recibiría una explicación clara de una regla que no lo ayuda. Un buen motivo sirve cuando el bloqueo es correcto, y este detiene justo a quien debía recibir la oferta.',
            en: 'The passenger would get a clear explanation of a rule that doesn’t help him. A good reason is useful when the block is right, and this one stops the very person who should get the offer.',
          },
        },
      ],
    },
    {
      id: 'quiz-promise-then-block',
      type: 'single',
      objective: 'hook-or-prompt',
      prompt: {
        es: 'Una tienda que alquila disfraces devuelve depósitos. Un hook rechaza las devoluciones de más de 400 dólares y las manda a una persona, y el límite no ha fallado. Pero el asistente les dice a algunos clientes «le devuelvo ahora mismo los 650 dólares», y un minuto después les avisa que alguien tiene que revisarlo. El prompt no menciona el límite. ¿Qué conviene hacer?',
        en: 'A costume rental shop returns deposits. A hook denies returns of more than $400 and sends them to a person, and the limit hasn’t failed. But the assistant tells some customers “I’m returning your $650 right now”, and a minute later it says that somebody has to review it. The prompt doesn’t mention the limit. What should the shop do?',
      },
      options: [
        {
          id: 'prompt-no-hook',
          text: {
            es: 'Escribir el límite en el prompt y quitar el hook, que ya no haría falta.',
            en: 'Write the limit in the prompt and remove the hook, which would no longer be needed.',
          },
          correct: false,
          why: {
            es: 'Claude prometería menos, y el día que pasara por alto la instrucción el dinero saldría. El hook es lo que hace que el límite no falle.',
            en: 'Claude would promise less, and the day it overlooked the instruction the money would go out. The hook is what keeps the limit from failing.',
          },
        },
        {
          id: 'hook-afterwards',
          text: {
            es: 'Pasar el hook a `PostToolUse`, para que no contradiga lo que Claude prometió.',
            en: 'Move the hook to `PostToolUse`, so that it doesn’t contradict what Claude promised.',
          },
          correct: false,
          why: {
            es: 'El cliente recibiría los 650 dólares sin que nadie los aprobara. La contradicción desaparecería porque el límite habría dejado de existir.',
            en: 'The customer would get the $650 without anybody approving it. The contradiction would be gone because the limit would no longer exist.',
          },
        },
        {
          id: 'both-places',
          text: {
            es: 'Escribir el límite también en el prompt y dejar el hook como está.',
            en: 'Write the limit in the prompt as well, and leave the hook as it is.',
          },
          correct: true,
          why: {
            es: 'Claude promete porque no conoce el límite hasta que el hook lo detiene. Con la regla en el prompt, lo tiene en cuenta antes de hablar. El hook sigue cubriendo la vez que lo pase por alto.',
            en: 'Claude makes promises because it doesn’t know the limit until the hook blocks it. With the rule in the prompt, it takes the limit into account before it speaks. The hook still covers the time it overlooks it.',
          },
        },
        {
          id: 'softer-reason',
          text: {
            es: 'Cambiar el motivo del rechazo para que Claude se disculpe con más tacto.',
            en: 'Change the reason for the denial so that Claude apologizes more tactfully.',
          },
          correct: false,
          why: {
            es: 'El motivo se lee después del bloqueo, cuando la promesa ya está hecha. La disculpa sería mejor y el cliente seguiría oyendo dos cosas distintas.',
            en: 'The reason is read after the block, when the promise has already been made. The apology would be better, and the customer would still hear two different things.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-hook',
      front: {
        es: '¿Qué es un hook?',
        en: 'What is a hook?',
      },
      back: {
        es: 'Código propio que se ejecuta solo en un momento fijo, sin que Claude lo pida.',
        en: 'Code of your own that runs by itself at a fixed moment, without Claude asking for it.',
      },
    },
    {
      id: 'card-prevent',
      front: {
        es: 'Hay que impedir una acción. ¿Qué hook usa?',
        en: 'An action has to be prevented. Which hook do you use?',
      },
      back: {
        es: '`PreToolUse`: ve la llamada antes de que la herramienta se ejecute y puede rechazarla.',
        en: '`PreToolUse`: it sees the call before the tool runs and can deny it.',
      },
    },
    {
      id: 'card-transform',
      front: {
        es: 'Tres sistemas escriben la fecha de tres formas. ¿Qué hook usa?',
        en: 'Three systems write the date in three ways. Which hook do you use?',
      },
      back: {
        es: '`PostToolUse`: cambia el resultado antes de que Claude lo lea.',
        en: '`PostToolUse`: it changes the result before Claude reads it.',
      },
    },
    {
      id: 'card-too-late',
      front: {
        es: '¿Qué pasa si el límite de un reembolso se comprueba en `PostToolUse`?',
        en: 'What happens if a refund limit is checked in `PostToolUse`?',
      },
      back: {
        es: 'El dinero ya salió. El hook puede avisar, pero no deshace la acción.',
        en: 'The money has already gone out. The hook can warn, but it doesn’t undo the action.',
      },
    },
    {
      id: 'card-reason',
      front: {
        es: '¿Qué tres cosas dice un buen motivo de rechazo?',
        en: 'Which three things does a good reason for a denial say?',
      },
      back: {
        es: 'Qué regla se rompió, qué herramienta llamar ahora y qué datos llevar.',
        en: 'Which rule was broken, which tool to call now and what data to take along.',
      },
    },
    {
      id: 'card-matcher',
      front: {
        es: '¿Qué compara el matcher de un hook de herramienta?',
        en: 'What does the matcher of a tool hook compare?',
      },
      back: {
        es: 'El nombre de la herramienta. Los datos de la llamada los revisa el código del hook.',
        en: 'The name of the tool. The data in the call is checked by the hook’s code.',
      },
    },
    {
      id: 'card-guarantee',
      front: {
        es: '¿Qué da una instrucción en el prompt y qué da un hook?',
        en: 'What does an instruction in the prompt give, and what does a hook give?',
      },
      back: {
        es: 'La instrucción, cumplimiento probabilístico (probabilistic compliance). El hook, una garantía determinista (deterministic guarantee).',
        en: 'The instruction, probabilistic compliance. The hook, a deterministic guarantee.',
      },
    },
    {
      id: 'card-stays-in-prompt',
      front: {
        es: '¿Qué reglas se quedan en el prompt?',
        en: 'Which rules stay in the prompt?',
      },
      back: {
        es: 'Las que piden valorar el caso y admiten alguna excepción.',
        en: 'Those that call for weighing the case and allow an exception now and then.',
      },
    },
  ],
}
