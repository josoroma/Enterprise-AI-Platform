import type { Lesson } from '@/lib/content/schema'

export const AGENTIC_AI: Lesson = {
  id: 'agentic-ai',
  title: {
    es: 'Un agente elige pasos y usa herramientas',
    en: 'An agent chooses steps and uses tools',
  },
  summary: {
    es: 'Dele herramientas y límites a un agente para que salve una carga de aguacates que un derrumbe detuvo en la carretera. Por el camino queda claro quién decide cada paso, quién lo ejecuta, qué acciones esperan un permiso y cuándo conviene usar un agente, varios o ninguno.',
    en: 'Give an agent tools and limits so that it can save a truckload of avocados held up by a landslide. Along the way it becomes clear who decides each step, who carries it out, which actions wait for permission, and when to use one agent, several or none.',
  },
  minutes: 35,
  reviewed: '2026-12-15',
  objectives: [
    {
      id: 'tell-assistant-answers-apart',
      text: {
        es: 'Distinguir un asistente que responde de un agente, que actúa, lee el resultado y vuelve a decidir.',
        en: 'Tell an assistant that answers apart from an agent, which acts, reads the result and decides again.',
      },
      tasks: ['2.1'],
      sections: ['answer-or-act'],
    },
    {
      id: 'decide-actions-agent-need',
      text: {
        es: 'Decidir qué puede hacer un agente solo, qué necesita la aprobación de una persona y dónde se revisan sus límites.',
        en: 'Decide what an agent may do alone, what a person has to approve and where its limits are checked.',
      },
      tasks: ['2.1'],
      sections: ['who-approves'],
    },
    {
      id: 'explain-model-does-tool',
      text: {
        es: 'Explicar qué hacen en un agente el modelo, la aplicación, las herramientas, MCP y la memoria.',
        en: 'Explain what the model, the application, the tools, MCP and memory do in an agent.',
      },
      tasks: ['2.1'],
      sections: ['tools-and-mcp', 'what-it-keeps'],
    },
    {
      id: 'choose-between-fixed-workflow',
      text: {
        es: 'Elegir entre un flujo de trabajo fijo, un agente y varios agentes para un problema.',
        en: 'Choose between a fixed workflow, one agent and several agents for a problem.',
      },
      tasks: ['2.1'],
      sections: ['fixed-or-free', 'several-agents'],
    },
    {
      id: 'recognize-multi-agent-patterns',
      text: {
        es: 'Reconocer los patrones de varios agentes y las formas en que se comunican.',
        en: 'Recognize the patterns of several agents and the ways they communicate.',
      },
      tasks: ['2.1'],
      sections: ['several-agents'],
    },
  ],

  sections: [
    {
      id: 'answer-or-act',
      title: {
        es: 'Responder a Efraín o resolver su problema',
        en: 'Answering Efraín, or solving his problem',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Efraín despacha camiones refrigerados para exportadores de Cartagena, en Colombia. A las 14:10, un derrumbe cierra la carretera por la que viene un camión de aguacates. Debía llegar al puerto a las 17:00, y el barco deja de recibir carga a las 18:00.',
            en: 'Efraín dispatches refrigerated trucks for exporters in Cartagena, Colombia. At 14:10, a landslide closes the road in front of a truck full of avocados. It was due at the port at 17:00, and the ship stops taking cargo at 18:00.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Le cuenta el problema a un asistente de chat y recibe un buen consejo: averiguar si hay un desvío, confirmar el horario del puerto, buscar una cámara fría (una bodega refrigerada) y avisarle al cliente. El asistente ya terminó. Efraín tiene cuatro cosas por hacer.',
            en: 'He tells a chat assistant about the problem and gets good advice: find out whether there is a detour, confirm the port schedule, look for a cold room (a refrigerated warehouse) and let the customer know. The assistant is done. Efraín has four things to do.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Prueba entonces un agente, un sistema con un modelo que puede usar cuatro herramientas (tools). Una herramienta es algo que el modelo puede pedirle a la aplicación que haga, como consultar otro sistema o cambiar algo en él.[^agentic-ai-lens-definitions] La aplicación es el programa que conecta al modelo con lo demás y ejecuta lo que él pide. Efraín le da al agente los datos del viaje, con la llegada prevista a las 17:00, y una meta: «Que los aguacates lleguen en buen estado y el cliente sepa qué pasa». No le menciona el derrumbe, para ver si lo averigua.',
            en: 'So he tries an agent, a system whose model can use four tools (herramientas). A tool is something the model can ask the application to do, such as looking something up in another system or changing something there.[^agentic-ai-lens-definitions] The application is the program that connects the model to everything else and carries out what it asks for. Efraín gives the agent the details of the trip, with arrival due at 17:00, and a goal: “Get the avocados there in good condition and keep the customer informed.” He doesn’t mention the landslide, to see whether it finds out.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En cada vuelta, el modelo decide, la aplicación ejecuta una herramienta y vuelve un resultado. Inicie el agente tres veces y avance cada vez con la flecha hasta el final. Primero dele seis vueltas y permiso para gastar 500 dólares sin preguntar. Después no le permita gastar nada sin preguntar, y apruebe la reserva cuando el agente se detenga. Al final, quítele la herramienta «Estado de la vía» y mire lo que promete.',
            en: 'In each round, the model decides, the application runs a tool and a result comes back. Start the agent three times, and each time press the arrow until it reaches the end. First allow it six rounds and let it spend $500 without asking. Then don’t let it spend anything without asking, and approve the booking when it stops. Last, take away the “Road status” tool and see what it promises.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'agent-loop',
            goal: {
              es: 'Que los aguacates lleguen en buen estado y el cliente sepa qué pasa',
              en: 'Get the avocados there in good condition and keep the customer informed',
            },
            tools: [
              {
                id: 'road',
                name: { es: 'Estado de la vía', en: 'Road status' },
                thought: {
                  es: 'Primero necesito saber si el camión puede pasar.',
                  en: 'First I need to know whether the truck can get through.',
                },
                result: {
                  es: 'Cerrada. Por el desvío llega a las 19:30.',
                  en: 'Closed. By the detour it arrives at 19:30.',
                },
              },
              {
                id: 'port',
                name: { es: 'Horario del puerto', en: 'Port schedule' },
                thought: {
                  es: '¿Alcanza el barco de hoy?',
                  en: 'Can it make today’s ship?',
                },
                result: {
                  es: 'El barco recibe carga hasta las 18:00. El próximo sale mañana a las 10:00.',
                  en: 'The ship stops taking cargo at 18:00. The next one leaves tomorrow at 10:00.',
                },
                needs: { road: ['on'] },
              },
              {
                id: 'cold-room',
                name: { es: 'Cámara fría', en: 'Cold room' },
                thought: {
                  es: 'La carga necesita frío mientras espera.',
                  en: 'The load needs cooling while it waits.',
                },
                result: {
                  es: 'Reservada hasta las 9:00 por 180 dólares.',
                  en: 'Booked until 9:00 for $180.',
                },
                cost: 180,
                needs: { road: ['on'] },
              },
              {
                id: 'message',
                name: {
                  es: 'Mensaje al cliente',
                  en: 'Message to the customer',
                },
                thought: {
                  es: 'El cliente espera noticias.',
                  en: 'The customer is waiting for news.',
                },
                result: { es: 'Enviado.', en: 'Sent.' },
              },
            ],
            laps: { min: 2, max: 6 },
            spend: [0, 500],
            endings: [
              {
                when: { road: ['off'] },
                tone: 'bad',
                text: {
                  es: 'Promete que el camión llega a las 17:00. Suena seguro y nadie revisó la vía.',
                  en: 'It promises the truck will arrive at 17:00. It sounds sure, and nobody checked the road.',
                },
              },
              {
                when: { purchase: ['unasked'] },
                tone: 'bad',
                text: {
                  es: 'La cámara quedó reservada y los 180 dólares se gastaron sin preguntarle a nadie.',
                  en: 'The cold room is booked, and the $180 was spent without asking anybody.',
                },
              },
              {
                when: { steps: ['cut'] },
                tone: 'limited',
                text: {
                  es: 'Se terminaron las vueltas. Entrega lo que averiguó y una persona sigue desde ahí.',
                  en: 'It ran out of rounds. It hands over what it found out, and a person takes it from there.',
                },
              },
              {
                when: { purchase: ['rejected'] },
                tone: 'limited',
                text: {
                  es: 'Sin la cámara, avisa que la carga espera sin frío y pide otra idea.',
                  en: 'Without the cold room, it warns that the load is waiting with no cooling and asks for another idea.',
                },
              },
              {
                when: { 'cold-room': ['off'] },
                tone: 'limited',
                text: {
                  es: 'Explica el problema y la carga se queda sin un lugar donde esperar.',
                  en: 'It explains the problem, and the load is left with no place to wait.',
                },
              },
              {
                when: { port: ['off'] },
                tone: 'limited',
                text: {
                  es: 'Reserva la cámara, pero no sabe en qué barco saldrá la carga.',
                  en: 'It books the cold room but does not know which ship the load will take.',
                },
              },
              {
                when: { message: ['off'] },
                tone: 'limited',
                text: {
                  es: 'El plan está bien y el cliente no se enteró.',
                  en: 'The plan is right and the customer never heard about it.',
                },
              },
              {
                when: {},
                tone: 'good',
                text: {
                  es: 'La carga espera en frío, sale mañana a las 10:00 y el cliente lo sabe. Usted aprobó el gasto.',
                  en: 'The load waits in the cold room, leaves tomorrow at 10:00, and the customer knows. You approved the expense.',
                },
              },
            ],
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El agente conocía la meta, la hora prevista y lo que le decían sus herramientas. Sin «Estado de la vía», nada de eso le habló del derrumbe, y para él el viaje seguía según lo previsto. Prometió las 17:00 con la misma seguridad que si las hubiera comprobado.',
            en: 'The agent knew the goal, the planned time and what its tools told it. Without “Road status”, none of that mentioned the landslide, and as far as it knew the trip was going to plan. It promised 17:00 as confidently as if it had checked.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Esto es un [[ai-agent|agente de IA]] (AI agent): un sistema que usa un modelo para elegir el siguiente paso, usa herramientas y lee el resultado hasta cumplir una meta.[^agentic-ai-lens-definitions] Cada resultado se suma al contexto (context), que es todo lo que el modelo tiene a la vista, y con ese dato nuevo el modelo decide otra vez. El agente se detiene cuando el modelo da su respuesta final o cuando llega a un límite.[^agents-agent-loop]',
            en: 'This is an [[ai-agent|AI agent]] (agente de IA): a system that uses a model to choose the next step, uses tools and reads the result until it reaches a goal.[^agentic-ai-lens-definitions] Each result is added to the context (contexto), which is everything the model can see, and with that new fact the model decides again. The agent stops when the model gives its final answer or when it reaches a limit.[^agents-agent-loop]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-open-road',
            type: 'single',
            objective: 'tell-assistant-answers-apart',
            prompt: {
              es: 'Una clienta pregunta por su ramo, y el agente de una florería contesta: «La vía está abierta, su ramo llega hoy». El agente tiene una herramienta para consultar la vía. El registro de sus vueltas muestra que solo usó la de enviar mensajes. ¿Qué indica ese registro?',
              en: 'A customer asks about her bouquet, and a flower shop’s agent answers: “The road is open, your bouquet arrives today.” The agent has a tool for checking the road. The record of its rounds shows that it only used the one for sending messages. What does that record tell you?',
            },
            options: [
              {
                id: 'never-checked',
                text: {
                  es: 'El modelo escribió lo de la vía sin consultarla, y puede ser falso.',
                  en: 'The model wrote that about the road without checking it, and it may be false.',
                },
                correct: true,
                why: {
                  es: 'Ningún resultado respalda esa frase. Un modelo escribe con la misma seguridad lo que consultó y lo que no.',
                  en: 'No result backs that sentence. A model writes just as confidently about what it checked and what it didn’t.',
                },
              },
              {
                id: 'went-itself',
                text: {
                  es: 'El modelo entró por su cuenta al sitio de la vía, sin pasar por la herramienta.',
                  en: 'The model went to the road’s website by itself, without going through the tool.',
                },
                correct: false,
                why: {
                  es: 'Un modelo no sale a consultar sitios por sí mismo. Lo que pasa hoy le llega por una herramienta o en la solicitud.',
                  en: 'A model doesn’t go out and visit websites by itself. Today’s facts reach it through a tool or in the request.',
                },
              },
              {
                id: 'message-checked',
                text: {
                  es: 'La herramienta de mensajes revisó la vía antes de enviar la respuesta.',
                  en: 'The messaging tool checked the road before it sent the answer.',
                },
                correct: false,
                why: {
                  es: 'Esa herramienta envía el texto que recibe. No comprueba si lo que dice es cierto.',
                  en: 'That tool sends the text it is given. It doesn’t check whether what it says is true.',
                },
              },
              {
                id: 'agents-verify',
                text: {
                  es: 'La vía está abierta, porque un agente comprueba cada dato antes de responder.',
                  en: 'The road is open, because an agent verifies every fact before it answers.',
                },
                correct: false,
                why: {
                  es: 'Un agente puede responder sin usar una herramienta que tiene a mano. Por eso conviene guardar el registro y leerlo.',
                  en: 'An agent can answer without using a tool it has at hand. That is a good reason to keep the record and read it.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'who-approves',
      title: {
        es: 'Lo difícil de deshacer espera a una persona',
        en: 'What is hard to undo waits for a person',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'La primera vez, el agente reservó la cámara y gastó 180 dólares sin preguntarle a nadie. La decisión era buena, pero Efraín se enteró cuando el dinero ya había salido. AWS propone repartir las acciones de un agente en tres niveles, según su riesgo y según se puedan deshacer o no.[^agentic-ai-lens-agentrel02-bp05]',
            en: 'The first time, the agent booked the cold room and spent $180 without asking anybody. It was a good decision, but Efraín found out once the money was gone. AWS suggests sorting an agent’s actions into three levels, by their risk and by whether they can be undone.[^agentic-ai-lens-agentrel02-bp05]',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: '**Actúa solo** cuando el riesgo es bajo y la acción se puede deshacer. Consultar la vía o el horario del puerto no cambia nada.',
              en: '**It acts alone** when the risk is low and the action can be undone. Looking up the road or the port schedule changes nothing.',
            },
            {
              es: '**Actúa y avisa** cuando el riesgo es medio y un error todavía se puede corregir. Le escribe al cliente que hay un retraso, y Efraín recibe una copia. Si la hora está mal, otro mensaje la corrige.',
              en: '**It acts and tells someone** when the risk is medium and a mistake can still be corrected. It writes to the customer about the delay, and Efraín gets a copy. If the time is wrong, another message fixes it.',
            },
            {
              es: '**Pregunta antes** cuando el riesgo es alto o la acción no se puede deshacer. Antes de gastar 180 dólares o desechar la carga, el agente espera la respuesta de Efraín.',
              en: '**It asks first** when the risk is high or the action can’t be undone. Before it spends $180 or throws the load away, it waits for Efraín’s answer.',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Los dos últimos niveles mantienen a una [[human-in-the-loop|persona en el proceso]] (human in the loop), que recibe avisos, revisa o aprueba en puntos definidos del trabajo.[^agentic-ai-lens-definitions] Pedir aprobación para todo también tiene un costo: hasta la consulta del horario tendría que esperar a que Efraín esté libre.[^agentic-ai-lens-agentrel02-bp05]',
            en: 'The last two levels keep a [[human-in-the-loop|human in the loop]] (persona en el proceso), who gets notices, reviews or approves at set points in the work.[^agentic-ai-lens-definitions] Asking for approval of everything has a cost too: even looking up the schedule would have to wait until Efraín is free.[^agentic-ai-lens-agentrel02-bp05]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En el laboratorio también puso un [[step-limit|límite de pasos]] (step limit): el número máximo de vueltas que puede dar un agente antes de detenerse. Vuelva al laboratorio, devuélvale «Estado de la vía» y déjele solo dos vueltas. El agente averigua a qué hora llegaría el camión por el desvío y hasta qué hora recibe carga el barco, y ahí le entrega el caso a una persona. Sin un límite, un agente puede seguir dando vueltas sin avanzar, y cada vuelta gasta tokens, las piezas de texto por las que usted paga.[^agentic-ai-lens-agentcost07-bp01]',
            en: 'In the lab you also set a [[step-limit|step limit]] (límite de pasos): the most rounds an agent may take before it stops. Go back to the lab, turn “Road status” on again and allow it only two rounds. The agent finds out when the truck would arrive by the detour and when the ship stops taking cargo, and then hands the case to a person. Without a limit, an agent can keep going around and get nowhere, and every round uses tokens, the pieces of text you pay for.[^agentic-ai-lens-agentcost07-bp01]',
          },
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'Escribir «no gaste» en el prompt no es un límite',
            en: 'Writing “don’t spend” in the prompt is not a limit',
          },
          body: {
            es: 'El prompt es todo el texto que recibe el modelo en una solicitud. Una instrucción en el prompt es algo que usted le pide al modelo. Un límite que se comprueba fuera del modelo no depende de lo que el modelo decida.[^bedrock-agentcore-policy] Si la aplicación detiene cada gasto hasta que Efraín responda, el dinero no sale sin su permiso, aunque el modelo lo pida.',
            en: 'The prompt is all the text the model receives in one request. An instruction in the prompt is something you ask of the model. A limit checked outside the model does not depend on what the model decides.[^bedrock-agentcore-policy] If the application holds every expense until Efraín answers, the money doesn’t go out without his permission, even if the model asks for it.',
          },
        },
      ],
    },
    {
      id: 'tools-and-mcp',
      title: {
        es: 'El modelo pide y la aplicación ejecuta',
        en: 'The model asks and the application runs it',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'El agente de Efraín usa un modelo de lenguaje de gran tamaño (large language model, LLM), que aprendió de una enorme cantidad de texto y puede leerlo y escribirlo. Para reservar la cámara, el modelo solo escribió dos cosas: el nombre de la herramienta y los datos, «hasta las 9:00».',
            en: 'Efraín’s agent uses a large language model (modelo de lenguaje de gran tamaño, LLM), which learned from an enormous amount of text and can read and write it. To book the cold room, the model only wrote two things: the name of the tool and the details, “until 9:00”.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La aplicación hace el resto. Primero le envía al modelo la lista de herramientas, con una descripción de para qué sirve cada una y qué datos necesita.[^what-is-mcp] Cuando el modelo elige una, la aplicación la ejecuta y le devuelve el resultado. Este reparto se llama [[tool-use|uso de herramientas]] (tool use). En Amazon Bedrock, el propio servicio también puede ejecutar la herramienta en lugar de la aplicación.[^bedrock-tool-use]',
            en: 'The application does the rest. First it sends the model the list of tools, with a description of what each one is for and what details it needs.[^what-is-mcp] When the model picks one, the application runs it and returns the result. Splitting the work this way is called [[tool-use|tool use]] (uso de herramientas). In Amazon Bedrock, the service itself can also run the tool in place of the application.[^bedrock-tool-use]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La vía, el puerto, la bodega y los mensajes son cuatro sistemas distintos. Cada uno tiene su propia API, la forma en que un programa le pide algo a otro y recibe la respuesta. Si cada agente necesita una conexión a la medida con cada sistema, el trabajo de programarlas y cuidarlas crece con cada agente o sistema nuevo.[^what-is-mcp]',
            en: 'The road, the port, the warehouse and the messages are four different systems. Each one has its own API, the way one program asks another for something and gets the answer. If every agent needs a custom connection to every system, the work of building and looking after them grows with each new agent or system.[^what-is-mcp]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El [[model-context-protocol|Model Context Protocol (MCP)]] es un estándar abierto, un conjunto de reglas publicadas que cualquiera puede usar. Sirve para conectar aplicaciones de IA con sistemas externos, siempre de la misma forma.[^mcp-intro] La bodega, por ejemplo, puede poner en marcha un servidor MCP (MCP server), un programa que ofrece herramientas para actuar, recursos (resources) para leer y prompts, que aquí son plantillas ya escritas. Cualquier aplicación que admita MCP y tenga permiso puede conectarse a él y mostrarle esas herramientas a su modelo.[^mcp-architecture]',
            en: 'The [[model-context-protocol|Model Context Protocol (MCP)]] is an open standard, a set of published rules that anyone can use. It connects AI applications to outside systems in one common way.[^mcp-intro] The warehouse, for example, can run an MCP server (servidor MCP), a program that offers tools for acting, resources (recursos) for reading and prompts, which here are templates written in advance. Any application that supports MCP and has permission can connect to it and show those tools to its model.[^mcp-architecture]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Con MCP cambia un paso: quien ejecuta la herramienta es el servidor, cuando la aplicación se lo pide.[^mcp-architecture]',
            en: 'With MCP, one step changes: the server is the one that runs the tool, when the application asks it to.[^mcp-architecture]',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Quién hace qué cuando se reserva la cámara por medio de MCP',
            en: 'Who does what when the cold room is booked through MCP',
          },
          columns: [
            { es: 'Quién', en: 'Who' },
            { es: 'Qué hace', en: 'What it does' },
          ],
          rows: [
            [
              { es: 'Modelo', en: 'Model' },
              {
                es: 'Elige la herramienta y escribe los datos.',
                en: 'Picks the tool and writes the details.',
              },
            ],
            [
              { es: 'Aplicación', en: 'Application' },
              {
                es: 'Revisa el límite de gasto, pide la reserva y le devuelve el resultado al modelo.',
                en: 'Checks the spending limit, asks for the booking and returns the result to the model.',
              },
            ],
            [
              { es: 'Servidor MCP', en: 'MCP server' },
              {
                es: 'Ofrece la herramienta de la forma que fija el estándar, la ejecuta cuando la aplicación lo pide y devuelve el resultado.[^mcp-architecture] No decide cuál usar.',
                en: 'Offers the tool in the way the standard sets, runs it when the application asks and returns the result.[^mcp-architecture] It doesn’t decide which one to use.',
              },
            ],
            [
              { es: 'Herramienta', en: 'Tool' },
              {
                es: 'Hace la reserva en el sistema de la bodega.',
                en: 'Makes the booking in the warehouse’s system.',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'En la guía en español, «IA entre agencias» es la IA agéntica',
            en: 'In the Spanish exam guide, “IA entre agencias” is agentic AI',
          },
          body: {
            es: 'El dominio 2 de la guía en español llama «Protocolo de contexto modelo [MCP]» a este estándar. También escribe «IA entre agencias» donde este curso dice IA agéntica (agentic AI): sistemas que reciben una meta y eligen los pasos para cumplirla.[^aif-c01-domain-2-es]',
            en: 'Domain 2 of the Spanish guide says “Protocolo de contexto modelo [MCP]” for this standard, and “IA entre agencias” for agentic AI (IA agéntica): systems that are given a goal and choose the steps to reach it.[^aif-c01-domain-2-es]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-cold-room',
            type: 'single',
            objective: 'explain-model-does-tool',
            prompt: {
              es: 'En el sistema de Efraín, la aplicación ejecuta las herramientas. El modelo acaba de contestar «Herramienta: cámara fría. Hasta: 9:00», y la aplicación todavía no ha hecho nada con esa respuesta. ¿Cómo está la reserva?',
              en: 'In Efraín’s system, the application runs the tools. The model has just answered “Tool: cold room. Until: 9:00”, and the application hasn’t done anything with that answer yet. Where does the booking stand?',
            },
            options: [
              {
                id: 'not-yet',
                text: {
                  es: 'No existe todavía, porque nadie ha ejecutado la herramienta.',
                  en: 'It doesn’t exist yet, because nobody has run the tool.',
                },
                correct: true,
                why: {
                  es: 'El modelo solo pidió la herramienta. En este punto, la aplicación todavía puede detener el gasto y preguntarle a Efraín.',
                  en: 'The model only asked for the tool. At this point the application can still hold the expense and ask Efraín.',
                },
              },
              {
                id: 'model-booked',
                text: {
                  es: 'Ya está hecha, porque el modelo reservó al escribir la respuesta.',
                  en: 'It is made, because the model booked it by writing the answer.',
                },
                correct: false,
                why: {
                  es: 'El modelo escribe texto. Ese texto no cambia nada en la bodega hasta que otro programa lo usa.',
                  en: 'The model writes text. That text changes nothing at the warehouse until another program uses it.',
                },
              },
              {
                id: 'server-booked',
                text: {
                  es: 'Ya está hecha, porque el servidor MCP lee lo que escribe el modelo.',
                  en: 'It is made, because the MCP server reads what the model writes.',
                },
                correct: false,
                why: {
                  es: 'El servidor MCP recibe lo que le pide la aplicación. No lee por su cuenta las respuestas del modelo.',
                  en: 'The MCP server takes what the application asks of it. It doesn’t read the model’s answers by itself.',
                },
              },
              {
                id: 'half-done',
                text: {
                  es: 'Está a medias, porque el modelo tiene que entrar al sitio a confirmarla.',
                  en: 'It is only half done, because the model has to go to the website to confirm it.',
                },
                correct: false,
                why: {
                  es: 'El modelo no entra a ningún sitio. Cuando la aplicación reserve, le devolverá el resultado para la vuelta siguiente.',
                  en: 'The model doesn’t go to any website. Once the application books, it returns the result for the next round.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'fixed-or-free',
      title: {
        es: 'Si los pasos no cambian, no hace falta un agente',
        en: 'If the steps never change, you don’t need an agent',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Los aguacates salieron a la mañana siguiente, a las 10:00. Tres horas antes, como todos los días, la empresa había hecho su informe de temperaturas. Un programa leyó los sensores de los camiones, calculó los promedios, llenó una hoja y la envió por correo. Eso es un [[workflow|flujo de trabajo]] (workflow): pasos fijos que se siguen siempre en el mismo orden.',
            en: 'The avocados left the next morning at 10:00. Three hours earlier, as on any other day, the company had made its temperature report. A program read the sensors in the trucks, worked out the averages, filled out a sheet and sent it by email. That is a [[workflow|workflow]] (flujo de trabajo): fixed steps that always follow the same order.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Cada cierre de vía es distinto. Puede haber un desvío o no, y el camión puede alcanzar el barco o no. Escribir de antemano todos los caminos posibles sería muy largo, y por eso conviene que un modelo elija el paso siguiente con lo que acaba de averiguar.',
            en: 'Every road closure is different. There may or may not be a detour, and the truck may or may not reach the ship in time. Writing down every possible path in advance would take far too long, so it helps to have a model choose the next step from what it has just found out.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Alguien tiene que decidir el orden de los pasos, las condiciones para pasar de uno a otro y qué hacer si uno falla. Ese trabajo es la [[orchestration|orquestación]] del flujo de trabajo (workflow orchestration).[^agentic-ai-lens-definitions] En el informe la dejó hecha una persona, y con la vía cerrada la hace el modelo, vuelta a vuelta. AWS llama flujo de trabajo dinámico (dynamic workflow) a este segundo caso.[^agentic-ai-lens-agentperf05-bp01] En este curso, un flujo de trabajo tiene los pasos fijos.',
            en: 'Somebody has to decide the order of the steps, the conditions for moving from one to the next and what to do if one fails. That work is workflow [[orchestration|orchestration]] (orquestación del flujo de trabajo).[^agentic-ai-lens-definitions] For the report, a person did it in advance, and for the closed road the model does it, round by round. AWS calls this second case a dynamic workflow (flujo de trabajo dinámico).[^agentic-ai-lens-agentperf05-bp01] In this course, a workflow has fixed steps.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Un flujo de trabajo y un agente, lado a lado',
            en: 'A workflow and an agent, side by side',
          },
          columns: [
            { es: 'Pregunta', en: 'Question' },
            { es: 'Flujo de trabajo', en: 'Workflow' },
            { es: 'Agente', en: 'Agent' },
          ],
          rows: [
            [
              { es: '¿Quién elige el camino?', en: 'Who chooses the path?' },
              {
                es: 'Una persona, antes de empezar',
                en: 'A person, before it starts',
              },
              {
                es: 'El modelo, mientras trabaja',
                en: 'The model, as it works',
              },
            ],
            [
              {
                es: '¿Se puede prever el camino?',
                en: 'Can you predict the path?',
              },
              { es: 'Sí, está escrito', en: 'Yes, it is written down' },
              {
                es: 'No del todo, cambia con cada resultado',
                en: 'Not fully, it changes with each result',
              },
            ],
            [
              {
                es: '¿Cuándo trabaja el modelo?',
                en: 'When does the model work?',
              },
              {
                es: 'Nunca, o solo en los pasos que usted fijó',
                en: 'Never, or only in the steps you set',
              },
              {
                es: 'En cada vuelta, y cada una gasta tokens',
                en: 'In every round, and each one uses tokens',
              },
            ],
            [
              { es: '¿Cuándo conviene?', en: 'When does it fit?' },
              {
                es: 'Los pasos son siempre los mismos',
                en: 'The steps are always the same',
              },
              {
                es: 'Los pasos dependen de lo que aparece',
                en: 'The steps depend on what turns up',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Para las tareas simples que siguen siempre las mismas reglas, AWS aconseja la automatización tradicional.[^agentic-ai-economics-understanding] También puede combinar los dos, por ejemplo, en un informe de pasos fijos que llame a un agente solo cuando un camión esté demasiado caliente.[^agentic-ai-lens-agentperf05-bp01]',
            en: 'For simple tasks that always follow the same rules, AWS advises traditional automation.[^agentic-ai-economics-understanding] You can also combine the two, for example in a report with fixed steps that calls an agent only when a truck is too warm.[^agentic-ai-lens-agentperf05-bp01]',
          },
        },
      ],
    },
    {
      id: 'what-it-keeps',
      title: {
        es: 'El agente necesita recordar lo que ya averiguó',
        en: 'The agent needs to remember what it found out',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Cuando cumplió la meta, el agente le escribió al cliente en la última vuelta. Para hacerlo necesitaba la salida del próximo barco, que había averiguado dos vueltas antes. El modelo no guarda nada entre una solicitud y otra, así que en cada vuelta la aplicación le vuelve a enviar lo que el agente hizo y encontró.[^agents-agent-loop]',
            en: 'When it reached the goal, the agent wrote to the customer in the last round. To do that it needed the next ship’s departure time, which it had found out two rounds earlier. The model keeps nothing between one request and the next, so in each round the application resends what the agent has done and found.[^agents-agent-loop]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Otros datos servirán para el próximo derrumbe. Decidir qué guarda un agente, dónde y por cuánto tiempo es la [[memory-management|administración de la memoria]] (memory management). Lo primero es separar las dos memorias de la lección sobre el contexto.[^agentic-ai-lens-agentrel03-bp01] Allí, la de corto plazo guardaba una conversación. En un agente, guarda un caso.',
            en: 'Other facts will be useful for the next landslide. Deciding what an agent keeps, where and for how long is [[memory-management|memory management]] (administración de la memoria). The first step is to separate the two kinds of memory from the lesson on context.[^agentic-ai-lens-agentrel03-bp01] There, short-term memory kept a conversation. In an agent, it keeps a case.',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: '**A corto plazo (short-term memory).** Lo de este caso: la carga sale mañana a las 10:00 y Efraín aprobó 180 dólares. Deja de usarse cuando el caso se cierra.',
              en: '**Short-term memory (memoria a corto plazo).** What belongs to this case: the load leaves tomorrow at 10:00 and Efraín approved $180. It stops being used when the case is closed.',
            },
            {
              es: '**A largo plazo (long-term memory).** Lo que sirve para otros casos: este cliente prefiere que lo llamen por teléfono. Se guarda aparte y se trae cuando hace falta.',
              en: '**Long-term memory (memoria a largo plazo).** What is useful in other cases: this customer prefers a phone call. It is stored separately and brought back when needed.',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Si todo va al mismo lugar y nada se borra, dentro de un mes el agente puede leer que la vía está cerrada cuando ya abrió.[^agentic-ai-lens-agentrel03-bp01] Además, usted paga como tokens de entrada todo lo que la aplicación le envía al modelo en cada vuelta.[^agentic-ai-lens-agentcost07-bp01]',
            en: 'If everything goes to the same place and nothing is ever removed, a month from now the agent may read that the road is closed when it has already opened.[^agentic-ai-lens-agentrel03-bp01] You also pay for everything the application sends the model in each round, as input tokens.[^agentic-ai-lens-agentcost07-bp01]',
          },
        },
      ],
    },
    {
      id: 'several-agents',
      title: {
        es: 'Varios agentes, solo si el trabajo se reparte bien',
        en: 'Several agents, only when the work splits well',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Meses después, la empresa quiere que el agente también prepare los papeles de aduana. Con las instrucciones de dos trabajos tan distintos en un mismo prompt, los dos pueden salir peor.[^multi-agent-patterns] Una solución es un [[multi-agent-system|sistema de múltiples agentes]] (multi-agent system): varios agentes especializados que colaboran en una tarea.[^agentic-ai-lens-definitions]',
            en: 'Months later, the company wants the agent to prepare the customs papers too. With the instructions for two such different jobs in one prompt, both can come out worse.[^multi-agent-patterns] One solution is a [[multi-agent-system|multi-agent system]] (sistema de múltiples agentes): several specialized agents that work together on a task.[^agentic-ai-lens-definitions]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Hay distintos patrones para repartir el trabajo. En uno, un [[supervisor-agent|agente supervisor]] (supervisor agent) hace la orquestación: divide la tarea, se la reparte a los demás y junta los resultados. También se llama orquestador (orchestrator).[^workflow-for-orchestration] La tabla lo compara con otros cuatro.',
            en: 'There are different patterns for sharing out the work. In one, a [[supervisor-agent|supervisor agent]] (agente supervisor) does the orchestration: it splits the task, hands the parts to the others and puts the results together. It is also called an orchestrator (orquestador).[^workflow-for-orchestration] The table compares it with four more.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Cinco patrones para repartir el trabajo entre agentes',
            en: 'Five patterns for sharing work among agents',
          },
          columns: [
            { es: 'Patrón', en: 'Pattern' },
            { es: 'Cómo funciona', en: 'How it works' },
            { es: 'En la empresa de Efraín', en: 'At Efraín’s company' },
          ],
          rows: [
            [
              { es: 'Supervisor', en: 'Supervisor' },
              {
                es: 'Uno reparte la tarea y junta los resultados.',
                en: 'One hands out the task and puts the results together.',
              },
              {
                es: 'Le pide la ruta a un agente y los papeles a otro, y arma el plan.',
                en: 'It asks one agent for the route and another for the papers, and builds the plan.',
              },
            ],
            [
              {
                es: 'Secuencia (pipeline)',
                en: 'Sequence, or pipeline (secuencia)',
              },
              {
                es: 'Cada uno sigue donde terminó el anterior.[^agentic-ai-lens-agentperf05-bp02]',
                en: 'Each one starts where the last one finished.[^agentic-ai-lens-agentperf05-bp02]',
              },
              {
                es: 'Uno lee la factura, otro llena el formulario y otro lo revisa.',
                en: 'One reads the invoice, another fills out the form and another checks it.',
              },
            ],
            [
              { es: 'En paralelo (parallel)', en: 'Parallel (en paralelo)' },
              {
                es: 'Trabajan a la vez en partes que no dependen unas de otras.[^workflow-for-parallelization]',
                en: 'They work at the same time on parts that don’t depend on each other.[^workflow-for-parallelization]',
              },
              {
                es: 'Tres agentes revisan a la vez los papeles de tres camiones.',
                en: 'Three agents check the papers of three trucks at once.',
              },
            ],
            [
              { es: 'Enrutamiento (routing)', en: 'Routing (enrutamiento)' },
              {
                es: 'Uno clasifica lo que llega y lo pasa al especialista.[^workflow-for-routing]',
                en: 'One sorts what comes in and passes it to the specialist.[^workflow-for-routing]',
              },
              {
                es: 'Un aviso de vía cerrada va a un agente y una carta de aduana, a otro.',
                en: 'A road closure notice goes to one agent and a customs letter to another.',
              },
            ],
            [
              {
                es: 'Entre pares o enjambre (swarm)',
                en: 'Peers, or swarm (enjambre)',
              },
              {
                es: 'Se pasan el trabajo entre ellos y nadie dirige.[^multi-agent-patterns][^agentic-ai-lens-definitions]',
                en: 'They hand work to each other, and nobody directs.[^multi-agent-patterns][^agentic-ai-lens-definitions]',
              },
              {
                es: 'El de rutas nota que falta un permiso y le pasa el caso al de aduana.',
                en: 'The route agent notices a missing permit and passes the case to the customs one.',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'En un enjambre, los agentes también pueden explorar por su cuenta el mismo problema y compartir lo que encuentran.[^agentic-ai-lens-definitions] Para colaborar, los agentes se pasan información. Estas son cuatro formas de hacerlo, y un mismo sistema puede usar más de una:',
            en: 'In a swarm, agents can also explore the same problem on their own and share what they find.[^agentic-ai-lens-definitions] To work together, agents pass information to each other. Here are four ways to do it, and one system can use more than one:',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: '**Por medio del supervisor.** Cada agente le entrega su resultado, y él se lo da a quien lo necesita.[^agentic-ai-lens-definitions]',
              en: '**Through the supervisor.** Each agent hands in its result, and the supervisor gives it to whoever needs it.[^agentic-ai-lens-definitions]',
            },
            {
              es: '**Con mensajes en una cola (message queue).** Un agente deja un mensaje y otro lo lee cuando está libre.[^multi-agent-collaboration]',
              en: '**With messages in a queue (cola de mensajes).** One agent leaves a message and another reads it when it is free.[^multi-agent-collaboration]',
            },
            {
              es: '**Con una memoria compartida (shared memory).** Todos leen y escriben en el mismo lugar.[^multi-agent-collaboration]',
              en: '**With a shared memory (memoria compartida).** They all read and write in the same place.[^multi-agent-collaboration]',
            },
            {
              es: '**Con un protocolo entre agentes, como A2A (Agent2Agent).** Sirve incluso si el otro agente es de otra empresa. Por medio de MCP, el agente de Efraín usaría la herramienta de la cámara fría. Por medio de A2A, acordaría una hora con el agente de la naviera.[^a2a-and-mcp]',
              en: '**With a protocol between agents, such as A2A (Agent2Agent).** It works even if the other agent belongs to another company. Through MCP, Efraín’s agent would use the cold room tool. Through A2A, it would agree on a time with the shipping line’s agent.[^a2a-and-mcp]',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Cada agente hace sus propias solicitudes al modelo, así que más agentes gastan más tokens y tienen más puntos donde algo puede fallar.[^agentic-ai-lens-agentperf05-bp02] Por eso conviene empezar con uno y darle las herramientas que le falten.[^multi-agent-patterns] Efraín dejó el informe como flujo de trabajo y le confió las vías cerradas a su agente, que pregunta antes de gastar. Para la aduana creó un segundo agente, con instrucciones y herramientas propias.',
            en: 'Each agent makes its own requests to the model, so more agents use more tokens and have more places where something can fail.[^agentic-ai-lens-agentperf05-bp02] That is why it makes sense to start with one and give it the tools it lacks.[^multi-agent-patterns] Efraín kept the report as a workflow and left closed roads to his agent, which asks before it spends. For customs he set up a second agent, with instructions and tools of its own.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-second-agent',
            type: 'single',
            objective: 'choose-between-fixed-workflow',
            prompt: {
              es: 'El agente de una papelería contesta dudas y consulta el inventario. Hace bien su trabajo, y sus instrucciones caben en media página. Ahora también debe decir los precios, que están en otro sistema. ¿Qué conviene probar primero?',
              en: 'A stationery store’s agent answers questions and checks the inventory. It does its job well, and its instructions fit on half a page. Now it also has to give prices, which are in another system. What should the store try first?',
            },
            options: [
              {
                id: 'one-more-tool',
                text: {
                  es: 'Darle a ese agente una herramienta que consulte los precios en el otro sistema.',
                  en: 'Giving that agent a tool that looks up the prices in the other system.',
                },
                correct: true,
                why: {
                  es: 'Leer un precio es un solo paso, sin nada que razonar. Una herramienta lo resuelve sin sumar otro agente que llame al modelo.',
                  en: 'Reading a price is a single step with nothing to reason about. A tool handles it without adding another agent that calls the model.',
                },
              },
              {
                id: 'price-agent',
                text: {
                  es: 'Crear un segundo agente que se ocupe solo de los precios.',
                  en: 'Creating a second agent that takes care of prices only.',
                },
                correct: false,
                why: {
                  es: 'Gastaría solicitudes al modelo en una simple consulta. Otro agente tiene sentido cuando un trabajo pide su propio criterio y sus propias instrucciones.',
                  en: 'It would spend requests to the model on a plain lookup. Another agent makes sense when a job needs judgment and instructions of its own.',
                },
              },
              {
                id: 'add-supervisor',
                text: {
                  es: 'Poner un agente supervisor que reparta las preguntas.',
                  en: 'Adding a supervisor agent that hands out the questions.',
                },
                correct: false,
                why: {
                  es: 'Un supervisor coordina a varios agentes. Aquí hay uno solo, y hace bien su trabajo.',
                  en: 'A supervisor coordinates several agents. Here there is only one, and it does its job well.',
                },
              },
              {
                id: 'more-laps',
                text: {
                  es: 'Subir su límite de pasos para que encuentre los precios.',
                  en: 'Raising its step limit so that it finds the prices.',
                },
                correct: false,
                why: {
                  es: 'Con más vueltas sigue sin tener dónde consultarlos. Hasta podría inventar un precio.',
                  en: 'With more rounds it still has nowhere to look them up. It might even make up a price.',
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
      es: 'Un agente de IA elige un paso, usa una herramienta, lee el resultado y vuelve a elegir, hasta cumplir la meta o llegar a un límite.',
      en: 'An AI agent chooses a step, uses a tool, reads the result and chooses again, until it reaches the goal or a limit.',
    },
    {
      es: 'Lo que tiene mucho riesgo o no se puede deshacer espera la aprobación de una persona. Ponga ese límite fuera del modelo.',
      en: 'What carries high risk or can’t be undone waits for a person’s approval. Put that limit outside the model.',
    },
    {
      es: 'El modelo pide la herramienta, y la aplicación la ejecuta o se la pide a un servidor MCP. MCP es un estándar abierto para conectar aplicaciones de IA con herramientas y datos, y A2A conecta agentes entre sí.',
      en: 'The model asks for the tool, and the application runs it or asks an MCP server to run it. MCP is an open standard for connecting AI applications to tools and data, and A2A connects agents to each other.',
    },
    {
      es: 'Si los pasos son siempre los mismos, use un flujo de trabajo. Un agente conviene cuando el camino depende de lo que va apareciendo y nadie puede escribir los pasos de antemano.',
      en: 'If the steps are always the same, use a workflow. An agent fits when the path depends on what turns up and nobody can write the steps down beforehand.',
    },
    {
      es: 'La memoria a corto plazo guarda lo de una conversación o un caso. La de largo plazo guarda lo que servirá más adelante.',
      en: 'Short-term memory keeps what belongs to one conversation or case. Long-term memory keeps what will be useful later.',
    },
    {
      es: 'Varios agentes pueden trabajar con un supervisor, en secuencia, en paralelo, por enrutamiento o entre pares. Empiece con uno y sume otro cuando un trabajo pida sus propias instrucciones.',
      en: 'Several agents can work with a supervisor, in sequence, in parallel, through routing or as peers. Start with one, and add another when a job needs instructions of its own.',
    },
  ],
  terms: [
    {
      id: 'ai-agent',
      term: { es: 'agente de IA', en: 'AI agent' },
      definition: {
        es: 'Sistema que usa un modelo para elegir el siguiente paso, usa herramientas y lee el resultado hasta cumplir una meta.',
        en: 'A system that uses a model to choose the next step, uses tools and reads the result until it reaches a goal.',
      },
    },
    {
      id: 'human-in-the-loop',
      term: { es: 'persona en el proceso', en: 'human in the loop' },
      definition: {
        es: 'Persona que recibe avisos, revisa o aprueba en puntos definidos del trabajo de un sistema de IA.',
        en: 'A person who gets notices, reviews or approves at set points in the work of an AI system.',
      },
    },
    {
      id: 'step-limit',
      term: { es: 'límite de pasos', en: 'step limit' },
      definition: {
        es: 'Número máximo de vueltas que puede dar un agente antes de detenerse.',
        en: 'The most rounds an agent may take before it stops.',
      },
    },
    {
      id: 'tool-use',
      term: { es: 'uso de herramientas', en: 'tool use' },
      definition: {
        es: 'El modelo pide usar una herramienta, y la aplicación la ejecuta, o se la pide a un servidor MCP, y le devuelve el resultado.',
        en: 'The model asks to use a tool, and the application runs it, or asks an MCP server to run it, and returns the result.',
      },
    },
    {
      id: 'model-context-protocol',
      term: {
        es: 'Model Context Protocol (MCP)',
        en: 'Model Context Protocol (MCP)',
      },
      definition: {
        es: 'Estándar abierto para conectar aplicaciones de IA con herramientas, datos y otros sistemas, siempre de la misma forma. No es un modelo ni un agente.',
        en: 'An open standard for connecting AI applications to tools, data and other systems in one common way. It is not a model or an agent.',
      },
    },
    {
      id: 'workflow',
      term: { es: 'flujo de trabajo', en: 'workflow' },
      definition: {
        es: 'Pasos fijos que se siguen siempre en el mismo orden.',
        en: 'Fixed steps that always follow the same order.',
      },
    },
    {
      id: 'orchestration',
      term: { es: 'orquestación', en: 'orchestration' },
      definition: {
        es: 'Decidir el orden de los pasos, las condiciones para pasar de uno a otro y qué hacer si uno falla. Puede dejarla hecha una persona o hacerla un modelo mientras trabaja. Con varios agentes, también es coordinar qué hace cada uno.',
        en: 'Deciding the order of the steps, the conditions for moving from one to the next and what to do if one fails. A person can do it in advance, or a model can do it as it works. With several agents, it is also coordinating what each one does.',
      },
    },
    {
      id: 'memory-management',
      term: { es: 'administración de la memoria', en: 'memory management' },
      definition: {
        es: 'Decidir qué guarda un agente, dónde, por cuánto tiempo y cuándo deja de usarlo.',
        en: 'Deciding what an agent keeps, where, for how long and when it stops using it.',
      },
    },
    {
      id: 'multi-agent-system',
      term: { es: 'sistema de múltiples agentes', en: 'multi-agent system' },
      definition: {
        es: 'Varios agentes especializados que colaboran en una tarea.',
        en: 'Several specialized agents that work together on a task.',
      },
    },
    {
      id: 'supervisor-agent',
      term: { es: 'agente supervisor', en: 'supervisor agent' },
      definition: {
        es: 'Agente que divide una tarea, la reparte entre otros agentes y junta los resultados. También se llama orquestador.',
        en: 'An agent that splits a task, hands the parts to other agents and puts the results together. It is also called an orchestrator.',
      },
    },
  ],

  practice: [
    {
      id: 'practice-sold-out',
      type: 'single',
      objective: 'tell-assistant-answers-apart',
      prompt: {
        es: 'Olga repara guitarras, y su agente busca un puente nuevo para la guitarra de un cliente. La herramienta del proveedor responde: «Agotado hasta el lunes». ¿Qué hace un agente con esa respuesta?',
        en: 'Olga repairs guitars, and her agent is looking for a new bridge for a customer’s guitar. The supplier’s tool answers: “Sold out until Monday.” What does an agent do with that answer?',
      },
      hint: {
        es: 'Piense en lo que ocurre al final de cada vuelta.',
        en: 'Think about what happens at the end of each round.',
      },
      options: [
        {
          id: 'choose-again',
          text: {
            es: 'La tiene en cuenta para elegir el paso siguiente, como probar con otro proveedor.',
            en: 'It takes it into account to choose the next step, such as trying another supplier.',
          },
          correct: true,
          why: {
            es: 'El resultado se suma al contexto, y el modelo decide con ese dato nuevo. También podría preguntarle a Olga si el cliente espera hasta el lunes.',
            en: 'The result is added to the context, and the model decides with that new fact. It could also ask Olga whether the customer can wait until Monday.',
          },
        },
        {
          id: 'stop-failed',
          text: {
            es: 'Termina el trabajo, porque un paso sin éxito significa que la meta no se puede cumplir.',
            en: 'It ends the job, because a step without success means that the goal can’t be reached.',
          },
          correct: false,
          why: {
            es: 'La meta sigue en pie. Un resultado malo también es información para elegir otro camino.',
            en: 'The goal still stands. A bad result is also information for choosing another path.',
          },
        },
        {
          id: 'original-list',
          text: {
            es: 'Sigue con el paso dos de la lista que escribió al empezar, diga lo que diga el proveedor.',
            en: 'It goes on to step two of the list it wrote at the start, whatever the supplier says.',
          },
          correct: false,
          why: {
            es: 'Eso haría un flujo de trabajo fijo. Un agente vuelve a decidir con cada resultado.',
            en: 'A fixed workflow would do that. An agent decides again with each result.',
          },
        },
        {
          id: 'hand-back',
          text: {
            es: 'Se la muestra a Olga con una lista de consejos y espera a que ella busque el puente.',
            en: 'It shows it to Olga with a list of tips and waits for her to find the bridge.',
          },
          correct: false,
          why: {
            es: 'Así trabaja un asistente que solo responde. Olga se quedaría con todo el trabajo por hacer.',
            en: 'That is how an assistant that only answers works. Olga would be left with all the work.',
          },
        },
      ],
    },
    {
      id: 'practice-choir-room',
      type: 'single',
      objective: 'explain-model-does-tool',
      prompt: {
        es: 'Patricio dirige un coro, y su agente debía apartar un salón. En el registro se lee la respuesta del modelo: «Herramienta: apartar salón. Viernes, 19:00». Los datos son correctos. Después no aparece nada, ni un resultado ni un error, y el salón sigue libre. ¿Dónde conviene buscar primero la falla?',
        en: 'Patricio runs a choir, and his agent was supposed to reserve a room. The record shows the model’s answer: “Tool: reserve room. Friday, 19:00.” The details are right. After that there is nothing, neither a result nor an error, and the room is still free. Where should he look for the fault first?',
      },
      hint: {
        es: 'El modelo ya hizo su parte. ¿A quién le tocaba seguir?',
        en: 'The model has done its part. Whose turn was it?',
      },
      options: [
        {
          id: 'application',
          text: {
            es: 'En la aplicación, que tenía que ejecutar la herramienta y devolver un resultado',
            en: 'In the application, which had to run the tool and return a result',
          },
          correct: true,
          why: {
            es: 'El modelo eligió bien y escribió los datos. Después de eso, el registro tendría que mostrar un resultado o un error, y no muestra ninguno.',
            en: 'The model chose well and wrote the details. After that, the record should show a result or an error, and it shows neither.',
          },
        },
        {
          id: 'model-website',
          text: {
            es: 'En el modelo, que tenía que entrar al sitio del salón',
            en: 'In the model, which had to go to the room’s website',
          },
          correct: false,
          why: {
            es: 'El modelo no entra a sitios. Su trabajo terminaba al pedir la herramienta con los datos correctos.',
            en: 'The model doesn’t visit websites. Its job ended when it asked for the tool with the right details.',
          },
        },
        {
          id: 'goal-wording',
          text: {
            es: 'En la meta, que tenía que nombrar la herramienta exacta',
            en: 'In the goal, which had to name the exact tool',
          },
          correct: false,
          why: {
            es: 'La meta dice qué se quiere lograr. Elegir la herramienta le toca al modelo, y aquí eligió bien.',
            en: 'The goal says what you want to achieve. Choosing the tool is up to the model, and here it chose well.',
          },
        },
        {
          id: 'long-term-memory',
          text: {
            es: 'En la memoria a largo plazo, que tenía que guardar el salón',
            en: 'In long-term memory, which had to store the room',
          },
          correct: false,
          why: {
            es: 'Esa memoria guarda datos para otros casos. Anotar «viernes, 19:00» no aparta ningún salón.',
            en: 'That memory keeps facts for other cases. Writing down “Friday, 19:00” doesn’t reserve a room.',
          },
        },
      ],
    },
    {
      id: 'practice-optical-stock',
      type: 'single',
      objective: 'explain-model-does-tool',
      prompt: {
        es: 'Una cadena de ópticas usa tres aplicaciones de IA, hechas por empresas distintas. Las tres admiten MCP y necesitan consultar el mismo inventario, que cambia cada hora. La cadena no quiere programar tres conexiones diferentes. ¿Qué le conviene?',
        en: 'A chain of eyeglass stores uses three AI applications made by different companies. All three support MCP and need to check the same inventory, which changes every hour. The chain doesn’t want to build three different connections. What should it do?',
      },
      hint: {
        es: 'Busque una sola conexión que entiendan las tres aplicaciones.',
        en: 'Look for one connection that all three applications understand.',
      },
      options: [
        {
          id: 'one-server',
          text: {
            es: 'Ofrecer el inventario por medio de un servidor MCP',
            en: 'Offer the inventory through an MCP server',
          },
          correct: true,
          why: {
            es: 'Las tres se conectan al mismo servidor de la misma forma. Si mañana llega una cuarta que admita MCP, la conexión ya está hecha.',
            en: 'All three connect to the same server in the same way. If a fourth one that supports MCP comes along, the connection is already there.',
          },
        },
        {
          id: 'same-model',
          text: {
            es: 'Pedir que las tres aplicaciones usen el mismo modelo',
            en: 'Ask for all three applications to use the same model',
          },
          correct: false,
          why: {
            es: 'El modelo no trae el inventario consigo. Cada aplicación seguiría necesitando una conexión para consultarlo.',
            en: 'The model doesn’t come with the inventory inside. Each application would still need a connection to look it up.',
          },
        },
        {
          id: 'server-each',
          text: {
            es: 'Programar un servidor MCP distinto para cada aplicación',
            en: 'Build a different MCP server for each application',
          },
          correct: false,
          why: {
            es: 'Sería hacer tres veces el mismo trabajo. El estándar permite que las tres aplicaciones usen un solo servidor.',
            en: 'That would be doing the same work three times. The standard lets all three applications use a single server.',
          },
        },
        {
          id: 'copy-stock',
          text: {
            es: 'Copiar el inventario en el prompt de cada aplicación',
            en: 'Copy the inventory into the prompt of each application',
          },
          correct: false,
          why: {
            es: 'La copia quedaría vieja en una hora, y el inventario entero se pagaría como tokens de entrada en cada solicitud.',
            en: 'The copy would be out of date in an hour, and the whole inventory would be billed as input tokens in every request.',
          },
        },
      ],
    },
    {
      id: 'practice-juice-stands',
      type: 'single',
      objective: 'choose-between-fixed-workflow',
      prompt: {
        es: 'Rashid tiene dos puestos de jugos. Cada noche quiere sumar las ventas de los dos, anotarlas en una hoja y enviársela a su contadora. Un vendedor le ofrece un agente. ¿Qué le conviene a Rashid?',
        en: 'Rashid has two juice stands. Every night he wants to add up the sales of both, enter them in a sheet and send it to his accountant. A salesperson offers him an agent. What suits Rashid best?',
      },
      hint: {
        es: 'Pregúntese si los pasos de mañana serán distintos de los de hoy.',
        en: 'Ask yourself whether tomorrow’s steps will differ from today’s.',
      },
      options: [
        {
          id: 'fixed-workflow',
          text: {
            es: 'Un flujo de trabajo, porque los pasos son iguales todas las noches',
            en: 'A workflow, because the steps are the same every night',
          },
          correct: true,
          why: {
            es: 'Se pueden escribir una sola vez y seguir siempre. No hay nada que decidir sobre la marcha.',
            en: 'They can be written down once and always followed. There is nothing to decide along the way.',
          },
        },
        {
          id: 'several-steps',
          text: {
            es: 'Un agente, porque el trabajo tiene varios pasos en lugar de uno solo',
            en: 'An agent, because the job has several steps instead of a single one',
          },
          correct: false,
          why: {
            es: 'Un flujo de trabajo también puede tener muchos pasos. Un agente hace falta cuando esos pasos cambian según lo que aparece.',
            en: 'A workflow can have many steps too. You need an agent when those steps change with what turns up.',
          },
        },
        {
          id: 'more-exact',
          text: {
            es: 'Un agente, porque un modelo suma las ventas con menos errores que un programa',
            en: 'An agent, because a model adds up sales with fewer errors than a program does',
          },
          correct: false,
          why: {
            es: 'Es al revés. Un programa suma siempre igual, y un modelo puede escribir un total equivocado.',
            en: 'It is the other way around. A program adds the same way every time, and a model can write down a wrong total.',
          },
        },
        {
          id: 'one-per-stand',
          text: {
            es: 'Dos agentes, uno por cada puesto, para repartir el trabajo por igual',
            en: 'Two agents, one for each stand, to share the work equally',
          },
          correct: false,
          why: {
            es: 'Los dos harían la misma suma con las mismas reglas. Pagaría más tokens por un trabajo que no necesita ninguno.',
            en: 'Both would do the same sum with the same rules. He would pay for more tokens on a job that needs none.',
          },
        },
      ],
    },
    {
      id: 'practice-magazine',
      type: 'single',
      objective: 'recognize-multi-agent-patterns',
      prompt: {
        es: 'Una revista convierte entrevistas en artículos con tres agentes. El primero ordena las notas de la entrevista. El segundo escribe el artículo a partir de ese orden. El tercero corrige lo que escribió el segundo. ¿Qué patrón es?',
        en: 'A magazine turns interviews into articles with three agents. The first puts the interview notes in order. The second writes the article from that order. The third corrects what the second wrote. Which pattern is this?',
      },
      hint: {
        es: '¿Puede empezar el tercero antes de que termine el segundo?',
        en: 'Can the third one start before the second one finishes?',
      },
      options: [
        {
          id: 'sequence',
          text: {
            es: 'Secuencia, porque cada agente sigue donde quedó el anterior',
            en: 'Sequence, because each agent picks up where the last one left off',
          },
          correct: true,
          why: {
            es: 'El corrector necesita el artículo, y el artículo necesita las notas en orden. Por eso van uno tras otro.',
            en: 'The corrector needs the article, and the article needs the notes in order. So they go one after another.',
          },
        },
        {
          id: 'parallel',
          text: {
            es: 'En paralelo, porque los tres trabajan en el mismo artículo',
            en: 'Parallel, because all three work on the same article',
          },
          correct: false,
          why: {
            es: 'En paralelo trabajarían a la vez, en partes que no dependen unas de otras. Aquí cada parte espera a la anterior.',
            en: 'In parallel they would work at the same time, on parts that don’t depend on each other. Here each part waits for the one before.',
          },
        },
        {
          id: 'routing',
          text: {
            es: 'Enrutamiento, porque cada entrevista va a un especialista',
            en: 'Routing, because each interview goes through a specialist',
          },
          correct: false,
          why: {
            es: 'En el enrutamiento, un agente elige a cuál de los especialistas le toca cada caso. Aquí todas las entrevistas pasan por los tres.',
            en: 'In routing, one agent picks which specialist gets each case. Here every interview goes through all three.',
          },
        },
        {
          id: 'supervisor',
          text: {
            es: 'Supervisor, porque el tercero corrige a otro agente',
            en: 'Supervisor, because the third one corrects another agent',
          },
          correct: false,
          why: {
            es: 'El tercero solo corrige. Un supervisor reparte las tareas al principio y junta los resultados al final.',
            en: 'The third one only corrects. A supervisor hands out the tasks at the start and puts the results together at the end.',
          },
        },
      ],
    },
    {
      id: 'practice-campsite',
      type: 'multiple',
      objective: 'decide-actions-agent-need',
      prompt: {
        es: 'Susana administra un camping y va a usar un agente. Estas son cinco de las acciones que podrá hacer. ¿Qué dos deben esperar la aprobación de Susana, por su riesgo o porque no se pueden deshacer? Elija dos.',
        en: 'Susana runs a campground and is about to use an agent. These are five of the things it will be able to do. Which two should wait for Susana’s approval, because of their risk or because they can’t be undone? Choose two.',
      },
      hint: {
        es: 'Imagine que el agente se equivoca en cada una y piense cuánto costaría arreglarlo.',
        en: 'Imagine the agent getting each one wrong, and think what it would take to fix it.',
      },
      options: [
        {
          id: 'refund',
          text: {
            es: 'Devolverle 90 dólares a un huésped',
            en: 'Giving a guest $90 back',
          },
          correct: true,
          why: {
            es: 'Es dinero que sale de la cuenta, y recuperarlo depende de que el huésped acepte.',
            en: 'It is money leaving the account, and getting it back depends on the guest agreeing.',
          },
        },
        {
          id: 'delete-records',
          text: {
            es: 'Borrar las reservas del año pasado, que no tienen copia',
            en: 'Deleting last year’s bookings, which have no backup',
          },
          correct: true,
          why: {
            es: 'Sin una copia, un error no tiene arreglo. Es el caso más claro para preguntar antes.',
            en: 'With no backup, a mistake can’t be fixed. It is the clearest case for asking first.',
          },
        },
        {
          id: 'forecast',
          text: {
            es: 'Consultar el pronóstico del tiempo para el sábado',
            en: 'Looking up Saturday’s weather forecast',
          },
          correct: false,
          why: {
            es: 'Leer un dato no cambia nada. Si el agente lo consulta mal, puede volver a consultarlo.',
            en: 'Reading a fact changes nothing. If the agent looks up the wrong one, it can look again.',
          },
        },
        {
          id: 'sort-arrivals',
          text: {
            es: 'Ordenar la lista de hoy por hora de llegada',
            en: 'Sorting today’s list by arrival time',
          },
          correct: false,
          why: {
            es: 'La lista conserva los mismos datos y se puede volver a ordenar. El agente puede hacerlo solo.',
            en: 'The list keeps the same data and can be sorted again. The agent can do it alone.',
          },
        },
        {
          id: 'draft-reply',
          text: {
            es: 'Guardar el borrador de un correo que enviará Susana',
            en: 'Saving the draft of an email that Susana will send',
          },
          correct: false,
          why: {
            es: 'Nadie lo recibe hasta que ella lo envíe. Pedirle permiso para cada borrador solo la haría perder tiempo.',
            en: 'Nobody gets it until she sends it. Asking her permission for every draft would only waste her time.',
          },
        },
      ],
    },
  ],

  quiz: [
    {
      id: 'quiz-broken-windshield',
      type: 'single',
      objective: 'tell-assistant-answers-apart',
      prompt: {
        es: 'Una aseguradora de autos presenta su «agente». En la demostración, una clienta cuenta que se le rompió el parabrisas. El programa le explica muy bien qué formulario llenar y a qué taller llamar, y ahí termina. ¿Qué tendría que hacer para ser un agente?',
        en: 'A car insurance company presents its “agent”. In the demonstration, a customer says her windshield is broken. The program explains very clearly which form to fill out and which repair shop to call, and stops there. What would it have to do to be an agent?',
      },
      options: [
        {
          id: 'use-and-decide',
          text: {
            es: 'Usar herramientas para avanzar el caso y decidir según lo que respondan',
            en: 'Use tools to move the case along and decide from what they return',
          },
          correct: true,
          why: {
            es: 'Por ejemplo, abrir el reclamo, pedir una cita y, si el taller está lleno, buscar otro. Hoy todo ese trabajo lo hace la clienta.',
            en: 'For example, open the claim, ask for an appointment and, if the repair shop is booked up, look for another. Today the customer does all of that work.',
          },
        },
        {
          id: 'own-documents',
          text: {
            es: 'Consultar las pólizas de la empresa para que sus respuestas sean exactas',
            en: 'Look things up in the company’s policies so that its answers are exact',
          },
          correct: false,
          why: {
            es: 'Daría una respuesta mejor, y la clienta seguiría con el formulario y la llamada por delante.',
            en: 'It would give a better answer, and the customer would still have the form and the phone call ahead of her.',
          },
        },
        {
          id: 'larger-model',
          text: {
            es: 'Usar un modelo más grande que entienda mejor lo que cuenta la clienta',
            en: 'Use a larger model that better understands what the customer says',
          },
          correct: false,
          why: {
            es: 'El programa ya la entendió. El tamaño del modelo no le da con qué actuar en otros sistemas.',
            en: 'The program already understood her. The size of the model gives it no way to act in other systems.',
          },
        },
        {
          id: 'remember-chat',
          text: {
            es: 'Recordar la conversación para no volver a pedirle los mismos datos',
            en: 'Remember the conversation so that it doesn’t ask for the same details again',
          },
          correct: false,
          why: {
            es: 'Muchos asistentes que solo responden hacen eso. El parabrisas sigue roto y nadie abrió el reclamo.',
            en: 'Many assistants that only answer do that. The windshield is still broken and nobody has opened the claim.',
          },
        },
      ],
    },
    {
      id: 'quiz-fifty-dollar-rule',
      type: 'single',
      objective: 'decide-actions-agent-need',
      prompt: {
        es: 'Una zapatería escribió en el prompt de su agente: «No devuelva más de 50 dólares sin preguntar». Ayer el agente devolvió 200 dólares sin preguntar. ¿Qué cambio habría detenido esa devolución?',
        en: 'A shoe store wrote in its agent’s prompt: “Don’t refund more than $50 without asking.” Yesterday the agent refunded $200 without asking. Which change would have stopped that refund?',
      },
      options: [
        {
          id: 'app-check',
          text: {
            es: 'Que la aplicación frene toda devolución mayor de 50 dólares hasta que alguien la apruebe',
            en: 'Having the application hold any refund over $50 until somebody approves it',
          },
          correct: true,
          why: {
            es: 'La aplicación revisa el monto antes de ejecutar la herramienta. Aunque el modelo pida los 200 dólares, el dinero no sale.',
            en: 'The application checks the amount before it runs the tool. Even if the model asks for the $200, the money doesn’t go out.',
          },
        },
        {
          id: 'capital-letters',
          text: {
            es: 'Que el prompt repita la regla en mayúsculas, al principio y al final de las instrucciones',
            en: 'Having the prompt repeat the rule in capital letters, at the start and the end of the instructions',
          },
          correct: false,
          why: {
            es: 'Puede ayudar a que el modelo la siga más veces. Sigue siendo algo que la zapatería le pide al modelo, y nada frena el dinero si no lo cumple.',
            en: 'It may help the model follow it more often. It is still something the store asks of the model, and nothing holds the money if it doesn’t comply.',
          },
        },
        {
          id: 'fewer-laps',
          text: {
            es: 'Que el agente tenga un límite de pasos más bajo y termine antes cada caso',
            en: 'Giving the agent a lower step limit, so that it finishes each case sooner',
          },
          correct: false,
          why: {
            es: 'El límite de pasos cuenta vueltas y no mira montos. Una sola vuelta alcanza para devolver 200 dólares.',
            en: 'The step limit counts rounds and doesn’t look at amounts. A single round is enough to refund $200.',
          },
        },
        {
          id: 'stored-rule',
          text: {
            es: 'Que la regla quede guardada en la memoria a largo plazo, para que no la olvide',
            en: 'Keeping the rule in long-term memory, so that the agent doesn’t forget it',
          },
          correct: false,
          why: {
            es: 'La regla ya estaba en el prompt. Traerla desde la memoria la pone en el mismo lugar, y el modelo puede no seguirla.',
            en: 'The rule was already in the prompt. Bringing it back from memory puts it in the same place, and the model may not follow it.',
          },
        },
      ],
    },
    {
      id: 'quiz-lost-letter',
      type: 'single',
      objective: 'decide-actions-agent-need',
      prompt: {
        es: 'El agente de un archivo histórico busca una carta que nunca se digitalizó. Prueba un nombre, no encuentra nada y prueba otro. Tres horas después sigue igual, y solo ha gastado tokens. ¿Qué conviene agregarle?',
        en: 'A historical archive’s agent is looking for a letter that was never scanned. It tries one name, finds nothing and tries another. Three hours later it is still at it, and the only thing it has spent is tokens. What should the archive add?',
      },
      options: [
        {
          id: 'max-laps',
          text: {
            es: 'Un máximo de vueltas, para detenerse y pasarle el caso a una persona',
            en: 'A maximum number of rounds, so that it stops and hands the case to a person',
          },
          correct: true,
          why: {
            es: 'El agente no tiene cómo saber que la carta no está. El límite corta la búsqueda, y una persona decide si vale la pena ir a las cajas.',
            en: 'The agent has no way to know that the letter isn’t there. The limit ends the search, and a person decides whether to go through the boxes.',
          },
        },
        {
          id: 'approve-searches',
          text: {
            es: 'La aprobación de una persona antes de cada una de las búsquedas',
            en: 'A person’s approval before each one of the searches',
          },
          correct: false,
          why: {
            es: 'Buscar no cambia nada y se puede repetir sin riesgo. Alguien tendría que aprobar cientos de consultas inofensivas.',
            en: 'Searching changes nothing and can be repeated safely. Somebody would have to approve hundreds of harmless lookups.',
          },
        },
        {
          id: 'parallel-agents',
          text: {
            es: 'Otros dos agentes que prueben más nombres al mismo tiempo',
            en: 'Two other agents to try more names at the same time',
          },
          correct: false,
          why: {
            es: 'Tres agentes tampoco encuentran lo que no está digitalizado. Gastarían cerca del triple en las mismas horas.',
            en: 'Three agents can’t find what was never scanned either. They would spend about three times as much in the same hours.',
          },
        },
        {
          id: 'spending-cap',
          text: {
            es: 'Un límite de dinero para las compras que puede hacer sin preguntar',
            en: 'A money limit on the purchases it can make without asking',
          },
          correct: false,
          why: {
            es: 'Ese límite frena compras, y aquí no hubo ninguna. Lo que creció fue el número de vueltas.',
            en: 'That limit holds back purchases, and there were none here. What kept growing was the number of rounds.',
          },
        },
      ],
    },
    {
      id: 'quiz-mcp-notes',
      type: 'multiple',
      objective: 'explain-model-does-tool',
      prompt: {
        es: 'Una cooperativa de taxis quiere que su agente consulte los viajes y el tránsito por medio de MCP. Después de una charla, el equipo revisa sus apuntes. ¿Qué dos son correctos? Elija dos.',
        en: 'A taxi cooperative wants its agent to look up trips and traffic through MCP. After a talk, the team goes over its notes. Which two are right? Choose two.',
      },
      options: [
        {
          id: 'open-standard',
          text: {
            es: '«MCP es un estándar abierto que conecta aplicaciones de IA con sistemas externos».',
            en: '“MCP is an open standard that connects AI applications to outside systems.”',
          },
          correct: true,
          why: {
            es: 'El agente se conecta de la misma forma a los viajes y al tránsito, aunque sean sistemas de empresas distintas.',
            en: 'The agent connects in the same way to the trips and to the traffic, even if the systems belong to different companies.',
          },
        },
        {
          id: 'what-servers-offer',
          text: {
            es: '«Un servidor MCP puede ofrecer herramientas, y también datos para leer».',
            en: '“An MCP server can offer tools, and also data to read.”',
          },
          correct: true,
          why: {
            es: 'Los datos para leer se llaman recursos. Un servidor también puede ofrecer prompts, que son plantillas ya escritas.',
            en: 'The data to read is called resources. A server can also offer prompts, which are templates written in advance.',
          },
        },
        {
          id: 'mcp-model',
          text: {
            es: '«MCP es el modelo que elige qué herramienta usar en cada vuelta».',
            en: '“MCP is the model that picks which tool to use in each round.”',
          },
          correct: false,
          why: {
            es: 'Elegir le toca al modelo de la aplicación. MCP fija cómo se presentan y cómo se piden las herramientas.',
            en: 'Choosing is up to the application’s model. MCP sets how tools are presented and asked for.',
          },
        },
        {
          id: 'mcp-approves',
          text: {
            es: '«Con MCP ya no hace falta que una persona apruebe los gastos».',
            en: '“With MCP, a person no longer has to approve expenses.”',
          },
          correct: false,
          why: {
            es: 'MCP se ocupa de la conexión. Qué acciones esperan a una persona lo decide la cooperativa.',
            en: 'MCP takes care of the connection. The cooperative decides which actions wait for a person.',
          },
        },
        {
          id: 'mcp-supervisor',
          text: {
            es: '«MCP es el agente que reparte las tareas entre los demás agentes».',
            en: '“MCP is the agent that hands out tasks to the other agents.”',
          },
          correct: false,
          why: {
            es: 'Ese es un agente supervisor. MCP no es un agente y no reparte nada.',
            en: 'That is a supervisor agent. MCP is not an agent and hands out nothing.',
          },
        },
      ],
    },
    {
      id: 'quiz-closed-trail',
      type: 'single',
      objective: 'explain-model-does-tool',
      prompt: {
        es: 'El agente de un parque nacional avisa hoy que un sendero está cerrado por la lluvia. El cierre fue en marzo y duró un día. La memoria del agente es una sola lista con las notas de todos los años, y ahí sigue la que dice «sendero cerrado». ¿Qué cambio evita que se repita?',
        en: 'A national park’s agent warns today that a trail is closed because of rain. The closure was in March and lasted one day. The agent’s memory is a single list with the notes of every year, and the one that says “trail closed” is still there. Which change keeps this from happening again?',
      },
      options: [
        {
          id: 'separate-memory',
          text: {
            es: 'Separar lo de cada caso y dejar de usarlo cuando el caso termina',
            en: 'Separating what belongs to each case and no longer using it when the case ends',
          },
          correct: true,
          why: {
            es: 'El cierre de un día pertenece a la memoria a corto plazo. A la de largo plazo va lo que sirve meses después, como la dificultad del sendero.',
            en: 'A one-day closure belongs in short-term memory. Long-term memory is for what is still useful months later, such as how hard the trail is.',
          },
        },
        {
          id: 'bigger-window',
          text: {
            es: 'Usar un modelo con una ventana de contexto más grande, donde quepa todo',
            en: 'Using a model with a bigger context window, where everything fits',
          },
          correct: false,
          why: {
            es: 'El cierre de marzo seguiría ahí, junto con muchos más datos viejos. El problema es lo que se guarda.',
            en: 'The March closure would still be there, along with many more old facts. The problem is what gets kept.',
          },
        },
        {
          id: 'more-laps',
          text: {
            es: 'Subir el límite de pasos, para que lea la memoria completa antes de avisar',
            en: 'Raising the step limit, so that it reads the whole memory before it warns anyone',
          },
          correct: false,
          why: {
            es: 'Leería el mismo dato viejo en más vueltas. Nada en esa memoria dice que el sendero ya abrió.',
            en: 'It would read the same old fact in more rounds. Nothing in that memory says the trail has reopened.',
          },
        },
        {
          id: 'second-copy',
          text: {
            es: 'Sumar un segundo agente que use una copia de las mismas notas',
            en: 'Adding a second agent that uses a copy of the same notes',
          },
          correct: false,
          why: {
            es: 'Los dos leerían que el sendero está cerrado. Que dos agentes coincidan no vuelve actual un dato viejo.',
            en: 'Both would read that the trail is closed. Two agents agreeing doesn’t make an old fact current.',
          },
        },
      ],
    },
    {
      id: 'quiz-power-company',
      type: 'single',
      objective: 'choose-between-fixed-workflow',
      prompt: {
        es: 'Una empresa eléctrica quiere automatizar cuatro trabajos. Solo tiene presupuesto para un agente, y los demás se harán con flujos de trabajo. ¿Cuál conviene darle al agente?',
        en: 'A power company wants to automate four jobs. It only has the budget for one agent, and the rest will be done with workflows. Which job should go to the agent?',
      },
      options: [
        {
          id: 'find-the-cause',
          text: {
            es: 'Averiguar por qué una casa se quedó sin luz y encargar la reparación',
            en: 'Finding out why a house lost power and arranging the repair',
          },
          correct: true,
          why: {
            es: 'Puede ser una avería en la calle, el medidor o una factura sin pagar. Qué revisar después depende de lo que aparezca primero.',
            en: 'It could be a fault in the street, the meter or an unpaid bill. What to check next depends on what turns up first.',
          },
        },
        {
          id: 'monthly-bill',
          text: {
            es: 'Enviar a cada cliente, el día 5 de cada mes, la factura de su consumo',
            en: 'Sending every customer the bill for what they used, on the 5th of each month',
          },
          correct: false,
          why: {
            es: 'La fecha, los datos y el destino son los mismos todos los meses. Nadie tiene que elegir un camino.',
            en: 'The date, the data and the destination are the same every month. Nobody has to choose a path.',
          },
        },
        {
          id: 'late-fee',
          text: {
            es: 'Sumar un recargo del 2% a las facturas con más de 30 días sin pagar',
            en: 'Adding a 2% charge to bills that have gone unpaid for more than 30 days',
          },
          correct: false,
          why: {
            es: 'Tiene una condición, y esa condición ya está escrita. Un flujo de trabajo la revisa igual con cada factura.',
            en: 'It has a condition, and that condition is already written down. A workflow checks it the same way for every bill.',
          },
        },
        {
          id: 'nightly-copy',
          text: {
            es: 'Copiar cada noche las lecturas de los medidores, convertirlas y guardarlas',
            en: 'Copying the meter readings every night, converting them and storing them',
          },
          correct: false,
          why: {
            es: 'Son tres pasos, siempre en el mismo orden. Tener varios pasos no basta para necesitar un agente.',
            en: 'It is three steps, always in the same order. Having several steps is not enough to need an agent.',
          },
        },
      ],
    },
    {
      id: 'quiz-architects',
      type: 'single',
      objective: 'choose-between-fixed-workflow',
      prompt: {
        es: 'Un solo agente de un estudio de arquitectura revisa contratos, calcula materiales y negocia con proveedores. Los pasos cambian en cada encargo. Su prompt ya reúne cuarenta páginas de reglas de los tres trabajos, y el agente mezcla las de uno con las de otro. Tiene todas las herramientas que necesita. ¿Qué conviene probar?',
        en: 'One agent at an architecture studio checks contracts, works out materials and negotiates with suppliers. The steps change with each commission. Its prompt now holds forty pages of rules for the three jobs, and the agent mixes up the rules of one with those of another. It has all the tools it needs. What should the studio try?',
      },
      options: [
        {
          id: 'three-agents',
          text: {
            es: 'Repartir el trabajo entre tres agentes, cada uno con sus propias reglas',
            en: 'Splitting the work among three agents, each with its own rules',
          },
          correct: true,
          why: {
            es: 'Cada agente recibe solo las reglas de su trabajo y ya no puede mezclarlas. Este es un buen motivo para pagar por más de uno.',
            en: 'Each agent gets only the rules of its own job and can no longer mix them up. This is a good reason to pay for more than one.',
          },
        },
        {
          id: 'fixed-steps',
          text: {
            es: 'Convertir los tres trabajos en un flujo de trabajo con pasos fijos',
            en: 'Turning the three jobs into one workflow with fixed steps',
          },
          correct: false,
          why: {
            es: 'Los pasos cambian en cada encargo, así que nadie puede dejarlos escritos de antemano.',
            en: 'The steps change with each commission, so nobody can write them down in advance.',
          },
        },
        {
          id: 'higher-limit',
          text: {
            es: 'Subir el límite de pasos para que el agente trabaje sin apuro',
            en: 'Raising the step limit so that the agent can take its time',
          },
          correct: false,
          why: {
            es: 'En cada vuelta volvería a leer las mismas cuarenta páginas mezcladas. Gastaría más tokens con la misma confusión.',
            en: 'In each round it would read the same forty mixed pages again. It would use more tokens with the same confusion.',
          },
        },
        {
          id: 'mcp-for-tools',
          text: {
            es: 'Conectar sus herramientas por medio de un servidor MCP para cada una',
            en: 'Connecting its tools through an MCP server for each one',
          },
          correct: false,
          why: {
            es: 'MCP facilita conectar herramientas, y ya las tiene todas. La confusión viene de las instrucciones.',
            en: 'MCP makes it easier to connect tools, and it already has them all. The confusion comes from the instructions.',
          },
        },
      ],
    },
    {
      id: 'quiz-book-fair',
      type: 'single',
      objective: 'recognize-multi-agent-patterns',
      prompt: {
        es: 'Un barrio organiza su feria del libro con cuatro agentes. Uno recibe la meta y la divide: les pide a los otros tres los permisos, las editoriales y los carteles. Cuando los tres responden, arma con todo un solo plan. ¿Qué patrón es?',
        en: 'A neighborhood is organizing its book fair with four agents. One gets the goal and splits it up: it asks the other three for the permits, the publishers and the posters. When all three answer, it makes a single plan out of everything. Which pattern is this?',
      },
      options: [
        {
          id: 'supervisor',
          text: { es: 'Supervisor', en: 'Supervisor' },
          correct: true,
          why: {
            es: 'El primer agente decide qué pedir, a quién, y junta las respuestas. Los otros tres solo hablan con él.',
            en: 'The first agent decides what to ask for and from whom, and puts the answers together. The other three only talk to it.',
          },
        },
        {
          id: 'sequence',
          text: { es: 'Secuencia', en: 'Sequence' },
          correct: false,
          why: {
            es: 'En una secuencia, los carteles empezarían con lo que dejó el de las editoriales. Aquí ninguno de los tres espera a otro.',
            en: 'In a sequence, the posters would start from what the publishers’ agent left. Here none of the three waits for another.',
          },
        },
        {
          id: 'routing',
          text: { es: 'Enrutamiento', en: 'Routing' },
          correct: false,
          why: {
            es: 'El enrutamiento elige un especialista para cada mensaje y se lo pasa. Aquí una misma meta se divide entre tres y después se junta.',
            en: 'Routing picks one specialist for each message and passes it on. Here a single goal is split among three and then put back together.',
          },
        },
        {
          id: 'peers',
          text: { es: 'Entre pares (swarm)', en: 'Peers (swarm)' },
          correct: false,
          why: {
            es: 'Entre pares nadie dirige, y el de permisos le pasaría el trabajo directamente a otro. Aquí todo pasa por el que recibió la meta.',
            en: 'Among peers nobody directs, and the permits agent would hand work straight to another. Here everything goes through the one that got the goal.',
          },
        },
      ],
    },
    {
      id: 'quiz-two-companies',
      type: 'single',
      objective: 'recognize-multi-agent-patterns',
      prompt: {
        es: 'El agente de una editorial y el agente de una imprenta, que son de empresas distintas, tienen que acordar una fecha y seguir juntos el trabajo durante varios días. Ninguna empresa le abre sus sistemas a la otra. ¿Qué está pensado para ese caso?',
        en: 'A publisher’s agent and a printer’s agent, from two different companies, have to agree on a date and follow the job together for several days. Neither company opens its systems to the other. What is designed for that case?',
      },
      options: [
        {
          id: 'agent-protocol',
          text: {
            es: 'Un protocolo entre agentes, como A2A',
            en: 'A protocol between agents, such as A2A',
          },
          correct: true,
          why: {
            es: 'A2A deja que dos agentes conversen y sigan una tarea sin ver cómo trabaja el otro por dentro.[^a2a-and-mcp]',
            en: 'A2A lets two agents talk and follow a task without seeing how the other one works inside.[^a2a-and-mcp]',
          },
        },
        {
          id: 'mcp-agents',
          text: {
            es: 'MCP, el estándar para que los agentes conversen entre sí',
            en: 'MCP, the standard for agents to talk to each other',
          },
          correct: false,
          why: {
            es: 'MCP conecta un agente con sus herramientas y sus datos. Cada empresa puede usarlo por dentro, junto con A2A hacia afuera.',
            en: 'MCP connects an agent to its tools and data. Each company can use it on the inside, along with A2A toward the outside.',
          },
        },
        {
          id: 'shared-memory',
          text: {
            es: 'Una memoria compartida en los sistemas de la editorial',
            en: 'A shared memory in the publisher’s systems',
          },
          correct: false,
          why: {
            es: 'Es una buena forma de comunicarse dentro de una empresa. Aquí la editorial tendría que abrirle sus sistemas a la imprenta.',
            en: 'It is a good way to communicate inside one company. Here the publisher would have to open its systems to the printer.',
          },
        },
        {
          id: 'one-supervisor',
          text: {
            es: 'Un supervisor de la editorial que dirija también al de la imprenta',
            en: 'A supervisor at the publisher that also directs the printer’s agent',
          },
          correct: false,
          why: {
            es: 'La imprenta no le entregaría el control de su agente a otra empresa. Los dos tienen que tratarse como iguales.',
            en: 'The printer wouldn’t hand control of its agent to another company. The two have to deal with each other as equals.',
          },
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 'card-lap',
      front: {
        es: '¿Qué pasa en cada vuelta de un agente?',
        en: 'What happens in each round of an agent?',
      },
      back: {
        es: 'El modelo elige un paso, la aplicación ejecuta una herramienta y el resultado vuelve al modelo, que decide otra vez.',
        en: 'The model chooses a step, the application runs a tool and the result goes back to the model, which decides again.',
      },
    },
    {
      id: 'card-who-runs',
      front: {
        es: 'En el uso de herramientas, ¿quién pide y quién ejecuta?',
        en: 'In tool use, who asks and who runs the tool?',
      },
      back: {
        es: 'El modelo pide la herramienta y escribe los datos. La aplicación la ejecuta, o se la pide a un servidor MCP, y devuelve el resultado.',
        en: 'The model asks for the tool and writes the details. The application runs it, or asks an MCP server to, and returns the result.',
      },
    },
    {
      id: 'card-three-levels',
      front: {
        es: '¿En qué tres niveles se reparten las acciones de un agente?',
        en: 'What are the three levels for an agent’s actions?',
      },
      back: {
        es: 'Actúa solo si el riesgo es bajo, actúa y avisa si es medio, y pregunta antes si es alto o no se puede deshacer.',
        en: 'It acts alone if the risk is low, acts and tells someone if it is medium, and asks first if it is high or can’t be undone.',
      },
    },
    {
      id: 'card-prompt-or-limit',
      front: {
        es: '¿Por qué «no gaste» en el prompt no es un límite?',
        en: 'Why is “don’t spend” in the prompt not a limit?',
      },
      back: {
        es: 'Porque el modelo puede no cumplirlo. Un límite se comprueba fuera del modelo, antes de ejecutar la herramienta.',
        en: 'Because the model may not follow it. A limit is checked outside the model, before the tool is run.',
      },
    },
    {
      id: 'card-mcp-a2a',
      front: {
        es: '¿Qué conecta MCP y qué conecta A2A?',
        en: 'What does MCP connect, and what does A2A connect?',
      },
      back: {
        es: 'MCP conecta aplicaciones de IA con herramientas y datos. A2A conecta agentes con otros agentes.',
        en: 'MCP connects AI applications to tools and data. A2A connects agents to other agents.',
      },
    },
    {
      id: 'card-workflow-or-agent',
      front: {
        es: '¿Flujo de trabajo o agente?',
        en: 'Workflow or agent?',
      },
      back: {
        es: 'Flujo de trabajo si los pasos son siempre los mismos. Agente si dependen de lo que va apareciendo.',
        en: 'A workflow if the steps are always the same. An agent if they depend on what turns up.',
      },
    },
    {
      id: 'card-two-memories',
      front: {
        es: '¿Qué guarda cada memoria de un agente?',
        en: 'What does each kind of agent memory keep?',
      },
      back: {
        es: 'La de corto plazo, lo del caso que tiene entre manos. La de largo plazo, lo que servirá en otros.',
        en: 'Short-term memory keeps what belongs to the case at hand. Long-term memory keeps what will be useful in others.',
      },
    },
    {
      id: 'card-five-patterns',
      front: {
        es: 'Nombre cinco patrones para varios agentes.',
        en: 'Name five patterns for several agents.',
      },
      back: {
        es: 'Supervisor, secuencia, en paralelo, enrutamiento y entre pares (swarm).',
        en: 'Supervisor, sequence, parallel, routing and peers (swarm).',
      },
    },
  ],
}
