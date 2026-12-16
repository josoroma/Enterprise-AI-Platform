import type { Lesson } from '@/lib/content/schema'

export const AGENTIC_LOOP: Lesson = {
  id: 'agentic-loop',
  title: {
    es: 'Un agente sigue mientras pida herramientas',
    en: 'An agent keeps going while it asks for tools',
  },
  summary: {
    es: 'Haga el trabajo del programa que está detrás de un asistente. Al terminar sabrá cuándo ejecutar una herramienta, cuándo parar y por qué tres formas comunes de parar dejan a un cliente sin lo que pidió.',
    en: 'Do the job of the program behind an assistant. By the end you’ll know when to run a tool, when to stop, and why three common ways of stopping leave a customer without what they asked for.',
  },
  minutes: 30,
  reviewed: '2026-12-16',
  objectives: [
    {
      id: 'run-the-loop',
      text: {
        es: 'Decir qué hace el programa en cada vuelta del bucle del agente según el `stop_reason` que recibe.',
        en: 'Say what the program does in each round of the agentic loop, based on the `stop_reason` it gets.',
      },
      tasks: ['1.1'],
      sections: ['nobody-held-the-pads', 'around-until-claude-ends'],
    },
    {
      id: 'return-results',
      text: {
        es: 'Armar la lista de mensajes que lee Claude en la vuelta siguiente, también cuando pidió varias herramientas a la vez.',
        en: 'Build the messages list Claude reads in the next round, including when it asked for several tools at once.',
      },
      tasks: ['1.1'],
      sections: ['every-call-gets-its-result'],
    },
    {
      id: 'stop-for-the-right-reason',
      text: {
        es: 'Reconocer por qué un agente para antes de tiempo o no para, y elegir el cambio que corrige la causa.',
        en: 'Recognize why an agent stops too early or doesn’t stop, and choose the change that fixes the cause.',
      },
      tasks: ['1.1'],
      sections: ['three-false-endings'],
    },
    {
      id: 'choose-who-decides',
      text: {
        es: 'Elegir entre dejar que Claude decida el paso siguiente y escribir una secuencia fija en el código.',
        en: 'Choose between letting Claude decide the next step and writing a fixed sequence in code.',
      },
      tasks: ['1.1'],
      sections: ['who-picks-the-next-step'],
    },
  ],
  sections: [
    {
      id: 'nobody-held-the-pads',
      title: {
        es: 'El asistente dijo «listo» y nadie apartó nada',
        en: 'The assistant said “all set” and nobody held anything',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Marcela programó el asistente de una cadena de tiendas que reparan bicicletas. Un cliente le pidió al asistente unas pastillas de freno y leyó: «Listo: hay 4 juegos en la tienda Norte y le aparto uno». Cruzó la ciudad para recogerlas. En la tienda quedaban cuatro juegos y ninguno tenía su nombre.',
            en: 'Marcela built the assistant for a chain of bicycle repair shops. A customer asked it for brake pads and read: “All set: the Norte shop has 4 sets and I’m holding one for you.” He crossed the city to pick them up. The shop had four sets, and none of them had his name on it.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Claude no puede apartar nada por su cuenta. El programa de Marcela le ofrece [[tool|herramientas]] (tools): operaciones con un nombre, una descripción y los datos que necesitan. Claude elige una y escribe la llamada (tool call). El programa la ejecuta y le devuelve el resultado.[^api-how-tool-use-works]',
            en: 'Claude can’t put anything on hold by itself. Marcela’s program offers it [[tool|tools]] (herramientas): operations with a name, a description and the data they need. Claude picks one and writes the tool call (llamada). The program runs it and hands back the result.[^api-how-tool-use-works]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Esto fue lo primero que Claude respondió ese día. Debajo del texto hay una llamada a `find_part`. Arriba está el [[stop-reason|motivo de parada]] (`stop_reason`), que dice por qué Claude dejó de escribir.[^api-stop-reasons] Aquí es `tool_use`: espera el resultado de una herramienta. Cuando termine, será `end_turn`.',
            en: 'This is the first thing Claude answered that day. Under the text there is a call to `find_part`. Above it is the [[stop-reason|stop reason]] (motivo de parada), `stop_reason`, which says why Claude stopped writing.[^api-stop-reasons] Here it is `tool_use`: Claude is waiting for the result of a tool. When it is done, it will be `end_turn`.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'La primera respuesta de Claude, sin los campos que no usamos aquí',
            en: 'Claude’s first response, without the fields we don’t use here',
          },
          code: {
            es: `{
  "role": "assistant",
  "stop_reason": "tool_use",
  "content": [
    {
      "type": "text",
      "text": "Primero busco qué pastillas usa ese modelo."
    },
    {
      "type": "tool_use",
      "id": "toolu_01",
      "name": "find_part",
      "input": { "bike": "Trocha 29" }
    }
  ]
}`,
            en: `{
  "role": "assistant",
  "stop_reason": "tool_use",
  "content": [
    {
      "type": "text",
      "text": "First I’ll look up which pads that model takes."
    },
    {
      "type": "tool_use",
      "id": "toolu_01",
      "name": "find_part",
      "input": { "bike": "Trocha 29" }
    }
  ]
}`,
          },
          highlight: [3, 10, 12],
        },
        {
          kind: 'text',
          body: {
            es: 'En el laboratorio, usted es el programa y atiende a ese mismo cliente. Lea cada respuesta de Claude, mire su `stop_reason` y elija qué hacer. La conversación se guarda en una lista de mensajes: fíjese en los que se suman en cada vuelta. Intente también terminar en la tercera respuesta y vea qué le pasa al cliente.',
            en: 'In the lab, you are the program, and you are serving that same customer. Read each of Claude’s responses, look at its `stop_reason` and choose what to do. The conversation is kept in a list of messages: watch the ones that join it in each round. Try ending at the third response too, and see what happens to the customer.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'message-loop',
            question: {
              es: '¿Qué tienda tiene pastillas de freno para mi Trocha 29? Apárteme un juego.',
              en: 'Which shop has brake pads for my Trocha 29? Please hold a set for me.',
            },
            responses: [
              {
                text: {
                  es: 'Primero busco qué pastillas usa ese modelo.',
                  en: 'First I’ll look up which pads that model takes.',
                },
                calls: [
                  {
                    tool: 'find_part',
                    input: '{"bike": "Trocha 29"}',
                    result: { es: 'Pastillas B12', en: 'B12 pads' },
                  },
                ],
                slip: 'continue',
                early: {
                  es: 'El cliente recibe un aviso y ninguna tienda, porque nadie buscó la pieza.',
                  en: 'The customer gets a notice and no shop, because nobody looked up the part.',
                },
              },
              {
                text: {
                  es: 'Son las B12. Reviso si hay en las dos tiendas.',
                  en: 'They’re the B12. I’ll check both shops for them.',
                },
                calls: [
                  {
                    tool: 'check_stock',
                    input: '{"part": "B12", "shop": "Centro"}',
                    result: { es: '0 juegos', en: '0 sets' },
                  },
                  {
                    tool: 'check_stock',
                    input: '{"part": "B12", "shop": "Norte"}',
                    result: { es: '4 juegos', en: '4 sets' },
                  },
                ],
                slip: 'partial',
                early: {
                  es: 'El cliente sabe qué pastillas necesita, pero no en qué tienda las hay.',
                  en: 'The customer knows which pads to buy, but not which shop has them.',
                },
              },
              {
                text: {
                  es: 'Listo: hay 4 juegos en la tienda Norte y le aparto uno.',
                  en: 'All set: the Norte shop has 4 sets and I’m holding one for you.',
                },
                calls: [
                  {
                    tool: 'hold_part',
                    input: '{"part": "B12", "shop": "Norte"}',
                    result: {
                      es: 'Apartado hasta las 6',
                      en: 'Held until 6 p.m.',
                    },
                  },
                ],
                slip: 'cap',
                early: {
                  es: 'El cliente va a la tienda Norte confiado en que tiene un juego apartado, y allí nadie apartó nada.',
                  en: 'The customer goes to the Norte shop sure that a set is on hold, and nobody there has held anything.',
                },
              },
              {
                text: {
                  es: 'Le apartamos un juego de B12 en la tienda Norte. Recójalo hoy antes de las 6.',
                  en: 'We’re holding a set of B12 pads at the Norte shop. Pick it up today before 6.',
                },
                calls: [],
                slip: 'continue',
              },
            ],
            finding: {
              es: 'Las cuatro respuestas traían texto, y la tercera ya sonaba a final. Su programa siguió mientras stop_reason fue tool_use y terminó cuando fue end_turn.',
              en: 'All four responses had text, and the third one already sounded final. Your program went on while stop_reason was tool_use and finished when it was end_turn.',
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La tercera respuesta empezaba con «Listo» y traía debajo una llamada a `hold_part`. El programa de Marcela terminaba al leer esa palabra. Le mostró el texto al cliente, descartó la llamada y las pastillas se quedaron en el estante.',
            en: 'The third response began with “All set” and had a call to `hold_part` underneath. Marcela’s program ended when it read those words. It showed the customer the text, threw the call away, and the pads stayed on the shelf.',
          },
        },
      ],
    },
    {
      id: 'around-until-claude-ends',
      title: {
        es: 'El programa da vueltas hasta que Claude termina',
        en: 'The program goes around until Claude is done',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Lo que hizo en el laboratorio es el [[agentic-loop|bucle del agente]] (agentic loop). Cada vuelta (iteration) tiene los mismos pasos:[^api-handle-tool-calls]',
            en: 'What you did in the lab is the [[agentic-loop|agentic loop]] (bucle del agente). Each round, or iteration (vuelta), has the same steps:[^api-handle-tool-calls]',
          },
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              es: 'El programa le envía a Claude una solicitud con la lista de mensajes y las herramientas que puede usar.',
              en: 'The program sends Claude a request with the messages list and the tools it can use.',
            },
            {
              es: 'Claude responde y el programa lee `stop_reason`.',
              en: 'Claude responds and the program reads `stop_reason`.',
            },
            {
              es: 'Si el valor es `tool_use`, el programa ejecuta cada herramienta que Claude pidió, con los datos que Claude escribió.',
              en: 'If the value is `tool_use`, the program runs each tool Claude asked for, with the data Claude wrote.',
            },
            {
              es: 'El programa agrega a la lista la respuesta de Claude y los resultados, y vuelve al primer paso.',
              en: 'The program adds Claude’s response and the results to the list, and goes back to the first step.',
            },
            {
              es: 'Si el valor es `end_turn`, Claude terminó. El programa muestra la respuesta y sale del bucle.',
              en: 'If the value is `end_turn`, Claude has finished. The program shows the answer and leaves the loop.',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Así queda en Python con la Messages API, la interfaz por la que un programa le envía solicitudes a Claude. La primera línea marcada decide si el bucle sigue o termina. Las dos del final agregan a la lista lo que Claude leerá en la vuelta siguiente.',
            en: 'This is how it looks in Python with the Messages API, the interface a program uses to send Claude requests. The first marked line decides whether the loop goes on or ends. The two at the end add to the list what Claude will read in the next round.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'El bucle completo en Python',
            en: 'The whole loop in Python',
          },
          code: {
            es: `messages = [{"role": "user", "content": question}]

while True:
    response = client.messages.create(
        model=MODEL, max_tokens=1024, tools=tools, messages=messages
    )
    if response.stop_reason != "tool_use":
        break  # lo normal aquí es end_turn

    results = []
    for block in response.content:
        if block.type == "tool_use":
            output = run_tool(block.name, block.input)
            results.append({
                "type": "tool_result",
                "tool_use_id": block.id,
                "content": output,
            })

    messages.append({"role": "assistant", "content": response.content})
    messages.append({"role": "user", "content": results})`,
            en: `messages = [{"role": "user", "content": question}]

while True:
    response = client.messages.create(
        model=MODEL, max_tokens=1024, tools=tools, messages=messages
    )
    if response.stop_reason != "tool_use":
        break  # normally this is end_turn

    results = []
    for block in response.content:
        if block.type == "tool_use":
            output = run_tool(block.name, block.input)
            results.append({
                "type": "tool_result",
                "tool_use_id": block.id,
                "content": output,
            })

    messages.append({"role": "assistant", "content": response.content})
    messages.append({"role": "user", "content": results})`,
          },
          highlight: [7, 20, 21],
        },
        {
          kind: 'text',
          body: {
            es: 'Esa lista es el [[conversation-history|historial de la conversación]] (conversation history). La API no recuerda las solicitudes anteriores, así que el programa envía la lista entera cada vez.[^api-working-with-messages] Cuando Claude lee en ella «Pastillas B12», puede decidir el paso siguiente: buscarlas en las tiendas.',
            en: 'That list is the [[conversation-history|conversation history]] (historial de la conversación). The API doesn’t remember earlier requests, so the program sends the whole list every time.[^api-working-with-messages] Once Claude reads “B12 pads” in it, it can decide the next step: look for them in the shops.',
          },
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'El bucle de la guía usa dos motivos de parada',
            en: 'The guide’s loop uses two stop reasons',
          },
          body: {
            es: 'Con `tool_use` el bucle continúa y con `end_turn` termina.[^ccar-f-guide] La documentación enumera hoy siete, y un programa real atiende también los demás.[^api-stop-reasons] Con `max_tokens`, por ejemplo, la respuesta llegó al largo máximo que fijó la solicitud y quedó cortada. El programa sale del bucle con el trabajo a medias.',
            en: 'The loop continues on `tool_use` and ends on `end_turn`.[^ccar-f-guide] The documentation now lists seven, and a real program handles the others too.[^api-stop-reasons] With `max_tokens`, for example, the response reached the maximum length set in the request and was cut off. The program leaves the loop with the work half done.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Con el Claude Agent SDK, la biblioteca de Anthropic para crear agentes, usted no escribe este bucle. El SDK ejecuta las herramientas y repite hasta que Claude responde sin pedir ninguna. Después entrega un mensaje que dice cómo terminó el trabajo y, si terminó bien, trae la respuesta.[^sdk-agent-loop]',
            en: 'With the Claude Agent SDK, Anthropic’s library for building agents, you don’t write this loop. The SDK runs the tools and repeats until Claude responds without asking for any. Then it delivers a message that says how the work ended and, if it ended well, gives the answer.[^sdk-agent-loop]',
          },
        },
      ],
    },
    {
      id: 'every-call-gets-its-result',
      title: {
        es: 'Cada llamada recibe su resultado',
        en: 'Every call gets its result',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Una respuesta puede traer varias llamadas.[^api-parallel-tool-use] En la segunda del laboratorio, Claude pidió revisar las dos tiendas a la vez, porque ninguna consulta depende de la otra. Así quedaron en la lista esa respuesta y el mensaje siguiente. Compare cada `id` con el `tool_use_id` que lo repite más abajo.',
            en: 'One response can hold several calls.[^api-parallel-tool-use] In the second one in the lab, Claude asked to check both shops at once, since neither check depends on the other. This is how that response and the message after it look in the list. Compare each `id` with the `tool_use_id` that repeats it further down.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'Dos llamadas en una respuesta y sus dos resultados juntos',
            en: 'Two calls in one response and their two results together',
          },
          code: {
            es: `{ "role": "assistant", "content": [
  { "type": "text",
    "text": "Son las B12. Reviso si hay en las dos tiendas." },
  { "type": "tool_use",
    "id": "toolu_02",
    "name": "check_stock",
    "input": { "part": "B12",
               "shop": "Centro" } },
  { "type": "tool_use",
    "id": "toolu_03",
    "name": "check_stock",
    "input": { "part": "B12",
               "shop": "Norte" } }
] },
{ "role": "user", "content": [
  { "type": "tool_result",
    "tool_use_id": "toolu_02",
    "content": "0 juegos" },
  { "type": "tool_result",
    "tool_use_id": "toolu_03",
    "content": "4 juegos" }
] }`,
            en: `{ "role": "assistant", "content": [
  { "type": "text",
    "text": "They’re the B12. I’ll check both shops for them." },
  { "type": "tool_use",
    "id": "toolu_02",
    "name": "check_stock",
    "input": { "part": "B12",
               "shop": "Centro" } },
  { "type": "tool_use",
    "id": "toolu_03",
    "name": "check_stock",
    "input": { "part": "B12",
               "shop": "Norte" } }
] },
{ "role": "user", "content": [
  { "type": "tool_result",
    "tool_use_id": "toolu_02",
    "content": "0 sets" },
  { "type": "tool_result",
    "tool_use_id": "toolu_03",
    "content": "4 sets" }
] }`,
          },
          highlight: [5, 10, 17, 20],
        },
        {
          kind: 'text',
          body: {
            es: 'Cuatro reglas mantienen esa lista en orden:',
            en: 'Four rules keep that list in order:',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: 'La respuesta de Claude entra en la lista completa y sin cambios, con su texto y sus llamadas.[^api-handle-tool-calls]',
              en: 'Claude’s response goes into the list whole and unchanged, with its text and its calls.[^api-handle-tool-calls]',
            },
            {
              es: 'Cada [[tool-use-block|bloque tool_use]] recibe un [[tool-result|bloque tool_result]], también si la herramienta falló. En ese caso lleva `is_error: true` y la causa.[^api-handle-tool-calls]',
              en: 'Each [[tool-use-block|tool_use block]] gets a [[tool-result|tool_result block]], even if the tool failed. In that case it carries `is_error: true` and the cause.[^api-handle-tool-calls]',
            },
            {
              es: 'Los resultados van en el mensaje siguiente, con el rol `user` y antes de cualquier texto. Si falta uno, la API rechaza la solicitud.[^api-troubleshooting-tool-use]',
              en: 'The results go in the next message, with the role `user` and before any text. If one is missing, the API rejects the request.[^api-troubleshooting-tool-use]',
            },
            {
              es: 'Todos los resultados de una respuesta van juntos en ese mensaje. Repartidos en varios, le enseñan a Claude a no pedir varias herramientas a la vez.[^api-parallel-tool-use]',
              en: 'All the results of one response go together in that message. Spread over several, they teach Claude not to ask for several tools at once.[^api-parallel-tool-use]',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'No agregue «continúe» después de los resultados',
            en: 'Don’t add “go on” after the results',
          },
          body: {
            es: 'Con los resultados basta para que Claude siga. Si cada vez va un texto detrás, el historial muestra a una persona que habla después de cada herramienta. Claude puede seguir ese patrón, dejarle el turno y devolver una respuesta vacía con `end_turn`.[^api-stop-reasons]',
            en: 'The results are enough for Claude to go on. If a text follows them every time, the history shows a person speaking after each tool. Claude can follow that pattern, hand over the turn and return an empty response with `end_turn`.[^api-stop-reasons]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-same-call-again',
            type: 'single',
            objective: 'return-results',
            prompt: {
              es: 'Una paciente le pregunta al asistente en línea de una clínica dental si hay cita el jueves. El registro muestra ocho vueltas iguales: Claude llama a `find_free_slots` con la fecha correcta, la herramienta responde bien, el programa guarda el resultado en su base de datos y envía otra solicitud. Claude repite la llamada. ¿Cuál es la causa más probable?',
              en: 'A patient asks a dental clinic’s online assistant whether there is an opening on Thursday. The log shows eight identical rounds: Claude calls `find_free_slots` with the right date, the tool answers correctly, the program saves the result in its database and sends another request. Claude repeats the call. What is the most likely cause?',
            },
            options: [
              {
                id: 'result-not-in-list',
                text: {
                  es: 'El resultado no está en la lista de mensajes que lee Claude.',
                  en: 'The result isn’t in the messages list that Claude reads.',
                },
                correct: true,
                why: {
                  es: 'Claude conoce lo que viaja en la solicitud, y la base de datos del programa no viaja en ella. Falta agregar a la lista la respuesta de Claude y su `tool_result`.',
                  en: 'Claude knows what travels in the request, and the program’s database doesn’t travel in it. The program still has to add Claude’s response and its `tool_result` to the list.',
                },
              },
              {
                id: 'vague-description',
                text: {
                  es: 'La descripción de la herramienta es confusa, y Claude duda de cuál usar.',
                  en: 'The tool’s description is confusing, and Claude isn’t sure which one to use.',
                },
                correct: false,
                why: {
                  es: 'Claude eligió la herramienta adecuada y le dio la fecha correcta desde la primera vuelta. Con una descripción confusa, lo normal sería ver otra herramienta o datos equivocados.',
                  en: 'Claude chose the right tool and gave it the right date from the first round. With a confusing description, you would expect to see a different tool or the wrong data.',
                },
              },
              {
                id: 'missing-cap',
                text: {
                  es: 'El programa no tiene un límite de vueltas que detenga a Claude a tiempo.',
                  en: 'The program has no iteration cap to stop Claude in time.',
                },
                correct: false,
                why: {
                  es: 'Un límite cortaría la repetición y dejaría a la paciente sin respuesta. La causa seguiría igual, porque a Claude le falta ver el resultado.',
                  en: 'A cap would cut the repetition short and leave the patient without an answer. The cause would still be there, because Claude hasn’t seen the result.',
                },
              },
              {
                id: 'short-output',
                text: {
                  es: 'El valor de `max_tokens` es bajo, y la respuesta final no cabe.',
                  en: 'The value of `max_tokens` is low, and the final answer doesn’t fit.',
                },
                correct: false,
                why: {
                  es: 'Una respuesta sin espacio llega cortada y con `max_tokens` como motivo. Aquí cada respuesta llega completa y trae una llamada bien hecha.',
                  en: 'A response that runs out of room arrives cut off, with `max_tokens` as its reason. Here each response arrives whole and holds a well-formed call.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'three-false-endings',
      title: {
        es: 'Tres señales que parecen el final y no lo son',
        en: 'Three signs that look like the end and aren’t',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'La regla de la palabra «listo» era el segundo intento de Marcela. En el primero, el programa terminaba con cualquier texto, y los clientes leían «Primero busco qué pastillas usa ese modelo» y nada más. Claude suele comentar lo que va a hacer antes de llamar a una herramienta.[^api-define-tools]',
            en: 'The rule about the words “all set” was Marcela’s second try. In the first one, the program ended on any text, and customers read “First I’ll look up which pads that model takes” and nothing else. Claude often comments on what it is about to do before it calls a tool.[^api-define-tools]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Después de lo que pasó en la tienda Norte, Marcela quitó esa regla e hizo que el programa terminara en la tercera vuelta. Las preguntas cortas salieron bien. Las que necesitaban una cuarta se quedaron sin respuesta.',
            en: 'After what happened at the Norte shop, Marcela took that rule out and made the program end in the third round. Short questions went well. The ones that needed a fourth round got no answer.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Lo que se ve con cada regla y por qué falla',
            en: 'What you see with each rule and why it fails',
          },
          columns: [
            { es: 'El programa termina si…', en: 'The program ends if…' },
            { es: 'Lo que se ve', en: 'What you see' },
            { es: 'Por qué falla', en: 'Why it fails' },
          ],
          rows: [
            [
              {
                es: 'La respuesta trae texto',
                en: 'The response has text',
              },
              {
                es: 'La conversación acaba en una promesa',
                en: 'The conversation ends in a promise',
              },
              {
                es: 'Una misma respuesta puede traer texto y una llamada.',
                en: 'One response can hold both text and a call.',
              },
            ],
            [
              {
                es: 'El texto dice «listo» o algo parecido',
                en: 'The text says “all set” or something like it',
              },
              {
                es: 'Unas veces corta a la mitad y otras no para',
                en: 'Sometimes it cuts off halfway, sometimes it doesn’t stop',
              },
              {
                es: 'Claude lo dice de muchas formas, y la frase puede hablar de un solo paso.',
                en: 'Claude says it in many ways, and the phrase may be about a single step.',
              },
            ],
            [
              {
                es: 'Llegó a un número fijo de vueltas',
                en: 'It reached a fixed number of rounds',
              },
              {
                es: 'Los casos cortos salen bien y los largos quedan a medias',
                en: 'Short cases go well and long ones are left half done',
              },
              {
                es: 'El número se fijó antes de saber cuánto trabajo pide cada caso.',
                en: 'The number was set before anyone knew how much work each case needs.',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'El remedio es el mismo para las tres: seguir mientras `stop_reason` sea `tool_use` y terminar con `end_turn`. El texto es para el cliente, y el programa se guía por el campo.',
            en: 'The remedy is the same for all three: go on while `stop_reason` is `tool_use` and end on `end_turn`. The text is for the customer, and the program goes by the field.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El [[iteration-cap|límite de vueltas]] (iteration cap) sirve para otra cosa. Si una herramienta devuelve datos confusos, Claude puede seguir buscando sin avanzar, y cada vuelta cuesta dinero. Por eso muchos agentes tienen un máximo de vueltas.[^eng-building-agents] Póngalo muy por encima de lo que pide un caso normal. Si un agente lo alcanza, lo más probable es que algo haya fallado. En el Agent SDK se llama `max_turns`. Al alcanzarlo, el trabajo acaba con `error_max_turns` y sin respuesta final.[^sdk-agent-loop]',
            en: 'The [[iteration-cap|iteration cap]] (límite de vueltas) is for something else. If a tool returns confusing data, Claude can keep searching without getting anywhere, and every round costs money. That is why many agents have a maximum number of rounds.[^eng-building-agents] Set it well above what a normal case needs. If an agent reaches it, something has most likely gone wrong. In the Agent SDK it is called `max_turns`. A run that reaches it ends with `error_max_turns` and no final answer.[^sdk-agent-loop]',
          },
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'Mire qué papel tiene el límite en cada opción',
            en: 'Look at the job the cap has in each option',
          },
          body: {
            es: 'La guía pide evitar las tres reglas de la tabla, que llama antipatrones (anti-patterns). Las nombra así, en el mismo orden: «assistant text content», «natural language signals» y «arbitrary iteration caps». El límite de vueltas es un antipatrón cuando es la forma principal de parar.[^ccar-f-guide] Una opción que termina «a las diez vueltas» cae en él. Una que sigue `stop_reason` y agrega un límite como protección es un buen diseño.',
            en: 'The guide says to avoid the three rules in the table, which it calls anti-patterns (antipatrones). It names them this way, in the same order: “assistant text content”, “natural language signals” and “arbitrary iteration caps”. The iteration cap is an anti-pattern when it is the primary way of stopping.[^ccar-f-guide] An option that ends “after ten iterations” falls into it. One that follows `stop_reason` and adds a cap as a safety net is a good design.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-cut-at-eight',
            type: 'single',
            objective: 'stop-for-the-right-reason',
            prompt: {
              es: 'Una empresa que mantiene ascensores usa un agente que revisa el historial de un edificio y escribe un informe. Los edificios con dos ascensores salen completos. De los que tienen doce no llega ningún informe, y su registro acaba siempre en la respuesta número ocho, con `stop_reason: "tool_use"`. ¿Qué conviene cambiar?',
              en: 'A company that maintains elevators uses an agent that goes through a building’s history and writes a report. Buildings with two elevators come out complete. No report arrives for those with twelve, and their log ends every time at response number eight, with `stop_reason: "tool_use"`. What should the company change?',
            },
            options: [
              {
                id: 'stop-rule',
                text: {
                  es: 'La regla de parada: seguir mientras haya `tool_use`, con un límite alto como protección.',
                  en: 'The stopping rule: go on while there is `tool_use`, with a high cap as a safety net.',
                },
                correct: true,
                why: {
                  es: 'Claude todavía pedía herramientas cuando el programa cortó en la octava respuesta. Los pasos que hacen falta dependen del edificio, y `stop_reason` dice en cada vuelta si queda trabajo.',
                  en: 'Claude was still asking for tools when the program cut it off at the eighth response. The steps needed depend on the building, and `stop_reason` says in each round whether work is left.',
                },
              },
              {
                id: 'ask-for-eight',
                text: {
                  es: 'El prompt: pedirle a Claude que acabe el informe en ocho vueltas o menos.',
                  en: 'The prompt: ask Claude to finish the report in eight rounds or fewer.',
                },
                correct: false,
                why: {
                  es: 'Doce ascensores pueden necesitar más de ocho vueltas. Claude tendría que saltarse consultas para cumplir, y el informe llegaría con huecos.',
                  en: 'Twelve elevators may need more than eight rounds. Claude would have to skip checks to comply, and the report would arrive with gaps.',
                },
              },
              {
                id: 'more-output',
                text: {
                  es: 'El valor de `max_tokens`: subirlo para que quepa un informe de doce ascensores.',
                  en: 'The value of `max_tokens`: raise it so that a report on twelve elevators fits.',
                },
                correct: false,
                why: {
                  es: 'Si el texto se hubiera quedado sin espacio, `stop_reason` sería `max_tokens`. Aquí es `tool_use`: Claude pidió un dato más y nadie se lo dio.',
                  en: 'If the text had run out of room, `stop_reason` would be `max_tokens`. Here it is `tool_use`: Claude asked for one more piece of data and nobody gave it.',
                },
              },
              {
                id: 'bigger-window',
                text: {
                  es: 'El modelo: usar uno que lea más texto a la vez, para que quepan doce historiales.',
                  en: 'The model: use one that reads more text at once, so that twelve histories fit.',
                },
                correct: false,
                why: {
                  es: 'Si los historiales no cupieran, se vería otro motivo de parada o un error. Que el corte llegue siempre en la octava respuesta apunta a un contador del programa.',
                  en: 'If the histories didn’t fit, you would see another stop reason or an error. A cut that comes at the eighth response every time points to a counter in the program.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'who-picks-the-next-step',
      title: {
        es: 'Claude elige el paso siguiente, o lo elige usted',
        en: 'Claude picks the next step, or you do',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'En el laboratorio, Claude averiguó qué pastillas eran, miró en las dos tiendas y apartó el juego en Norte porque en Centro no quedaba ninguno. Nadie escribió ese camino en el programa. Con otra pregunta, por ejemplo cuánto tarda el cambio de pastillas, Claude puede elegir otras herramientas.',
            en: 'In the lab, Claude found out which pads they were, looked in both shops and held the set at Norte because Centro had none left. Nobody wrote that path in the program. With another question, such as how long it takes to change the pads, Claude can choose other tools.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La guía llama a esto decisiones del modelo (model-driven decision-making). La alternativa es una [[fixed-sequence|secuencia fija]] de herramientas (tool sequence) o un árbol de decisiones (decision tree), donde el código ya dice qué herramienta sigue en cada caso.[^ccar-f-guide] Cada diseño sirve para un tipo de trabajo.',
            en: 'The guide calls this model-driven decision-making (decisiones del modelo). The alternative is a [[fixed-sequence|fixed sequence]] of tools (secuencia fija) or a decision tree (árbol de decisiones), where the code already says which tool comes next in each case.[^ccar-f-guide] Each design suits one kind of work.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Cuándo conviene cada diseño',
            en: 'When each design fits',
          },
          columns: [
            { es: 'Pregunta', en: 'Question' },
            { es: 'Elige Claude', en: 'Claude chooses' },
            { es: 'Elige el código', en: 'The code chooses' },
          ],
          rows: [
            [
              { es: '¿Cuándo conviene?', en: 'When does it fit?' },
              {
                es: 'No se puede prever cuántos pasos hacen falta ni cuáles.[^eng-building-agents]',
                en: 'You can’t predict how many steps it takes, or which ones.[^eng-building-agents]',
              },
              {
                es: 'Los pasos se conocen y son los mismos cada vez.[^eng-building-agents]',
                en: 'The steps are known and are the same each time.[^eng-building-agents]',
              },
            ],
            [
              { es: '¿Qué desventaja tiene?', en: 'What is the drawback?' },
              {
                es: 'Cuesta más, y un error puede arrastrarse a las vueltas siguientes.[^eng-building-agents]',
                en: 'It costs more, and a mistake can carry over into later rounds.[^eng-building-agents]',
              },
              {
                es: 'Un caso que nadie previó se queda sin camino.',
                en: 'A case nobody foresaw has no path to follow.',
              },
            ],
            [
              { es: 'En las tiendas', en: 'In the shops' },
              {
                es: 'Contestar lo que pregunta cada cliente.',
                en: 'Answering whatever each customer asks.',
              },
              {
                es: 'Sumar cada lunes las reparaciones de la semana y enviar el informe.',
                en: 'Adding up the week’s repairs every Monday and sending the report.',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Un agente puede tener además un paso obligatorio, como comprobar quién es el cliente antes de devolverle dinero. Ese paso se asegura con código, y lo explica la lección «Una regla que no puede fallar va en el código».',
            en: 'An agent can also have one mandatory step, such as checking who the customer is before giving money back. You enforce that step in code, and the lesson “A rule that can’t fail belongs in code” explains how.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Marcela cambió una línea de su programa, la que decidía cuándo parar, y agregó un límite de 25 vueltas que le avisa si alguna conversación lo alcanza. El siguiente cliente que pidió unas B12 las encontró en la tienda Norte, en una bolsa con su nombre.',
            en: 'Marcela changed one line of her program, the one that decided when to stop, and added a cap of 25 rounds that alerts her if a conversation reaches it. The next customer who asked for B12 pads found them at the Norte shop, in a bag with her name on it.',
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'Claude pide y el programa ejecuta. Una herramienta que usted define no corre hasta que el programa atiende el bloque `tool_use`.',
      en: 'Claude asks and the program runs. A tool you define doesn’t run until the program handles the `tool_use` block.',
    },
    {
      es: 'El bucle sigue mientras `stop_reason` es `tool_use` y termina con `end_turn`.',
      en: 'The loop goes on while `stop_reason` is `tool_use` and ends on `end_turn`.',
    },
    {
      es: 'Después de ejecutar las herramientas, el programa agrega dos mensajes a la lista: la respuesta completa de Claude y los resultados.',
      en: 'After running the tools, the program adds two messages to the list: Claude’s whole response and the results.',
    },
    {
      es: 'Cada llamada recibe un resultado con su `tool_use_id`, y todos los de una respuesta vuelven juntos en un mensaje.',
      en: 'Each call gets a result with its `tool_use_id`, and all the results of one response go back together in one message.',
    },
    {
      es: 'Un texto, una frase de cierre o un número de vueltas no dicen si Claude terminó. El límite de vueltas es una protección.',
      en: 'A text, a closing phrase or a number of rounds doesn’t tell you whether Claude is done. The iteration cap is a safety net.',
    },
    {
      es: 'Si los pasos se conocen y no cambian, escríbalos en código. Si dependen de lo que se va encontrando, deje que Claude elija.',
      en: 'If the steps are known and don’t change, write them in code. If they depend on what turns up along the way, let Claude choose.',
    },
  ],
  terms: [
    {
      id: 'agentic-loop',
      term: { es: 'bucle del agente', en: 'agentic loop' },
      definition: {
        es: 'Repetición en la que un programa envía una solicitud a Claude, ejecuta las herramientas que pide y le devuelve los resultados, hasta que Claude termina.',
        en: 'The cycle in which a program sends Claude a request, runs the tools it asks for and returns the results, until Claude is done.',
      },
    },
    {
      id: 'tool',
      term: { es: 'herramienta', en: 'tool' },
      definition: {
        es: 'Operación que un programa le ofrece a Claude, con un nombre, una descripción y los datos que necesita. Buscar una pieza en el inventario es un ejemplo.',
        en: 'An operation a program offers Claude, with a name, a description and the data it needs. Looking up a part in stock is one example.',
      },
    },
    {
      id: 'stop-reason',
      term: { es: 'motivo de parada', en: 'stop reason' },
      definition: {
        es: 'Campo de cada respuesta, llamado stop_reason, que dice por qué Claude dejó de escribir. Con tool_use espera un resultado y con end_turn terminó.',
        en: 'A field in every response, called stop_reason, that says why Claude stopped writing. With tool_use it is waiting for a result, and with end_turn it has finished.',
      },
    },
    {
      id: 'conversation-history',
      term: {
        es: 'historial de la conversación',
        en: 'conversation history',
      },
      definition: {
        es: 'La lista de mensajes que el programa envía en cada solicitud: la pregunta, las respuestas de Claude y los resultados de las herramientas.',
        en: 'The list of messages the program sends with every request: the question, Claude’s responses and the tool results.',
      },
    },
    {
      id: 'tool-use-block',
      term: { es: 'bloque tool_use', en: 'tool_use block' },
      definition: {
        es: 'Parte de una respuesta de Claude que pide una herramienta. Trae el nombre, los datos y un id propio.',
        en: 'The part of a response in which Claude asks for a tool. It has the name, the data and an id of its own.',
      },
    },
    {
      id: 'tool-result',
      term: { es: 'bloque tool_result', en: 'tool_result block' },
      definition: {
        es: 'Lo que el programa devuelve por cada llamada. Su tool_use_id repite el id de la llamada que contesta.',
        en: 'What the program returns for each call. Its tool_use_id repeats the id of the call it answers.',
      },
    },
    {
      id: 'iteration-cap',
      term: { es: 'límite de vueltas', en: 'iteration cap' },
      definition: {
        es: 'Número máximo de vueltas que puede dar el bucle. Detiene a un agente que no avanza y no sirve para saber si terminó.',
        en: 'The maximum number of rounds the loop can take. It stops an agent that is getting nowhere and doesn’t tell you whether it has finished.',
      },
    },
    {
      id: 'fixed-sequence',
      term: { es: 'secuencia fija', en: 'fixed sequence' },
      definition: {
        es: 'Herramientas que el código llama en un orden decidido de antemano, sin que el modelo elija.',
        en: 'Tools that the code calls in an order decided beforehand, with no choice made by the model.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-optician',
      type: 'single',
      objective: 'run-the-loop',
      prompt: {
        es: 'Una clienta le pregunta al asistente en línea de una óptica si ya llegaron sus lentes. El programa recibe una respuesta con el texto «Voy a consultarlo», un bloque `tool_use` para `check_lens_order` y `stop_reason: "tool_use"`. ¿Qué debe hacer ahora el programa?',
        en: 'A customer asks an optician’s online assistant whether her glasses have arrived. The program gets a response with the text “I’ll check on that”, a `tool_use` block for `check_lens_order` and `stop_reason: "tool_use"`. What should the program do now?',
      },
      hint: {
        es: 'Pregúntese quién está esperando algo y qué espera.',
        en: 'Ask yourself who is waiting for something, and what for.',
      },
      options: [
        {
          id: 'run-and-return',
          text: {
            es: 'Ejecutar la consulta y enviarle a Claude la conversación con su respuesta y el resultado.',
            en: 'Run the check and send Claude the conversation with its response and the result.',
          },
          correct: true,
          why: {
            es: 'Claude espera ese resultado para contestar. Cuando lo lea en la lista de mensajes, podrá decirle a la clienta si los lentes llegaron.',
            en: 'Claude is waiting for that result to answer. Once it reads it in the messages list, it can tell the customer whether the glasses have arrived.',
          },
        },
        {
          id: 'show-and-wait',
          text: {
            es: 'Mostrarle el texto a la clienta y esperar su siguiente mensaje para continuar la consulta.',
            en: 'Show the customer the text and wait for her next message before going on with the check.',
          },
          correct: false,
          why: {
            es: 'La clienta ya preguntó y no tiene nada que agregar. Lo que falta es el dato del pedido, y quien puede conseguirlo es el programa.',
            en: 'The customer has already asked and has nothing to add. What is missing is the order data, and the program is the one that can get it.',
          },
        },
        {
          id: 'tell-claude-to-run',
          text: {
            es: 'Enviar otra solicitud que diga «adelante, consúltelo» para que Claude ejecute la herramienta.',
            en: 'Send another request that says “go ahead and check” so that Claude runs the tool.',
          },
          correct: false,
          why: {
            es: 'Claude no puede ejecutar `check_lens_order`, porque esa herramienta corre en el sistema de la óptica. Ya hizo la llamada, y ahora le toca al programa.',
            en: 'Claude can’t run `check_lens_order`, because that tool runs in the optician’s system. It has already made the call, and now it is the program’s turn.',
          },
        },
        {
          id: 'show-raw-result',
          text: {
            es: 'Ejecutar la consulta y mostrarle a la clienta lo que devuelva, sin enviarle nada más a Claude.',
            en: 'Run the check and show the customer whatever comes back, without sending Claude anything else.',
          },
          correct: false,
          why: {
            es: 'La clienta vería los datos tal como salen del sistema. Y si hiciera falta otra consulta, Claude no podría pedirla.',
            en: 'The customer would see the data exactly as the system returns it. And if another check were needed, Claude couldn’t ask for it.',
          },
        },
      ],
    },
    {
      id: 'practice-sailing-school',
      type: 'single',
      objective: 'return-results',
      prompt: {
        es: 'Una escuela de vela le pregunta a su asistente si mañana puede salir al mar. Claude llama a `get_wind` y a `get_tides` en una misma respuesta. El programa ejecuta las dos: la del viento funciona, y la de las mareas falla porque el servicio no contesta. ¿Qué debe devolver el programa?',
        en: 'A sailing school asks its assistant whether it can go out to sea tomorrow. Claude calls `get_wind` and `get_tides` in one response. The program runs both: the wind one works, and the tides one fails because the service doesn’t answer. What should the program return?',
      },
      hint: {
        es: 'Cuente las llamadas y piense qué necesita saber Claude de cada una.',
        en: 'Count the calls and think about what Claude needs to know about each one.',
      },
      options: [
        {
          id: 'both-one-failed',
          text: {
            es: 'Un mensaje con los dos `tool_result`, el de las mareas marcado como error y con la causa.',
            en: 'One message with both `tool_result` blocks, the tides one marked as an error with its cause.',
          },
          correct: true,
          why: {
            es: 'Cada llamada necesita su resultado, también la que falló. Con la causa a la vista, Claude puede repetir la consulta o decirle a la escuela qué dato falta.',
            en: 'Each call needs its result, including the one that failed. With the cause in view, Claude can repeat the check or tell the school which data is missing.',
          },
        },
        {
          id: 'wind-now-tides-later',
          text: {
            es: 'Un mensaje con el `tool_result` del viento, y otro con el de las mareas cuando el servicio conteste.',
            en: 'One message with the wind’s `tool_result`, and another with the tides’ when the service answers.',
          },
          correct: false,
          why: {
            es: 'La API rechaza una solicitud en la que falta el resultado de una llamada. Claude no llegaría a leer ni siquiera el dato del viento.',
            en: 'The API rejects a request in which the result of a call is missing. Claude wouldn’t even get to read the wind data.',
          },
        },
        {
          id: 'old-tide',
          text: {
            es: 'Un mensaje con los dos `tool_result`, el de las mareas con el último dato que se conoce.',
            en: 'One message with both `tool_result` blocks, the tides one with the last known data.',
          },
          correct: false,
          why: {
            es: 'Claude tomaría esa marea como la de mañana, y la escuela saldría al mar con un dato viejo. Con `is_error: true`, Claude sabría que ese dato falta.',
            en: 'Claude would take that tide as tomorrow’s, and the school would go out to sea on old data. With `is_error: true`, Claude would know that the data is missing.',
          },
        },
        {
          id: 'start-over',
          text: {
            es: 'Nada por ahora: repetir la solicitud original hasta que respondan las dos herramientas.',
            en: 'Nothing for now: repeat the original request until both tools answer.',
          },
          correct: false,
          why: {
            es: 'La solicitud original no lleva ningún resultado, así que Claude volvería a pedir las dos consultas. El dato del viento se perdería cada vez.',
            en: 'The original request carries no results, so Claude would ask for both checks again. The wind data would be lost each time.',
          },
        },
      ],
    },
    {
      id: 'practice-car-rental',
      type: 'single',
      objective: 'return-results',
      prompt: {
        es: 'Una empresa que alquila autos escribió su propio agente. En cada vuelta, el programa agrega el texto «Siga con el paso siguiente» después de los bloques `tool_result`. Algunas conversaciones acaban con una respuesta vacía y `stop_reason: "end_turn"`. ¿Qué conviene cambiar primero?',
        en: 'A car rental company wrote its own agent. In every round, the program adds the text “Go on to the next step” after the `tool_result` blocks. Some conversations end with an empty response and `stop_reason: "end_turn"`. What should the company change first?',
      },
      hint: {
        es: 'Imagine que lee el historial: ¿quién habla después de cada herramienta?',
        en: 'Imagine reading the history: who speaks after each tool?',
      },
      options: [
        {
          id: 'results-alone',
          text: {
            es: 'Quitar ese texto y enviar los bloques `tool_result` solos.',
            en: 'Remove that text and send the `tool_result` blocks alone.',
          },
          correct: true,
          why: {
            es: 'El texto repetido le muestra a Claude una persona que habla después de cada herramienta, y Claude termina su turno para dejarla hablar.[^api-stop-reasons] Con los resultados solos, sigue trabajando.',
            en: 'The repeated text shows Claude a person speaking after each tool, so Claude ends its turn to let them speak.[^api-stop-reasons] With the results alone, it goes on working.',
          },
        },
        {
          id: 'firmer-text',
          text: {
            es: 'Reforzar ese texto: «No termine hasta haber contestado todo».',
            en: 'Make that text firmer: “Don’t finish until you’ve answered everything.”',
          },
          correct: false,
          why: {
            es: 'Seguiría habiendo un texto detrás de cada resultado, y ese patrón es el que lleva a las respuestas vacías. Otras palabras no lo cambian.',
            en: 'There would still be a text behind every result, and that pattern is what leads to the empty responses. Different words don’t change it.',
          },
        },
        {
          id: 'more-room',
          text: {
            es: 'Subir `max_tokens` para que la respuesta final tenga más espacio.',
            en: 'Raise `max_tokens` so that the final answer has more room.',
          },
          correct: false,
          why: {
            es: 'Una respuesta que se queda sin espacio llega cortada y con `max_tokens` como motivo. Estas llegan vacías y con `end_turn`.',
            en: 'A response that runs out of room arrives cut off, with `max_tokens` as its reason. These arrive empty, with `end_turn`.',
          },
        },
        {
          id: 'resend-empty',
          text: {
            es: 'Devolverle a Claude la respuesta vacía hasta que escriba algo.',
            en: 'Send the empty response back to Claude until it writes something.',
          },
          correct: false,
          why: {
            es: 'Claude ya dio su turno por terminado, y recibir lo mismo otra vez no cambia eso.[^api-stop-reasons] La empresa pagaría más solicitudes para quedar igual.',
            en: 'Claude has already decided its turn is over, and getting the same thing back doesn’t change that.[^api-stop-reasons] The company would pay for more requests and be no better off.',
          },
        },
      ],
    },
    {
      id: 'practice-cut-listing',
      type: 'single',
      objective: 'run-the-loop',
      prompt: {
        es: 'Una inmobiliaria tiene un agente que consulta los datos de una casa y redacta el anuncio. Su programa sale del bucle con cualquier `stop_reason` distinto de `tool_use` y publica el texto. Ayer publicó un anuncio cortado a media frase, que llegó con `stop_reason: "max_tokens"`. ¿Qué le falta al programa?',
        en: 'A real estate agency has an agent that looks up the details of a house and writes the listing. Its program leaves the loop on any `stop_reason` other than `tool_use` and publishes the text. Yesterday it published a listing cut off mid-sentence, which arrived with `stop_reason: "max_tokens"`. What is the program missing?',
      },
      hint: {
        es: 'El programa sabe que Claude dejó de escribir. ¿Mira por qué?',
        en: 'The program knows that Claude stopped writing. Does it look at why?',
      },
      options: [
        {
          id: 'check-why-it-left',
          text: {
            es: 'Mirar con qué motivo salió del bucle y publicar el texto si fue `end_turn`.',
            en: 'Looking at the reason it left the loop, and publishing the text if it was `end_turn`.',
          },
          correct: true,
          why: {
            es: 'Salir del bucle no garantiza que el trabajo esté completo. Con `max_tokens`, el texto llegó al largo máximo de la solicitud. El programa debe subirlo o pedirle a Claude que continúe.[^api-stop-reasons]',
            en: 'Leaving the loop doesn’t guarantee that the work is complete. With `max_tokens`, the text reached the maximum length in the request. The program has to raise it or ask Claude to continue.[^api-stop-reasons]',
          },
        },
        {
          id: 'run-tools-again',
          text: {
            es: 'Ejecutar otra vez las herramientas cuando llegue `max_tokens`, y seguir el bucle.',
            en: 'Running the tools again when `max_tokens` arrives, and going on with the loop.',
          },
          correct: false,
          why: {
            es: 'Los datos de la casa ya estaban, y lo que faltó fue espacio para escribir. Con las consultas repetidas, el anuncio volvería a cortarse en el mismo punto.',
            en: 'The details of the house were already there, and what ran out was room to write. With the lookups repeated, the listing would be cut off again at the same point.',
          },
        },
        {
          id: 'check-final-period',
          text: {
            es: 'Comprobar que el texto acaba en punto, y descartar los anuncios que no lo tengan.',
            en: 'Checking that the text ends in a period, and throwing away the listings that don’t.',
          },
          correct: false,
          why: {
            es: 'Un texto cortado puede acabar justo en un punto, y uno completo puede acabar en un precio. El motivo de parada ya dice cuál de los dos es.',
            en: 'A text that was cut off can happen to end in a period, and a complete one can end in a price. The stop reason already says which of the two it is.',
          },
        },
        {
          id: 'one-more-round',
          text: {
            es: 'Dar una vuelta más, para que Claude revise si el anuncio está completo.',
            en: 'Taking one more round, so that Claude checks whether the listing is complete.',
          },
          correct: false,
          why: {
            es: 'Esa revisión cuesta otra solicitud por anuncio y averigua algo que la respuesta ya trae: `stop_reason` avisó del corte.',
            en: 'That check costs another request per listing and finds out something the response already says: `stop_reason` reported the cut.',
          },
        },
      ],
    },
    {
      id: 'practice-bakery-night',
      type: 'single',
      objective: 'choose-who-decides',
      prompt: {
        es: 'Una cadena de panaderías hace lo mismo cada noche: lee las ventas, las resta del inventario, calcula la harina que falta y envía el pedido al molino. Lo hace un agente que elige entre cuatro herramientas, y algunas noches envía el pedido antes de restar las ventas. ¿Qué diseño conviene?',
        en: 'A chain of bakeries does the same thing every night: it reads the sales, subtracts them from the stock, works out how much flour is missing and sends the order to the mill. An agent does it, choosing among four tools, and some nights it sends the order before subtracting the sales. Which design fits best?',
      },
      hint: {
        es: '¿Hay algo que decidir entre un paso y el siguiente?',
        en: 'Is there anything to decide between one step and the next?',
      },
      options: [
        {
          id: 'code-sequence',
          text: {
            es: 'Una secuencia fija en el código, que haga los cuatro pasos en ese orden.',
            en: 'A fixed sequence in code that does the four steps in that order.',
          },
          correct: true,
          why: {
            es: 'Los pasos se conocen y no cambian, así que el agente no tiene nada que elegir. En el código, el pedido sale todas las noches después de restar las ventas.',
            en: 'The steps are known and don’t change, so the agent has nothing to choose. In code, the order goes out every night after the sales are subtracted.',
          },
        },
        {
          id: 'order-in-prompt',
          text: {
            es: 'El mismo agente, con el orden de los cuatro pasos numerado y en mayúsculas en el prompt.',
            en: 'The same agent, with the order of the four steps numbered and in capitals in the prompt.',
          },
          correct: false,
          why: {
            es: 'El orden seguiría dependiendo de que Claude cumpla una instrucción. Como aquí no hay nada que decidir, el código puede asegurarlo.',
            en: 'The order would still depend on Claude following an instruction. Since there is nothing to decide here, code can guarantee it.',
          },
        },
        {
          id: 'four-rounds',
          text: {
            es: 'El mismo agente, con un límite de cuatro vueltas para que haga una por cada paso.',
            en: 'The same agent, with a cap of four rounds so that it takes one for each step.',
          },
          correct: false,
          why: {
            es: 'El límite cuenta vueltas y no mira qué se hace en cada una. El pedido podría salir en la primera de las cuatro.',
            en: 'The cap counts rounds and doesn’t look at what happens in each one. The order could go out in the first of the four.',
          },
        },
        {
          id: 'second-agent',
          text: {
            es: 'Dos agentes: uno hace los cuatro pasos y el otro revisa el orden cuando termina.',
            en: 'Two agents: one does the four steps and the other checks the order when it is done.',
          },
          correct: false,
          why: {
            es: 'Cuando el segundo revise, el pedido ya habrá llegado al molino. La panadería pagaría dos agentes para un trabajo sin decisiones.',
            en: 'By the time the second one checks, the order has already reached the mill. The bakery would pay for two agents to do a job with no decisions in it.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-music-store',
      type: 'single',
      objective: 'stop-for-the-right-reason',
      prompt: {
        es: 'El asistente de una tienda de instrumentos acaba algunas conversaciones con «Déjeme ver si queda ese modelo», y la búsqueda no se hace. Su programa mira la respuesta de Claude y, si encuentra un bloque de texto, lo muestra y sale del bucle. ¿Qué cambio corrige la causa?',
        en: 'A music store’s assistant ends some conversations with “Let me see if we have that model left,” and the search never happens. Its program looks at Claude’s response and, if it finds a text block, shows it and leaves the loop. Which change fixes the cause?',
      },
      options: [
        {
          id: 'read-the-field',
          text: {
            es: 'Leer `stop_reason` y, si es `tool_use`, ejecutar la búsqueda y seguir.',
            en: 'Read `stop_reason` and, if it is `tool_use`, run the search and go on.',
          },
          correct: true,
          why: {
            es: 'Una respuesta puede traer texto y una llamada a la vez, y este programa descarta la llamada. Con `stop_reason` sabe que Claude espera un resultado, haya texto o no.',
            en: 'A response can hold text and a call at once, and this program throws the call away. With `stop_reason` it knows that Claude is waiting for a result, whether there is text or not.',
          },
        },
        {
          id: 'forbid-text',
          text: {
            es: 'Pedirle a Claude en el prompt que no escriba texto cuando llame a una herramienta.',
            en: 'Ask Claude in the prompt not to write any text when it calls a tool.',
          },
          correct: false,
          why: {
            es: 'Basta que Claude comente una vez lo que va a hacer para que el programa corte de nuevo. La regla equivocada está en el programa y seguiría ahí.',
            en: 'Claude only has to comment once on what it is about to do for the program to cut off again. The wrong rule is in the program, and it would still be there.',
          },
        },
        {
          id: 'first-block',
          text: {
            es: 'Mirar el primer bloque de la respuesta: salir si es texto y seguir si es una llamada.',
            en: 'Look at the first block of the response: leave if it is text and go on if it is a call.',
          },
          correct: false,
          why: {
            es: 'El comentario suele venir antes de la llamada, así que el primer bloque sería ese mismo «Déjeme ver». La búsqueda seguiría sin hacerse.',
            en: 'The comment usually comes before the call, so the first block would be that same “Let me see.” The search still wouldn’t happen.',
          },
        },
        {
          id: 'go-ahead',
          text: {
            es: 'Leer `stop_reason` y, si es `tool_use`, pedirle a Claude que haga la búsqueda.',
            en: 'Read `stop_reason` and, if it is `tool_use`, tell Claude to do the search.',
          },
          correct: false,
          why: {
            es: 'Claude ya pidió la búsqueda, y quien la ejecuta es el programa. La API rechazaría esa solicitud, porque la llamada sigue sin su resultado.[^api-troubleshooting-tool-use]',
            en: 'Claude has already asked for the search, and the program is the one that runs it. The API would reject that request, because the call still has no result.[^api-troubleshooting-tool-use]',
          },
        },
      ],
    },
    {
      id: 'quiz-campsite',
      type: 'single',
      objective: 'run-the-loop',
      prompt: {
        es: 'Una visitante le pregunta al asistente de un parque nacional dónde puede acampar el sábado. Claude llama a `check_campsites`, recibe el resultado y después llama a `get_forecast`. El programa acaba de ejecutar esa segunda herramienta. ¿Qué mensajes lleva la solicitud siguiente?',
        en: 'A visitor asks a national park’s assistant where she can camp on Saturday. Claude calls `check_campsites`, gets the result and then calls `get_forecast`. The program has just run that second tool. Which messages go in the next request?',
      },
      options: [
        {
          id: 'whole-list',
          text: {
            es: 'La pregunta, las dos respuestas de Claude y los dos resultados, en orden.',
            en: 'The question, Claude’s two responses and the two results, in order.',
          },
          correct: true,
          why: {
            es: 'La API no recuerda las solicitudes anteriores, así que la lista viaja entera.[^api-working-with-messages] Con los dos resultados a la vista, Claude puede contestar o pedir algo más.',
            en: 'The API doesn’t remember earlier requests, so the whole list goes out every time.[^api-working-with-messages] With both results in view, Claude can answer or ask for something else.',
          },
        },
        {
          id: 'last-result',
          text: {
            es: 'El resultado de `get_forecast`, porque Claude conserva la pregunta y lo que ya recibió.',
            en: 'The result of `get_forecast`, because Claude keeps the question and what it already got.',
          },
          correct: false,
          why: {
            es: 'Claude no conserva nada de una solicitud a otra. Recibiría un pronóstico suelto, sin la pregunta ni los sitios disponibles.',
            en: 'Claude keeps nothing from one request to the next. It would get a forecast with no question and no list of available sites.',
          },
        },
        {
          id: 'without-responses',
          text: {
            es: 'La pregunta y los dos resultados, porque las llamadas de Claude ya se ejecutaron.',
            en: 'The question and the two results, because Claude’s calls have already been run.',
          },
          correct: false,
          why: {
            es: 'Cada resultado contesta una llamada por su `tool_use_id`, y esa llamada está en la respuesta de Claude. Si se quita, el resultado no tiene a qué unirse.',
            en: 'Each result answers a call through its `tool_use_id`, and that call is in Claude’s response. Take it out and the result has nothing to be tied to.',
          },
        },
        {
          id: 'merged-question',
          text: {
            es: 'La pregunta y el pronóstico, para no enviar dos veces los datos de los sitios.',
            en: 'The question and the forecast, so as not to send the campsite data twice.',
          },
          correct: false,
          why: {
            es: 'Claude perdería los sitios disponibles, que llegaron en la primera vuelta, y tendría que pedirlos otra vez.',
            en: 'Claude would lose the available sites, which came in the first round, and would have to ask for them again.',
          },
        },
      ],
    },
    {
      id: 'quiz-radio-archive',
      type: 'single',
      objective: 'return-results',
      prompt: {
        es: 'El archivo de una radio usa un agente para buscar grabaciones. Su programa toma la primera llamada de cada respuesta de Claude, la ejecuta y devuelve el resultado. Casi siempre funciona. En algunas consultas, la API rechaza la solicitud siguiente porque hay bloques `tool_use` sin su `tool_result`. ¿Qué ocurre en esas consultas?',
        en: 'A radio station’s archive uses an agent to find recordings. Its program takes the first call in each of Claude’s responses, runs it and returns the result. It works most of the time. In some searches, the API rejects the next request because there are `tool_use` blocks without their `tool_result`. What is happening in those searches?',
      },
      options: [
        {
          id: 'several-calls',
          text: {
            es: 'Claude hizo varias llamadas en una misma respuesta, y el programa contestó una.',
            en: 'Claude made several calls in one response, and the program answered one of them.',
          },
          correct: true,
          why: {
            es: 'Cada bloque `tool_use` necesita su `tool_result` en el mensaje siguiente. El programa tiene que recorrer todas las llamadas de la respuesta y devolver todos los resultados juntos.',
            en: 'Each `tool_use` block needs its `tool_result` in the next message. The program has to go through all the calls in the response and return all the results together.',
          },
        },
        {
          id: 'empty-search',
          text: {
            es: 'La búsqueda no encontró grabaciones, y la API no acepta un resultado vacío.',
            en: 'The search found no recordings, and the API doesn’t accept an empty result.',
          },
          correct: false,
          why: {
            es: 'La API acepta un `tool_result` sin contenido, siempre que lleve su `tool_use_id`.[^api-handle-tool-calls] El error habla de llamadas que nadie contestó.',
            en: 'The API accepts a `tool_result` with no content, as long as it has its `tool_use_id`.[^api-handle-tool-calls] The error is about calls that nobody answered.',
          },
        },
        {
          id: 'list-too-long',
          text: {
            es: 'La conversación se alargó tanto que los primeros resultados quedaron fuera de la lista.',
            en: 'The conversation got so long that the first results dropped off the list.',
          },
          correct: false,
          why: {
            es: 'La lista la arma el programa, y este no quita nada de ella. Una conversación demasiado larga da otro error.',
            en: 'The program builds the list, and this one doesn’t remove anything from it. A conversation that is too long gives a different error.',
          },
        },
        {
          id: 'unchanged-response',
          text: {
            es: 'El programa agregó la respuesta de Claude con sus llamadas, y debía agregar solo el texto.',
            en: 'The program added Claude’s response with its calls, and it should have added only the text.',
          },
          correct: false,
          why: {
            es: 'La respuesta entra en la lista completa, con sus llamadas. Sin ellas, los resultados no tendrían nada que contestar.',
            en: 'The response goes into the list whole, with its calls. Without them, the results would have nothing to answer.',
          },
        },
      ],
    },
    {
      id: 'quiz-moving-company',
      type: 'single',
      objective: 'stop-for-the-right-reason',
      prompt: {
        es: 'En una empresa de mudanzas, un agente arma presupuestos. El programa sale del bucle cuando el texto de Claude contiene «presupuesto terminado». Unas veces sale con un presupuesto a medias, y otras no reconoce el final. ¿Qué propuesta elimina la causa?',
        en: 'At a moving company, an agent puts together quotes. The program leaves the loop when Claude’s text contains “quote finished”. Sometimes it leaves with half a quote, and other times it doesn’t recognize the end. Which proposal removes the cause?',
      },
      options: [
        {
          id: 'field-not-phrase',
          text: {
            es: 'Dejar de buscar frases y decidir con `stop_reason` si el bucle sigue o termina.',
            en: 'Stop looking for phrases and let `stop_reason` decide whether the loop goes on or ends.',
          },
          correct: true,
          why: {
            es: 'La frase puede hablar de una habitación o de toda la casa, y Claude puede decirla de otra manera. `stop_reason` es un campo con valores definidos que dice por qué Claude dejó de escribir.',
            en: 'The phrase may be about one room or the whole house, and Claude may word it another way. `stop_reason` is a field with defined values that says why Claude stopped writing.',
          },
        },
        {
          id: 'more-phrases',
          text: {
            es: 'Ampliar la búsqueda con las frases de cierre que aparecen en el registro de seis meses.',
            en: 'Widen the search to the closing phrases that appear in six months of logs.',
          },
          correct: false,
          why: {
            es: 'Claude puede usar mañana una frase que no está en la lista. Y «terminado el presupuesto de la cocina» seguiría cortando a la mitad.',
            en: 'Tomorrow Claude may use a phrase that isn’t on the list. And “the kitchen quote is finished” would still cut the work off halfway.',
          },
        },
        {
          id: 'end-mark',
          text: {
            es: 'Pedirle a Claude en el prompt que escriba `[FIN]` al acabar, y buscar esa marca en el texto.',
            en: 'Ask Claude in the prompt to write `[END]` when it is done, and look for that mark in the text.',
          },
          correct: false,
          why: {
            es: 'La marca depende de que Claude la escriba en el momento justo y sin olvidarla. Es otra señal dentro del texto, cuando la respuesta ya trae un campo para eso.',
            en: 'The mark depends on Claude writing it at the right moment and not forgetting it. It is one more sign inside the text, when the response already has a field for this.',
          },
        },
        {
          id: 'both-signals',
          text: {
            es: 'Salir si `stop_reason` es `end_turn` y el texto dice «presupuesto terminado».',
            en: 'Leave if `stop_reason` is `end_turn` and the text says “quote finished”.',
          },
          correct: false,
          why: {
            es: 'Si Claude termina con otras palabras, el programa sigue sin reconocer el final, que es uno de los dos fallos. Con `end_turn`, Claude ya terminó, diga lo que diga el texto.',
            en: 'If Claude finishes in other words, the program still misses the end, which is one of the two failures. With `end_turn`, Claude has finished, whatever the text says.',
          },
        },
      ],
    },
    {
      id: 'quiz-cold-rooms',
      type: 'single',
      objective: 'choose-who-decides',
      prompt: {
        es: 'Una empresa repara cámaras frigoríficas. Su asistente sigue una secuencia escrita en el código: las mismas cinco herramientas, en el mismo orden. Las fallas comunes se resuelven. Las raras no, porque lo que conviene revisar depende de lo que mostró la consulta anterior. ¿Qué diseño atiende esas fallas?',
        en: 'A company repairs cold storage rooms. Its assistant follows a sequence written in code: the same five tools, in the same order. Common faults get solved. Rare ones don’t, because what to check next depends on what the last check showed. Which design handles those faults?',
      },
      options: [
        {
          id: 'model-chooses',
          text: {
            es: 'Darle a Claude las herramientas y dejar que elija la siguiente al leer cada resultado.',
            en: 'Give Claude the tools and let it choose the next one as it reads each result.',
          },
          correct: true,
          why: {
            es: 'Estos pasos no se pueden escribir de antemano, porque cada uno depende del resultado anterior. Si Claude decide en cada vuelta, puede seguir un camino que nadie previó.',
            en: 'These steps can’t be written in advance, because each one depends on the result before it. If Claude decides in each round, it can follow a path nobody foresaw.',
          },
        },
        {
          id: 'more-branches',
          text: {
            es: 'Agregar al código una rama por cada falla rara que los técnicos anoten.',
            en: 'Add a branch to the code for each rare fault the technicians write down.',
          },
          correct: false,
          why: {
            es: 'Cada falla nueva tendría que ocurrir primero y esperar a que alguien programe su rama. Ese diseño va bien cuando los casos son pocos y conocidos.',
            en: 'Each new fault would have to happen first and then wait for someone to program its branch. That design works well when the cases are few and known.',
          },
        },
        {
          id: 'all-at-once',
          text: {
            es: 'Ejecutar las cinco herramientas a la vez y enviarle a Claude los cinco resultados.',
            en: 'Run all five tools at once and send Claude the five results.',
          },
          correct: false,
          why: {
            es: 'Claude recibiría antes los mismos cinco datos. Si uno de ellos pide otra consulta, nadie la hace.',
            en: 'Claude would get the same five pieces of data sooner. If one of them calls for another check, nobody makes it.',
          },
        },
        {
          id: 'repeat-the-sequence',
          text: {
            es: 'Repetir la secuencia hasta tres veces cuando la primera pasada no resuelva la falla.',
            en: 'Repeat the sequence up to three times when the first pass doesn’t solve the fault.',
          },
          correct: false,
          why: {
            es: 'Las mismas consultas en el mismo orden traen casi la misma información. Lo que falta es poder cambiar de camino.',
            en: 'The same checks in the same order bring back almost the same information. What is missing is the freedom to take another path.',
          },
        },
      ],
    },
    {
      id: 'quiz-soil-lab',
      type: 'single',
      objective: 'stop-for-the-right-reason',
      prompt: {
        es: 'Un laboratorio de suelos tiene un agente que busca estudios y sigue mientras `stop_reason` sea `tool_use`. Un trabajo normal toma entre 5 y 20 vueltas. Una noche, una herramienta averiada devolvió la misma página una y otra vez, y el agente buscó hasta la mañana. ¿Qué cambio conviene?',
        en: 'A soil laboratory has an agent that looks for studies and goes on while `stop_reason` is `tool_use`. A normal job takes between 5 and 20 rounds. One night, a broken tool returned the same page over and over, and the agent searched until morning. Which change fits best?',
      },
      options: [
        {
          id: 'cap-as-alarm',
          text: {
            es: 'Conservar la regla y agregar un límite de 60 vueltas, con aviso al equipo.',
            en: 'Keep the rule and add a cap of 60 rounds, with an alert to the team.',
          },
          correct: true,
          why: {
            es: 'El límite queda lejos de un trabajo normal, así que detiene el bucle cuando algo salió mal. Los demás trabajos siguen terminando cuando Claude acaba.',
            en: 'The cap is far from a normal job, so it stops the loop when something has gone wrong. Other jobs still end when Claude is done.',
          },
        },
        {
          id: 'average-cap',
          text: {
            es: 'Cambiar la regla por un máximo de 12 vueltas, que es lo que toma un trabajo promedio.',
            en: 'Replace the rule with a maximum of 12 rounds, which is what an average job takes.',
          },
          correct: false,
          why: {
            es: 'Los trabajos que piden entre 13 y 20 vueltas quedarían a medias. Un promedio no dice cuánto necesita el trabajo de hoy.',
            en: 'Jobs that take between 13 and 20 rounds would be left half done. An average doesn’t say how much today’s job needs.',
          },
        },
        {
          id: 'first-paragraph',
          text: {
            es: 'Cambiar la regla y terminar cuando Claude escriba un párrafo con sus hallazgos.',
            en: 'Change the rule and end when Claude writes a paragraph with its findings.',
          },
          correct: false,
          why: {
            es: 'Claude puede escribir un párrafo y pedir otra búsqueda en la misma respuesta. Se cortarían trabajos que iban bien.',
            en: 'Claude can write a paragraph and ask for another search in the same response. Jobs that were going well would be cut off.',
          },
        },
        {
          id: 'limit-in-prompt',
          text: {
            es: 'Conservar la regla y pedirle a Claude en el prompt que no repita búsquedas.',
            en: 'Keep the rule and ask Claude in the prompt not to repeat searches.',
          },
          correct: false,
          why: {
            es: 'Puede ayudar, pero nada detiene el bucle si Claude pide otra búsqueda. Una protección contra un agente atascado tiene que estar en el código.',
            en: 'It may help, but nothing stops the loop if Claude asks for another search. Protection against a stuck agent has to be in the code.',
          },
        },
      ],
    },
    {
      id: 'quiz-regional-airline',
      type: 'single',
      objective: 'return-results',
      prompt: {
        es: 'El agente de una aerolínea regional compara tarifas, y Claude elige qué rutas consultar según lo que pide cada cliente. Al principio, Claude pedía todas las consultas en una respuesta. A las pocas vueltas pide una cada vez, y el trabajo tarda mucho más. El programa ejecuta bien cada herramienta y envía cada resultado en un mensaje propio con el rol `user`. ¿Qué conviene cambiar?',
        en: 'A regional airline’s agent compares fares, and Claude picks which routes to check from what each customer asks. At first, Claude asked for all the checks in one response. After a few rounds it asks for one at a time, and the job takes much longer. The program runs each tool correctly and sends each result in its own message with the role `user`. What should the airline change?',
      },
      options: [
        {
          id: 'one-message',
          text: {
            es: 'Reunir en un mensaje los resultados de todas las llamadas de una respuesta.',
            en: 'Put the results of all the calls in a response together in one message.',
          },
          correct: true,
          why: {
            es: 'Con los resultados repartidos, el historial le enseña a Claude a pedir las herramientas de una en una.[^api-parallel-tool-use] En un mensaje, cada resultado sigue unido a su llamada por el `tool_use_id`.',
            en: 'With the results spread out, the history teaches Claude to ask for tools one at a time.[^api-parallel-tool-use] In one message, each result is still tied to its call by its `tool_use_id`.',
          },
        },
        {
          id: 'fares-up-front',
          text: {
            es: 'Consultar todas las tarifas en el código antes de la primera solicitud.',
            en: 'Look up all the fares in code before the first request.',
          },
          correct: false,
          why: {
            es: 'Antes de la primera solicitud, nadie ha elegido las rutas. El programa consultaría tarifas de más, y la lista de mensajes seguiría mal armada.',
            en: 'Before the first request, nobody has picked the routes. The program would look up fares nobody asked for, and the messages list would still be built wrong.',
          },
        },
        {
          id: 'higher-cap',
          text: {
            es: 'Subir el límite de vueltas, para que quepan las consultas una tras otra.',
            en: 'Raise the iteration cap, so there is room for the checks one after another.',
          },
          correct: false,
          why: {
            es: 'El trabajo ya termina, solo que tarda. Con más vueltas permitidas, las consultas seguirían en fila.',
            en: 'The job already finishes, only slowly. With more rounds allowed, the checks would still stand in line.',
          },
        },
        {
          id: 'text-with-results',
          text: {
            es: 'Agregar después de cada resultado un texto que le pida a Claude varias consultas a la vez.',
            en: 'Add a text after each result that tells Claude to ask for several checks at once.',
          },
          correct: false,
          why: {
            es: 'Un texto después de cada resultado puede llevar a Claude a terminar su turno antes de tiempo.[^api-stop-reasons] Los resultados seguirían repartidos, que es lo que causó el cambio.',
            en: 'A text after each result can lead Claude to end its turn too early.[^api-stop-reasons] The results would still be spread out, which is what caused the change.',
          },
        },
      ],
    },
    {
      id: 'quiz-taxi-cooperative',
      type: 'single',
      objective: 'run-the-loop',
      prompt: {
        es: 'Una cooperativa de taxis escribió su agente con la Messages API. Su bucle lee `stop_reason`, ejecuta las herramientas y devuelve los resultados. Ahora va a pasar el agente al Agent SDK. ¿Qué ocurre con ese bucle?',
        en: 'A taxi cooperative wrote its agent with the Messages API. Its loop reads `stop_reason`, runs the tools and returns the results. Now it is moving the agent to the Agent SDK. What happens to that loop?',
      },
      options: [
        {
          id: 'sdk-runs-it',
          text: {
            es: 'Se quita, porque el SDK ejecuta las herramientas y repite hasta que Claude deja de pedirlas.',
            en: 'It goes away, because the SDK runs the tools and repeats until Claude stops asking for them.',
          },
          correct: true,
          why: {
            es: 'El Agent SDK ya trae ese mismo bucle.[^sdk-agent-loop] El programa de la cooperativa lee el mensaje de resultado y mira cómo terminó el trabajo.',
            en: 'The Agent SDK already has that same loop built in.[^sdk-agent-loop] The cooperative’s program reads the result message and looks at how the work ended.',
          },
        },
        {
          id: 'loop-stays',
          text: {
            es: 'Se queda igual, porque el SDK envía las solicitudes y el programa ejecuta cada herramienta.',
            en: 'It stays the same, because the SDK sends the requests and the program runs each tool.',
          },
          correct: false,
          why: {
            es: 'Ese reparto es el de la Messages API. En el Agent SDK, el propio SDK ejecuta las herramientas y lleva la lista de mensajes.',
            en: 'That is how the work is divided with the Messages API. In the Agent SDK, the SDK itself runs the tools and keeps the messages list.',
          },
        },
        {
          id: 'fixed-turns',
          text: {
            es: 'Se cambia por `max_turns`, que le dice al SDK en qué vuelta debe entregar la respuesta final.',
            en: 'It is replaced by `max_turns`, which tells the SDK in which round to deliver the final answer.',
          },
          correct: false,
          why: {
            es: 'Al llegar a `max_turns`, el SDK devuelve un error y no hay respuesta final.[^sdk-agent-loop] Es una protección, y el final normal llega cuando Claude deja de pedir herramientas.',
            en: 'When it reaches `max_turns`, the SDK returns an error and there is no final answer.[^sdk-agent-loop] It is a safety net, and the normal end comes when Claude stops asking for tools.',
          },
        },
        {
          id: 'text-check',
          text: {
            es: 'Se cambia por una revisión del texto, porque el SDK no avisa cuándo terminó Claude.',
            en: 'It is replaced by a check of the text, because the SDK doesn’t say when Claude is done.',
          },
          correct: false,
          why: {
            es: 'El SDK cierra cada trabajo con un mensaje de resultado que dice cómo terminó.[^sdk-agent-loop] Buscar el final en el texto fallaría igual que con la Messages API.',
            en: 'The SDK closes each job with a result message that says how it ended.[^sdk-agent-loop] Looking for the end in the text would fail the same way it does with the Messages API.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-two-values',
      front: {
        es: '¿Con qué `stop_reason` sigue el bucle y con cuál termina?',
        en: 'Which `stop_reason` keeps the loop going, and which one ends it?',
      },
      back: {
        es: 'Sigue con `tool_use`, porque Claude espera un resultado. Termina con `end_turn`, porque Claude acabó.',
        en: 'It goes on with `tool_use`, because Claude is waiting for a result. It ends with `end_turn`, because Claude is done.',
      },
    },
    {
      id: 'card-who-runs',
      front: {
        es: '¿Quién ejecuta una herramienta que usted definió?',
        en: 'Who runs a tool you defined?',
      },
      back: {
        es: 'Su programa. Claude escribe el nombre y los datos en un bloque `tool_use` y espera el resultado.',
        en: 'Your program. Claude writes the name and the data in a `tool_use` block and waits for the result.',
      },
    },
    {
      id: 'card-two-messages',
      front: {
        es: 'El programa ya ejecutó las herramientas de una vuelta. ¿Qué agrega a la lista de mensajes?',
        en: 'The program has run the tools of a round. What does it add to the messages list?',
      },
      back: {
        es: 'La respuesta de Claude, completa, y un mensaje de rol `user` con los bloques `tool_result`.',
        en: 'Claude’s response, whole, and a message with the role `user` that holds the `tool_result` blocks.',
      },
    },
    {
      id: 'card-three-calls',
      front: {
        es: 'Claude pide tres herramientas en una respuesta. ¿Cómo vuelven los resultados?',
        en: 'Claude asks for three tools in one response. How do the results go back?',
      },
      back: {
        es: 'Los tres juntos en un mensaje, cada uno con el `tool_use_id` de su llamada, también el de una herramienta que falló.',
        en: 'All three together in one message, each with the `tool_use_id` of its call, including that of a tool that failed.',
      },
    },
    {
      id: 'card-text-and-call',
      front: {
        es: 'Una respuesta dice «Listo» y trae `stop_reason: "tool_use"`. ¿Terminó Claude?',
        en: 'A response says “All set” and has `stop_reason: "tool_use"`. Is Claude done?',
      },
      back: {
        es: 'No. Hay una llamada pendiente. El programa la ejecuta y devuelve el resultado.',
        en: 'No. There is a call pending. The program runs it and returns the result.',
      },
    },
    {
      id: 'card-cap',
      front: {
        es: '¿Para qué sirve un límite de vueltas?',
        en: 'What is an iteration cap for?',
      },
      back: {
        es: 'Para detener a un agente atascado. El final normal lo marca `stop_reason`.',
        en: 'For stopping an agent that is stuck. The normal end is marked by `stop_reason`.',
      },
    },
    {
      id: 'card-repeated-call',
      front: {
        es: 'Claude repite la misma llamada con los mismos datos. ¿Qué se revisa primero?',
        en: 'Claude repeats the same call with the same data. What do you check first?',
      },
      back: {
        es: 'Que el resultado esté en la lista de mensajes que lleva la solicitud siguiente.',
        en: 'That the result is in the messages list that goes with the next request.',
      },
    },
    {
      id: 'card-who-decides',
      front: {
        es: '¿Cuándo conviene una secuencia fija y cuándo que Claude elija la herramienta siguiente?',
        en: 'When does a fixed sequence fit, and when should Claude choose the next tool?',
      },
      back: {
        es: 'Secuencia fija si los pasos se conocen y no cambian. Claude elige si cada paso depende de lo que mostró el anterior.',
        en: 'A fixed sequence when the steps are known and don’t change. Claude chooses when each step depends on what the last one showed.',
      },
    },
  ],
}
