import type { Lesson } from '@/lib/content/schema'

export const ENFORCED_STEPS: Lesson = {
  id: 'enforced-steps',
  title: {
    es: 'Una regla que no puede fallar va en el código',
    en: 'A rule that can’t fail belongs in code',
  },
  summary: {
    es: 'Un asistente devuelve dinero a quien no debe, aunque sus instrucciones lo prohíben. Al terminar sabrá qué reglas necesitan código, cómo detener una llamada hasta que se cumpla un paso previo, cómo atender varios problemas de un mismo mensaje y qué debe recibir la persona que se hace cargo de un caso.',
    en: 'An assistant sends money to the wrong people even though its instructions forbid it. By the end you’ll know which rules need code, how to block a call until an earlier step is done, how to handle several problems in one message, and what to give the person who takes over a case.',
  },
  minutes: 32,
  reviewed: '2026-12-16',
  objectives: [
    {
      id: 'place-the-rule',
      text: {
        es: 'Decidir si una regla va en el prompt o en el código, y explicar por qué una instrucción más firme no la asegura.',
        en: 'Decide whether a rule goes in the prompt or in code, and explain why a firmer instruction doesn’t guarantee it.',
      },
      tasks: ['1.4'],
      sections: ['rule-in-capitals', 'claude-or-code-decides'],
    },
    {
      id: 'build-the-gate',
      text: {
        es: 'Diseñar un control que detenga una herramienta hasta que el paso anterior dé el resultado esperado.',
        en: 'Design a gate that blocks a tool until the step before it gives the result you need.',
      },
      tasks: ['1.4'],
      sections: ['rule-in-capitals', 'gate-waits-for-result'],
    },
    {
      id: 'split-requests',
      text: {
        es: 'Separar los problemas de un mensaje, investigarlos en paralelo con los mismos datos y dar una sola respuesta.',
        en: 'Split the problems in a message, look into them in parallel with the same facts, and give one answer.',
      },
      tasks: ['1.4'],
      sections: ['three-problems-one-answer'],
    },
    {
      id: 'write-handoff',
      text: {
        es: 'Preparar el resumen de un caso para una persona que no puede ver la conversación.',
        en: 'Prepare the summary of a case for a person who can’t see the conversation.',
      },
      tasks: ['1.4'],
      sections: ['handoff-without-the-chat'],
    },
  ],
  sections: [
    {
      id: 'rule-in-capitals',
      title: {
        es: 'La regla estaba en mayúsculas y el dinero salió igual',
        en: 'The rule was in capital letters, and the money still went out',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Aurelio programó el asistente de una empresa de transbordadores, que devuelve el dinero de los viajes cancelados. Después de un temporal llamó una pasajera. Su boleto aparecía reembolsado y ella no había recibido nada. Otra persona había escrito ese número de boleto en el chat, y el dinero fue a su cuenta.',
            en: 'Aurelio built the assistant for a ferry company. It gives people their money back when a crossing is canceled. After a storm, a passenger called. Her ticket showed as refunded, and she had received nothing. Someone else had typed that ticket number in the chat, and the money went to their account.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El asistente es Claude con dos [[tool|herramientas]] (tools). `verify_passenger` comprueba de quién es un boleto y `refund_ticket` devuelve el dinero. El prompt, el texto con las instrucciones que Claude lee, ya pedía verificar primero. Aurelio reescribió esa línea en mayúsculas: «NUNCA devuelva dinero sin verificar al pasajero». A las dos semanas pasó otra vez.',
            en: 'The assistant is Claude with two [[tool|tools]] (herramientas). `verify_passenger` checks whose ticket it is, and `refund_ticket` returns the money. The prompt, the text with the instructions Claude reads, already said to verify first. Aurelio rewrote that line in capitals: “NEVER refund without verifying the passenger.” Two weeks later it happened again.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En el laboratorio, cada punto es una conversación. Ponga la regla en el prompt, envíe otras 40 varias veces y mire si los reembolsos sin verificar llegan a cero. Pruebe luego «Después» y «Antes»: ahí la regla es un control, código que revisa la llamada después o antes de que la herramienta se ejecute. Con «Antes», cambie también lo que lee Claude y fíjese en cómo terminan los pasajeros.',
            en: 'In the lab, each dot is a conversation. Put the rule in the prompt, send another 40 a few times, and see whether the unverified refunds reach zero. Then try “After” and “Before”. There the rule is a check: code that looks at the call after or before the tool runs. With “Before”, also change what Claude reads, and watch how things end for the passengers.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'tool-checkpoint',
            story: {
              es: 'La empresa de transbordadores de Aurelio tiene un asistente que devuelve el dinero de los viajes cancelados.',
              en: 'Aurelio’s ferry company has an assistant that gives people their money back when a crossing is canceled.',
            },
            events: false,
            rules: [
              {
                kind: 'guard',
                id: 'verified',
                rule: {
                  es: 'Ningún reembolso sale antes de verificar la identidad del pasajero.',
                  en: 'No refund goes out before the passenger’s identity is verified.',
                },
                harm: {
                  es: 'el dinero salió sin verificar al pasajero',
                  en: 'the money went out to a passenger nobody verified',
                },
                record: {
                  es: 'Reembolsos sin verificar',
                  en: 'Unverified refunds',
                },
                tool: 'refund_ticket',
                concerns: 1,
                follows: { none: 0.55, prompt: 0.88 },
                next: { tool: 'verify_passenger', comesBack: true },
                message: {
                  bare: { es: 'Denegado.', en: 'Denied.' },
                  clear: {
                    es: 'Falta verificar al pasajero. Llame a verify_passenger y después repita el reembolso.',
                    en: 'The passenger is not verified. Call verify_passenger, then try the refund again.',
                  },
                },
                guesses: 0.3,
                stuck: {
                  es: 'el pasajero se quedó sin reembolso y sin saber por qué',
                  en: 'the passenger got no refund and no reason',
                },
                names: {
                  open: { es: 'por verificar', en: 'not verified yet' },
                  done: { es: 'verificados', en: 'verified' },
                  harm: { es: 'sin verificar', en: 'unverified' },
                  stuck: { es: 'sin reembolso', en: 'no refund' },
                },
                answers: {
                  none: {
                    why: {
                      es: 'Nadie le dijo a Claude que verificar es obligatorio. A veces lo hace por su cuenta y a veces va directo al reembolso.',
                      en: 'Nobody told Claude that verifying is required. Sometimes it does it anyway, and sometimes it goes straight to the refund.',
                    },
                    example: {
                      es: 'Alguien escribió el número de un boleto que no era suyo. Claude llamó a refund_ticket de inmediato, y el dinero de otra persona salió hacia su cuenta.',
                      en: 'Someone typed the number of a ticket that wasn’t theirs. Claude called refund_ticket right away, and another person’s money went to their account.',
                    },
                  },
                  prompt: {
                    why: {
                      es: 'Claude sigue casi siempre una instrucción del prompt, pero vuelve a decidir en cada conversación. Cuando hay dinero de por medio, las pocas que se escapan ya son demasiadas.',
                      en: 'Claude almost always follows an instruction in the prompt, but it decides again in every conversation. When money is involved, the few that slip by are already too many.',
                    },
                    example: {
                      es: 'Un pasajero con prisa dio su nombre, su fecha de viaje y tres números. A Claude le parecieron suficientes y llamó a refund_ticket sin verificar. Con una instrucción más firme, la decisión sigue siendo suya.',
                      en: 'A passenger in a hurry gave a name, a travel date and three numbers. That looked like enough to Claude, and it called refund_ticket without verifying. With a firmer instruction, the decision is still its own.',
                    },
                  },
                  bare: {
                    why: {
                      es: 'El control detuvo todos los reembolsos sin verificar, pero «Denegado.» no dice qué falta. Claude a veces lo adivina. Las demás veces se disculpa y termina.',
                      en: 'The check blocked every unverified refund, but “Denied.” doesn’t say what is missing. Claude sometimes guesses it. The other times it apologizes and stops.',
                    },
                    example: {
                      es: 'Claude leyó «Denegado.», repitió la misma llamada, leyó lo mismo y respondió que no podía ayudar. La pasajera tenía derecho al reembolso.',
                      en: 'Claude read “Denied.”, made the same call again, read the same thing and answered that it couldn’t help. The passenger was entitled to the refund.',
                    },
                  },
                  clear: {
                    why: {
                      es: 'El código revisa cada llamada antes de que la herramienta se ejecute y detiene las que no tienen la verificación. El mensaje le dice a Claude qué paso va primero.',
                      en: 'Code looks at each call before the tool runs and blocks the ones with no verification. The message tells Claude which step comes first.',
                    },
                    example: {
                      es: 'Claude leyó el mensaje, llamó a verify_passenger y repitió el reembolso. Esta vez el control encontró la verificación y dejó pasar la llamada.',
                      en: 'Claude read the message, called verify_passenger and tried the refund again. This time the check found the verification and let the call through.',
                    },
                  },
                  after: {
                    why: {
                      es: 'El control se da cuenta cuando el reembolso ya salió. Puede avisar, pero el dinero no vuelve.',
                      en: 'The check notices once the refund is already out. It can raise an alarm, but the money doesn’t come back.',
                    },
                    example: {
                      es: 'Claude leyó «Reembolso hecho» y, al lado, un aviso de que faltaba verificar. A la empresa solo le queda reclamar el dinero.',
                      en: 'Claude read “Refund done” and, next to it, a warning that nobody had verified the passenger. All the company can do now is ask for the money back.',
                    },
                  },
                },
              },
            ],
            goal: {
              es: 'Logre que ningún reembolso salga sin verificar y que ningún pasajero se quede sin respuesta.',
              en: 'Make sure no refund goes out unverified and no passenger is left without an answer.',
            },
            hint: {
              es: 'Cuando el control detiene una llamada, fíjese en lo que Claude lee después.',
              en: 'When the check blocks a call, look at what Claude reads next.',
            },
            finding: {
              es: 'El control es código y está antes de la herramienta, así que revisa todas las llamadas. El mensaje dice qué paso falta, y por eso cada pasajero termina con su reembolso.',
              en: 'The check is code and stands before the tool, so it looks at every call. The message says which step is missing, so every passenger ends up with a refund.',
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Las cantidades del laboratorio son inventadas. Con la regla en el prompt hubo menos reembolsos sin verificar, pero siguieron saliendo. Con el control después de la herramienta, el aviso llegó cuando el dinero ya había salido. Con el control antes de la herramienta no salió ninguno. Aun así, con «Denegado.» varios pasajeros se fueron sin un reembolso que les correspondía.',
            en: 'The lab’s numbers are invented. With the rule in the prompt there were fewer unverified refunds, but they kept going out. With the check after the tool, the warning came when the money was already out. With the check before the tool, none went out. Even so, with “Denied.” several passengers left without a refund they were entitled to.',
          },
        },
      ],
    },
    {
      id: 'claude-or-code-decides',
      title: {
        es: 'En el prompt decide Claude; en el código, usted',
        en: 'In the prompt, Claude decides; in code, you do',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Una regla en el prompt es una indicación (prompt-based guidance). Claude la lee junto con la conversación y decide cómo aplicarla. Un pasajero con prisa da su nombre, una fecha y tres números, y a Claude le parece suficiente. La documentación de Claude Code dice que Claude suele seguir las instrucciones, pero sin garantía, por firme que sea la frase.[^cc-best-practices]',
            en: 'A rule in the prompt is prompt-based guidance (una indicación). Claude reads it along with the conversation and decides how to apply it. A passenger in a hurry gives a name, a date and three numbers, and that looks like enough to Claude. The Claude Code documentation says that Claude usually follows instructions, with no guarantee, however strongly you word them.[^cc-best-practices]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El código es [[deterministic|determinista]] (deterministic): en la misma situación hace siempre lo mismo, decida lo que decida el modelo. Poner ahí una regla es asegurarla con código (programmatic enforcement).',
            en: 'Code is [[deterministic|deterministic]] (determinista): in the same situation it does the same thing every time, whatever the model decides. Putting a rule there is called programmatic enforcement (asegurar con código).',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Para elegir el lugar, pregúntese qué cuesta una sola falla. Si cuesta dinero, un dato privado o una multa, y el código puede comprobar la condición, la regla va en el código. Si para aplicarla hay que entender la conversación y un olvido se arregla con otro mensaje, va en el prompt.',
            en: 'To choose the place, ask what a single failure costs. If it costs money, private data or a fine, and code can check the condition, the rule goes in code. If applying it means understanding the conversation, and a slip can be fixed with another message, it goes in the prompt.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Cuatro reglas del asistente de Aurelio',
            en: 'Four rules for Aurelio’s assistant',
          },
          columns: [
            { es: 'Regla', en: 'Rule' },
            { es: 'Dónde va y por qué', en: 'Where it goes and why' },
          ],
          rows: [
            [
              {
                es: 'Verificar al pasajero antes de devolver dinero',
                en: 'Verify the passenger before refunding',
              },
              {
                es: '**Código.** Una falla le da el dinero a otra persona.',
                en: '**Code.** One failure gives the money to someone else.',
              },
            ],
            [
              {
                es: 'Dejar los gastos de hotel en manos de una persona',
                en: 'Leave hotel expenses to a person',
              },
              {
                es: '**Código.** Cuesta recuperar un pago hecho por error.',
                en: '**Code.** Money paid by mistake is hard to get back.',
              },
            ],
            [
              {
                es: 'Ofrecer otro horario a quien tiene prisa',
                en: 'Offer another departure to someone in a hurry',
              },
              {
                es: '**Prompt.** Claude tiene que notar la prisa, y un olvido cuesta poco.',
                en: '**Prompt.** Claude has to notice the hurry, and a slip costs little.',
              },
            ],
            [
              {
                es: 'Responder con calma a quien perdió su viaje',
                en: 'Answer calmly when someone missed a trip',
              },
              {
                es: '**Prompt.** El tono depende de cada conversación.',
                en: '**Prompt.** The tone depends on each conversation.',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'La regla de Aurelio quedó en los dos lugares. El prompt hace que Claude casi siempre verifique primero, y el control detiene las llamadas en que no lo hizo.',
            en: 'Aurelio’s rule ended up in both places. The prompt makes Claude verify first almost every time, and the check blocks the calls where it didn’t.',
          },
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'Cuidado con «una instrucción más firme»',
            en: 'Watch out for “a firmer instruction”',
          },
          body: {
            es: 'La guía dice que las instrucciones solas tienen una tasa de fallas mayor que cero (non-zero failure rate). Si la regla debe cumplirse todas las veces (deterministic compliance), como verificar la identidad antes de mover dinero, la guía pide código.[^ccar-f-guide] Más ejemplos o un segundo Claude que revisa pueden reducir las fallas, pero ahí también decide un modelo.[^cc-best-practices] Un clasificador que elige las herramientas para cada mensaje (routing classifier) tampoco asegura el orden de los pasos.[^ccar-f-guide]',
            en: 'The guide says that instructions alone have a non-zero failure rate. When a rule has to hold every time (deterministic compliance), such as verifying identity before moving money, it asks for code.[^ccar-f-guide] More examples or a second Claude that reviews can bring the failures down, but there too a model decides.[^cc-best-practices] A routing classifier, which picks the tools for each message, doesn’t guarantee the order of the steps either.[^ccar-f-guide]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-optician-rule',
            type: 'single',
            objective: 'place-the-rule',
            prompt: {
              es: 'El asistente de una óptica en línea tiene cuatro reglas en el prompt, y las cuatro fallan de vez en cuando. Esta semana el equipo puede pasar una sola al código. ¿Cuál conviene?',
              en: 'An online optician’s assistant has four rules in its prompt, and each one fails now and then. This week the team can move only one into code. Which one should it be?',
            },
            options: [
              {
                id: 'valid-prescription',
                text: {
                  es: 'Comprobar que la receta no haya vencido antes de llamar a `order_lenses`',
                  en: 'Check that the prescription hasn’t expired before calling `order_lenses`',
                },
                correct: true,
                why: {
                  es: 'Unos lentes hechos con una receta vencida no se arreglan con otro mensaje. Además, la fecha es un dato que el código puede comparar antes de la llamada.',
                  en: 'Lenses made from an expired prescription can’t be fixed with another message. The date is also something code can compare before the call.',
                },
              },
              {
                id: 'order-number',
                text: {
                  es: 'Terminar cada respuesta con el número del pedido y la fecha de entrega',
                  en: 'End every answer with the order number and the date it will arrive',
                },
                correct: false,
                why: {
                  es: 'Si un día falta el número, el cliente lo pide y lo recibe. El código también podría agregarlo, pero hay otra regla que evita un daño mayor.',
                  en: 'If the number is missing one day, the customer asks and gets it. Code could add it too, but another rule prevents more harm.',
                },
              },
              {
                id: 'cheaper-frame',
                text: {
                  es: 'Ofrecer un marco más barato cuando al cliente le preocupe el precio',
                  en: 'Offer a cheaper frame when the customer seems worried about the price',
                },
                correct: false,
                why: {
                  es: 'Para saber si a alguien le preocupa el precio hay que entender lo que escribe. Claude lo hace bien con una instrucción, y olvidarlo una vez cuesta poco.',
                  en: 'To know whether someone is worried about the price, you have to understand what they write. Claude does that well with an instruction, and one slip costs little.',
                },
              },
              {
                id: 'plain-words',
                text: {
                  es: 'Explicar cada tipo de lente con palabras que entienda quien pregunta',
                  en: 'Explain each type of lens in words that the person asking will understand',
                },
                correct: false,
                why: {
                  es: 'Hablar claro depende de quién pregunta y de lo que ya sabe. El código no tiene un dato con el que comprobarlo, así que su lugar es el prompt.',
                  en: 'What counts as clear depends on who is asking and what they already know. Code has nothing to check it against, so the prompt is the place for it.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'gate-waits-for-result',
      title: {
        es: 'El control espera un resultado que Claude no escribe',
        en: 'The gate waits for a result Claude doesn’t write',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Verificar es un [[prerequisite|requisito previo]] (prerequisite) del reembolso. El código que lo comprueba es un [[gate|control previo]] (gate). La guía lo llama también programmatic prerequisite, y a las llamadas que detiene, downstream tool calls. En su ejemplo, `process_refund` queda detenida hasta que `get_customer` devuelve el ID de un cliente verificado.[^ccar-f-guide]',
            en: 'Verifying is a [[prerequisite|prerequisite]] (requisito previo) of the refund. The code that checks for it is a [[gate|gate]] (control previo). The guide also calls it a programmatic prerequisite, and the calls it blocks, downstream tool calls. In its example, `process_refund` stays blocked until `get_customer` has returned a verified customer ID.[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Aurelio escribió el suyo como un [[hook|hook]] del Agent SDK, la biblioteca de Anthropic para crear agentes. Un hook es una función que se ejecuta sola en un momento fijo, aquí justo antes de `refund_ticket`.[^sdk-hooks] Mire en el código dónde se llena `verified`, dónde se consulta y qué mensaje recibe Claude. `find_booking` y `text` son funciones de Aurelio.',
            en: 'Aurelio wrote his as a [[hook|hook]] in the Agent SDK, Anthropic’s library for building agents. A hook is a function that runs by itself at a fixed moment, here right before `refund_ticket`.[^sdk-hooks] In the code, look at where `verified` is filled, where it is read, and what message Claude gets. `find_booking` and `text` are Aurelio’s own functions.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'La herramienta que verifica y el control del reembolso',
            en: 'The tool that verifies and the gate on the refund',
          },
          code: {
            es: `verified = set()  # boletos verificados en esta conversación

async def verify_passenger(args):
    booking = find_booking(args["ticket"])
    if booking is None or booking.document != args["document"]:
        return text("No coincide. Pida otra vez los datos.")
    verified.add(args["ticket"])
    return text(f"Verificado: pasajero {booking.passenger_id}")

async def require_verified(input_data, tool_use_id, context):
    if input_data["tool_input"].get("ticket") in verified:
        return {}  # sin objeción: la llamada sigue su curso
    return {
        "hookSpecificOutput": {
            "hookEventName": "PreToolUse",
            "permissionDecision": "deny",
            "permissionDecisionReason": "Falta verificar al pasajero. "
            "Llame a verify_passenger y repita el reembolso.",
        }
    }`,
            en: `verified = set()  # tickets verified in this conversation

async def verify_passenger(args):
    booking = find_booking(args["ticket"])
    if booking is None or booking.document != args["document"]:
        return text("No match. Ask for the details again.")
    verified.add(args["ticket"])
    return text(f"Verified: passenger {booking.passenger_id}")

async def require_verified(input_data, tool_use_id, context):
    if input_data["tool_input"].get("ticket") in verified:
        return {}  # no objection: the call goes on
    return {
        "hookSpecificOutput": {
            "hookEventName": "PreToolUse",
            "permissionDecision": "deny",
            "permissionDecisionReason": "Passenger not verified. "
            "Call verify_passenger, then try the refund again.",
        }
    }`,
          },
          highlight: [7, 11, 16, 17, 18],
        },
        {
          kind: 'text',
          body: {
            es: 'El código llena `verified` cuando el documento coincide con la reserva. Que Claude haya llamado a `verify_passenger` no basta, porque la respuesta pudo ser «No coincide». Tampoco basta que Claude diga que ya verificó. Y como se guarda el boleto, verificar uno no abre el reembolso de otro.',
            en: 'The code fills `verified` when the document matches the booking. It isn’t enough that Claude called `verify_passenger`, because the answer may have been “No match”. Nor is it enough for Claude to say it verified someone. And since what is saved is the ticket, verifying one doesn’t open the refund of another.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Con `deny`, la llamada se detiene, y Claude lee el texto de `permissionDecisionReason` como si fuera su resultado.[^sdk-claude-code-features] Por eso ese texto dice qué paso falta y qué hacer después.',
            en: 'With `deny`, the call is blocked, and Claude reads the text in `permissionDecisionReason` as its result.[^sdk-claude-code-features] That is why the text says which step is missing and what to do next.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El control solo ve las herramientas que vigila.[^sdk-hooks] Si otra, como `issue_voucher`, también entrega algo de valor, necesita el mismo requisito. Claude podría recurrir a ella cuando el reembolso quede detenido.',
            en: 'The gate only sees the tools it watches.[^sdk-hooks] If another one, such as `issue_voucher`, also hands out something of value, it needs the same prerequisite. Claude may turn to it when the refund is blocked.',
          },
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'Si el control da error, la llamada puede pasar',
            en: 'If the gate crashes, the call can go through',
          },
          body: {
            es: 'Cuando la función de un hook lanza un error o no devuelve nada, el SDK sigue con los permisos normales. Al registrar el control, agregue `on_failure="block"` (en TypeScript, `onFailure: "block"`) para que esa falla también detenga la llamada.[^sdk-hooks]',
            en: 'When a hook’s function raises an error or returns nothing, the SDK carries on with the normal permissions. When you register the gate, add `on_failure="block"` (in TypeScript, `onFailure: "block"`) so that this failure blocks the call too.[^sdk-hooks]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-field-says-true',
            type: 'single',
            objective: 'build-the-gate',
            prompt: {
              es: 'Un centro médico envía análisis por chat. `check_identity` comprueba quién escribe, y el código deja pasar `send_results` si la llamada trae el campo `identity_checked` con valor `true`. Un hombre dijo que ya se había verificado por teléfono, Claude puso `true` y salieron los análisis de otra persona. ¿Qué cambio lo evita?',
              en: 'A medical center sends test results by chat. `check_identity` checks who is writing, and the code lets `send_results` through if the call has the field `identity_checked` set to `true`. A man said he had already been verified by phone, Claude put `true`, and another person’s results went out. Which change prevents it?',
            },
            options: [
              {
                id: 'code-keeps-result',
                text: {
                  es: 'Que el código guarde a quién confirmó `check_identity` y lo compare en cada envío',
                  en: 'Have the code save who `check_identity` confirmed, and compare it on each send',
                },
                correct: true,
                why: {
                  es: 'El control necesita un dato que Claude no escriba. El programa guarda lo que respondió la herramienta, y si no confirmó a esa persona, los análisis no salen.',
                  en: 'The gate needs a fact Claude doesn’t write. The program saves what the tool answered, and if it didn’t confirm that person, the test results don’t go out.',
                },
              },
              {
                id: 'better-description',
                text: {
                  es: 'Que la descripción del campo aclare que una verificación por teléfono no vale',
                  en: 'Have the field’s description say that a check done by phone doesn’t count',
                },
                correct: false,
                why: {
                  es: 'Claude seguiría llenando el campo, y la próxima persona puede contarle otra cosa. Fallaría menos, pero cada envío dependería todavía de lo que decida.',
                  en: 'Claude would still fill in the field, and the next person may tell it something else. It would fail less, but each send would still depend on what it decides.',
                },
              },
              {
                id: 'more-fields',
                text: {
                  es: 'Que la llamada traiga además el documento de la persona y la fecha de la verificación',
                  en: 'Have the call also bring the person’s document number and the date of the check',
                },
                correct: false,
                why: {
                  es: 'Esos datos también los escribiría Claude, con lo que el hombre le contara. Más campos no prueban nada si ninguno viene de `check_identity`.',
                  en: 'Claude would write those too, from what the man told it. More fields prove nothing if none of them comes from `check_identity`.',
                },
              },
              {
                id: 'ask-again',
                text: {
                  es: 'Que Claude le pida a la persona que confirme quién es antes de escribir `true`',
                  en: 'Have Claude ask the person to confirm who they are before it writes `true`',
                },
                correct: false,
                why: {
                  es: 'El hombre repetiría lo que ya dijo, y Claude tendría que decidir otra vez si le cree. Una respuesta en el chat no demuestra quién la escribe.',
                  en: 'The man would repeat what he already said, and Claude would have to decide again whether to believe him. An answer in the chat doesn’t show who wrote it.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'three-problems-one-answer',
      title: {
        es: 'Tres problemas en un mensaje, una sola respuesta',
        en: 'Three problems in one message, one answer',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Un sábado, Casilda escribe: «Cancelaron mi viaje de anoche y quiero mi dinero. Mi maleta ya estaba a bordo y no sé dónde quedó. Y pagué 70 dólares de hotel, porque no había otro barco». Con mensajes así, el asistente resolvía el primer problema y se despedía.',
            en: 'One Saturday, Casilda writes: “My crossing last night was canceled and I want my money back. My suitcase was already on board and I don’t know where it is. And I paid $70 for a hotel, because there was no other boat.” With messages like this, the assistant used to solve the first problem and say goodbye.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La guía da un método para los mensajes con varios problemas (multi-concern requests).[^ccar-f-guide] Aurelio lo escribió en el prompt:',
            en: 'The guide gives a method for messages with several problems, which it calls multi-concern requests.[^ccar-f-guide] Aurelio wrote it into the prompt:',
          },
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              es: 'Separe el mensaje en asuntos: el reembolso, la maleta y el hotel.',
              en: 'Split the message into separate items: the refund, the suitcase and the hotel.',
            },
            {
              es: 'Reúna una vez los datos que los tres necesitan (shared context): la pasajera verificada, su boleto y el viaje del viernes.',
              en: 'Gather once the facts that all three need (shared context): the verified passenger, her ticket and Friday’s crossing.',
            },
            {
              es: 'Investigue los tres asuntos en paralelo (in parallel).',
              en: 'Look into the three items in parallel (en paralelo).',
            },
            {
              es: 'Junte lo que halló y dé una sola respuesta (unified resolution).',
              en: 'Put the findings together and give one answer, a unified resolution.',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Al juntar los hallazgos, una decisión cambió. El aviso público hablaba de viento, y por mal tiempo la empresa no paga hoteles. Cuando Claude consultó el viaje para el reembolso, leyó la causa verdadera: había fallado el motor. Si la falla es de la empresa, el hotel sí se paga. Un agente que mirara solo ese asunto habría respondido que no.',
            en: 'Putting the findings together changed a decision. The public notice said wind, and the company doesn’t pay for hotels in bad weather. When Claude looked up the crossing for the refund, it read the real cause: the engine had failed. When the fault is the company’s, it does pay for the hotel. An agent looking only at that item would have said no.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Las tres consultas solo leen datos y ninguna espera a otra, así que Claude puede pedirlas con varias llamadas en una misma respuesta. Devolver dinero, en cambio, modifica algo: va después y en orden.[^api-parallel-tool-use]',
            en: 'The three lookups only read data, and none of them waits for another, so Claude can ask for them with several calls in one response. Returning money changes something, so it comes afterward, in order.[^api-parallel-tool-use]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Si cada asunto pide una investigación larga, el agente puede repartirlos entre subagentes (subagents), otros Claude que trabajan aparte. Un subagente no ve la conversación.[^sdk-subagents] Hay que escribirle los datos comunes: qué pasajera, qué boleto y qué viaje.',
            en: 'If each item needs a long investigation, the agent can share them out among subagents (subagentes), other Claudes that work separately. A subagent doesn’t see the conversation.[^sdk-subagents] The shared facts have to be written out for it: which passenger, which ticket and which crossing.',
          },
        },
      ],
    },
    {
      id: 'handoff-without-the-chat',
      title: {
        es: 'Quien recibe el caso no leyó la conversación',
        en: 'The person who gets the case hasn’t read the chat',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Los gastos de hotel los aprueba Benigno, que trabaja de noche y no puede abrir el chat. Los primeros [[handoff|traspasos]] (handoffs) del asistente decían: «Pasajera molesta, pide que le paguen el hotel. Ver la conversación». Benigno tenía que llamar, y cada pasajero contaba todo de nuevo.',
            en: 'Hotel expenses are approved by Benigno, who works nights and can’t open the chat. The assistant’s first [[handoff|handoffs]] (traspasos) said: “Upset passenger, wants us to pay for her hotel. See conversation.” Benigno had to call, and each passenger told the whole story again.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La guía pide un resumen estructurado (structured handoff summary) con cuatro datos: el ID del cliente, la [[root-cause|causa raíz]] (root cause), el monto del reembolso y la acción recomendada.[^ccar-f-guide] Aurelio agregó un quinto, lo que ya está hecho, para que nadie pague dos veces. Este es el traspaso de Casilda. Compare la causa con lo que ella escribió.',
            en: 'The guide asks for a structured handoff summary with four things: the customer ID, the [[root-cause|root cause]] (causa raíz), the refund amount and the recommended action.[^ccar-f-guide] Aurelio added a fifth, what has already been done, so that nobody pays twice. This is Casilda’s handoff. Compare the cause with what she wrote.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'La llamada con la que Claude pasa el caso',
            en: 'The call Claude uses to hand over the case',
          },
          code: {
            es: `{
  "type": "tool_use",
  "id": "toolu_09",
  "name": "pass_to_staff",
  "input": {
    "passenger_id": "P-3317",
    "root_cause": "Falló el motor en el viaje del viernes, 18:00",
    "refund_amount": 70,
    "recommended_action": "Aprobar el hotel: la falla fue nuestra",
    "already_done": "Boleto: 84 dólares devueltos. Maleta: hallada"
  }
}`,
            en: `{
  "type": "tool_use",
  "id": "toolu_09",
  "name": "pass_to_staff",
  "input": {
    "passenger_id": "P-3317",
    "root_cause": "Engine failure on the Friday 6 p.m. crossing",
    "refund_amount": 70,
    "recommended_action": "Approve the hotel: the fault was ours",
    "already_done": "Ticket: $84 refunded. Suitcase: found"
  }
}`,
          },
          highlight: [6, 7, 8, 9],
        },
        {
          kind: 'text',
          body: {
            es: 'Casilda pidió el hotel sin saber nada del motor. Con la causa, Benigno sabe por qué corresponde pagar.',
            en: 'Casilda asked for the hotel without knowing about the engine. With the cause, Benigno knows why the company should pay.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Si solo el prompt pide los cuatro datos, alguna vez falta uno. Por eso Aurelio los hizo campos obligatorios de `pass_to_staff`. En la API de Claude, `strict: true` en la definición de la herramienta asegura que la llamada los traiga.[^api-strict-tool-use] Que la causa sea la correcta depende de lo que el agente investigó.',
            en: 'If only the prompt asks for the four things, one of them is sometimes missing. So Aurelio made them required fields of `pass_to_staff`. In the Claude API, `strict: true` in the tool’s definition guarantees that the call includes them.[^api-strict-tool-use] Whether the cause is the right one depends on what the agent looked into.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Del síntoma al remedio',
            en: 'From symptom to remedy',
          },
          columns: [
            { es: 'Qué se ve', en: 'What you see' },
            { es: 'Qué cambiar', en: 'What to change' },
          ],
          rows: [
            [
              {
                es: 'El prompt tiene la regla y alguna vez falla',
                en: 'The rule is in the prompt and sometimes fails',
              },
              {
                es: 'Si una falla cuesta caro, un control en el código.',
                en: 'If one failure is costly, a gate in code.',
              },
            ],
            [
              {
                es: 'El control avisa con el dinero ya afuera',
                en: 'The check warns once the money is out',
              },
              {
                es: 'Póngalo antes de la herramienta.',
                en: 'Put it before the tool.',
              },
            ],
            [
              {
                es: 'No se escapa nada, pero el cliente se va sin respuesta',
                en: 'Nothing wrong gets through, but customers leave with no answer',
              },
              {
                es: 'Que el mensaje del control diga qué paso falta.',
                en: 'Have the gate’s message say which step is missing.',
              },
            ],
            [
              {
                es: 'Hubo verificación y aun así pasó quien no debía',
                en: 'Someone was verified, and the wrong call still got through',
              },
              {
                es: 'Compruebe el resultado guardado, y que sea del mismo cliente.',
                en: 'Check the saved result, and that it belongs to the same customer.',
              },
            ],
            [
              {
                es: 'De tres problemas se atiende uno, o las respuestas se contradicen',
                en: 'One problem out of three gets an answer, or the answers clash',
              },
              {
                es: 'Separe los asuntos, investíguelos en paralelo y responda una vez.',
                en: 'Split the items, look into them in parallel and answer once.',
              },
            ],
            [
              {
                es: 'La persona vuelve a preguntar todo',
                en: 'The person asks everything again',
              },
              {
                es: 'Un resumen con ID, causa, monto y acción, en campos obligatorios.',
                en: 'A summary with ID, cause, amount and action, in required fields.',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Casilda recibió una sola respuesta: los 84 dólares devueltos, la maleta guardada en la oficina del puerto y el hotel a la espera de que una persona lo apruebe. Benigno lo aprobó esa misma noche, sin llamarla. En el temporal siguiente hubo 212 reembolsos, todos con el pasajero verificado.',
            en: 'Casilda got one answer: the $84 refunded, the suitcase safe at the port office and the hotel waiting for a person’s approval. Benigno approved it that same night, without calling her. In the next storm there were 212 refunds, every one to a verified passenger.',
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'Una regla en el prompt puede fallar alguna vez, porque decide el modelo. Una regla en el código se aplica a cada llamada que vigila.',
      en: 'A rule in the prompt can fail now and then, because the model decides. A rule in code applies to every call it watches.',
    },
    {
      es: 'Si una sola falla cuesta dinero, un dato privado o una multa, y el código puede comprobar la condición, la regla va en el código.',
      en: 'If a single failure costs money, private data or a fine, and code can check the condition, the rule goes in code.',
    },
    {
      es: 'El control previo va antes de la herramienta. Espera el resultado del paso anterior, guardado por el código y del mismo cliente.',
      en: 'The gate goes before the tool. It waits for the result of the step before, saved by code and for the same customer.',
    },
    {
      es: 'El mensaje de una llamada detenida dice qué paso falta y qué hacer después.',
      en: 'The message for a blocked call says which step is missing and what to do next.',
    },
    {
      es: 'Un mensaje con varios problemas se separa en asuntos, se investiga en paralelo con los mismos datos y recibe una sola respuesta.',
      en: 'A message with several problems is split into items, looked into in parallel with the same facts, and gets one answer.',
    },
    {
      es: 'El traspaso a una persona se entiende sin la conversación: ID del cliente, causa raíz, monto del reembolso y acción recomendada.',
      en: 'A handoff to a person makes sense without the conversation: customer ID, root cause, refund amount and recommended action.',
    },
  ],
  terms: [
    {
      id: 'tool',
      term: { es: 'herramienta', en: 'tool' },
      definition: {
        es: 'Operación que el programa ofrece a Claude, como devolver dinero. Claude pide usarla con una llamada, y el programa la ejecuta.',
        en: 'An operation the program offers Claude, such as returning money. Claude asks for it with a call, and the program runs it.',
      },
    },
    {
      id: 'deterministic',
      term: { es: 'determinista', en: 'deterministic' },
      definition: {
        es: 'Que ante la misma situación hace siempre lo mismo. Un control escrito en código lo es, y la decisión de un modelo no.',
        en: 'Doing the same thing every time in the same situation. A gate written in code is deterministic, and a model’s decision is not.',
      },
    },
    {
      id: 'prerequisite',
      term: { es: 'requisito previo', en: 'prerequisite' },
      definition: {
        es: 'Paso que tiene que dar el resultado esperado antes de que otra herramienta pueda ejecutarse.',
        en: 'A step that has to give the expected result before another tool can run.',
      },
    },
    {
      id: 'gate',
      term: { es: 'control previo', en: 'gate' },
      definition: {
        es: 'Código que revisa una llamada antes de que la herramienta se ejecute y la detiene si falta un requisito.',
        en: 'Code that looks at a call before the tool runs and blocks it if a prerequisite is missing.',
      },
    },
    {
      id: 'hook',
      term: { es: 'hook', en: 'hook' },
      definition: {
        es: 'Función que se ejecuta sola en un momento fijo del trabajo del agente, por ejemplo antes de cada llamada a una herramienta.',
        en: 'A function that runs by itself at a fixed moment in the agent’s work, for example before each tool call.',
      },
    },
    {
      id: 'handoff',
      term: { es: 'traspaso', en: 'handoff' },
      definition: {
        es: 'Momento en que el agente deja un caso en manos de una persona, con un resumen para que pueda continuar.',
        en: 'The moment the agent leaves a case with a person, along with a summary so they can carry on.',
      },
    },
    {
      id: 'root-cause',
      term: { es: 'causa raíz', en: 'root cause' },
      definition: {
        es: 'Lo que originó el problema, hallado al investigar. El cliente suele contar el efecto.',
        en: 'What started the problem, found by looking into it. Customers usually describe the effect.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-club-balance',
      type: 'single',
      objective: 'place-the-rule',
      prompt: {
        es: 'El prompt de un club de natación dice: «NUNCA cancele una membresía sin revisar el saldo pendiente». En 300 conversaciones, el asistente canceló dos sin revisarlo. La instrucción estaba completa y clara en las dos. ¿Qué explica las fallas?',
        en: 'A swimming club’s prompt says: “NEVER cancel a membership without checking the outstanding balance.” In 300 conversations, the assistant canceled two without checking. The instruction was complete and clear in both. What explains the failures?',
      },
      hint: {
        es: 'Piense en quién decide hacer la llamada que cancela la membresía.',
        en: 'Think about who decides to make the call that cancels the membership.',
      },
      options: [
        {
          id: 'model-decides',
          text: {
            es: 'Claude lee la instrucción en cada conversación y decide cómo aplicarla.',
            en: 'Claude reads the instruction in each conversation and decides how to apply it.',
          },
          correct: true,
          why: {
            es: 'La instrucción orienta, y quien decide la llamada sigue siendo el modelo. Casi siempre acierta, pero nada detiene la cancelación cuando no lo hace.[^cc-best-practices]',
            en: 'The instruction guides, and the model still decides on the call. It gets it right almost every time, but nothing blocks the cancellation when it doesn’t.[^cc-best-practices]',
          },
        },
        {
          id: 'negative-form',
          text: {
            es: 'La instrucción prohíbe algo, y Claude solo sigue las que dicen qué hacer.',
            en: 'The instruction forbids something, and Claude only follows those that say what to do.',
          },
          correct: false,
          why: {
            es: 'La siguió en 298 conversaciones, así que sí atiende una prohibición. Decir también qué hacer puede ayudar, sin garantía.',
            en: 'It followed it in 298 conversations, so it does heed a prohibition. Saying what to do as well can help, with no guarantee.',
          },
        },
        {
          id: 'capitals',
          text: {
            es: 'Claude toma las mayúsculas por una cuestión de tono y no por una regla.',
            en: 'Claude takes the capital letters as a matter of tone and not as a rule.',
          },
          correct: false,
          why: {
            es: 'Las mayúsculas dan énfasis, y la regla se entendió en casi todos los casos. Con ellas o sin ellas, decide el modelo.',
            en: 'Capitals add emphasis, and the rule was understood in almost every case. With or without them, the model decides.',
          },
        },
        {
          id: 'still-learning',
          text: {
            es: 'Claude todavía no aprendió la regla, porque 300 conversaciones son pocas.',
            en: 'Claude hasn’t learned the rule yet, because 300 conversations are too few.',
          },
          correct: false,
          why: {
            es: 'Claude no aprende de una conversación a la siguiente. En la número 3,000 leerá el prompt como en la primera.',
            en: 'Claude doesn’t learn from one conversation to the next. In number 3,000 it will read the prompt as it did in the first.',
          },
        },
      ],
    },
    {
      id: 'practice-shrunken-coat',
      type: 'single',
      objective: 'write-handoff',
      prompt: {
        es: 'El asistente de una tintorería pasa a una persona el caso de un abrigo arruinado. Esa persona no puede ver el chat. ¿Con qué resumen puede decidir sin volver a preguntar?',
        en: 'A dry cleaner’s assistant hands a person the case of a ruined coat. That person can’t see the chat. Which summary lets them decide without asking again?',
      },
      hint: {
        es: 'Imagine que recibe el caso y que el cliente no contesta el teléfono.',
        en: 'Imagine you get the case and the customer isn’t answering the phone.',
      },
      options: [
        {
          id: 'four-facts',
          text: {
            es: '«Cliente 812. El abrigo encogió por lavarse con agua caliente. Daño: 240 dólares. Pagar el abrigo».',
            en: '“Customer 812. The coat shrank because it was washed in hot water. Damage: $240. Pay for it.”',
          },
          correct: true,
          why: {
            es: 'Trae los cuatro datos: quién es, la causa, el monto y qué hacer. La causa muestra que el error fue de la tintorería.',
            en: 'It has the four things: who it is, the cause, the amount and what to do. The cause shows that the mistake was the cleaner’s.',
          },
        },
        {
          id: 'mood',
          text: {
            es: '«Cliente 812. Recibió su abrigo dañado el martes. Está molesto y pide una llamada hoy mismo».',
            en: '“Customer 812. Got his coat back damaged on Tuesday. He’s upset and wants a call from us today.”',
          },
          correct: false,
          why: {
            es: 'No dice por qué se dañó el abrigo ni cuánto cuesta. La persona tendría que averiguarlo antes de llamar.',
            en: 'It doesn’t say why the coat was damaged or what it costs. The person would have to find out before calling.',
          },
        },
        {
          id: 'see-chat',
          text: {
            es: '«Cliente 812. Dice que le encogieron el abrigo y pide 240 dólares. Los detalles están en el chat».',
            en: '“Customer 812. Says we shrank his coat and wants $240. All of the details are in the chat.”',
          },
          correct: false,
          why: {
            es: 'Los detalles están donde esta persona no puede leerlos. Queda la queja del cliente, sin una causa comprobada.',
            en: 'The details are where this person can’t read them. What is left is the customer’s complaint, with no confirmed cause.',
          },
        },
        {
          id: 'steps-taken',
          text: {
            es: '«Cliente 812. Envió tres fotos del abrigo, se revisó su recibo y se le explicó el plazo».',
            en: '“Customer 812. Sent three photos of the coat, had his receipt checked, and was told the timeline.”',
          },
          correct: false,
          why: {
            es: 'Dice qué hizo el asistente y no qué encontró. Lo ya hecho ayuda cuando acompaña a la causa, el monto y la acción.',
            en: 'It says what the assistant did and not what it found. What was done helps when it comes with the cause, the amount and the action.',
          },
        },
      ],
    },
    {
      id: 'practice-gas-three-matters',
      type: 'single',
      objective: 'split-requests',
      prompt: {
        es: 'Un cliente de una compañía de gas escribe que quiere el servicio a su nombre, que la última factura le parece alta y que no puede entrar a su cuenta. El asistente cambia el nombre y se despide. Le pasa siempre que un mensaje trae varios asuntos. ¿Qué conviene cambiar?',
        en: 'A gas company’s customer writes that he wants the service in his name, that the last bill looks too high and that he can’t get into his account. The assistant changes the name and says goodbye. It does this whenever a message has several items. What should change?',
      },
      hint: {
        es: 'El asistente entendió el mensaje. Mire en qué momento respondió.',
        en: 'The assistant understood the message. Look at when it answered.',
      },
      options: [
        {
          id: 'list-first',
          text: {
            es: 'Que haga una lista de los asuntos y responda cuando haya revisado todos.',
            en: 'Have it list the items, and answer once it has looked into all of them.',
          },
          correct: true,
          why: {
            es: 'Con una lista, cada asunto tiene su consulta y se nota cuál falta. La respuesta se escribe al final, con todo lo hallado.[^ccar-f-guide]',
            en: 'With a list, each item gets its lookup, and a missing one stands out. The answer is written at the end, with all the findings.[^ccar-f-guide]',
          },
        },
        {
          id: 'bigger-window',
          text: {
            es: 'Que use un modelo que admita más texto, para no perder parte del mensaje.',
            en: 'Have it use a model that takes in more text, so no part of the message is lost.',
          },
          correct: false,
          why: {
            es: 'El mensaje tiene pocas líneas, y Claude lo leyó entero. Faltó un método para atender los tres asuntos antes de despedirse.',
            en: 'The message is a few lines long, and Claude read all of it. What was missing is a method for handling all three items before saying goodbye.',
          },
        },
        {
          id: 'one-per-message',
          text: {
            es: 'Que pida a los clientes un mensaje aparte por cada asunto que tengan.',
            en: 'Have it ask customers for a separate message about each item they have.',
          },
          correct: false,
          why: {
            es: 'El cliente tendría que escribir de nuevo lo que ya contó. Además, los asuntos pueden estar relacionados, y por separado nadie lo vería.',
            en: 'The customer would have to write again what he already said. The items may also be connected, and apart nobody would see it.',
          },
        },
        {
          id: 'all-to-person',
          text: {
            es: 'Que pase a una persona los mensajes que traigan más de un asunto.',
            en: 'Have it hand a person the messages that have more than one item.',
          },
          correct: false,
          why: {
            es: 'El asistente puede resolver los tres, y la persona empezaría de cero. Un caso se pasa cuando necesita una decisión humana, no por ser largo.',
            en: 'The assistant can solve all three, and the person would start from zero. A case is handed over when it needs a human decision, not for being long.',
          },
        },
      ],
    },
    {
      id: 'practice-digger-blocked',
      type: 'single',
      objective: 'build-the-gate',
      prompt: {
        es: 'Una empresa que alquila excavadoras puso un control: `release_machine` no se ejecuta hasta que `check_license` confirme la licencia. Ninguna máquina ha salido sin licencia, pero el asistente rechaza a clientes que sí la tienen. Cuando el control detiene la llamada, Claude lee «Error 403». ¿Qué conviene cambiar?',
        en: 'A company that rents out excavators added a gate: `release_machine` doesn’t run until `check_license` confirms the license. No machine has gone out without one, but the assistant turns away customers who do have it. When the gate blocks the call, Claude reads “Error 403”. What should change?',
      },
      hint: {
        es: 'El control hace su trabajo. Póngase en el lugar de Claude cuando lee la respuesta.',
        en: 'The gate does its job. Put yourself in Claude’s place when it reads the reply.',
      },
      options: [
        {
          id: 'clear-message',
          text: {
            es: 'El mensaje, para que pida llamar a `check_license` y repetir la entrega',
            en: 'The message, so it says to call `check_license` and then try the release again',
          },
          correct: true,
          why: {
            es: 'Claude lee ese texto como resultado de su llamada, y «Error 403» no dice qué falta.[^sdk-claude-code-features] Con el paso escrito, comprueba la licencia y vuelve a intentarlo.',
            en: 'Claude reads that text as the result of its call, and “Error 403” doesn’t say what is missing.[^sdk-claude-code-features] With the step spelled out, it checks the license and tries again.',
          },
        },
        {
          id: 'retry-call',
          text: {
            es: 'El control, para que reintente la llamada tres veces antes de dar el error',
            en: 'The gate, so it retries the call three times before it returns the error',
          },
          correct: false,
          why: {
            es: 'La licencia seguiría sin comprobar en los tres intentos, y el error sería el mismo. Reintentar ayuda cuando falla la red o un servicio está ocupado.',
            en: 'The license would still be unchecked on all three tries, and the error would be the same. Retrying helps when the network fails or a service is busy.',
          },
        },
        {
          id: 'back-to-prompt',
          text: {
            es: 'La regla, para que vuelva al prompt y Claude decida en los casos dudosos',
            en: 'The rule, so it goes back to the prompt and Claude decides the unclear cases',
          },
          correct: false,
          why: {
            es: 'Entregar una máquina volvería a depender de lo que Claude decida. El control funciona, y lo que falla es lo que Claude lee después.',
            en: 'Releasing a machine would depend on Claude’s decision again. The gate works, and what fails is what Claude reads afterward.',
          },
        },
        {
          id: 'check-after',
          text: {
            es: 'El lugar del control, para que revise la licencia después de la entrega',
            en: 'The place of the gate, so it checks the license after the machine is released',
          },
          correct: false,
          why: {
            es: 'La excavadora ya estaría en la calle cuando alguien note que falta la licencia. Revisar después sirve para informar, no para impedir.',
            en: 'The excavator would already be on the road when someone notices the missing license. Checking afterward reports a problem and can’t prevent it.',
          },
        },
      ],
    },
    {
      id: 'practice-wedding-subagents',
      type: 'single',
      objective: 'split-requests',
      prompt: {
        es: 'Una agencia de eventos recibe un mensaje con tres problemas largos sobre una boda. El agente lanza tres subagentes a la vez, uno por problema. El primero pregunta de qué boda se trata, el segundo revisa el contrato de otro cliente y el tercero supone la fecha. Todo eso estaba en la conversación. ¿Cuál es el arreglo?',
        en: 'An events agency gets a message with three long problems about one wedding. The agent launches three subagents at once, one per problem. The first asks which wedding it is, the second checks another customer’s contract, and the third guesses the date. All of that was in the conversation. What is the fix?',
      },
      hint: {
        es: 'Pregúntese qué tenía a la vista cada subagente cuando empezó.',
        en: 'Ask yourself what each subagent could see when it started.',
      },
      options: [
        {
          id: 'write-shared-facts',
          text: {
            es: 'Escribirle a cada subagente el cliente, el número de contrato y la fecha',
            en: 'Write the customer, the contract number and the date out for each subagent',
          },
          correct: true,
          why: {
            es: 'Un subagente empieza sin la conversación y conoce lo que el agente le escribe.[^sdk-subagents] Los datos comunes se reúnen una vez y se copian en los tres.',
            en: 'A subagent starts without the conversation and knows what the agent writes to it.[^sdk-subagents] The shared facts are gathered once and copied to all three.',
          },
        },
        {
          id: 'one-by-one',
          text: {
            es: 'Lanzarlos uno tras otro, para que cada uno vea lo que halló el anterior',
            en: 'Launch them one after another, so each one sees what the last one found',
          },
          correct: false,
          why: {
            es: 'El segundo tampoco vería el trabajo del primero, porque cada uno tiene su propia conversación. Tardarían más y les faltaría lo mismo.',
            en: 'The second wouldn’t see the first one’s work either, because each has its own conversation. They would take longer and miss the same facts.',
          },
        },
        {
          id: 'do-not-guess',
          text: {
            es: 'Pedirles en sus instrucciones que no supongan nada y que investiguen mejor',
            en: 'Tell them in their instructions not to guess and to investigate more carefully',
          },
          correct: false,
          why: {
            es: 'Seguirían sin saber de qué boda se trata. Esa orden ayuda cuando el dato está a su alcance.',
            en: 'They still wouldn’t know which wedding it is. That order helps when the fact is within reach.',
          },
        },
        {
          id: 'fix-at-the-end',
          text: {
            es: 'Dejar que el agente corrija los tres resultados antes de dar la respuesta',
            en: 'Let the agent correct the three results before it gives the customer an answer',
          },
          correct: false,
          why: {
            es: 'Corregir la revisión de un contrato equivocado es hacerla otra vez. Juntar los resultados sirve cuando los tres partieron de los mismos datos.',
            en: 'Correcting a review of the wrong contract means doing it again. Putting the results together works when all three started from the same facts.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-tow-truck-charge',
      type: 'single',
      objective: 'place-the-rule',
      prompt: {
        es: 'Una empresa de grúas solo puede cobrar cuando el conductor aceptó el precio, y la ley le pone una multa por cada cobro sin aceptación. La regla está en la primera línea del prompt. En 900 conversaciones hubo un cobro sin aceptar. ¿Qué debe hacer el equipo?',
        en: 'A towing company may only charge a driver who has accepted the price, and the law fines it for every charge without acceptance. The rule is in the first line of the prompt. In 900 conversations, one driver was charged without having accepted. What should the team do?',
      },
      options: [
        {
          id: 'gate-on-charge',
          text: {
            es: 'Detener `charge_card` en el código hasta que el sistema tenga la aceptación',
            en: 'Block `charge_card` in code until the system has the acceptance on record',
          },
          correct: true,
          why: {
            es: 'Cada cobro indebido tiene una multa, así que «casi nunca» no alcanza. El código compara cada llamada con un dato guardado, decida lo que decida Claude.',
            en: 'Every wrong charge brings a fine, so “almost never” isn’t enough. Code compares each call with a saved fact, whatever Claude decides.',
          },
        },
        {
          id: 'repeat-rule',
          text: {
            es: 'Repetir la regla al final del prompt y explicar ahí cuánto cuesta cada multa',
            en: 'Repeat the rule at the end of the prompt, and say there what each fine costs',
          },
          correct: false,
          why: {
            es: 'Claude leería la regla dos veces y seguiría decidiendo cuándo se cumple. Puede haber menos cobros indebidos, y cada uno costaría la misma multa.',
            en: 'Claude would read the rule twice and still decide when it is met. There may be fewer wrong charges, and each one would cost the same fine.',
          },
        },
        {
          id: 'stronger-model',
          text: {
            es: 'Cambiar a un modelo más capaz, que siga mejor las instrucciones del prompt',
            en: 'Move to a more capable model that follows the prompt’s instructions better',
          },
          correct: false,
          why: {
            es: 'Puede fallar menos, y cada cobro seguiría dependiendo de la decisión de un modelo. La multa llega con la primera falla.',
            en: 'It may fail less, and every charge would still depend on a model’s decision. The fine comes with the first failure.',
          },
        },
        {
          id: 'self-check',
          text: {
            es: 'Pedir a Claude que relea la regla y confirme que la cumple antes de cobrar',
            en: 'Ask Claude to reread the rule and confirm that it is met before each charge',
          },
          correct: false,
          why: {
            es: 'Quien confirma es el mismo modelo que decidió cobrar. Si creyó que el conductor había aceptado, es probable que lo confirme.',
            en: 'The model confirming is the one that decided to charge. If it believed the driver had accepted, it is likely to confirm that.',
          },
        },
      ],
    },
    {
      id: 'quiz-garden-keywords',
      type: 'single',
      objective: 'place-the-rule',
      prompt: {
        es: 'El asistente de un jardín botánico debe ofrecer el recorrido en carrito a quien parezca cansado. Está hecho con una lista: si el mensaje dice «cansado» o «lejos», el código agrega la oferta. La recibió quien preguntó «¿queda lejos el jardín?» y no quien escribió «mi papá ya no puede más». ¿Qué conviene hacer?',
        en: 'A botanical garden’s assistant should offer the cart tour to anyone who seems tired. It works from a list: if the message says “tired” or “far”, code adds the offer. Someone who asked “is the garden far?” got it, and someone who wrote “my dad can’t go on” didn’t. What should the team do?',
      },
      options: [
        {
          id: 'back-to-prompt',
          text: {
            es: 'Quitar la lista y escribir la regla en el prompt, con dos o tres ejemplos',
            en: 'Drop the list and write the rule in the prompt, with two or three examples',
          },
          correct: true,
          why: {
            es: 'Notar el cansancio exige entender lo que alguien quiso decir, y un olvido no daña a nadie. El código conviene cuando hay un dato que comparar y una falla cuesta caro.',
            en: 'Noticing that someone is tired means understanding what they meant, and a slip harms nobody. Code fits when there is a fact to compare and a failure is costly.',
          },
        },
        {
          id: 'longer-list',
          text: {
            es: 'Ampliar la lista con las frases que vayan apareciendo en las conversaciones',
            en: 'Extend the list with the phrases that turn up in conversations over time',
          },
          correct: false,
          why: {
            es: 'Hay demasiadas formas de decir que uno está cansado. La lista crecería cada semana, y «lejos» seguiría activándola sin motivo.',
            en: 'There are too many ways to say you are tired. The list would grow every week, and “far” would still set it off for no reason.',
          },
        },
        {
          id: 'block-answers',
          text: {
            es: 'Detener cada respuesta hasta que el código confirme si hay cansancio o no',
            en: 'Block every answer until code confirms whether the visitor is tired or not',
          },
          correct: false,
          why: {
            es: 'El código tendría la misma duda y retrasaría todas las respuestas. Detener una llamada sirve para una acción difícil de deshacer, como un pago.',
            en: 'Code would have the same doubt, and it would delay every answer. Blocking a call is for an action that is hard to undo, such as a payment.',
          },
        },
        {
          id: 'offer-to-all',
          text: {
            es: 'Agregar la oferta a todas las respuestas, para que la regla no falle nunca',
            en: 'Add the offer to every answer, so that the rule never fails for any visitor',
          },
          correct: false,
          why: {
            es: 'La regla pedía notar quién necesita el carrito. Repetida en cada respuesta, la oferta cansa a todos y nadie la lee.',
            en: 'The rule was about noticing who needs the cart. Repeated in every answer, the offer tires everyone and nobody reads it.',
          },
        },
      ],
    },
    {
      id: 'quiz-second-account',
      type: 'single',
      objective: 'build-the-gate',
      prompt: {
        es: 'En una empresa de agua, `change_address` espera a que `verify_owner` confirme al titular. Un hombre verificó su cuenta, la 5521, y luego cambió la dirección de la 7740, que es de otra persona. El control revisa si en la conversación ya hubo una verificación correcta. ¿Qué debería revisar?',
        en: 'At a water company, `change_address` waits for `verify_owner` to confirm the account holder. A man verified his account, 5521, and then changed the address on 7740, which belongs to someone else. The gate checks whether there has been a successful verification in the conversation. What should it check?',
      },
      options: [
        {
          id: 'same-account',
          text: {
            es: 'Si la cuenta que se va a cambiar es la misma que confirmó `verify_owner`',
            en: 'Whether the account to be changed is the same one `verify_owner` confirmed',
          },
          correct: true,
          why: {
            es: 'La verificación vale para una cuenta, y el control la aceptó para otra. Si el código compara el número confirmado con el de la llamada, la 7740 queda detenida.',
            en: 'The verification is good for one account, and the gate accepted it for another. If code compares the confirmed number with the one in the call, 7740 stays blocked.',
          },
        },
        {
          id: 'recent',
          text: {
            es: 'Si la verificación ocurrió hace pocos minutos y en la misma conversación',
            en: 'Whether the verification took place a few minutes ago in the same conversation',
          },
          correct: false,
          why: {
            es: 'Ese hombre se había verificado hacía un momento. Un límite de tiempo protege de una conversación que quedó abierta, y aquí cambió la cuenta.',
            en: 'That man had been verified a moment earlier. A time limit protects against a conversation left open, and what changed here was the account.',
          },
        },
        {
          id: 'claude-explains',
          text: {
            es: 'Si Claude explicó en la llamada por qué el hombre puede cambiar otra cuenta',
            en: 'Whether Claude explained in the call why the man may change another account',
          },
          correct: false,
          why: {
            es: 'Esa explicación la escribe Claude a partir de lo que el hombre le contó. El control necesita un dato que venga de la herramienta.',
            en: 'Claude writes that explanation from what the man told it. The gate needs a fact that comes from the tool.',
          },
        },
        {
          id: 'count-calls',
          text: {
            es: 'Si `verify_owner` se llamó una vez por cada cambio pedido en la conversación',
            en: 'Whether `verify_owner` was called once for each change asked for in the chat',
          },
          correct: false,
          why: {
            es: 'Dos llamadas para la 5521 cumplirían ese requisito, y la 7740 cambiaría igual. Importa qué cuenta se confirmó.',
            en: 'Two calls with 5521 would satisfy that count, and 7740 would still change. What matters is which account was confirmed.',
          },
        },
      ],
    },
    {
      id: 'quiz-credit-other-path',
      type: 'single',
      objective: 'build-the-gate',
      prompt: {
        es: 'Una tienda de relojes detiene `refund_order` hasta que se verifique al comprador. Desde entonces no hay reembolsos sin verificar, pero 14 personas sin verificar recibieron saldo a favor. Claude se lo dio con `issue_credit`, una herramienta sin control. ¿Qué arreglo corresponde?',
        en: 'A watch shop blocks `refund_order` until the buyer is verified. Since then there have been no unverified refunds, but 14 unverified people got store credit. Claude gave it to them with `issue_credit`, a tool with no gate. What is the right fix?',
      },
      options: [
        {
          id: 'same-prerequisite',
          text: {
            es: 'Poner el mismo requisito en `issue_credit` y en lo demás que entregue dinero',
            en: 'Put the same prerequisite on `issue_credit` and on anything else that gives money',
          },
          correct: true,
          why: {
            es: 'Un control solo ve las herramientas que vigila.[^sdk-hooks] Cuando una se detiene, Claude puede ayudar por otro camino, y ese también tiene que pedir la verificación.',
            en: 'A gate only sees the tools it watches.[^sdk-hooks] When one is blocked, Claude may help another way, and that way has to require the verification too.',
          },
        },
        {
          id: 'prompt-line',
          text: {
            es: 'Escribir en el prompt que `issue_credit` es solo para compradores verificados',
            en: 'Write in the prompt that `issue_credit` is only for buyers who are verified',
          },
          correct: false,
          why: {
            es: 'Esa línea deja una salida de dinero a criterio de Claude. Acompaña bien al control, y por sí sola no alcanza.',
            en: 'That line leaves one way out for the money up to Claude’s judgment. It goes well with the gate, and on its own it isn’t enough.',
          },
        },
        {
          id: 'quieter-message',
          text: {
            es: 'Cambiar el mensaje de `refund_order` para que no invite a buscar otra salida',
            en: 'Change the message from `refund_order` so it doesn’t invite another way out',
          },
          correct: false,
          why: {
            es: 'La otra herramienta seguiría abierta. Claude puede usarla sin haber intentado antes el reembolso, y entonces nunca lee ese mensaje.',
            en: 'The other tool would still be open. Claude can use it without trying the refund first, and then it never reads that message.',
          },
        },
        {
          id: 'morning-review',
          text: {
            es: 'Revisar cada mañana los saldos entregados y anular los que no correspondan',
            en: 'Review the credit given out each morning and cancel any that shouldn’t stand',
          },
          correct: false,
          why: {
            es: 'Para entonces, alguien ya pudo gastar el saldo. Esa revisión sirve para descubrir huecos como este, y el control los cierra.',
            en: 'By morning, someone may have spent the credit. That review is good for finding gaps like this one, and the gate closes them.',
          },
        },
      ],
    },
    {
      id: 'quiz-language-school',
      type: 'single',
      objective: 'split-requests',
      prompt: {
        es: 'Una alumna de una academia de idiomas pide un certificado con su horario, la corrección de una factura y el paso al curso de la tarde. El agente lanza todo a la vez, consultas y cambios. El certificado sale con el horario viejo, y la factura no corresponde al curso nuevo. ¿Qué diseño conviene?',
        en: 'A language school student asks for a certificate with her schedule, a correction to an invoice and a move to the afternoon course. The agent launches everything at once, lookups and changes. The certificate has the old schedule, and the invoice doesn’t match the new course. Which design fits best?',
      },
      options: [
        {
          id: 'look-then-change',
          text: {
            es: 'Consultar los tres asuntos a la vez y hacer primero el cambio que afecta a los demás',
            en: 'Look up the three items at once, and first make the change that affects the others',
          },
          correct: true,
          why: {
            es: 'Las consultas solo leen, y hacerlas juntas ahorra tiempo.[^api-parallel-tool-use] Al compararlas se nota que el certificado y la factura dependen del curso, que va primero.',
            en: 'The lookups only read, and doing them together saves time.[^api-parallel-tool-use] Comparing them shows that the certificate and the invoice depend on the course, which goes first.',
          },
        },
        {
          id: 'message-order',
          text: {
            es: 'Resolver un asunto completo tras otro, en el orden en que la alumna los pidió',
            en: 'Finish one item completely before the next, in the order the student asked',
          },
          correct: false,
          why: {
            es: 'El certificado saldría primero, otra vez con el horario viejo. El orden del mensaje no dice qué asunto depende de cuál.',
            en: 'The certificate would come out first, again with the old schedule. The order in the message doesn’t say which item depends on which.',
          },
        },
        {
          id: 'three-owners',
          text: {
            es: 'Dar cada asunto a un subagente que lo consulte, lo cambie y le responda a ella',
            en: 'Give each item to a subagent that looks it up, changes it and replies to her',
          },
          correct: false,
          why: {
            es: 'Los tres harían sus cambios sin verse, y el choque llegaría en tres respuestas distintas. Pueden investigar en paralelo si uno solo decide y responde.',
            en: 'All three would make their changes without seeing each other, and the clash would arrive in three replies. They can investigate in parallel if one agent decides and answers.',
          },
        },
        {
          id: 'review-after',
          text: {
            es: 'Lanzar todo a la vez y revisar los tres resultados antes de responder',
            en: 'Launch everything at once, and review the three results before replying',
          },
          correct: false,
          why: {
            es: 'El certificado y la factura ya estarían hechos con los datos viejos cuando el agente notara el choque, y habría que rehacerlos. Comparar ayuda antes del primer cambio.',
            en: 'The certificate and the invoice would already be done with the old data when the agent noticed the clash, and they would have to be redone. Comparing helps before the first change.',
          },
        },
      ],
    },
    {
      id: 'quiz-scratched-floor',
      type: 'single',
      objective: 'split-requests',
      prompt: {
        es: 'Un cliente de una tienda de colchones pide una copia de la factura, otra fecha de entrega y que le paguen el piso que rayaron los repartidores. El agente puede resolver las dos primeras. Los daños los decide una persona, que tarda un día. ¿Qué debe hacer el agente?',
        en: 'A mattress shop customer asks for a copy of the invoice, another delivery date, and payment for the floor the delivery crew scratched. The agent can settle the first two. A person decides on damages, and that takes a day. What should the agent do?',
      },
      options: [
        {
          id: 'solve-and-hand-over',
          text: {
            es: 'Resolver dos, pasar los daños con un resumen y explicar todo en una respuesta',
            en: 'Settle two, hand over the damages with a summary, and explain it all in one reply',
          },
          correct: true,
          why: {
            es: 'La persona recibe lo que necesita su decisión, y el cliente no espera por lo demás. Con un solo mensaje sabe qué está listo y qué falta.',
            en: 'The person gets the part that needs their decision, and the customer doesn’t wait for the rest. One message says what is done and what is pending.',
          },
        },
        {
          id: 'hand-over-all',
          text: {
            es: 'Pasar los tres asuntos a la persona, para que el cliente trate con una sola',
            en: 'Hand all three items to the person, so the customer deals with only one party',
          },
          correct: false,
          why: {
            es: 'El cliente esperaría un día por una factura que el agente puede enviar ahora. La persona recibiría trabajo que no necesita su decisión.',
            en: 'The customer would wait a day for an invoice the agent can send now. The person would get work that doesn’t need their decision.',
          },
        },
        {
          id: 'write-elsewhere',
          text: {
            es: 'Resolver dos y pedirle al cliente que escriba a otro equipo sobre los daños',
            en: 'Settle two and ask the customer to write to another team about the damages',
          },
          correct: false,
          why: {
            es: 'El cliente tendría que contar de nuevo lo que ya escribió. El agente puede pasar el caso con la causa y el monto.',
            en: 'The customer would have to repeat what is already written. The agent can pass the case on with the cause and the amount.',
          },
        },
        {
          id: 'wait-for-decision',
          text: {
            es: 'Esperar la decisión sobre los daños y responder entonces por los tres asuntos',
            en: 'Wait for the decision on the damages, and then reply about all three items',
          },
          correct: false,
          why: {
            es: 'La factura y la fecha ya se pueden resolver. La respuesta única puede salir hoy y decir que los daños están en revisión.',
            en: 'The invoice and the date can be settled now. The single reply can go out today and say that the damages are under review.',
          },
        },
      ],
    },
    {
      id: 'quiz-ninety-messages',
      type: 'single',
      objective: 'write-handoff',
      prompt: {
        es: 'Cuando el asistente de una cooperativa de taxis pasa una queja a una persona, adjunta la conversación completa, de unos 90 mensajes. El equipo tarda quince minutos en entender qué pasó, y a veces decide sin haberlo entendido. ¿Qué cambio ayuda más?',
        en: 'When a taxi cooperative’s assistant hands a complaint to a person, it attaches the whole conversation, about 90 messages. The team takes fifteen minutes to work out what happened, and sometimes decides without having understood it. Which change helps most?',
      },
      options: [
        {
          id: 'summary-first',
          text: {
            es: 'Enviar un resumen con cliente, causa, monto y acción, y dejar el chat de respaldo',
            en: 'Send a summary with customer, cause, amount and action, and keep the chat as backup',
          },
          correct: true,
          why: {
            es: 'El agente ya investigó, y esos cuatro datos entregan su trabajo hecho.[^ccar-f-guide] Quien tenga una duda puede abrir la conversación.',
            en: 'The agent has already investigated, and those four things pass on its finished work.[^ccar-f-guide] Anyone with a doubt can open the conversation.',
          },
        },
        {
          id: 'highlight',
          text: {
            es: 'Pedir a Claude que marque en la conversación los mensajes que más importan en la queja',
            en: 'Ask Claude to mark the messages in the conversation that matter most to the complaint',
          },
          correct: false,
          why: {
            es: 'La persona seguiría armando la historia con fragmentos. La causa puede salir de varias consultas y no estar escrita en ningún mensaje.',
            en: 'The person would still be piecing the story together. The cause may come from several lookups and not be written in any one message.',
          },
        },
        {
          id: 'last-ten',
          text: {
            es: 'Enviar los últimos diez mensajes, que muestran cómo está el caso en ese momento',
            en: 'Send the last ten messages, which show how the case stands at that moment',
          },
          correct: false,
          why: {
            es: 'La causa pudo aparecer mucho antes del final. Cortar por cantidad no distingue lo que importa.',
            en: 'The cause may have come up long before the end. Cutting by number doesn’t tell what matters.',
          },
        },
        {
          id: 'hand-over-sooner',
          text: {
            es: 'Pasar las quejas antes, cuando la conversación todavía tiene pocos mensajes',
            en: 'Hand complaints over sooner, while the conversation still has only a few messages',
          },
          correct: false,
          why: {
            es: 'Habría menos que leer, y también menos investigado. La persona haría desde cero lo que el asistente puede adelantar.',
            en: 'There would be less to read, and less would have been investigated. The person would do from scratch what the assistant can do ahead of time.',
          },
        },
      ],
    },
    {
      id: 'quiz-refunded-twice',
      type: 'single',
      objective: 'write-handoff',
      prompt: {
        es: 'El asistente de un servicio de almuerzos reembolsa 35 dólares y pasa el caso a una persona, que debe decidir si regala un mes. El resumen dice: «Cliente 2208. Se dañó el horno y el pedido llegó frío. Reembolso: 35 dólares. Recomendación: regalar un mes». La persona, que no ve el chat, paga otra vez los 35 dólares. ¿Qué faltaba en el resumen?',
        en: 'A lunch service’s assistant refunds $35 and hands the case to a person, who has to decide whether to give a free month. The summary says: “Customer 2208. The oven broke and the order arrived cold. Refund: $35. Recommendation: give a free month.” The person, who can’t see the chat, pays the $35 again. What was missing from the summary?',
      },
      options: [
        {
          id: 'already-done',
          text: {
            es: 'Qué pasos ya hizo el asistente y cuáles quedan para la persona',
            en: 'Which steps the assistant has done and which are left for the person',
          },
          correct: true,
          why: {
            es: 'Nada indicaba que el reembolso ya se había pagado. Quien no ve la conversación puede tomar cada línea por algo pendiente.',
            en: 'Nothing showed that the refund had already been paid. Someone who can’t see the conversation may take each line as still to do.',
          },
        },
        {
          id: 'more-cause',
          text: {
            es: 'Qué falló exactamente en el horno y a cuántos pedidos afectó',
            en: 'What exactly failed in the oven and how many orders it affected',
          },
          correct: false,
          why: {
            es: 'La causa estaba clara y alcanzaba para decidir sobre el mes gratis. Con más detalle, la duda sobre los 35 dólares sería la misma.',
            en: 'The cause was clear and enough to decide on the free month. With more detail, the doubt about the $35 would be the same.',
          },
        },
        {
          id: 'refund-policy',
          text: {
            es: 'Qué dice la política de reembolsos sobre los pedidos fríos',
            en: 'What the refund policy says about orders that arrive cold',
          },
          correct: false,
          why: {
            es: 'La política confirmaría que el reembolso correspondía, y la persona lo pagaría con más razón.',
            en: 'The policy would confirm that the refund was due, which is one more reason to pay it.',
          },
        },
        {
          id: 'customer-words',
          text: {
            es: 'Qué escribió el cliente sobre el pedido, con sus propias palabras',
            en: 'What the customer wrote about the order, in their own words',
          },
          correct: false,
          why: {
            es: 'Las palabras del cliente cuentan el problema. El dato que faltaba está en lo que hizo el asistente.',
            en: 'The customer’s words describe the problem. The missing fact is in what the assistant did.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-firmer',
      front: {
        es: '¿Por qué una instrucción más firme no asegura una regla?',
        en: 'Why doesn’t a firmer instruction guarantee a rule?',
      },
      back: {
        es: 'Porque la decisión sigue siendo del modelo. Puede haber menos fallas, pero no hay garantía de cero.',
        en: 'Because the decision is still the model’s. There may be fewer failures, but nothing guarantees zero.',
      },
    },
    {
      id: 'card-when-code',
      front: {
        es: '¿Cuándo va una regla en el código?',
        en: 'When does a rule belong in code?',
      },
      back: {
        es: 'Cuando una sola falla cuesta caro (dinero, un dato privado, una multa) y el código puede comprobar la condición.',
        en: 'When a single failure is costly (money, private data, a fine) and code can check the condition.',
      },
    },
    {
      id: 'card-prerequisite',
      front: {
        es: '¿Qué es un requisito previo (prerequisite)?',
        en: 'What is a prerequisite (requisito previo)?',
      },
      back: {
        es: 'Un paso que tiene que dar el resultado esperado antes de que otra herramienta pueda ejecutarse.',
        en: 'A step that has to give the expected result before another tool can run.',
      },
    },
    {
      id: 'card-gate-checks',
      front: {
        es: '¿Qué compara un control previo (gate) bien hecho?',
        en: 'What does a well-built gate (control previo) compare?',
      },
      back: {
        es: 'Los datos de la llamada con el resultado que guardó el código, y comprueba que sean del mismo cliente o pedido.',
        en: 'The data in the call with the result that code saved, and it checks that both are for the same customer or order.',
      },
    },
    {
      id: 'card-blocked-message',
      front: {
        es: '¿Qué dice el mensaje de una llamada detenida?',
        en: 'What does the message for a blocked call say?',
      },
      back: {
        es: 'Qué paso falta y qué hacer después. Claude lo lee como resultado de su llamada.',
        en: 'Which step is missing and what to do next. Claude reads it as the result of its call.',
      },
    },
    {
      id: 'card-many-problems',
      front: {
        es: 'Un cliente trae tres problemas en un mensaje. ¿Qué hace el agente?',
        en: 'A customer brings three problems in one message. What does the agent do?',
      },
      back: {
        es: 'Los separa, los investiga en paralelo con los mismos datos y da una sola respuesta.',
        en: 'It splits them, looks into them in parallel with the same facts, and gives one answer.',
      },
    },
    {
      id: 'card-handoff',
      front: {
        es: '¿Qué cuatro datos lleva el resumen de un traspaso (handoff)?',
        en: 'Which four things go in a handoff (traspaso) summary?',
      },
      back: {
        es: 'ID del cliente, causa raíz, monto del reembolso y acción recomendada.',
        en: 'Customer ID, root cause, refund amount and recommended action.',
      },
    },
  ],
}
