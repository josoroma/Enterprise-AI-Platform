import type { Lesson } from '@/lib/content/schema'

export const AWS_GENAI_SERVICES: Lesson = {
  id: 'aws-genai-services',
  title: {
    es: 'El servicio de AWS depende de cuánto quiera operar usted',
    en: 'The right AWS service depends on how much you want to run',
  },
  summary: {
    es: 'En una cooperativa de cacao, la contadora quiere preguntar por las ventas con sus palabras, y el programador, escribir más rápido el sistema de pedidos. Elija un servicio de IA generativa de AWS según quién lo va a usar, y separe lo que protege AWS de lo que le toca a usted.',
    en: 'At a cacao cooperative, the accountant wants to ask about sales in her own words, and the programmer wants to write the order system faster. Choose an AWS generative AI service based on who is going to use it, and separate what AWS protects from what is up to you.',
  },
  minutes: 35,
  reviewed: '2026-12-15',
  objectives: [
    {
      id: 'choose-a-door',
      text: {
        es: 'Elegir entre una herramienta lista, un modelo administrado y un modelo propio según quién lo va a usar y cuánto quiere operar.',
        en: 'Choose between a ready-made tool, a managed model and a model of your own based on who will use it and how much they want to run.',
      },
      tasks: ['2.3'],
      sections: ['three-doors', 'more-control'],
    },
    {
      id: 'identify-service',
      text: {
        es: 'Identificar el servicio de AWS que corresponde a una necesidad de IA generativa.',
        en: 'Identify the AWS service that fits a generative AI need.',
      },
      tasks: ['2.3'],
      sections: ['managed-model', 'more-control', 'people-and-agents'],
    },
    {
      id: 'describe-advantages',
      text: {
        es: 'Describir las ventajas de crear sobre los servicios de AWS y el trabajo que no quitan.',
        en: 'Describe the advantages of building on AWS services, and the work they don’t take away.',
      },
      tasks: ['2.3'],
      sections: ['what-you-gain'],
    },
    {
      id: 'split-protection',
      text: {
        es: 'Distinguir lo que protege AWS de lo que sigue siendo responsabilidad del cliente.',
        en: 'Tell what AWS protects from what stays the customer’s responsibility.',
      },
      tasks: ['2.3'],
      sections: ['who-protects-what'],
    },
  ],
  sections: [
    {
      id: 'three-doors',
      title: {
        es: 'Cada persona necesita una puerta distinta',
        en: 'Each person needs a different door',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Esta semana, la contadora de una cooperativa de cacao de Guayas, Ecuador, pidió «IA» para preguntar por las ventas con sus palabras. El programador también la quiere, para escribir más rápido el sistema de pedidos. A los compradores les gustaría consultar los lotes de cacao en el sitio web. Y la universidad, que estudia los granos, va a entrenar un modelo con 20,000 fotos.',
            en: 'This week, the accountant at a cacao cooperative in Guayas, Ecuador, said she needs “AI” to ask about sales in her own words. The programmer wants it too, to write the order system faster. Buyers would like to ask about cacao lots on the website. And the university, which studies the beans, is going to train a model on 20,000 photos.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Todos le dijeron lo mismo a Rosa Elena, la directora: «Eso lo tiene AWS». Ella buscó y encontró una lista larga de servicios con nombres que no le dicen nada. Necesita saber cuál le sirve a cada uno y quién va a mantenerlo funcionando. En el laboratorio aparecen tres términos:',
            en: 'They all told Rosa Elena, the director, the same thing: “AWS has that.” She looked and found a long list of services with names that mean nothing to her. She needs to know which one suits each person, and who is going to keep it running. Three terms come up in the lab:',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: '**Agente de IA** (AI agent): sistema que usa un modelo para elegir el siguiente paso, usa herramientas y lee el resultado hasta cumplir una meta.',
              en: '**AI agent** (agente de IA): a system that uses a model to choose the next step, uses tools and reads the result until it reaches a goal.',
            },
            {
              es: '**Modelo administrado** (managed model): modelo que AWS mantiene funcionando y usted solo usa.',
              en: '**Managed model** (modelo administrado): a model that AWS keeps running and you only use.',
            },
            {
              es: '**Modelo abierto** (open model): modelo ya entrenado que usted puede descargar y usar dentro de lo que permite su licencia.',
              en: '**Open model** (modelo abierto): a model, already trained, that you can download and use as its license allows.',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Cada camino del laboratorio termina en el nombre de un servicio o una herramienta de AWS. No hace falta que los conozca. Empiece por el caso de la contadora, que ya está abierto, y siga con los otros seis. Si una respuesta no va con el caso, el laboratorio le dice por qué y usted elige otra. Fíjese en cuáles terminan con un equipo que entrena un modelo o elige sus máquinas.',
            en: 'Every path in the lab ends at the name of an AWS service or tool. You don’t need to know any of them yet. Start with the accountant’s case, which is already open, and then do the other six. If an answer doesn’t fit the case, the lab tells you why and you choose another. Notice which ones end with a team that trains a model or chooses its machines.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'decision-path',
            questions: [
              {
                id: 'make',
                text: {
                  es: '¿Hay que crear algo, o basta con abrir una herramienta y usarla?',
                  en: 'Does something have to be built, or is it enough to open a tool and use it?',
                },
                answers: [
                  {
                    id: 'use',
                    label: {
                      es: 'Abrir y usar',
                      en: 'Open and use',
                    },
                    to: 'who',
                  },
                  {
                    id: 'build',
                    label: {
                      es: 'Crear algo',
                      en: 'Build something',
                    },
                    to: 'model',
                  },
                ],
              },
              {
                id: 'who',
                text: {
                  es: '¿Quién la va a usar?',
                  en: 'Who is going to use it?',
                },
                answers: [
                  {
                    id: 'office',
                    label: {
                      es: 'Alguien de la oficina',
                      en: 'Someone in the office',
                    },
                    to: 'quick',
                  },
                  {
                    id: 'coder',
                    label: {
                      es: 'Quien escribe software',
                      en: 'Someone who writes software',
                    },
                    to: 'kiro',
                  },
                ],
              },
              {
                id: 'model',
                text: {
                  es: '¿Quiere el equipo entrenar el modelo o elegir las máquinas donde corre?',
                  en: 'Does the team want to train the model, or choose the machines it runs on?',
                },
                answers: [
                  {
                    id: 'yes',
                    label: {
                      es: 'Sí',
                      en: 'Yes',
                    },
                    to: 'exists',
                  },
                  {
                    id: 'no',
                    label: {
                      es: 'No',
                      en: 'No',
                    },
                    to: 'acts',
                  },
                ],
              },
              {
                id: 'exists',
                text: {
                  es: '¿Ya existe un modelo que sirva?',
                  en: 'Is there already a model that would do?',
                },
                answers: [
                  {
                    id: 'yes',
                    label: {
                      es: 'Sí',
                      en: 'Yes',
                    },
                    to: 'jumpstart',
                  },
                  {
                    id: 'no',
                    label: {
                      es: 'No',
                      en: 'No',
                    },
                    to: 'sagemaker',
                  },
                ],
              },
              {
                id: 'acts',
                text: {
                  es: '¿La aplicación solo responde, o es un agente que actúa?',
                  en: 'Does the application only answer, or is it an agent that acts?',
                },
                answers: [
                  {
                    id: 'answers',
                    label: {
                      es: 'Solo responde',
                      en: 'Only answers',
                    },
                    to: 'bedrock',
                  },
                  {
                    id: 'agent',
                    label: {
                      es: 'Es un agente',
                      en: 'It is an agent',
                    },
                    to: 'stage',
                  },
                ],
              },
              {
                id: 'stage',
                text: {
                  es: '¿Qué falta: escribir el agente, o tenerlo en marcha para mucha gente?',
                  en: 'What is missing: writing the agent, or running it for many people?',
                },
                answers: [
                  {
                    id: 'write',
                    label: {
                      es: 'Escribirlo',
                      en: 'Writing it',
                    },
                    to: 'strands',
                  },
                  {
                    id: 'run',
                    label: {
                      es: 'Tenerlo en marcha',
                      en: 'Running it',
                    },
                    to: 'agentcore',
                  },
                ],
              },
            ],
            ends: [
              {
                id: 'quick',
                label: {
                  es: 'AWS Quick',
                  en: 'AWS Quick',
                },
                note: {
                  es: 'Responde preguntas sobre los datos de la empresa y automatiza tareas. La guía del examen lo llama Amazon Quick.',
                  en: 'It answers questions about the company’s data and automates tasks. The exam guide calls it Amazon Quick.',
                },
              },
              {
                id: 'kiro',
                label: {
                  es: 'Kiro',
                  en: 'Kiro',
                },
                note: {
                  es: 'Trabaja junto a la persona que programa, desde la idea hasta el código.',
                  en: 'It works beside the person who programs, from the idea to the code.',
                },
              },
              {
                id: 'jumpstart',
                label: {
                  es: 'SageMaker JumpStart',
                  en: 'SageMaker JumpStart',
                },
                note: {
                  es: 'Un catálogo de modelos ya entrenados que el equipo instala en máquinas que elige.',
                  en: 'A catalog of trained models that the team installs on machines it chooses.',
                },
              },
              {
                id: 'sagemaker',
                label: {
                  es: 'Amazon SageMaker AI',
                  en: 'Amazon SageMaker AI',
                },
                note: {
                  es: 'El lugar para entrenar un modelo propio y ponerlo en uso.',
                  en: 'The place to train a model of your own and put it into use.',
                },
              },
              {
                id: 'bedrock',
                label: {
                  es: 'Amazon Bedrock',
                  en: 'Amazon Bedrock',
                },
                note: {
                  es: 'Modelos de varias empresas para usar desde su aplicación, sin máquinas que cuidar.',
                  en: 'Models from several companies to use from your application, with no machines to look after.',
                },
              },
              {
                id: 'strands',
                label: {
                  es: 'Strands Agents',
                  en: 'Strands Agents',
                },
                note: {
                  es: 'Un kit de código abierto para definir el modelo y las herramientas de un agente.',
                  en: 'An open source toolkit to define the model and the tools of an agent.',
                },
              },
              {
                id: 'agentcore',
                label: {
                  es: 'Amazon Bedrock AgentCore',
                  en: 'Amazon Bedrock AgentCore',
                },
                note: {
                  es: 'Pone agentes en marcha, con sesiones separadas, identidad y memoria, y deja ver qué hizo cada uno.',
                  en: 'It runs agents, with separate sessions, identity and memory, and lets you see what each one did.',
                },
              },
            ],
            cases: [
              {
                id: 'sales',
                text: {
                  es: 'La contadora quiere preguntar por las ventas con sus palabras',
                  en: 'The accountant wants to ask about sales in her own words',
                },
                path: [
                  {
                    question: 'make',
                    answer: 'use',
                    why: {
                      es: 'Quiere respuestas, no una aplicación.',
                      en: 'She wants answers, not an application.',
                    },
                  },
                  {
                    question: 'who',
                    answer: 'office',
                    why: {
                      es: 'Es una empleada que trabaja con hojas de cálculo.',
                      en: 'She is an employee who works with spreadsheets.',
                    },
                  },
                ],
              },
              {
                id: 'orders',
                text: {
                  es: 'Un programador quiere ayuda para escribir el sistema de pedidos',
                  en: 'A programmer wants help writing the order system',
                },
                path: [
                  {
                    question: 'make',
                    answer: 'use',
                    why: {
                      es: 'El sistema lo crea él. Lo que pide es una herramienta que ya existe.',
                      en: 'He builds the system. What he asks for is a tool that already exists.',
                    },
                  },
                  {
                    question: 'who',
                    answer: 'coder',
                    why: {
                      es: 'Trabaja con un proyecto de código.',
                      en: 'He works on a code project.',
                    },
                  },
                ],
              },
              {
                id: 'lots',
                text: {
                  es: 'Los compradores podrán consultar los lotes en el sitio web',
                  en: 'Buyers will be able to ask about lots on the website',
                },
                path: [
                  {
                    question: 'make',
                    answer: 'build',
                    why: {
                      es: 'Es una aplicación nueva de la cooperativa.',
                      en: 'It is a new application of the cooperative.',
                    },
                  },
                  {
                    question: 'model',
                    answer: 'no',
                    why: {
                      es: 'Les sirve un modelo que otro cuide.',
                      en: 'A model that somebody else looks after will do.',
                    },
                  },
                  {
                    question: 'acts',
                    answer: 'answers',
                    why: {
                      es: 'Contesta preguntas y no cambia nada.',
                      en: 'It answers questions and changes nothing.',
                    },
                  },
                ],
              },
              {
                id: 'beans',
                text: {
                  es: 'La universidad entrenará un modelo con 20,000 fotos de granos',
                  en: 'The university will train a model with 20,000 photos of beans',
                },
                path: [
                  {
                    question: 'make',
                    answer: 'build',
                    why: {
                      es: 'Nadie ofrece ese modelo hecho.',
                      en: 'Nobody offers that model ready-made.',
                    },
                  },
                  {
                    question: 'model',
                    answer: 'yes',
                    why: {
                      es: 'Lo que quieren es entrenar.',
                      en: 'Training is what they want.',
                    },
                  },
                  {
                    question: 'exists',
                    answer: 'no',
                    why: {
                      es: 'Ninguno conoce los defectos de sus granos.',
                      en: 'None knows the defects of their beans.',
                    },
                  },
                ],
              },
              {
                id: 'open-model',
                text: {
                  es: 'El equipo quiere un modelo abierto instalado en máquinas que él elige',
                  en: 'The team wants an open model installed on machines it chooses',
                },
                path: [
                  {
                    question: 'make',
                    answer: 'build',
                    why: {
                      es: 'Hay que ponerlo en marcha.',
                      en: 'It has to be set up.',
                    },
                  },
                  {
                    question: 'model',
                    answer: 'yes',
                    why: {
                      es: 'Quiere decidir en qué máquinas corre.',
                      en: 'It wants to decide which machines it runs on.',
                    },
                  },
                  {
                    question: 'exists',
                    answer: 'yes',
                    why: {
                      es: 'El modelo abierto ya está entrenado.',
                      en: 'The open model is already trained.',
                    },
                  },
                ],
              },
              {
                id: 'pickup',
                text: {
                  es: 'Escribir un agente que revise el clima y proponga fechas de recolección',
                  en: 'Write an agent that checks the weather and suggests harvest dates',
                },
                path: [
                  {
                    question: 'make',
                    answer: 'build',
                    why: {
                      es: 'El agente todavía no existe.',
                      en: 'The agent does not exist yet.',
                    },
                  },
                  {
                    question: 'model',
                    answer: 'no',
                    why: {
                      es: 'Usará un modelo administrado.',
                      en: 'It will use a managed model.',
                    },
                  },
                  {
                    question: 'acts',
                    answer: 'agent',
                    why: {
                      es: 'Consulta herramientas y decide pasos.',
                      en: 'It calls tools and decides steps.',
                    },
                  },
                  {
                    question: 'stage',
                    answer: 'write',
                    why: {
                      es: 'Falta definir su modelo y sus herramientas.',
                      en: 'Its model and its tools still have to be defined.',
                    },
                  },
                ],
              },
              {
                id: 'producers',
                text: {
                  es: 'Ese agente ya funciona en una computadora; ahora lo usarán 300 productores',
                  en: 'That agent already works on a laptop; now 300 producers will use it',
                },
                path: [
                  {
                    question: 'make',
                    answer: 'build',
                    why: {
                      es: 'Es una aplicación de la cooperativa.',
                      en: 'It is an application of the cooperative.',
                    },
                  },
                  {
                    question: 'model',
                    answer: 'no',
                    why: {
                      es: 'El modelo sigue siendo administrado.',
                      en: 'The model is still a managed one.',
                    },
                  },
                  {
                    question: 'acts',
                    answer: 'agent',
                    why: {
                      es: 'Es el mismo agente.',
                      en: 'It is the same agent.',
                    },
                  },
                  {
                    question: 'stage',
                    answer: 'run',
                    why: {
                      es: 'Cada productor necesita su propia conversación, y alguien tiene que ver qué hace el agente.',
                      en: 'Each producer needs a separate conversation, and somebody has to see what the agent does.',
                    },
                  },
                ],
              },
            ],
            finding: {
              es: 'Los siete casos llegaron a siete finales distintos. El camino dependió de quién va a usar la herramienta, de cuánto quiere controlar el equipo y de si hace falta un agente.',
              en: 'The seven cases reached seven different ends. The path depended on who will use the tool, how much the team wants to control and whether an agent is needed.',
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Solo en dos de los siete casos el equipo entrena un modelo o elige las máquinas: el de la universidad y el del modelo abierto. En los otros cinco, nadie tiene que ocuparse de eso. Los siete finales se agrupan en tres puertas, parecidas a las tres capas en que AWS ordena lo que ofrece para la IA generativa (generative AI):[^choosing-generative-ai-service]',
            en: 'In only two of the seven cases does the team train a model or choose the machines: the university’s and the one with the open model. In the other five, nobody has to deal with that. The seven ends fall into three groups, which this lesson calls doors. They are much like the three layers AWS uses to sort what it offers for generative AI (IA generativa):[^choosing-generative-ai-service]',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: '**Herramientas listas.** Una persona las abre y las usa, sin un modelo que mantener. Son AWS Quick y Kiro.',
              en: '**Ready-made tools.** A person opens them and uses them, with no model to look after. They are AWS Quick and Kiro.',
            },
            {
              es: '**Piezas para crear con un modelo administrado.** La cooperativa hace la aplicación o el agente, y AWS mantiene funcionando el modelo. Aquí están Amazon Bedrock, Strands Agents y Amazon Bedrock AgentCore.',
              en: '**Parts for building with a managed model.** The cooperative makes the application or the agent, and AWS keeps the model running. Here you find Amazon Bedrock, Strands Agents and Amazon Bedrock AgentCore.',
            },
            {
              es: '**Opciones para entrenar un modelo o ponerlo en marcha por su cuenta.** El equipo decide más cosas y responde por más cosas. Son Amazon SageMaker AI y SageMaker JumpStart.',
              en: '**Options for training a model or setting one up yourself.** The team decides more things and answers for more things. They are Amazon SageMaker AI and SageMaker JumpStart.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'idea',
          title: {
            es: 'Cuanto más controla, más tiene que operar',
            en: 'The more you control, the more you have to run',
          },
          body: {
            es: 'Operar es poner en marcha, vigilar, corregir y pagar lo que está encendido. Si le sirve un modelo que ya existe, la guía de AWS aconseja, en la mayoría de los casos, empezar por la opción que menos trabajo le deje.[^choosing-generative-ai-service] Tome más control cuando pueda decir para qué lo necesita.',
            en: 'Running something means starting it, watching it, fixing it and paying for what is switched on. If a model that already exists will do, AWS’s guide says that in most cases you should begin with the option that leaves you the least to run.[^choosing-generative-ai-service] Take on more control when you can say what you need it for.',
          },
        },
      ],
    },
    {
      id: 'managed-model',
      title: {
        es: 'Bedrock le da el modelo, usted pone la aplicación',
        en: 'Bedrock gives you the model, you bring the application',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Una fábrica de chocolate quiere saber qué lotes de cacao quedan de la última cosecha. Hoy escribe un correo y espera un día. Rosa Elena quiere que cualquier comprador lo pregunte en un chat del sitio web y lea la respuesta ahí mismo. En el laboratorio, ese caso terminó en Amazon Bedrock.',
            en: 'A chocolate maker wants to know which cacao lots are left from the last harvest. Today it sends an email and waits a day. Rosa Elena wants any buyer to be able to ask in a chat on the website and read the answer right there. In the lab, that case ended at Amazon Bedrock.',
          },
        },
        {
          kind: 'text',
          body: {
            es: '[[amazon-bedrock|Amazon Bedrock]] es un servicio de AWS que da acceso a modelos de varias empresas por medio de una API, sin que usted maneje servidores.[^what-is-bedrock][^bedrock-or-sagemaker] Una API es la forma en que un programa le pide algo a otro y recibe la respuesta. Bedrock es un servicio administrado (managed service): AWS se ocupa de los servidores y usted lo usa.',
            en: '[[amazon-bedrock|Amazon Bedrock]] is an AWS service that gives access to models from several companies through an API, with no servers for you to manage.[^what-is-bedrock][^bedrock-or-sagemaker] An API is the way one program asks another for something and gets the answer. Bedrock is a managed service (servicio administrado): AWS looks after the servers and you use it.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Ahí hay modelos fundacionales (foundation models, FM). Cada uno se entrenó con una enorme cantidad de datos variados y sirve para muchas tareas. [[amazon-nova|Amazon Nova]] es una familia de modelos de ese tipo creada por Amazon,[^what-is-nova-2] y Claude es una familia de otra empresa, Anthropic.[^bedrock-or-sagemaker] Bedrock es el lugar donde están. Usted elige uno, y ese modelo escribe la respuesta.',
            en: 'The models there are foundation models (modelos fundacionales, FM). Each one was trained on an enormous amount of varied data and can do many tasks. [[amazon-nova|Amazon Nova]] is a family of such models made by Amazon,[^what-is-nova-2] and Claude is a family from another company, Anthropic.[^bedrock-or-sagemaker] Bedrock is the place where you find them. You choose one, and that model writes the answer.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Las tres partes del chat de los lotes',
            en: 'The three parts of the chat about lots',
          },
          columns: [
            { es: 'Parte', en: 'Part' },
            { es: 'Qué hace', en: 'What it does' },
            { es: 'Quién se ocupa', en: 'Who takes care of it' },
          ],
          rows: [
            [
              {
                es: 'El servicio: Amazon Bedrock',
                en: 'The service: Amazon Bedrock',
              },
              {
                es: 'Recibe la solicitud y la lleva al modelo',
                en: 'Receives the request and takes it to the model',
              },
              { es: 'AWS', en: 'AWS' },
            ],
            [
              {
                es: 'El modelo: uno de Amazon Nova',
                en: 'The model: an Amazon Nova model',
              },
              {
                es: 'Lee la pregunta y escribe la respuesta',
                en: 'Reads the question and writes the answer',
              },
              {
                es: 'La cooperativa lo elige y AWS lo mantiene funcionando',
                en: 'The cooperative chooses it and AWS keeps it running',
              },
            ],
            [
              {
                es: 'La aplicación: el chat del sitio web',
                en: 'The application: the chat on the website',
              },
              {
                es: 'Envía la pregunta junto con la lista de lotes',
                en: 'Sends the question along with the list of lots',
              },
              { es: 'La cooperativa', en: 'The cooperative' },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Bedrock también tiene piezas para poner alrededor del modelo. Hay bases de conocimientos (knowledge bases), que son documentos propios en los que un asistente busca antes de responder, y barreras de protección (guardrails), que revisan lo que entra y lo que sale. Otras funciones comparan modelos o los adaptan con sus datos.[^choosing-generative-ai-service] El módulo sobre Amazon Bedrock las muestra una por una.',
            en: 'Bedrock also has parts to put around the model. There are knowledge bases (bases de conocimientos), which are your own documents that an assistant searches before it answers, and guardrails (barreras de protección), which check what goes in and what comes out. Other features compare models or adapt them with your data.[^choosing-generative-ai-service] The module on Amazon Bedrock shows them one by one.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-crossword-clues',
            type: 'single',
            objective: 'identify-service',
            prompt: {
              es: 'Una editorial de crucigramas escribe sus pistas con un modelo Claude, de la empresa Anthropic. El gerente leyó sobre AWS y propone: «Dejemos Claude y usemos Bedrock». ¿Qué conviene aclararle?',
              en: 'A crossword publisher writes its clues with a Claude model, from the company Anthropic. The manager has been reading about AWS and suggests: “Let’s drop Claude and use Bedrock.” What should someone explain to him?',
            },
            options: [
              {
                id: 'still-pick-a-model',
                text: {
                  es: 'Bedrock es un servicio, y en él todavía tendrían que elegir un modelo.',
                  en: 'Bedrock is a service, and they would still have to choose a model in it.',
                },
                correct: true,
                why: {
                  es: 'Los modelos Claude están entre los que se pueden elegir ahí.[^bedrock-or-sagemaker] La editorial puede usar Bedrock sin dejar Claude. Cambiaría el servicio que recibe sus solicitudes.',
                  en: 'Claude models are among the ones they can choose there.[^bedrock-or-sagemaker] The publisher can use Bedrock without dropping Claude. What would change is the service that receives its requests.',
                },
              },
              {
                id: 'amazons-model',
                text: {
                  es: 'Bedrock es el modelo de Amazon, y antes deberían comparar las pistas que escribe.',
                  en: 'Bedrock is Amazon’s model, and they should compare the clues it writes first.',
                },
                correct: false,
                why: {
                  es: 'Comparar antes de cambiar es buena idea, pero se comparan modelos. Amazon Nova es una familia de modelos de Amazon, y Bedrock es el servicio que los ofrece.',
                  en: 'Comparing before you switch is a good idea, but what you compare is models. Amazon Nova is a family of Amazon models, and Bedrock is the service that offers them.',
                },
              },
              {
                id: 'only-amazon',
                text: {
                  es: 'Bedrock solo tiene modelos de Amazon, y la editorial perdería el de Anthropic.',
                  en: 'Bedrock only has Amazon models, and the publisher would lose the Anthropic one.',
                },
                correct: false,
                why: {
                  es: 'Tiene modelos de Amazon y de otras empresas. Los de Anthropic están entre ellos.',
                  en: 'It has models from Amazon and from other companies. Anthropic’s are among them.',
                },
              },
              {
                id: 'for-training',
                text: {
                  es: 'Bedrock es para entrenar modelos, y la editorial necesita uno que ya sepa escribir.',
                  en: 'Bedrock is for training models, and the publisher needs one that can already write.',
                },
                correct: false,
                why: {
                  es: 'Los modelos de Bedrock ya vienen entrenados. Algunos se pueden adaptar con datos propios, pero nadie está obligado a hacerlo.',
                  en: 'The models in Bedrock are already trained. You can adapt some of them with your own data, but you don’t have to.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'more-control',
      title: {
        es: 'SageMaker AI le da el control y también el trabajo',
        en: 'SageMaker AI gives you control, and the work that comes with it',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'La universidad fotografía granos cortados por la mitad, y ya le mostró algunas fotos a un modelo de Bedrock. El modelo reconoce un grano de cacao, pero no distingue uno bien fermentado de otro con moho por dentro. El equipo tiene 20,000 fotos, y en cada una un catador anotó cómo está el grano. Con ellas quiere entrenar un modelo propio.',
            en: 'The university photographs beans cut in half, and has already shown some of the photos to a model in Bedrock. The model recognizes a cacao bean but can’t tell a well-fermented one from one with mold inside. The team has 20,000 photos, and for each one a taster wrote down what condition the bean is in. They want to train a model of their own on them.',
          },
        },
        {
          kind: 'text',
          body: {
            es: '[[amazon-sagemaker-ai|Amazon SageMaker AI]] es el servicio de AWS para crear, entrenar y poner en uso modelos propios, desde uno que clasifica fotos hasta un modelo fundacional.[^what-is-sagemaker-ai] También es un servicio administrado, así que la universidad no compra computadoras. Pero su equipo decide con qué datos se entrena el modelo, en qué tipo de máquina corre y si revisa cada foto al momento o muchas juntas más tarde.[^sagemaker-inference-options] Cuanto más a la medida sea el entrenamiento, más falta hará alguien que sepa de machine learning.[^bedrock-or-sagemaker]',
            en: '[[amazon-sagemaker-ai|Amazon SageMaker AI]] is the AWS service for building and training your own models and putting them to use, from one that sorts photos to a foundation model.[^what-is-sagemaker-ai] It is a managed service too, so the university buys no computers. But its team decides which data the model is trained on, what type of machine it runs on and whether it checks each photo right away or many together later.[^sagemaker-inference-options] The more custom the training, the more the team will need someone who knows machine learning.[^bedrock-or-sagemaker]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'No siempre hay que empezar de cero. [[sagemaker-jumpstart|SageMaker JumpStart]], que está dentro de SageMaker AI, es un catálogo de modelos ya entrenados.[^sagemaker-studio-jumpstart] El equipo elige uno y lo pone en marcha en un tipo de máquina que escoge entre los que ese modelo admite.[^sagemaker-deploy-real-time] Algunos se pueden ajustar antes con datos propios.[^sagemaker-studio-jumpstart]',
            en: 'You don’t always have to start from scratch. [[sagemaker-jumpstart|SageMaker JumpStart]], which is inside SageMaker AI, is a catalog of models that are already trained.[^sagemaker-studio-jumpstart] The team picks one and sets it up on a type of machine it chooses from those the model supports.[^sagemaker-deploy-real-time] Some can be tuned with your own data first.[^sagemaker-studio-jumpstart]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El caso del modelo abierto terminó en JumpStart porque el equipo de la cooperativa quería elegir las máquinas. Rosa Elena preguntó para qué, y nadie tenía una razón. Además, Bedrock también ofrece modelos abiertos,[^bedrock-or-sagemaker] y el que ellos querían estaba ahí. Lo probarán en Bedrock, donde no hay que elegir máquinas ni pagarlas cuando nadie las usa.',
            en: 'The open model’s case ended at JumpStart because the cooperative’s team wanted to choose the machines. Rosa Elena asked what for, and nobody had a reason. Bedrock offers open models as well,[^bedrock-or-sagemaker] and the one they wanted was there. They’ll try it in Bedrock, where there are no machines to choose, or to pay for when nobody is using them.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Bedrock y SageMaker AI, uno al lado del otro',
            en: 'Bedrock and SageMaker AI side by side',
          },
          columns: [
            { es: 'Pregunta', en: 'Question' },
            { es: 'Amazon Bedrock', en: 'Amazon Bedrock' },
            { es: 'Amazon SageMaker AI', en: 'Amazon SageMaker AI' },
          ],
          rows: [
            [
              { es: '¿Para quién es?', en: 'Who is it for?' },
              {
                es: 'Quien crea aplicaciones con modelos ya entrenados',
                en: 'People who build applications with trained models',
              },
              {
                es: 'Quien entrena modelos o quiere elegir las máquinas donde corren',
                en: 'People who train models or want to choose the machines they run on',
              },
            ],
            [
              { es: '¿Qué decide usted?', en: 'What do you decide?' },
              {
                es: 'El modelo, las instrucciones y los datos que envía',
                en: 'The model, the instructions and the data you send',
              },
              {
                es: 'También los datos de entrenamiento y el tipo de máquina',
                en: 'Also the training data and the type of machine',
              },
            ],
            [
              {
                es: '¿Qué paga, por lo general?',
                en: 'What do you usually pay for?',
              },
              {
                es: 'Los tokens (piezas de texto) que entran y salen[^bedrock-or-sagemaker]',
                en: 'The tokens (pieces of text) that go in and come out[^bedrock-or-sagemaker]',
              },
              {
                es: 'El tiempo que tiene encendidas las máquinas[^choosing-generative-ai-service]',
                en: 'The time your machines are switched on[^choosing-generative-ai-service]',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Dos preguntas ayudan a elegir entre los dos. ¿Necesita un modelo que Bedrock no tiene? ¿Necesita controlar cómo se entrena o en qué máquinas corre? Si las dos respuestas son «no», empiece en Bedrock.[^choosing-generative-ai-service] El tono y el largo de las respuestas los pide usted en las instrucciones, también en Bedrock.',
            en: 'Two questions help you choose between them. Do you need a model that Bedrock doesn’t have? Do you need to control how it is trained or which machines it runs on? If both answers are “no”, start with Bedrock.[^choosing-generative-ai-service] You ask for the tone and length of the answers in your instructions, and that works in Bedrock too.',
          },
        },
      ],
    },
    {
      id: 'people-and-agents',
      title: {
        es: 'Cinco nombres que se confunden',
        en: 'Five names that get mixed up',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'A la contadora y al programador les basta con abrir una herramienta. Ella usa [[aws-quick|AWS Quick]] (Amazon Quick en la guía del examen), un servicio para que los empleados pregunten por sus datos, hagan informes y automaticen tareas.[^what-is-quick] Le conecta la hoja de ventas y escribe: «¿Qué comprador pagó mejor cada saco en agosto?». Después compara la respuesta con la hoja.',
            en: 'The accountant and the programmer only need to open a tool. She uses [[aws-quick|AWS Quick]] (Amazon Quick in the exam guide), a service for employees to ask about their data, make reports and automate tasks.[^what-is-quick] She connects the sales sheet and writes: “Which buyer paid the best price per sack in August?” Then she checks the answer against the sheet.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Él usa [[kiro|Kiro]], una herramienta con agentes de IA para quienes escriben software. Describe una parte del sistema de pedidos, Kiro la planea y escribe código,[^kiro-docs] y él lo revisa antes de aceptarlo.',
            en: 'He uses [[kiro|Kiro]], a tool with AI agents for people who write software. He describes one part of the order system, Kiro plans it and writes code,[^kiro-docs] and he reviews the code before accepting it.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El programador también quiere un agente propio, que revise el clima y proponga fechas de recolección. Para escribirlo usa [[strands-agents|Strands Agents]], un kit de código abierto para programar agentes.[^strands-agents] En su código define qué modelo usa el agente y qué herramientas tiene, es decir, qué acciones puede pedir, como consultar el clima.[^agentic-ai-frameworks-strands-agents] A los pocos días, el agente funciona en su computadora.',
            en: 'The programmer also wants an agent of his own, one that checks the weather and suggests harvest dates. To write it he uses [[strands-agents|Strands Agents]], an open source toolkit for coding your own agents.[^strands-agents] In his code he defines which model the agent uses and which tools it has, meaning the actions it can ask for, such as checking the weather.[^agentic-ai-frameworks-strands-agents] A few days later, the agent works on his laptop.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Ahora lo tienen que usar 300 productores desde sus teléfonos. [[agentcore|Amazon Bedrock AgentCore]] es el servicio para poner agentes en marcha, con identidad, memoria, herramientas y supervisión. Mantiene separada la sesión de cada productor, es decir, su conversación con el agente, y deja ver qué hizo el agente en cada paso. Acepta agentes escritos con Strands Agents o con otros kits parecidos, así que el programador no tiene que elegir entre Strands Agents y AgentCore.[^agentcore-overview]',
            en: 'Now 300 producers have to use it from their phones. [[agentcore|Amazon Bedrock AgentCore]] is a service for running agents, with identity, memory, tools and monitoring. It keeps each producer’s session, their conversation with the agent, separate from the rest and lets you see what the agent did at each step. It accepts agents written with Strands Agents or with other similar toolkits, so the programmer doesn’t have to choose between Strands Agents and AgentCore.[^agentcore-overview]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El quinto nombre no estaba en el laboratorio. Las cuentas de los socios están en un programa de 2009 hecho con .NET, una plataforma de Microsoft para crear programas, y cada cambio cuesta más que el anterior. [[aws-transform|AWS Transform]] es un servicio con agentes de IA que ayuda a modernizar sistemas antiguos: programas en .NET, servidores virtuales de VMware[^what-is-aws-transform] o mainframes,[^aws-transform-page] que son las grandes computadoras centrales de algunos bancos y gobiernos.',
            en: 'The fifth name wasn’t in the lab. The members’ accounts are kept in a 2009 program made with .NET, a Microsoft platform for building software, and every change costs more than the last. [[aws-transform|AWS Transform]] is a service with AI agents that helps modernize old systems: .NET programs, VMware virtual servers[^what-is-aws-transform] or mainframes,[^aws-transform-page] which are the big central computers at some banks and governments.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Cinco nombres, y quién usa cada uno',
            en: 'Five names, and who uses each one',
          },
          columns: [
            { es: 'Nombre', en: 'Name' },
            { es: 'Quién lo usa', en: 'Who uses it' },
            { es: 'Para qué', en: 'What for' },
          ],
          rows: [
            [
              { es: 'AWS Quick', en: 'AWS Quick' },
              { es: 'Quien trabaja en la oficina', en: 'Office staff' },
              {
                es: 'Preguntar por sus datos y automatizar tareas',
                en: 'Asking about their data and automating tasks',
              },
            ],
            [
              { es: 'Kiro', en: 'Kiro' },
              { es: 'Quien escribe software', en: 'People who write software' },
              {
                es: 'Planear y escribir un programa',
                en: 'Planning and writing a program',
              },
            ],
            [
              { es: 'Strands Agents', en: 'Strands Agents' },
              {
                es: 'Quien programa un agente',
                en: 'People who code an agent',
              },
              {
                es: 'Definir su modelo y sus herramientas',
                en: 'Defining its model and its tools',
              },
            ],
            [
              {
                es: 'Amazon Bedrock AgentCore',
                en: 'Amazon Bedrock AgentCore',
              },
              {
                es: 'Quien pone un agente al alcance de mucha gente',
                en: 'People who make an agent available to many users',
              },
              {
                es: 'Tenerlo en marcha y ver qué hace',
                en: 'Running it and seeing what it does',
              },
            ],
            [
              { es: 'AWS Transform', en: 'AWS Transform' },
              {
                es: 'Quien mantiene un sistema antiguo',
                en: 'People who maintain an old system',
              },
              {
                es: 'Modernizarlo o pasarlo a AWS',
                en: 'Modernizing it or moving it to AWS',
              },
            ],
          ],
        },
        {
          kind: 'check',
          question: {
            id: 'check-automatic-doors',
            type: 'single',
            objective: 'identify-service',
            prompt: {
              es: 'Una empresa que instala puertas automáticas tiene un agente escrito con Strands Agents. Lee el código de error de una puerta y propone qué pieza cambiar. Ya responde bien en la computadora de quien lo programó. Ahora lo usarán 80 técnicos, cada uno con su sesión. ¿Qué conviene hacer?',
              en: 'A company that installs automatic doors has an agent written with Strands Agents. It reads a door’s error code and suggests which part to replace. It already answers well on the laptop of the person who wrote it. Now 80 technicians will use it, each with a session of their own. What should the company do?',
            },
            options: [
              {
                id: 'run-on-agentcore',
                text: {
                  es: 'Ponerlo en marcha en AgentCore, a partir del código que ya tiene.',
                  en: 'Run it on AgentCore, starting from the code it already has.',
                },
                correct: true,
                why: {
                  es: 'El agente ya está escrito. Falta que atienda a muchas personas a la vez, con las sesiones separadas, y de eso se ocupa AgentCore.',
                  en: 'The agent is already written. What it lacks is serving many people at once, with separate sessions, and that is AgentCore’s job.',
                },
              },
              {
                id: 'rewrite',
                text: {
                  es: 'Escribirlo otra vez para AgentCore, que reemplaza a Strands Agents.',
                  en: 'Write it again for AgentCore, which replaces Strands Agents.',
                },
                correct: false,
                why: {
                  es: 'No compiten. Uno sirve para escribir el agente y el otro para tenerlo en marcha, y AgentCore acepta lo que se escribió con Strands Agents.',
                  en: 'They don’t compete. One is for writing the agent and the other for running it, and AgentCore accepts what was written with Strands Agents.',
                },
              },
              {
                id: 'give-kiro',
                text: {
                  es: 'Darle Kiro a cada técnico, para que converse ahí con el agente.',
                  en: 'Give each technician Kiro, so they can talk to the agent there.',
                },
                correct: false,
                why: {
                  es: 'Kiro es para quien escribe software. Los técnicos van a usar el agente, y no necesitan ver ni cambiar su código.',
                  en: 'Kiro is for people who write software. The technicians are going to use the agent, and they don’t need to see or change its code.',
                },
              },
              {
                id: 'train-model',
                text: {
                  es: 'Entrenar un modelo propio en SageMaker AI, para que atienda a 80 personas.',
                  en: 'Train a model of its own in SageMaker AI, so it can serve 80 people.',
                },
                correct: false,
                why: {
                  es: 'El agente ya responde bien, así que el modelo sirve. Para atender a más gente hace falta más capacidad, y entrenar no la da.',
                  en: 'The agent already answers well, so the model is fine. Serving more people takes more capacity, and training doesn’t provide it.',
                },
              },
            ],
          },
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'Amazon Quick y AWS Quick son el mismo servicio',
            en: 'Amazon Quick and AWS Quick are the same service',
          },
          body: {
            es: 'El servicio cambió de nombre en noviembre de 2026 y funciona igual que antes.[^amazon-quick-aws-quick] El 15 de diciembre de 2026, la guía del examen todavía decía «Amazon Quick»,[^aif-c01-domain-2] y otra página de AWS, «Amazon Quick Suite».[^choosing-generative-ai-service]',
            en: 'The service changed its name in November 2026 and works the same as before.[^amazon-quick-aws-quick] On December 15, 2026, the exam guide still said “Amazon Quick”,[^aif-c01-domain-2] and another AWS page said “Amazon Quick Suite”.[^choosing-generative-ai-service]',
          },
        },
      ],
    },
    {
      id: 'what-you-gain',
      title: {
        es: 'Qué gana una cooperativa sin equipo de IA',
        en: 'What a cooperative with no AI team gains',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Dos semanas después, el chat de los lotes contesta sus primeras preguntas en una página de prueba. Lo hizo el programador, que nunca ha entrenado un modelo. La guía del examen nombra seis ventajas de crear con los servicios de IA generativa de AWS.[^aif-c01-domain-2] Estas son, con lo que Rosa Elena vio de cada una:',
            en: 'Two weeks later, the chat about lots is answering its first questions on a trial page. The programmer built it, and he has never trained a model. The exam guide names six advantages of building with AWS generative AI services.[^aif-c01-domain-2] Here they are, with what Rosa Elena saw of each one:',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Seis ventajas, vistas desde la cooperativa',
            en: 'Six advantages, seen from the cooperative',
          },
          columns: [
            { es: 'Ventaja', en: 'Advantage' },
            { es: 'En la cooperativa', en: 'At the cooperative' },
          ],
          rows: [
            [
              {
                es: 'Accesibilidad (accessibility)',
                en: 'Accessibility (accesibilidad)',
              },
              {
                es: 'Más personas pueden usar un modelo: el programador, por medio de una API, y la contadora, con sus palabras',
                en: 'More people can use a model: the programmer through an API, and the accountant in her own words',
              },
            ],
            [
              {
                es: 'Menos barreras de entrada (lower barrier to entry)',
                en: 'Lower barrier to entry (menos barreras de entrada)',
              },
              {
                es: 'Para empezar no hizo falta comprar servidores ni saber entrenar un modelo',
                en: 'Nobody had to buy servers or know how to train a model to get started',
              },
            ],
            [
              { es: 'Eficiencia (efficiency)', en: 'Efficiency (eficiencia)' },
              {
                es: 'El programador dedica sus horas al chat, porque AWS mantiene los servidores',
                en: 'The programmer spends his hours on the chat, because AWS maintains the servers',
              },
            ],
            [
              {
                es: 'Rentabilidad (cost-effectiveness)',
                en: 'Cost-effectiveness (rentabilidad)',
              },
              {
                es: 'Con el pago por uso (on-demand), si nadie pregunta en toda la noche, el modelo no cuesta nada[^choosing-generative-ai-service]',
                en: 'With on-demand pricing (pago por uso), if nobody asks anything all night, the model costs nothing[^choosing-generative-ai-service]',
              },
            ],
            [
              {
                es: 'Rapidez para salir al público (speed to market)',
                en: 'Speed to market (rapidez para salir al público)',
              },
              {
                es: 'En dos semanas ya había un chat que los compradores podían probar',
                en: 'In two weeks there was a chat that buyers could try',
              },
            ],
            [
              {
                es: 'Cumplir los objetivos del negocio (ability to meet business objectives)',
                en: 'Ability to meet business objectives (cumplir los objetivos del negocio)',
              },
              {
                es: 'La meta es contestar a cada comprador el mismo día, y eso se puede medir',
                en: 'The goal is to answer every buyer the same day, and that can be measured',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'La guía en español usa otros nombres para tres de esas ventajas. A la rapidez para salir al público la llama «velocidad de comercialización»; a tener menos barreras de entrada, «reducción de las barreras de entrada», y a cumplir los objetivos del negocio, «capacidad para cumplir los objetivos empresariales».[^aif-c01-domain-2-es]',
            en: 'The Spanish exam guide has its own names for three of them: “velocidad de comercialización” for speed to market, “reducción de las barreras de entrada” for the lower barrier to entry, and “capacidad para cumplir los objetivos empresariales” for the ability to meet business objectives.[^aif-c01-domain-2-es]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Todavía queda trabajo que AWS no hace por usted. La primera semana, el chat ofreció un lote que ya se había vendido, porque el programador le enviaba la lista del lunes. Ahora le envía la del día. Rosa Elena lee cada semana una parte de las respuestas, revisa la factura cada mes y anota cuántos compradores recibieron respuesta el mismo día.',
            en: 'There is still work that AWS doesn’t do for you. In the first week, the chat offered a lot that had already been sold, because the programmer was sending it Monday’s list. Now he sends that day’s list. Rosa Elena reads some of the answers every week, checks the bill every month and writes down how many buyers got an answer the same day.',
          },
        },
      ],
    },
    {
      id: 'who-protects-what',
      title: {
        es: 'AWS cuida el edificio, usted cuida lo que guarda adentro',
        en: 'AWS looks after the building, you look after what you keep inside',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Falta abrir el chat a todos los compradores. Antes de usarlo, la fábrica de chocolate manda dos preguntas: quién podrá leer lo que escriba ahí y quién responde si algo sale mal.',
            en: 'The chat still has to open to all the buyers. Before using it, the chocolate maker sends two questions: who will be able to read what it writes there, and who answers for it if something goes wrong.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Rosa Elena piensa en la bodega que alquila en el puerto. El dueño del edificio cuida los muros y la entrada, y ella decide a quién le da la llave y qué guarda. Con AWS hay un reparto parecido. AWS protege la infraestructura que opera. A usted le tocan sus datos, sus permisos y el uso que hace del servicio.[^aws-shared-responsibility][^bedrock-data-protection] Es el modelo de responsabilidad compartida (shared responsibility model).',
            en: 'Rosa Elena thinks of the storeroom she rents at the port. The owner of the building looks after the walls and the entrance, and she decides who gets a key and what she keeps there. With AWS the split is similar. AWS protects the infrastructure it runs. Your data, your permissions and how you use the service are up to you.[^aws-shared-responsibility][^bedrock-data-protection] This is the shared responsibility model (modelo de responsabilidad compartida).',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Para contestar la primera pregunta hay que mirar en tres lugares: la empresa que creó el modelo, AWS y la cooperativa. Amazon Bedrock no comparte sus prompts (lo que usted envía al modelo) ni las respuestas con las empresas que crean los modelos, y no los usa para entrenarlos.[^bedrock-data-protection][^bedrock-faqs] Cuánto tiempo los guarda depende del modelo y de la configuración.[^bedrock-data-retention] Unos pocos modelos exigen que una persona de AWS pueda revisar lo que parezca un uso indebido, y solo responden si usted lo autoriza antes.[^bedrock-data-retention] Dentro de la cooperativa, los mensajes los puede leer quien tenga permiso, y esos permisos los da Rosa Elena.',
            en: 'To answer the first question, look in three places: the company that made the model, AWS and the cooperative. Amazon Bedrock does not share your prompts (what you send to the model) or the answers with the companies that make the models, and does not use them for training.[^bedrock-data-protection][^bedrock-faqs] How long it keeps them depends on the model and the settings.[^bedrock-data-retention] A few models require that a person at AWS can review anything that looks like abuse, and they answer only if you authorize it first.[^bedrock-data-retention] Inside the cooperative, anyone with permission can read the messages, and Rosa Elena is the one who gives permission.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Para la segunda, separa lo que pone AWS de lo que pone ella. La guía del examen nombra cuatro beneficios de la infraestructura de AWS para estas aplicaciones.[^aif-c01-domain-2] El último es la seguridad de las personas (safety), es decir, que el sistema no les haga daño. La guía en español lo llama «protección».[^aif-c01-domain-2-es]',
            en: 'For the second, she separates what AWS provides from what she provides. The exam guide names four benefits of AWS infrastructure for these applications.[^aif-c01-domain-2] The last one is safety (seguridad de las personas), meaning that the system does people no harm. The Spanish guide calls it “protección”.[^aif-c01-domain-2-es]',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Cuatro beneficios, con la parte de cada uno',
            en: 'Four benefits, and each side’s part',
          },
          columns: [
            { es: 'Beneficio', en: 'Benefit' },
            { es: 'Lo que pone AWS', en: 'What AWS provides' },
            { es: 'Lo que pone Rosa Elena', en: 'What Rosa Elena provides' },
          ],
          rows: [
            [
              { es: 'Seguridad (security)', en: 'Security (seguridad)' },
              {
                es: 'Cuida los centros de datos y la red,[^aws-shared-responsibility] y cifra los datos en Bedrock para que nadie los lea sin la clave[^bedrock-faqs]',
                en: 'Looks after the data centers and the network,[^aws-shared-responsibility] and encrypts data in Bedrock so nobody can read it without the key[^bedrock-faqs]',
              },
              {
                es: 'Da permiso solo a quien lo necesita y no envía datos de más',
                en: 'Gives permission only to those who need it and sends no more data than necessary',
              },
            ],
            [
              {
                es: 'Cumplimiento (compliance): respetar leyes y normas',
                en: 'Compliance (cumplimiento): following laws and rules',
              },
              {
                es: 'Informes de auditores externos, que usted puede descargar[^bedrock-compliance]',
                en: 'Reports from outside auditors, which you can download[^bedrock-compliance]',
              },
              {
                es: 'Cumple las leyes que se aplican a los datos de sus compradores',
                en: 'Follows the laws that apply to her buyers’ data',
              },
            ],
            [
              {
                es: 'Responsabilidad (responsibility)',
                en: 'Responsibility (responsabilidad)',
              },
              {
                es: 'Dice por escrito qué parte protege[^aws-shared-responsibility]',
                en: 'Says in writing which part it protects[^aws-shared-responsibility]',
              },
              {
                es: 'Decide para qué se usa el chat y responde por lo que dice',
                en: 'Decides what the chat is used for and answers for what it says',
              },
            ],
            [
              {
                es: 'Seguridad de las personas (safety)',
                en: 'Safety (seguridad de las personas)',
              },
              {
                es: 'Filtros contra contenido dañino, en Amazon Bedrock Guardrails[^bedrock-guardrails]',
                en: 'Filters against harmful content, in Amazon Bedrock Guardrails[^bedrock-guardrails]',
              },
              {
                es: 'Elige qué deben detener y los prueba',
                en: 'Chooses what they should stop, and tests them',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Una [[guardrail|barrera de protección]] (guardrail) revisa lo que entra al modelo y lo que sale de él, según las reglas que usted elige. Amazon Bedrock Guardrails es el servicio que ofrece estas barreras.[^bedrock-guardrails] No hace nada hasta que alguien crea una barrera y la conecta con la aplicación.[^bedrock-guardrails-how] El programador crea una que detiene los pronósticos sobre el precio del cacao, porque un comprador podría tomarlos como una promesa.',
            en: 'A [[guardrail|guardrail]] (barrera de protección) checks what goes into the model and what comes out of it, against the rules you choose. Amazon Bedrock Guardrails is the service that offers these guardrails.[^bedrock-guardrails] It does nothing until someone creates a guardrail and connects it to the application.[^bedrock-guardrails-how] The programmer creates one that stops forecasts of the cacao price, because a buyer could take them as a promise.',
          },
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'La auditoría de AWS no cubre su aplicación',
            en: 'AWS’s audit doesn’t cover your application',
          },
          body: {
            es: 'Los informes describen los controles de AWS.[^bedrock-faqs] Si el chat le muestra a un comprador los precios de otro, el error está en la aplicación, y responde la cooperativa.',
            en: 'The reports describe AWS’s controls.[^bedrock-faqs] If the chat shows one buyer the prices given to another, the mistake is in the application, and the cooperative answers for it.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La fábrica queda conforme y el chat abre un lunes. Ese día llegan 28 preguntas: contesta 26, y la barrera detiene dos sobre el precio que tendrá el cacao en marzo. La contadora ya prepara sola su informe, los 300 productores reciben sus fechas de recolección y el sistema de pedidos está a medio escribir. El programa de 2009 tendrá que esperar al próximo año. De toda la gente que pidió «IA», solo la universidad está entrenando un modelo.',
            en: 'The chocolate maker is satisfied and the chat opens on a Monday. That day 28 questions come in: it answers 26, and the guardrail stops two about what cacao will cost in March. The accountant now prepares her report by herself, the 300 producers get their harvest dates, and the order system is half written. The 2009 program will have to wait until next year. Of all the people who asked for “AI”, only the university is training a model.',
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'Pregunte primero quién lo va a usar y cuánto quiere operar. De ahí sale la puerta: una herramienta lista, un servicio con modelos administrados o un modelo que usted entrena o pone en marcha.',
      en: 'Ask first who will use it and how much they want to run. That gives you the door: a ready-made tool, a service with managed models, or a model you train or set up yourself.',
    },
    {
      es: 'Amazon Bedrock es el servicio. El modelo que usted elige ahí, de Amazon o de otra empresa, escribe la respuesta.',
      en: 'Amazon Bedrock is the service. The model you choose there, from Amazon or another company, writes the answer.',
    },
    {
      es: 'Amazon SageMaker AI es para entrenar un modelo o elegir las máquinas donde corre. SageMaker JumpStart es su catálogo de modelos ya entrenados.',
      en: 'Amazon SageMaker AI is for training a model or choosing the machines it runs on. SageMaker JumpStart is its catalog of models that are already trained.',
    },
    {
      es: 'AWS Quick es para la oficina y Kiro para quien escribe software. Strands Agents sirve para escribir un agente, AgentCore para tenerlo en marcha y AWS Transform para modernizar sistemas antiguos.',
      en: 'AWS Quick is for the office and Kiro for people who write software. Strands Agents is for writing an agent, AgentCore for running it and AWS Transform for modernizing old systems.',
    },
    {
      es: 'AWS protege la infraestructura. Usted responde por sus datos, sus permisos y lo que hace su aplicación.',
      en: 'AWS protects the infrastructure. You answer for your data, your permissions and what your application does.',
    },
  ],
  terms: [
    {
      id: 'amazon-bedrock',
      term: { es: 'Amazon Bedrock', en: 'Amazon Bedrock' },
      definition: {
        es: 'Servicio de AWS que da acceso a modelos de varias empresas por medio de una API, sin que usted maneje servidores.',
        en: 'An AWS service that gives access to models from several companies through an API, with no servers for you to manage.',
      },
    },
    {
      id: 'amazon-nova',
      term: { es: 'Amazon Nova', en: 'Amazon Nova' },
      definition: {
        es: 'Familia de modelos fundacionales creada por Amazon. Puede usarlos en Amazon Bedrock, entre otros servicios.',
        en: 'A family of foundation models made by Amazon. You can use them in Amazon Bedrock, among other services.',
      },
    },
    {
      id: 'amazon-sagemaker-ai',
      term: { es: 'Amazon SageMaker AI', en: 'Amazon SageMaker AI' },
      definition: {
        es: 'Servicio administrado de AWS para crear modelos, entrenarlos y ponerlos en uso.',
        en: 'A managed AWS service for building models, training them and putting them to use.',
      },
    },
    {
      id: 'sagemaker-jumpstart',
      term: { es: 'SageMaker JumpStart', en: 'SageMaker JumpStart' },
      definition: {
        es: 'Catálogo de modelos ya entrenados, dentro de Amazon SageMaker AI. Usted los pone en marcha en el tipo de máquina que elige.',
        en: 'A catalog of models that are already trained, inside Amazon SageMaker AI. You set them up on the type of machine you choose.',
      },
    },
    {
      id: 'aws-quick',
      term: { es: 'AWS Quick', en: 'AWS Quick' },
      definition: {
        es: 'Servicio para que los empleados pregunten por sus datos, hagan informes y automaticen tareas.',
        en: 'A service for employees to ask about their data, make reports and automate tasks.',
      },
    },
    {
      id: 'kiro',
      term: { es: 'Kiro', en: 'Kiro' },
      definition: {
        es: 'Herramienta con agentes de IA para quienes escriben software.',
        en: 'A tool with AI agents for people who write software.',
      },
    },
    {
      id: 'strands-agents',
      term: { es: 'Strands Agents', en: 'Strands Agents' },
      definition: {
        es: 'Kit de código abierto para programar agentes.',
        en: 'An open source toolkit for writing agents.',
      },
    },
    {
      id: 'agentcore',
      term: { es: 'Amazon Bedrock AgentCore', en: 'Amazon Bedrock AgentCore' },
      definition: {
        es: 'Servicio para poner agentes en marcha, con identidad, memoria, herramientas y supervisión.',
        en: 'A service for running agents, with identity, memory, tools and monitoring.',
      },
    },
    {
      id: 'aws-transform',
      term: { es: 'AWS Transform', en: 'AWS Transform' },
      definition: {
        es: 'Servicio con agentes de IA que ayuda a modernizar sistemas antiguos.',
        en: 'A service with AI agents that helps modernize old systems.',
      },
    },
    {
      id: 'guardrail',
      term: { es: 'barrera de protección', en: 'guardrail' },
      definition: {
        es: 'Barrera que revisa lo que entra al modelo y lo que sale de él, según las reglas que usted elige. Amazon Bedrock Guardrails es el servicio que ofrece estas barreras.',
        en: 'A safeguard that checks what goes into the model and what comes out of it, against the rules you choose. Amazon Bedrock Guardrails is the service that offers these guardrails.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-mountain-routes',
      type: 'single',
      objective: 'choose-a-door',
      prompt: {
        es: 'Farah trabaja en una empresa de guías de montaña. Su equipo probó un modelo abierto que describe bien las rutas a partir de un mapa. No está en Bedrock, pero sí en un catálogo de AWS. No hace falta cambiarle nada: quieren elegir el tipo de máquina y empezar a usarlo. ¿Qué les conviene?',
        en: 'Farah works at a mountain guide company. Her team tried an open model that describes routes well from a map. It isn’t in Bedrock, but it is in an AWS catalog. Nothing about it needs changing: they want to choose the type of machine and start using it. What should they do?',
      },
      hint: {
        es: 'El modelo ya está entrenado. Busque el servicio que tiene un catálogo de modelos y le deja elegir la máquina.',
        en: 'The model is already trained. Look for the service that has a catalog of models and lets you choose the machine.',
      },
      options: [
        {
          id: 'kiro',
          text: {
            es: 'Abrirlo en Kiro y describirle cada ruta',
            en: 'Open it in Kiro and describe each route to it',
          },
          correct: false,
          why: {
            es: 'Kiro ayuda a planear y escribir programas. No es el lugar para poner en marcha un modelo que usted trae.',
            en: 'Kiro helps plan and write programs. It isn’t the place to set up a model of your choice.',
          },
        },
        {
          id: 'jumpstart',
          text: {
            es: 'Ponerlo en marcha desde SageMaker JumpStart',
            en: 'Set it up from SageMaker JumpStart',
          },
          correct: true,
          why: {
            es: 'JumpStart es el catálogo de modelos ya entrenados de SageMaker AI, y ahí se elige el tipo de máquina. A cambio, el equipo tendrá que vigilar esa máquina y pagar por ella.',
            en: 'JumpStart is SageMaker AI’s catalog of models that are already trained, and you choose the type of machine there. In exchange, the team will have to watch that machine and pay for it.',
          },
        },
        {
          id: 'train-again',
          text: {
            es: 'Entrenar uno parecido en SageMaker AI con sus mapas',
            en: 'Train a similar one in SageMaker AI on their maps',
          },
          correct: false,
          why: {
            es: 'Este modelo ya hace bien la tarea, así que entrenar otro sería trabajo de más.',
            en: 'This model already does the task well, so training another would be extra work for nothing.',
          },
        },
        {
          id: 'agentcore',
          text: {
            es: 'Llevarlo a AgentCore, que elige la máquina por ellos',
            en: 'Take it to AgentCore, which chooses the machine for them',
          },
          correct: false,
          why: {
            es: 'AgentCore pone en marcha agentes, y aquí hay un modelo sin agente. Además, el equipo quiere elegir la máquina.',
            en: 'AgentCore runs agents, and here there is a model with no agent. Besides, the team wants to choose the machine.',
          },
        },
      ],
    },
    {
      id: 'practice-greeting-cards',
      type: 'single',
      objective: 'identify-service',
      prompt: {
        es: 'Gregorio programa el sistema de una empresa de tarjetas de felicitación. Debe agregar una función para que cada cliente suba su foto. Quiere una herramienta que planee los cambios con él y escriba una parte del código. ¿Cuál le sirve?',
        en: 'Gregorio writes the software at a greeting card company. He has to add a feature that lets each customer upload a photo. He wants a tool that plans the changes with him and writes some of the code. Which one should he use?',
      },
      hint: {
        es: 'Fíjese en quién abre la herramienta y en qué trabaja esa persona.',
        en: 'Look at who opens the tool and what that person works on.',
      },
      options: [
        {
          id: 'quick',
          text: {
            es: 'AWS Quick, conectado a las fotos de los clientes',
            en: 'AWS Quick, connected to the customers’ photos',
          },
          correct: false,
          why: {
            es: 'AWS Quick es para que los empleados pregunten por sus datos y automaticen tareas. Gregorio va a cambiar el código de un programa.',
            en: 'AWS Quick is for employees to ask about their data and automate tasks. Gregorio is going to change a program’s code.',
          },
        },
        {
          id: 'transform',
          text: {
            es: 'AWS Transform, aplicado a todo el sistema',
            en: 'AWS Transform, applied to the whole system',
          },
          correct: false,
          why: {
            es: 'Ayuda a modernizar sistemas antiguos o a pasarlos a AWS. Aquí el sistema sigue donde está y solo gana una función.',
            en: 'It helps modernize old systems or move them to AWS. Here the system stays where it is and only gains a feature.',
          },
        },
        {
          id: 'sagemaker',
          text: {
            es: 'SageMaker AI, con un modelo entrenado con su código',
            en: 'SageMaker AI, with a model trained on his code',
          },
          correct: false,
          why: {
            es: 'Tendría que entrenar un modelo y mantenerlo. Ya existe una herramienta lista para quien escribe software.',
            en: 'He would have to train a model and look after it. There is already a ready-made tool for people who write software.',
          },
        },
        {
          id: 'kiro',
          text: {
            es: 'Kiro, con la función descrita en sus propias palabras',
            en: 'Kiro, with the feature described in his own words',
          },
          correct: true,
          why: {
            es: 'Kiro es para quien escribe software: planea la función y propone código. Gregorio tiene que revisarlo antes de aceptarlo.',
            en: 'Kiro is for people who write software: it plans the feature and suggests code. Gregorio has to review it before accepting it.',
          },
        },
      ],
    },
    {
      id: 'practice-paper-mill',
      type: 'single',
      objective: 'identify-service',
      prompt: {
        es: 'Una fábrica de papel tiene 60 servidores virtuales de VMware, instalados hace quince años. Quiere pasarlos a AWS y busca un servicio con agentes de IA que ayude a planear y hacer ese cambio. ¿Cuál corresponde?',
        en: 'A paper mill has 60 VMware virtual servers, set up fifteen years ago. It wants to move them to AWS and is looking for a service with AI agents that helps plan and make that change. Which one fits?',
      },
      hint: {
        es: 'La fábrica no quiere crear un agente. Quiere un servicio que ya los use para renovar lo que tiene.',
        en: 'The mill doesn’t want to build an agent. It wants a service that already uses them to renew what it has.',
      },
      options: [
        {
          id: 'transform',
          text: { es: 'AWS Transform', en: 'AWS Transform' },
          correct: true,
          why: {
            es: 'Es el servicio que usa agentes de IA para modernizar sistemas antiguos, y los servidores de VMware están entre lo que puede pasar a AWS.[^what-is-aws-transform]',
            en: 'It is the service that uses AI agents to modernize old systems, and VMware servers are among the things it can move to AWS.[^what-is-aws-transform]',
          },
        },
        {
          id: 'agentcore',
          text: {
            es: 'Amazon Bedrock AgentCore',
            en: 'Amazon Bedrock AgentCore',
          },
          correct: false,
          why: {
            es: 'Sirve para tener en marcha agentes que usted hizo. La fábrica no tiene ninguno, y tendría que escribir uno que sepa trasladar servidores.',
            en: 'It is for running agents that you made. The mill has none, and would have to write one that can move servers.',
          },
        },
        {
          id: 'strands',
          text: { es: 'Strands Agents', en: 'Strands Agents' },
          correct: false,
          why: {
            es: 'Es un kit para escribir un agente propio. Aquí ya hay un servicio con los agentes hechos para este trabajo.',
            en: 'It is a toolkit for writing an agent of your own. Here there is already a service with agents made for this job.',
          },
        },
        {
          id: 'jumpstart',
          text: { es: 'SageMaker JumpStart', en: 'SageMaker JumpStart' },
          correct: false,
          why: {
            es: 'Es un catálogo de modelos ya entrenados. Lo que la fábrica quiere trasladar son servidores con sus programas.',
            en: 'It is a catalog of models that are already trained. What the mill wants to move is servers with their programs.',
          },
        },
      ],
    },
    {
      id: 'practice-piano-restorer',
      type: 'single',
      objective: 'describe-advantages',
      prompt: {
        es: 'Un taller restaura pianos. Su proyecto anterior, un sistema de citas, tardó once meses en llegar a los clientes. El asistente que hizo con Amazon Bedrock les llegó en cinco semanas. ¿De cuál de las seis ventajas hablan esos plazos?',
        en: 'A shop restores pianos. Its last project, an appointment system, took eleven months to reach customers. The assistant it built with Amazon Bedrock reached them in five weeks. Which of the six advantages do those times show?',
      },
      hint: {
        es: 'Los dos números miden lo mismo. ¿Qué miden?',
        en: 'Both numbers measure the same thing. What is it?',
      },
      options: [
        {
          id: 'accessibility',
          text: {
            es: 'Accesibilidad (accessibility)',
            en: 'Accessibility (accesibilidad)',
          },
          correct: false,
          why: {
            es: 'La accesibilidad se vería en que más personas pueden usar un modelo. El texto no dice quién lo usa ni qué sabe.',
            en: 'Accessibility would show in more people being able to use a model. The text doesn’t say who uses it or what they know.',
          },
        },
        {
          id: 'cost',
          text: {
            es: 'Rentabilidad (cost-effectiveness)',
            en: 'Cost-effectiveness (rentabilidad)',
          },
          correct: false,
          why: {
            es: 'Para hablar de rentabilidad harían falta los costos de los dos proyectos, y aquí solo hay plazos.',
            en: 'To talk about cost-effectiveness you would need the costs of both projects, and here there are only lengths of time.',
          },
        },
        {
          id: 'market',
          text: {
            es: 'Rapidez para salir al público (speed to market)',
            en: 'Speed to market (rapidez para salir al público)',
          },
          correct: true,
          why: {
            es: 'Once meses y cinco semanas son el tiempo que pasó hasta que los clientes pudieron usar cada cosa. La guía en español llama a esta ventaja «velocidad de comercialización». Como son dos proyectos distintos, los plazos no prueban cuánto se debe a Bedrock.',
            en: 'Eleven months and five weeks are the time it took until customers could use each one. The Spanish exam guide calls this advantage “velocidad de comercialización”. Since the two projects are different, the times don’t prove how much is due to Bedrock.',
          },
        },
        {
          id: 'objectives',
          text: {
            es: 'Cumplir los objetivos del negocio (ability to meet business objectives)',
            en: 'Ability to meet business objectives (cumplir los objetivos del negocio)',
          },
          correct: false,
          why: {
            es: 'Tendríamos que saber qué meta tenía el taller y si el asistente ayudó a cumplirla. El texto no la menciona.',
            en: 'We would have to know what goal the shop had and whether the assistant helped it get there. The text doesn’t mention one.',
          },
        },
      ],
    },
    {
      id: 'practice-ski-resort-work',
      type: 'multiple',
      objective: 'describe-advantages',
      prompt: {
        es: 'Dalia abrió un chat para los visitantes de una estación de esquí. Usa un modelo de Amazon Bedrock tal como viene. ¿Qué dos tareas siguen siendo suyas? Elija dos.',
        en: 'Dalia opened a chat for visitors to a ski resort. It uses a model in Amazon Bedrock just as it comes. Which two tasks are still hers? Choose two.',
      },
      hint: {
        es: 'Separe lo que AWS hace para todos sus clientes de lo que solo Dalia puede saber de su chat.',
        en: 'Separate what AWS does for all its customers from what only Dalia can know about her chat.',
      },
      options: [
        {
          id: 'servers',
          text: {
            es: 'Actualizar los servidores donde corre el modelo',
            en: 'Updating the servers the model runs on',
          },
          correct: false,
          why: {
            es: 'Bedrock es un servicio administrado, así que de esos servidores se ocupa AWS.',
            en: 'Bedrock is a managed service, so AWS looks after those servers.',
          },
        },
        {
          id: 'review',
          text: {
            es: 'Leer una parte de las respuestas y corregir el chat',
            en: 'Reading some of the answers and correcting the chat',
          },
          correct: true,
          why: {
            es: 'AWS no sabe qué pistas están abiertas hoy. Si el chat se equivoca, alguien de la estación tiene que verlo y arreglarlo.',
            en: 'AWS doesn’t know which slopes are open today. If the chat gets it wrong, someone at the resort has to notice and fix it.',
          },
        },
        {
          id: 'train',
          text: {
            es: 'Entrenar el modelo antes de la temporada',
            en: 'Training the model before the season',
          },
          correct: false,
          why: {
            es: 'El modelo ya viene entrenado y Dalia lo usa tal como viene. Los datos de la temporada los envía el chat con cada pregunta.',
            en: 'The model is already trained and Dalia uses it as it comes. The chat sends the season’s details along with each question.',
          },
        },
        {
          id: 'bill',
          text: {
            es: 'Revisar la factura y ver si el chat la justifica',
            en: 'Checking the bill and whether the chat is worth it',
          },
          correct: true,
          why: {
            es: 'AWS le cobra el uso. Si ese gasto vale la pena, lo tiene que decidir Dalia con los datos de la estación.',
            en: 'AWS charges her for use. Whether that spending is worth it is for Dalia to decide, with the resort’s own figures.',
          },
        },
        {
          id: 'building',
          text: {
            es: 'Vigilar la entrada de los centros de datos',
            en: 'Guarding the entrance to the data centers',
          },
          correct: false,
          why: {
            es: 'Los edificios y la red son parte de la infraestructura que protege AWS.',
            en: 'The buildings and the network are part of the infrastructure that AWS protects.',
          },
        },
      ],
    },
    {
      id: 'practice-marina-messages',
      type: 'single',
      objective: 'split-protection',
      prompt: {
        es: 'Una marina contesta las dudas de los dueños de los barcos con un modelo de Anthropic en Amazon Bedrock. Un dueño pregunta si Anthropic lee sus mensajes y quién puede leerlos dentro de la marina. ¿Qué se le puede responder?',
        en: 'A marina answers boat owners’ questions with an Anthropic model in Amazon Bedrock. One owner asks whether Anthropic reads his messages and who can read them inside the marina. What can the marina tell him?',
      },
      hint: {
        es: 'Son dos lugares distintos: la empresa que creó el modelo y la propia marina.',
        en: 'There are two separate places to think about: the company that made the model, and the marina itself.',
      },
      options: [
        {
          id: 'provider-reads',
          text: {
            es: 'Los lee Anthropic, porque Bedrock le pasa cada mensaje a la empresa que creó el modelo.',
            en: 'Anthropic reads them, because Bedrock passes every message to the model’s maker.',
          },
          correct: false,
          why: {
            es: 'El modelo corre en Bedrock, y Bedrock no comparte los prompts ni las respuestas con la empresa que lo creó.[^bedrock-data-protection]',
            en: 'The model runs in Bedrock, and Bedrock doesn’t share the prompts or the answers with the company that made it.[^bedrock-data-protection]',
          },
        },
        {
          id: 'nobody',
          text: {
            es: 'No los puede leer nadie, porque AWS se ocupa de toda la seguridad de la aplicación.',
            en: 'Nobody can read them, because AWS takes care of all the application’s security.',
          },
          correct: false,
          why: {
            es: 'AWS protege la infraestructura. Dentro de la marina los puede leer quien tenga permiso, y esos permisos los da la marina.',
            en: 'AWS protects the infrastructure. Inside the marina, anyone with permission can read them, and the marina gives that permission.',
          },
        },
        {
          id: 'never-stored',
          text: {
            es: 'No queda nada que leer, porque Bedrock borra siempre los mensajes al responder.',
            en: 'There is nothing left to read, because Bedrock always deletes messages once it answers.',
          },
          correct: false,
          why: {
            es: 'Cuánto tiempo se guardan depende del modelo y de la configuración.[^bedrock-data-retention] Hay que consultarlo antes de prometer algo así.',
            en: 'How long they are kept depends on the model and the settings.[^bedrock-data-retention] The marina has to look that up before promising anything like it.',
          },
        },
        {
          id: 'marina-permissions',
          text: {
            es: 'Los puede leer el personal con permiso de la marina, y Bedrock no los comparte con Anthropic.',
            en: 'Marina staff with permission can read them, and Bedrock doesn’t share them with Anthropic.',
          },
          correct: true,
          why: {
            es: 'La respuesta junta las dos partes: lo que hace Bedrock y lo que decide la marina al dar permisos. Si el modelo es de los pocos que exigen que AWS pueda revisar mensajes, la marina también debería decirlo.[^bedrock-data-retention]',
            en: 'The answer covers both parts: what Bedrock does, and what the marina decides when it gives permission. If the model is one of the few that require AWS to be able to review messages, the marina should say so too.[^bedrock-data-retention]',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-candle-office',
      type: 'single',
      objective: 'choose-a-door',
      prompt: {
        es: 'En una fábrica de velas, tres empleados de la oficina quieren preguntar por las ventas con sus palabras y preparar informes. Nadie en la empresa sabe programar, y no piensan contratar a nadie para eso. ¿Qué les conviene?',
        en: 'At a candle factory, three office employees want to ask about sales in their own words and prepare reports. Nobody at the company can write software, and they don’t plan to hire anyone who can. Which option fits them?',
      },
      options: [
        {
          id: 'bedrock-app',
          text: {
            es: 'Una aplicación propia que use un modelo de Amazon Bedrock',
            en: 'An application of their own that uses a model in Amazon Bedrock',
          },
          correct: false,
          why: {
            es: 'Bedrock da el modelo, pero alguien tiene que programar la aplicación y mantenerla. Ellos no tienen quién lo haga.',
            en: 'Bedrock provides the model, but someone has to write the application and look after it. They have nobody to do that.',
          },
        },
        {
          id: 'quick',
          text: {
            es: 'AWS Quick, conectado a sus datos de ventas',
            en: 'AWS Quick, connected to their sales data',
          },
          correct: true,
          why: {
            es: 'Es una herramienta lista para empleados de oficina. La abren, conectan sus datos y preguntan, sin elegir un modelo ni escribir código.',
            en: 'It is a ready-made tool for office employees. They open it, connect their data and ask, with no model to choose and no code to write.',
          },
        },
        {
          id: 'kiro',
          text: {
            es: 'Kiro, con las ventas de la fábrica en un proyecto',
            en: 'Kiro, with the factory’s sales in a project',
          },
          correct: false,
          why: {
            es: 'También es una herramienta lista, pero está hecha para quien escribe software.',
            en: 'It is a ready-made tool too, but it is made for people who write software.',
          },
        },
        {
          id: 'own-model',
          text: {
            es: 'Un modelo entrenado con sus ventas en SageMaker AI',
            en: 'A model trained on their sales in SageMaker AI',
          },
          correct: false,
          why: {
            es: 'Es la puerta que más trabajo exige: preparar datos, entrenar y mantener el modelo. Para preguntar por las ventas ya hay una herramienta.',
            en: 'This is the door that takes the most work: preparing data, training and looking after the model. There is already a tool for asking about sales.',
          },
        },
      ],
    },
    {
      id: 'quiz-solar-control',
      type: 'single',
      objective: 'choose-a-door',
      prompt: {
        es: 'El equipo de Esteban crea una aplicación que redacta propuestas para clientes de paneles solares. Un modelo de Amazon Bedrock las escribió bien en todas las pruebas. Un compañero propone entrenar un modelo propio «para tener más control», pero no sabe decir qué quiere controlar. ¿Qué conviene hacer?',
        en: 'Esteban’s team is building an application that drafts proposals for solar panel customers. A model in Amazon Bedrock wrote them well in every trial. A colleague suggests training their own model “to have more control”, but can’t say what he wants to control. What should they do?',
      },
      options: [
        {
          id: 'train-now',
          text: {
            es: 'Entrenar el modelo propio, porque a más control, mejores propuestas.',
            en: 'Train their own model, because more control means better proposals.',
          },
          correct: false,
          why: {
            es: 'El control permite decidir más cosas, y eso también da más trabajo. No garantiza mejores textos que los de un modelo que ya escribe bien.',
            en: 'Control lets you decide more things, and that brings more work too. It doesn’t guarantee better text than a model that already writes well.',
          },
        },
        {
          id: 'own-machines',
          text: {
            es: 'Elegir las máquinas en SageMaker AI, para tener el control sin más trabajo.',
            en: 'Choose the machines in SageMaker AI, to have control with no extra work.',
          },
          correct: false,
          why: {
            es: 'Elegir máquinas trae trabajo: hay que vigilarlas y pagarlas. Y todavía no hay una razón para hacerlo.',
            en: 'Choosing machines brings work: someone has to watch them and pay for them. And there is still no reason to do it.',
          },
        },
        {
          id: 'stay-managed',
          text: {
            es: 'Seguir con Bedrock y cambiar si aparece una necesidad concreta.',
            en: 'Stay with Bedrock and change if a specific need comes up.',
          },
          correct: true,
          why: {
            es: 'Es la opción que menos trabajo les deja y ya cumple con lo que necesitan. Si un día les hace falta un modelo que Bedrock no tiene, o elegir las máquinas donde corre, tendrán una razón para cambiar.',
            en: 'It is the option that leaves them the least to run, and it already meets their needs. If one day they need a model that Bedrock doesn’t have, or have to choose the machines it runs on, they’ll have a reason to move.',
          },
        },
        {
          id: 'both',
          text: {
            es: 'Usar los dos a la vez y quedarse con el que más opciones tenga.',
            en: 'Use both at once and keep whichever has the most options.',
          },
          correct: false,
          why: {
            es: 'Pagarían y mantendrían dos sistemas. Tener más opciones tampoco dice si las propuestas son mejores.',
            en: 'They would pay for and look after two systems. Having more options doesn’t say whether the proposals are better, either.',
          },
        },
      ],
    },
    {
      id: 'quiz-planetarium-model',
      type: 'single',
      objective: 'identify-service',
      prompt: {
        es: 'Un planetario contesta preguntas de los visitantes con Amazon Bedrock y un modelo de Amazon Nova. El equipo quiere comparar esas respuestas con las de un modelo Claude, de Anthropic. ¿Qué tiene que hacer?',
        en: 'A planetarium answers visitors’ questions with Amazon Bedrock and an Amazon Nova model. The team wants to compare those answers with the ones from a Claude model, made by Anthropic. What does it have to do?',
      },
      options: [
        {
          id: 'leave-bedrock',
          text: {
            es: 'Dejar Bedrock, porque su modelo es de Amazon',
            en: 'Leave Bedrock, because its model is Amazon’s',
          },
          correct: false,
          why: {
            es: 'Bedrock no trae un modelo único. Ofrece los de Amazon y los de otras empresas.',
            en: 'Bedrock doesn’t come with a single model. It offers Amazon’s and those of other companies.',
          },
        },
        {
          id: 'choose-other',
          text: {
            es: 'Seguir en Bedrock y elegir ahí el modelo de Anthropic',
            en: 'Stay in Bedrock and choose the Anthropic model there',
          },
          correct: true,
          why: {
            es: 'Bedrock es el servicio, y el modelo se elige dentro de él. Los modelos Claude también están ahí.[^bedrock-or-sagemaker] El equipo puede enviar las mismas preguntas a los dos y comparar.',
            en: 'Bedrock is the service, and the model is chosen inside it. Claude models are there too.[^bedrock-or-sagemaker] The team can send both models the same questions and compare.',
          },
        },
        {
          id: 'retrain',
          text: {
            es: 'Entrenar Nova con respuestas escritas por Claude',
            en: 'Train Nova on answers written by Claude',
          },
          correct: false,
          why: {
            es: 'Así cambiaría Nova, y el equipo seguiría sin ver qué responde Claude. Para comparar basta con preguntarles a los dos.',
            en: 'That would change Nova and still not show the team what Claude answers. To compare, it is enough to ask them both.',
          },
        },
        {
          id: 'agentcore',
          text: {
            es: 'Pasar a AgentCore, donde están los demás modelos',
            en: 'Move to AgentCore, where the other models are',
          },
          correct: false,
          why: {
            es: 'AgentCore sirve para tener agentes en marcha. Los modelos de las distintas empresas se eligen en Bedrock.',
            en: 'AgentCore is for running agents. The models from the different companies are chosen in Bedrock.',
          },
        },
      ],
    },
    {
      id: 'quiz-cracked-goblets',
      type: 'single',
      objective: 'identify-service',
      prompt: {
        es: 'En una fábrica de copas de cristal, un inspector golpea cada una y por el sonido sabe si está rajada. Hay 40,000 grabaciones, cada una con su resultado. El equipo de la fábrica sabe de machine learning, probó varios modelos ya entrenados y ninguno distingue el sonido. Quiere decidir con qué grabaciones se entrena un modelo y en qué máquina corre. ¿Qué servicio corresponde?',
        en: 'At a crystal glass factory, an inspector taps each glass and can tell from the sound whether it is cracked. There are 40,000 recordings, each with its result. The factory’s team knows machine learning and tried several trained models, and none can tell the sounds apart. The team wants to decide which recordings a model is trained on and what machine it runs on. Which service fits?',
      },
      options: [
        {
          id: 'bedrock',
          text: {
            es: 'Amazon Bedrock, con un modelo ya entrenado',
            en: 'Amazon Bedrock, with a model that is already trained',
          },
          correct: false,
          why: {
            es: 'Sería lo primero que conviene probar, y ya lo hicieron sin éxito. Además, en Bedrock las máquinas las elige AWS, y este equipo quiere decidirlo.',
            en: 'It would be the first thing to try, and they already did, without success. Besides, in Bedrock AWS chooses the machines, and this team wants to decide that itself.',
          },
        },
        {
          id: 'quick',
          text: {
            es: 'AWS Quick, conectado a las 40,000 grabaciones',
            en: 'AWS Quick, connected to the 40,000 recordings',
          },
          correct: false,
          why: {
            es: 'AWS Quick es para preguntar por datos de la empresa y automatizar tareas. El equipo necesita entrenar un modelo y elegir la máquina donde corre.',
            en: 'AWS Quick is for asking about company data and automating tasks. The team needs to train a model and choose the machine it runs on.',
          },
        },
        {
          id: 'strands',
          text: {
            es: 'Strands Agents, con una herramienta que escuche',
            en: 'Strands Agents, with a tool that listens',
          },
          correct: false,
          why: {
            es: 'Un agente usa un modelo que ya hace bien su parte. Aquí falta justamente ese modelo.',
            en: 'An agent uses a model that already does its part well. That model is exactly what is missing here.',
          },
        },
        {
          id: 'sagemaker',
          text: {
            es: 'Amazon SageMaker AI, con un modelo propio',
            en: 'Amazon SageMaker AI, with a model of their own',
          },
          correct: true,
          why: {
            es: 'Es el servicio para entrenar un modelo propio y decidir en qué tipo de máquina corre. El equipo tiene una razón concreta para pedir ese control y sabe usarlo.',
            en: 'It is the service for training your own model and deciding what type of machine it runs on. The team has a specific reason to ask for that control and knows how to use it.',
          },
        },
      ],
    },
    {
      id: 'quiz-car-wash-agent',
      type: 'multiple',
      objective: 'identify-service',
      prompt: {
        es: 'Una cadena de lavaderos de autos quiere un agente que lea las alarmas de sus máquinas y proponga qué reparar. El equipo lo va a programar con un kit de código abierto. Después lo usarán 400 empleados, y hace falta un servicio administrado que separe cada sesión y muestre qué hizo el agente. ¿Qué dos opciones cubren las dos etapas? Elija dos.',
        en: 'A chain of car washes wants an agent that reads the alarms on its machines and suggests what to repair. The team is going to code it with an open source toolkit. After that, 400 employees will use it, and the team wants a managed service that keeps each session separate and shows what the agent did. Which two options cover the two stages? Choose two.',
      },
      options: [
        {
          id: 'transform',
          text: { es: 'AWS Transform', en: 'AWS Transform' },
          correct: false,
          why: {
            es: 'Usa agentes que AWS ya hizo para modernizar sistemas antiguos. No sirve para escribir uno que lea alarmas.',
            en: 'It uses agents that AWS already made to modernize old systems. It isn’t for writing one that reads alarms.',
          },
        },
        {
          id: 'strands',
          text: { es: 'Strands Agents', en: 'Strands Agents' },
          correct: true,
          why: {
            es: 'Cubre la primera etapa: es el kit de código abierto para escribir el agente, con su modelo y sus herramientas.',
            en: 'It covers the first stage: it is the open source toolkit for writing the agent, with its model and its tools.',
          },
        },
        {
          id: 'jumpstart',
          text: { es: 'SageMaker JumpStart', en: 'SageMaker JumpStart' },
          correct: false,
          why: {
            es: 'Ofrece modelos ya entrenados. No escribe el agente ni separa las sesiones de quienes lo usan.',
            en: 'It offers models that are already trained. It doesn’t write the agent or separate the sessions of the people using it.',
          },
        },
        {
          id: 'quick',
          text: { es: 'AWS Quick', en: 'AWS Quick' },
          correct: false,
          why: {
            es: 'Es una herramienta lista para empleados de oficina. Este equipo quiere programar su propio agente.',
            en: 'It is a ready-made tool for office employees. This team wants to code an agent of its own.',
          },
        },
        {
          id: 'agentcore',
          text: {
            es: 'Amazon Bedrock AgentCore',
            en: 'Amazon Bedrock AgentCore',
          },
          correct: true,
          why: {
            es: 'Cubre la segunda etapa: tiene el agente en marcha, separa cada sesión y deja ver cada paso.[^agentcore-overview] Acepta lo que se escribió con Strands Agents.',
            en: 'It covers the second stage: it runs the agent, keeps each session separate and lets you see every step.[^agentcore-overview] It accepts what was written with Strands Agents.',
          },
        },
      ],
    },
    {
      id: 'quiz-watch-shop-cost',
      type: 'single',
      objective: 'describe-advantages',
      prompt: {
        es: 'Una relojería contesta dudas de sus clientes con un modelo de Amazon Bedrock y pago por uso. En vacaciones cierra tres semanas, nadie pregunta y el modelo no le cuesta nada en ese tiempo. ¿Qué ventaja muestra ese dato?',
        en: 'A watch shop answers customers’ questions with a model in Amazon Bedrock and on-demand pricing. It closes for three weeks of vacation, nobody asks anything, and the model costs nothing in that time. Which advantage does that fact show?',
      },
      options: [
        {
          id: 'market',
          text: {
            es: 'Rapidez para salir al público (speed to market)',
            en: 'Speed to market (rapidez para salir al público)',
          },
          correct: false,
          why: {
            es: 'Esa ventaja se mide en el tiempo que tarda algo en llegar a los clientes. Aquí el servicio ya está abierto.',
            en: 'That advantage is measured in how long something takes to reach customers. Here the service is already open.',
          },
        },
        {
          id: 'cost',
          text: {
            es: 'Rentabilidad (cost-effectiveness)',
            en: 'Cost-effectiveness (rentabilidad)',
          },
          correct: true,
          why: {
            es: 'Con el pago por uso, la relojería paga cuando alguien pregunta. Una máquina encendida se cobraría también durante las vacaciones.[^choosing-generative-ai-service]',
            en: 'With on-demand pricing, the shop pays when someone asks. A machine left on would be charged during the vacation as well.[^choosing-generative-ai-service]',
          },
        },
        {
          id: 'accessibility',
          text: {
            es: 'Accesibilidad (accessibility)',
            en: 'Accessibility (accesibilidad)',
          },
          correct: false,
          why: {
            es: 'La accesibilidad trata de quién puede usar un modelo. El dato habla de lo que se paga.',
            en: 'Accessibility is about who can use a model. This fact is about what you pay.',
          },
        },
        {
          id: 'barrier',
          text: {
            es: 'Menos barreras de entrada (lower barrier to entry)',
            en: 'Lower barrier to entry (menos barreras de entrada)',
          },
          correct: false,
          why: {
            es: 'Eso se nota al empezar, cuando no hace falta comprar servidores ni saber entrenar un modelo. La relojería ya empezó hace tiempo.',
            en: 'You notice that one at the start, when you don’t have to buy servers or know how to train a model. The shop started a while ago.',
          },
        },
      ],
    },
    {
      id: 'quiz-orthopedics-audit',
      type: 'single',
      objective: 'split-protection',
      prompt: {
        es: 'Un centro de ortopedia resume historias clínicas con Amazon Bedrock. Auditores externos revisaron los controles de AWS, y el director concluye: «Entonces nuestra aplicación ya cumple la ley de protección de datos». ¿Qué conviene responderle?',
        en: 'An orthopedic clinic summarizes medical records with Amazon Bedrock. Outside auditors have reviewed AWS’s controls, and the director concludes: “Then our application already complies with the data protection law.” What should he be told?',
      },
      options: [
        {
          id: 'own-use',
          text: {
            es: 'El centro todavía tiene que revisar sus permisos, sus datos y el uso que les da.',
            en: 'The clinic still has to review its permissions, its data and how it uses them.',
          },
          correct: true,
          why: {
            es: 'La auditoría habla de los controles de AWS. Quién abre las historias clínicas y para qué se usan lo decide el centro, y la ley se lo va a pedir al centro.',
            en: 'The audit is about AWS’s controls. Who opens the medical records and what they are used for is the clinic’s decision, and the law will hold the clinic to it.',
          },
        },
        {
          id: 'covered',
          text: {
            es: 'Tiene razón: la auditoría de AWS cubre todo lo que se crea con sus servicios.',
            en: 'He is right: AWS’s audit covers everything that is built with its services.',
          },
          correct: false,
          why: {
            es: 'Los auditores no vieron la aplicación del centro. Un servicio auditado se puede usar mal.',
            en: 'The auditors didn’t see the clinic’s application. An audited service can be used badly.',
          },
        },
        {
          id: 'no-health',
          text: {
            es: 'Con datos de salud no se puede usar Bedrock, aunque AWS tenga auditorías.',
            en: 'Bedrock can’t be used with health data, even though AWS has been audited.',
          },
          correct: false,
          why: {
            es: 'Las auditorías no lo prohíben. Si el centro puede usarlo, y de qué manera, depende de la ley de su país y de cómo proteja los datos.',
            en: 'The audits don’t forbid it. Whether the clinic can use it, and in what way, depends on its country’s law and on how it protects the data.',
          },
        },
        {
          id: 'train-own',
          text: {
            es: 'Cumplirá cuando el centro entrene su propio modelo en SageMaker AI.',
            en: 'It will comply once the clinic trains its own model in SageMaker AI.',
          },
          correct: false,
          why: {
            es: 'Cambiar de servicio no cambia el reparto. El centro seguiría respondiendo por sus datos y sus permisos.',
            en: 'Changing services doesn’t change the split. The clinic would still answer for its data and its permissions.',
          },
        },
      ],
    },
    {
      id: 'quiz-boat-tour-guardrail',
      type: 'single',
      objective: 'split-protection',
      prompt: {
        es: 'El chat de una empresa de paseos en lancha usa un modelo de Amazon Bedrock y le recomendó a un pasajero una medicina para el mareo. El gerente se sorprende: «Pero si Bedrock tiene barreras de protección». Nadie de la empresa ha tocado Amazon Bedrock Guardrails. ¿Qué falta?',
        en: 'A boat tour company’s chat uses a model in Amazon Bedrock, and it recommended a seasickness medicine to a passenger. The manager is surprised: “But Bedrock has guardrails.” Nobody at the company has touched Amazon Bedrock Guardrails. What is missing?',
      },
      options: [
        {
          id: 'report',
          text: {
            es: 'Descargar los informes de auditoría, que activan los filtros',
            en: 'Downloading the audit reports, which turn on the filters',
          },
          correct: false,
          why: {
            es: 'Los informes son documentos sobre los controles de AWS. Leerlos no cambia lo que responde el chat.',
            en: 'The reports are documents about AWS’s controls. Reading them doesn’t change what the chat answers.',
          },
        },
        {
          id: 'wait-aws',
          text: {
            es: 'Esperar a que AWS agregue las medicinas a sus reglas',
            en: 'Waiting for AWS to add the topic of medicines to its rules',
          },
          correct: false,
          why: {
            es: 'Las reglas las elige cada cliente. AWS ofrece el servicio y no sabe qué temas debe evitar el chat de los paseos.',
            en: 'Each customer chooses the rules. AWS offers the service and doesn’t know which topics the boat tour chat should avoid.',
          },
        },
        {
          id: 'own-model',
          text: {
            es: 'Entrenar un modelo propio, que sí admita barreras',
            en: 'Training a model of its own that does allow guardrails',
          },
          correct: false,
          why: {
            es: 'Los modelos de texto y de chat, como el de esta empresa, sí las admiten.[^bedrock-guardrails-how] Amazon Bedrock Guardrails revisa lo que entra a esos modelos y lo que sale de ellos.',
            en: 'Text and chat models, like the one this company uses, do allow them.[^bedrock-guardrails-how] Amazon Bedrock Guardrails checks what goes into those models and what comes out of them.',
          },
        },
        {
          id: 'create-connect',
          text: {
            es: 'Crear una barrera que detenga ese tema y conectarla con el chat',
            en: 'Creating a guardrail that stops that topic and connecting it to the chat',
          },
          correct: true,
          why: {
            es: 'El servicio está disponible, pero no hace nada hasta que alguien crea una barrera y la conecta. Después conviene probarla con preguntas parecidas.',
            en: 'The service is available, but it does nothing until someone creates a guardrail and connects it. After that, it’s worth testing it with similar questions.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-bedrock-nova',
      front: {
        es: '¿En qué se diferencian Amazon Bedrock y Amazon Nova?',
        en: 'How are Amazon Bedrock and Amazon Nova different?',
      },
      back: {
        es: 'Bedrock es el servicio que da acceso a modelos de varias empresas. Nova es una familia de modelos de Amazon, y puede usarlos ahí.',
        en: 'Bedrock is the service that gives access to models from several companies. Nova is a family of Amazon models, and you can use them there.',
      },
    },
    {
      id: 'card-bedrock-or-sagemaker',
      front: {
        es: '¿Qué dos preguntas ayudan a elegir entre Bedrock y SageMaker AI?',
        en: 'Which two questions help you choose between Bedrock and SageMaker AI?',
      },
      back: {
        es: '¿Necesito un modelo que Bedrock no tiene? ¿Necesito controlar cómo se entrena o en qué máquinas corre? Con dos «no», empiece en Bedrock.',
        en: 'Do I need a model that Bedrock doesn’t have? Do I need to control how it is trained or which machines it runs on? With two “no” answers, start with Bedrock.',
      },
    },
    {
      id: 'card-jumpstart',
      front: {
        es: '¿Qué es SageMaker JumpStart?',
        en: 'What is SageMaker JumpStart?',
      },
      back: {
        es: 'El catálogo de modelos ya entrenados de SageMaker AI. Usted elige el modelo y el tipo de máquina.',
        en: 'SageMaker AI’s catalog of models that are already trained. You choose the model and the type of machine.',
      },
    },
    {
      id: 'card-quick-kiro',
      front: {
        es: '¿Para quién es AWS Quick y para quién es Kiro?',
        en: 'Who is AWS Quick for, and who is Kiro for?',
      },
      back: {
        es: 'AWS Quick es para empleados que preguntan por sus datos y automatizan tareas. Kiro es para quienes escriben software.',
        en: 'AWS Quick is for employees who ask about their data and automate tasks. Kiro is for people who write software.',
      },
    },
    {
      id: 'card-strands-agentcore',
      front: {
        es: '¿Cómo se usan juntos Strands Agents y AgentCore?',
        en: 'How are Strands Agents and AgentCore used together?',
      },
      back: {
        es: 'Con Strands Agents se escribe el agente. AgentCore lo tiene en marcha para muchas personas, con las sesiones separadas.',
        en: 'You write the agent with Strands Agents. AgentCore runs it for many people, with their sessions kept separate.',
      },
    },
    {
      id: 'card-transform',
      front: {
        es: '¿Qué hace AWS Transform?',
        en: 'What does AWS Transform do?',
      },
      back: {
        es: 'Ayuda a modernizar sistemas antiguos, como programas en .NET o servidores de VMware, con agentes de IA.',
        en: 'It helps modernize old systems, such as .NET programs or VMware servers, with AI agents.',
      },
    },
    {
      id: 'card-shared-responsibility',
      front: {
        es: 'En AWS, ¿quién protege qué?',
        en: 'On AWS, who protects what?',
      },
      back: {
        es: 'AWS protege la infraestructura que opera. A usted le tocan sus datos, sus permisos y el uso que hace del servicio.',
        en: 'AWS protects the infrastructure it runs. Your data, your permissions and how you use the service are up to you.',
      },
    },
    {
      id: 'card-guardrails-off',
      front: {
        es: 'Su aplicación usa Bedrock. ¿Ya tiene una barrera de protección?',
        en: 'Your application uses Bedrock. Does it already have a guardrail?',
      },
      back: {
        es: 'No, hasta que alguien crea una en Amazon Bedrock Guardrails, elige sus reglas y la conecta con la aplicación.',
        en: 'Not until someone creates one in Amazon Bedrock Guardrails, chooses its rules and connects it to the application.',
      },
    },
  ],
}
