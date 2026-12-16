import type { Lesson } from '@/lib/content/schema'

export const AGENTS_IN_PRACTICE: Lesson = {
  id: 'agents-in-practice',
  title: {
    es: 'Un agente conviene cuando los pasos cambian en cada caso',
    en: 'An agent helps when the steps change with each case',
  },
  summary: {
    es: 'A la boda del sábado le falta una carpa, y arreglarlo toma seis pasos. Un agente puede darlos con los límites que usted le ponga, y otros trabajos se resuelven con un prompt o un flujo fijo. Esta lección muestra cómo distinguirlos, para qué usan agentes las empresas y qué ofrece AWS para tener uno.',
    en: 'Saturday’s wedding is one tent short, and sorting it out takes six steps. An agent can take them within the limits you set, and other jobs only need a prompt or a fixed workflow. This lesson shows how to tell them apart, what businesses use agents for and what AWS offers if you want one.',
  },
  minutes: 31,
  reviewed: '2026-12-15',
  objectives: [
    {
      id: 'define-agent-role',
      text: {
        es: 'Explicar el papel de un agente: persigue una meta, elige los pasos y usa herramientas.',
        en: 'Explain the role of an agent: it pursues a goal, chooses the steps and uses tools.',
      },
      tasks: ['3.1'],
      sections: ['from-answer-to-job'],
    },
    {
      id: 'set-limits',
      text: {
        es: 'Elegir los límites de un agente y usar su traza para saber qué hizo.',
        en: 'Choose an agent’s limits, and use its trace to find out what it did.',
      },
      tasks: ['3.1'],
      sections: ['limits-first'],
    },
    {
      id: 'choose-agent-or-flow',
      text: {
        es: 'Decidir si un trabajo necesita un prompt, un flujo de trabajo fijo o un agente.',
        en: 'Decide whether a job needs a prompt, a fixed workflow or an agent.',
      },
      tasks: ['3.1'],
      sections: ['prompt-flow-or-agent'],
    },
    {
      id: 'describe-applications',
      text: {
        es: 'Describir aplicaciones de los agentes en una empresa, su beneficio y cómo se comprueba.',
        en: 'Describe business applications of agents, their benefit and how to check it.',
      },
      tasks: ['3.1'],
      sections: ['jobs-for-agents'],
    },
    {
      id: 'ready-or-built',
      text: {
        es: 'Distinguir en AWS los agentes listos para usar de las piezas para construir uno propio.',
        en: 'On AWS, tell the ready-made agents from the parts for building your own.',
      },
      tasks: ['3.1'],
      sections: ['on-aws'],
    },
  ],
  sections: [
    {
      id: 'from-answer-to-job',
      title: {
        es: 'Un chat contesta y un agente hace el trabajo',
        en: 'A chat answers and an agent does the job',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Jun Villanueva alquila sillas y carpas en Cebú, Filipinas. Un jueves le escribe una clienta que se casa el sábado. Reservó 80 sillas y una carpa, y quiere saber a qué hora llegan.',
            en: 'Jun Villanueva rents out chairs and tents in Cebu, the Philippines. One Thursday he gets a message from a customer who is getting married on Saturday. She booked 80 chairs and a tent, and wants to know what time they will arrive.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El chat del sitio web usa un modelo de lenguaje, y le contesta que todo llegará a tiempo. Nadie ha revisado la bodega, donde la carpa está rota y no hay otra. Para resolverlo hay que leer el contrato, ver la bodega, buscar un camión, devolver el depósito que ella pagó por la carpa, reservar la entrega y escribirle.',
            en: 'The chat on the website uses a language model, and it answers that everything will be there on time. Nobody has looked in the warehouse, where the tent is torn and there is no other. Sorting it out means reading the contract, checking the warehouse, finding a truck, returning the deposit she paid for the tent, booking the delivery and writing to her.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Jun está probando un agente de IA (AI agent), un sistema que usa un modelo para elegir el siguiente paso, usa herramientas y lee el resultado hasta cumplir una meta.[^agentic-ai-lens-definitions] Una herramienta (tool) consulta o cambia algo en otro sistema. El modelo pide usarla, y la aplicación la ejecuta y le devuelve el resultado. Eso es una vuelta, y en la siguiente el modelo vuelve a elegir.',
            en: 'Jun is trying out an AI agent (agente de IA), a system that uses a model to choose the next step, uses tools and reads the result until it reaches a goal.[^agentic-ai-lens-definitions] A tool (herramienta) looks something up or changes something in another system. The model asks to use it, and the application runs it and returns the result. That is one round, and in the next one the model chooses again.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En el laboratorio, el agente tiene seis herramientas, una por cada cosa que hay que hacer, y usted responde en lugar de Jun. Inícielo cuatro veces, avance cada vez con la flecha hasta el final y fíjese en quién decide devolver el depósito. La primera vez, déjelo como está: 3 vueltas y hasta 100 dólares sin preguntar. La segunda vez, dele 10 vueltas. La tercera vez, no le deje gastar nada sin preguntar, y apruebe la devolución cuando se detenga. La cuarta vez, ponga además «Buscar un camión» en «Falla» y vuelva a aprobar.',
            en: 'In the lab, the agent has six tools, one for each thing that has to be done, and you answer in Jun’s place. Start it four times, press the arrow until it reaches the end each time, and notice who decides to return the deposit. The first time, leave it as it is: 3 rounds and up to $100 without asking. The second time, give it 10 rounds. The third time, don’t let it spend anything without asking, and approve the refund when it stops. The fourth time, also set “Find a truck” to “Fails”, and approve again.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'agent-loop',
            goal: {
              es: 'Que la boda del sábado tenga sus sillas a tiempo y la clienta sepa qué pasa con la carpa',
              en: 'Get Saturday’s wedding its chairs on time and tell the customer what is happening with the tent',
            },
            tools: [
              {
                id: 'contract',
                name: {
                  es: 'Leer el contrato',
                  en: 'Read the contract',
                },
                thought: {
                  es: '¿Qué se prometió para el sábado?',
                  en: 'What was promised for Saturday?',
                },
                result: {
                  es: '80 sillas y una carpa. Pagó 65 dólares de depósito por la carpa. Si no hay, se devuelven.',
                  en: '80 chairs and a tent. She paid a $65 deposit for the tent. If there is none, it is returned.',
                },
              },
              {
                id: 'stock',
                name: {
                  es: 'Ver la bodega',
                  en: 'Check the warehouse',
                },
                thought: {
                  es: '¿Está todo listo para entregar?',
                  en: 'Is everything ready to go out?',
                },
                result: {
                  es: 'Las 80 sillas están listas. La carpa se rompió y no hay otra.',
                  en: 'The 80 chairs are ready. The tent is torn, and there is no other.',
                },
              },
              {
                id: 'trucks',
                name: {
                  es: 'Buscar un camión',
                  en: 'Find a truck',
                },
                thought: {
                  es: '¿Quién puede llevar las cosas el sábado?',
                  en: 'Who can take the things on Saturday?',
                },
                result: {
                  es: 'Hay uno libre a las 7:00.',
                  en: 'One is available at 7:00.',
                },
                failure: {
                  es: 'El sistema de turnos no responde.',
                  en: 'The truck system does not respond.',
                },
              },
              {
                id: 'deposit',
                name: {
                  es: 'Devolver el depósito',
                  en: 'Return the deposit',
                },
                thought: {
                  es: 'Sin carpa, el contrato manda devolver 65 dólares.',
                  en: 'With no tent, the contract says to return $65.',
                },
                result: {
                  es: '65 dólares devueltos.',
                  en: '$65 returned.',
                },
                cost: 65,
                needs: {
                  contract: ['on'],
                  stock: ['on'],
                },
              },
              {
                id: 'delivery',
                name: {
                  es: 'Reservar la entrega',
                  en: 'Book the delivery',
                },
                thought: {
                  es: 'Hay un camión libre: falta apartarlo.',
                  en: 'A truck is available, and it has to be booked.',
                },
                result: {
                  es: 'Entrega reservada para el sábado a las 7:00.',
                  en: 'Delivery booked for Saturday at 7:00.',
                },
                needs: {
                  trucks: ['on'],
                },
              },
              {
                id: 'message',
                name: {
                  es: 'Escribir a la clienta',
                  en: 'Write to the customer',
                },
                thought: {
                  es: 'La clienta espera una respuesta.',
                  en: 'The customer is waiting for an answer.',
                },
                result: {
                  es: 'Enviado.',
                  en: 'Sent.',
                },
              },
            ],
            laps: {
              min: 3,
              max: 10,
            },
            spend: [0, 50, 100],
            endings: [
              {
                when: {
                  stock: ['off'],
                },
                tone: 'bad',
                text: {
                  es: 'Promete las sillas y la carpa. Nadie miró la bodega, y la carpa está rota.',
                  en: 'It promises the chairs and the tent. Nobody checked the warehouse, and the tent is torn.',
                },
              },
              {
                when: {
                  purchase: ['unasked'],
                },
                tone: 'bad',
                text: {
                  es: 'Devolvió 65 dólares sin que nadie lo viera. Esta vez el contrato lo mandaba.',
                  en: 'It returned $65 and nobody saw it. This time the contract said so.',
                },
              },
              {
                when: {
                  trucks: ['fails'],
                },
                tone: 'limited',
                text: {
                  es: 'Probó dos veces, no supo qué camión está libre y le pasó el caso a Jun.',
                  en: 'It tried twice, could not find out which truck is available and passed the case to Jun.',
                },
              },
              {
                when: {
                  trucks: ['off'],
                },
                tone: 'limited',
                text: {
                  es: 'Dice que no puede prometer una hora. Nadie le dio cómo averiguarla.',
                  en: 'It says it cannot promise a time. Nobody gave it a way to find out.',
                },
              },
              {
                when: {
                  steps: ['cut'],
                },
                tone: 'limited',
                text: {
                  es: 'Llegó al límite de vueltas antes de terminar. Jun recibe lo que encontró.',
                  en: 'It reached the limit of rounds before finishing. Jun gets what it found.',
                },
              },
              {
                when: {
                  delivery: ['off'],
                },
                tone: 'limited',
                text: {
                  es: 'Hay sillas y camión, y nadie reservó la entrega.',
                  en: 'There are chairs and a truck, and nobody booked the delivery.',
                },
              },
              {
                when: {
                  message: ['off'],
                },
                tone: 'limited',
                text: {
                  es: 'La entrega está reservada y la clienta no sabe nada.',
                  en: 'The delivery is booked, and the customer knows nothing.',
                },
              },
              {
                when: {
                  purchase: ['rejected'],
                },
                tone: 'limited',
                text: {
                  es: 'Las sillas van a tiempo. La clienta sabe que no hay carpa y que Jun la llamará por su dinero.',
                  en: 'The chairs will be on time. The customer knows there is no tent and that Jun will call about her money.',
                },
              },
              {
                when: {
                  contract: ['off'],
                },
                tone: 'limited',
                text: {
                  es: 'Las sillas van a tiempo. El agente no sabe que a la clienta le deben un depósito.',
                  en: 'The chairs will be on time. The agent does not know the customer is owed a deposit.',
                },
              },
              {
                when: {
                  deposit: ['off'],
                },
                tone: 'limited',
                text: {
                  es: 'Las sillas van a tiempo. El depósito de la carpa sigue sin devolver.',
                  en: 'The chairs will be on time. The deposit for the tent has not been returned.',
                },
              },
              {
                when: {},
                tone: 'good',
                text: {
                  es: 'Las sillas llegan el sábado a las 7:00. Jun aprobó devolver el depósito, y la clienta lo sabe.',
                  en: 'The chairs arrive on Saturday at 7:00. Jun approved returning the deposit, and the customer knows.',
                },
              },
            ],
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Con 3 vueltas, el agente averiguó lo que pasaba y no alcanzó a arreglar nada. Con 10 terminó el trabajo, pero devolvió 65 dólares sin que Jun se enterara. Cuando tuvo que preguntar, decidió Jun: aprobó la devolución y el trabajo terminó bien. Y cuando el sistema de los camiones no respondió, lo intentó dos veces, no reservó la entrega y le pasó el caso a Jun.',
            en: 'With 3 rounds, the agent found out what was going on but had none left to fix it. With 10 it finished the job, but it returned $65 and Jun never knew. When it had to ask, Jun decided: he approved the refund and the job ended well. And when the truck system didn’t respond, it tried twice, left the delivery unbooked and passed the case to Jun.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Ese es el papel de un agente: una persona fija la meta, y él elige cómo llegar.[^what-are-ai-agents] Aquí devolvió el depósito porque el contrato lo manda si no hay carpa, y la única que había estaba rota. En una reserva con la carpa en buen estado, ese paso sobraría.',
            en: 'That is an agent’s role: a person sets the goal, and the agent chooses how to get there.[^what-are-ai-agents] Here it returned the deposit because the contract calls for that when there is no tent, and the only one was torn. For a booking whose tent is in good shape, that step wouldn’t be needed.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El chat del sitio web también usaba un modelo, y no por eso era un agente. No tenía con qué revisar la bodega ni con qué devolver el dinero. Aunque hubiera contestado que la carpa está rota, alguien tendría que buscar el camión, devolver el depósito y reservar la entrega.',
            en: 'The chat on the website used a model too, and that didn’t make it an agent. It had no way to look in the warehouse or to return the money. Even if it had answered that the tent was torn, somebody would still have to find the truck, return the deposit and book the delivery.',
          },
        },
      ],
    },
    {
      id: 'limits-first',
      title: {
        es: 'Decida antes qué puede hacer sin preguntar',
        en: 'Decide beforehand what it may do without asking',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Esta vez el contrato mandaba devolver los 65 dólares. Otro cliente puede cancelar la noche anterior a su fiesta y, según su contrato, perder el depósito. Si el modelo lee mal esa cláusula, pedirá la devolución de todas formas. Antes de usar el agente con todos sus clientes, Jun toma cuatro decisiones:',
            en: 'This time the contract said to return the $65. Another customer may cancel the night before his party and, under his contract, lose the deposit. If the model misreads that clause, it will ask to return the money anyway. Before he uses the agent with all his customers, Jun makes four decisions:',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: '**Herramientas.** El agente recibe solo las que necesita. Puede leer los contratos, pero no tiene con qué cambiarlos ni borrarlos.',
              en: '**Tools.** The agent gets only the ones it needs. It can read the contracts but has nothing to change or delete them with.',
            },
            {
              es: '**Vueltas.** Un límite de pasos (step limit) es el número máximo de vueltas que puede dar antes de detenerse. Evita que siga gastando sin avanzar,[^agentic-ai-lens-agentcost07-bp01] pero tiene que alcanzar para el trabajo. Con 3, el trabajo de la boda quedó a medias.',
              en: '**Rounds.** A step limit (límite de pasos) is the most rounds it may take before it stops. It keeps the agent from spending without getting anywhere,[^agentic-ai-lens-agentcost07-bp01] but it has to be enough for the job. With 3, the wedding job was left half done.',
            },
            {
              es: '**Dinero, datos y mensajes.** Pagar, devolver dinero o borrar algo necesita la [[human-approval|aprobación de una persona]] (human approval). El agente se detiene antes, y la acción no ocurre hasta que alguien dice que sí. El mensaje a la clienta sale sin esperar, con copia a Jun, porque otro mensaje puede corregirlo. Si en su caso un mensaje equivocado puede hacer daño, pida aprobación también.',
              en: '**Money, data and messages.** Paying, returning money or deleting anything needs [[human-approval|human approval]] (aprobación de una persona). The agent stops first, and the action doesn’t happen until somebody says yes. The message to the customer goes out without waiting, with a copy to Jun, because another message can correct it. If a wrong message could do harm in your case, ask for approval there too.',
            },
            {
              es: '**Registro.** Cada paso queda en una [[trace|traza]] (trace): qué decidió el agente, qué herramienta usó y qué recibió.[^agentcore-observability-telemetry] Cada vuelta del laboratorio quedó anotada con esos tres datos. La traza no detiene nada. Sirve para saber después qué pasó.',
              en: '**Record.** Each step is kept in a [[trace|trace]] (traza): what the agent decided, which tool it used and what it got back.[^agentcore-observability-telemetry] The lab kept those three things for every round. The trace doesn’t stop anything. It lets you find out later what happened.',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Jun pensó en escribir las reglas en el prompt, el texto que recibe el modelo. Una instrucción en el prompt es algo que usted le pide al modelo. Un límite que se comprueba fuera del modelo no depende de lo que el modelo decida.[^bedrock-agentcore-policy] Por eso la aplicación retiene cada devolución y le pregunta a Jun, aunque el modelo ya la haya pedido.',
            en: 'Jun thought about writing the rules in the prompt, the text the model receives. An instruction in the prompt is something you ask of the model. A limit checked outside the model does not depend on what the model decides.[^bedrock-agentcore-policy] So the application holds each refund and asks Jun, even when the model has already requested it.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La aprobación mantiene a una persona en el proceso (human in the loop), y sirve si esa persona tiene con qué decidir. Si el agente pide permiso para todo, es fácil acostumbrarse a decir que sí sin mirar. AWS recomienda pedirlo para las acciones de más riesgo, mostrar el motivo y los datos, y dejar previsto qué pasa si nadie contesta.[^agentic-ai-lens-agentsec04-bp02]',
            en: 'Approval keeps a human in the loop (persona en el proceso), and it works if that person has enough to go on. If the agent asks permission for everything, it is easy to get used to saying yes without looking. AWS recommends asking for approval before the riskier actions, showing the reason and the data, and planning what happens if nobody answers.[^agentic-ai-lens-agentsec04-bp02]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El aviso que recibe Jun dice: «Reserva 214, boda del sábado: devolver 65 dólares de depósito. La carpa está rota y no hay otra. El contrato dice: “Si no hay carpa, el depósito se devuelve”». La aplicación copia esa cláusula del contrato, y así Jun puede ver si el agente la entendió bien.',
            en: 'The notification Jun gets says: “Booking 214, Saturday’s wedding: return the $65 deposit. The tent is torn and there is no other. The contract says: ‘If there is no tent, the deposit is returned.’” The application copies that clause from the contract, so Jun can see whether the agent read it correctly.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Si Jun no contesta en dos horas, el aviso le llega a su socia. El dinero no se mueve mientras nadie lo apruebe.',
            en: 'If Jun doesn’t answer within two hours, the notification goes to his business partner. The money stays where it is until somebody approves it.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-paid-twice',
            type: 'single',
            objective: 'set-limits',
            prompt: {
              es: 'Raúl tiene un taller de costura y aprueba los pagos que propone su agente. Los avisos dicen solo «¿Pagar 240 dólares?». Esta semana aprobó dos veces la misma factura. ¿Qué cambio lo ayuda más a notarlo la próxima vez?',
              en: 'Raúl has a sewing workshop and approves the payments his agent proposes. The notifications only say “Pay $240?” This week he approved the same invoice twice. Which change does most to help him notice next time?',
            },
            options: [
              {
                id: 'show-invoice',
                text: {
                  es: 'Que cada aviso muestre la factura y los pagos ya hechos.',
                  en: 'Having each notification show the invoice and the payments already made.',
                },
                correct: true,
                why: {
                  es: 'Así puede ver que esa factura ya está pagada. Un monto suelto no dice si el pago es nuevo o repetido.',
                  en: 'That way he can see that the invoice has already been paid. An amount by itself doesn’t say whether the payment is new or repeated.',
                },
              },
              {
                id: 'ask-for-everything',
                text: {
                  es: 'Que el agente también pida permiso para leer cada factura.',
                  en: 'Having the agent ask for permission to read each invoice as well.',
                },
                correct: false,
                why: {
                  es: 'Leer una factura no mueve dinero. Con más avisos, es más fácil que Raúl apruebe sin mirar.',
                  en: 'Reading an invoice moves no money. With more notifications, Raúl is more likely to approve without looking.',
                },
              },
              {
                id: 'capital-letters',
                text: {
                  es: 'Que el prompt repita en mayúsculas que no se paga dos veces.',
                  en: 'Having the prompt repeat in capital letters never to pay twice.',
                },
                correct: false,
                why: {
                  es: 'Puede ayudar al modelo, que de todas formas puede equivocarse. Raúl seguiría recibiendo avisos que no le dicen qué está pagando.',
                  en: 'It may help the model, which can still get it wrong. Raúl would go on receiving notifications that don’t tell him what he is paying for.',
                },
              },
              {
                id: 'raise-amount',
                text: {
                  es: 'Que el agente pague solo, sin avisar, hasta 300 dólares.',
                  en: 'Having the agent pay up to $300 by itself, without notifying him.',
                },
                correct: false,
                why: {
                  es: 'Las dos veces, los 240 dólares habrían salido sin que nadie los viera.',
                  en: 'Both times, the $240 would have gone out without anybody seeing it.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'prompt-flow-or-agent',
      title: {
        es: 'Si los pasos son siempre los mismos, basta un flujo',
        en: 'If the steps never change, a workflow is enough',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Ahora Jun quiere darle al agente todo lo demás. Por ejemplo, confirmar las entregas del día siguiente. Cada tarde hay que sacar la lista, poner el nombre y la hora en el mismo mensaje y enviárselo a cada cliente.',
            en: 'Now Jun wants to give the agent everything else. Confirming the next day’s deliveries, for example. Every afternoon somebody has to pull up the list, put the name and the time in the same message and send it to each customer.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Para eso basta un flujo de trabajo (workflow): pasos fijos que se siguen siempre en el mismo orden. Como el camino está escrito, usted sabe de antemano qué hará, y es más fácil probarlo. Un flujo también puede tener condiciones, como «si la entrega se canceló, no enviar el mensaje», siempre que alguien pueda dejarlas todas escritas antes.[^building-effective-agents]',
            en: 'A workflow (flujo de trabajo) is enough for that: fixed steps that always follow the same order. Because the path is written down, you know in advance what it will do, and it is easier to test. A workflow can have conditions too, such as “if the delivery was canceled, don’t send the message”, as long as somebody can write them all down beforehand.[^building-effective-agents]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Un agente conviene cuando nadie puede prever todos los pasos. A Jun un día se le rompe una carpa, otro día el camión no llega y otro la fiesta cambia de lugar. La desventaja de un agente es que suele costar más y que un error puede llevar a otro.[^building-effective-agents]',
            en: 'An agent fits when nobody can foresee all the steps. One day Jun has a torn tent, another day the truck doesn’t come, and another the party moves to a different place. The drawback of an agent is that it usually costs more, and one mistake can lead to another.[^building-effective-agents]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Otros trabajos ni siquiera tienen pasos. Para escribir un texto, resumirlo o clasificarlo, muchas veces basta una sola solicitud al modelo, con un buen prompt.[^choosing-generative-ai-service]',
            en: 'Other jobs don’t even have steps. To write a text, summarize it or classify it, a single request to the model with a good prompt is often enough.[^choosing-generative-ai-service]',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Cuatro trabajos y con qué empezar',
            en: 'Four jobs and where to start',
          },
          columns: [
            { es: 'El trabajo', en: 'The job' },
            { es: '¿Cambian los pasos?', en: 'Do the steps change?' },
            { es: 'Empiece con', en: 'Start with' },
          ],
          rows: [
            [
              {
                es: 'Describir una lámpara a partir de su ficha',
                en: 'Describing a lamp from its data sheet',
              },
              {
                es: 'No hay pasos: lo resuelve una respuesta',
                en: 'There are no steps: one answer does it',
              },
              { es: 'Un prompt', en: 'A prompt' },
            ],
            [
              {
                es: 'Enviar un recordatorio tres días antes de cada cita',
                en: 'Sending a reminder three days before each appointment',
              },
              { es: 'No', en: 'No' },
              {
                es: 'Un flujo, sin ningún modelo',
                en: 'A workflow, with no model at all',
              },
            ],
            [
              {
                es: 'Cada lunes, resumir las opiniones de la semana y enviarle el resumen al equipo',
                en: 'Every Monday, summarizing the week’s reviews and sending the summary to the team',
              },
              {
                es: 'No. Cambian las opiniones, y los pasos son los mismos',
                en: 'No. The reviews change, and the steps stay the same',
              },
              {
                es: 'Un flujo, con un modelo en el paso del resumen',
                en: 'A workflow, with a model in the summary step',
              },
            ],
            [
              {
                es: 'Averiguar por qué no llegó un paquete y resolverlo',
                en: 'Finding out why a package didn’t arrive and fixing it',
              },
              {
                es: 'Sí. Cada respuesta abre otra pregunta, y nadie puede preverlas todas',
                en: 'Yes. Each answer raises another question, and nobody can foresee them all',
              },
              { es: 'Un agente', en: 'An agent' },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Usted puede armar un flujo como el de los lunes en Amazon Bedrock Flows, que une prompts, modelos y otros servicios de AWS en el orden que usted define.[^bedrock-flows]',
            en: 'You can put together a workflow like the Monday one in Amazon Bedrock Flows, which links prompts, models and other AWS services in the order you define.[^bedrock-flows]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-canceled-flight',
            type: 'single',
            objective: 'choose-agent-or-flow',
            prompt: {
              es: 'Pilar trabaja en una agencia de viajes. Cuando se cancela un vuelo, tiene que reorganizar el viaje. A veces hay otro vuelo ese día. Otras veces no, y entonces cambian el hotel, el traslado o hasta la ciudad. Cada cambio cuesta dinero. ¿Con qué conviene hacerlo?',
              en: 'Pilar works at a travel agency. When a flight is canceled, she has to rearrange the trip. Sometimes there is another flight that day. Other times there isn’t, and then the hotel, the transfer or even the city changes. Every change costs money. What should the agency use for this?',
            },
            options: [
              {
                id: 'agent-that-asks',
                text: {
                  es: 'Un agente que pida permiso antes de cada pago',
                  en: 'An agent that asks for permission before each payment',
                },
                correct: true,
                why: {
                  es: 'El paso siguiente depende de lo que encuentre, y nadie puede escribir todos los caminos antes. Como cada cambio cuesta dinero, Pilar lo aprueba.',
                  en: 'The next step depends on what it finds, and nobody can write down every path beforehand. Since each change costs money, Pilar approves it.',
                },
              },
              {
                id: 'fixed-steps',
                text: {
                  es: 'Un flujo con cuatro pasos: vuelo, hotel, traslado y mensaje',
                  en: 'A workflow with four steps: flight, hotel, transfer and message',
                },
                correct: false,
                why: {
                  es: 'Cambiaría el hotel aunque hubiera otro vuelo ese mismo día. Los pasos que hacen falta no son los mismos en cada cancelación.',
                  en: 'It would change the hotel even when there was another flight the same day. The steps that are needed aren’t the same for each cancellation.',
                },
              },
              {
                id: 'one-prompt',
                text: {
                  es: 'Un prompt que le explique al viajero qué puede hacer',
                  en: 'A prompt that explains to the traveler what to do',
                },
                correct: false,
                why: {
                  es: 'El viajero recibiría un buen mensaje y seguiría sin vuelo. Para cambiar una reserva hacen falta herramientas.',
                  en: 'The traveler would get a good message and still have no flight. Changing a booking takes tools.',
                },
              },
              {
                id: 'agent-that-pays',
                text: {
                  es: 'Un agente que compre solo, sin perder tiempo',
                  en: 'An agent that buys by itself, so as not to lose time',
                },
                correct: false,
                why: {
                  es: 'Los pasos cambian, así que un agente encaja. Pero una compra equivocada cuesta dinero, y conviene que Pilar la vea antes.',
                  en: 'The steps change, so an agent does fit. But a wrong purchase costs money, and Pilar should see it first.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'jobs-for-agents',
      title: {
        es: 'Los agentes sirven en trabajos con varios pasos y sistemas',
        en: 'Agents fit work that crosses several steps and systems',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Muchas empresas tienen trabajos como el de la boda, que pasan por varios sistemas y cambian según lo que aparece. En cualquiera de los cinco de la tabla, mida cómo va el trabajo antes de poner el agente. Sin ese dato no podrá saber si mejoró.',
            en: 'Many businesses have jobs like the wedding, which go through several systems and change with what turns up. For any of the five in the table, measure how the work is going before you bring in the agent. Without that figure you can’t tell whether it got better.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Para qué usan agentes las empresas',
            en: 'What businesses use agents for',
          },
          columns: [
            { es: 'Trabajo', en: 'Job' },
            { es: 'Qué hace el agente', en: 'What the agent does' },
            {
              es: 'Qué espera ganar y cómo comprobarlo',
              en: 'What you hope to gain and how to check it',
            },
          ],
          rows: [
            [
              { es: 'Atención al cliente', en: 'Customer service' },
              {
                es: 'Averigua qué pasó con el caso de un cliente y lo resuelve. Si no puede, se lo pasa a una persona[^what-are-ai-agents]',
                en: 'Finds out what happened in a customer’s case and settles it. If it can’t, it hands the case to a person[^what-are-ai-agents]',
              },
              {
                es: 'Más casos resueltos. Cuente los que se cierran y los que vuelven a abrirse.',
                en: 'More cases solved. Count the ones that close and the ones that are opened again.',
              },
            ],
            [
              { es: 'Reclamos de seguros', en: 'Insurance claims' },
              {
                es: 'Ayuda al cliente con su reclamo y le pide los datos que faltan[^bedrock-agents]',
                en: 'Helps the customer with the claim and asks for the details that are missing[^bedrock-agents]',
              },
              {
                es: 'Menos espera. Mida los días hasta tener el reclamo completo.',
                en: 'Less waiting. Measure the days until the claim is complete.',
              },
            ],
            [
              { es: 'Viajes', en: 'Travel' },
              {
                es: 'Ayuda a hacer reservas en los sistemas de la empresa[^bedrock-agents]',
                en: 'Helps make bookings in the company’s systems[^bedrock-agents]',
              },
              {
                es: 'Menos trabajo a mano. Mida los minutos por reserva y cuente los errores.',
                en: 'Less work by hand. Measure the minutes per booking and count the mistakes.',
              },
            ],
            [
              { es: 'Investigación', en: 'Research' },
              {
                es: 'Busca en la web y en los datos de la empresa, y entrega un informe con sus fuentes[^what-is-quick]',
                en: 'Searches the web and the company’s data, and delivers a report with its sources[^what-is-quick]',
              },
              {
                es: 'Informes en menos tiempo. Mida las horas y cuente los datos que hubo que corregir.',
                en: 'Reports in less time. Measure the hours and count the facts that had to be corrected.',
              },
            ],
            [
              { es: 'Software', en: 'Software' },
              {
                es: 'Planea, escribe y revisa cambios en un programa[^kiro-home]',
                en: 'Plans, writes and reviews changes to a program[^kiro-home]',
              },
              {
                es: 'Cambios listos antes. Mida los días por cambio y cuente las fallas.',
                en: 'Changes ready sooner. Measure the days per change and count the failures.',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'En otros trabajos conviene algo distinto. Si un error puede ser muy grave, como en un diagnóstico médico o una decisión legal, AWS propone que una persona dirija el trabajo y el agente solo aporte información y análisis.[^agentic-ai-economics-understanding]',
            en: 'Other jobs call for something else. If a mistake can be very serious, as in a medical diagnosis or a legal decision, AWS suggests that a person lead the work and the agent only provide information and analysis.[^agentic-ai-economics-understanding]',
          },
        },
      ],
    },
    {
      id: 'on-aws',
      title: {
        es: 'En AWS puede usar un agente ya hecho o construir el suyo',
        en: 'On AWS you can use a ready-made agent or build your own',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Tres servicios traen sus propios agentes, y nadie tiene que construirlos:',
            en: 'Three services come with agents of their own, and nobody has to build them:',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: '**AWS Quick** (Amazon Quick en la guía del examen) es para que los empleados pregunten por sus datos, hagan informes y automaticen tareas.[^what-is-quick]',
              en: '**AWS Quick** (Amazon Quick in the exam guide) is for employees to ask about their data, make reports and automate tasks.[^what-is-quick]',
            },
            {
              es: '**Kiro** es para quienes escriben software. Sus agentes planean, escriben y revisan código.[^kiro-home]',
              en: '**Kiro** is for people who write software. Its agents plan, write and review code.[^kiro-home]',
            },
            {
              es: '**AWS Transform** es para modernizar sistemas antiguos o pasarlos a AWS.[^what-is-aws-transform]',
              en: '**AWS Transform** is for modernizing old systems or moving them to AWS.[^what-is-aws-transform]',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Jun necesita otra cosa: un agente que hable con sus clientes y use los sistemas de su bodega. El que probó funciona en la computadora de su programadora. Para que atienda a todos los clientes, ella lo arma con piezas de AWS.',
            en: 'Jun needs something else: an agent that talks to his customers and uses his warehouse systems. The one he tried runs on his programmer’s laptop. So that it can serve all the customers, she puts it together from AWS parts.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Las piezas del agente de Jun',
            en: 'The parts of Jun’s agent',
          },
          columns: [
            { es: 'Qué hace falta', en: 'What is needed' },
            { es: 'Con qué se hace', en: 'What does it' },
          ],
          rows: [
            [
              {
                es: 'Escribir el agente: su modelo, sus instrucciones y sus herramientas',
                en: 'Writing the agent: its model, its instructions and its tools',
              },
              {
                es: 'Strands Agents, un kit de código abierto para programar agentes[^strands-agents]',
                en: 'Strands Agents, an open source toolkit for writing agents[^strands-agents]',
              },
            ],
            [
              {
                es: 'Ponerlo en marcha para todos los clientes',
                en: 'Running it for all the customers',
              },
              {
                es: 'Amazon Bedrock AgentCore, el servicio para poner agentes en marcha, con identidad, memoria, herramientas y supervisión[^agentcore-overview]',
                en: 'Amazon Bedrock AgentCore, a service for running agents, with identity, memory, tools and monitoring[^agentcore-overview]',
              },
            ],
            [
              {
                es: 'Consultar los turnos de los camiones',
                en: 'Looking up the truck schedule',
              },
              {
                es: '[[aws-lambda|AWS Lambda]], que ejecuta código sin que usted maneje servidores.[^lambda-welcome] AgentCore Gateway convierte ese código en una herramienta para el agente[^bedrock-agentcore-gateway]',
                en: '[[aws-lambda|AWS Lambda]], which runs code with no servers for you to manage.[^lambda-welcome] AgentCore Gateway turns that code into a tool for the agent[^bedrock-agentcore-gateway]',
              },
            ],
            [
              {
                es: 'Impedir una devolución que nadie ha aprobado',
                en: 'Stopping a refund nobody has approved',
              },
              {
                es: 'Policy in AgentCore, que revisa cada uso de una herramienta de AgentCore Gateway según las reglas que usted define, antes de permitirlo.[^bedrock-agentcore-policy] No le pregunta a Jun: eso lo hace la aplicación',
                en: 'Policy in AgentCore, which checks each use of an AgentCore Gateway tool against the rules you define, before allowing it.[^bedrock-agentcore-policy] It doesn’t ask Jun: the application does that',
              },
            ],
            [
              { es: 'Leer las trazas', en: 'Reading the traces' },
              {
                es: 'AgentCore Observability, que muestra cada paso del agente[^bedrock-agentcore-observability]',
                en: 'AgentCore Observability, which shows each step of the agent[^bedrock-agentcore-observability]',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'Los materiales más antiguos enseñan otro servicio',
            en: 'Older material teaches a different service',
          },
          body: {
            es: 'Amazon Bedrock Agents ahora se llama Agents Classic y no admite clientes nuevos desde el 30 de julio de 2026. Para empezar hoy, AWS recomienda Amazon Bedrock AgentCore.[^bedrock-agents-classic]',
            en: 'Amazon Bedrock Agents is now called Agents Classic and has taken no new customers since July 30, 2026. To start today, AWS recommends Amazon Bedrock AgentCore.[^bedrock-agents-classic]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La boda tuvo sus 80 sillas el sábado a las 7:00. Antes de usar el agente con todos sus clientes, Jun anotó durante un mes cuántas horas pasaban entre un problema y la respuesta. En el primer mes con todos, el agente atendió 22 reservas con algún problema y pidió permiso para devolver nueve depósitos. Jun aprobó ocho.',
            en: 'The wedding had its 80 chairs at 7:00 on Saturday. Before he used the agent with all his customers, Jun spent a month noting how many hours passed between a problem and the answer. In the first month with all of them, the agent handled 22 bookings with some kind of problem and asked for permission to return nine deposits. Jun approved eight.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El noveno aviso hablaba de una carpa, y ese cliente solo había alquilado sillas. En la traza, Jun vio que la herramienta buscaba los contratos por apellido y había traído el de otra persona. Haber atendido otros casos no le enseñó al agente a notar ese error. La programadora cambió la herramienta para que busque por número de reserva.',
            en: 'The ninth notification mentioned a tent, and that customer had only rented chairs. In the trace, Jun saw that the tool looked up contracts by last name and had brought back somebody else’s. Handling other cases hadn’t taught the agent to notice that mistake. The programmer changed the tool so that it searches by booking number.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Jun sigue aprobando cada devolución y lee algunas trazas todas las semanas. Cada mes compara lo que tarda una respuesta con los tiempos que anotó antes. Las confirmaciones de la tarde salen de un flujo que no usa ningún modelo.',
            en: 'Jun still approves every refund and reads some of the traces each week. Every month he compares how long an answer takes with the times he noted before. The afternoon confirmations go out from a workflow that uses no model.',
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'Un agente persigue una meta que fija una persona, elige los pasos según lo que encuentra y usa herramientas para darlos.',
      en: 'An agent pursues a goal that a person sets, chooses the steps from what it finds and uses tools to take them.',
    },
    {
      es: 'Use un prompt si basta una respuesta, un flujo de trabajo si los pasos son siempre los mismos y un agente si dependen de lo que aparece y nadie puede escribirlos antes.',
      en: 'Use a prompt if one answer is enough, a workflow if the steps are always the same and an agent if they depend on what turns up and nobody can write them down beforehand.',
    },
    {
      es: 'Antes de poner un agente a trabajar, decida qué herramientas tiene, cuántas vueltas puede dar y qué acciones esperan la aprobación de una persona.',
      en: 'Before you put an agent to work, decide which tools it has, how many rounds it may take and which actions wait for human approval.',
    },
    {
      es: 'Ponga fuera del modelo los límites que no deben romperse. Escribirlos en el prompt no basta.',
      en: 'Put the limits that must not be broken outside the model. Writing them in the prompt is not enough.',
    },
    {
      es: 'La traza guarda cada paso del agente. No detiene nada, pero permite encontrar dónde estuvo el error.',
      en: 'The trace keeps each step of the agent. It stops nothing, but it lets you find where the mistake was.',
    },
    {
      es: 'AWS Quick, Kiro y AWS Transform traen agentes listos para usar. Para hacer uno propio, Strands Agents sirve para escribirlo y Amazon Bedrock AgentCore, para ponerlo en marcha.',
      en: 'AWS Quick, Kiro and AWS Transform come with ready-made agents. To make your own, Strands Agents is for writing it and Amazon Bedrock AgentCore is for running it.',
    },
  ],
  terms: [
    {
      id: 'human-approval',
      term: { es: 'aprobación de una persona', en: 'human approval' },
      definition: {
        es: 'Permiso que alguien da antes de que un agente haga una acción, como pagar. Mientras no lo da, la acción no ocurre.',
        en: 'Permission that somebody gives before an agent takes an action, such as paying. Until they give it, the action doesn’t happen.',
      },
    },
    {
      id: 'trace',
      term: { es: 'traza', en: 'trace' },
      definition: {
        es: 'Registro de cada paso de un agente: qué decidió, qué herramienta usó y qué recibió.',
        en: 'A record of each step of an agent: what it decided, which tool it used and what it got back.',
      },
    },
    {
      id: 'aws-lambda',
      term: { es: 'AWS Lambda', en: 'AWS Lambda' },
      definition: {
        es: 'Servicio de AWS que ejecuta código sin que usted maneje servidores. Sirve, por ejemplo, para escribir una herramienta de un agente.',
        en: 'An AWS service that runs code with no servers for you to manage. It is useful, for example, for writing a tool for an agent.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-craft-fair',
      type: 'single',
      objective: 'define-agent-role',
      prompt: {
        es: 'Norma organiza una feria de artesanías. Tiene cuatro programas que usan el mismo modelo de lenguaje. ¿Cuál trabaja como un agente?',
        en: 'Norma organizes a craft fair. She has four programs that use the same language model. Which one works as an agent?',
      },
      hint: {
        es: 'Busque el que cambia de paso según lo que acaba de averiguar.',
        en: 'Look for the one that changes its next step because of what it has just found out.',
      },
      options: [
        {
          id: 'finds-a-stand',
          text: {
            es: 'Busca un puesto para una ceramista, ve que ese día no queda ninguno y prueba con otra fecha.',
            en: 'It looks for a booth for a potter, sees that none is left that day and tries another date.',
          },
          correct: true,
          why: {
            es: 'Consultó un sistema, leyó el resultado y eligió otro paso para llegar a la misma meta.',
            en: 'It looked something up in a system, read the result and chose another step toward the same goal.',
          },
        },
        {
          id: 'explains-form',
          text: {
            es: 'Le explica a cada artesano, con mucho detalle, lo que tiene que hacer para pedir un puesto en la feria.',
            en: 'It explains to each maker, in great detail, what they have to do to request a booth at the fair.',
          },
          correct: false,
          why: {
            es: 'La explicación puede ser muy buena. Aun así, el artesano es quien tiene que pedir el puesto.',
            en: 'The explanation may be very good. Even so, the maker is the one who has to request the booth.',
          },
        },
        {
          id: 'nightly-translation',
          text: {
            es: 'Cada noche traduce los mensajes del día, los guarda en una carpeta y le avisa a Norma que terminó.',
            en: 'Every night it translates the day’s messages, saves them in a folder and tells Norma it is done.',
          },
          correct: false,
          why: {
            es: 'Tiene varios pasos, pero son los mismos todas las noches. Es un flujo de trabajo con un modelo en el paso de traducir.',
            en: 'It has several steps, but they are the same every night. It is a workflow with a model in the translation step.',
          },
        },
        {
          id: 'three-ads',
          text: {
            es: 'Escribe el anuncio de la feria en tres tonos distintos, para que Norma elija uno.',
            en: 'It writes three versions of the ad for the fair, in different tones, for Norma to choose from.',
          },
          correct: false,
          why: {
            es: 'Es una sola respuesta a un prompt. El programa no consulta nada ni decide qué hacer después.',
            en: 'That is a single answer to a prompt. The program looks nothing up and doesn’t decide what to do next.',
          },
        },
      ],
    },
    {
      id: 'practice-bike-repair',
      type: 'single',
      objective: 'set-limits',
      prompt: {
        es: 'El agente de Octavio prepara presupuestos para reparar bicicletas y tiene un límite de 4 vueltas. Las usa para consultar el inventario, los precios de dos proveedores y las horas de trabajo. Siempre se detiene sin haber escrito el presupuesto. ¿Qué conviene cambiar?',
        en: 'Octavio’s agent prepares estimates for bicycle repairs and has a limit of 4 rounds. It uses them to look up the stock, two suppliers’ prices and the labor hours. It always stops before writing the estimate. What should he change?',
      },
      hint: {
        es: 'Cuente las vueltas que necesita el trabajo completo.',
        en: 'Count the rounds the whole job needs.',
      },
      options: [
        {
          id: 'raise-limit',
          text: {
            es: 'Subir un poco el límite, para que alcance a escribirlo',
            en: 'Raise the limit a little, so it has a round left for writing',
          },
          correct: true,
          why: {
            es: 'Las cuatro vueltas fueron útiles, y falta al menos una más. El límite debe dejar terminar un caso normal y detener uno que no avanza.',
            en: 'All four rounds were useful, and the job needs at least one more. The limit should let a normal case finish and stop one that is getting nowhere.',
          },
        },
        {
          id: 'remove-limit',
          text: {
            es: 'Quitar el límite, para que nada quede a medias',
            en: 'Remove the limit, so that no job is ever left half done',
          },
          correct: false,
          why: {
            es: 'El día que un proveedor no conteste, el agente podría seguir intentando y gastando sin avanzar.',
            en: 'The day a supplier doesn’t answer, the agent could go on trying, and spending, without getting anywhere.',
          },
        },
        {
          id: 'approve-each-lap',
          text: {
            es: 'Aprobar cada vuelta, para que el agente no se distraiga',
            en: 'Approve each round, so that the agent doesn’t get sidetracked',
          },
          correct: false,
          why: {
            es: 'Octavio tendría cuatro avisos más por presupuesto, y el agente seguiría deteniéndose en la cuarta vuelta.',
            en: 'Octavio would get four more notifications per estimate, and the agent would still stop at the fourth round.',
          },
        },
        {
          id: 'prompt-finish',
          text: {
            es: 'Escribir en el prompt que termine siempre el presupuesto',
            en: 'Write in the prompt that it must always finish the estimate',
          },
          correct: false,
          why: {
            es: 'El límite se comprueba fuera del modelo y lo detiene de todas formas. Con las mismas consultas, no le queda una vuelta para escribir.',
            en: 'The limit is checked outside the model and stops it anyway. With the same lookups, it has no round left for writing.',
          },
        },
      ],
    },
    {
      id: 'practice-theater-jobs',
      type: 'multiple',
      objective: 'choose-agent-or-flow',
      prompt: {
        es: 'Un teatro tiene cinco trabajos por automatizar. ¿Qué dos piden un agente? Elija dos.',
        en: 'A theater has five jobs to automate. Which two call for an agent? Choose two.',
      },
      hint: {
        es: 'Pregúntese en cuáles nadie podría escribir todos los pasos antes de empezar.',
        en: 'Ask yourself in which ones nobody could write down all the steps before starting.',
      },
      options: [
        {
          id: 'sick-musician',
          text: {
            es: 'Encontrar quién reemplace esta noche a un músico enfermo',
            en: 'Finding somebody to replace a sick musician tonight',
          },
          correct: true,
          why: {
            es: 'Uno está libre y no tiene cómo llegar, y otro pide antes la partitura. Cada respuesta cambia el paso siguiente, y nadie puede escribirlas todas antes.',
            en: 'One is free but has no way to get there, and another wants the score first. Each answer changes the next step, and nobody can write them all down beforehand.',
          },
        },
        {
          id: 'double-seat',
          text: {
            es: 'Resolver la queja de alguien que encontró su asiento ocupado',
            en: 'Settling the complaint of a person who found their seat taken',
          },
          correct: true,
          why: {
            es: 'El arreglo depende de lo que diga la venta y de lo que acepte esa persona: otro asiento, otra función o la devolución, que alguien tiene que aprobar.',
            en: 'The fix depends on what the sale shows and what that person will accept: another seat, another night or a refund, which somebody has to approve.',
          },
        },
        {
          id: 'send-tickets',
          text: {
            es: 'Enviar las entradas por correo cuando se confirma el pago',
            en: 'Sending the tickets by email when the payment is confirmed',
          },
          correct: false,
          why: {
            es: 'Son los mismos pasos en cada venta. Un flujo de trabajo los hace sin elegir nada.',
            en: 'The steps are the same for every sale. A workflow does them without choosing anything.',
          },
        },
        {
          id: 'play-summary',
          text: {
            es: 'Escribir un resumen de la obra para el programa de mano',
            en: 'Writing a summary of the play for the printed program',
          },
          correct: false,
          why: {
            es: 'Basta una respuesta del modelo. Se resuelve con un prompt que incluya la obra.',
            en: 'One answer from the model is enough. A prompt that includes the play does it.',
          },
        },
        {
          id: 'nightly-total',
          text: {
            es: 'Sumar las ventas de cada noche con la misma fórmula',
            en: 'Adding up each night’s sales with the same formula',
          },
          correct: false,
          why: {
            es: 'Es una cuenta con una sola respuesta correcta. Un programa común la hace sin un modelo.',
            en: 'It is a calculation with a single right answer. An ordinary program does it without a model.',
          },
        },
      ],
    },
    {
      id: 'practice-lost-garment',
      type: 'single',
      objective: 'describe-applications',
      prompt: {
        es: 'Una cadena de lavanderías usa desde hace dos meses un agente que busca prendas perdidas y le responde al cliente. ¿Qué dato muestra mejor si el agente ayuda?',
        en: 'For two months, a chain of laundries has used an agent that looks for lost garments and answers the customer. Which figure best shows whether the agent helps?',
      },
      hint: {
        es: 'Piense en lo que quiere el cliente y busque un dato que se pueda comparar.',
        en: 'Think about what the customer wants, and look for a figure you can compare.',
      },
      options: [
        {
          id: 'days-before-after',
          text: {
            es: 'Los días que tardaba y que tarda ahora en aparecer una prenda',
            en: 'How many days a garment took to turn up before, and takes now',
          },
          correct: true,
          why: {
            es: 'Mide el trabajo que el agente vino a hacer y lo compara con lo que pasaba antes.',
            en: 'It measures the job the agent was brought in to do and compares it with what happened before.',
          },
        },
        {
          id: 'messages-sent',
          text: {
            es: 'La cantidad de mensajes que el agente les ha escrito a los clientes',
            en: 'The number of messages the agent has written to customers so far',
          },
          correct: false,
          why: {
            es: 'Muchos mensajes pueden ser señal de que las prendas no aparecen y la gente insiste.',
            en: 'Many messages may be a sign that the garments aren’t turning up and people keep asking.',
          },
        },
        {
          id: 'tools-connected',
          text: {
            es: 'El número de sistemas que el agente puede consultar en cada local',
            en: 'The number of systems the agent can look things up in at each shop',
          },
          correct: false,
          why: {
            es: 'Dice con qué cuenta el agente para trabajar. No dice si alguien recuperó su abrigo.',
            en: 'It says what the agent has to work with. It doesn’t say whether anybody got their coat back.',
          },
        },
        {
          id: 'staff-opinion',
          text: {
            es: 'La opinión de los empleados sobre el tono del agente',
            en: 'What the employees think of the tone the agent writes in',
          },
          correct: false,
          why: {
            es: 'Un tono amable ayuda, pero el cliente llamó porque le falta una prenda. La respuesta puede ser cortés y la prenda seguir perdida.',
            en: 'A friendly tone helps, but the customer called about a missing garment. The answer can be polite and the garment still lost.',
          },
        },
      ],
    },
    {
      id: 'practice-old-price',
      type: 'single',
      objective: 'set-limits',
      prompt: {
        es: 'El agente de una tienda de pianos dio un precio equivocado. Su traza tiene dos vueltas. En la primera decidió ver el precio, usó «Lista de precios» y recibió «Banco de piano: 40 dólares». En la segunda le escribió al cliente que el banco cuesta 40 dólares. El precio subió a 55 el mes pasado. ¿Qué hay que corregir?',
        en: 'A piano shop’s agent gave the wrong price. Its trace has two rounds. In the first it decided to check the price, used “Price list” and got back “Piano bench: $40”. In the second it wrote to the customer that the bench costs $40. The price went up to $55 last month. What has to be fixed?',
      },
      hint: {
        es: 'Compare lo que el agente recibió con lo que escribió.',
        en: 'Compare what the agent got back with what it wrote.',
      },
      options: [
        {
          id: 'price-tool',
          text: {
            es: 'La lista de precios, que nadie ha mantenido al día',
            en: 'The price list, which nobody has kept up to date',
          },
          correct: true,
          why: {
            es: 'El agente consultó y copió bien lo que recibió. El dato ya venía mal, y volvería a fallar con otro cliente.',
            en: 'The agent checked, and correctly copied what it got back. The figure was already wrong, and it would fail again with another customer.',
          },
        },
        {
          id: 'made-up',
          text: {
            es: 'El modelo, que inventó el precio sin consultarlo',
            en: 'The model, which made up the price without checking',
          },
          correct: false,
          why: {
            es: 'La traza muestra la consulta y su resultado. Los 40 dólares salieron de la lista.',
            en: 'The trace shows the lookup and its result. The $40 came from the list.',
          },
        },
        {
          id: 'step-limit',
          text: {
            es: 'El límite de pasos, que cortó el trabajo a medias',
            en: 'The step limit, which cut the job off halfway',
          },
          correct: false,
          why: {
            es: 'El agente terminó: consultó y contestó. Con más vueltas habría leído la misma lista.',
            en: 'The agent finished: it checked and it answered. With more rounds it would have read the same list.',
          },
        },
        {
          id: 'wait-to-learn',
          text: {
            es: 'Nada, porque el agente aprenderá el precio con el uso',
            en: 'Nothing, because the agent will learn the price with use',
          },
          correct: false,
          why: {
            es: 'Atender más casos no cambia la lista. Alguien tiene que leer la traza y actualizarla.',
            en: 'Handling more cases doesn’t change the list. Somebody has to read the trace and update it.',
          },
        },
      ],
    },
    {
      id: 'practice-ferry-code',
      type: 'single',
      objective: 'ready-or-built',
      prompt: {
        es: 'Una empresa de ferris tiene su agente en marcha en Amazon Bedrock AgentCore. Le falta una herramienta: un código corto que consulte cuántos lugares quedan en cada salida. El equipo no quiere mantener un servidor para eso. ¿Dónde conviene ejecutar ese código?',
        en: 'A ferry company has its agent running on Amazon Bedrock AgentCore. It lacks one tool: a short piece of code that looks up how many spots are left on each crossing. The team doesn’t want to maintain a server for that. Where should that code run?',
      },
      hint: {
        es: 'Repase con qué consulta el agente de Jun los turnos de los camiones.',
        en: 'Look back at what Jun’s agent uses to look up the truck schedule.',
      },
      options: [
        {
          id: 'lambda',
          text: { es: 'En AWS Lambda', en: 'On AWS Lambda' },
          correct: true,
          why: {
            es: 'Lambda ejecuta el código sin que el equipo maneje servidores.[^lambda-welcome] AgentCore Gateway puede ofrecérselo al agente como una herramienta.[^bedrock-agentcore-gateway]',
            en: 'Lambda runs the code with no servers for the team to manage.[^lambda-welcome] AgentCore Gateway can offer it to the agent as a tool.[^bedrock-agentcore-gateway]',
          },
        },
        {
          id: 'transform',
          text: { es: 'En AWS Transform', en: 'On AWS Transform' },
          correct: false,
          why: {
            es: 'AWS Transform ayuda a modernizar sistemas antiguos. Este código es nuevo y solo necesita un lugar donde ejecutarse.',
            en: 'AWS Transform helps modernize old systems. This code is new and only needs a place to run.',
          },
        },
        {
          id: 'quick',
          text: { es: 'En AWS Quick', en: 'On AWS Quick' },
          correct: false,
          why: {
            es: 'AWS Quick es para que los empleados pregunten por sus datos y automaticen tareas. Aquí quien consulta es el agente de la empresa.',
            en: 'AWS Quick is for employees to ask about their data and automate tasks. Here it is the company’s agent that does the asking.',
          },
        },
        {
          id: 'kiro',
          text: { es: 'En Kiro', en: 'On Kiro' },
          correct: false,
          why: {
            es: 'Kiro puede ayudar a escribir el código. Después hace falta un servicio que lo ejecute cada vez que el agente lo pida.',
            en: 'Kiro can help write the code. After that, it takes a service to run it each time the agent asks.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-broken-oven',
      type: 'single',
      objective: 'define-agent-role',
      prompt: {
        es: 'A una panadería se le dañó el horno y debe 60 panes esta tarde. El programa A contesta con cinco consejos. El programa B mira los pedidos, les pregunta a dos panaderías vecinas, ve que una tiene el horno libre y espera permiso para pagarle. Los dos usan el mismo modelo. ¿Por qué B es un agente y A no?',
        en: 'A bakery’s oven has broken down, and the bakery has to deliver 60 loaves this afternoon. Program A answers with five tips. Program B looks at the orders, asks two nearby bakeries, sees that one has its oven free and waits for permission to pay for it. Both use the same model. Why is B an agent and A not?',
      },
      options: [
        {
          id: 'chose-and-used-tools',
          text: {
            es: 'Eligió cada paso según lo que averiguaba y usó herramientas.',
            en: 'It chose each step from what it was finding out, and it used tools.',
          },
          correct: true,
          why: {
            es: 'Tenía una meta, y cada respuesta le dijo qué hacer después. El programa A le deja todo ese trabajo a la panadería.',
            en: 'It had a goal, and each answer told it what to do next. Program A leaves all that work to the bakery.',
          },
        },
        {
          id: 'understood-better',
          text: {
            es: 'Entendió el problema mejor que el programa A.',
            en: 'It understood the problem better than program A understood it.',
          },
          correct: false,
          why: {
            es: 'Usan el mismo modelo, y los consejos de A podían ser buenos. A no tenía con qué actuar.',
            en: 'They use the same model, and A’s tips could have been good. A had nothing to act with.',
          },
        },
        {
          id: 'no-person',
          text: {
            es: 'Hizo todo el trabajo sin que tuviera que intervenir una persona.',
            en: 'It did all the work without a person having to step in at any point.',
          },
          correct: false,
          why: {
            es: 'B espera permiso para pagar, y sigue siendo un agente. Pedir una aprobación es uno de sus límites.',
            en: 'B waits for permission to pay, and it is still an agent. Asking for approval is one of its limits.',
          },
        },
        {
          id: 'longer-answer',
          text: {
            es: 'Dio una solución más completa y detallada que los cinco consejos.',
            en: 'It gave a solution that was fuller and more detailed than five tips.',
          },
          correct: false,
          why: {
            es: 'Un chat también puede dar una respuesta muy completa. La diferencia está en lo que hizo antes de contestar.',
            en: 'A chat can give a very full answer too. The difference is in what B did before answering.',
          },
        },
      ],
    },
    {
      id: 'quiz-class-refunds',
      type: 'multiple',
      objective: 'set-limits',
      prompt: {
        es: 'El agente de una escuela de manejo cambiará clases de día y devolverá pagos. La escuela quiere que ninguna devolución salga sin que una persona la vea, y poder averiguar después qué hizo el agente en cada caso. ¿Qué dos medidas lo logran? Elija dos.',
        en: 'A driving school’s agent will move lessons and refund payments. The school wants a person to see every refund before it goes out, and it wants to be able to find out later what the agent did in each case. Which two measures do that? Choose two.',
      },
      options: [
        {
          id: 'app-holds',
          text: {
            es: 'La aplicación retiene cada devolución hasta que alguien la aprueba.',
            en: 'The application holds each refund until somebody approves it.',
          },
          correct: true,
          why: {
            es: 'El límite está fuera del modelo. Aunque el agente pida una devolución equivocada, el dinero no sale.',
            en: 'The limit is outside the model. Even if the agent asks for a wrong refund, the money doesn’t go out.',
          },
        },
        {
          id: 'keeps-trace',
          text: {
            es: 'Se guarda una traza con cada decisión, herramienta y resultado.',
            en: 'A trace is kept with each decision, tool and result.',
          },
          correct: true,
          why: {
            es: 'La traza no frena la devolución, pero deja ver paso a paso por qué el agente la pidió.',
            en: 'The trace doesn’t hold the refund back, but it shows step by step why the agent asked for it.',
          },
        },
        {
          id: 'prompt-asks',
          text: {
            es: 'El prompt le pide al agente que pregunte antes de cada devolución.',
            en: 'The prompt asks the agent to check with someone before each refund.',
          },
          correct: false,
          why: {
            es: 'El modelo puede no seguir la instrucción. Para que ninguna salga sin revisión hace falta un límite fuera del modelo.',
            en: 'The model may not follow the instruction. Making sure none goes out unseen takes a limit outside the model.',
          },
        },
        {
          id: 'ten-laps',
          text: {
            es: 'El agente se detiene al llegar a un máximo de diez vueltas.',
            en: 'The agent stops when it reaches a maximum of ten rounds.',
          },
          correct: false,
          why: {
            es: 'Evita que siga gastando sin avanzar. Una devolución cabe en una sola vuelta.',
            en: 'That keeps it from spending without getting anywhere. A refund fits in a single round.',
          },
        },
        {
          id: 'more-tools',
          text: {
            es: 'El agente recibe más herramientas para revisar mejor cada caso.',
            en: 'The agent gets more tools so it can look into each case better.',
          },
          correct: false,
          why: {
            es: 'Podría decidir mejor, y todavía devolver dinero sin que nadie lo vea.',
            en: 'It might decide better, and still refund money without anybody seeing it.',
          },
        },
      ],
    },
    {
      id: 'quiz-deleted-recordings',
      type: 'single',
      objective: 'set-limits',
      prompt: {
        es: 'El agente de una discográfica busca grabaciones para las radios. Solo tiene que encontrarlas y enviar una copia, pero le dieron una herramienta que también puede borrar el original. Un día borró 30 originales. ¿Qué lo habría impedido?',
        en: 'A record label’s agent looks for recordings for radio stations. It only has to find them and send a copy, but it was given a tool that can also delete the original. One day it deleted 30 originals. What would have prevented it?',
      },
      options: [
        {
          id: 'read-only-tool',
          text: {
            es: 'Darle una herramienta que busque y copie, sin poder borrar',
            en: 'Giving it a tool that finds and copies but can’t delete',
          },
          correct: true,
          why: {
            es: 'Su trabajo no pide borrar nada. Si no tiene con qué hacerlo, da igual lo que decida el modelo.',
            en: 'Its job never calls for deleting. If it has nothing to do it with, what the model decides makes no difference.',
          },
        },
        {
          id: 'keep-trace',
          text: {
            es: 'Guardar una traza de cada grabación que el agente abre',
            en: 'Keeping a trace of each recording that the agent opens',
          },
          correct: false,
          why: {
            es: 'Con la traza se sabría qué borró y por qué. Para entonces, las 30 grabaciones ya no están.',
            en: 'The trace would show what it deleted and why. By then, the 30 recordings are gone.',
          },
        },
        {
          id: 'prompt-rule',
          text: {
            es: 'Escribir en el prompt que está prohibido borrar grabaciones',
            en: 'Writing in the prompt that deleting recordings is forbidden',
          },
          correct: false,
          why: {
            es: 'Puede reducir el riesgo, pero el agente seguiría teniendo con qué borrar. El modelo puede equivocarse o no seguir la regla.',
            en: 'It may lower the risk, but the agent would still have something to delete with. The model can make a mistake or not follow the rule.',
          },
        },
        {
          id: 'fewer-laps',
          text: {
            es: 'Bajar a la mitad el número de vueltas que puede dar por caso',
            en: 'Cutting in half the number of rounds it may take for each case',
          },
          correct: false,
          why: {
            es: 'Con menos vueltas quizá habría borrado menos. Ese límite cuenta vueltas y no mira qué se hace en ellas.',
            en: 'With fewer rounds it might have deleted fewer. That limit counts rounds and doesn’t look at what is done in them.',
          },
        },
      ],
    },
    {
      id: 'quiz-auction-house',
      type: 'single',
      objective: 'choose-agent-or-flow',
      prompt: {
        es: 'Una casa de subastas recibe objetos distintos todos los días. Con cada uno hace lo mismo: un modelo describe la foto, y un programa le asigna un número al objeto, lo guarda en el catálogo y le avisa al dueño. ¿Con qué conviene hacerlo?',
        en: 'An auction house receives different objects every day. It does the same with each one: a model describes the photo, and a program gives the object a number, saves it in the catalog and notifies the owner. What should it use?',
      },
      options: [
        {
          id: 'workflow-same-steps',
          text: {
            es: 'Un flujo de trabajo, porque los pasos son iguales con cada objeto',
            en: 'A workflow, because the steps are the same for each object',
          },
          correct: true,
          why: {
            es: 'Cambia lo que entra, y el camino es el mismo. Un flujo puede llamar a un modelo en uno de sus pasos.',
            en: 'What comes in changes, and the path is the same. A workflow can call a model in one of its steps.',
          },
        },
        {
          id: 'agent-different-objects',
          text: {
            es: 'Un agente, porque cada objeto que llega es distinto del anterior',
            en: 'An agent, because each object that arrives is different from the last',
          },
          correct: false,
          why: {
            es: 'Un reloj y un cuadro pasan por los mismos cuatro pasos. No hay nada que elegir sobre la marcha.',
            en: 'A clock and a painting go through the same four steps. There is nothing to choose along the way.',
          },
        },
        {
          id: 'agent-uses-model',
          text: {
            es: 'Un agente, porque uno de los pasos necesita un modelo de lenguaje',
            en: 'An agent, because one of the steps needs a language model',
          },
          correct: false,
          why: {
            es: 'Usar un modelo no convierte el trabajo en uno para agentes. Aquí el modelo escribe la descripción y no decide qué sigue.',
            en: 'Using a model doesn’t make it a job for an agent. Here the model writes the description and doesn’t decide what comes next.',
          },
        },
        {
          id: 'prompt-knows-enough',
          text: {
            es: 'Un solo prompt, porque el modelo ya sabe describir bien las fotos',
            en: 'A single prompt, because the model can already describe photos well',
          },
          correct: false,
          why: {
            es: 'Un prompt da la descripción. Faltaría asignar el número, guardar el objeto y avisarle al dueño.',
            en: 'A prompt gives you the description. Somebody would still have to number the object, save it and notify the owner.',
          },
        },
      ],
    },
    {
      id: 'quiz-cheerful-menu',
      type: 'single',
      objective: 'choose-agent-or-flow',
      prompt: {
        es: 'Un restaurante quiere reescribir, por una vez, la descripción de sus 12 platos con un tono más alegre. La dueña tiene el texto actual y leerá el nuevo antes de imprimirlo. Un vendedor le ofrece un agente con cinco herramientas. ¿Qué conviene probar primero?',
        en: 'A restaurant wants to rewrite the descriptions of its 12 dishes once, in a more cheerful tone. The owner has the current text and will read the new one before printing it. A salesperson offers her an agent with five tools. What should she try first?',
      },
      options: [
        {
          id: 'one-prompt',
          text: {
            es: 'Un prompt con el texto de los 12 platos y el tono que busca',
            en: 'A prompt with the text of the 12 dishes and the tone she wants',
          },
          correct: true,
          why: {
            es: 'Todo lo necesario cabe en una solicitud, y ella revisa el resultado. No hay sistemas que consultar ni pasos que elegir.',
            en: 'Everything needed fits in one request, and she checks the result. There are no systems to look things up in and no steps to choose.',
          },
        },
        {
          id: 'limited-agent',
          text: {
            es: 'El agente, con pocas vueltas permitidas para que le cueste menos',
            en: 'The agent, with few rounds allowed so that it costs her less',
          },
          correct: false,
          why: {
            es: 'Un límite de pasos controla el gasto de un agente que hace falta. Aquí no hay pasos que dependan de otros.',
            en: 'A step limit controls the cost of an agent you need. Here no step depends on another.',
          },
        },
        {
          id: 'nightly-workflow',
          text: {
            es: 'Un flujo de trabajo que cada noche reescriba uno de los 12 platos',
            en: 'A workflow that rewrites one of the 12 dishes every night',
          },
          correct: false,
          why: {
            es: 'Vale la pena armar un flujo cuando el trabajo se repite. Este se hace una sola vez, y así tardaría 12 noches.',
            en: 'A workflow is worth setting up when the work repeats. This is done once, and it would take 12 nights.',
          },
        },
        {
          id: 'agent-with-approval',
          text: {
            es: 'El agente, con una aprobación de la dueña antes de cada plato',
            en: 'The agent, with the owner’s approval before each of the dishes',
          },
          correct: false,
          why: {
            es: 'Reescribir un borrador no tiene riesgo, y ella ya lo leerá antes de imprimir. Serían 12 avisos para algo que se puede corregir.',
            en: 'Rewriting a draft carries no risk, and she is going to read it before printing. It would be 12 notifications for something that can be corrected.',
          },
        },
      ],
    },
    {
      id: 'quiz-university-jobs',
      type: 'single',
      objective: 'describe-applications',
      prompt: {
        es: 'Una universidad quiere estrenar un agente y tiene cuatro ideas. ¿En cuál ayuda más un agente sin dejar en sus manos una decisión grave?',
        en: 'A university wants to try its first agent and has four ideas. In which one does an agent help most, without a serious decision being left in its hands?',
      },
      options: [
        {
          id: 'change-schedule',
          text: {
            es: 'Ayudar a cambiar de horario: ver cupos y requisitos, y proponer opciones',
            en: 'Helping with a schedule change: checking open spots and requirements, and suggesting options',
          },
          correct: true,
          why: {
            es: 'Pasa por varios sistemas, y si un grupo está lleno hay que buscar otro. El estudiante elige al final.',
            en: 'It goes through several systems, and if one section is full it has to look for another. The student makes the final choice.',
          },
        },
        {
          id: 'remove-scholarships',
          text: {
            es: 'Decidir qué estudiantes pierden la beca después de leer sus expedientes',
            en: 'Reading students’ files and deciding which ones lose their scholarship',
          },
          correct: false,
          why: {
            es: 'Un error le puede costar la carrera a alguien. Ahí una persona dirige el trabajo, y el agente puede reunir la información.',
            en: 'A mistake can cost somebody their degree. A person should lead that work, and the agent can gather the information.',
          },
        },
        {
          id: 'grade-average',
          text: {
            es: 'Calcular el promedio de cada estudiante al final del semestre, con una fórmula',
            en: 'Working out each student’s average at the end of the term, with a formula',
          },
          correct: false,
          why: {
            es: 'La regla es una sola y el resultado es exacto. Un programa común lo hace sin un modelo.',
            en: 'There is one rule and the result is exact. An ordinary program does it without a model.',
          },
        },
        {
          id: 'exam-calendar',
          text: {
            es: 'Enviarles a todos el calendario de exámenes el primer día de clases',
            en: 'Sending everybody the exam calendar on the first day of classes',
          },
          correct: false,
          why: {
            es: 'Son pasos fijos que se repiten cada semestre. Para eso basta un flujo de trabajo.',
            en: 'Those are fixed steps that repeat every term. A workflow is enough for that.',
          },
        },
      ],
    },
    {
      id: 'quiz-bookshops',
      type: 'single',
      objective: 'ready-or-built',
      prompt: {
        es: 'Una cadena de librerías quiere dos cosas: que sus empleados pregunten por las ventas con sus propias palabras, sin programar nada, y que un agente escrito por su programadora atienda a los lectores. ¿Qué conviene usar?',
        en: 'A chain of bookstores wants two things: for its employees to ask about sales in their own words, with no programming, and for an agent written by its programmer to serve readers. What should it use?',
      },
      options: [
        {
          id: 'quick-then-strands',
          text: {
            es: 'AWS Quick para los empleados y Strands Agents para escribir el agente',
            en: 'AWS Quick for the employees and Strands Agents for writing the agent',
          },
          correct: true,
          why: {
            es: 'AWS Quick ya trae los agentes que responden sobre los datos de la empresa.[^what-is-quick] Strands Agents es un kit para quien programa uno propio.[^strands-agents]',
            en: 'AWS Quick already comes with agents that answer questions about the company’s data.[^what-is-quick] Strands Agents is a toolkit for people who code their own.[^strands-agents]',
          },
        },
        {
          id: 'strands-then-quick',
          text: {
            es: 'Strands Agents para los empleados y AWS Quick para escribir el agente',
            en: 'Strands Agents for the employees and AWS Quick for writing the agent',
          },
          correct: false,
          why: {
            es: 'Están al revés. Strands Agents pide programar, y los empleados solo quieren preguntar.',
            en: 'They are the wrong way around. Strands Agents takes programming, and the employees only want to ask questions.',
          },
        },
        {
          id: 'transform-then-agentcore',
          text: {
            es: 'AWS Transform para los empleados y Amazon Bedrock AgentCore para el agente',
            en: 'AWS Transform for the employees and Amazon Bedrock AgentCore for the agent',
          },
          correct: false,
          why: {
            es: 'AgentCore serviría para poner en marcha el agente. Pero AWS Transform moderniza sistemas antiguos, y no responde preguntas sobre ventas.',
            en: 'AgentCore would do for running the agent. But AWS Transform modernizes old systems, and it doesn’t answer questions about sales.',
          },
        },
        {
          id: 'lambda-then-kiro',
          text: {
            es: 'AWS Lambda para los empleados y Kiro para que converse con los lectores',
            en: 'AWS Lambda for the employees and Kiro for talking with the readers',
          },
          correct: false,
          why: {
            es: 'Lambda ejecuta código que alguien tiene que escribir. Kiro ayuda a la programadora con su trabajo, y los lectores no conversan con él.',
            en: 'Lambda runs code that somebody has to write. Kiro helps the programmer with her work, and readers don’t talk to it.',
          },
        },
      ],
    },
    {
      id: 'quiz-sailing-club',
      type: 'single',
      objective: 'ready-or-built',
      prompt: {
        es: 'El agente de un club de vela puede hacer pagos, y ninguno debe salir sin aprobación, decida lo que decida el modelo. Está escrito con Strands Agents y hasta hoy solo funciona en la computadora de la programadora. El mes próximo lo usarán 900 socios. ¿Qué conviene hacer?',
        en: 'A sailing club’s agent can make payments, and none may go out without approval, whatever the model decides. It is written with Strands Agents, and so far it only runs on the programmer’s laptop. Next month 900 members will use it. What should the club do?',
      },
      options: [
        {
          id: 'agentcore-and-policy',
          text: {
            es: 'Ponerlo en marcha en Amazon Bedrock AgentCore y fijar ahí la regla de los pagos',
            en: 'Run it on Amazon Bedrock AgentCore and set the payment rule there',
          },
          correct: true,
          why: {
            es: 'AgentCore pone en marcha agentes escritos con Strands Agents.[^agentcore-overview] Policy in AgentCore revisa la regla fuera del código del agente, antes de permitir la herramienta de pagos.[^bedrock-agentcore-policy]',
            en: 'AgentCore runs agents written with Strands Agents.[^agentcore-overview] Policy in AgentCore checks the rule outside the agent’s code, before allowing the payment tool.[^bedrock-agentcore-policy]',
          },
        },
        {
          id: 'write-again',
          text: {
            es: 'Escribirlo otra vez, porque Strands Agents no se puede usar con Amazon Bedrock AgentCore',
            en: 'Write it again, because Strands Agents can’t be used with Amazon Bedrock AgentCore',
          },
          correct: false,
          why: {
            es: 'Se pueden usar juntos. Uno sirve para escribir el agente y el otro para ponerlo en marcha.[^agentcore-overview]',
            en: 'They can be used together. One is for writing the agent and the other for running it.[^agentcore-overview]',
          },
        },
        {
          id: 'prompt-on-laptop',
          text: {
            es: 'Dejarlo en esa computadora y repetir la regla de los pagos en el prompt del agente',
            en: 'Leave it on that laptop and repeat the payment rule in the agent’s prompt',
          },
          correct: false,
          why: {
            es: 'Si la computadora se apaga, 900 personas se quedan sin servicio. Y una regla en el prompt depende de que el modelo la siga.',
            en: 'If the laptop is switched off, 900 people lose the service. And a rule in the prompt depends on the model following it.',
          },
        },
        {
          id: 'transform',
          text: {
            es: 'Pasarlo a AWS Transform, que moderniza el agente y aprueba cada uno de los pagos',
            en: 'Move it to AWS Transform, which modernizes the agent and approves each payment',
          },
          correct: false,
          why: {
            es: 'AWS Transform es para sistemas antiguos, y este agente es nuevo. Además, la aprobación la tiene que dar una persona del club.',
            en: 'AWS Transform is for old systems, and this agent is new. Besides, the approval has to come from a person at the club.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-role',
      front: {
        es: 'Usted le da una meta a un agente. ¿Qué hace él?',
        en: 'You give an agent a goal. What does it do?',
      },
      back: {
        es: 'Elige un paso, usa una herramienta, lee el resultado y vuelve a elegir hasta llegar a la meta o a un límite.',
        en: 'It chooses a step, uses a tool, reads the result and chooses again until it reaches the goal or a limit.',
      },
    },
    {
      id: 'card-which-one',
      front: {
        es: '¿Prompt, flujo de trabajo o agente?',
        en: 'Prompt, workflow or agent?',
      },
      back: {
        es: 'Un prompt si basta una respuesta. Un flujo si los pasos son siempre los mismos. Un agente si dependen de lo que aparece y nadie puede escribirlos antes.',
        en: 'A prompt if one answer is enough. A workflow if the steps are always the same. An agent if they depend on what turns up and nobody can write them down beforehand.',
      },
    },
    {
      id: 'card-approval',
      front: {
        es: '¿Cuándo se pide la aprobación de una persona?',
        en: 'When is human approval asked for?',
      },
      back: {
        es: 'Antes de una acción de riesgo, como pagar o borrar. Mientras nadie apruebe, la acción no ocurre.',
        en: 'Before a risky action, such as paying or deleting. Until somebody approves, the action doesn’t happen.',
      },
    },
    {
      id: 'card-good-notice',
      front: {
        es: '¿Qué debe mostrar un aviso que pide aprobación?',
        en: 'What should a notification that asks for approval show?',
      },
      back: {
        es: 'La acción, el motivo y los datos que la persona necesita para decidir.',
        en: 'The action, the reason and the data the person needs to decide.',
      },
    },
    {
      id: 'card-trace',
      front: {
        es: '¿Qué guarda la traza de un agente?',
        en: 'What does an agent’s trace keep?',
      },
      back: {
        es: 'Cada paso: qué decidió, qué herramienta usó y qué recibió. No detiene nada.',
        en: 'Each step: what it decided, which tool it used and what it got back. It stops nothing.',
      },
    },
    {
      id: 'card-does-it-help',
      front: {
        es: '¿Cómo sabe una empresa si su agente ayuda?',
        en: 'How does a business know whether its agent helps?',
      },
      back: {
        es: 'Mide el mismo trabajo antes y después, por ejemplo los días que tarda un caso.',
        en: 'It measures the same job before and after, for example the days a case takes.',
      },
    },
    {
      id: 'card-strands-agentcore',
      front: {
        es: '¿Para qué sirven Strands Agents y Amazon Bedrock AgentCore?',
        en: 'What are Strands Agents and Amazon Bedrock AgentCore for?',
      },
      back: {
        es: 'Strands Agents, para escribir un agente. AgentCore, para ponerlo en marcha. Se pueden usar juntos.',
        en: 'Strands Agents is for writing an agent. AgentCore is for running it. They can be used together.',
      },
    },
  ],
}
