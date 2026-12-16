import type { Lesson } from '@/lib/content/schema'

export const PROMPT_TECHNIQUES: Lesson = {
  id: 'prompt-techniques',
  title: {
    es: 'Los ejemplos y los pasos logran lo que no logra una instrucción',
    en: 'Examples and steps do what an instruction can’t',
  },
  summary: {
    es: 'Ayude a un taller de muebles a clasificar los mensajes que su prompt entiende mal. Al terminar sabrá cuándo agregar ejemplos, cuándo pedir los pasos y cómo comprobar que un cambio sirvió.',
    en: 'Help a furniture workshop sort the messages its prompt gets wrong. By the end you’ll know when to add examples, when to ask for the steps and how to check that a change worked.',
  },
  minutes: 32,
  reviewed: '2026-12-15',
  objectives: [
    {
      id: 'find-the-change-that-helps',
      text: {
        es: 'Encontrar qué cambio del prompt corrige los casos que fallan y quitar lo que no aporta.',
        en: 'Find which change to a prompt fixes the failing cases, and drop whatever adds nothing.',
      },
      tasks: ['3.2'],
      sections: ['five-messages', 'how-many-examples'],
    },
    {
      id: 'choose-technique',
      text: {
        es: 'Elegir entre no dar ejemplos, dar uno o varios, y pedir los pasos.',
        en: 'Choose between giving no examples, giving one or several, and asking for the steps.',
      },
      tasks: ['3.2'],
      sections: ['how-many-examples', 'step-by-step'],
    },
    {
      id: 'recognize-constructs',
      text: {
        es: 'Reconocer en un prompt el papel, el formato de salida y el prompt negativo, y elegir dónde escribir cada uno.',
        en: 'Recognize the role, the output format and the negative prompt in a prompt, and choose where to write each one.',
      },
      tasks: ['3.2'],
      sections: ['parts-of-a-prompt', 'say-what-you-do-not-want'],
    },
  ],
  sections: [
    {
      id: 'five-messages',
      title: {
        es: 'Un mismo prompt acierta con unos mensajes y falla con otros',
        en: 'The same prompt gets some messages right and others wrong',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'A Muebles La Caoba, el taller de Lourdes Benítez en Valle de Ángeles, Honduras, llegan unos 80 mensajes al día. Lourdes quiere que un modelo le ponga una etiqueta a cada uno en su hoja de cálculo: **pedido** si alguien compra, **reclamo** si algo salió mal, **presupuesto** si pregunta por un precio y **otro** para lo demás. Si un mensaje trae dos asuntos, quiere las dos etiquetas.',
            en: 'Muebles La Caoba, Lourdes Benítez’s furniture workshop in Valle de Ángeles, Honduras, gets about 80 messages a day. Lourdes wants a model to put a label on each one in her spreadsheet: **order** if someone is buying, **complaint** if something went wrong, **quote** if they are asking about a price, and **other** for everything else. If a message brings up two things, she wants both labels.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Su prompt dice a qué se dedica el taller, nombra las cuatro etiquetas y pide que la respuesta sea solo la etiqueta. Con «La mesa que llegó ayer cojea», el modelo responde «reclamo», y acierta. Con «¿Me lo dejan en lo mismo que el año pasado?» responde «otro», aunque esa persona preguntaba por un precio.',
            en: 'Her prompt says what the workshop does, names the four labels and asks for the label alone. For “The table that came yesterday wobbles”, the model answers “complaint”, which is right. For “Could you do it for the same as last year?” it answers “other”, even though that person was asking about a price.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El laboratorio tiene cinco casos. Cada caso es un mensaje con su etiqueta correcta, y el prompt de Lourdes acierta en dos. Usted puede agregarle tres cosas. Los **ejemplos** son otros mensajes con la etiqueta ya puesta. Los **pasos** le piden al modelo que escriba su razonamiento antes de elegir. El **papel** le dice quién es.',
            en: 'The lab has five cases. Each case is a message with its right label, and Lourdes’s prompt gets two of them right. You can add three things to it. The **examples** are other messages with the label already on them. The **steps** ask the model to write out its reasoning before it chooses. The **role** tells the model who it is.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Agregue una sola cosa y corra los cinco casos, es decir, envíelos al modelo con el prompt como quedó. Después abra los que fallan para leer el motivo. Luego pruebe con otra cosa, sola o junto con la primera. Fíjese en cuántos pasan y en cuántos tokens gasta el prompt. El reto es que pasen los cinco.',
            en: 'Add one thing and run the five cases: each one goes to the model with the prompt as it now is. If a case fails, open it to read why. Then try something else, on its own or together with the first. Watch how many pass and how many tokens the prompt uses. The challenge is to make all five pass.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'prompt-tests',
            base: {
              text: {
                es: 'Somos una mueblería. Clasifique el mensaje del cliente como pedido, reclamo, presupuesto u otro. Responda solo con la etiqueta, en minúsculas.',
                en: 'We are a furniture workshop. Classify the customer’s message as order, complaint, quote or other. Answer only with the label, in lowercase.',
              },
              tokens: 38,
            },
            changes: [
              {
                id: 'examples',
                label: { es: 'Ejemplos', en: 'Examples' },
                options: [
                  {
                    id: 'one',
                    label: { es: 'Uno', en: 'One' },
                    text: {
                      es: '«Llegó rota. ¿Cuánto cuesta otra?» → reclamo y presupuesto',
                      en: '“It arrived broken. How much is another one?” → complaint and quote',
                    },
                    tokens: 25,
                  },
                  {
                    id: 'three',
                    label: { es: 'Tres', en: 'Three' },
                    text: {
                      es: '«Llegó rota. ¿Cuánto cuesta otra?» → reclamo y presupuesto; «¿Me respeta el precio?» → presupuesto; «Mándela el lunes» → pedido',
                      en: '“It arrived broken. How much is another one?” → complaint and quote; “Can you still honor that price?” → quote; “Send it on Monday” → order',
                    },
                    tokens: 65,
                  },
                ],
              },
              {
                id: 'steps',
                label: { es: 'Pasos', en: 'Steps' },
                options: [
                  {
                    id: 'free',
                    label: { es: 'Que los escriba', en: 'Write them out' },
                    text: {
                      es: 'Piense paso a paso antes de elegir.',
                      en: 'Think step by step before you choose.',
                    },
                    tokens: 9,
                  },
                  {
                    id: 'label-last',
                    label: {
                      es: 'Con la etiqueta al final',
                      en: 'With the label last',
                    },
                    text: {
                      es: 'Piense paso a paso antes de elegir y deje la etiqueta sola en la última línea.',
                      en: 'Think step by step before you choose, and leave the label alone on the last line.',
                    },
                    tokens: 19,
                  },
                ],
              },
              {
                id: 'role',
                label: { es: 'Papel', en: 'Role' },
                options: [
                  {
                    id: 'on',
                    label: { es: 'Incluido', en: 'Included' },
                    text: {
                      es: 'Usted es un asistente amable con años de experiencia.',
                      en: 'You are a kind assistant with years of experience.',
                    },
                    tokens: 14,
                  },
                ],
              },
            ],
            cases: [
              {
                id: 'saturday',
                text: {
                  es: '¿Abren los sábados?',
                  en: 'Are you open on Saturdays?',
                },
                right: { es: 'otro', en: 'other' },
                wrong: { es: 'pedido', en: 'order' },
                passesWhen: [{}],
                why: {
                  es: 'No pide ni reclama nada. La instrucción alcanza.',
                  en: 'It orders nothing and complains about nothing. The instruction is enough.',
                },
              },
              {
                id: 'wobbly',
                text: {
                  es: 'La mesa que llegó ayer cojea.',
                  en: 'The table that came yesterday wobbles.',
                },
                right: { es: 'reclamo', en: 'complaint' },
                wrong: { es: 'otro', en: 'other' },
                passesWhen: [{}],
                why: {
                  es: 'Es un reclamo claro. La instrucción alcanza.',
                  en: 'It is a clear complaint. The instruction is enough.',
                },
              },
              {
                id: 'double',
                text: {
                  es: 'La mesa cojea. ¿Y cuánto sale una para ocho?',
                  en: 'The table wobbles. And how much is one for eight?',
                },
                right: {
                  es: 'reclamo y presupuesto',
                  en: 'complaint and quote',
                },
                wrong: { es: 'reclamo', en: 'complaint' },
                passesWhen: [{ examples: ['one', 'three'] }],
                why: {
                  es: 'Hasta que no ve un mensaje doble, elige una sola etiqueta.',
                  en: 'Until it sees a double message, it picks a single label.',
                },
              },
              {
                id: 'same-price',
                text: {
                  es: '¿Me lo dejan en lo mismo que el año pasado?',
                  en: 'Could you do it for the same as last year?',
                },
                right: { es: 'presupuesto', en: 'quote' },
                wrong: { es: 'otro', en: 'other' },
                passesWhen: [{ examples: ['three'] }],
                why: {
                  es: 'Es una pregunta indirecta por el precio. El segundo de los tres ejemplos muestra una.',
                  en: 'It is an indirect question about the price. The second of the three examples shows one.',
                },
              },
              {
                id: 'six-chairs',
                text: {
                  es: 'Pedí 6 sillas. El lunes llegaron 4 y hoy 2. ¿Falta alguna?',
                  en: 'I ordered 6 chairs. 4 came on Monday and 2 today. Are any missing?',
                },
                right: { es: 'otro', en: 'other' },
                wrong: { es: 'reclamo', en: 'complaint' },
                passesWhen: [{ steps: ['free', 'label-last'] }],
                why: {
                  es: 'Hay que sumar 4 y 2 antes de elegir. Con los pasos se ve que no falta ninguna.',
                  en: '4 and 2 have to be added before choosing. With the steps, it is clear that none is missing.',
                },
              },
            ],
            readable: {
              when: { steps: ['off', 'label-last'] },
              problem: {
                es: 'La hoja de cálculo copia solo la última línea, y ahí no quedó la etiqueta sola.',
                en: 'The spreadsheet copies only the last line, and the label isn’t alone there.',
              },
            },
            perDay: 80,
            finding: {
              es: 'Los ejemplos mostraron lo que costaba explicar, y los pasos resolvieron lo que había que calcular. Con el papel o sin él, las etiquetas son las mismas.',
              en: 'The examples showed what was hard to explain, and the steps worked out what needed counting. With or without the role, the labels are the same.',
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Un ejemplo bastó para el mensaje que reclama y pregunta un precio a la vez. Con tres, el modelo entendió también la pregunta indirecta por el precio. El mensaje de las seis sillas salió bien cuando usted pidió los pasos, porque había que sumar las 4 del lunes y las 2 de hoy. El papel agrega 14 tokens y no cambia ninguna etiqueta.',
            en: 'One example was enough for the message that complains and also asks about a price. With three, the model also understood the indirect question about the price. The message about the six chairs came out right when you asked for the steps, because the 4 from Monday and the 2 from today had to be added up. The role adds 14 tokens and changes no label.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Con los tres ejemplos y los pasos salen bien las cinco etiquetas. Pero con «Que los escriba», la hoja de cálculo recibe un párrafo y no encuentra la etiqueta, así que no pasa ningún caso. «Con la etiqueta al final» la pide sola en la última línea, la única que copia la hoja, y pasan los cinco. Ese prompt gasta 122 tokens en lugar de 38. Con 80 mensajes son 9,760 tokens al día en lugar de 3,040, sin contar los mensajes ni las respuestas.',
            en: 'With the three examples and the steps, all five labels come out right. But with “Write them out”, the spreadsheet gets a paragraph and can’t find the label, so no case passes. “With the label last” asks for the label alone on the last line, the only one the spreadsheet copies, and all five pass. That prompt uses 122 tokens instead of 38. With 80 messages, that is 9,760 tokens a day instead of 3,040, without counting the messages or the answers.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Lourdes se queda con los ejemplos y los pasos, y quita el papel. Antes de confiar en el prompt, lo corre con otros mensajes que no usó para corregirlo, como aconseja AWS.[^bedrock-design-prompt]',
            en: 'Lourdes keeps the examples and the steps, and drops the role. Before she trusts the prompt, she runs it on other messages that she didn’t use to correct it, as AWS advises.[^bedrock-design-prompt]',
          },
        },
      ],
    },
    {
      id: 'how-many-examples',
      title: {
        es: 'Los ejemplos muestran lo que cuesta explicar',
        en: 'Examples show what is hard to explain',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Para los mensajes con dos asuntos, Lourdes podía escribir una regla: «Si hay dos, ponga las dos etiquetas». Con los precios era más difícil. Una persona pregunta cuánto sale una mesa, otra pide que le respeten un precio y otra espera «lo mismo que el año pasado». Un ejemplo resuelto, «¿Me respeta el precio?» con la etiqueta «presupuesto», le mostró al modelo qué mensajes llevan esa etiqueta, sin que ella describiera cada manera de preguntar.',
            en: 'For the messages that bring up two things, Lourdes could write a rule: “If there are two, put both labels.” Prices were harder. One person asks how much a table is, another wants the shop to honor an earlier price, and another expects “the same as last year”. One worked example, “Can you still honor that price?” with the label “quote”, showed the model which messages get that label, without her describing every way of asking.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Poner ejemplos resueltos en el prompt para que el modelo siga el patrón se llama [[in-context-learning|aprendizaje en contexto]] (in-context learning).[^bedrock-prompt-concepts] Según cuántos ejemplos lleve, el prompt tiene uno de estos nombres:[^few-shot-paper][^aif-c01-domain-3]',
            en: 'Putting worked examples in the prompt so that the model follows the pattern is called [[in-context-learning|in-context learning]] (aprendizaje en contexto).[^bedrock-prompt-concepts] The prompt goes by one of these names, depending on how many examples it has:[^few-shot-paper][^aif-c01-domain-3]',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: '[[zero-shot|Sin ejemplos]] (zero-shot). El prompt lleva la instrucción y el mensaje nuevo, como el primero de Lourdes.',
              en: '[[zero-shot|Zero-shot]] (sin ejemplos). The prompt has the instruction and the new message, like Lourdes’s first one.',
            },
            {
              es: '[[single-shot|Con un ejemplo]] (single-shot, también one-shot). Antes del mensaje nuevo hay un ejemplo resuelto.',
              en: '[[single-shot|Single-shot]] (con un ejemplo), also called one-shot. One worked example comes before the new message.',
            },
            {
              es: '[[few-shot|Con pocos ejemplos]] (few-shot). Hay varios ejemplos resueltos. En el laboratorio fueron tres.',
              en: '[[few-shot|Few-shot]] (con pocos ejemplos). There are several worked examples. In the lab there were three.',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Los ejemplos van dentro del prompt. El modelo los sigue en esa solicitud y no los recuerda en la siguiente.[^prompting-provide-examples][^bedrock-prompt-concepts] Por eso Lourdes envía los tres con cada uno de los 80 mensajes, y sus tokens cuentan cada vez.',
            en: 'The examples go inside the prompt. The model follows them in that request and does not remember them in the next one.[^prompting-provide-examples][^bedrock-prompt-concepts] That is why Lourdes sends all three with each of the 80 messages, and their tokens count every time.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Cuánto ayudan depende de cuáles elija. Para sus modelos Amazon Nova 2, AWS aconseja ejemplos variados, del mismo tema y tan difíciles como la tarea real. También avisa que un sesgo en los ejemplos puede pasar a las respuestas.[^prompting-provide-examples] Si los tres fueran reclamos, el modelo podría ver reclamos donde no los hay. Revise además cada etiqueta, porque el modelo puede seguir una equivocada.',
            en: 'How much they help depends on which ones you choose. For its Amazon Nova 2 models, AWS advises examples that are varied, on the same subject and as hard as the real task. It also warns that a bias in the examples can carry over to the answers.[^prompting-provide-examples] If all three were complaints, the model might see complaints where there are none. Check every label too, because the model can follow a wrong one.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Para clasificar textos pueden bastar de 3 a 5 ejemplos, según AWS.[^bedrock-design-prompt] No ponga como ejemplos los mismos mensajes con los que comprueba el prompt. El modelo tendría la respuesta a la vista, y acertar ahí no diría nada de los mensajes de mañana.',
            en: 'For classifying texts, 3 to 5 examples can be enough, according to AWS.[^bedrock-design-prompt] Don’t use the messages you check the prompt with as its examples. The model would have the answer in view, and getting those right would say nothing about tomorrow’s messages.',
          },
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'La guía en español habla de ejemplos «de entrenamiento»',
            en: 'The Spanish exam guide calls them “training” examples',
          },
          body: {
            es: 'La guía del examen en español llama a estas técnicas «sin ejemplos de entrenamiento», «con un ejemplo de entrenamiento» y «con pocos ejemplos de entrenamiento».[^aif-c01-domain-3-es] Aunque el nombre hable de entrenamiento, nadie entrena el modelo. Los ejemplos van en el prompt, y el modelo queda igual.',
            en: 'If you take the exam in Spanish, you may find “sin ejemplos de entrenamiento”, “con un ejemplo de entrenamiento” and “con pocos ejemplos de entrenamiento” for these three techniques.[^aif-c01-domain-3-es] “Entrenamiento” means training, but nobody trains the model. The examples go in the prompt, and the model stays the same.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-drop-the-examples',
            type: 'single',
            objective: 'choose-technique',
            prompt: {
              es: 'Nicanor vende repuestos para tractores. En un mes, un modelo le clasificó 2,000 mensajes de clientes, y cada solicitud llevaba los mismos cuatro ejemplos resueltos. Para ahorrar tokens, quiere dejar solo la instrucción. ¿Qué debe esperar?',
              en: 'Nicanor sells tractor parts. Over a month, a model classified 2,000 customer messages for him, and every request carried the same four worked examples. To save tokens, he wants to leave only the instruction. What should he expect?',
            },
            options: [
              {
                id: 'back-to-before',
                text: {
                  es: 'El modelo responderá como si nunca hubiera visto los ejemplos.',
                  en: 'The model will answer as if it had never seen the examples.',
                },
                correct: true,
                why: {
                  es: 'Los ejemplos solo contaban en la solicitud que los llevaba. Sin ellos pueden volver los errores que corregían, así que conviene correr sus casos sin los ejemplos antes de decidir.',
                  en: 'The examples only counted in the request that carried them. Without them, the mistakes they fixed can come back, so he should run his cases without the examples before he decides.',
                },
              },
              {
                id: 'learned-by-now',
                text: {
                  es: 'El modelo seguirá el patrón, porque ya lo vio miles de veces.',
                  en: 'The model will follow the pattern, because it has seen it thousands of times.',
                },
                correct: false,
                why: {
                  es: 'Responder solicitudes no cambia el modelo. El patrón cuenta cuando está en el prompt, sea la primera vez o la número 2,000.',
                  en: 'Answering requests doesn’t change the model. The pattern counts when it is in the prompt, whether it is the first time or the 2,000th.',
                },
              },
              {
                id: 'fades-slowly',
                text: {
                  es: 'El modelo seguirá el patrón unos días y lo olvidará poco a poco.',
                  en: 'The model will follow the pattern for a few days and slowly forget it.',
                },
                correct: false,
                why: {
                  es: 'El modelo no guarda nada entre una solicitud y la siguiente. La diferencia puede notarse desde el primer mensaje.',
                  en: 'The model keeps nothing between one request and the next. The difference can show from the very first message.',
                },
              },
              {
                id: 'asks-for-them',
                text: {
                  es: 'El modelo avisará que le faltan los ejemplos para responder.',
                  en: 'The model will say that it needs the examples to answer.',
                },
                correct: false,
                why: {
                  es: 'Un prompt sin ejemplos también recibe respuesta. Si las etiquetas empeoran, Nicanor lo sabrá solo si las revisa.',
                  en: 'A prompt with no examples gets an answer too. If the labels get worse, Nicanor will only know if he checks them.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'step-by-step',
      title: {
        es: 'Pida los pasos cuando la respuesta necesita un cálculo',
        en: 'Ask for the steps when the answer needs working out',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Un cliente quiere tres sillas de 1,200 lempiras cada una. Las sillas tienen 10% de descuento, y el envío cuesta 500 lempiras. Lourdes le pide el total al modelo de dos maneras.',
            en: 'A customer wants three chairs at 1,200 lempiras each. The chairs are 10% off, and delivery costs 500 lempiras. Lourdes asks the model for the total in two ways.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'La misma cuenta, pedida de dos maneras (respuestas inventadas)',
            en: 'The same total, asked for in two ways (invented answers)',
          },
          columns: [
            { es: 'Lourdes pide', en: 'Lourdes asks' },
            { es: 'El modelo responde', en: 'The model answers' },
          ],
          rows: [
            [
              { es: '«Dé solo el total»', en: '“Give only the total”' },
              { es: '3,690 lempiras', en: '3,690 lempiras' },
            ],
            [
              {
                es: '«Haga la cuenta paso a paso y deje el total en la última línea»',
                en: '“Work it out step by step and leave the total on the last line”',
              },
              {
                es: 'Sillas: 3 × 1,200 = 3,600. Con el descuento: 3,240. Con el envío: 3,740. Total: 3,740 lempiras',
                en: 'Chairs: 3 × 1,200 = 3,600. With the discount: 3,240. With delivery: 3,740. Total: 3,740 lempiras',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'El total correcto es 3,740. La respuesta directa le quitó el 10% también al envío. Con los pasos, el modelo resolvió primero las sillas y sumó después el envío. Pedirle que escriba los pasos intermedios antes de la respuesta se llama [[chain-of-thought|cadena de pensamiento]] (chain-of-thought).[^what-is-prompt-engineering]',
            en: 'The right total is 3,740. The direct answer took the 10% off the delivery too. With the steps, the model worked out the chairs first and added the delivery afterward. Asking it to write the intermediate steps before the answer is called [[chain-of-thought|chain of thought]] (cadena de pensamiento).[^what-is-prompt-engineering]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Puede pedir los pasos con una frase, como hizo Lourdes.[^bedrock-design-prompt] También puede mostrarlos en los ejemplos. En 2022, un estudio puso en el prompt problemas resueltos paso a paso, y los modelos grandes que probó acertaron más en aritmética y en preguntas de sentido común.[^chain-of-thought-paper]',
            en: 'You can ask for the steps in one sentence, as Lourdes did.[^bedrock-design-prompt] You can also show them in the examples. In 2022, a study put problems solved step by step in the prompt, and the large models it tested got more answers right in arithmetic and common-sense questions.[^chain-of-thought-paper]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'No todas las tareas necesitan los pasos.[^advanced-prompting-techniques] «¿Abren los sábados?» salía bien sin ellos. Escribirlos alarga la respuesta, y los tokens de salida también cuestan y hacen esperar más.[^bedrock-pricing][^bedrock-latency-guide] Pídalos cuando haya que calcular, comparar o cumplir varias condiciones.',
            en: 'Not every task needs the steps.[^advanced-prompting-techniques] “Are you open on Saturdays?” came out right without them. Writing them makes the answer longer, and output tokens also cost money and add to the wait.[^bedrock-pricing][^bedrock-latency-guide] Ask for the steps when there is something to calculate, compare or check against several conditions.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Algunos modelos tienen además un modo de razonamiento (reasoning mode), que ya encontró al elegir un modelo. Con él, el modelo razona por pasos antes de responder, sin que el prompt se lo pida. En los modelos Amazon Nova 2 es opcional.[^advanced-prompting-techniques]',
            en: 'Some models also have a reasoning mode (modo de razonamiento), which you came across when choosing a model. In that mode, the model reasons step by step before it answers, and the prompt doesn’t have to ask. In Amazon Nova 2 models it is optional.[^advanced-prompting-techniques]',
          },
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'Una cuenta bien ordenada también puede estar mal',
            en: 'A tidy calculation can still be wrong',
          },
          body: {
            es: 'Los pasos le ayudan a encontrar errores, pero no garantizan que la cuenta esté bien. El modelo puede equivocarse en un paso, o llegar al total correcto con un razonamiento equivocado.[^chain-of-thought-paper] Lourdes repasa cada cuenta antes de enviarla. Si todos sus presupuestos siguieran la misma regla, le convendría una fórmula en la hoja de cálculo.',
            en: 'The steps help you find mistakes, but they don’t guarantee that the calculation is right. The model can get a step wrong, or reach the right total through faulty reasoning.[^chain-of-thought-paper] Lourdes goes over every calculation before she sends it. If all her quotes followed the same rule, a formula in the spreadsheet would be the better choice.',
          },
        },
      ],
    },
    {
      id: 'parts-of-a-prompt',
      title: {
        es: 'El papel da el tono, y cada requisito va en su propia nota',
        en: 'The role sets the tone, and each requirement gets its own note',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'El cliente de la mesa que cojea espera una respuesta, y Lourdes le pide un borrador al modelo. Escribe la instrucción (instruction), que dice qué hacer: «Responda este reclamo». Agrega el formato de salida (output format), que dice cómo debe quedar la respuesta: «Escriba un solo párrafo corto». Y al principio del prompt pone dos frases: «Usted atiende a los clientes de un taller familiar. Hable con calma y sin tecnicismos».',
            en: 'The customer with the wobbly table is waiting for a reply, and Lourdes asks the model for a draft. She writes the instruction (instrucción), which says what to do: “Answer this complaint.” She adds the output format (formato de salida), which says what the answer should look like: “Write a single short paragraph.” And at the start of the prompt she puts two sentences: “You look after the customers of a family workshop. Speak calmly and avoid technical words.”',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Ese comienzo es el [[role-prompt|papel]] (role). Dice quién responde y con qué tono. En una aplicación puede ir en el prompt del sistema (system prompt), las instrucciones que la aplicación pone antes de cada conversación y que el usuario no escribe.[^prompting-system-role] En una respuesta para un cliente, el tono se nota en cada frase. En las etiquetas del laboratorio, el papel no ayudó: «asistente amable» no explica qué es un presupuesto.',
            en: 'That opening is the [[role-prompt|role]] (papel). It says who is answering and in what tone. In an application it can go in the system prompt (prompt del sistema), the instructions that the application puts before every conversation and that the user does not write.[^prompting-system-role] In a reply to a customer, the tone shows in every sentence. With the labels in the lab, the role didn’t help: “kind assistant” doesn’t explain what a quote is.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El borrador sale amable, pero no pide la dirección. En el prompt, Lourdes había puesto todos los requisitos de la respuesta en una sola oración: «Pida disculpas y diga que vamos a repararla y que lo llamamos por la fecha y que nos mande la dirección y un teléfono y firme a nombre del taller». La divide en notas cortas, una por requisito:',
            en: 'The draft is kind, but it doesn’t ask for the address. In the prompt, Lourdes had put all the requirements for the reply in a single sentence: “Apologize and say we’ll repair it and that we’ll call about the date and that they should send us the address and a phone number and sign for the workshop.” She splits it into short notes, one for each requirement:',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: 'Pida disculpas por la mesa que cojea.',
              en: 'Apologize for the wobbly table.',
            },
            {
              es: 'Diga que el taller va a repararla.',
              en: 'Say that the workshop will repair it.',
            },
            {
              es: 'Diga que el taller llamará para acordar la fecha.',
              en: 'Say that the workshop will call to agree on a date.',
            },
            {
              es: 'Pida la dirección.',
              en: 'Ask for the address.',
            },
            {
              es: 'Pida un teléfono.',
              en: 'Ask for a phone number.',
            },
            {
              es: 'Firme a nombre de Muebles La Caoba.',
              en: 'Sign for Muebles La Caoba.',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'El segundo borrador pide la dirección y el teléfono. Si un día falta algo, Lourdes sabrá qué nota revisar.',
            en: 'The second draft asks for the address and the phone number. If something is missing one day, Lourdes will know which note to look at.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La guía del examen incluye el uso de varios comentarios (using multiple comments) entre los beneficios y las prácticas recomendadas de la ingeniería de prompts (prompt engineering).[^aif-c01-domain-3] La versión en español dice «mediante el uso de varios comentarios».[^aif-c01-domain-3-es] Ninguna de las dos explica la expresión. Un artículo de AWS sobre cómo pedirle código a un modelo la usa para la misma idea: repartir los requisitos en varios comentarios, las notas que un programador escribe dentro del código.[^best-practices-for-prompt-engineering-with-amazon-codewhisperer]',
            en: 'The exam guide lists “using multiple comments” among the benefits and best practices of prompt engineering (ingeniería de prompts).[^aif-c01-domain-3] The Spanish guide says “mediante el uso de varios comentarios”.[^aif-c01-domain-3-es] Neither version explains the phrase. An AWS article on how to ask a model for code uses it for the same idea: splitting the requirements into several comments, the notes a programmer writes inside the code.[^best-practices-for-prompt-engineering-with-amazon-codewhisperer]',
          },
        },
      ],
    },
    {
      id: 'say-what-you-do-not-want',
      title: {
        es: 'En una imagen, lo que no quiere va aparte',
        en: 'In an image, what you don’t want goes in its own place',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Lourdes fotografía sus muebles ella misma, para que el cliente vea lo que compra. Para la portada del catálogo quiere un dibujo, y le pide a un modelo de imágenes «una mesa de caoba en un patio, sin sillas ni personas». La mesa sale rodeada de sillas.',
            en: 'Lourdes photographs her furniture herself, so customers see what they are buying. For the cover of the catalog she wants a drawing, and she asks an image model for “a mahogany table in a courtyard, with no chairs or people”. The table comes out surrounded by chairs.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Algunos modelos de imágenes pasan por alto el «sin» y dibujan las sillas. AWS lo advertía en la guía de uno que ya retiró: ese modelo no entendía palabras como «no» o «sin», y pedirle una canasta de frutas sin bananas lo llevaba a incluirlas.[^prompting-image-generation][^model-card-amazon-nova-canvas]',
            en: 'Some image models miss the “no” and draw the chairs. AWS warned about it in the guide to one it has since retired: that model didn’t understand words like “no” or “without”, and asking it for a fruit basket with no bananas led it to include them.[^prompting-image-generation][^model-card-amazon-nova-canvas]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Ya conoce el prompt negativo (negative prompt), la indicación de lo que no debe aparecer. Algunos modelos lo reciben en un campo aparte, donde usted nombra las cosas que no quiere ver.[^bedrock-stable-image-ultra] Lourdes deja el prompt en «una mesa de caoba en un patio» y escribe en ese campo «sillas, personas». La mesa sale sola.',
            en: 'You already know the negative prompt (prompt negativo), which says what must not appear. Some models take it in a separate field, where you name the things you don’t want to see.[^bedrock-stable-image-ultra] Lourdes cuts the prompt down to “a mahogany table in a courtyard” and writes “chairs, people” in that field. The table comes out on its own.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En un modelo de texto, la prohibición va dentro del prompt. Cuando puede, Lourdes la cambia por una frase que dice qué hacer. En vez de «No invente precios», escribe: «Si falta el precio, escriba “por cotizar”».',
            en: 'With a text model, what you rule out goes inside the prompt. When she can, Lourdes replaces it with a sentence that says what to do. Instead of “Don’t make up prices”, she writes: “If the price is missing, write ‘to be quoted’.”',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-recipe-cover',
            type: 'single',
            objective: 'recognize-constructs',
            prompt: {
              es: 'Olivia hace la portada de un recetario con un modelo de imágenes. Quiere un plato de sopa, sin cuchara ni manos. El modelo tiene un campo para el prompt negativo, y su guía dice que no entiende palabras como «sin». ¿Qué conviene escribir?',
              en: 'Olivia is making the cover of a recipe book with an image model. She wants a bowl of soup, with no spoon and no hands. The model has a field for the negative prompt, and its guide says it doesn’t understand words like “no”. What should she write?',
            },
            options: [
              {
                id: 'names-in-the-field',
                text: {
                  es: 'Prompt: «un plato de sopa». Prompt negativo: «cuchara, manos».',
                  en: 'Prompt: “a bowl of soup”. Negative prompt: “spoon, hands”.',
                },
                correct: true,
                why: {
                  es: 'Cada cosa queda en su lugar. El modelo evita lo que usted escribe en ese campo, así que basta con nombrarlo.',
                  en: 'Each thing is in its place. The model avoids whatever you write in that field, so naming the things is enough.',
                },
              },
              {
                id: 'without-in-the-field',
                text: {
                  es: 'Prompt: «un plato de sopa». Prompt negativo: «sin cuchara, sin manos».',
                  en: 'Prompt: “a bowl of soup”. Negative prompt: “no spoon, no hands”.',
                },
                correct: false,
                why: {
                  es: 'El lugar es el correcto, pero este modelo no entiende «sin». En el campo negativo van los nombres solos.',
                  en: 'The place is right, but this model doesn’t understand “no”. In the negative field, the names go on their own.',
                },
              },
              {
                id: 'all-in-the-prompt',
                text: {
                  es: 'Prompt: «un plato de sopa sin cuchara ni manos». Prompt negativo: vacío.',
                  en: 'Prompt: “a bowl of soup, no spoon, no hands”. Negative prompt: empty.',
                },
                correct: false,
                why: {
                  es: 'Así el prompt nombra la cuchara y las manos, y el modelo puede dibujarlas. Es lo que le pasó a Lourdes con las sillas.',
                  en: 'That way the prompt mentions the spoon and the hands, and the model may draw them. It is what happened to Lourdes with the chairs.',
                },
              },
              {
                id: 'swapped',
                text: {
                  es: 'Prompt: «cuchara, manos». Prompt negativo: «un plato de sopa».',
                  en: 'Prompt: “spoon, hands”. Negative prompt: “a bowl of soup”.',
                },
                correct: false,
                why: {
                  es: 'Los dos textos están cambiados. Esto pide una cuchara y unas manos, y manda evitar la sopa.',
                  en: 'The two texts are swapped. This asks for a spoon and hands, and says to avoid the soup.',
                },
              },
            ],
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Con las etiquetas puestas, Lourdes filtra los reclamos en su hoja de cálculo y contesta primero el de la mesa que cojea. Antes de cerrar el taller, revisa a mano veinte etiquetas del día. Si encuentra una equivocada, agrega ese mensaje a sus casos, cambia una cosa del prompt y los corre todos otra vez.',
            en: 'With the labels in place, Lourdes filters the complaints in her spreadsheet and answers the one about the wobbly table first. Before she closes the workshop, she checks twenty of the day’s labels by hand. If she finds a wrong one, she adds that message to her cases, changes one thing in the prompt and runs them all again.',
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'Los ejemplos muestran lo que cuesta explicar, y los pasos resuelven lo que hay que calcular. Corra los mismos casos después de cada cambio y quite lo que no mejora ninguno.',
      en: 'Examples show what is hard to explain, and steps work out what has to be calculated. Run the same cases after every change and drop anything that doesn’t improve at least one of them.',
    },
    {
      es: 'Zero-shot es sin ejemplos, single-shot es con uno y few-shot es con unos pocos. Cuente los ejemplos resueltos que lleva el prompt.',
      en: 'Zero-shot means no examples, single-shot means one and few-shot means a few. Count the worked examples in the prompt.',
    },
    {
      es: 'Los ejemplos van dentro del prompt. El modelo los sigue en esa solicitud y no los recuerda en la siguiente. Elíjalos variados, correctos y parecidos a los mensajes reales.',
      en: 'The examples go inside the prompt. The model follows them in that request and does not remember them in the next one. Choose examples that are varied, correct and close to the real messages.',
    },
    {
      es: 'La cadena de pensamiento pide los pasos antes de la respuesta. Ayuda con cálculos y comparaciones, hace la respuesta más larga y no garantiza que sea correcta.',
      en: 'Chain of thought asks for the steps before the answer. It helps with calculations and comparisons, makes the answer longer and doesn’t guarantee that it is right.',
    },
    {
      es: 'El papel dice quién responde y con qué tono. Si hay varios requisitos, escriba cada uno en su propia nota.',
      en: 'The role says who is answering and in what tone. If there are several requirements, write each one as its own note.',
    },
    {
      es: 'Algunos modelos de imágenes tienen un campo para el prompt negativo. Nombre ahí lo que no quiere, sin escribir «no» ni «sin».',
      en: 'Some image models have a field for the negative prompt. Name what you don’t want there, without writing “no” or “without”.',
    },
  ],
  terms: [
    {
      id: 'in-context-learning',
      term: { es: 'aprendizaje en contexto', en: 'in-context learning' },
      definition: {
        es: 'El modelo sigue los ejemplos que van dentro del prompt. No aprende nada para la próxima vez.',
        en: 'The model follows the examples inside the prompt. It learns nothing for the next time.',
      },
    },
    {
      id: 'zero-shot',
      term: { es: 'sin ejemplos (zero-shot)', en: 'zero-shot' },
      definition: {
        es: 'Prompt que lleva la instrucción y el mensaje nuevo, sin ningún ejemplo resuelto.',
        en: 'A prompt with the instruction and the new message, and no worked example.',
      },
    },
    {
      id: 'single-shot',
      term: { es: 'con un ejemplo (single-shot)', en: 'single-shot' },
      definition: {
        es: 'Prompt que muestra un ejemplo resuelto antes del mensaje nuevo. También se llama one-shot.',
        en: 'A prompt that shows one worked example before the new message. It is also called one-shot.',
      },
    },
    {
      id: 'few-shot',
      term: { es: 'con pocos ejemplos (few-shot)', en: 'few-shot' },
      definition: {
        es: 'Prompt que muestra varios ejemplos resueltos, para que el modelo siga el patrón en el mensaje nuevo.',
        en: 'A prompt that shows several worked examples, so that the model follows the pattern in the new message.',
      },
    },
    {
      id: 'chain-of-thought',
      term: { es: 'cadena de pensamiento', en: 'chain of thought' },
      definition: {
        es: 'Técnica que le pide al modelo los pasos intermedios antes de la respuesta, por ejemplo con «Piense paso a paso».',
        en: 'A technique that asks the model for the intermediate steps before the answer, for example with “Think step by step.”',
      },
    },
    {
      id: 'role-prompt',
      term: { es: 'papel (role)', en: 'role' },
      definition: {
        es: 'Parte del prompt que dice quién responde y con qué tono, como «Usted atiende a los clientes de un taller».',
        en: 'The part of the prompt that says who is answering and in what tone, such as “You look after the customers of a workshop.”',
      },
    },
  ],
  practice: [
    {
      id: 'practice-count-the-shots',
      type: 'single',
      objective: 'choose-technique',
      prompt: {
        es: 'Pablo recibe los avisos de un mercado municipal. Le envía a un modelo este prompt: «Diga si el aviso es de ruido, basura o luz. “Hay bolsas en la entrada” → basura. “El puesto 12 está a oscuras” →». ¿Qué técnica usa?',
        en: 'Pablo receives the reports for a city market. He sends a model this prompt: “Say whether the report is about noise, trash or lights. ‘There are bags at the entrance’ → trash. ‘Stall 12 is in the dark’ →”. Which technique is he using?',
      },
      hint: {
        es: 'Cuente solo los avisos que traen su respuesta.',
        en: 'Count only the reports that come with their answer.',
      },
      options: [
        {
          id: 'one-worked-case',
          text: {
            es: 'Con un ejemplo (single-shot)',
            en: 'Single-shot, with one example',
          },
          correct: true,
          why: {
            es: 'Solo el aviso de las bolsas trae su respuesta. El del puesto 12 es el aviso nuevo, y el modelo tiene que completarlo.',
            en: 'Only the report about the bags comes with its answer. The one about stall 12 is the new report, and the model has to complete it.',
          },
        },
        {
          id: 'no-worked-case',
          text: {
            es: 'Sin ejemplos (zero-shot)',
            en: 'Zero-shot, with no examples',
          },
          correct: false,
          why: {
            es: 'El prompt ya muestra un ejemplo resuelto, el de las bolsas. Sería zero-shot si llevara la instrucción y el aviso del puesto 12, sin nada más.',
            en: 'The prompt already shows a worked example, the one about the bags. It would be zero-shot with the instruction, the report about stall 12 and nothing else.',
          },
        },
        {
          id: 'counted-the-new-one',
          text: {
            es: 'Con pocos ejemplos (few-shot)',
            en: 'Few-shot, with a few examples',
          },
          correct: false,
          why: {
            es: 'Hay dos avisos, pero el segundo no tiene respuesta. Un ejemplo es el par completo: el mensaje y el resultado que se espera.',
            en: 'There are two reports, but the second has no answer. An example is the full pair: the message and the result you expect.',
          },
        },
        {
          id: 'saw-steps',
          text: {
            es: 'Cadena de pensamiento (chain-of-thought)',
            en: 'Chain of thought, with the steps',
          },
          correct: false,
          why: {
            es: 'El prompt no pide ningún paso intermedio. La flecha va directo del aviso a su etiqueta.',
            en: 'The prompt doesn’t ask for any intermediate steps. The arrow goes straight from the report to its label.',
          },
        },
      ],
    },
    {
      id: 'practice-sheet-music-codes',
      type: 'single',
      objective: 'choose-technique',
      prompt: {
        es: 'Mónica ordena las partituras de una orquesta. Un modelo convierte títulos como «Vals n.º 3 en la menor» en los códigos de sus carpetas. El prompt explica la regla con palabras y los datos salen bien, pero cada código trae otro orden y otros guiones. ¿Qué conviene probar primero?',
        en: 'Mónica files the sheet music of an orchestra. A model turns titles like “Waltz no. 3 in A minor” into the codes on her folders. The prompt explains the rule in words and the facts come out right, but each code has a different order and different dashes. What should she try first?',
      },
      hint: {
        es: 'Piense qué le mostraría usted a un compañero nuevo para que copie la forma.',
        en: 'Think about what you would show a new coworker so they could copy the pattern.',
      },
      options: [
        {
          id: 'show-finished-codes',
          text: {
            es: 'Agregar varios títulos con su código ya escrito',
            en: 'Adding several titles with their finished codes',
          },
          correct: true,
          why: {
            es: 'Cada par muestra el orden y los guiones de una sola vez. Conviene elegir títulos distintos, por ejemplo uno que no lleve número.',
            en: 'Each pair shows the order and the dashes all at once. It helps to choose different kinds of titles, for instance one with no number.',
          },
        },
        {
          id: 'expert-archivist',
          text: {
            es: 'Darle el papel de archivista con mucha experiencia',
            en: 'Giving it the role of a very experienced archivist',
          },
          correct: false,
          why: {
            es: 'Ese papel no dice cómo escribe los códigos esta orquesta. Una archivista experta tampoco lo sabría sin ver una carpeta.',
            en: 'That role doesn’t say how this orchestra writes its codes. An expert archivist wouldn’t know either without seeing a folder.',
          },
        },
        {
          id: 'reason-first',
          text: {
            es: 'Pedirle que piense paso a paso antes de escribir',
            en: 'Asking it to think step by step before it writes',
          },
          correct: false,
          why: {
            es: 'Los pasos ayudan cuando hay algo que calcular o comparar. Aquí los datos ya salen bien, y lo que falla es la forma.',
            en: 'Steps help when there is something to calculate or compare. Here the facts already come out right, and it is the pattern that fails.',
          },
        },
        {
          id: 'shorter-limit',
          text: {
            es: 'Bajar el máximo de tokens que puede tener cada código',
            en: 'Lowering the maximum number of tokens for each code',
          },
          correct: false,
          why: {
            es: 'Ese límite corta el texto cuando llega a cierto largo. Un código con los guiones mal puestos cabe igual.',
            en: 'That limit cuts the text when it reaches a certain length. A code with the dashes in the wrong place fits just as well.',
          },
        },
      ],
    },
    {
      id: 'practice-butterfly-sign',
      type: 'single',
      objective: 'recognize-constructs',
      prompt: {
        es: 'Un parque de mariposas escribe sus letreros con un modelo. Pide: «Explique por qué las mariposas toman sol. Use dos oraciones». El texto es correcto y tiene el largo que pidió, pero suena a libro de biología, y lo van a leer niños de 7 años. ¿Qué parte conviene agregar?',
        en: 'A butterfly park writes its signs with a model. It asks: “Explain why butterflies sit in the sun. Use two sentences.” The text is correct and as long as the park asked for, but it sounds like a biology book, and its readers are 7 years old. Which part should the park add?',
      },
      hint: {
        es: 'El dato y el largo están bien. Piense en cómo suena y en quién lee.',
        en: 'The facts and the length are fine. Think about how it sounds and who reads it.',
      },
      options: [
        {
          id: 'guide-for-children',
          text: {
            es: 'Un papel: «Usted es guía del parque y explica con palabras de todos los días»',
            en: 'A role: “You are a park guide who explains things in everyday words”',
          },
          correct: true,
          why: {
            es: 'De ahí salen las palabras y el tono. Si el parque crea un asistente, esa frase puede ir en el prompt del sistema y valer para todas las conversaciones.',
            en: 'The words and the tone follow from it. If the park builds an assistant, that sentence can go in the system prompt and hold for every conversation.',
          },
        },
        {
          id: 'shorter-format',
          text: {
            es: 'Un formato de salida: «Responda en una sola oración, en mayúsculas»',
            en: 'An output format: “Answer in a single sentence, in capital letters”',
          },
          correct: false,
          why: {
            es: 'El formato ya funcionaba. Una oración en mayúsculas puede ser igual de difícil para un niño.',
            en: 'The format was already working. One sentence in capital letters can be just as hard for a child.',
          },
        },
        {
          id: 'show-reasoning',
          text: {
            es: 'Unos pasos: «Antes de responder, escriba cómo llegó a la explicación»',
            en: 'Some steps: “Before you answer, write how you reached the explanation”',
          },
          correct: false,
          why: {
            es: 'La explicación ya es correcta. Los pasos alargarían el letrero con las mismas palabras de libro.',
            en: 'The explanation is already correct. The steps would make the sign longer, with the same textbook words.',
          },
        },
        {
          id: 'rule-out-insects',
          text: {
            es: 'Un prompt negativo: «No mencione otros insectos del parque»',
            en: 'A negative prompt: “Do not mention other insects in the park”',
          },
          correct: false,
          why: {
            es: 'Sirve para quitar algo que sobra, y aquí nadie mencionó otros insectos. El tono seguiría igual.',
            en: 'It is for removing something that shouldn’t be there, and nobody mentioned other insects. The tone would stay the same.',
          },
        },
      ],
    },
    {
      id: 'practice-tasks-with-steps',
      type: 'multiple',
      objective: 'choose-technique',
      prompt: {
        es: 'Una huerta que reparte canastas de verduras usa un modelo para cinco tareas. ¿En qué dos le conviene más pedir los pasos antes de la respuesta? Elija dos.',
        en: 'A farm that delivers vegetable baskets uses a model for five tasks. For which two does it help most to ask for the steps before the answer? Choose two.',
      },
      hint: {
        es: 'Busque las tareas que tienen un resultado intermedio.',
        en: 'Look for the tasks that have an intermediate result.',
      },
      options: [
        {
          id: 'count-trips',
          text: {
            es: 'Calcular cuántos viajes de 40 canastas hacen falta para repartir 130',
            en: 'Working out how many trips of 40 baskets it takes to deliver 130',
          },
          correct: true,
          why: {
            es: 'Tres viajes llevan 120 canastas y quedan 10, así que son cuatro. Una respuesta directa puede decir tres. Con los pasos se ven las canastas que sobran.',
            en: 'Three trips carry 120 baskets and leave 10, so it takes four. A direct answer may say three. Writing the steps shows the baskets left over.',
          },
        },
        {
          id: 'compare-rates',
          text: {
            es: 'Comparar un transporte que cobra por km con otro que cobra por hora',
            en: 'Comparing a carrier that charges by the km with one that charges by the hour',
          },
          correct: true,
          why: {
            es: 'Hay que calcular dos totales antes de comparar. Una respuesta directa puede elegir el precio que parece más bajo.',
            en: 'Two totals have to be worked out before comparing. A direct answer may pick the rate that looks lower.',
          },
        },
        {
          id: 'translate-notice',
          text: {
            es: 'Traducir al inglés el aviso «Su canasta llega el martes por la mañana»',
            en: 'Translating the notice “Your basket arrives on Tuesday morning” into Spanish',
          },
          correct: false,
          why: {
            es: 'La traducción sale de una vez. Los pasos agregarían tokens de salida que nadie va a leer.',
            en: 'The translation comes out in one go. Steps would add output tokens that nobody is going to read.',
          },
        },
        {
          id: 'greet-customers',
          text: {
            es: 'Escribir un saludo corto y alegre para los clientes nuevos de este mes',
            en: 'Writing a short, cheerful greeting for this month’s new customers',
          },
          correct: false,
          why: {
            es: 'No hay nada que calcular ni comparar. Si el tono no gusta, ayudan más un papel o un ejemplo.',
            en: 'There is nothing to calculate or compare. If the tone is off, a role or an example would help more.',
          },
        },
        {
          id: 'spot-language',
          text: {
            es: 'Decir si el correo de un cliente está escrito en español o en portugués',
            en: 'Saying whether a customer’s email is written in Spanish or in Portuguese',
          },
          correct: false,
          why: {
            es: 'Es una etiqueta directa, como «¿Abren los sábados?» en el taller. Antes de agregar pasos, corra unos casos sin ellos.',
            en: 'It is a direct label, like “Are you open on Saturdays?” in the workshop. Before adding steps, run a few cases without them.',
          },
        },
      ],
    },
    {
      id: 'practice-keep-or-drop',
      type: 'single',
      objective: 'find-the-change-that-helps',
      prompt: {
        es: 'Nicanor corre los mismos diez mensajes con cuatro versiones de su prompt. Con la instrucción sola pasan 5. Si agrega un papel, pasan los mismos 5. Si agrega cuatro ejemplos, pasan 9. Con los ejemplos y el papel, los mismos 9. ¿Con cuál conviene quedarse?',
        en: 'Nicanor runs the same ten messages with four versions of his prompt. With the instruction alone, 5 pass. When he adds a role, the same 5 pass. When he adds four examples, 9 pass. With the examples and the role, the same 9. Which one should he keep?',
      },
      hint: {
        es: 'Compare cada versión con la misma versión sin esa parte.',
        en: 'Compare each version with the same version without that part.',
      },
      options: [
        {
          id: 'examples-without-role',
          text: {
            es: 'La que lleva solo los ejemplos, porque el papel no arregló nada',
            en: 'The one with only the examples, because the role fixed nothing',
          },
          correct: true,
          why: {
            es: 'Los ejemplos arreglaron cuatro mensajes. Cada parte gasta tokens en todas las solicitudes, así que conviene quitar la que no mejora nada.',
            en: 'The examples fixed four messages. Every part uses tokens in every request, so it makes sense to drop the one that improves nothing.',
          },
        },
        {
          id: 'most-complete',
          text: {
            es: 'La que lleva los ejemplos y el papel, porque es la más completa',
            en: 'The one with the examples and the role, because it is the most complete',
          },
          correct: false,
          why: {
            es: 'Pasa los mismos 9 mensajes y gasta más tokens. Más texto no es mejor si los resultados no cambian.',
            en: 'It passes the same 9 messages and uses more tokens. More text isn’t better when the results don’t change.',
          },
        },
        {
          id: 'role-only',
          text: {
            es: 'La que lleva solo el papel, porque es más corto que los ejemplos',
            en: 'The one with only the role, because it is shorter than the examples',
          },
          correct: false,
          why: {
            es: 'Es corto, pero falla los mismos cinco mensajes que la instrucción sola. Gasta tokens sin arreglar nada.',
            en: 'It is short, but it fails the same five messages as the instruction alone. It uses tokens without fixing anything.',
          },
        },
        {
          id: 'cheapest',
          text: {
            es: 'La que no lleva ninguno de los dos, porque gasta menos tokens',
            en: 'The one with neither of them, because it uses the fewest tokens',
          },
          correct: false,
          why: {
            es: 'Es la más barata y falla la mitad de los mensajes. Alguien tendría que corregirlos a mano, y ese trabajo también cuesta.',
            en: 'It is the cheapest and it fails half the messages. Someone would have to correct them by hand, and that work costs money too.',
          },
        },
      ],
    },
    {
      id: 'practice-six-requirements',
      type: 'single',
      objective: 'recognize-constructs',
      prompt: {
        es: 'Para pedir el aviso de un concierto, una sala de música escribe una sola oración de 70 palabras con seis requisitos. En cada intento el modelo olvida uno distinto: un día el precio, otro la puerta de entrada. Todos los datos están en el prompt y los seis requisitos hacen falta. ¿Qué conviene probar primero?',
        en: 'To ask for a concert announcement, a music hall writes one 70-word sentence with six requirements in it. Each time, the model forgets a different one: one day the price, another day which door to use. All the facts are in the prompt, and all six requirements are needed. What should the hall try first?',
      },
      hint: {
        es: 'Piense cómo le daría por escrito seis encargos a alguien.',
        en: 'Think about how you would write down six errands for someone.',
      },
      options: [
        {
          id: 'separate-notes',
          text: {
            es: 'Escribir cada requisito en una nota corta y separada',
            en: 'Writing each requirement as a short, separate note',
          },
          correct: true,
          why: {
            es: 'Los seis quedan a la vista, y la sala puede revisar el aviso contra la lista. En la guía del examen, esa práctica aparece como «uso de varios comentarios».',
            en: 'All six are in plain view, and the hall can check the announcement against the list. In the exam guide, this practice appears as “using multiple comments”.',
          },
        },
        {
          id: 'drop-three',
          text: {
            es: 'Quitar los tres requisitos que el modelo olvida más',
            en: 'Removing the three requirements the model forgets most',
          },
          correct: false,
          why: {
            es: 'La oración sería más corta y el aviso saldría incompleto todas las veces. Los seis requisitos hacen falta.',
            en: 'The sentence would be shorter, and the announcement would be incomplete every time. All six requirements are needed.',
          },
        },
        {
          id: 'ask-why',
          text: {
            es: 'Preguntarle al modelo por qué olvidó el requisito de hoy',
            en: 'Asking the model why it forgot today’s requirement',
          },
          correct: false,
          why: {
            es: 'El modelo escribiría una razón que suena bien, y el próximo aviso partiría de la misma oración enredada.',
            en: 'The model would write a reason that sounds good, and the next announcement would start from the same tangled sentence.',
          },
        },
        {
          id: 'example-of-another',
          text: {
            es: 'Cambiar los datos por el aviso de otro concierto, como ejemplo',
            en: 'Replacing the facts with another concert’s announcement, as an example',
          },
          correct: false,
          why: {
            es: 'Un ejemplo puede mostrar la forma, pero sin los datos nuevos el modelo copiaría el precio y la puerta del otro concierto.',
            en: 'An example can show the layout, but without the new facts the model would copy the price and the door of the other concert.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-hidden-urgency',
      type: 'single',
      objective: 'find-the-change-that-helps',
      prompt: {
        es: 'Una cerrajería separa con un modelo los mensajes urgentes. El prompt falla con los que no dicen «urgente», como «Dejé la comida en el fuego y estoy afuera». Cuando le piden los pasos, el modelo escribe «No menciona urgencia» y falla otra vez. ¿Qué cambio conviene probar?',
        en: 'A locksmith uses a model to pick out urgent messages. The prompt fails on the ones that don’t say “urgent”, such as “I left food on the stove and I’m outside.” When asked for the steps, the model writes “It doesn’t mention urgency” and fails again. Which change should it try next?',
      },
      options: [
        {
          id: 'implied-urgency',
          text: {
            es: 'Agregar mensajes que muestren urgencia sin nombrarla, ya etiquetados',
            en: 'Adding messages that show urgency without naming it, already labeled',
          },
          correct: true,
          why: {
            es: 'El modelo busca la palabra, y unos ejemplos resueltos le muestran qué cuenta como urgente. Es más corto que describir todas las emergencias posibles.',
            en: 'The model is looking for the word, and a few worked examples show it what counts as urgent. That is shorter than describing every possible emergency.',
          },
        },
        {
          id: 'named-urgency',
          text: {
            es: 'Agregar mensajes que digan la palabra «urgente», ya etiquetados',
            en: 'Adding messages that contain the word “urgent”, already labeled',
          },
          correct: false,
          why: {
            es: 'Esos mensajes ya salían bien. Los ejemplos tienen que parecerse a los casos que fallan.',
            en: 'Those messages were already coming out right. The examples have to look like the cases that fail.',
          },
        },
        {
          id: 'more-steps',
          text: {
            es: 'Pedir que escriba más pasos y que revise dos veces cada palabra',
            en: 'Asking it to write more steps and check every word twice',
          },
          correct: false,
          why: {
            es: 'Los pasos ya mostraron el problema: el modelo busca una palabra que no está. Revisar dos veces daría el mismo resultado.',
            en: 'The steps already showed the problem: the model is looking for a word that isn’t there. Checking twice would give the same result.',
          },
        },
        {
          id: 'attentive-role',
          text: {
            es: 'Darle el papel de un operador de emergencias muy atento y rápido',
            en: 'Giving it the role of a fast and very attentive emergency operator',
          },
          correct: false,
          why: {
            es: 'El papel no dice qué mensajes son urgentes para una cerrajería. Se puede probar, pero no responde a lo que muestran los casos que fallan.',
            en: 'The role doesn’t say which messages are urgent for a locksmith. It can be tested, but it doesn’t answer what the failing cases show.',
          },
        },
      ],
    },
    {
      id: 'quiz-examples-effects',
      type: 'multiple',
      objective: 'choose-technique',
      prompt: {
        es: 'Un coro agrega cinco ejemplos al prompt con el que un modelo clasifica los correos de sus integrantes. ¿Qué dos cosas puede esperar? Elija dos.',
        en: 'A choir adds five examples to the prompt a model uses to classify its members’ emails. Which two things can it expect? Choose two.',
      },
      options: [
        {
          id: 'more-input',
          text: {
            es: 'Cada correo gastará más tokens de entrada que antes.',
            en: 'Each email will use more input tokens than before.',
          },
          correct: true,
          why: {
            es: 'Los cinco ejemplos van en todas las solicitudes, también cuando el correo tiene tres palabras.',
            en: 'The five examples go in every request, even when the email is three words long.',
          },
        },
        {
          id: 'follows-in-request',
          text: {
            es: 'El modelo podrá seguir el patrón en cada solicitud que los lleve.',
            en: 'The model will be able to follow the pattern in each request that carries them.',
          },
          correct: true,
          why: {
            es: 'Eso es el aprendizaje en contexto: el patrón está a la vista cuando el modelo responde. El coro tiene que correr sus casos para ver si alcanza.',
            en: 'That is in-context learning: the pattern is in view when the model answers. The choir has to run its cases to see whether it is enough.',
          },
        },
        {
          id: 'trained-for-choir',
          text: {
            es: 'El modelo quedará entrenado para los correos del coro.',
            en: 'The model will be trained on the choir’s emails.',
          },
          correct: false,
          why: {
            es: 'Entrenar cambia el modelo, y un prompt lo deja igual. La guía en español habla de «ejemplos de entrenamiento», pero van en el prompt.',
            en: 'Training changes the model, and a prompt leaves it as it was. The Spanish guide says “ejemplos de entrenamiento”, but the examples go in the prompt.',
          },
        },
        {
          id: 'remove-next-week',
          text: {
            es: 'Los ejemplos se podrán quitar después de la primera semana.',
            en: 'The examples can be removed after the first week.',
          },
          correct: false,
          why: {
            es: 'El modelo no los recuerda de una solicitud a otra. Sin ellos, el prompt vuelve a tener solo la instrucción.',
            en: 'The model doesn’t remember them from one request to the next. Without them, the prompt is back to the instruction alone.',
          },
        },
        {
          id: 'no-more-checks',
          text: {
            es: 'Ya nadie tendrá que revisar las etiquetas del modelo.',
            en: 'Nobody will have to check the model’s labels anymore.',
          },
          correct: false,
          why: {
            es: 'Los ejemplos pueden reducir los errores, pero no los eliminan. Puede llegar un correo que no se parezca a ninguno de los cinco.',
            en: 'Examples can reduce mistakes but don’t remove them. An email unlike any of the five may arrive.',
          },
        },
      ],
    },
    {
      id: 'quiz-pick-the-examples',
      type: 'single',
      objective: 'choose-technique',
      prompt: {
        es: 'Un observatorio clasifica las preguntas de sus visitantes en horarios, cielo y accesibilidad. Las preguntas reales suelen ser largas y traen faltas de ortografía. ¿Qué tres ejemplos conviene poner en el prompt?',
        en: 'An observatory classifies its visitors’ questions as opening hours, sky or accessibility. Real questions tend to be long and have spelling mistakes. Which three examples should it put in the prompt?',
      },
      options: [
        {
          id: 'one-of-each-real',
          text: {
            es: 'Tres preguntas reales, una de cada tipo, con la etiqueta revisada',
            en: 'Three real questions, one of each kind, with the label checked',
          },
          correct: true,
          why: {
            es: 'Son variadas, correctas y tan difíciles como las que van a llegar. Antes conviene quitarles los nombres y los teléfonos.',
            en: 'They are varied, correct and as hard as the ones that will arrive. Names and phone numbers should be taken out first.',
          },
        },
        {
          id: 'most-common-kind',
          text: {
            es: 'Tres preguntas reales sobre horarios, que es lo que más preguntan',
            en: 'Three real questions about opening hours, the most common kind',
          },
          correct: false,
          why: {
            es: 'El modelo no vería ningún ejemplo de cielo ni de accesibilidad, y podría poner «horarios» de más. Los ejemplos deben cubrir los tres tipos.',
            en: 'The model would see no example of sky or accessibility, and it might use “opening hours” too often. The examples should cover all three kinds.',
          },
        },
        {
          id: 'short-and-perfect',
          text: {
            es: 'Tres preguntas cortas y sin faltas, escritas para el prompt, una de cada tipo',
            en: 'Three short questions with perfect spelling, one of each kind, written for the prompt',
          },
          correct: false,
          why: {
            es: 'Cubren los tres tipos, pero son más fáciles que las reales. AWS aconseja, para sus modelos Nova 2, que los ejemplos tengan la dificultad de la tarea.[^prompting-provide-examples]',
            en: 'They cover the three kinds, but they are easier than the real ones. For its Nova 2 models, AWS advises examples as difficult as the task itself.[^prompting-provide-examples]',
          },
        },
        {
          id: 'model-labeled',
          text: {
            es: 'Tres preguntas reales, una de cada tipo, con la etiqueta que les puso el modelo',
            en: 'Three real questions, one of each kind, with the label the model gave them',
          },
          correct: false,
          why: {
            es: 'Nadie revisó esas etiquetas. Si una está mal, el prompt le mostraría al modelo su propio error como si fuera la respuesta correcta.',
            en: 'Nobody checked those labels. If one is wrong, the prompt would show the model its own mistake as the right answer.',
          },
        },
      ],
    },
    {
      id: 'quiz-cave-tours',
      type: 'single',
      objective: 'choose-technique',
      prompt: {
        es: 'Una empresa que lleva turistas a una cueva calcula con un modelo lo que paga cada grupo: 12 dólares por boleto, uno gratis por cada diez pagados y 80 por el guía. Una aplicación copia la última línea de la respuesta y espera ahí un número. Si el prompt pide solo el total, el modelo se equivoca a menudo. ¿Qué conviene probar?',
        en: 'A company that runs cave tours uses a model to work out what each group pays: $12 per ticket, one free for every ten paid, and $80 for the guide. An app copies the last line of the answer and expects a number there. When the prompt asks only for the total, the model often gets it wrong. What should the company try?',
      },
      options: [
        {
          id: 'steps-then-total',
          text: {
            es: 'Pedir la cuenta paso a paso y dejar la última línea solo para el total',
            en: 'Asking for the steps, with the total alone on the last line',
          },
          correct: true,
          why: {
            es: 'El modelo resuelve los boletos, los gratis y el guía por separado, y la aplicación recibe su número. Si la regla no cambia, una fórmula en la aplicación haría la cuenta igual todas las veces.',
            en: 'The model works out the tickets, the free ones and the guide separately, and the app gets its number. If the rule never changes, a formula in the app would work it out the same way every time.',
          },
        },
        {
          id: 'steps-in-paragraph',
          text: {
            es: 'Pedir la cuenta paso a paso, contada en un solo párrafo',
            en: 'Asking for the steps, told in a single paragraph',
          },
          correct: false,
          why: {
            es: 'La cuenta puede salir mejor, pero la última línea sería un párrafo entero. La aplicación no encontraría su número.',
            en: 'The calculation may come out better, but the last line would be a whole paragraph. The app wouldn’t find its number.',
          },
        },
        {
          id: 'no-explanations',
          text: {
            es: 'Pedir solo el total en la última línea, «sin explicaciones y sin errores»',
            en: 'Asking for only the total on the last line, “with no explanations and no mistakes”',
          },
          correct: false,
          why: {
            es: 'Es casi el prompt que ya falla. Pedir que no haya errores no le da al modelo dónde resolver cada parte.',
            en: 'That is almost the prompt that already fails. Asking for no mistakes gives the model nowhere to work out each part.',
          },
        },
        {
          id: 'accountant-role',
          text: {
            es: 'Darle el papel de contador con muchos años de experiencia',
            en: 'Giving it the role of an accountant with many years of experience',
          },
          correct: false,
          why: {
            es: 'Ese papel no explica la regla de los boletos ni pide los pasos. El modelo seguiría dando el total de una sola vez.',
            en: 'That role doesn’t explain the ticket rule or ask for the steps. The model would still give the total all at once.',
          },
        },
      ],
    },
    {
      id: 'quiz-neat-steps',
      type: 'single',
      objective: 'choose-technique',
      prompt: {
        es: 'Una vidriería le pide a un modelo los pasos de cada cálculo. Hoy lee cuatro líneas ordenadas y, al final, «18 metros cuadrados». ¿Qué le aportan esas líneas?',
        en: 'A glass shop asks a model for the steps of every calculation. Today it reads four tidy lines and, at the end, “18 square meters”. What do those lines give the shop?',
      },
      options: [
        {
          id: 'can-check',
          text: {
            es: 'La posibilidad de revisar la cuenta antes de cortar el vidrio.',
            en: 'A way to check the calculation before cutting the glass.',
          },
          correct: true,
          why: {
            es: 'Alguien puede comparar cada línea con las medidas del cliente y ver dónde está el error, si lo hay. Con solo «18» tendría que empezar de cero.',
            en: 'Someone can compare each line with the customer’s measurements and see where the mistake is, if there is one. With only “18”, they would have to start from scratch.',
          },
        },
        {
          id: 'proof',
          text: {
            es: 'La garantía de que la cuenta es correcta, porque nada quedó oculto.',
            en: 'Proof that the calculation is right, because nothing was hidden.',
          },
          correct: false,
          why: {
            es: 'Un paso puede estar mal y leerse igual de bien que los demás. Los pasos escritos no garantizan un resultado correcto.',
            en: 'A step can be wrong and read just as well as the others. Written steps don’t guarantee a right result.',
          },
        },
        {
          id: 'calculator',
          text: {
            es: 'La señal de que el modelo usó una calculadora en cada paso.',
            en: 'A sign that the model used a calculator for each step.',
          },
          correct: false,
          why: {
            es: 'El modelo escribió esas líneas como escribe cualquier texto. Para que use una calculadora, la aplicación tendría que dársela como herramienta.',
            en: 'The model wrote those lines the way it writes any text. For it to use a calculator, the app would have to give it one as a tool.',
          },
        },
        {
          id: 'same-tomorrow',
          text: {
            es: 'La seguridad de que mañana la misma pregunta dará 18.',
            en: 'The certainty that the same question will give 18 tomorrow.',
          },
          correct: false,
          why: {
            es: 'El mismo prompt puede dar respuestas distintas, con pasos o sin ellos. Por eso conviene correr los casos más de una vez.',
            en: 'The same prompt can give different answers, with or without steps. That is why it helps to run your cases more than once.',
          },
        },
      ],
    },
    {
      id: 'quiz-same-messages',
      type: 'single',
      objective: 'find-the-change-that-helps',
      prompt: {
        es: 'Una ludoteca corre su prompt con cinco mensajes y pasan tres. Agrega los dos que fallaron como ejemplos, con la etiqueta correcta, y corre otra vez los cinco. Ahora pasan todos. ¿Qué conviene hacer antes de usarlo con las familias?',
        en: 'A toy library runs its prompt on five messages and three pass. It adds the two that failed as examples, with the right label, and runs the five again. Now they all pass. What should it do before using the prompt with families?',
      },
      options: [
        {
          id: 'unseen-messages',
          text: {
            es: 'Correrlo con otros mensajes que no estén en el prompt',
            en: 'Running it on other messages that are not in the prompt',
          },
          correct: true,
          why: {
            es: 'El modelo tenía a la vista la respuesta de los dos que fallaban. Solo unos mensajes nuevos muestran si los ejemplos ayudan cuando el modelo no tiene nada que copiar.',
            en: 'The model had the answer to the two failing messages in view. Only new messages show whether the examples help when it has nothing to copy.',
          },
        },
        {
          id: 'use-it-now',
          text: {
            es: 'Empezar a usarlo, porque cinco de cinco es el mejor resultado',
            en: 'Starting to use it, because five out of five is the best result',
          },
          correct: false,
          why: {
            es: 'Dos de esos cinco aciertos podrían ser una copia. El resultado no dice cómo responderá a lo que escriban las familias.',
            en: 'Two of those five could just be copied. The result doesn’t say how it will answer what families write.',
          },
        },
        {
          id: 'repeat-the-five',
          text: {
            es: 'Correr los mismos cinco varias veces más, para confirmarlo',
            en: 'Running the same five several more times, to confirm it',
          },
          correct: false,
          why: {
            es: 'Repetirlos muestra si las respuestas varían. Los dos mensajes que fallaban seguirían con su respuesta escrita en el prompt.',
            en: 'Repeating them shows whether the answers vary. The two that failed would still have their answer written in the prompt.',
          },
        },
        {
          id: 'add-the-rest',
          text: {
            es: 'Agregar como ejemplos los otros tres mensajes del grupo',
            en: 'Adding the other three messages in the group as examples',
          },
          correct: false,
          why: {
            es: 'Esos tres ya pasaban sin ayuda. El prompt sería más largo, y no quedaría ningún mensaje para comprobarlo.',
            en: 'Those three already passed without help. The prompt would be longer, and no message would be left to check it with.',
          },
        },
      ],
    },
    {
      id: 'quiz-tea-label',
      type: 'multiple',
      objective: 'recognize-constructs',
      prompt: {
        es: 'Una tienda de té prepara un prompt con cinco frases. ¿Cuáles son el papel y el formato de salida? Elija dos.',
        en: 'A tea shop prepares a prompt with five sentences. Which ones are the role and the output format? Choose two.',
      },
      options: [
        {
          id: 'role-sentence',
          text: {
            es: '«Usted atiende una casa de té y trata a cada cliente como a un vecino»',
            en: '“You run a tea house and treat every customer like a neighbor”',
          },
          correct: true,
          why: {
            es: 'Es el papel. Dice quién responde y con qué tono.',
            en: 'This is the role. It says who is answering and in what tone.',
          },
        },
        {
          id: 'format-sentence',
          text: {
            es: '«Entregue una lista de tres renglones, con el sabor en el primero»',
            en: '“Give a list of three lines, with the flavor on the first one”',
          },
          correct: true,
          why: {
            es: 'Es el formato de salida. Dice cuánto debe medir la respuesta y en qué orden va.',
            en: 'This is the output format. It says how long the answer should be and in what order.',
          },
        },
        {
          id: 'instruction-sentence',
          text: {
            es: '«Describa este té para alguien que nunca lo ha probado»',
            en: '“Describe this tea for someone who has never tried it”',
          },
          correct: false,
          why: {
            es: 'Es la instrucción, la parte que dice qué hacer. Menciona a un lector, pero no dice quién habla.',
            en: 'This is the instruction, the part that says what to do. It mentions a reader, but not who is speaking.',
          },
        },
        {
          id: 'input-sentence',
          text: {
            es: '«El té lleva menta, cáscara de naranja y un poco de canela»',
            en: '“The tea has mint, orange peel and a little cinnamon”',
          },
          correct: false,
          why: {
            es: 'Son los datos con los que el modelo trabaja. Sin ellos, inventaría los ingredientes.',
            en: 'These are the facts the model works with. Without them, it would make up the ingredients.',
          },
        },
        {
          id: 'negative-sentence',
          text: {
            es: '«No prometa que el té cura ni que previene enfermedades»',
            en: '“Do not promise that the tea cures or prevents illness”',
          },
          correct: false,
          why: {
            es: 'Es un prompt negativo, porque dice qué no debe aparecer. En un modelo de texto va dentro del prompt.',
            en: 'This is a negative prompt, because it says what must not appear. With a text model, it goes inside the prompt.',
          },
        },
      ],
    },
    {
      id: 'quiz-aquarium-tone',
      type: 'single',
      objective: 'recognize-constructs',
      prompt: {
        es: 'Una tienda de acuarios crea un asistente. Quiere que en todas las conversaciones trate a la gente con paciencia, como a quien compra su primer pez. ¿Dónde conviene escribir ese papel?',
        en: 'An aquarium shop is building an assistant. It wants every customer, in every conversation, to get the patience you would show someone buying their first fish. Where should it write that role?',
      },
      options: [
        {
          id: 'system-prompt',
          text: {
            es: 'En el prompt del sistema, junto a las demás instrucciones de la tienda',
            en: 'In the system prompt, next to the shop’s other instructions',
          },
          correct: true,
          why: {
            es: 'La tienda lo escribe una vez, y la aplicación lo pone antes de cada conversación. El cliente no tiene que pedir que lo traten con paciencia.',
            en: 'The shop writes it once, and the application puts it before every conversation. The customer doesn’t have to ask for patience.',
          },
        },
        {
          id: 'customer-message',
          text: {
            es: 'En el primer mensaje, para que cada cliente lo escriba con sus palabras',
            en: 'In the first message, so that each customer writes it in their own words',
          },
          correct: false,
          why: {
            es: 'Cada persona pediría un trato distinto, y muchas no escribirían nada. La tienda perdería el tono que quiere.',
            en: 'Each person would ask for something different, and many would write nothing. The shop would lose the tone it wants.',
          },
        },
        {
          id: 'negative-prompt',
          text: {
            es: 'En un prompt negativo, junto a las cosas que no deben aparecer',
            en: 'In a negative prompt, next to the things that must not appear',
          },
          correct: false,
          why: {
            es: 'El papel describe lo que la tienda sí quiere. Un prompt negativo serviría para algo como «No use nombres en latín».',
            en: 'The role describes what the shop does want. A negative prompt would be for something like “Don’t use Latin names.”',
          },
        },
        {
          id: 'maximum-setting',
          text: {
            es: 'En el máximo de tokens de salida, para que no responda con prisa',
            en: 'In the maximum number of output tokens, so that it doesn’t rush',
          },
          correct: false,
          why: {
            es: 'Ese parámetro es un número que limita el largo. No contiene texto y no cambia el tono.',
            en: 'That setting is a number that limits the length. It holds no text and doesn’t change the tone.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-shots',
      front: {
        es: '¿Qué diferencia hay entre zero-shot, single-shot y few-shot?',
        en: 'What is the difference between zero-shot, single-shot and few-shot?',
      },
      back: {
        es: 'Los ejemplos resueltos que lleva el prompt: ninguno, uno o unos pocos. El mensaje nuevo no se cuenta.',
        en: 'The number of worked examples in the prompt: none, one or a few. The new message doesn’t count.',
      },
    },
    {
      id: 'card-in-context',
      front: {
        es: '¿Qué aprende un modelo con los ejemplos de un prompt?',
        en: 'What does a model learn from the examples in a prompt?',
      },
      back: {
        es: 'Nada para la próxima vez. Los sigue en esa solicitud y no los recuerda en la siguiente.',
        en: 'Nothing for the next time. It follows them in that request and doesn’t remember them in the next one.',
      },
    },
    {
      id: 'card-good-examples',
      front: {
        es: '¿Cómo se eligen buenos ejemplos para un prompt?',
        en: 'How do you choose good examples for a prompt?',
      },
      back: {
        es: 'Variados, con la respuesta correcta y tan difíciles como los mensajes reales. No repita los casos con los que comprueba el prompt.',
        en: 'Varied, with the right answer and as hard as the real messages. Don’t reuse the cases you check the prompt with.',
      },
    },
    {
      id: 'card-chain-of-thought',
      front: {
        es: '¿Cuándo conviene la cadena de pensamiento?',
        en: 'When does chain of thought help?',
      },
      back: {
        es: 'Cuando hay que calcular, comparar o cumplir varias condiciones. Para una etiqueta directa suele bastar la instrucción.',
        en: 'When there is something to calculate, compare or check against several conditions. For a direct label, the instruction is often enough.',
      },
    },
    {
      id: 'card-steps-and-truth',
      front: {
        es: 'El modelo mostró todos sus pasos. ¿La respuesta es correcta?',
        en: 'The model showed all its steps. Is the answer right?',
      },
      back: {
        es: 'No se sabe hasta revisarlos. Un paso puede estar mal, aunque la cuenta se vea ordenada.',
        en: 'You don’t know until you check them. A step can be wrong even when the calculation looks tidy.',
      },
    },
    {
      id: 'card-role',
      front: {
        es: '¿Qué hace el papel en un prompt y dónde puede ir?',
        en: 'What does the role do in a prompt, and where can it go?',
      },
      back: {
        es: 'Dice quién responde y con qué tono. En una aplicación puede ir en el prompt del sistema.',
        en: 'It says who is answering and in what tone. In an application, it can go in the system prompt.',
      },
    },
    {
      id: 'card-multiple-comments',
      front: {
        es: 'Su solicitud tiene seis requisitos. ¿Cómo conviene escribirlos?',
        en: 'Your request has six requirements. How should you write them?',
      },
      back: {
        es: 'Cada uno en una nota corta y separada. En la guía del examen aparece como «uso de varios comentarios».',
        en: 'Each one as a short, separate note. In the exam guide it appears as “using multiple comments”.',
      },
    },
    {
      id: 'card-negative-in-images',
      front: {
        es: 'Un modelo de imágenes tiene campo para el prompt negativo. ¿Qué escribe ahí si no quiere sillas?',
        en: 'An image model has a field for the negative prompt. What do you write there if you don’t want chairs?',
      },
      back: {
        es: 'Solo «sillas». Escribir «sin sillas» puede confundir al modelo.',
        en: 'Only “chairs”. Writing “no chairs” can confuse the model.',
      },
    },
  ],
}
