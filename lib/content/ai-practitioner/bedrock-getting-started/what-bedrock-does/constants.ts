import type { Lesson } from '@/lib/content/schema'

export const WHAT_BEDROCK_DOES: Lesson = {
  id: 'what-bedrock-does',
  title: {
    es: 'Amazon Bedrock reúne muchos modelos en un solo servicio',
    en: 'Amazon Bedrock puts many models in one service',
  },
  summary: {
    es: 'La dueña de un vivero quiere una aplicación que les escriba a sus clientes, y pregunta quién va a leer los teléfonos. Siga una solicitud a través de Amazon Bedrock hasta poder contestarle, y elija después qué piezas agregar alrededor del modelo.',
    en: 'The owner of a plant nursery wants an app that writes to her customers, and she asks who will read their phone numbers. Follow a request through Amazon Bedrock until you can answer her, then choose which parts to add around the model.',
  },
  minutes: 30,
  reviewed: '2026-12-15',
  objectives: [
    {
      id: 'follow-a-request',
      text: {
        es: 'Explicar qué hace Amazon Bedrock cuando una aplicación le envía una solicitud.',
        en: 'Explain what Amazon Bedrock does when an app sends it a request.',
      },
      tasks: ['2.3'],
      sections: ['one-path', 'managed-service'],
    },
    {
      id: 'split-the-work',
      text: {
        es: 'Distinguir lo que opera AWS de lo que usted decide y cuida.',
        en: 'Distinguish what AWS runs from what you decide and look after.',
      },
      tasks: ['2.3'],
      sections: ['managed-service', 'your-data'],
    },
    {
      id: 'follow-the-data',
      text: {
        es: 'Reconocer qué pasa con sus prompts y qué no puede ver la empresa que creó el modelo.',
        en: 'Recognize what happens to your prompts and what the company that made the model cannot see.',
      },
      tasks: ['2.3'],
      sections: ['your-data'],
    },
    {
      id: 'choose-a-part',
      text: {
        es: 'Elegir la pieza de Amazon Bedrock que resuelve una necesidad del negocio.',
        en: 'Choose the part of Amazon Bedrock that meets a business need.',
      },
      tasks: ['2.3'],
      sections: ['parts', 'uses'],
    },
  ],
  sections: [
    {
      id: 'one-path',
      title: {
        es: 'El modelo cambia y el camino de la solicitud se mantiene',
        en: 'The model changes and the request’s path stays',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Renata Aguirre tiene un vivero con tres sucursales en Cochabamba, Bolivia. Todas las noches lee las notas de los jardineros y le escribe un mensaje a cada cliente. Después busca dibujos para las etiquetas de las plantas. Quiere que una aplicación haga los dos trabajos, y tiene un solo programador, que trabaja con ella dos días por semana.',
            en: 'Renata Aguirre runs a plant nursery with three branches in Cochabamba, Bolivia. Every evening she reads the gardeners’ notes and writes a message to each customer. Then she looks for drawings for the plant labels. She wants an app to do both jobs, and she has a single programmer, who comes in two days a week.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Una nota dice: «Limonero con hojas amarillas. Lo riegan a diario. Regar cada 5 días y abonar en 2 semanas». Debajo van el nombre, el teléfono y la dirección de la clienta. Por eso Renata pregunta, antes de empezar: «¿Quién va a leer los teléfonos de mis clientes?».',
            en: 'One note says: “Lemon tree, yellow leaves. They water it daily. Water every 5 days, fertilize in 2 weeks.” Below it are the customer’s name, phone number and address. So before they start, Renata asks: “Who is going to read my customers’ phone numbers?”',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Cada vez que la aplicación le pide algo a un modelo, envía una solicitud (request). El laboratorio dibuja su camino desde el vivero hasta la respuesta, y cada parada es una estación. La solicitud 1 pide el mensaje para la clienta del limonero, y la 2 pide el dibujo para la etiqueta.',
            en: 'Each time the app asks a model for something, it sends a request (solicitud). The lab draws its path from the nursery to the answer, and each stop is a station. Request 1 asks for the message to the customer with the lemon tree, and request 2 asks for the drawing for the label.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Cumbre, Brisa y Trazo son modelos inventados. Pulse «Enviar todas» con cada uno y pase de una solicitud a la otra para leer cómo terminó. En este laboratorio, si dos modelos sirven para el mismo trabajo, el mejor es el que cuesta menos. Fíjese también en qué estaciones no cambian nunca.',
            en: 'Cumbre, Brisa and Trazo are invented models. Press “Send all” with each one, and switch between the two requests to read how they ended. In this lab, if two models can do the same job, the better one is the one that costs less. Look too for the stations that never change.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'request-path',
            stations: [
              {
                id: 'app',
                name: {
                  es: 'La aplicación del vivero',
                  en: 'The nursery’s app',
                },
                kind: 'start',
              },
              {
                id: 'permission',
                name: { es: 'Permiso', en: 'Permission' },
                kind: 'check',
              },
              {
                id: 'bedrock',
                name: { es: 'Amazon Bedrock', en: 'Amazon Bedrock' },
                kind: 'road',
              },
              {
                id: 'model',
                name: { es: 'Modelo', en: 'Model' },
                kind: 'model',
                options: [
                  {
                    id: 'cumbre',
                    label: {
                      es: 'Cumbre (texto, grande)',
                      en: 'Cumbre (text, large)',
                    },
                  },
                  {
                    id: 'brisa',
                    label: {
                      es: 'Brisa (texto, pequeño)',
                      en: 'Brisa (text, small)',
                    },
                  },
                  {
                    id: 'trazo',
                    label: { es: 'Trazo (imágenes)', en: 'Trazo (images)' },
                  },
                ],
              },
              {
                id: 'answer',
                name: { es: 'Respuesta', en: 'Answer' },
                kind: 'end',
              },
            ],
            aside: {
              name: {
                es: 'Empresa que creó el modelo',
                en: 'Company that made the model',
              },
              note: {
                es: 'Ninguna solicitud llega hasta aquí.',
                en: 'No request gets here.',
              },
            },
            requests: [
              {
                id: 'summary',
                text: { es: 'Resumir la visita', en: 'Summarize the visit' },
                outcomes: [
                  {
                    when: { model: ['cumbre'] },
                    endsAt: 'answer',
                    result: 'good',
                    text: {
                      es: 'Las hojas de su limonero están amarillas porque recibe demasiada agua. Riéguelo cada 5 días y póngale abono dentro de 2 semanas.',
                      en: 'The leaves of your lemon tree are yellow because it gets too much water. Water it every 5 days and add fertilizer in 2 weeks.',
                    },
                    seconds: 2.4,
                    price: 3,
                  },
                  {
                    when: { model: ['brisa'] },
                    endsAt: 'answer',
                    result: 'good',
                    text: {
                      es: 'Su limonero tiene hojas amarillas por exceso de riego. Riegue cada 5 días; abono en 2 semanas.',
                      en: 'Your lemon tree has yellow leaves from too much water. Water every 5 days; fertilizer in 2 weeks.',
                    },
                    seconds: 0.6,
                    price: 0.3,
                  },
                  {
                    when: { model: ['trazo'] },
                    endsAt: 'answer',
                    result: 'bad',
                    text: {
                      es: 'Devuelve una imagen. La clienta necesita un texto.',
                      en: 'It returns an image. The customer needs text.',
                    },
                  },
                ],
              },
              {
                id: 'drawing',
                text: {
                  es: 'Dibujar para la etiqueta',
                  en: 'Draw for the label',
                },
                outcomes: [
                  {
                    when: { model: ['cumbre'] },
                    endsAt: 'answer',
                    result: 'bad',
                    text: {
                      es: 'Devuelve un texto, y este trabajo necesita una imagen.',
                      en: 'It returns text, and this job needs an image.',
                    },
                  },
                  {
                    when: { model: ['brisa'] },
                    endsAt: 'answer',
                    result: 'bad',
                    text: {
                      es: 'Devuelve un texto, y este trabajo necesita una imagen.',
                      en: 'It returns text, and this job needs an image.',
                    },
                  },
                  {
                    when: { model: ['trazo'] },
                    endsAt: 'answer',
                    result: 'good',
                    text: {
                      es: 'Un dibujo de un limonero en su maceta (hecho para este curso).',
                      en: 'A drawing of a lemon tree in its pot (made for this course).',
                    },
                    seconds: 6,
                    price: 40,
                  },
                ],
              },
            ],
            goal: 'each',
            finding: {
              es: 'Al cambiar el modelo, lo demás queda igual: la aplicación, el permiso y el servicio. Ningún modelo hizo bien los dos trabajos.',
              en: 'When you change the model, everything else stays the same: the app, the permission and the service. No model did both jobs well.',
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Cumbre y Brisa escribieron el mensaje para la clienta, y Brisa costó menos. El dibujo solo lo hizo Trazo. La aplicación de Renata puede usar los dos, Brisa y Trazo, y nombrar en cada solicitud el que necesita. En cada envío ocurre esto:',
            en: 'Cumbre and Brisa both wrote the message for the customer, and Brisa cost less. Only Trazo made the drawing. Renata’s app can use both Brisa and Trazo, and name the one it needs in each request. Here is what happens each time you send one:',
          },
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              es: 'La aplicación arma la solicitud. Pone el nombre del modelo que quiere usar y el prompt, con las instrucciones y la nota del jardinero.[^bedrock-converse]',
              en: 'The app puts the request together. It includes the name of the model it wants and the prompt, with the instructions and the gardener’s note.[^bedrock-converse]',
            },
            {
              es: 'AWS revisa si la aplicación tiene permiso para usar modelos.[^bedrock-converse] Ese permiso se da en la cuenta de AWS del vivero, el espacio donde están sus servicios, sus permisos y su factura.[^what-is-an-aws-account] Si la aplicación no lo tiene, la solicitud termina ahí.',
              en: 'AWS checks whether the app has permission to use models.[^bedrock-converse] That permission is given in the nursery’s AWS account, the space that holds its services, its permissions and its bill.[^what-is-an-aws-account] If the app doesn’t have it, the request ends there.',
            },
            {
              es: 'Amazon Bedrock recibe la solicitud y la lleva al modelo que la aplicación nombró.',
              en: 'Amazon Bedrock receives the request and takes it to the model the app named.',
            },
            {
              es: 'El modelo responde. Con los modelos de texto, la aplicación recibe además el número de tokens que gastaron el prompt y la respuesta.[^bedrock-converse]',
              en: 'The model answers. With text models, the app also receives the number of tokens used by the prompt and the answer.[^bedrock-converse]',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'idea',
          title: {
            es: 'Bedrock ofrece los modelos, y un modelo escribe la respuesta',
            en: 'Bedrock offers the models, and a model writes the answer',
          },
          body: {
            es: 'Si un mensaje sale mal, averigüe primero qué modelo lo escribió. Bedrock llevó la nota a Cumbre y a Brisa, y cada uno la contó a su manera.',
            en: 'If a message comes out wrong, first find out which model wrote it. Bedrock took the note to Cumbre and to Brisa, and each one put it in its own words.',
          },
        },
      ],
    },
    {
      id: 'managed-service',
      title: {
        es: 'AWS opera los servidores y usted elige el modelo',
        en: 'AWS runs the servers and you choose the model',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: '**Amazon Bedrock** es un servicio de AWS que da acceso a modelos de varias empresas por medio de una API, sin que usted maneje servidores.[^what-is-bedrock][^bedrock-faqs] Una API es la forma en que un programa le pide algo a otro y recibe la respuesta. La empresa que creó un modelo es el [[model-provider|proveedor del modelo]] (model provider). Amazon es uno de esos proveedores.[^bedrock-model-cards]',
            en: '**Amazon Bedrock** is an AWS service that gives access to models from several companies through an API, with no servers for you to manage.[^what-is-bedrock][^bedrock-faqs] An API is the way one program asks another for something and gets the answer. The company that made a model is the [[model-provider|model provider]] (proveedor del modelo). Amazon is one of those providers.[^bedrock-model-cards]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Bedrock es un servicio administrado (managed service): AWS se ocupa de los servidores y usted lo usa. También es [[serverless|sin servidor]] (serverless). Los servidores existen, pero Renata no los elige, ni los enciende, ni los actualiza. Con el pago por uso (on-demand), tampoco paga mientras nadie envía solicitudes.[^choosing-generative-ai-service]',
            en: 'Bedrock is a managed service (servicio administrado): AWS looks after the servers and you use it. It is also [[serverless|serverless]] (sin servidor). The servers exist, but Renata doesn’t choose them, turn them on or update them. And with on-demand pricing (pago por uso), she pays nothing while nobody is sending requests.[^choosing-generative-ai-service]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En Amazon SageMaker AI, en cambio, usted pone en marcha un modelo por su cuenta y elige cómo va a responder: en tiempo real, sin servidor, de forma asincrónica o por lotes.[^sagemaker-inference-options] Ahí «sin servidor» es una de las opciones. En Bedrock describe todo el servicio: con el pago por uso, el modelo ya está en marcha y esa elección no hace falta. Bedrock también acepta trabajos por lotes (batch): usted entrega muchas solicitudes juntas y recoge las respuestas después.[^bedrock-batch-inference]',
            en: 'In Amazon SageMaker AI, by contrast, you set up a model yourself and choose how it will answer: in real time, serverless, asynchronously or in batches.[^sagemaker-inference-options] There, “serverless” is one of the options. In Bedrock it describes the whole service: with on-demand pricing, the model is already running, so you don’t have to make that choice. Bedrock accepts batch jobs (por lotes) too: you hand over many requests together and collect the answers later.[^bedrock-batch-inference]',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Quién se ocupa de cada cosa en la aplicación del vivero',
            en: 'Who looks after what in the nursery’s app',
          },
          columns: [
            { es: 'Tarea', en: 'Task' },
            { es: 'Quién', en: 'Who' },
          ],
          rows: [
            [
              {
                es: 'Mantener los servidores donde corren los modelos',
                en: 'Maintaining the servers the models run on',
              },
              { es: 'AWS', en: 'AWS' },
            ],
            [
              {
                es: 'Tener capacidad cuando llegan más solicitudes, hasta el máximo que permite la cuenta de AWS del vivero[^choosing-generative-ai-service]',
                en: 'Having capacity when more requests arrive, up to the maximum the nursery’s AWS account allows[^choosing-generative-ai-service]',
              },
              { es: 'AWS', en: 'AWS' },
            ],
            [
              {
                es: 'Elegir el modelo para cada trabajo',
                en: 'Choosing the model for each job',
              },
              { es: 'El vivero', en: 'The nursery' },
            ],
            [
              {
                es: 'Decidir qué instrucciones y qué datos van en el prompt',
                en: 'Deciding which instructions and data go in the prompt',
              },
              { es: 'El vivero', en: 'The nursery' },
            ],
            [
              {
                es: 'Dar y quitar permisos para usar el servicio',
                en: 'Giving and removing permission to use the service',
              },
              { es: 'El vivero', en: 'The nursery' },
            ],
            [
              {
                es: 'Revisar las respuestas antes de enviarlas',
                en: 'Checking the answers before they go out',
              },
              { es: 'El vivero', en: 'The nursery' },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Ese reparto es el modelo de responsabilidad compartida (shared responsibility model) que vio en la lección sobre los servicios de IA generativa de AWS. AWS protege la infraestructura que opera. A usted le tocan sus datos, sus permisos y el uso que hace del servicio.[^aws-shared-responsibility][^bedrock-data-protection] El cumplimiento (compliance), que es respetar las leyes y normas que le corresponden, también se reparte. Los informes de auditoría describen los controles de AWS, y al vivero le toca cumplir las leyes que se aplican a sus datos.[^bedrock-faqs][^bedrock-compliance]',
            en: 'This split is the shared responsibility model (modelo de responsabilidad compartida) you saw in the lesson on AWS’s generative AI services. AWS protects the infrastructure it runs. Your data, your permissions and how you use the service are up to you.[^aws-shared-responsibility][^bedrock-data-protection] Compliance (cumplimiento), which means following the laws and rules that apply to you, is split too. The audit reports describe AWS’s controls, and it is up to the nursery to follow the laws that apply to its data.[^bedrock-faqs][^bedrock-compliance]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Supongamos que la aplicación ya funciona con Cumbre y el programador quiere pasar a Brisa, que es más pequeño y respondió más rápido. Bedrock tiene un formato de solicitud común para muchos modelos de texto, así que en el código cambia sobre todo el nombre del modelo.[^bedrock-converse] El prompt sí hay que probarlo otra vez, porque con la misma nota los dos modelos escribieron mensajes distintos. Un modelo de imágenes, como Trazo, espera una solicitud con otros campos.[^bedrock-invoke-api]',
            en: 'Suppose the app already runs on Cumbre and the programmer wants to move to Brisa, which is smaller and answered faster. Bedrock has a common request format for many text models, so what changes in the code is mostly the model’s name.[^bedrock-converse] The prompt does have to be tested again, because the two models wrote different messages from the same note. An image model, like Trazo, expects a request with other fields.[^bedrock-invoke-api]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-third-text-model',
            type: 'single',
            objective: 'follow-a-request',
            prompt: {
              es: 'El programador descubre en Bedrock un tercer modelo de texto, creado por otra empresa. Quiere probarlo con los mensajes del vivero. ¿Qué tiene que hacer?',
              en: 'The programmer finds a third text model in Bedrock, made by another company. He wants to try it on the nursery’s messages. What does that involve?',
            },
            options: [
              {
                id: 'move-the-app',
                text: {
                  es: 'Conectar la aplicación con los servidores de la otra empresa y pedirle un permiso.',
                  en: 'Connecting the app to the other company’s servers and asking for permission.',
                },
                correct: false,
                why: {
                  es: 'La aplicación sigue hablando con Amazon Bedrock, y el permiso se da en AWS. Algunos modelos de otras empresas piden un paso más en la cuenta la primera vez.[^bedrock-model-access]',
                  en: 'The app keeps talking to Amazon Bedrock, and permission is given in AWS. Some models from other companies need one more step in the account the first time.[^bedrock-model-access]',
                },
              },
              {
                id: 'name-and-test',
                text: {
                  es: 'Cambiar el nombre del modelo en la solicitud y probar otra vez el prompt.',
                  en: 'Changing the model’s name in the request and testing the prompt again.',
                },
                correct: true,
                why: {
                  es: 'El formato es el mismo para muchos modelos de texto. La prueba hace falta porque cada modelo sigue las mismas instrucciones a su manera.',
                  en: 'The format is the same for many text models. The test is needed because each model follows the same instructions in its own way.',
                },
              },
              {
                id: 'pick-servers',
                text: {
                  es: 'Elegir servidores para el modelo nuevo y encenderlos antes de la prueba.',
                  en: 'Choosing servers for the new model and turning them on before the test.',
                },
                correct: false,
                why: {
                  es: 'De eso se ocupa AWS. El programador envía la solicitud, y el modelo ya está listo para responder.',
                  en: 'AWS takes care of that. The programmer sends the request, and the model is already running.',
                },
              },
              {
                id: 'rewrite-the-app',
                text: {
                  es: 'Escribir la aplicación de nuevo, porque cada empresa usa un formato de solicitud propio.',
                  en: 'Rewriting the app, because each company uses a request format of its own.',
                },
                correct: false,
                why: {
                  es: 'Los modelos tienen formatos propios, y por eso Bedrock ofrece uno común. El cambio es mayor cuando el modelo es de otro tipo, como uno de imágenes.',
                  en: 'Models do have formats of their own, which is why Bedrock offers a common one. The change is bigger with a different kind of model, such as one for images.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'your-data',
      title: {
        es: 'El proveedor del modelo no recibe sus prompts',
        en: 'The model provider does not receive your prompts',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'En el laboratorio, la empresa que creó el modelo quedaba fuera del camino. Bedrock funciona así: el proveedor le entrega el modelo a AWS, y AWS pone una copia en cuentas de AWS que maneja el equipo de Bedrock. El proveedor no puede entrar en esas cuentas.[^bedrock-data-protection]',
            en: 'In the lab, the company that made the model stood off the path. Bedrock works like that: the provider delivers the model to AWS, and a copy goes into AWS accounts run by the Bedrock team. The provider can’t get into those accounts.[^bedrock-data-protection]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Amazon Bedrock no comparte sus prompts ni las respuestas con las empresas que crean los modelos, y no los usa para entrenarlos.[^bedrock-data-protection][^bedrock-faqs] Cuánto tiempo los guarda depende del modelo y de la configuración.[^bedrock-data-retention] Esto pasa con la nota del limonero en cada lugar:',
            en: 'Amazon Bedrock does not share your prompts or the answers with the companies that make the models, and does not use them for training.[^bedrock-data-protection][^bedrock-faqs] How long it keeps them depends on the model and the settings.[^bedrock-data-retention] This is what happens to the lemon tree note in each place:',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: '**La aplicación del vivero.** La maneja Renata. Ella decide qué partes de la nota van en el prompt.',
              en: '**The nursery’s app.** Renata runs it. She decides which parts of the note go in the prompt.',
            },
            {
              es: '**El trayecto.** El contenido viaja cifrado (encrypted).[^bedrock-faqs] Si alguien lo intercepta, no puede leerlo sin la clave.',
              en: '**On the way.** The content travels encrypted (cifrado).[^bedrock-faqs] Anyone who intercepts it can’t read it without the key.',
            },
            {
              es: '**Amazon Bedrock.** Lo opera AWS. Procesa el prompt y devuelve la respuesta. Si guarda algo, también queda cifrado.[^bedrock-faqs]',
              en: '**Amazon Bedrock.** AWS runs it. It processes the prompt and returns the answer. If it keeps anything, that is encrypted too.[^bedrock-faqs]',
            },
            {
              es: '**La empresa que creó el modelo.** No ve el prompt, ni la respuesta, ni los registros del servicio.[^bedrock-data-protection]',
              en: '**The company that made the model.** It doesn’t see the prompt, the answer or the service’s logs.[^bedrock-data-protection]',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: '«No se comparte» no quiere decir «no se guarda»',
            en: '“Not shared” doesn’t mean “not kept”',
          },
          body: {
            es: 'Con algunos modelos, AWS puede guardar hasta 30 días lo que usted envía y lo que recibe, para detectar usos indebidos.[^bedrock-abuse-detection] Unos pocos exigen además que una persona de AWS pueda revisar lo que parezca un uso indebido, y solo responden si usted lo autoriza antes.[^bedrock-data-retention] Así lo decía la documentación de AWS el 15 de diciembre de 2026. Usted puede elegir un modo sin retención, y entonces los modelos que la exigen no responden.[^bedrock-data-retention]',
            en: 'With some models, AWS may keep what you send and what you get back for up to 30 days to detect abuse of the service.[^bedrock-abuse-detection] A few also require you to let a person at AWS review anything that looks like abuse, and they answer only if you authorize it first.[^bedrock-data-retention] That is what the AWS documentation said on December 15, 2026. You can choose a mode with no retention, and then the models that require retention won’t answer.[^bedrock-data-retention]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Renata ya puede contestar su pregunta. Los teléfonos no llegarían a la empresa que creó el modelo, aunque AWS podría guardarlos un tiempo. Pero un teléfono no ayuda a escribir sobre un limonero. Por eso el programador prepara la aplicación para que quite el nombre, el teléfono y la dirección antes de armar el prompt, y los use después, al enviar el mensaje.',
            en: 'Renata can now answer her own question. The phone numbers wouldn’t reach the company that made the model, though AWS might keep them for a while. But a phone number is no help in writing about a lemon tree. So the programmer has the app take out the name, phone number and address before it builds the prompt, and use them afterward to send the message.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Los permisos y el cifrado son parte de la seguridad (security), uno de los cuatro beneficios de la infraestructura de AWS que nombra la guía del examen. Los otros son el cumplimiento, la responsabilidad y la seguridad de las personas (safety).[^aif-c01-domain-2]',
            en: 'The permissions and the encryption are part of security (seguridad), one of the four benefits of AWS infrastructure that the exam guide names. The others are compliance, responsibility and safety (seguridad de las personas).[^aif-c01-domain-2]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-provider-learns',
            type: 'single',
            objective: 'follow-the-data',
            prompt: {
              es: 'El encargado de una sucursal se opone a la aplicación: «La empresa que creó el modelo va a aprender de nuestras notas». ¿Qué le puede responder Renata?',
              en: 'The manager of one branch is against the app: “The company that made the model is going to learn from our notes.” What can Renata tell him?',
            },
            options: [
              {
                id: 'only-that-model',
                text: {
                  es: 'La empresa sí recibe las notas, pero solo puede usarlas para mejorar ese modelo.',
                  en: 'The company gets the notes, but it can only use them to improve that model.',
                },
                correct: false,
                why: {
                  es: 'No las recibe, así que no puede mejorar nada con ellas. Tampoco recibe las respuestas del modelo.',
                  en: 'It doesn’t get them, so it can’t improve anything with them. It doesn’t get the model’s answers either.',
                },
              },
              {
                id: 'nothing-kept',
                text: {
                  es: 'Nadie guarda nunca lo que se envía, así que no quedan notas de las que aprender.',
                  en: 'Nobody ever keeps what is sent, so there are no notes left to learn from.',
                },
                correct: false,
                why: {
                  es: 'AWS puede guardar el contenido un tiempo, según el modelo y la configuración. Guardarlo y entrenar con él son cosas distintas.',
                  en: 'AWS may keep the content for a while, depending on the model and the settings. Keeping it and training on it are different things.',
                },
              },
              {
                id: 'not-shared',
                text: {
                  es: 'Bedrock no le entrega las notas a esa empresa ni entrena el modelo con ellas.',
                  en: 'Bedrock doesn’t give that company the notes or use them to train the model.',
                },
                correct: true,
                why: {
                  es: 'Responde una copia del modelo, en cuentas que maneja AWS. El proveedor no puede entrar en ellas.[^bedrock-data-protection]',
                  en: 'A copy of the model does the answering, in accounts that AWS runs. The provider can’t get into them.[^bedrock-data-protection]',
                },
              },
              {
                id: 'learns-in-private',
                text: {
                  es: 'El modelo aprende de cada nota, pero lo aprendido queda en la cuenta del vivero.',
                  en: 'The model learns from each note, but what it learns stays in the nursery’s account.',
                },
                correct: false,
                why: {
                  es: 'Responder una solicitud no cambia el modelo. Para tener una versión propia hay que entrenarla aparte, con una pieza de la sección siguiente.',
                  en: 'Answering a request doesn’t change the model. To have your own version you train it separately, with one of the parts in the next section.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'parts',
      title: {
        es: 'Alrededor del modelo hay piezas que le dan documentos, le ponen límites y lo evalúan',
        en: 'Add parts around the model to give it documents, set limits and evaluate it',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'La aplicación lleva unas semanas en marcha, y Renata encuentra problemas que el modelo no resuelve solo. El modelo sabe de limoneros en general, pero nunca leyó las guías de cuidado del vivero. Para cada problema de la tabla hay una pieza que ella puede agregar alrededor del modelo.',
            en: 'The app has been running for a few weeks, and Renata is finding problems the model can’t solve alone. It knows about lemon trees in general, but it has never read the nursery’s care guides. For each problem in the table there is a part she can add around the model.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Lo que el modelo no puede hacer solo y la pieza que ayuda',
            en: 'What the model can’t do alone and the part that helps',
          },
          columns: [
            { es: 'Problema', en: 'Problem' },
            { es: 'Pieza', en: 'Part' },
            { es: 'Qué agrega', en: 'What it adds' },
          ],
          rows: [
            [
              {
                es: 'No conoce las guías del vivero',
                en: 'It doesn’t know the nursery’s guides',
              },
              {
                es: 'Amazon Bedrock Knowledge Bases',
                en: 'Amazon Bedrock Knowledge Bases',
              },
              {
                es: 'Busca en sus documentos y le pasa al modelo lo que encuentra[^bedrock-knowledge-bases]',
                en: 'Searches your documents and passes what it finds to the model[^bedrock-knowledge-bases]',
              },
            ],
            [
              {
                es: 'Aconseja pesticidas, y eso le toca a un agrónomo',
                en: 'It gives advice on pesticides, which is a job for an agronomist',
              },
              {
                es: 'Amazon Bedrock Guardrails',
                en: 'Amazon Bedrock Guardrails',
              },
              {
                es: 'Bloquea temas y contenido dañino, y oculta datos personales[^bedrock-guardrails]',
                en: 'Blocks topics and harmful content, and masks personal data[^bedrock-guardrails]',
              },
            ],
            [
              {
                es: 'Ni con ejemplos en el prompt escribe como el vivero',
                en: 'Even with examples in the prompt, it doesn’t write like the nursery',
              },
              {
                es: 'Personalización del modelo (model customization)',
                en: 'Model customization (personalización del modelo)',
              },
              {
                es: 'Entrena una versión propia del modelo con sus datos[^bedrock-custom-models]',
                en: 'Trains your own version of the model on your data[^bedrock-custom-models]',
              },
            ],
            [
              {
                es: 'Hay dos modelos buenos, y nadie sabe cuál responde mejor',
                en: 'There are two good models, and nobody knows which answers better',
              },
              {
                es: 'Evaluación de modelos (model evaluation)',
                en: 'Model evaluation (evaluación de modelos)',
              },
              {
                es: 'Califica las respuestas con métricas, con otro modelo o con personas[^bedrock-evaluation]',
                en: 'Scores the answers with metrics, with another model or with people[^bedrock-evaluation]',
              },
            ],
            [
              {
                es: 'El mejor prompt está en el cuaderno del programador',
                en: 'The best prompt is in the programmer’s notebook',
              },
              {
                es: 'Amazon Bedrock Prompt Management',
                en: 'Amazon Bedrock Prompt Management',
              },
              {
                es: 'Guarda los prompts y sus versiones para usarlos en la aplicación[^bedrock-prompt-management]',
                en: 'Keeps prompts and their versions for the app to use[^bedrock-prompt-management]',
              },
            ],
            [
              {
                es: 'No puede ver qué macetas faltan, elegir un proveedor y enviar el pedido',
                en: 'It can’t check which pots are running out, choose a supplier and send the order',
              },
              {
                es: 'Un agente en Amazon Bedrock AgentCore',
                en: 'An agent on Amazon Bedrock AgentCore',
              },
              {
                es: 'Actúa con herramientas, y AgentCore lo pone en marcha[^agentcore-overview]',
                en: 'Acts with tools, and AgentCore runs it[^agentcore-overview]',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Una base de conocimientos (knowledge base) es un conjunto de documentos propios en el que un asistente busca antes de responder. Una barrera de protección (guardrail) revisa lo que entra al modelo y lo que sale de él, según las reglas que usted elige. Un agente de IA (AI agent) usa un modelo para elegir el siguiente paso, y usa herramientas hasta cumplir una meta.',
            en: 'A knowledge base (base de conocimientos) is a collection of your own documents that an assistant searches before it answers. A guardrail (barrera de protección) checks what goes into the model and what comes out of it, against the rules you choose. An AI agent (agente de IA) uses a model to choose the next step and uses tools until it reaches a goal.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Dos piezas usan datos del vivero y hacen cosas distintas. Knowledge Bases le muestra al modelo un documento cuando va a responder, y el modelo queda igual. La personalización entrena el modelo y cambia su forma de responder.[^bedrock-custom-models] Si mañana cambia una guía de riego, no hace falta entrenar nada: Renata corrige el documento y vuelve a sincronizar la base, que así lee la versión nueva.[^bedrock-knowledge-base-sync]',
            en: 'Two of the parts use the nursery’s data and do different things. Knowledge Bases shows the model a document when it is about to answer, and the model stays as it was. Customization trains the model and changes the way it answers.[^bedrock-custom-models] If a watering guide changes tomorrow, there is nothing to train: Renata corrects the document and syncs the knowledge base again, so that it reads the new version.[^bedrock-knowledge-base-sync]',
          },
        },
        {
          kind: 'callout',
          tone: 'idea',
          title: {
            es: 'Empiece con un prompt y agregue una pieza cuando un problema la pida',
            en: 'Start with a prompt and add a part when a problem calls for it',
          },
          body: {
            es: 'La primera solicitud no necesita ninguna de estas piezas. Cada una trae trabajo, porque hay que prepararla, probarla y mantenerla al día. Renata empieza con Knowledge Bases, porque lo primero que falló fue un consejo de riego que contradecía su guía.',
            en: 'A first request needs none of these parts. Each one brings work, because someone has to set it up, test it and keep it up to date. Renata starts with Knowledge Bases, because the first thing to go wrong was watering advice that contradicted her guide.',
          },
        },
      ],
    },
    {
      id: 'uses',
      title: {
        es: 'Los usos más comunes empiezan con una tarea que se repite',
        en: 'The most common uses start with a task that repeats',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Renata empezó por dos tareas que hacía todas las noches. Para encontrar una en su trabajo, busque algo que usted haga cada semana con textos o imágenes. Estos son cinco usos comunes de Bedrock, según AWS,[^bedrock-faqs] con ejemplos de otros oficios:',
            en: 'Renata started with two tasks she did every evening. To find one in your own work, look for something you do every week with text or images. These are five uses that AWS lists as common for Bedrock,[^bedrock-faqs] with examples from other trades:',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: '**Escribir textos nuevos.** Una inmobiliaria redacta el anuncio de cada casa a partir de su ficha.',
              en: '**Writing new text.** A real estate agency drafts the ad for each house from its fact sheet.',
            },
            {
              es: '**Resumir.** Una cooperativa de ahorro deja en media página el acta de cada reunión.',
              en: '**Summarizing.** A credit union cuts the minutes of each meeting down to half a page.',
            },
            {
              es: '**Responder con documentos propios.** Una universidad contesta dudas de matrícula con su reglamento.',
              en: '**Answering from your own documents.** A university answers enrollment questions from its rule book.',
            },
            {
              es: '**Crear imágenes.** Una imprenta prepara tres bocetos de invitación para que el cliente elija.',
              en: '**Making images.** A print shop prepares three invitation sketches for the customer to choose from.',
            },
            {
              es: '**Recomendar productos.** Un lector escribe qué libros le gustaron y por qué, y la librería le sugiere otros. Para sugerir a partir del historial de compras, AWS tiene otro servicio: Amazon Personalize.[^what-is-personalize]',
              en: '**Recommending products.** A reader writes which books they liked and why, and the bookstore suggests others. For suggestions based on purchase history, AWS has another service: Amazon Personalize.[^what-is-personalize]',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Un modelo puede escribir «cada 15 días» donde la nota decía 5, y la frase suena igual de segura. Por eso, en los cinco usos, una persona se hace cargo de lo que entrega el modelo. Puede revisar cada resultado antes de enviarlo o, si la aplicación contesta sola, mirar una muestra cada semana.',
            en: 'A model can write “every 15 days” where the note said 5, and the sentence sounds just as confident. So in all five uses, a person is responsible for what the model delivers. That person can check each result before it goes out or, when the app replies on its own, look at a sample every week.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En el vivero, el jardinero que hizo la visita lee el mensaje, lo corrige si hace falta y lo aprueba. Renata elige los dibujos una vez por semana y tiene las noches libres.',
            en: 'At the nursery, the gardener who made the visit reads the message, corrects it if necessary and approves it. Renata picks the drawings once a week and has her evenings free.',
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'Amazon Bedrock es un servicio con modelos de varias empresas. La respuesta la escribe el modelo que la aplicación nombra en su solicitud.',
      en: 'Amazon Bedrock is a service with models from several companies. The model your app names in its request writes the answer.',
    },
    {
      es: 'Para pasar de un modelo de texto a otro cambia sobre todo el nombre en la solicitud. Después hay que probar otra vez el prompt.',
      en: 'To move from one text model to another, you mostly change the name in the request. Then you test the prompt again.',
    },
    {
      es: 'AWS opera los servidores. Usted elige el modelo, los datos y los permisos, y revisa las respuestas.',
      en: 'AWS runs the servers. You choose the model, the data and the permissions, and you check the answers.',
    },
    {
      es: 'Amazon Bedrock no comparte sus prompts ni las respuestas con las empresas que crean los modelos, y no los usa para entrenarlos. Cuánto tiempo los guarda depende del modelo y de la configuración.',
      en: 'Amazon Bedrock does not share your prompts or the answers with the companies that make the models, and does not use them for training. How long it keeps them depends on the model and the settings.',
    },
    {
      es: 'Empiece con un prompt y agregue una pieza cuando un problema la pida: Knowledge Bases para sus documentos, Guardrails para los límites, la evaluación para comparar, un agente para elegir los pasos y darlos.',
      en: 'Start with a prompt and add a part when a problem calls for it: Knowledge Bases for your documents, Guardrails for limits, evaluation to compare, an agent to choose the steps and take them.',
    },
  ],
  terms: [
    {
      id: 'serverless',
      term: { es: 'sin servidor', en: 'serverless' },
      definition: {
        es: 'Se dice de un servicio en el que AWS elige, enciende y mantiene los servidores. Los servidores existen, pero usted no los maneja.',
        en: 'Describes a service in which AWS chooses, starts and maintains the servers. The servers exist, but you don’t manage them.',
      },
    },
    {
      id: 'model-provider',
      term: { es: 'proveedor del modelo', en: 'model provider' },
      definition: {
        es: 'Empresa que creó un modelo. En Amazon Bedrock le entrega el modelo a AWS y no recibe los prompts ni las respuestas.',
        en: 'The company that made a model. In Amazon Bedrock it delivers the model to AWS and doesn’t receive the prompts or the answers.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-who-answered',
      type: 'single',
      objective: 'follow-a-request',
      prompt: {
        es: 'Liliana tiene una agencia de viajes. Su aplicación, que usa Amazon Bedrock, recomendó un tren que no existe. Ella dice: «Bedrock no sabe de trenes». ¿Qué conviene revisar primero?',
        en: 'Liliana runs a travel agency. Her app, which uses Amazon Bedrock, recommended a train that doesn’t exist. “Bedrock knows nothing about trains,” she says. What should she check first?',
      },
      hint: {
        es: 'Piense en quién escribió la respuesta.',
        en: 'Think about who wrote the answer.',
      },
      options: [
        {
          id: 'model-and-prompt',
          text: {
            es: 'Qué modelo nombra la solicitud y qué decía el prompt',
            en: 'Which model the request names and what the prompt said',
          },
          correct: true,
          why: {
            es: 'Ese modelo escribió la respuesta, con lo que traía el prompt. Otro modelo, o los horarios reales dentro del prompt, pueden dar un resultado mejor en el mismo servicio.',
            en: 'That model wrote the answer, from what the prompt gave it. Another model, or the real timetables inside the prompt, may give a better result in the same service.',
          },
        },
        {
          id: 'bedrock-data',
          text: {
            es: 'Qué horarios de tren tiene Amazon Bedrock en sus datos',
            en: 'Which train timetables Amazon Bedrock has in its data',
          },
          correct: false,
          why: {
            es: 'Bedrock no trae horarios ni escribe respuestas. Lleva la solicitud al modelo que la aplicación nombra.',
            en: 'Bedrock doesn’t come with timetables or write answers. It takes the request to the model the app names.',
          },
        },
        {
          id: 'provider-reply',
          text: {
            es: 'Qué contestó la empresa que creó el modelo al recibir la pregunta',
            en: 'What the company that made the model replied when it got the question',
          },
          correct: false,
          why: {
            es: 'Esa empresa no recibió la pregunta. Entregó el modelo a AWS y quedó fuera del camino.',
            en: 'That company never got the question. It delivered the model to AWS and stayed off the path.',
          },
        },
        {
          id: 'server-choice',
          text: {
            es: 'Qué servidor eligió Liliana para que corriera el modelo',
            en: 'Which server Liliana chose for the model to run on',
          },
          correct: false,
          why: {
            es: 'Liliana no eligió ninguno, porque de los servidores se ocupa AWS. Y en otro servidor, el modelo sabría lo mismo sobre trenes.',
            en: 'Liliana didn’t choose one, because AWS looks after the servers. And on another server, the model would know just as much about trains.',
          },
        },
      ],
    },
    {
      id: 'practice-text-to-image',
      type: 'single',
      objective: 'follow-a-request',
      prompt: {
        es: 'La aplicación de una tienda usa un modelo de texto de Amazon Bedrock para describir sus lámparas. Mateo quiere que también las dibuje. ¿Qué debe hacer la aplicación?',
        en: 'A store’s app uses a text model in Amazon Bedrock to describe its lamps. Mateo wants it to draw them too. What does the app have to do?',
      },
      hint: {
        es: 'Compare lo que recibe y lo que devuelve cada tipo de modelo.',
        en: 'Compare what each kind of model takes in and returns.',
      },
      options: [
        {
          id: 'ask-in-more-detail',
          text: {
            es: 'Pedírselo al mismo modelo, con un prompt más detallado',
            en: 'Ask the same model, with a more detailed prompt',
          },
          correct: false,
          why: {
            es: 'Un modelo de texto devuelve texto, por bueno que sea el prompt. En el laboratorio, Cumbre y Brisa contestaron con palabras cuando hacía falta un dibujo.',
            en: 'A text model returns text, however good the prompt is. In the lab, Cumbre and Brisa answered with words when a drawing was needed.',
          },
        },
        {
          id: 'another-service',
          text: {
            es: 'Conectarse a otro servicio, porque Bedrock solo tiene modelos de texto',
            en: 'Connect to another service, because Bedrock only has text models',
          },
          correct: false,
          why: {
            es: 'Bedrock también tiene modelos de imágenes.[^bedrock-model-cards] La aplicación puede usar los dos tipos desde el mismo servicio.',
            en: 'Bedrock has image models too.[^bedrock-model-cards] The app can use both kinds from the same service.',
          },
        },
        {
          id: 'image-request',
          text: {
            es: 'Enviar otra solicitud, preparada para un modelo de imágenes',
            en: 'Send another request, prepared for an image model',
          },
          correct: true,
          why: {
            es: 'La aplicación nombra el modelo de imágenes y llena los campos que ese modelo espera. Puede seguir pidiéndole las descripciones al modelo de texto.',
            en: 'The app names the image model and fills in the fields that model expects. It can keep asking the text model for the descriptions.',
          },
        },
        {
          id: 'only-the-name',
          text: {
            es: 'Cambiar el nombre del modelo y enviar la misma solicitud de siempre',
            en: 'Change the model’s name and send the same request as before',
          },
          correct: false,
          why: {
            es: 'Entre dos modelos de texto, eso suele bastar para que la aplicación funcione, y después hay que probar otra vez el prompt. Un modelo de imágenes espera otros campos. Además, la tienda se quedaría sin descripciones.',
            en: 'Between two text models, that is usually enough for the app to work, and then you test the prompt again. An image model expects other fields, and the store would also lose its descriptions.',
          },
        },
      ],
    },
    {
      id: 'practice-missing-owner',
      type: 'single',
      objective: 'split-the-work',
      prompt: {
        es: 'Nuria trabaja en una notaría. La aplicación de la oficina resume escrituras con un modelo de Amazon Bedrock, y un resumen dejó fuera a uno de los dueños. Un colega dice: «AWS opera el servicio, así que le toca a AWS corregirlo». ¿Qué está pasando por alto?',
        en: 'Nuria works at a notary’s office. Its app summarizes property deeds with a model in Amazon Bedrock, and one summary left out one of the owners. A colleague says: “AWS runs the service, so it’s up to AWS to fix it.” What is he overlooking?',
      },
      hint: {
        es: 'Pregúntese quién decidió qué modelo usar y qué pedirle.',
        en: 'Ask yourself who decided which model to use and what to ask it for.',
      },
      options: [
        {
          id: 'maker-fixes-it',
          text: {
            es: 'Que el error lo tiene que corregir la empresa que creó el modelo, y no AWS',
            en: 'That the company that made the model has to fix the mistake, and not AWS',
          },
          correct: false,
          why: {
            es: 'Esa empresa no recibe los prompts ni las respuestas, así que no se entera del error.',
            en: 'That company doesn’t receive the prompts or the answers, so it never hears about the mistake.',
          },
        },
        {
          id: 'office-checks',
          text: {
            es: 'Que la notaría elige el modelo y el prompt, y le toca revisar los resúmenes',
            en: 'That the office chooses the model and the prompt, and has to check the summaries',
          },
          correct: true,
          why: {
            es: 'AWS mantiene el servicio en marcha. Que falta un dueño lo nota quien compara el resumen con la escritura.',
            en: 'AWS keeps the service running. The person who notices a missing owner is the one who compares the summary with the deed.',
          },
        },
        {
          id: 'amazon-models-only',
          text: {
            es: 'Que AWS solo corrige los resúmenes que escriben los modelos de Amazon',
            en: 'That AWS only corrects the summaries written by Amazon’s own models',
          },
          correct: false,
          why: {
            es: 'El reparto es el mismo con un modelo de Amazon o de otra empresa. Revisar la respuesta le toca a quien la usa.',
            en: 'The split is the same with a model from Amazon or from another company. Checking the answer is up to whoever uses it.',
          },
        },
        {
          id: 'bigger-server',
          text: {
            es: 'Que la notaría necesita un servidor más grande para que el resumen salga completo',
            en: 'That the office needs a bigger server for the summary to come out complete',
          },
          correct: false,
          why: {
            es: 'En Bedrock la notaría no elige servidores. Lo que entra en el resumen depende del modelo y del prompt.',
            en: 'In Bedrock the office doesn’t choose servers. What goes into the summary depends on the model and the prompt.',
          },
        },
      ],
    },
    {
      id: 'practice-kept-by-aws',
      type: 'single',
      objective: 'follow-the-data',
      prompt: {
        es: 'Omar lleva la contabilidad de varios negocios. Lee que AWS guarda por un tiempo lo que se envía a cierto modelo de Amazon Bedrock y concluye que la empresa que creó el modelo puede leerlo. ¿Qué es cierto?',
        en: 'Omar keeps the books for several businesses. He reads that AWS keeps what is sent to a certain model in Amazon Bedrock for a while, and concludes that the company that made the model can read it. Which statement is true?',
      },
      hint: {
        es: 'Guardar y compartir son dos preguntas distintas.',
        en: 'Keeping and sharing are two separate questions.',
      },
      options: [
        {
          id: 'while-it-lasts',
          text: {
            es: 'Esa empresa puede leerlo, pero solo durante el tiempo que AWS lo guarda.',
            en: 'That company can read it, but only for as long as AWS keeps it.',
          },
          correct: false,
          why: {
            es: 'Que AWS lo guarde no le da acceso al proveedor en ningún momento.',
            en: 'AWS keeping it doesn’t give the provider access at any point.',
          },
        },
        {
          id: 'never-kept',
          text: {
            es: 'AWS borra todo en cuanto el modelo responde, así que Omar leyó mal.',
            en: 'AWS deletes everything as soon as the model answers, so Omar misread it.',
          },
          correct: false,
          why: {
            es: 'Hay modelos que exigen que AWS guarde el contenido un tiempo. Depende del modelo y de la configuración.',
            en: 'Some models require AWS to keep the content for a while. It depends on the model and the settings.',
          },
        },
        {
          id: 'anonymous-copy',
          text: {
            es: 'Esa empresa recibe una copia sin nombres, para mejorar el modelo.',
            en: 'That company gets a copy without names, to improve the model.',
          },
          correct: false,
          why: {
            es: 'No recibe ninguna copia. Si Omar quiere que los nombres no salgan de su oficina, su aplicación tiene que quitarlos antes de enviar el prompt.',
            en: 'It gets no copy at all. If Omar wants the names to stay in his office, his app has to remove them before it sends the prompt.',
          },
        },
        {
          id: 'kept-not-shared',
          text: {
            es: 'AWS puede guardarlo un tiempo, y esa empresa sigue sin recibirlo.',
            en: 'AWS may keep it for a while, and that company still doesn’t get it.',
          },
          correct: true,
          why: {
            es: 'AWS guarda ese contenido para detectar usos indebidos y no lo comparte con el proveedor.[^bedrock-abuse-detection] Si a Omar le preocupa que se guarde, puede revisar el modo de retención de su cuenta de AWS.',
            en: 'AWS keeps that content to detect abuse and doesn’t share it with the provider.[^bedrock-abuse-detection] If Omar is worried about it being kept, he can check his AWS account’s retention mode.',
          },
        },
      ],
    },
    {
      id: 'practice-library-parts',
      type: 'multiple',
      objective: 'choose-a-part',
      prompt: {
        es: 'El asistente de una biblioteca, hecho con Amazon Bedrock, conversa bien sobre libros. Falta que conozca el reglamento de préstamos y que pueda renovar un préstamo en el sistema. ¿Qué dos piezas resuelven eso? Elija dos.',
        en: 'A library’s assistant, built with Amazon Bedrock, is good at talking about books. It still needs to know the lending rules and to be able to renew a loan in the system. Which two parts solve that? Choose two.',
      },
      hint: {
        es: 'Una necesidad pide documentos, y la otra pide actuar.',
        en: 'One need calls for documents, and the other calls for action.',
      },
      options: [
        {
          id: 'prompt-management',
          text: {
            es: 'Amazon Bedrock Prompt Management',
            en: 'Amazon Bedrock Prompt Management',
          },
          correct: false,
          why: {
            es: 'Guarda prompts y sus versiones. El asistente seguiría sin leer el reglamento y sin poder entrar al sistema de préstamos.',
            en: 'It keeps prompts and their versions. The assistant still wouldn’t have read the rules or be able to get into the loan system.',
          },
        },
        {
          id: 'knowledge-bases',
          text: {
            es: 'Amazon Bedrock Knowledge Bases',
            en: 'Amazon Bedrock Knowledge Bases',
          },
          correct: true,
          why: {
            es: 'Busca en el reglamento y le pasa al modelo la parte que sirve para cada pregunta.',
            en: 'It searches the lending rules and passes the model the passage that helps with each question.',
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
            es: 'Para renovar un préstamo hay que buscarlo, ver si alguien más espera el libro y cambiar la fecha en otro sistema. Un agente da esos pasos con herramientas, y AgentCore lo pone en marcha.',
            en: 'To renew a loan, something has to find it, see whether anyone else is waiting for the book and change the date in another system. An agent takes those steps with tools, and AgentCore runs it.',
          },
        },
        {
          id: 'guardrails',
          text: {
            es: 'Amazon Bedrock Guardrails',
            en: 'Amazon Bedrock Guardrails',
          },
          correct: false,
          why: {
            es: 'Revisa la pregunta y la respuesta, y bloquea los temas que la biblioteca elija. Haría falta, por ejemplo, para que no dé consejos legales.',
            en: 'It checks the question and the answer, and blocks the topics the library chooses. It would help, for example, to stop the assistant from giving legal advice.',
          },
        },
        {
          id: 'evaluation',
          text: {
            es: 'La evaluación de modelos de Amazon Bedrock',
            en: 'Model evaluation in Amazon Bedrock',
          },
          correct: false,
          why: {
            es: 'Diría qué tan bien responde el asistente. Sirve después, para comprobar si las otras dos piezas mejoraron algo.',
            en: 'It would say how well the assistant answers. It helps later, to check whether the other two parts improved anything.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-no-permission',
      type: 'single',
      objective: 'follow-a-request',
      prompt: {
        es: 'La aplicación de una escuela de manejo envía a Amazon Bedrock las notas de una clase y recibe un error: no tiene permiso para usar modelos. ¿Qué hizo el modelo con esas notas?',
        en: 'A driving school’s app sends the notes from a lesson to Amazon Bedrock and gets an error: it has no permission to use models. What did the model do with those notes?',
      },
      options: [
        {
          id: 'model-refused',
          text: {
            es: 'Las leyó, y luego decidió que esa aplicación no podía usarlo.',
            en: 'It read them, and then decided that this app couldn’t use it.',
          },
          correct: false,
          why: {
            es: 'El modelo no decide quién entra. De eso se ocupan los permisos, que AWS revisa fuera del modelo.',
            en: 'The model doesn’t decide who gets in. Permissions do that, and AWS checks them outside the model.',
          },
        },
        {
          id: 'never-arrived',
          text: {
            es: 'Nada, porque la solicitud se detuvo antes.',
            en: 'Nothing, because the request stopped before that.',
          },
          correct: true,
          why: {
            es: 'El modelo nunca las vio. Quien administra la cuenta de AWS de la escuela tiene que darle ese permiso a la aplicación.',
            en: 'The model never saw them. Whoever manages the school’s AWS account has to give the app that permission.',
          },
        },
        {
          id: 'answer-withheld',
          text: {
            es: 'Las resumió, pero AWS no dejó salir la respuesta.',
            en: 'It summarized them, but AWS held the answer back.',
          },
          correct: false,
          why: {
            es: 'No hubo respuesta que detener. Sin permiso, el modelo no llega a trabajar.',
            en: 'There was no answer to hold back. Without permission, the model never gets to work.',
          },
        },
        {
          id: 'passed-along',
          text: {
            es: 'Las pasó a otro modelo que no pide permiso.',
            en: 'It passed them to another model that needs no permission.',
          },
          correct: false,
          why: {
            es: 'La solicitud nombra un modelo, y solo ese responde. El permiso hace falta con cualquiera.',
            en: 'The request names one model, and only that one answers. Permission is needed for any of them.',
          },
        },
      ],
    },
    {
      id: 'quiz-longer-summaries',
      type: 'single',
      objective: 'follow-a-request',
      prompt: {
        es: 'Una editorial cambia un modelo de texto por otro en Amazon Bedrock. La aplicación funciona desde el primer día, pero los resúmenes salen el doble de largos. ¿Qué lo explica?',
        en: 'A publisher swaps one text model for another in Amazon Bedrock. The app works from day one, but the summaries come out twice as long. What explains it?',
      },
      options: [
        {
          id: 'two-answers-joined',
          text: {
            es: 'Bedrock une los resúmenes de los dos modelos.',
            en: 'Bedrock joins the two models’ summaries.',
          },
          correct: false,
          why: {
            es: 'La aplicación nombra un solo modelo en cada solicitud. El anterior ya no recibe nada.',
            en: 'The app names a single model in each request. The old one no longer receives anything.',
          },
        },
        {
          id: 'bedrock-stretches',
          text: {
            es: 'Bedrock alarga los textos, porque cobra por cada token de salida.',
            en: 'Bedrock stretches the summaries, because it charges for every output token.',
          },
          correct: false,
          why: {
            es: 'Los tokens de salida sí se pagan, pero el servicio no escribe ni cambia el texto. El largo sale del modelo y del prompt.',
            en: 'Output tokens do cost money, but the service doesn’t write or change the text. The length comes from the model and the prompt.',
          },
        },
        {
          id: 'old-summaries',
          text: {
            es: 'El modelo nuevo continúa los resúmenes que dejó el anterior.',
            en: 'The new model carries on from the summaries the old one left.',
          },
          correct: false,
          why: {
            es: 'El modelo nuevo no ve esos resúmenes. Trabaja con lo que trae cada solicitud.',
            en: 'The new model doesn’t see those summaries. It works with what each request brings.',
          },
        },
        {
          id: 'own-way',
          text: {
            es: 'El modelo nuevo sigue el mismo prompt a su manera.',
            en: 'The new model follows the same prompt in its own way.',
          },
          correct: true,
          why: {
            es: 'El formato de la solicitud no cambió, y por eso la aplicación funciona. El prompt hay que probarlo de nuevo, por ejemplo pidiendo un máximo de frases.',
            en: 'The request format didn’t change, which is why the app works. The prompt needs testing again, perhaps with a limit on the number of sentences.',
          },
        },
      ],
    },
    {
      id: 'quiz-optician-tasks',
      type: 'multiple',
      objective: 'split-the-work',
      prompt: {
        es: 'Una tapicería usa un modelo de Amazon Bedrock, con pago por uso, para contestar dudas de sus clientes. ¿Qué dos tareas le tocan a la tapicería? Elija dos.',
        en: 'An upholstery shop uses a model in Amazon Bedrock, on demand, to answer customers’ questions. Which two tasks belong to the shop? Choose two.',
      },
      options: [
        {
          id: 'remove-access',
          text: {
            es: 'Quitarle el acceso a una empleada que dejó la empresa',
            en: 'Removing access for an employee who left the company',
          },
          correct: true,
          why: {
            es: 'Los permisos le tocan a la tapicería. AWS no sabe quién dejó de trabajar ahí.',
            en: 'Permissions are the shop’s job. AWS doesn’t know who has stopped working there.',
          },
        },
        {
          id: 'replace-server',
          text: {
            es: 'Cambiar el servidor donde corre el modelo cuando falla',
            en: 'Replacing the server the model runs on when it fails',
          },
          correct: false,
          why: {
            es: 'Los servidores los opera AWS. La tapicería ni siquiera sabe en cuál corre el modelo.',
            en: 'AWS runs the servers. The shop doesn’t even know which one the model is on.',
          },
        },
        {
          id: 'check-advice',
          text: {
            es: 'Revisar que los consejos sobre telas sean correctos',
            en: 'Checking that the advice about fabrics is right',
          },
          correct: true,
          why: {
            es: 'AWS mantiene el servicio en marcha, pero no comprueba si cada respuesta es cierta. Eso lo hace alguien que sabe de telas.',
            en: 'AWS keeps the service running but doesn’t check whether each answer is true. Someone who knows about fabrics has to do that.',
          },
        },
        {
          id: 'buy-computers',
          text: {
            es: 'Comprar computadoras para las consultas de fin de año',
            en: 'Buying computers for the end-of-year rush',
          },
          correct: false,
          why: {
            es: 'La capacidad la pone AWS, hasta el máximo que permite la cuenta de AWS. La tapicería paga por las solicitudes que envía.',
            en: 'AWS provides the capacity, up to the maximum the AWS account allows. The shop pays for the requests it sends.',
          },
        },
        {
          id: 'install-model',
          text: {
            es: 'Instalar cada versión nueva del modelo en el taller',
            en: 'Installing each new version of the model in the shop',
          },
          correct: false,
          why: {
            es: 'El modelo corre en AWS, y la aplicación le envía solicitudes. A la tapicería le toca elegir cuál usar.',
            en: 'The model runs in AWS, and the app sends it requests. The shop’s part is choosing which one to use.',
          },
        },
      ],
    },
    {
      id: 'quiz-who-gets-resumes',
      type: 'single',
      objective: 'follow-the-data',
      prompt: {
        es: 'Una agencia de empleo resume currículos en Amazon Bedrock, con un modelo que no es de Amazon. ¿Quién recibe el contenido de los currículos?',
        en: 'A job agency summarizes résumés in Amazon Bedrock, with a model that wasn’t made by Amazon. Who receives the content of the résumés?',
      },
      options: [
        {
          id: 'provider-servers',
          text: {
            es: 'La empresa que creó el modelo, que los procesa en sus servidores',
            en: 'The company that made the model, which processes them on its servers',
          },
          correct: false,
          why: {
            es: 'Una copia del modelo corre en cuentas que maneja AWS. Su creador no tiene acceso a ellas.',
            en: 'A copy of the model runs in accounts that AWS manages. Its maker has no access to them.',
          },
        },
        {
          id: 'both-companies',
          text: {
            es: 'AWS, que los procesa, y la empresa que creó el modelo, que entrena con ellos',
            en: 'AWS, which processes them, and the company that made the model, which trains on them',
          },
          correct: false,
          why: {
            es: 'La primera parte es cierta. La segunda no: Bedrock no comparte el contenido con el proveedor, y nadie entrena el modelo con él.',
            en: 'The first part is true. The second isn’t: Bedrock doesn’t share the content with the provider, and nobody trains the model on it.',
          },
        },
        {
          id: 'only-aws',
          text: {
            es: 'AWS, que los procesa, y no la empresa que creó el modelo',
            en: 'AWS, which processes them, and not the company that made the model',
          },
          correct: true,
          why: {
            es: 'Es igual con un modelo de Amazon o de otra empresa. La agencia puede además quitar los teléfonos y las direcciones, que no hacen falta para el resumen.',
            en: 'It is the same for a model from Amazon or from another company. The agency can also take out phone numbers and addresses, which a summary doesn’t need.',
          },
        },
        {
          id: 'nobody',
          text: {
            es: 'Nadie, porque el modelo trabaja en la aplicación',
            en: 'Nobody, because the model works inside the app',
          },
          correct: false,
          why: {
            es: 'El contenido sale de la aplicación y llega a Bedrock. Por eso la agencia decide antes qué datos poner en el prompt.',
            en: 'The content leaves the app and goes to Bedrock. That is why the agency decides beforehand what data to put in the prompt.',
          },
        },
      ],
    },
    {
      id: 'quiz-must-not-keep',
      type: 'single',
      objective: 'follow-the-data',
      prompt: {
        es: 'Un laboratorio clínico no quiere que nadie guarde sus prompts. Un consultor le dice: «Bedrock no los comparte con el creador del modelo, así que tampoco los guarda». ¿Qué debe hacer el laboratorio?',
        en: 'A medical lab doesn’t want anyone to keep its prompts. A consultant says: “Bedrock doesn’t share them with the model’s maker, so it doesn’t keep them either.” What should the lab do?',
      },
      options: [
        {
          id: 'check-retention',
          text: {
            es: 'Revisar qué guarda AWS con ese modelo y cómo está configurada la cuenta',
            en: 'Check what AWS keeps with that model and how the account is set up',
          },
          correct: true,
          why: {
            es: 'La retención depende de esas dos cosas. Si el laboratorio elige el modo sin retención, los modelos que la exigen no le van a responder.[^bedrock-data-retention]',
            en: 'Retention depends on those two things. If the lab chooses the mode with no retention, the models that require retention won’t answer.[^bedrock-data-retention]',
          },
        },
        {
          id: 'trust-the-advice',
          text: {
            es: 'Empezar a usarlo, porque un dato que no se comparte tampoco queda guardado',
            en: 'Start using it, because data that isn’t shared isn’t kept either',
          },
          correct: false,
          why: {
            es: 'AWS puede guardar contenido sin compartirlo con el creador del modelo. El consultor juntó dos preguntas en una.',
            en: 'AWS can keep content without sharing it with the model’s maker. The consultant turned two questions into one.',
          },
        },
        {
          id: 'ask-the-maker',
          text: {
            es: 'Pedirle a la empresa que creó el modelo que borre las copias que tenga',
            en: 'Ask the company that made the model to delete any copies it has',
          },
          correct: false,
          why: {
            es: 'Esa empresa no tiene copias. Si algo queda guardado, está en AWS.',
            en: 'That company has no copies. If anything is kept, it is in AWS.',
          },
        },
        {
          id: 'trust-encryption',
          text: {
            es: 'Confiar en el cifrado, porque nadie podría leer lo que quede guardado',
            en: 'Rely on encryption, because nobody could read what is kept',
          },
          correct: false,
          why: {
            es: 'El cifrado protege lo que se guarda, pero el laboratorio pidió que no se guarde nada. Eso depende del modelo y de la configuración.',
            en: 'Encryption protects what is kept, but the lab asked for nothing to be kept. That depends on the model and the settings.',
          },
        },
      ],
    },
    {
      id: 'quiz-invented-rule',
      type: 'single',
      objective: 'choose-a-part',
      prompt: {
        es: 'El asistente de una escuela de buceo cita una «norma interna de profundidad» que nadie escribió. La escuela tiene sus normas en un PDF que el modelo nunca recibió. ¿Qué pieza resuelve el problema de raíz?',
        en: 'A diving school’s assistant quotes an “internal depth rule” that nobody wrote. The school has its rules in a PDF that the model was never given. Which part deals with the cause?',
      },
      options: [
        {
          id: 'prompt-store',
          text: {
            es: 'Prompt Management, para guardar la mejor versión del prompt',
            en: 'Prompt Management, to keep the best version of the prompt',
          },
          correct: false,
          why: {
            es: 'Ordena los prompts del equipo. Las normas seguirían en un archivo que el modelo no ha visto.',
            en: 'It keeps the team’s prompts in order. The rules would still be in a file the model hasn’t seen.',
          },
        },
        {
          id: 'score-answers',
          text: {
            es: 'La evaluación de modelos, para contar cuántas veces se equivoca',
            en: 'Model evaluation, to count how often it gets things wrong',
          },
          correct: false,
          why: {
            es: 'Mediría el problema, y conviene hacerlo. Para corregirlo, las normas tienen que llegarle al modelo.',
            en: 'It would measure the problem, which is worth doing. To fix it, the rules have to reach the model.',
          },
        },
        {
          id: 'search-the-rules',
          text: {
            es: 'Knowledge Bases, para buscar en las normas antes de responder',
            en: 'Knowledge Bases, to search the rules before answering',
          },
          correct: true,
          why: {
            es: 'El modelo llenó un hueco con algo que sonaba bien. Con el PDF a la vista puede dar la norma real y citar de dónde salió.[^bedrock-knowledge-bases]',
            en: 'The model filled a gap with something that sounded right. With the PDF in view it can give the real rule and cite where it came from.[^bedrock-knowledge-bases]',
          },
        },
        {
          id: 'train-the-voice',
          text: {
            es: 'La personalización, para que escriba con el estilo de la escuela',
            en: 'Customization, so that it writes in the school’s style',
          },
          correct: false,
          why: {
            es: 'El estilo no era el problema. Una norma inventada, escrita como escribe la escuela, engaña todavía más.',
            en: 'Style wasn’t the problem. A made-up rule written the way the school writes is even more misleading.',
          },
        },
      ],
    },
    {
      id: 'quiz-laundry-wishes',
      type: 'multiple',
      objective: 'choose-a-part',
      prompt: {
        es: 'Una cadena de lavanderías anotó cinco deseos para su asistente. ¿Qué dos se resuelven con Amazon Bedrock Guardrails? Elija dos.',
        en: 'A chain of laundries wrote down five wishes for its assistant. Which two are a job for Amazon Bedrock Guardrails? Choose two.',
      },
      options: [
        {
          id: 'branch-prices',
          text: {
            es: 'Que responda con los precios de cada sucursal',
            en: 'It should answer with the prices at each branch',
          },
          correct: false,
          why: {
            es: 'Esos precios están en documentos de la cadena. Knowledge Bases los busca y se los pasa al modelo.',
            en: 'Those prices are in the chain’s documents. Knowledge Bases finds them and passes them to the model.',
          },
        },
        {
          id: 'lawsuits',
          text: {
            es: 'Que no converse sobre demandas contra la empresa',
            en: 'It should not discuss lawsuits against the company',
          },
          correct: true,
          why: {
            es: 'Es un tema que se puede bloquear, tanto en la pregunta del cliente como en la respuesta.',
            en: 'It is a topic that can be blocked, both in the customer’s question and in the answer.',
          },
        },
        {
          id: 'book-pickup',
          text: {
            es: 'Que anote en la agenda la hora de recogida',
            en: 'It should put the pickup time in the calendar',
          },
          correct: false,
          why: {
            es: 'Escribir en la agenda es actuar en otro sistema. Para eso hace falta una herramienta, y una barrera solo revisa lo que entra y lo que sale.',
            en: 'Writing in the calendar means acting in another system. That takes a tool, and a guardrail only checks what goes in and what comes out.',
          },
        },
        {
          id: 'card-numbers',
          text: {
            es: 'Que oculte los números de tarjeta que alguien escriba',
            en: 'It should mask any card numbers people type in',
          },
          correct: true,
          why: {
            es: 'La barrera reconoce datos personales en lo que entra y en lo que sale, y puede bloquearlos u ocultarlos.[^bedrock-guardrails]',
            en: 'A guardrail recognizes personal data in what goes in and what comes out, and can block it or mask it.[^bedrock-guardrails]',
          },
        },
        {
          id: 'same-prompt',
          text: {
            es: 'Que todas las sucursales usen el mismo prompt',
            en: 'Every branch should use the same prompt',
          },
          correct: false,
          why: {
            es: 'Prompt Management guarda el prompt y sus versiones en un solo lugar, y cada aplicación lo toma de ahí.',
            en: 'Prompt Management keeps the prompt and its versions in one place, and each app takes it from there.',
          },
        },
      ],
    },
    {
      id: 'quiz-first-task',
      type: 'single',
      objective: 'choose-a-part',
      prompt: {
        es: 'Un estudio de arquitectura quiere empezar con Amazon Bedrock sin agregarle ninguna pieza al modelo. ¿Qué tarea le conviene elegir?',
        en: 'An architecture studio wants to start with Amazon Bedrock without adding any parts to the model. Which task should it choose?',
      },
      options: [
        {
          id: 'old-reports',
          text: {
            es: 'Responder dudas con los informes de sus últimos diez años',
            en: 'Answering questions from its reports of the last ten years',
          },
          correct: false,
          why: {
            es: 'El modelo no ha leído esos informes, y son demasiados para un prompt. Esa tarea pide una base de conocimientos.',
            en: 'The model hasn’t read those reports, and there are too many for one prompt. That task calls for a knowledge base.',
          },
        },
        {
          id: 'city-forms',
          text: {
            es: 'Tramitar permisos de obra en el sitio web del municipio',
            en: 'Filing building permit applications on the city’s website',
          },
          correct: false,
          why: {
            es: 'El modelo puede redactar el texto del trámite. Para entrar al sitio y entregarlo, hay que agregarle herramientas.',
            en: 'The model can draft the text of the application. To get into the site and file it, it would need tools added.',
          },
        },
        {
          id: 'long-email',
          text: {
            es: 'Resumir los correos largos que le mandan los clientes',
            en: 'Summarizing the long emails its clients send',
          },
          correct: true,
          why: {
            es: 'Todo cabe en el prompt: el correo y la instrucción. Es una tarea que se repite, y alguien del estudio puede revisar cada resumen.',
            en: 'Everything fits in the prompt: the email and the instruction. The task repeats, and someone at the studio can check each summary.',
          },
        },
        {
          id: 'never-mention',
          text: {
            es: 'Asegurar que ninguna respuesta nombre a otro cliente',
            en: 'Making sure that no answer names another client',
          },
          correct: false,
          why: {
            es: 'Pedirlo en el prompt ayuda, pero el modelo puede fallar. Un límite que se comprueba fuera del modelo es trabajo de Guardrails.',
            en: 'Asking for it in the prompt helps, but the model can slip. A limit that is checked outside the model is a job for Guardrails.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-bedrock',
      front: { es: '¿Qué es Amazon Bedrock?', en: 'What is Amazon Bedrock?' },
      back: {
        es: 'Un servicio de AWS que da acceso a modelos de varias empresas por medio de una API, sin que usted maneje servidores.',
        en: 'An AWS service that gives access to models from several companies through an API, with no servers for you to manage.',
      },
    },
    {
      id: 'card-who-answers',
      front: {
        es: 'Una aplicación usa Bedrock. ¿Quién escribe la respuesta?',
        en: 'An app uses Bedrock. Who writes the answer?',
      },
      back: {
        es: 'El modelo que la aplicación nombra en la solicitud.',
        en: 'The model the app names in the request.',
      },
    },
    {
      id: 'card-swap-model',
      front: {
        es: '¿Qué cambia al pasar de un modelo de texto a otro?',
        en: 'What changes when you move from one text model to another?',
      },
      back: {
        es: 'Sobre todo el nombre del modelo en la solicitud. Después hay que probar otra vez el prompt.',
        en: 'Mostly the model’s name in the request. Then you test the prompt again.',
      },
    },
    {
      id: 'card-serverless',
      front: {
        es: '¿Qué quiere decir «sin servidor»?',
        en: 'What does “serverless” mean?',
      },
      back: {
        es: 'Que AWS se ocupa de los servidores. Existen, pero usted no los elige ni los mantiene.',
        en: 'That AWS looks after the servers. They exist, but you don’t choose or maintain them.',
      },
    },
    {
      id: 'card-your-tasks',
      front: {
        es: 'AWS opera Bedrock. ¿De qué se ocupa usted?',
        en: 'AWS runs Bedrock. What do you look after?',
      },
      back: {
        es: 'Del modelo que elige, el prompt, los datos, los permisos y la revisión de las respuestas.',
        en: 'The choice of model, the prompt, the data, the permissions and checking the answers.',
      },
    },
    {
      id: 'card-provider',
      front: {
        es: '¿Recibe sus prompts la empresa que creó el modelo?',
        en: 'Does the company that made the model receive your prompts?',
      },
      back: {
        es: 'No. AWS sí puede guardarlos un tiempo, según el modelo y la configuración.',
        en: 'No. AWS may keep them for a while, depending on the model and the settings.',
      },
    },
    {
      id: 'card-knowledge-bases',
      front: {
        es: 'El modelo no conoce sus documentos. ¿Qué pieza agrega?',
        en: 'The model doesn’t know your documents. Which part do you add?',
      },
      back: {
        es: 'Amazon Bedrock Knowledge Bases. Busca en ellos antes de responder.',
        en: 'Amazon Bedrock Knowledge Bases. It searches them before answering.',
      },
    },
    {
      id: 'card-guardrails',
      front: {
        es: '¿Qué pieza bloquea temas y oculta datos personales?',
        en: 'Which part blocks topics and masks personal data?',
      },
      back: {
        es: 'Amazon Bedrock Guardrails. Revisa lo que entra al modelo y lo que sale de él.',
        en: 'Amazon Bedrock Guardrails. It checks what goes into the model and what comes out of it.',
      },
    },
  ],
}
