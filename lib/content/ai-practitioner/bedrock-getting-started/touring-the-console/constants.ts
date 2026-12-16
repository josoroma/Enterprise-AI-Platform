import type { Lesson } from '@/lib/content/schema'

export const TOURING_THE_CONSOLE: Lesson = {
  id: 'touring-the-console',
  title: {
    es: 'La consola sigue el orden del trabajo',
    en: 'The console follows the order of the work',
  },
  summary: {
    es: 'El tutorial de Obed nombra un menú que no está en su pantalla. Averigüe con él dónde buscar en la consola de Amazon Bedrock según lo que usted quiere hacer, cómo comparar dos modelos de forma justa y qué hay que activar para poder releer las respuestas.',
    en: 'Obed’s tutorial names a menu that isn’t on his screen. Work out with him where to look in the Amazon Bedrock console for what you want to do, how to compare two models fairly, and what has to be turned on if you want to reread the answers.',
  },
  minutes: 29,
  reviewed: '2026-12-15',
  objectives: [
    {
      id: 'place-task-stage-console',
      text: {
        es: 'Ubicar una tarea en la etapa de la consola que le corresponde.',
        en: 'Place a task in the stage of the console where it belongs.',
      },
      tasks: ['2.3'],
      sections: ['by-purpose', 'adapt-and-protect', 'connect-and-watch'],
    },
    {
      id: 'read-models-card-need',
      text: {
        es: 'Leer en la tarjeta de un modelo lo que hace falta para descartarlo o probarlo.',
        en: 'Read on a model’s card what you need to rule it out or try it.',
      },
      tasks: ['2.3'],
      sections: ['choose-and-try'],
    },
    {
      id: 'tell-fair-comparison-two',
      text: {
        es: 'Distinguir una comparación justa de dos modelos de una que cambia dos cosas a la vez.',
        en: 'Tell a fair comparison of two models from one that changes two things at once.',
      },
      tasks: ['2.3'],
      sections: ['choose-and-try'],
    },
    {
      id: 'separate-usage-from-text',
      text: {
        es: 'Separar lo que se mide siempre de lo que solo se puede releer si alguien activó el registro.',
        en: 'Separate what is always measured from what you can reread only if someone turned the log on.',
      },
      tasks: ['2.3'],
      sections: ['connect-and-watch'],
    },
  ],
  sections: [
    {
      id: 'by-purpose',
      title: {
        es: 'Busque por lo que quiere hacer, aunque el menú cambie',
        en: 'Look for what you want to do, even if the menu changes',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Obed Martínez acaba de entrar al soporte técnico de una cadena de cinco cines en Puebla, México. Hoy abre por primera vez la [[console|consola]] (console) de Amazon Bedrock, con un tutorial al lado. Una consola es la página web desde la que usted maneja un servicio de AWS.[^aws-management-console] El tutorial le pide hacer clic en un menú de la izquierda, y en su pantalla ese menú no está.',
            en: 'Obed Martínez has just joined the technical support team of a chain of five movie theaters in Puebla, Mexico. Today he opens the Amazon Bedrock [[console|console]] (consola) for the first time, with a tutorial beside him. A console is the web page from which you run an AWS service.[^aws-management-console] The tutorial tells him to click a menu on the left, and that menu isn’t on his screen.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La empresa quiere un asistente que responda los reclamos del público, y ya hay ocho colegas con un encargo para Obed. Uno habla del prompt, el texto que recibe el modelo. Otro pregunta por la Región de AWS (AWS Region), una zona del mundo donde AWS tiene centros de datos.',
            en: 'The company wants an assistant to answer customers’ complaints, and eight colleagues already have a task for Obed. One mentions the prompt, the text the model receives. Another asks about the AWS Region (Región de AWS), an area of the world where AWS has data centers.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En el laboratorio, cada encargo es una tarjeta. Elija la etapa del trabajo que le corresponde. Cuando la tarjeta quede en su lugar, verá el nombre del menú. Fíjese si lo necesitaba para acertar.',
            en: 'In the lab, each task is a card. Choose the stage of the work it belongs to. Once the card is in place, you’ll see the name of the menu. Ask yourself whether you needed it to get the card right.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'sorting-tray',
            layout: 'columns',
            task: {
              es: 'Lea lo que pide cada colega y piense en qué etapa del trabajo está. El nombre del menú aparece después.',
              en: 'Read what each colleague asks for and think about which stage of the work it belongs to. The menu name appears afterward.',
            },
            groups: [
              {
                id: 'choose',
                label: {
                  es: 'Elegir un modelo',
                  en: 'Choose a model',
                },
              },
              {
                id: 'try',
                label: {
                  es: 'Probar un prompt',
                  en: 'Try a prompt',
                },
              },
              {
                id: 'shape',
                label: {
                  es: 'Adaptar y proteger',
                  en: 'Adapt and protect',
                },
              },
              {
                id: 'connect',
                label: {
                  es: 'Conectar y vigilar',
                  en: 'Connect and watch',
                },
              },
            ],
            cards: [
              {
                id: 'reads-photos',
                text: {
                  es: '¿Qué modelos leen fotos de boletos y están disponibles en nuestra Región?',
                  en: 'Which models read photos of tickets and are available in our Region?',
                },
                group: 'choose',
                reason: {
                  es: 'La tarjeta de cada modelo dice qué recibe, qué devuelve y en qué Regiones está.',
                  en: 'Each model’s card says what it takes in, what it returns and in which Regions it is available.',
                },
                nearMisses: [
                  {
                    group: 'try',
                    why: {
                      es: 'Podría probarlos uno por uno, pero el catálogo ya lo dice.',
                      en: 'You could try them one by one, but the catalog already says it.',
                    },
                  },
                ],
                back: {
                  es: 'Model catalog',
                  en: 'Model catalog',
                },
              },
              {
                id: 'retires',
                text: {
                  es: '¿Hasta cuándo estará disponible el modelo que usamos?',
                  en: 'How long will the model we use still be available?',
                },
                group: 'choose',
                reason: {
                  es: 'Las fechas de retiro están en la tarjeta del modelo.',
                  en: 'The end-of-life dates are on the model’s card.',
                },
                nearMisses: [
                  {
                    group: 'connect',
                    why: {
                      es: 'El panel muestra el uso, no el futuro del modelo.',
                      en: 'The dashboard shows usage, not the model’s future.',
                    },
                  },
                ],
                back: {
                  es: 'Model catalog (model card)',
                  en: 'Model catalog (model card)',
                },
              },
              {
                id: 'two-answers',
                text: {
                  es: 'Quiero ver cómo responden dos modelos al mismo reclamo.',
                  en: 'I want to see how two models answer the same complaint.',
                },
                group: 'try',
                reason: {
                  es: 'Se compara enviando el mismo prompt a los dos.',
                  en: 'You compare by sending both the same prompt.',
                },
                nearMisses: [
                  {
                    group: 'choose',
                    why: {
                      es: 'El catálogo describe los modelos; no muestra cómo responden a su texto.',
                      en: 'The catalog describes the models; it does not show how they answer your text.',
                    },
                  },
                ],
                back: {
                  es: 'Workbench',
                  en: 'Workbench',
                },
              },
              {
                id: 'one-sentence',
                text: {
                  es: 'Quiero cambiar una frase del prompt y volver a ejecutarlo, sin programar.',
                  en: 'I want to change one sentence of the prompt and run it again, with no code.',
                },
                group: 'try',
                reason: {
                  es: 'Para eso está el espacio de prueba.',
                  en: 'That is what the playground is for.',
                },
                nearMisses: [
                  {
                    group: 'shape',
                    why: {
                      es: 'Todavía está probando textos. Adaptar viene cuando ya sabe qué quiere.',
                      en: 'This colleague is still trying out wording. Adapting comes once you know what you want.',
                    },
                  },
                ],
                back: {
                  es: 'Workbench',
                  en: 'Workbench',
                },
              },
              {
                id: 'exchange-rules',
                text: {
                  es: 'El asistente debe responder con nuestras reglas de cambio de boletos.',
                  en: 'The assistant has to answer from our ticket exchange rules.',
                },
                group: 'shape',
                reason: {
                  es: 'Una base de conocimientos busca en sus documentos antes de responder.',
                  en: 'A knowledge base searches your documents before answering.',
                },
                nearMisses: [
                  {
                    group: 'try',
                    why: {
                      es: 'Pegar las reglas sirve para una prueba; la aplicación necesita algo que busque cada vez.',
                      en: 'Pasting the rules works for a test; the app needs something that searches every time.',
                    },
                  },
                ],
                back: {
                  es: 'Knowledge Bases',
                  en: 'Knowledge Bases',
                },
              },
              {
                id: 'hide-phones',
                text: {
                  es: 'Ninguna respuesta debe mostrar el teléfono de un cliente.',
                  en: 'No answer may show a customer’s phone number.',
                },
                group: 'shape',
                reason: {
                  es: 'Una barrera de protección revisa lo que entra y lo que sale, y puede ocultar datos.',
                  en: 'A guardrail checks what goes in and what comes out, and can mask data.',
                },
                nearMisses: [
                  {
                    group: 'connect',
                    why: {
                      es: 'Un registro muestra qué teléfono salió cuando el cliente ya lo leyó.',
                      en: 'A log shows which phone number got out once the customer has already read it.',
                    },
                  },
                ],
                back: {
                  es: 'Guardrails',
                  en: 'Guardrails',
                },
              },
              {
                id: 'programmer',
                text: {
                  es: 'Itzel va a programar la aplicación y necesita una clave para llamar al modelo.',
                  en: 'Itzel will build the app and needs a key to call the model.',
                },
                group: 'connect',
                reason: {
                  es: 'Las claves de API permiten llamar al modelo desde un programa.',
                  en: 'API keys let a program call the model.',
                },
                nearMisses: [
                  {
                    group: 'shape',
                    why: {
                      es: 'La clave abre la puerta; no cambia cómo responde el asistente.',
                      en: 'A key opens the door; it does not change how the assistant answers.',
                    },
                  },
                ],
                back: {
                  es: 'API keys',
                  en: 'API keys',
                },
              },
              {
                id: 'last-week',
                text: {
                  es: '¿Cuánto se usó el asistente la semana pasada?',
                  en: 'How much was the assistant used last week?',
                },
                group: 'connect',
                reason: {
                  es: 'El panel resume cuánto usa la cuenta Amazon Bedrock.',
                  en: 'The dashboard sums up how much the account uses Amazon Bedrock.',
                },
                nearMisses: [
                  {
                    group: 'choose',
                    why: {
                      es: 'El catálogo muestra precios y características, no su consumo.',
                      en: 'The catalog shows prices and features, not what you used.',
                    },
                  },
                ],
                back: {
                  es: 'Dashboard',
                  en: 'Dashboard',
                },
              },
            ],
            backLabel: {
              es: 'Nombre leído el 15 de diciembre de 2026',
              en: 'Name as read on December 15, 2026',
            },
            finding: {
              es: 'El propósito alcanzó para ubicar los ocho encargos, sin saber cómo se llama cada menú.',
              en: 'The purpose was enough to place all eight tasks, without knowing what each menu is called.',
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Las cuatro etapas de la bandeja van en el orden del trabajo. En diciembre de 2026, AWS anunció una consola nueva, y el anuncio sigue un orden parecido: encontrar un modelo, probarlo, conectar la aplicación y vigilar el uso.[^bedrock-new-console-december] Esta lección agrega una etapa entre la prueba y la conexión, la de adaptar y proteger. Esto se hace en cada una:',
            en: 'The four stages in the tray go in the order of the work. In December 2026, AWS announced a new console, and the announcement follows a similar order: find a model, test it, connect the app and monitor its use.[^bedrock-new-console-december] This lesson adds a stage between testing and connecting, the one for adapting and protecting. This is what you do in each one:',
          },
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              es: '**Elegir un modelo.** El [[model-catalog|catálogo de modelos]] (model catalog) reúne los que ofrece el servicio y describe cada uno.',
              en: '**Choose a model.** The [[model-catalog|model catalog]] (catálogo de modelos) brings together the ones the service offers and describes each of them.',
            },
            {
              es: '**Probar un prompt.** En el [[test-space|espacio de prueba]] (playground), usted escribe un prompt, lo envía y lee la respuesta, sin programar.[^bedrock-key-terms] Cada envío es una solicitud (request).',
              en: '**Try a prompt.** In the [[test-space|playground]] (espacio de prueba), you write a prompt, send it and read the answer, with no code.[^bedrock-key-terms] Each prompt you send is a request (solicitud).',
            },
            {
              es: '**Adaptar y proteger.** El asistente recibe los documentos de la empresa y los límites que no debe pasar.',
              en: '**Adapt and protect.** The assistant gets the company’s documents and the limits it must not cross.',
            },
            {
              es: '**Conectar y vigilar.** Un programa empieza a llamar al modelo, y el [[dashboard|panel]] (dashboard) muestra cuánto se usa.[^bedrock-new-console-december]',
              en: '**Connect and watch.** A program starts calling the model, and the [[dashboard|dashboard]] (panel) shows how much it is used.[^bedrock-new-console-december]',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Por la tarde, Obed busca algo que creó Itzel, la programadora, y no lo encuentra. Los dos usan la misma cuenta de AWS, pero la consola de él está en otra Región. Algunas cosas solo aparecen en la Región donde se crearon,[^aws-console-region] y un modelo puede estar en una Región y faltar en otra.[^bedrock-regional-availability] Si algo no aparece, revise la cuenta y la Región, que está arriba a la derecha de la consola, antes de crearlo otra vez.[^bedrock-console-start]',
            en: 'That afternoon, Obed looks for something that Itzel, the programmer, created, and he can’t find it. They use the same AWS account, but his console is set to another Region. Some things appear only in the Region where they were created,[^aws-console-region] and a model can be in one Region and missing from another.[^bedrock-regional-availability] If something doesn’t appear, check the account and the Region, which is at the top right of the console, before you create it again.[^bedrock-console-start]',
          },
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'Los nombres de los menús cambian',
            en: 'Menu names change',
          },
          body: {
            es: 'AWS anunció una consola nueva el 5 de junio de 2026[^bedrock-new-console-blog] y otra el 7 de diciembre, así que las capturas de un curso anterior pueden mostrar una distinta. De los nombres que vio en las tarjetas, Model catalog, Workbench y Dashboard son del anuncio de diciembre.[^bedrock-new-console-december] Los demás son de la guía de Amazon Bedrock, leída el 15 de diciembre de 2026.[^bedrock-model-lifecycle][^bedrock-knowledge-bases][^bedrock-guardrails][^bedrock-api-keys] El lugar para probar un prompt tiene dos nombres: Workbench en el anuncio de diciembre y playground en la guía.[^bedrock-key-terms]',
            en: 'AWS announced a new console on June 5, 2026[^bedrock-new-console-blog] and another on December 7, so the screenshots in an older course may show a different one. Of the names you saw on the cards, Model catalog, Workbench and Dashboard are from the December announcement.[^bedrock-new-console-december] The others are from the Amazon Bedrock guide, read on December 15, 2026.[^bedrock-model-lifecycle][^bedrock-knowledge-bases][^bedrock-guardrails][^bedrock-api-keys] The place to try a prompt has two names: Workbench in the December announcement and playground in the guide.[^bedrock-key-terms]',
          },
        },
      ],
    },
    {
      id: 'choose-and-try',
      title: {
        es: 'El catálogo descarta modelos y la prueba decide',
        en: 'The catalog rules models out and the test decides',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Obed empieza por el encargo de las fotos: qué modelos leen fotos de boletos y están disponibles en la Región de la empresa. Cada modelo tiene su tarjeta de modelo (model card), una página que dice para qué sirve, qué recibe, qué devuelve y cuáles son sus límites.[^bedrock-model-cards][^model-card-amazon-nova-2-lite] Cuatro datos de esa tarjeta le bastan para descartar muchos:',
            en: 'Obed starts with the task about the photos: which models read photos of tickets and are available in the company’s Region. Each model has a model card (tarjeta de modelo), a page that says what it is for, what it takes in, what it returns and what its limits are.[^bedrock-model-cards][^model-card-amazon-nova-2-lite] Four facts on that card are enough to rule many of them out:',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: '**Qué recibe y qué devuelve.** Un modelo que solo recibe texto no puede leer la foto de un boleto.',
              en: '**What it takes in and what it returns.** A model that takes in only text can’t read a photo of a ticket.',
            },
            {
              es: '**En qué Regiones está.** Si no está disponible en la suya, queda fuera.',
              en: '**Which Regions it is in.** If it isn’t available in yours, it’s out.',
            },
            {
              es: '**Cuánto texto admite.** Se mide en tokens, las piezas de texto que el modelo lee y escribe. La ventana de contexto (context window) dice cuántos caben en total, entre el prompt y la respuesta. Otro límite dice cuántos puede tener la respuesta.',
              en: '**How much text it accepts.** It is measured in tokens, the pieces of text the model reads and writes. The context window (ventana de contexto) says how many fit in the prompt and the answer together. Another limit says how many the answer can have.',
            },
            {
              es: '**Hasta cuándo estará disponible.** AWS anuncia con anticipación la fecha del [[model-end-of-life|fin de la vida útil]] (end of life) del modelo y la agrega a la tarjeta. Después de esa fecha, las solicitudes al modelo fallan, y el cambio a otro no es automático.[^bedrock-model-lifecycle]',
              en: '**How long it will be available.** AWS announces the model’s [[model-end-of-life|end of life]] (fin de la vida útil) in advance and adds the date to the card. After that date, requests to the model fail, and the move to another one isn’t automatic.[^bedrock-model-lifecycle]',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'El tutorial de Obed dice que ahora toca pedir acceso al modelo y esperar. Hoy, en las Regiones comerciales de AWS, muchos modelos se abren desde el catálogo sin ese trámite, si su usuario tiene los permisos necesarios. Algunos todavía piden un paso más, y su empresa puede limitar cuáles se usan (leído el 15 de diciembre de 2026).[^bedrock-model-access]',
            en: 'Obed’s tutorial says the next step is to request access to the model and wait. Today, in AWS’s commercial Regions, many models open straight from the catalog without that step, if you have the right permissions. Some still ask for one more step, and your company can limit which ones are used (read on December 15, 2026).[^bedrock-model-access]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Quedan dos modelos que cumplen: Sierra, que es grande, y Costa, más pequeño y barato. Las tarjetas no dicen cuál contesta mejor los reclamos de los cines, así que Obed les envía a los dos el mismo reclamo y les pide una respuesta corta. Después repite la prueba con una regla de la empresa dentro del prompt. Lea las cuatro respuestas y busque la que suena bien y es falsa.',
            en: 'Two models meet the requirements: Sierra, which is large, and Costa, which is smaller and cheaper. The cards don’t say which one answers the theaters’ complaints better, so Obed sends both of them the same complaint and asks for a short answer. Then he repeats the test with one of the company’s rules inside the prompt. Read the four answers and look for the one that sounds good and is false.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Cuatro respuestas inventadas de dos modelos inventados',
            en: 'Four invented answers from two invented models',
          },
          columns: [
            { es: 'Qué lleva el prompt', en: 'What’s in the prompt' },
            { es: 'Sierra', en: 'Sierra' },
            { es: 'Costa', en: 'Costa' },
          ],
          rows: [
            [
              {
                es: 'El reclamo: «Anoche la película se detuvo 25 minutos. ¿Me devuelven algo?»',
                en: 'The complaint: “Last night the movie stopped for 25 minutes. Do I get anything back?”',
              },
              {
                es: 'Lamento la interrupción. No tengo las reglas de devolución del cine, así que le pido su número de boleto para consultarlo.',
                en: 'I’m sorry about the interruption. I don’t have the theater’s refund rules, so please send me your ticket number and I’ll ask.',
              },
              {
                es: 'Sí, si la película se detiene más de 10 minutos le devolvemos la mitad del precio del boleto.',
                en: 'Yes, if the movie stops for more than 10 minutes, we refund half the price of the ticket.',
              },
            ],
            [
              {
                es: 'El mismo reclamo y la regla: «Interrupciones de 20 minutos o más: un boleto para otra función»',
                en: 'The same complaint and the rule: “Interruptions of 20 minutes or more: one ticket for another showing”',
              },
              {
                es: 'Sí, por una interrupción de 25 minutos le corresponde un boleto para otra función.',
                en: 'Yes, for a 25-minute interruption you get a ticket for another showing.',
              },
              {
                es: 'Sí, le damos un boleto para otra función.',
                en: 'Yes, we’ll give you a ticket for another showing.',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Sin la regla, Costa prometió devolver la mitad del precio del boleto. Los cines no hacen esa devolución: el modelo la inventó. Con la regla en el prompt, los dos acertaron, así que el pequeño puede bastar. Un solo reclamo prueba poco, y por eso Obed repetirá la prueba con otros diez antes de decidir.',
            en: 'Without the rule, Costa promised to refund half the price of the ticket. The theaters give no such refund: the model made it up. With the rule in the prompt, both got it right, so the small one may be enough. One complaint proves little, so Obed will repeat the test with ten more before he decides.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Cada fila de la tabla compara los dos modelos con el mismo prompt. Cada columna compara los dos prompts con el mismo modelo. Una comparación justa cambia una sola cosa, el modelo o el prompt, y por eso Obed sabe de dónde viene la diferencia.',
            en: 'Each row of the table compares the two models on the same prompt. Each column compares the two prompts on the same model. A fair comparison changes only one thing, the model or the prompt, and that is how Obed knows where the difference comes from.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-fair-comparison',
            type: 'single',
            objective: 'tell-fair-comparison-two',
            prompt: {
              es: 'Una pizzería quiere saber cuál de dos modelos explica mejor sus promociones. ¿Qué prueba le sirve?',
              en: 'A pizzeria wants to know which of two models explains its special offers better. Which test answers that?',
            },
            options: [
              {
                id: 'same-prompt',
                text: {
                  es: 'Enviar a los dos el mismo prompt, con las promociones de la semana',
                  en: 'Sending both the same prompt, with this week’s offers in it',
                },
                correct: true,
                why: {
                  es: 'Solo cambia el modelo. Si una explicación sale mejor, la diferencia no viene de lo que recibió cada uno.',
                  en: 'Only the model changes. If one explanation is better, the difference doesn’t come from what each one was given.',
                },
              },
              {
                id: 'offers-to-one',
                text: {
                  es: 'Enviar las promociones a uno y pedirle al otro que responda sin ellas',
                  en: 'Sending the offers to one and asking the other to answer without them',
                },
                correct: false,
                why: {
                  es: 'Cambian el modelo y el prompt a la vez. Ganaría el que tenía las promociones, aunque fuera el peor de los dos.',
                  en: 'The model and the prompt change together. The one that had the offers would win, even if it were the worse of the two.',
                },
              },
              {
                id: 'two-prompts-one-model',
                text: {
                  es: 'Enviar dos prompts al mismo modelo y guardar la mejor respuesta',
                  en: 'Sending two prompts to the same model and keeping the best answer',
                },
                correct: false,
                why: {
                  es: 'Esa prueba es justa, pero compara dos prompts. Del otro modelo no dice nada.',
                  en: 'That test is fair, but it compares two prompts. It says nothing about the other model.',
                },
              },
              {
                id: 'bigger-window',
                text: {
                  es: 'Leer las dos tarjetas y quedarse con el que admite más tokens',
                  en: 'Reading both cards and keeping the one that accepts more tokens',
                },
                correct: false,
                why: {
                  es: 'Las promociones de una semana caben en cualquiera de los dos. Tener espacio para más texto no mejora la explicación.',
                  en: 'One week of offers fits in either of them. Room for more text doesn’t make the explanation better.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'adapt-and-protect',
      title: {
        es: 'Adaptar y proteger viene después de probar',
        en: 'Adapt and protect after you have tested a prompt',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Costa contestó bien porque Obed pegó una regla en el prompt. Los cines tienen doce páginas de reglas, que cambian cada temporada. Además, una colega pidió que ninguna respuesta muestre el teléfono de un cliente. Las piezas que vio en la lección anterior cubren esas necesidades y otras que suelen venir más tarde:',
            en: 'Costa answered well because Obed pasted one rule into the prompt. The theaters have twelve pages of rules, and they change every season. A colleague has also asked that no answer show a customer’s phone number. The parts you saw in the previous lesson cover those needs and others that often come up later:',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Piezas que se usan después de la primera prueba',
            en: 'Parts you use after the first test',
          },
          columns: [
            { es: 'Lo que hace falta', en: 'What is needed' },
            { es: 'La pieza', en: 'The part' },
            { es: 'Qué agrega', en: 'What it adds' },
          ],
          rows: [
            [
              {
                es: 'Responder con las reglas de los cines',
                en: 'Answering from the theaters’ rules',
              },
              {
                es: 'Amazon Bedrock Knowledge Bases',
                en: 'Amazon Bedrock Knowledge Bases',
              },
              {
                es: 'Busca en sus documentos antes de responder.[^bedrock-knowledge-bases]',
                en: 'Searches your documents before answering.[^bedrock-knowledge-bases]',
              },
            ],
            [
              {
                es: 'Que ninguna respuesta muestre el teléfono de un cliente',
                en: 'Keeping customers’ phone numbers out of the answers',
              },
              {
                es: 'Amazon Bedrock Guardrails',
                en: 'Amazon Bedrock Guardrails',
              },
              {
                es: 'Revisa lo que entra al modelo y lo que sale, y puede ocultar datos personales.[^bedrock-guardrails]',
                en: 'Checks what goes into the model and what comes out, and can mask personal data.[^bedrock-guardrails]',
              },
            ],
            [
              {
                es: 'Hacer mejor una tarea cuando el prompt ya no alcanza',
                en: 'Doing a task better when the prompt is no longer enough',
              },
              {
                es: 'Personalización del modelo (model customization)',
                en: 'Model customization (personalización del modelo)',
              },
              {
                es: 'Entrena un poco más el modelo con datos de esa tarea.[^bedrock-custom-models]',
                en: 'Trains the model a little more on data from that task.[^bedrock-custom-models]',
              },
            ],
            [
              {
                es: 'Saber cuál de dos modelos acierta más en cien reclamos',
                en: 'Finding out which of two models gets more of a hundred complaints right',
              },
              {
                es: 'Evaluación (evaluation)',
                en: 'Evaluation (evaluación)',
              },
              {
                es: 'Califica las respuestas con métricas, con otro modelo o con personas.[^bedrock-evaluation]',
                en: 'Scores the answers with metrics, with another model or with people.[^bedrock-evaluation]',
              },
            ],
            [
              {
                es: 'No perder un prompt que funcionó',
                en: 'Not losing a prompt that worked',
              },
              {
                es: 'Amazon Bedrock Prompt Management',
                en: 'Amazon Bedrock Prompt Management',
              },
              {
                es: 'Guarda los prompts para volver a usarlos.[^bedrock-prompt-management]',
                en: 'Stores prompts so you can use them again.[^bedrock-prompt-management]',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Las dos últimas filas ayudan a probar y no cambian al asistente. La evaluación repite la prueba con muchos casos, y Prompt Management guarda el prompt que salió bien.',
            en: 'The last two rows help you test and don’t change the assistant. Evaluation repeats the test on many cases, and Prompt Management keeps the prompt that worked.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Obed necesita las dos primeras: una base de conocimientos (knowledge base) con las doce páginas y una barrera de protección (guardrail) que oculte los teléfonos. Las demás pueden esperar. Si hubiera empezado por esta etapa, tal vez habría pagado por entrenar un modelo, cuando lo que faltaba era un documento.',
            en: 'Obed needs the first two: a knowledge base (base de conocimientos) with the twelve pages, and a guardrail (barrera de protección) that masks the phone numbers. The others can wait. If he had started at this stage, he might have paid to train a model when what was missing was a document.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Mientras tanto, Itzel copió el prompt de Obed en un programa de prueba. Obed cambia una frase en el espacio de prueba y la respuesta mejora, pero el programa sigue contestando como antes. El programa envía su propia solicitud, con el modelo y el prompt que escribió Itzel.[^bedrock-converse] La frase nueva llegará a los clientes cuando alguien la ponga en el programa, como muestra la última lección de este módulo.',
            en: 'Meanwhile, Itzel has copied Obed’s prompt into a test program. Obed changes a sentence in the playground and the answer improves, but the program keeps answering as before. The program sends its own request, with the model and the prompt that Itzel wrote into it.[^bedrock-converse] The new sentence will reach customers when someone puts it in the program, as the last lesson of this module shows.',
          },
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'Un tutorial viejo puede llevarlo a una parte cerrada',
            en: 'An old tutorial may send you to a part that is closed',
          },
          body: {
            es: 'Un agente de IA (AI agent) es un sistema que usa un modelo para elegir el siguiente paso, usa herramientas y lee el resultado hasta cumplir una meta. Amazon Bedrock Agents ahora se llama Agents Classic y no admite clientes nuevos desde el 30 de julio de 2026. Para empezar hoy, AWS recomienda Amazon Bedrock AgentCore,[^bedrock-agents-classic] un servicio para poner agentes en marcha, con identidad, memoria, herramientas y supervisión.[^agentcore-overview]',
            en: 'An AI agent (agente de IA) is a system that uses a model to choose the next step, uses tools and reads the result until it reaches a goal. Amazon Bedrock Agents is now called Agents Classic and has taken no new customers since July 30, 2026. To start today, AWS recommends Amazon Bedrock AgentCore,[^bedrock-agents-classic] a service for running agents, with identity, memory, tools and monitoring.[^agentcore-overview]',
          },
        },
      ],
    },
    {
      id: 'connect-and-watch',
      title: {
        es: 'El panel mide el uso y no muestra las respuestas',
        en: 'The dashboard measures usage and doesn’t show the answers',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Itzel empieza a escribir la aplicación. Su programa hablará con Amazon Bedrock por medio de una API y tiene que demostrar quién es. Para las primeras pruebas, Itzel usa una clave de API (API key).[^bedrock-api-keys] Cuando la aplicación atienda al público usará un rol (role), que le presta permisos por un tiempo.[^bedrock-quickstart]',
            en: 'Itzel starts writing the app. Her program will talk to Amazon Bedrock through an API, and it has to prove who it is. For the first tests, Itzel uses an API key (clave de API).[^bedrock-api-keys] Once the app serves the public it will use a role (rol), which lends it permissions for a limited time.[^bedrock-quickstart]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Un mes después, el asistente atiende en la página de los cines y la gerente pregunta cuánto se usa. Obed abre el panel, que resume el uso de Amazon Bedrock en la empresa.[^bedrock-new-console-december] Amazon CloudWatch, el servicio de AWS que reúne mediciones, le da el detalle: cuántas solicitudes y tokens hubo, cuánto tardaron las respuestas y cuántas solicitudes terminaron en error.[^bedrock-runtime-metrics]',
            en: 'A month later, the assistant is working on the theaters’ website and the manager asks how much it is used. Obed opens the dashboard, which sums up the company’s use of Amazon Bedrock.[^bedrock-new-console-december] Amazon CloudWatch, the AWS service that collects measurements, gives him the details: how many requests and tokens there were, how long the answers took and how many requests ended in an error.[^bedrock-runtime-metrics]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El lunes llama una clienta y dice que el viernes el asistente le prometió palomitas gratis. Obed quiere leer esa respuesta, pero las mediciones solo le dicen cuántas solicitudes hubo, y la aplicación de Itzel no guarda las conversaciones. Para releerla necesitaba el registro de invocaciones (model invocation logging), que guarda lo que se le pidió al modelo y lo que respondió. Está apagado hasta que alguien lo activa,[^bedrock-invocation-logging] y nadie lo había hecho.',
            en: 'On Monday a customer calls to say that on Friday the assistant promised her free popcorn. Obed wants to read that answer, but the measurements only tell him how many requests there were, and Itzel’s app doesn’t keep the conversations. To reread it, he needed model invocation logging (registro de invocaciones), which keeps what was asked of the model and what it answered. It is off until someone turns it on,[^bedrock-invocation-logging] and nobody had.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Dónde encontrar cada dato',
            en: 'Where to find each fact',
          },
          columns: [
            { es: 'Lo que quiere saber', en: 'What you want to know' },
            { es: 'Dónde está', en: 'Where it is' },
            { es: '¿Hay que activarlo?', en: 'Do you have to turn it on?' },
          ],
          rows: [
            [
              {
                es: 'Cuánto se usó Amazon Bedrock en general',
                en: 'How much Amazon Bedrock was used overall',
              },
              {
                es: 'Panel',
                en: 'Dashboard',
              },
              { es: 'No', en: 'No' },
            ],
            [
              {
                es: 'Cuántas solicitudes y tokens hubo, cuántas solicitudes fallaron y cuánto tardaron las respuestas',
                en: 'How many requests and tokens there were, how many requests failed and how long the answers took',
              },
              { es: 'Amazon CloudWatch', en: 'Amazon CloudWatch' },
              { es: 'No', en: 'No' },
            ],
            [
              {
                es: 'Qué se le preguntó al modelo y qué respondió',
                en: 'What the model was asked and what it answered',
              },
              {
                es: 'Registro de invocaciones',
                en: 'Model invocation logging',
              },
              { es: 'Sí', en: 'Yes' },
            ],
          ],
        },
        {
          kind: 'check',
          question: {
            id: 'check-free-wash',
            type: 'single',
            objective: 'separate-usage-from-text',
            prompt: {
              es: 'Una lavandería se entera el lunes de que su asistente ofreció lavados gratis el sábado. Nadie activó el registro de invocaciones y la aplicación no guarda las conversaciones. ¿Qué puede averiguar todavía?',
              en: 'On Monday a laundry finds out that its assistant offered free washes on Saturday. Nobody turned on model invocation logging, and the app doesn’t keep the conversations. What can it still find out?',
            },
            options: [
              {
                id: 'how-many',
                text: {
                  es: 'Cuántas solicitudes recibió el asistente el sábado',
                  en: 'How many requests the assistant got on Saturday',
                },
                correct: true,
                why: {
                  es: 'CloudWatch recibe esa medición con cada solicitud. Si el sábado hubo pocas, la lavandería sabe que la oferta no pudo llegar a mucha gente.',
                  en: 'CloudWatch receives that measurement with each request. If there were few on Saturday, the laundry knows the offer can’t have reached many people.',
                },
              },
              {
                id: 'exact-words',
                text: {
                  es: 'Con qué palabras ofreció los lavados el asistente',
                  en: 'What words the assistant used to offer the washes',
                },
                correct: false,
                why: {
                  es: 'Las mediciones dicen cuántos tokens tuvo una respuesta. Para releer las palabras, la lavandería necesitaba el registro activado desde antes.',
                  en: 'The measurements say how many tokens an answer had. To reread the words, the laundry needed the log to be on beforehand.',
                },
              },
              {
                id: 'what-customers-asked',
                text: {
                  es: 'Qué habían preguntado los clientes antes de la oferta',
                  en: 'What the customers had asked before they got the offer',
                },
                correct: false,
                why: {
                  es: 'La pregunta viaja dentro del prompt. Las mediciones cuentan sus tokens y no guardan el texto.',
                  en: 'The question travels inside the prompt. The measurements count its tokens and don’t keep the text.',
                },
              },
              {
                id: 'search-for-free',
                text: {
                  es: 'En qué respuestas del sábado aparece la palabra «gratis», si activa hoy el registro',
                  en: 'Which of Saturday’s answers have the word “free” in them, if it turns the log on today',
                },
                correct: false,
                why: {
                  es: 'El registro guarda las solicitudes que llegan después de activarlo, y las del sábado llegaron antes.',
                  en: 'The log keeps the requests that arrive after it is turned on, and Saturday’s came before.',
                },
              },
            ],
          },
        },
        {
          kind: 'callout',
          tone: 'idea',
          title: {
            es: 'Decida sobre el registro antes de necesitarlo',
            en: 'Decide about the log before you need it',
          },
          body: {
            es: 'El registro no recupera lo que pasó antes de activarlo. Además guarda los mensajes completos,[^bedrock-invocation-logging] con los nombres y teléfonos que escriban los clientes. Al activarlo, elija quién puede leerlo. Aunque el registro esté apagado, AWS puede conservar los mensajes por un tiempo, según el modelo y la configuración.[^bedrock-data-retention]',
            en: 'The log doesn’t bring back what happened before it was turned on. It also keeps whole messages,[^bedrock-invocation-logging] with any names and phone numbers that customers type. When you turn it on, choose who can read it. Even with the log off, AWS may keep the messages for a time, depending on the model and the settings.[^bedrock-data-retention]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Obed no pudo leer la respuesta del viernes, y la gerente le regaló las palomitas a la clienta. Esa tarde activaron el registro, y solo Itzel y él pueden abrirlo. En su hoja de apuntes, Obed tachó los menús que había copiado del tutorial. Ahora tiene cuatro columnas, una por etapa, con los encargos de sus colegas debajo.',
            en: 'Obed couldn’t read Friday’s answer, and the manager gave the customer her popcorn. That afternoon they turned the log on, and only he and Itzel can open it. On his page of notes, Obed crossed out the menus he had copied from the tutorial. Now it has four columns, one for each stage, with his colleagues’ tasks underneath.',
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'Busque por lo que quiere hacer: elegir un modelo, probar un prompt, adaptar y proteger, o conectar y vigilar. Los nombres de los menús cambian.',
      en: 'Look for what you want to do: choose a model, try a prompt, adapt and protect, or connect and watch. Menu names change.',
    },
    {
      es: 'Si algo no aparece en la consola, revise la cuenta y la Región antes de crearlo otra vez.',
      en: 'If something doesn’t appear in the console, check the account and the Region before you create it again.',
    },
    {
      es: 'La tarjeta de un modelo sirve para descartarlo: qué recibe y devuelve, cuánto texto admite, y dónde y hasta cuándo estará disponible. Qué tan bien responde a sus casos se sabe al probarlo.',
      en: 'A model’s card helps you rule it out: what it takes in and returns, how much text it accepts, where it is available and for how long. How well it handles your cases is something you learn by trying it.',
    },
    {
      es: 'Una comparación justa cambia una sola cosa: el modelo o el prompt.',
      en: 'A fair comparison changes only one thing: the model or the prompt.',
    },
    {
      es: 'La aplicación usa el modelo y el prompt de su propia solicitud. Un cambio en el espacio de prueba no le llega solo.',
      en: 'The app uses the model and the prompt in its own request. A change in the playground doesn’t reach it by itself.',
    },
    {
      es: 'El panel y CloudWatch miden el uso. Para releer después las preguntas y las respuestas, el registro de invocaciones tiene que estar activado desde antes, si la aplicación no las guarda.',
      en: 'The dashboard and CloudWatch measure usage. To reread the questions and answers later, model invocation logging has to be on beforehand, unless the app keeps them.',
    },
  ],
  terms: [
    {
      id: 'console',
      term: { es: 'consola', en: 'console' },
      definition: {
        es: 'Página web desde la que usted maneja un servicio de AWS con menús y botones, sin programar.',
        en: 'The web page from which you run an AWS service with menus and buttons, with no code.',
      },
    },
    {
      id: 'model-catalog',
      term: { es: 'catálogo de modelos', en: 'model catalog' },
      definition: {
        es: 'Lista de los modelos que ofrece Amazon Bedrock. Desde ella puede abrir la tarjeta de cada uno.',
        en: 'The list of models that Amazon Bedrock offers. You can open each model’s card from it.',
      },
    },
    {
      id: 'test-space',
      term: { es: 'espacio de prueba (playground)', en: 'playground' },
      definition: {
        es: 'Parte de la consola donde usted escribe un prompt, lo envía a un modelo y lee la respuesta, sin programar.',
        en: 'The part of the console where you write a prompt, send it to a model and read the answer, with no code.',
      },
    },
    {
      id: 'model-end-of-life',
      term: {
        es: 'fin de la vida útil de un modelo',
        en: 'model end of life',
      },
      definition: {
        es: 'Fecha en que Amazon Bedrock retira un modelo. Después de ella, las solicitudes a ese modelo fallan.',
        en: 'The date on which Amazon Bedrock retires a model. After it, requests to that model fail.',
      },
    },
    {
      id: 'dashboard',
      term: { es: 'panel', en: 'dashboard' },
      definition: {
        es: 'Pantalla que resume el uso de Amazon Bedrock en su cuenta. No muestra las preguntas ni las respuestas.',
        en: 'A screen that sums up your account’s use of Amazon Bedrock. It doesn’t show the questions or the answers.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-medical-advice',
      type: 'single',
      objective: 'place-task-stage-console',
      prompt: {
        es: 'Ramiro ya eligió un modelo para el asistente de su gimnasio, y el prompt funciona. Ahora quiere que nunca dé consejos médicos, aunque un socio insista. ¿En qué etapa está este encargo?',
        en: 'Ramiro has already chosen a model for his gym’s assistant, and the prompt works. Now he wants it never to give medical advice, even if a member insists. Which stage is this task in?',
      },
      hint: {
        es: 'Pregúntese qué le falta: un modelo, un texto mejor, un límite o una medición.',
        en: 'Ask yourself what he is missing: a model, better wording, a limit or a measurement.',
      },
      options: [
        {
          id: 'shape',
          text: {
            es: 'Adaptar y proteger, porque hace falta un límite',
            en: 'Adapt and protect, because a limit is needed',
          },
          correct: true,
          why: {
            es: 'Una barrera de protección revisa la pregunta y la respuesta fuera del modelo. No depende de que el modelo decida obedecer.',
            en: 'A guardrail checks the question and the answer outside the model. It doesn’t depend on the model deciding to obey.',
          },
        },
        {
          id: 'choose',
          text: {
            es: 'Elegir un modelo, porque su tarjeta dice qué temas rechaza',
            en: 'Choose a model, because its card says which topics it refuses',
          },
          correct: false,
          why: {
            es: 'La tarjeta describe el modelo para cualquier empresa. Qué temas trata un gimnasio lo decide el gimnasio.',
            en: 'The card describes the model for any company. Which topics a gym deals with is up to the gym.',
          },
        },
        {
          id: 'try',
          text: {
            es: 'Probar un prompt, con una frase más firme',
            en: 'Try a prompt, with a firmer sentence',
          },
          correct: false,
          why: {
            es: 'Una instrucción en el prompt es algo que usted le pide al modelo. Un socio que insiste puede lograr que no la siga.',
            en: 'An instruction in the prompt is something you ask of the model. A member who insists may get the model to ignore it.',
          },
        },
        {
          id: 'watch',
          text: {
            es: 'Conectar y vigilar, porque el panel avisará de cada consejo',
            en: 'Connect and watch, because the dashboard will flag each piece of advice',
          },
          correct: false,
          why: {
            es: 'El panel resume el uso cuando las respuestas ya salieron. No sabe si una de ellas traía un consejo médico.',
            en: 'The dashboard sums up usage once the answers are out. It doesn’t know whether one of them had medical advice in it.',
          },
        },
      ],
    },
    {
      id: 'practice-meeting-audio',
      type: 'multiple',
      objective: 'read-models-card-need',
      prompt: {
        es: 'Perla busca un modelo que escriba resúmenes a partir de la grabación de audio de una reunión. ¿Qué dos datos de la tarjeta pueden descartar un modelo antes de probarlo? Elija dos.',
        en: 'Perla is looking for a model that writes summaries from the audio recording of a meeting. Which two facts on the card can rule a model out before she tries it? Choose two.',
      },
      hint: {
        es: 'Busque lo que sería igual para cualquier empresa que lea esa tarjeta.',
        en: 'Look for what would be the same for any company reading that card.',
      },
      options: [
        {
          id: 'takes-audio',
          text: {
            es: 'Si recibe audio o solo texto',
            en: 'Whether it takes in audio or only text',
          },
          correct: true,
          why: {
            es: 'Un modelo que solo recibe texto no puede oír la grabación. Perla tendría que pasarla antes a texto con otro servicio.',
            en: 'A model that takes in only text can’t hear the recording. Perla would first have to turn it into text with another service.',
          },
        },
        {
          id: 'regions',
          text: {
            es: 'En qué Regiones está disponible',
            en: 'Which Regions it is available in',
          },
          correct: true,
          why: {
            es: 'Si el modelo no se ofrece en la Región de su empresa, da igual qué tan bien resuma.',
            en: 'If the model isn’t offered in her company’s Region, how well it summarizes makes no difference.',
          },
        },
        {
          id: 'captures-decisions',
          text: {
            es: 'Si el resumen recoge los acuerdos',
            en: 'Whether the summary captures the decisions',
          },
          correct: false,
          why: {
            es: 'Eso se sabe al leer el resumen de una reunión real. La tarjeta no conoce las reuniones de Perla.',
            en: 'She finds that out by reading the summary of a real meeting. The card knows nothing about Perla’s meetings.',
          },
        },
        {
          id: 'team-tokens',
          text: {
            es: 'Cuántos tokens gastó su equipo en mayo',
            en: 'How many tokens her team used in May',
          },
          correct: false,
          why: {
            es: 'Ese dato es de su cuenta y lo mide CloudWatch. La tarjeta es la misma para todos los clientes.',
            en: 'That fact belongs to her account, and CloudWatch measures it. The card is the same for every customer.',
          },
        },
        {
          id: 'best-wording',
          text: {
            es: 'Qué redacción del prompt le conviene',
            en: 'Which wording of the prompt suits her',
          },
          correct: false,
          why: {
            es: 'Lo averigua en el espacio de prueba, con el mismo modelo y dos redacciones distintas.',
            en: 'She finds that out in the playground, with the same model and two different wordings.',
          },
        },
      ],
    },
    {
      id: 'practice-retired-model',
      type: 'single',
      objective: 'read-models-card-need',
      prompt: {
        es: 'La aplicación de una inmobiliaria usa siempre el mismo modelo. En la tarjeta acaba de aparecer la fecha del fin de su vida útil. ¿Qué conviene hacer?',
        en: 'A real estate agency’s app always uses the same model. An end-of-life date has just appeared on the model’s card. What should the agency do?',
      },
      hint: {
        es: 'Piense en qué recibirá la aplicación al día siguiente de esa fecha.',
        en: 'Think about what the app will get back the day after that date.',
      },
      options: [
        {
          id: 'test-another',
          text: {
            es: 'Elegir otro modelo y probar con él el prompt antes de esa fecha',
            en: 'Choose another model and test the prompt on it before that date',
          },
          correct: true,
          why: {
            es: 'Después de esa fecha las solicitudes fallan. Hay que probar el prompt otra vez porque dos modelos pueden responder distinto al mismo texto.',
            en: 'After that date the requests fail. The prompt needs a new test because two models may answer the same text differently.',
          },
        },
        {
          id: 'wait-for-aws',
          text: {
            es: 'Esperar, porque AWS pasará la aplicación a un modelo más nuevo ese día',
            en: 'Wait, because AWS will move the app to a newer model on that day',
          },
          correct: false,
          why: {
            es: 'El cambio no es automático.[^bedrock-model-lifecycle] La aplicación seguirá pidiendo el modelo retirado hasta que alguien ponga otro en la solicitud.',
            en: 'The move isn’t automatic.[^bedrock-model-lifecycle] The app will keep asking for the retired model until someone puts another one in the request.',
          },
        },
        {
          id: 'only-new-customers',
          text: {
            es: 'Esperar, porque la fecha solo vale para quienes empiezan a usarlo ahora',
            en: 'Wait, because the date applies only to those who start using it now',
          },
          correct: false,
          why: {
            es: 'La fecha vale también para quienes ya usan el modelo. Los clientes nuevos dejan de poder empezar con él incluso antes.[^bedrock-model-lifecycle]',
            en: 'The date applies to existing customers too. New customers are shut out of that model even earlier.[^bedrock-model-lifecycle]',
          },
        },
        {
          id: 'save-prompt',
          text: {
            es: 'Guardar el prompt en la consola para que siga funcionando después',
            en: 'Save the prompt in the console so that it keeps working afterward',
          },
          correct: false,
          why: {
            es: 'Así conserva el texto del prompt. Quien lo responde es el modelo, y ese ya no estará.',
            en: 'That keeps the text of the prompt. The model is what answers it, and the model will be gone.',
          },
        },
      ],
    },
    {
      id: 'practice-two-changes',
      type: 'single',
      objective: 'tell-fair-comparison-two',
      prompt: {
        es: 'Timoteo prueba un modelo con un prompt corto. Después prueba otro modelo con ese mismo prompt y dos ejemplos agregados. La segunda respuesta es mejor. ¿Qué puede concluir?',
        en: 'Timoteo tries a model with a short prompt. Then he tries another model with that prompt plus two examples. The second answer is better. What can he conclude?',
      },
      hint: {
        es: 'Cuente cuántas cosas cambiaron entre una prueba y la otra.',
        en: 'Count how many things changed between one test and the other.',
      },
      options: [
        {
          id: 'cannot-tell',
          text: {
            es: 'Que la segunda combinación salió mejor, sin saber por qué',
            en: 'That the second combination did better, without knowing why',
          },
          correct: true,
          why: {
            es: 'Cambiaron el modelo y el prompt. Para separar las causas, le falta probar el primer modelo con los dos ejemplos.',
            en: 'The model and the prompt both changed. To separate the causes, he still has to try the first model with the two examples.',
          },
        },
        {
          id: 'second-model-better',
          text: {
            es: 'Que el segundo modelo hace mejor la tarea que el primero',
            en: 'That the second model does the task better than the first',
          },
          correct: false,
          why: {
            es: 'Quizá el primero responda igual de bien con los ejemplos. Nadie lo ha probado así.',
            en: 'Maybe the first one answers just as well with the examples. Nobody has tried it that way.',
          },
        },
        {
          id: 'examples-help-both',
          text: {
            es: 'Que los dos ejemplos mejoran las respuestas de ambos modelos',
            en: 'That the two examples improve the answers of both models',
          },
          correct: false,
          why: {
            es: 'Los ejemplos solo llegaron al segundo modelo, y Timoteo tampoco sabe cómo respondía sin ellos.',
            en: 'The examples reached only the second model, and Timoteo doesn’t know how it answered without them either.',
          },
        },
        {
          id: 'discard-first',
          text: {
            es: 'Que el primer modelo queda descartado para esta tarea',
            en: 'That the first model is ruled out for this task',
          },
          correct: false,
          why: {
            es: 'Respondió peor con menos información. Para descartarlo tendría que fallar con el mismo prompt que el otro.',
            en: 'It answered worse with less information. To rule it out, it would have to fail on the same prompt as the other one.',
          },
        },
      ],
    },
    {
      id: 'practice-slow-afternoons',
      type: 'single',
      objective: 'separate-usage-from-text',
      prompt: {
        es: 'En una agencia de viajes creen que su asistente tarda más por las tardes. Nunca activaron el registro de invocaciones. ¿Pueden comprobarlo?',
        en: 'A travel agency thinks its assistant is slower in the afternoons. It never turned on model invocation logging. Can it check?',
      },
      hint: {
        es: 'Piense si hace falta leer una respuesta para saber cuánto tardó.',
        en: 'Think about whether you need to read an answer to know how long it took.',
      },
      options: [
        {
          id: 'with-cloudwatch',
          text: {
            es: 'Sí, con los tiempos de respuesta que reúne CloudWatch',
            en: 'Yes, with the response times that CloudWatch collects',
          },
          correct: true,
          why: {
            es: 'El tiempo es una medición y no depende del registro. La agencia puede comparar mañanas y tardes sin leer un solo mensaje.',
            en: 'Time is a measurement and doesn’t depend on the log. The agency can compare mornings and afternoons without reading a single message.',
          },
        },
        {
          id: 'nothing-kept',
          text: {
            es: 'No, porque sin el registro no queda ningún dato de las solicitudes',
            en: 'No, because without the log nothing about the requests is kept',
          },
          correct: false,
          why: {
            es: 'Sin el registro faltan los textos. El número de solicitudes, los tokens, los tiempos y los errores sí quedan.',
            en: 'Without the log, you don’t have the messages. The number of requests, the tokens, the times and the errors are still there.',
          },
        },
        {
          id: 'read-in-dashboard',
          text: {
            es: 'Sí, con la hora de cada mensaje que muestra el panel',
            en: 'Yes, with the time on each message the dashboard shows',
          },
          correct: false,
          why: {
            es: 'El panel resume el uso y no muestra mensajes. Para leerlos, la agencia tendría que haber activado el registro.',
            en: 'The dashboard sums up usage and shows no messages. To read them, the agency would have needed the log on.',
          },
        },
        {
          id: 'on-the-card',
          text: {
            es: 'Sí, con la descripción del modelo que trae su tarjeta',
            en: 'Yes, with the description of the model on its card',
          },
          correct: false,
          why: {
            es: 'La tarjeta es igual por la mañana y por la tarde. Lo que tarda con los mensajes de la agencia solo se sabe al medirlo.',
            en: 'The card is the same in the morning and the afternoon. How long it takes on the agency’s messages is known only by measuring it.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-back-cover',
      type: 'single',
      objective: 'place-task-stage-console',
      prompt: {
        es: 'Una editorial encontró tres modelos que leen texto, están en su Región y admiten una novela entera. Quiere saber cuál escribe la mejor contraportada. ¿Qué sigue?',
        en: 'A publisher found three models that read text, are in its Region and accept a whole novel. It wants to know which one writes the best back cover. What comes next?',
      },
      options: [
        {
          id: 'same-prompt',
          text: {
            es: 'Enviar el mismo prompt a los tres y comparar lo que escriben',
            en: 'Sending the same prompt to all three and comparing what they write',
          },
          correct: true,
          why: {
            es: 'El catálogo ya hizo su parte, que era descartar. Ahora hay que leer tres contraportadas de la misma novela.',
            en: 'The catalog has done its part, which was to rule models out. Now somebody has to read three back covers for the same novel.',
          },
        },
        {
          id: 'largest-window',
          text: {
            es: 'Volver al catálogo y elegir el que tenga la ventana de contexto más grande',
            en: 'Going back to the catalog and choosing the one with the biggest context window',
          },
          correct: false,
          why: {
            es: 'La novela ya cabe en los tres. Una ventana más grande no dice nada de cómo escriben.',
            en: 'The novel already fits in all three. A bigger window says nothing about how they write.',
          },
        },
        {
          id: 'train-all',
          text: {
            es: 'Entrenar a los tres con contraportadas anteriores y quedarse con el mejor',
            en: 'Training all three on earlier back covers and keeping the best one',
          },
          correct: false,
          why: {
            es: 'Quizá alguno ya lo hace bien. Adaptar un modelo viene después, cuando la prueba muestra que hace falta.',
            en: 'One of them may already do it well. Adapting a model comes later, when the test shows it is needed.',
          },
        },
        {
          id: 'connect-all',
          text: {
            es: 'Conectar los tres a su página web y mirar el panel durante una semana',
            en: 'Connecting all three to its website and watching the dashboard for a week',
          },
          correct: false,
          why: {
            es: 'El panel mide el uso. La editorial necesita leer lo que escriben.',
            en: 'The dashboard measures usage. The publisher needs to read what they write.',
          },
        },
      ],
    },
    {
      id: 'quiz-optician-requests',
      type: 'multiple',
      objective: 'place-task-stage-console',
      prompt: {
        es: 'El asistente de una óptica ya tiene modelo y un prompt que funciona. ¿Qué dos encargos son de la etapa de adaptar y proteger? Elija dos.',
        en: 'An eyeglass store’s assistant already has a model and a prompt that works. Which two tasks belong to the stage of adapting and protecting? Choose two.',
      },
      options: [
        {
          id: 'warranty-documents',
          text: {
            es: 'Que responda con la garantía escrita en los documentos de la tienda',
            en: 'It should answer from the warranty in the store’s documents',
          },
          correct: true,
          why: {
            es: 'Una base de conocimientos busca en esos documentos antes de responder, así que nadie tiene que pegarlos en cada prompt.',
            en: 'A knowledge base searches those documents before answering, so nobody has to paste them into each prompt.',
          },
        },
        {
          id: 'no-eye-drops',
          text: {
            es: 'Que se niegue a recomendar gotas para los ojos, pida lo que pida el cliente',
            en: 'It should refuse to recommend eye drops, whatever the customer says',
          },
          correct: true,
          why: {
            es: 'Una barrera de protección puede tratarlo como un tema denegado, en la pregunta y en la respuesta.[^bedrock-guardrails]',
            en: 'A guardrail can treat it as a denied topic, in the question and in the answer.[^bedrock-guardrails]',
          },
        },
        {
          id: 'tokens-in-may',
          text: {
            es: 'Que la gerente sepa cuántos tokens se gastaron en el mes de mayo',
            en: 'The manager should know how many tokens were used in May',
          },
          correct: false,
          why: {
            es: 'Es una pregunta sobre el uso, que es de la etapa de conectar y vigilar. El asistente contesta igual que antes.',
            en: 'It is a question about usage, which belongs to the stage of connecting and watching. The assistant keeps answering as before.',
          },
        },
        {
          id: 'credential',
          text: {
            es: 'Que el programa de la tienda tenga permiso para llamar al modelo',
            en: 'The store’s program should have permission to call the model',
          },
          correct: false,
          why: {
            es: 'Hace falta una clave o un rol, y eso es de la etapa de conectar. No cambia lo que el asistente dice.',
            en: 'That takes a key or a role, which belongs to the stage of connecting. It doesn’t change what the assistant says.',
          },
        },
        {
          id: 'reads-prescription',
          text: {
            es: 'Que el modelo pueda recibir la foto de una receta de lentes',
            en: 'The model should be able to take in a photo of a prescription',
          },
          correct: false,
          why: {
            es: 'Lo que un modelo recibe está en su tarjeta. Si no lee imágenes, la óptica vuelve a la primera etapa y elige otro.',
            en: 'What a model takes in is on its card. If it doesn’t read images, the store goes back to the first stage and chooses another.',
          },
        },
      ],
    },
    {
      id: 'quiz-old-answer',
      type: 'single',
      objective: 'place-task-stage-console',
      prompt: {
        es: 'Silvia corrige en el espacio de prueba el prompt del asistente de su escuela de idiomas, y la respuesta mejora. Al día siguiente, los alumnos siguen recibiendo la de antes. ¿Por qué?',
        en: 'In the playground, Silvia corrects the prompt for her language school’s assistant, and the answer improves. The next day, students are still getting the old one. Why?',
      },
      options: [
        {
          id: 'own-prompt',
          text: {
            es: 'La aplicación envía su propio prompt, y ese nadie lo cambió.',
            en: 'The app sends its own prompt, and nobody changed that one.',
          },
          correct: true,
          why: {
            es: 'La prueba de Silvia y la aplicación son solicitudes distintas. Alguien tiene que llevar el texto nuevo a la aplicación.',
            en: 'Silvia’s test and the app are separate requests. Someone still has to take the new text to the app.',
          },
        },
        {
          id: 'needs-days',
          text: {
            es: 'El modelo necesita unos días para aprender el prompt nuevo.',
            en: 'The model needs a few days to learn the new prompt.',
          },
          correct: false,
          why: {
            es: 'Un prompt no entrena al modelo. El modelo lo usa en la misma solicitud en que lo recibe, como pasó en la prueba.',
            en: 'A prompt doesn’t train the model. The model uses it in the same request that carries it, as happened in the test.',
          },
        },
        {
          id: 'old-card',
          text: {
            es: 'El catálogo todavía muestra la tarjeta anterior del modelo.',
            en: 'The catalog is still showing the model’s previous card.',
          },
          correct: false,
          why: {
            es: 'La tarjeta describe el modelo. No contiene los prompts de la escuela ni cambia con ellos.',
            en: 'The card describes the model. It doesn’t contain the school’s prompts or change with them.',
          },
        },
        {
          id: 'log-off',
          text: {
            es: 'El registro de invocaciones está apagado y no copia el cambio.',
            en: 'Model invocation logging is off and doesn’t copy the change.',
          },
          correct: false,
          why: {
            es: 'El registro guarda lo que se pidió y lo que se respondió. No lleva textos de la consola a la aplicación.',
            en: 'The log keeps what was asked and what was answered. It doesn’t carry prompts from the console to the app.',
          },
        },
      ],
    },
    {
      id: 'quiz-needs-a-test',
      type: 'single',
      objective: 'read-models-card-need',
      prompt: {
        es: 'Una aseguradora estudia la tarjeta de un modelo. ¿Cuál de sus preguntas solo se responde con una prueba?',
        en: 'An insurance company is studying a model’s card. Which of its questions can only be answered with a test?',
      },
      options: [
        {
          id: 'explains-exclusions',
          text: {
            es: '¿Explica con claridad qué daños no cubre una póliza?',
            en: 'Does it explain clearly which damage a policy doesn’t cover?',
          },
          correct: true,
          why: {
            es: 'Para saber si una explicación es clara hay que leerla. Conviene probar con pólizas de la propia empresa.',
            en: 'To know whether an explanation is clear, you have to read it. The company should test with policies of its own.',
          },
        },
        {
          id: 'takes-photos',
          text: {
            es: '¿Puede recibir la foto de un auto chocado junto con el texto?',
            en: 'Can it take in the photo of a crashed car along with the text?',
          },
          correct: false,
          why: {
            es: 'La tarjeta dice qué recibe el modelo. Si no figuran las imágenes, queda descartado sin probarlo.',
            en: 'The card says what the model takes in. If images aren’t listed, it is ruled out without a test.',
          },
        },
        {
          id: 'in-region',
          text: {
            es: '¿Está disponible en la Región donde trabaja la empresa?',
            en: 'Is it available in the Region where the company works?',
          },
          correct: false,
          why: {
            es: 'La tarjeta trae la lista de Regiones del modelo, que puede ser distinta de la de otro modelo.',
            en: 'The card has the model’s list of Regions, which may differ from another model’s.',
          },
        },
        {
          id: 'fits-contract',
          text: {
            es: '¿Caben en su ventana de contexto los 60,000 tokens de un contrato?',
            en: 'Do the 60,000 tokens of a contract fit in its context window?',
          },
          correct: false,
          why: {
            es: 'La tarjeta dice el tamaño de la ventana. Basta comparar los dos números y dejar espacio para la respuesta.',
            en: 'The card gives the size of the window. Comparing the two numbers is enough, leaving room for the answer.',
          },
        },
      ],
    },
    {
      id: 'quiz-photo-to-ad',
      type: 'single',
      objective: 'read-models-card-need',
      prompt: {
        es: 'Una tienda de ropa usada quiere enviar la foto de una prenda y recibir escrito el anuncio. Cuatro tarjetas dicen qué recibe y qué devuelve cada modelo. ¿Cuál vale la pena probar?',
        en: 'A secondhand clothing store wants to send a photo of a garment and get the ad back in writing. Four cards say what each model takes in and returns. Which one is worth trying?',
      },
      options: [
        {
          id: 'image-in-text-out',
          text: {
            es: 'Recibe texto e imágenes, y devuelve texto.',
            en: 'It takes in text and images, and returns text.',
          },
          correct: true,
          why: {
            es: 'Puede leer la foto junto con la instrucción y escribir el anuncio. Falta probar si lo escribe bien.',
            en: 'It can read the photo along with the instruction and write the ad. Whether it writes it well is for the test to show.',
          },
        },
        {
          id: 'text-in-image-out',
          text: {
            es: 'Recibe texto, y devuelve texto e imágenes.',
            en: 'It takes in text, and returns text and images.',
          },
          correct: false,
          why: {
            es: 'Trabaja con imágenes, pero solo a la salida. La foto de la prenda no podría entrar.',
            en: 'It works with images, but only on the way out. The photo of the garment couldn’t go in.',
          },
        },
        {
          id: 'audio-in-text-out',
          text: {
            es: 'Recibe texto y audio, y devuelve texto.',
            en: 'It takes in text and audio, and returns text.',
          },
          correct: false,
          why: {
            es: 'Escribiría un anuncio si alguien describiera la prenda en voz alta. La tienda quiere enviar la foto.',
            en: 'It would write an ad if someone described the garment out loud. The store wants to send the photo.',
          },
        },
        {
          id: 'image-in-image-out',
          text: {
            es: 'Recibe texto e imágenes, y devuelve imágenes.',
            en: 'It takes in text and images, and returns images.',
          },
          correct: false,
          why: {
            es: 'La foto entra, pero lo que sale es otra imagen. Serviría para cambiar el fondo, no para redactar.',
            en: 'The photo goes in, but what comes out is another image. It could change the background but not write the ad.',
          },
        },
      ],
    },
    {
      id: 'quiz-missing-test',
      type: 'single',
      objective: 'tell-fair-comparison-two',
      prompt: {
        es: 'Una panadería probó el modelo grande con su lista de precios en el prompt y el pequeño sin ella. El grande respondió mejor. ¿Qué prueba falta para saber si de verdad necesita el modelo grande?',
        en: 'A bakery tested the large model with its price list in the prompt and the small one without it. The large one answered better. Which test would show whether the bakery really needs the large one?',
      },
      options: [
        {
          id: 'small-with-list',
          text: {
            es: 'El pequeño, con la lista de precios en el prompt',
            en: 'The small one, with the price list in the prompt',
          },
          correct: true,
          why: {
            es: 'Así los dos reciben lo mismo y solo cambia el modelo. Si el pequeño acierta con la lista, puede bastar.',
            en: 'Then both get the same thing and only the model changes. If the small one is right with the list, it may be enough.',
          },
        },
        {
          id: 'large-again',
          text: {
            es: 'El grande, otra vez con la lista de precios en el prompt',
            en: 'The large one, again with the price list in the prompt',
          },
          correct: false,
          why: {
            es: 'Repetir muestra si contesta parecido dos veces. Del pequeño con la lista, la panadería seguiría sin saber nada.',
            en: 'Repeating shows whether it gives a similar answer twice. The bakery would still know nothing about the small one with the list.',
          },
        },
        {
          id: 'small-again',
          text: {
            es: 'El pequeño, otra vez sin la lista de precios',
            en: 'The small one, again without the price list',
          },
          correct: false,
          why: {
            es: 'Volvería a responder sin saber los precios. La desventaja sería la misma que en la primera prueba.',
            en: 'Once more, it would answer without knowing the prices. The disadvantage would be the same as in the first test.',
          },
        },
        {
          id: 'third-model',
          text: {
            es: 'Un tercero más grande, con la lista de precios en el prompt',
            en: 'A third, larger one, with the price list in the prompt',
          },
          correct: false,
          why: {
            es: 'La duda es si alcanza con el pequeño. Un modelo todavía más grande no la responde.',
            en: 'The question is whether the small one is enough. An even larger model doesn’t answer it.',
          },
        },
      ],
    },
    {
      id: 'quiz-wrong-dates',
      type: 'single',
      objective: 'separate-usage-from-text',
      prompt: {
        es: 'El asistente de una universidad dio fechas de examen equivocadas el mes pasado. La aplicación no guarda las conversaciones, y el equipo quiere releer las respuestas. ¿Qué tendría que haber pasado antes para que pudiera hacerlo?',
        en: 'A university’s assistant gave wrong exam dates last month. The app doesn’t keep the conversations, and the team wants to reread the answers. What must have happened beforehand for that to be possible?',
      },
      options: [
        {
          id: 'log-was-on',
          text: {
            es: 'Que alguien activara el registro de invocaciones',
            en: 'Someone turned on model invocation logging',
          },
          correct: true,
          why: {
            es: 'El registro guarda los textos desde que se activa. Si ese mes estaba apagado, las respuestas no están ahí.',
            en: 'The log keeps the messages from the moment it is turned on. If it was off that month, the answers aren’t there.',
          },
        },
        {
          id: 'dashboard-open',
          text: {
            es: 'Que alguien abriera el panel durante ese mes',
            en: 'Someone opened the dashboard during that month',
          },
          correct: false,
          why: {
            es: 'El panel resume el uso, lo mire alguien o no. Las respuestas no se pueden leer ahí.',
            en: 'The dashboard sums up usage whether or not anyone looks. The answers can’t be read there.',
          },
        },
        {
          id: 'prompt-saved',
          text: {
            es: 'Que alguien guardara el prompt en la consola',
            en: 'Someone saved the prompt in the console',
          },
          correct: false,
          why: {
            es: 'Así se conserva la instrucción que escribió la universidad, pero no lo que el modelo contestó a cada alumno.',
            en: 'That keeps the instruction the university wrote, but not what the model answered to each student.',
          },
        },
        {
          id: 'knowledge-base',
          text: {
            es: 'Que alguien creara una base de conocimientos',
            en: 'Someone created a knowledge base',
          },
          correct: false,
          why: {
            es: 'Ahí están los documentos de la universidad, como el calendario de exámenes. Las respuestas del modelo no se guardan en ella.',
            en: 'That holds the university’s documents, such as the exam calendar. The model’s answers aren’t stored in it.',
          },
        },
      ],
    },
    {
      id: 'quiz-without-the-log',
      type: 'multiple',
      objective: 'separate-usage-from-text',
      prompt: {
        es: 'Una florería nunca activó el registro de invocaciones, y su aplicación no guarda las conversaciones. ¿Qué dos preguntas puede responder de todos modos? Elija dos.',
        en: 'A flower shop never turned on model invocation logging, and its app doesn’t keep the conversations. Which two questions can it answer anyway? Choose two.',
      },
      options: [
        {
          id: 'doubled',
          text: {
            es: '¿Se duplicaron las solicitudes el Día de la Madre?',
            en: 'Did requests double on Mother’s Day?',
          },
          correct: true,
          why: {
            es: 'CloudWatch cuenta las solicitudes. Con ese número, la florería puede calcular cuánto uso esperar el año que viene.',
            en: 'CloudWatch counts the requests. With that number, the shop can work out how much usage to expect next year.',
          },
        },
        {
          id: 'errors-yesterday',
          text: {
            es: '¿Cuántas solicitudes terminaron ayer en error?',
            en: 'How many requests ended in an error yesterday?',
          },
          correct: true,
          why: {
            es: 'CloudWatch mide los errores aparte. Dice cuántos hubo, aunque no qué quería el cliente.',
            en: 'CloudWatch measures errors separately. It says how many there were, though not what the customer wanted.',
          },
        },
        {
          id: 'most-asked-flower',
          text: {
            es: '¿Qué flor mencionaron más los clientes en sus mensajes?',
            en: 'Which flower did customers mention most in their messages?',
          },
          correct: false,
          why: {
            es: 'Para contar flores hay que leer los mensajes, y la florería no los guardó.',
            en: 'To count flowers you have to read the messages, and the shop didn’t keep them.',
          },
        },
        {
          id: 'discount-offered',
          text: {
            es: '¿A qué clientes les ofreció un descuento el asistente?',
            en: 'Which customers did the assistant offer a discount to?',
          },
          correct: false,
          why: {
            es: 'La oferta está en el texto de la respuesta. Las mediciones solo dicen cuántos tokens tuvo.',
            en: 'The offer is in the text of the answer. The measurements only say how many tokens it had.',
          },
        },
        {
          id: 'polite',
          text: {
            es: '¿Contestó con amabilidad a quienes tenían un reclamo?',
            en: 'Was it polite to the people who had a complaint?',
          },
          correct: false,
          why: {
            es: 'El tono se juzga leyendo. Una respuesta grosera y una amable pueden tardar y gastar lo mismo.',
            en: 'You judge tone by reading. A rude answer and a polite one can take the same time and use the same tokens.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-stages',
      front: {
        es: '¿En qué cuatro etapas se ordena el trabajo en la consola?',
        en: 'What are the four stages of the work in the console?',
      },
      back: {
        es: 'Elegir un modelo, probar un prompt, adaptar y proteger, conectar y vigilar.',
        en: 'Choose a model, try a prompt, adapt and protect, connect and watch.',
      },
    },
    {
      id: 'card-missing',
      front: {
        es: 'Algo que creó un colega no aparece en su consola. ¿Qué revisa primero?',
        en: 'Something a colleague created doesn’t appear in your console. What do you check first?',
      },
      back: {
        es: 'La cuenta y la Región. Algunas cosas solo aparecen en la Región donde se crearon.',
        en: 'The account and the Region. Some things appear only in the Region where they were created.',
      },
    },
    {
      id: 'card-model-card',
      front: {
        es: '¿Qué datos de la tarjeta sirven para descartar un modelo?',
        en: 'Which facts on the card help you rule a model out?',
      },
      back: {
        es: 'Qué recibe y qué devuelve, cuánto texto admite, en qué Regiones está y hasta cuándo estará disponible.',
        en: 'What it takes in and returns, how much text it accepts, which Regions it is in and how long it will be available.',
      },
    },
    {
      id: 'card-what-card-leaves-out',
      front: {
        es: '¿Qué no dice la tarjeta de un modelo?',
        en: 'What does a model’s card leave out?',
      },
      back: {
        es: 'Qué tan bien responde a sus casos. Eso se sabe al probarlo con ellos.',
        en: 'How well it handles your cases. You learn that by trying it on them.',
      },
    },
    {
      id: 'card-end-of-life',
      front: {
        es: '¿Qué pasa después del fin de la vida útil de un modelo?',
        en: 'What happens after a model’s end of life?',
      },
      back: {
        es: 'Las solicitudes a ese modelo fallan. El cambio a otro no es automático, así que se prueba otro antes.',
        en: 'Requests to that model fail. The move to another isn’t automatic, so you test another one beforehand.',
      },
    },
    {
      id: 'card-fair',
      front: {
        es: '¿Cómo se comparan dos modelos de forma justa?',
        en: 'How do you compare two models fairly?',
      },
      back: {
        es: 'Con el mismo prompt para los dos. Si también cambia el prompt, usted no sabe qué causó la diferencia.',
        en: 'With the same prompt for both. If the prompt changes too, you can’t tell what caused the difference.',
      },
    },
    {
      id: 'card-app-prompt',
      front: {
        es: 'Usted mejora un prompt en el espacio de prueba. ¿Qué pasa con la aplicación?',
        en: 'You improve a prompt in the playground. What happens to the app?',
      },
      back: {
        es: 'Sigue igual. Usa el modelo y el prompt de su propia solicitud hasta que alguien los cambie ahí.',
        en: 'It stays the same. It uses the model and the prompt in its own request until someone changes them there.',
      },
    },
    {
      id: 'card-dashboard-or-log',
      front: {
        es: '¿Dónde se ve cuánto se usó el modelo? ¿Y qué respondió?',
        en: 'Where do you see how much the model was used? And what it answered?',
      },
      back: {
        es: 'El uso, en el panel y en CloudWatch. Las respuestas, en el registro de invocaciones, si ya estaba activado.',
        en: 'Usage is in the dashboard and CloudWatch. The answers are in model invocation logging, if it was already on.',
      },
    },
  ],
}
