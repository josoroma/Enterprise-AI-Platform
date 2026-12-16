import type { Lesson } from '@/lib/content/schema'

export const EVALUATING_APPLICATIONS: Lesson = {
  id: 'evaluating-applications',
  title: {
    es: 'Una aplicación se evalúa por lo que logra',
    en: 'An application is judged by what it gets done',
  },
  summary: {
    es: 'Un asistente nuevo cuesta la mitad por conversación, y las recepcionistas de tres salones de belleza trabajan más que antes. ¿Qué medidas muestran si una aplicación hace su trabajo, cómo se encuentra el paso que falla y qué hay que vigilar después de publicarla?',
    en: 'A new assistant costs half as much per conversation, and the receptionists at three hair salons are busier than before. Which measures show whether an application does its job, how do you find the step that fails, and what should you watch once it is live?',
  },
  minutes: 32,
  reviewed: '2026-12-15',
  objectives: [
    {
      id: 'link-goal-and-metric',
      text: {
        es: 'Relacionar un objetivo del negocio con una medida de la aplicación.',
        en: 'Link a business goal to a measure of the application.',
      },
      tasks: ['3.4'],
      sections: ['goal-first', 'three-numbers'],
    },
    {
      id: 'compare-versions',
      text: {
        es: 'Comparar dos versiones con la tasa de tareas completadas, la satisfacción y el costo por interacción.',
        en: 'Compare two versions using task completion rate, satisfaction and cost per interaction.',
      },
      tasks: ['3.4'],
      sections: ['cheaper-or-better', 'three-numbers'],
    },
    {
      id: 'locate-failure',
      text: {
        es: 'Encontrar qué falló: la búsqueda, la respuesta, la herramienta, sus datos o un paso del flujo de trabajo.',
        en: 'Find what failed: the search, the answer, the tool, its data or a step of the workflow.',
      },
      tasks: ['3.4'],
      sections: ['where-it-broke', 'part-by-part'],
    },
    {
      id: 'plan-evaluation',
      text: {
        es: 'Decidir qué evaluar antes de publicar y qué vigilar después.',
        en: 'Decide what to evaluate before launch and what to watch afterward.',
      },
      tasks: ['3.4'],
      sections: ['before-and-after'],
    },
  ],
  sections: [
    {
      id: 'cheaper-or-better',
      title: {
        es: 'La versión más barata por conversación puede salir más cara',
        en: 'The version that costs less per conversation can cost more',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Shanice Campbell dirige las reservas de Blue Hibiscus, tres salones de belleza en Kingston, Jamaica. Un asistente de IA contesta las dudas de las clientas y reserva, cambia y cancela citas. Lo que el asistente deja a medias lo termina una recepcionista.',
            en: 'Shanice Campbell manages bookings for Blue Hibiscus, three hair salons in Kingston, Jamaica. An AI assistant answers customers’ questions and books, moves and cancels appointments. Whatever the assistant leaves half done, a receptionist finishes.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Su programador armó una versión nueva para gastar menos, con un modelo más barato e instrucciones más cortas. La versión A, la de siempre, cuesta 6 centavos por conversación, y la B cuesta 3. Durante un mes, el sistema reparte las conversaciones al azar entre las dos, y cada una recibe 1,000.',
            en: 'Her programmer built a new version to spend less, with a cheaper model and shorter instructions. Version A, the one they have always used, costs 6 cents per conversation, and version B costs 3. For a month, the system splits conversations between the two at random, and each one gets 1,000.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Al final del mes, el programador muestra que la B costó la mitad. Las recepcionistas cuentan que nunca habían hecho tantas llamadas. Shanice busca entonces otro dato: cuántas conversaciones terminaron, es decir, en cuántas la clienta consiguió lo que pedía sin que nadie tuviera que arreglar nada después.',
            en: 'At the end of the month, the programmer shows that B cost half as much. The receptionists say they have never made so many phone calls. So Shanice looks for another figure: how many conversations were finished, meaning that the customer got what she asked for and nobody had to fix anything afterward.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Mil conversaciones con cada versión, en dólares estadounidenses (números inventados)',
            en: 'A thousand conversations with each version, in US dollars (invented numbers)',
          },
          columns: [
            { es: 'Qué se cuenta', en: 'What is counted' },
            { es: 'Versión A', en: 'Version A' },
            { es: 'Versión B', en: 'Version B' },
          ],
          rows: [
            [
              { es: 'Conversaciones terminadas', en: 'Conversations finished' },
              { es: '820', en: '820' },
              { es: '640', en: '640' },
            ],
            [
              { es: 'Conversaciones sin terminar', en: 'Left unfinished' },
              { es: '180', en: '180' },
              { es: '360', en: '360' },
            ],
            [
              { es: 'Costo de la IA', en: 'Cost of the AI' },
              { es: '60', en: '60' },
              { es: '30', en: '30' },
            ],
            [
              {
                es: 'Recepcionistas, a 1.50 por cada una sin terminar',
                en: 'Receptionists, at 1.50 for each unfinished one',
              },
              { es: '270', en: '270' },
              { es: '540', en: '540' },
            ],
            [
              { es: '**Total**', en: '**Total**' },
              { es: '**330**', en: '**330**' },
              { es: '**570**', en: '**570**' },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'La versión B ahorra 30 dólares de IA y gasta 270 más en recepcionistas. El costo por conversación solo contaba la primera parte. La cuenta completa es la misma de la escuela de música, en la lección «El ahorro depende de los casos que la IA sí resuelve»: el intento, más la persona que termina lo que falta.',
            en: 'Version B saves $30 on AI and spends $270 more on receptionists. The cost per conversation only counted the first part. The full math is the same as the music school’s, in the lesson “Savings depend on the cases AI really solves”: the attempt, plus the person who finishes what is left.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-bowling-bookings',
            type: 'single',
            objective: 'compare-versions',
            prompt: {
              es: 'Brenda compara dos asistentes para las reservas de su bolera, con 1,000 conversaciones cada uno. El primero cuesta 20 dólares y termina 700. El segundo cuesta 120 y termina 750. Cada conversación sin terminar le cuesta 1 dólar del tiempo de un empleado. No hay otros costos. ¿Cuál le cuesta menos a Brenda?',
              en: 'Brenda compares two assistants for the bookings at her bowling alley, with 1,000 conversations each. The first costs $20 and finishes 700. The second costs $120 and finishes 750. Each unfinished conversation costs her $1 of an employee’s time. There are no other costs. Which one costs Brenda less?',
            },
            options: [
              {
                id: 'first-cheaper',
                text: {
                  es: 'El primero, porque la diferencia de precio es mayor que el trabajo que ahorra el otro.',
                  en: 'The first, because the difference in price is bigger than the work the other one saves.',
                },
                correct: true,
                why: {
                  es: 'El primero suma 20 + 300 = 320 dólares, y el segundo, 120 + 250 = 370. En Blue Hibiscus perdió la versión barata y aquí gana. Hay que hacer la cuenta con los números de cada negocio.',
                  en: 'The first adds up to 20 + 300 = $320, and the second to 120 + 250 = $370. At Blue Hibiscus the cheap version lost, and here it wins. You have to do the math with each business’s own numbers.',
                },
              },
              {
                id: 'second-finishes-more',
                text: {
                  es: 'El segundo, porque termina más conversaciones y le deja menos trabajo al empleado.',
                  en: 'The second, because it finishes more conversations and leaves the employee less work.',
                },
                correct: false,
                why: {
                  es: 'Le deja 50 conversaciones menos, que valen 50 dólares. Por ellas, Brenda pagaría 100 más.',
                  en: 'It leaves 50 fewer conversations, which are worth $50. Brenda would pay $100 more for them.',
                },
              },
              {
                id: 'same-employee',
                text: {
                  es: 'Los dos igual, porque una conversación sin terminar cuesta 1 dólar con cualquiera.',
                  en: 'Both the same, because an unfinished conversation costs $1 with either one.',
                },
                correct: false,
                why: {
                  es: 'Cada una cuesta lo mismo, pero el primero le deja 300 al empleado y el segundo, 250. También cambia lo que cobra cada asistente.',
                  en: 'Each one costs the same, but the first leaves the employee 300 and the second leaves 250. What each assistant charges is different too.',
                },
              },
              {
                id: 'needs-ratings',
                text: {
                  es: 'No se puede saber, porque falta la nota que les ponen los clientes.',
                  en: 'You can’t tell, because the ratings from customers are missing.',
                },
                correct: false,
                why: {
                  es: 'La satisfacción ayuda a elegir. Para saber cuál cuesta menos ya están todos los datos.',
                  en: 'Satisfaction helps you choose. To know which one costs less, you already have all the figures.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'three-numbers',
      title: {
        es: 'Tres números dicen si la aplicación sirve',
        en: 'Three numbers say whether the application works',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Desde ese día, Shanice sigue tres medidas, o métricas (metrics). En Blue Hibiscus, una interacción es una conversación entera, y en cada una la clienta pide una sola cosa, que es la tarea.',
            en: 'From that day on, Shanice follows three measures, or metrics (métricas). At Blue Hibiscus, an interaction is a whole conversation, and in each one the customer asks for one thing, which is the task.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Las tres medidas en Blue Hibiscus',
            en: 'The three measures at Blue Hibiscus',
          },
          columns: [
            { es: 'Medida', en: 'Measure' },
            { es: 'Cómo se calcula', en: 'How it is calculated' },
            { es: 'Qué no muestra', en: 'What it doesn’t show' },
          ],
          rows: [
            [
              {
                es: '[[task-completion-rate|Tasa de tareas completadas]] (task completion rate)',
                en: '[[task-completion-rate|Task completion rate]] (tasa de tareas completadas)',
              },
              {
                es: 'Tareas terminadas ÷ empezadas. A: 82%. B: 64%',
                en: 'Tasks finished ÷ started. A: 82%. B: 64%',
              },
              {
                es: 'Por qué fallaron las demás',
                en: 'Why the others failed',
              },
            ],
            [
              {
                es: '[[user-satisfaction|Satisfacción de los usuarios]] (user satisfaction)',
                en: '[[user-satisfaction|User satisfaction]] (satisfacción de los usuarios)',
              },
              {
                es: 'Promedio de las notas, de 1 a 5. A: 4.3. B: 4.5',
                en: 'Average of the ratings, from 1 to 5. A: 4.3. B: 4.5',
              },
              {
                es: 'Qué piensa quien no contestó',
                en: 'What people who didn’t answer think',
              },
            ],
            [
              {
                es: '[[cost-per-interaction|Costo por interacción]] (cost per interaction)',
                en: '[[cost-per-interaction|Cost per interaction]] (costo por interacción)',
              },
              {
                es: 'Gasto ÷ interacciones. Solo la IA, A: 0.06 dólares y B: 0.03. Con recepcionistas, A: 0.33 y B: 0.57',
                en: 'Spending ÷ interactions. AI only, A: $0.06 and B: $0.03. With receptionists, A: $0.33 and B: $0.57',
              },
              {
                es: 'El trabajo de las personas, si usted no lo suma',
                en: 'People’s work, if you don’t add it',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'La versión B termina menos tareas y saca mejor nota. Shanice mira quién contesta: la encuesta aparece al final del chat, y quien se cansó y llamó por teléfono no llegó a verla. De las 1,000 conversaciones de la B, solo 90 tienen nota.',
            en: 'Version B finishes fewer tasks and gets a better rating. Shanice looks at who answers: the survey comes up at the end of the chat, and anyone who gave up and called never got to see it. Of B’s 1,000 conversations, only 90 have a rating.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Por eso conviene leer las tres juntas. AWS da un consejo parecido: poner el costo por interacción al lado de medidas de valor, como las horas ahorradas y la satisfacción.[^gen-ai-lifecycle-operational-excellence-prod-value]',
            en: 'That is why it pays to read the three together. AWS gives similar advice: put cost per interaction next to measures of value, such as hours saved and satisfaction.[^gen-ai-lifecycle-operational-excellence-prod-value]',
          },
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'Cómo llama la guía a estas tres medidas',
            en: 'What the exam guide calls these three measures',
          },
          body: {
            es: 'La guía del examen las pone como ejemplo de «métricas de alineación de los objetivos empresariales» (business objective alignment metrics): medidas que dicen si la aplicación cumple lo que busca el negocio. La guía en español llama «tasa de finalización de las tareas» a la tasa de tareas completadas.[^aif-c01-domain-3][^aif-c01-domain-3-es]',
            en: 'The exam guide gives them as examples of “business objective alignment metrics”: measures that say whether the application does what the business is after. The Spanish guide calls task completion rate “tasa de finalización de las tareas”.[^aif-c01-domain-3][^aif-c01-domain-3-es]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-karate-survey',
            type: 'single',
            objective: 'compare-versions',
            prompt: {
              es: 'El asistente de la academia de karate de Cristóbal completa el 58% de las inscripciones. Antes, la encuesta les salía a todos. Este mes solo la ve quien termina de inscribirse. La satisfacción sube de 4.1 a 4.7, y la tasa de tareas completadas sigue en 58%. Nadie tocó el asistente. ¿Qué puede concluir Cristóbal?',
              en: 'The assistant at Cristóbal’s karate school completes 58% of sign-ups. The survey used to come up for everyone. This month only people who finish signing up see it. Satisfaction goes up from 4.1 to 4.7, and the task completion rate is still 58%. Nobody touched the assistant. What can Cristóbal conclude?',
            },
            options: [
              {
                id: 'other-people-answer',
                text: {
                  es: 'Cambió quién contesta la encuesta, y el asistente rinde igual que antes.',
                  en: 'Who answers the survey has changed, and the assistant does as well as before.',
                },
                correct: true,
                why: {
                  es: 'Quienes dejan la inscripción a medias ya no dan su nota. Para comparar la satisfacción de dos meses, la encuesta tiene que llegarle al mismo tipo de personas.',
                  en: 'People who leave the sign-up half done no longer give a rating. To compare the satisfaction of two months, the survey has to reach the same kind of people.',
                },
              },
              {
                id: 'assistant-improved',
                text: {
                  es: 'El asistente atiende mejor, porque la gente le pone una nota más alta.',
                  en: 'The assistant is doing better, because people give it a higher rating.',
                },
                correct: false,
                why: {
                  es: 'La nota subió sin que nadie cambiara el asistente. Las personas a las que les fue mal quedaron fuera de la encuesta.',
                  en: 'The rating went up without anyone changing the assistant. The people it went badly for were left out of the survey.',
                },
              },
              {
                id: 'rate-is-wrong',
                text: {
                  es: 'La tasa está mal medida, porque tenía que subir junto con la satisfacción.',
                  en: 'The rate was measured wrong, because it had to go up along with satisfaction.',
                },
                correct: false,
                why: {
                  es: 'Una cuenta inscripciones terminadas y la otra, opiniones. Cada una puede moverse por su lado.',
                  en: 'One counts finished sign-ups and the other counts opinions. Each can move without the other.',
                },
              },
              {
                id: 'costs-less',
                text: {
                  es: 'El asistente cuesta menos, porque los alumnos contentos preguntan menos.',
                  en: 'The assistant costs less, because happy students ask fewer questions.',
                },
                correct: false,
                why: {
                  es: 'El caso no da ningún dato de costos. Una nota más alta no dice cuánto se gastó en cada conversación.',
                  en: 'The case gives no cost figures. A higher rating doesn’t say how much was spent on each conversation.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'goal-first',
      title: {
        es: 'El objetivo del negocio se fija antes que la métrica',
        en: 'The business goal comes before the metric',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'El programador defiende la versión B con otros datos. Su modelo está entre los primeros de un ranking público, y sus respuestas tienen un buen ROUGE, la métrica que cuenta palabras iguales a las de un texto de referencia. Esos puntajes hablan del modelo y de lo que escribe. Ninguno dice si una clienta consiguió su cita.',
            en: 'The programmer defends version B with other figures. Its model is near the top of a public ranking, and its answers get a good ROUGE, the metric that counts words shared with a reference text. Those scores are about the model and what it writes. Neither one says whether a customer got her appointment.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Según AWS, seguir métricas técnicas que no se relacionan con el negocio es una falla frecuente en los proyectos de IA generativa.[^gen-ai-lifecycle-operational-excellence-dev-architecting] Shanice empieza por el otro extremo: escribe qué quiere el salón, en qué se notaría y, al final, qué hay que medir.',
            en: 'According to AWS, tracking technical metrics that have no link to the business is a common failure in generative AI projects.[^gen-ai-lifecycle-operational-excellence-dev-architecting] Shanice starts from the other end. She writes down what the salon wants, how it would show and, last of all, what has to be measured.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Del objetivo a la medida',
            en: 'From the goal to the measure',
          },
          columns: [
            { es: 'Qué quiere el salón', en: 'What the salon wants' },
            { es: 'En qué se notaría', en: 'How it would show' },
            { es: 'Qué se mide', en: 'What is measured' },
          ],
          rows: [
            [
              {
                es: 'Menos espera en el teléfono',
                en: 'Less waiting on the phone',
              },
              {
                es: 'Menos llamadas para pedir cita',
                en: 'Fewer calls to make an appointment',
              },
              {
                es: 'Tasa de tareas completadas del asistente',
                en: 'The assistant’s task completion rate',
              },
            ],
            [
              {
                es: 'Más [[productivity|productividad]] (productivity) en la recepción',
                en: 'More [[productivity|productivity]] (productividad) at the front desk',
              },
              {
                es: 'Más clientas atendidas en las mismas horas',
                en: 'More customers served in the same hours',
              },
              {
                es: 'Clientas atendidas por hora de recepcionista',
                en: 'Customers served per receptionist hour',
              },
            ],
            [
              {
                es: 'Más [[user-engagement|participación de los usuarios]] (user engagement)',
                en: 'More [[user-engagement|user engagement]] (participación de los usuarios)',
              },
              {
                es: 'Clientas que se acostumbran a reservar por el chat',
                en: 'Customers who get used to booking by chat',
              },
              {
                es: 'Cuántas lo usan cada mes y cuántas vuelven[^prod-monitoring-performance]',
                en: 'How many use it each month and how many come back[^prod-monitoring-performance]',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'La guía del examen nombra también la ingeniería de tareas (task engineering), sin definirla.[^aif-c01-domain-3] En este curso la entendemos como dividir un trabajo en tareas que la aplicación pueda hacer bien y usted pueda medir. Reservar, por ejemplo, se divide en encontrar la regla, elegir la herramienta, anotar la hora y enviar un recordatorio.',
            en: 'The exam guide also names task engineering (ingeniería de tareas), without defining it.[^aif-c01-domain-3] In this course we take it to mean splitting a job into tasks that the application can do well and you can measure. Booking, for example, splits into finding the rule, choosing the tool, writing down the time and sending a reminder.',
          },
        },
        {
          kind: 'callout',
          tone: 'idea',
          title: {
            es: 'Empiece por lo que notaría el negocio',
            en: 'Start with what the business would notice',
          },
          body: {
            es: 'Siga primero la medida que le importa al negocio, como las citas que se reservan sin llamar. Si baja, las métricas técnicas, como ROUGE, pueden ayudar a explicar por qué.',
            en: 'First follow the measure the business cares about, such as appointments booked without a call. If it drops, technical metrics such as ROUGE may help explain why.',
          },
        },
      ],
    },
    {
      id: 'where-it-broke',
      title: {
        es: 'Para arreglarla, busque el paso que falló',
        en: 'To fix it, look for the step that failed',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Un 64% dice que algo va mal y no dice qué. El programador ya no defiende el modelo: ahora le echa la culpa y quiere volver al caro. Shanice le pide que antes abra unas conversaciones y las mire por dentro, en sus trazas (traces).',
            en: 'A rate of 64% says that something is wrong, but not what. The programmer no longer defends the model. Now he blames it and wants to go back to the expensive one. Shanice asks him to open some conversations first and look inside them, at their traces (trazas).',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Una traza guarda cada paso: qué decidió el asistente, qué herramienta usó y qué recibió. Las trazas muestran que trabaja de tres maneras, según lo que haya que hacer:',
            en: 'A trace keeps each step: what the assistant decided, which tool it used and what it got back. The traces show that it works in three ways, depending on what has to be done:',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: '**Para las dudas, RAG** (generación aumentada por recuperación, retrieval augmented generation). Busca primero los fragmentos útiles en las reglas del salón y los agrega al prompt, para que el modelo responda con ellos.',
              en: '**For questions, RAG** (retrieval augmented generation, generación aumentada por recuperación). It first finds the useful chunks in the salon’s rules and adds them to the prompt, so the model can answer from them.',
            },
            {
              es: '**Para las citas, un agente de IA** (AI agent). El modelo elige el siguiente paso, usa herramientas y lee el resultado hasta cumplir la meta.',
              en: '**For appointments, an AI agent** (agente de IA). The model chooses the next step, uses tools and reads the result until it reaches the goal.',
            },
            {
              es: '**Después de reservar, un flujo de trabajo** (workflow). Son pasos fijos, siempre en el mismo orden. Al final, la clienta tiene que recibir un aviso que le recuerde la cita.',
              en: '**After booking, a workflow** (flujo de trabajo). These are fixed steps, always in the same order. At the end, the customer should get a reminder of her appointment.',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'El laboratorio tiene seis conversaciones de la versión B, y cada una vale por muchas parecidas. En cinco falló algún paso. Cuando encuentre la que no tiene fallas, presione «Todo salió bien». Fíjese en dos cosas: cuántas conversaciones terminan después de cada arreglo, y cuántos arreglos cambian el modelo.',
            en: 'The lab has six conversations from version B, and each one stands for many like it. In five of them, a step failed. When you find the one with no failures, press “Everything went well”. Watch two things: how many conversations finish after each repair, and how many of the repairs change the model.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'trace-inspector',
            parts: [
              {
                id: 'answer',
                label: {
                  es: 'El prompt',
                  en: 'The prompt',
                },
                repair: {
                  es: 'Pedir que la respuesta conserve las condiciones y los montos del fragmento.',
                  en: 'Ask for the answer to keep the conditions and amounts in the chunk.',
                },
              },
              {
                id: 'data',
                label: {
                  es: 'El formato de los datos',
                  en: 'The data format',
                },
                repair: {
                  es: 'Exigir la hora con 24 horas y confirmarla antes de reservar.',
                  en: 'Require a 24-hour time and confirm it before booking.',
                },
              },
              {
                id: 'tool',
                label: {
                  es: 'Descripción de herramientas',
                  en: 'The tool descriptions',
                },
                repair: {
                  es: 'Explicar en cada herramienta cuándo se usa y cuándo no.',
                  en: 'Explain in each tool when to use it and when not to.',
                },
              },
              {
                id: 'search',
                label: {
                  es: 'La búsqueda',
                  en: 'The search',
                },
                repair: {
                  es: 'Separar las reglas para niños y volver a cargar los documentos.',
                  en: 'Split out the rules for children and load the documents again.',
                },
              },
              {
                id: 'workflow',
                label: {
                  es: 'El flujo',
                  en: 'The workflow',
                },
                repair: {
                  es: 'Agregar el aviso como paso obligatorio después de reservar.',
                  en: 'Add the reminder as a required step after booking.',
                },
              },
            ],
            conversations: [
              {
                id: 'confirm',
                request: {
                  es: 'Quiero confirmar mi cita',
                  en: 'I want to confirm my appointment',
                },
                count: 640,
                steps: [
                  {
                    name: {
                      es: 'Pregunta',
                      en: 'Question',
                    },
                    shows: {
                      es: 'Pide confirmar la cita del viernes.',
                      en: 'Asks to confirm Friday’s appointment.',
                    },
                  },
                  {
                    name: {
                      es: 'Herramienta',
                      en: 'Tool',
                    },
                    shows: {
                      es: 'Llama a confirm_appointment con la cita correcta.',
                      en: 'Calls confirm_appointment with the right appointment.',
                    },
                  },
                  {
                    name: {
                      es: 'Resultado',
                      en: 'Result',
                    },
                    shows: {
                      es: 'La cita queda confirmada.',
                      en: 'The appointment is confirmed.',
                    },
                  },
                ],
                why: {
                  es: 'Todos los pasos salieron bien.',
                  en: 'Every step went well.',
                },
              },
              {
                id: 'child',
                request: {
                  es: '¿Le cortan el pelo a un niño de tres años?',
                  en: 'Do you cut the hair of a three-year-old?',
                },
                count: 110,
                steps: [
                  {
                    name: {
                      es: 'Pregunta',
                      en: 'Question',
                    },
                    shows: {
                      es: 'Pregunta por un niño de tres años.',
                      en: 'Asks about a three-year-old child.',
                    },
                  },
                  {
                    name: {
                      es: 'Fragmentos hallados',
                      en: 'Chunks found',
                    },
                    shows: {
                      es: 'Reglas del corte para adultos.',
                      en: 'Rules for adult haircuts.',
                    },
                  },
                  {
                    name: {
                      es: 'Respuesta',
                      en: 'Answer',
                    },
                    shows: {
                      es: '«No atendemos ese caso», según el fragmento.',
                      en: '“We do not do that,” following the chunk.',
                    },
                  },
                ],
                broken: {
                  step: 1,
                  part: 'search',
                },
                why: {
                  es: 'La respuesta fue fiel a lo que recibió. El fragmento correcto existía y no llegó.',
                  en: 'The answer was faithful to what it received. The right chunk existed and did not arrive.',
                },
              },
              {
                id: 'cancel',
                request: {
                  es: '¿Cuánto cuesta cancelar hoy?',
                  en: 'How much does it cost to cancel today?',
                },
                count: 80,
                steps: [
                  {
                    name: {
                      es: 'Pregunta',
                      en: 'Question',
                    },
                    shows: {
                      es: 'Quiere cancelar el mismo día.',
                      en: 'Wants to cancel on the same day.',
                    },
                  },
                  {
                    name: {
                      es: 'Fragmentos hallados',
                      en: 'Chunks found',
                    },
                    shows: {
                      es: '«Gratis hasta 24 horas antes; después, 1,000 dólares jamaiquinos».',
                      en: '“Free up to 24 hours before; after that, 1,000 Jamaican dollars.”',
                    },
                  },
                  {
                    name: {
                      es: 'Respuesta',
                      en: 'Answer',
                    },
                    shows: {
                      es: '«Cancelar siempre es gratis».',
                      en: '“Canceling is always free.”',
                    },
                  },
                ],
                broken: {
                  step: 2,
                  part: 'answer',
                },
                why: {
                  es: 'El fragmento era el correcto y la respuesta no lo respetó.',
                  en: 'The chunk was the right one, and the answer did not respect it.',
                },
              },
              {
                id: 'move',
                request: {
                  es: 'Pase mi cita del martes al jueves',
                  en: 'Move my Tuesday appointment to Thursday',
                },
                count: 70,
                steps: [
                  {
                    name: {
                      es: 'Pregunta',
                      en: 'Question',
                    },
                    shows: {
                      es: 'Quiere cambiar el día.',
                      en: 'Wants to change the day.',
                    },
                  },
                  {
                    name: {
                      es: 'Herramienta',
                      en: 'Tool',
                    },
                    shows: {
                      es: 'Llama a cancel_appointment.',
                      en: 'Calls cancel_appointment.',
                    },
                  },
                  {
                    name: {
                      es: 'Resultado',
                      en: 'Result',
                    },
                    shows: {
                      es: 'La cita del martes queda cancelada y no hay otra.',
                      en: 'Tuesday’s appointment is canceled and there is no other.',
                    },
                  },
                ],
                broken: {
                  step: 1,
                  part: 'tool',
                },
                why: {
                  es: 'Eligió otra herramienta. Las dos descripciones decían casi lo mismo.',
                  en: 'It picked another tool. The two descriptions said almost the same.',
                },
              },
              {
                id: 'nine',
                request: {
                  es: 'Reserve el 12 a las nueve de la mañana',
                  en: 'Book the 12th at nine in the morning',
                },
                count: 60,
                steps: [
                  {
                    name: {
                      es: 'Pregunta',
                      en: 'Question',
                    },
                    shows: {
                      es: 'Pide el día 12 a las nueve de la mañana.',
                      en: 'Asks for the 12th at nine in the morning.',
                    },
                  },
                  {
                    name: {
                      es: 'Herramienta',
                      en: 'Tool',
                    },
                    shows: {
                      es: 'Llama a book_appointment con la hora «9», sin decir si es de la mañana.',
                      en: 'Calls book_appointment with the time “9”, without saying morning or evening.',
                    },
                  },
                  {
                    name: {
                      es: 'Resultado',
                      en: 'Result',
                    },
                    shows: {
                      es: 'La cita queda para la noche.',
                      en: 'The appointment is for the evening.',
                    },
                  },
                ],
                broken: {
                  step: 1,
                  part: 'data',
                },
                why: {
                  es: 'La herramienta era la correcta. «9» tenía dos lecturas, y el sistema tomó la noche.',
                  en: 'The tool was right. “9” could be read two ways, and the system took the evening.',
                },
              },
              {
                id: 'friday',
                request: {
                  es: 'Resérveme para el viernes',
                  en: 'Book me for Friday',
                },
                count: 40,
                steps: [
                  {
                    name: {
                      es: 'Pregunta',
                      en: 'Question',
                    },
                    shows: {
                      es: 'Pide una cita para el viernes.',
                      en: 'Asks for an appointment on Friday.',
                    },
                  },
                  {
                    name: {
                      es: 'Herramienta',
                      en: 'Tool',
                    },
                    shows: {
                      es: 'Llama a book_appointment con los datos correctos.',
                      en: 'Calls book_appointment with the right data.',
                    },
                  },
                  {
                    name: {
                      es: 'Aviso',
                      en: 'Reminder',
                    },
                    shows: {
                      es: 'El flujo termina sin enviar el recordatorio.',
                      en: 'The workflow ends without sending the reminder.',
                    },
                  },
                  {
                    name: {
                      es: 'Resultado',
                      en: 'Result',
                    },
                    shows: {
                      es: 'La clienta olvida la cita.',
                      en: 'The customer forgets the appointment.',
                    },
                  },
                ],
                broken: {
                  step: 2,
                  part: 'workflow',
                },
                why: {
                  es: 'El modelo hizo lo suyo. Faltó un paso que no depende de él.',
                  en: 'The model did its part. A step that does not depend on it was missing.',
                },
              },
            ],
            personCost: 1.5,
            finding: {
              es: 'Cinco malos finales pidieron cinco arreglos distintos. El final, por sí solo, no decía cuál hacía falta.',
              en: 'Five bad endings needed five different repairs. The ending alone didn’t say which one was needed.',
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Ninguno de los cinco arreglos cambia el modelo. El de la búsqueda es el que más suma: 110 conversaciones. Por sí solo, lleva las 640 a 750. Sin la traza, ese caso parecía un error del modelo, porque el asistente contestó que no atendían a un niño de tres años. La búsqueda le había entregado las reglas para adultos, y el modelo respondió con lo que tenía.',
            en: 'None of the five repairs changes the model. The search repair adds the most: 110 conversations. On its own, it takes the 640 to 750. Without the trace, that case looked like the model’s mistake, because the assistant answered that they don’t take a three-year-old. The search had given it the rules for adults, and the model answered from what it had.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Con el costo de cancelar ocurrió lo contrario: llegó el fragmento correcto, y la respuesta dijo otra cosa. A veces sí hace falta otro modelo. Piense en cambiarlo cuando la traza muestre que el modelo recibió lo correcto, con instrucciones claras, y aun así falló.',
            en: 'With the cost of canceling, the opposite happened: the right chunk arrived, and the answer said something else. Sometimes you do need another model. Consider changing it when the trace shows that the model got the right information and clear instructions, and still failed.',
          },
        },
      ],
    },
    {
      id: 'part-by-part',
      title: {
        es: 'RAG, agentes y flujos se miden por partes',
        en: 'RAG, agents and workflows are measured part by part',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Shanice no puede leer 1,000 trazas al mes. Para saber en cuáles buscar, el equipo le pone una medida a cada parte del asistente.',
            en: 'Shanice can’t read 1,000 traces a month. To know which ones to look at, the team puts a measure on each part of the assistant.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Qué preguntar en cada tipo de aplicación',
            en: 'What to ask of each kind of application',
          },
          columns: [
            { es: 'Parte', en: 'Part' },
            { es: 'Qué se pregunta', en: 'What you ask' },
          ],
          rows: [
            [
              { es: 'RAG, la búsqueda', en: 'RAG, the search' },
              {
                es: '¿Los fragmentos hallados tienen que ver con la pregunta? Es la [[context-relevance|relevancia del contexto]] (context relevance).[^knowledge-base-evaluation-metrics]',
                en: 'Do the chunks it found have to do with the question? That is [[context-relevance|context relevance]] (relevancia del contexto).[^knowledge-base-evaluation-metrics]',
              },
            ],
            [
              { es: 'RAG, la respuesta', en: 'RAG, the answer' },
              {
                es: '¿Afirma solo lo que está en esos fragmentos? Es la fidelidad (faithfulness).[^knowledge-base-evaluation-metrics]',
                en: 'Does it only state what is in those chunks? That is faithfulness (fidelidad).[^knowledge-base-evaluation-metrics]',
              },
            ],
            [
              { es: 'Agente', en: 'Agent' },
              {
                es: '¿Cumplió la meta? ¿Eligió la herramienta correcta? ¿Le pasó los datos correctos?[^prompt-templates-builtin]',
                en: 'Did it reach the goal? Did it choose the right tool? Did it pass the right data?[^prompt-templates-builtin]',
              },
            ],
            [
              { es: 'Flujo de trabajo', en: 'Workflow' },
              {
                es: '¿Salió bien cada paso? ¿Salió bien el recorrido completo?',
                en: 'Did each step work? Did the whole run work?',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Las dos medidas de RAG dicen por dónde empezar. Si la relevancia del contexto sale baja, llegaron fragmentos que no servían. Revise la búsqueda: los documentos, cómo se dividieron y cuántos fragmentos trae. Si llegaron los correctos y la fidelidad sale baja, revise primero el prompt y después, el modelo.',
            en: 'The two RAG measures tell you where to start. If context relevance comes out low, the chunks that arrived were not useful. Check the search: the documents, how they were split and how many chunks come back. If the right ones arrived and faithfulness comes out low, check the prompt first, and then the model.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Ninguna de las dos medidas avisa si la regla está vieja: la búsqueda la encuentra, la respuesta la copia y el dato sigue mal. Por eso alguien del salón tiene que mantener los documentos al día.',
            en: 'Neither measure warns you that a rule is out of date: the search finds it, the answer copies it, and the fact is still wrong. That is why someone at the salon has to keep the documents up to date.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En un flujo hacen falta las dos preguntas, porque los errores se acumulan de un paso a otro. Suponga tres pasos que salen bien el 95% de las veces y fallan por motivos que no dependen unos de otros. El recorrido completo sale bien cerca del 86% de las veces: 0.95 × 0.95 × 0.95.',
            en: 'A workflow needs both questions, because errors build up from one step to the next. Take three steps that each work 95% of the time and fail for reasons that don’t depend on one another. The whole run works about 86% of the time: 0.95 × 0.95 × 0.95.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'AWS aconseja evaluar cada paso además del resultado, para llevar el arreglo a la parte donde más sirve.[^dev-experimenting-quality]',
            en: 'AWS advises evaluating each step as well as the result, so that the fix goes to the part where it helps most.[^dev-experimenting-quality]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-camp-boats',
            type: 'single',
            objective: 'locate-failure',
            prompt: {
              es: 'Delia dirige un campamento de verano. Un padre pregunta desde qué edad se puede remar, y el asistente contesta que desde los 10 años. En la traza, la búsqueda trajo la regla de la escalada, que dice 10. La regla de los botes dice 6, está bien escrita y cargada, y no llegó al prompt. ¿Qué debe reparar Delia?',
              en: 'Delia runs a summer camp. A father asks from what age children can row, and the assistant answers from 10. In the trace, the search brought back the climbing rule, which says 10. The rule for the boats says 6. It is well written and loaded, and it never reached the prompt. What should Delia repair?',
            },
            options: [
              {
                id: 'the-search',
                text: {
                  es: 'La búsqueda, para que encuentre la regla de la actividad',
                  en: 'The search, so that it finds the rule for the activity',
                },
                correct: true,
                why: {
                  es: 'La respuesta repitió la edad que traía el fragmento. Con la regla de los botes habría dicho 6. Aquí la relevancia del contexto sale baja.',
                  en: 'The answer repeated the age in the chunk. With the rule for the boats it would have said 6. Here context relevance comes out low.',
                },
              },
              {
                id: 'bigger-model',
                text: {
                  es: 'El modelo, por uno más grande que sepa más de campamentos',
                  en: 'The model, replacing it with a bigger one that knows more about camps',
                },
                correct: false,
                why: {
                  es: 'Ningún modelo conoce las reglas de este campamento si la búsqueda no se las entrega. El grande habría leído la misma regla de la escalada.',
                  en: 'No model knows this camp’s rules unless the search hands them over. The bigger one would have read the same climbing rule.',
                },
              },
              {
                id: 'stricter-prompt',
                text: {
                  es: 'El prompt, para que la respuesta no se aparte del fragmento',
                  en: 'The prompt, so that the answer doesn’t stray from the chunk',
                },
                correct: false,
                why: {
                  es: 'No se apartó. Fue fiel a un fragmento que hablaba de otra actividad.',
                  en: 'It didn’t stray. It was faithful to a chunk about another activity.',
                },
              },
              {
                id: 'sign-up-tool',
                text: {
                  es: 'La herramienta que inscribe, para que compruebe la edad',
                  en: 'The sign-up tool, so that it checks the age',
                },
                correct: false,
                why: {
                  es: 'El padre solo hizo una pregunta, y el asistente no usó ninguna herramienta. El primer paso que falló fue la búsqueda.',
                  en: 'The father only asked a question, and the assistant didn’t use any tool. The first step that failed was the search.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'before-and-after',
      title: {
        es: 'Evalúe antes de publicar y siga midiendo después',
        en: 'Evaluate before launch and keep measuring after',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Antes de publicar los cinco arreglos, el equipo reúne 60 conversaciones reales, les quita los nombres y los teléfonos, y anota cómo debía terminar cada una. AWS llama a un conjunto así ground truth data, es decir, datos que se toman como la verdad: casos propios, cada uno con su resultado esperado.[^generative-ai-lens-genperf01-bp01] Ese resultado puede ser la respuesta correcta, la meta que había que cumplir o las herramientas que el asistente debía usar.[^ground-truth-evaluations]',
            en: 'Before publishing the five repairs, the team gathers 60 real conversations, takes out names and phone numbers, and writes down how each one should have ended. AWS calls a set like this ground truth data, meaning data taken as the truth: your own cases, each with its expected result.[^generative-ai-lens-genperf01-bp01] That result can be the right answer, the goal to reach or the tools the assistant should use.[^ground-truth-evaluations]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Al correr los 60 casos con la versión reparada, aparece una falla nueva. Cambiar una cita ya funciona, pero a quien escribe «quiero cancelar» el asistente ahora le ofrece otro día. Si el equipo hubiera revisado solo las conversaciones que antes fallaban, nadie lo habría notado. El programador corrige la descripción de la herramienta y corre los 60 otra vez.',
            en: 'Running the 60 cases through the repaired version turns up a new failure. Moving an appointment now works, but anyone who writes “I want to cancel” is offered another day. If the team had only checked the conversations that used to fail, nobody would have noticed. The programmer corrects the tool’s description and runs all 60 again.',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: '**Antes de publicar.** Corra todos los casos cada vez que cambie el modelo, el prompt, los documentos o las herramientas.',
              en: '**Before launch.** Run all the cases every time you change the model, the prompt, the documents or the tools.',
            },
            {
              es: '**Después de publicar.** Siga con la [[online-evaluation|evaluación en producción]] (online evaluation), que usa los datos del uso diario.[^ml-lens-model-evaluation] Revise una muestra de conversaciones, los pulgares arriba o abajo y los comentarios,[^prod-monitoring-feedback] junto con las tres medidas.',
              en: '**After launch.** Move on to [[online-evaluation|online evaluation]] (evaluación en producción), which uses live data.[^ml-lens-model-evaluation] Check a sample of conversations, the thumbs up or down and the comments,[^prod-monitoring-feedback] along with the three measures.',
            },
            {
              es: '**Cuando aparezca una falla nueva.** Agréguela a los casos, para que el próximo cambio también tenga que resolverla.[^dev-experimenting-quality]',
              en: '**When a new failure turns up.** Add it to the cases, so that the next change has to solve it too.[^dev-experimenting-quality]',
            },
          ],
        },
        {
          kind: 'table',
          caption: {
            es: 'Con qué se hace en AWS',
            en: 'What you can use on AWS',
          },
          columns: [
            { es: 'Qué se evalúa', en: 'What you evaluate' },
            { es: 'Herramienta de AWS', en: 'AWS tool' },
          ],
          rows: [
            [
              { es: 'RAG', en: 'RAG' },
              {
                es: 'Amazon Bedrock evaluations: solo la búsqueda, o la búsqueda con la respuesta[^bedrock-evaluation-kb]',
                en: 'Amazon Bedrock evaluations: the search alone, or the search and the answer[^bedrock-evaluation-kb]',
              },
            ],
            [
              { es: 'Agentes', en: 'Agents' },
              {
                es: 'Amazon Bedrock AgentCore Evaluations: otro modelo les pone nota, como juez, antes y después de publicar[^bedrock-agentcore-evaluations]',
                en: 'Amazon Bedrock AgentCore Evaluations: another model grades them, as a judge, before and after launch[^bedrock-agentcore-evaluations]',
              },
            ],
            [
              {
                es: 'Un flujo hecho con Amazon Bedrock Flows',
                en: 'A workflow built with Amazon Bedrock Flows',
              },
              {
                es: 'Su propia traza: muestra qué entró y qué salió de cada paso,[^bedrock-flows-trace] y usted decide si está bien',
                en: 'Its own trace: it shows what went into each step and what came out,[^bedrock-flows-trace] and you decide whether it is right',
              },
            ],
            [
              {
                es: 'El uso diario de un agente de AgentCore',
                en: 'The daily use of an AgentCore agent',
              },
              {
                es: 'Amazon CloudWatch: reúne sus mediciones, como sesiones, tiempos de respuesta, tokens y errores[^bedrock-agentcore-observability]',
                en: 'Amazon CloudWatch: gathers its measurements, such as sessions, response times, tokens and errors[^bedrock-agentcore-observability]',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Al mes siguiente, Shanice repite la comparación, otra vez con las conversaciones repartidas al azar. La versión B reparada termina 870 de 1,000 conversaciones. Sus instrucciones ahora son más largas, y gasta 4 centavos de IA en cada una. Con las recepcionistas, cuesta 235 dólares. La A, sin cambios, termina 830 y cuesta 315.',
            en: 'The next month, Shanice runs the comparison again, with the conversations split at random as before. The repaired version B finishes 870 of 1,000 conversations. Its instructions are longer now, and it spends 4 cents of AI on each one. With the receptionists, it costs $235. Version A, unchanged, finishes 830 and costs $315.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La encuesta ahora les llega también a las clientas que acabaron llamando por teléfono, y las notas son de 4.3 para la B y 4.2 para la A. Shanice se queda con la B.',
            en: 'The survey now also reaches customers who ended up calling, and the ratings are 4.3 for B and 4.2 for A. Shanice keeps B.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Entre las 130 conversaciones que la B dejó sin terminar hay casos que nadie había previsto, como el de tres hermanas que quieren cita a la misma hora. El equipo los agrega a los 60, y Shanice vuelve a mirar las tres medidas cada mes.',
            en: 'Among the 130 conversations that B left unfinished are cases nobody had foreseen, such as three sisters who want appointments at the same time. The team adds them to the 60, and Shanice goes on checking the three measures every month.',
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'Fije primero el objetivo del negocio y después elija la medida. Las métricas técnicas pueden ayudar a explicar el resultado.',
      en: 'Set the business goal first, then choose the measure. Technical metrics can help explain the result.',
    },
    {
      es: 'La tasa de tareas completadas dice qué parte de lo empezado termina bien. La satisfacción solo recoge a quienes contestan. El costo por interacción debe incluir el trabajo de la persona que termina lo que falta.',
      en: 'Task completion rate says what share of what was started ends well. Satisfaction only covers the people who answer. Cost per interaction should include the work of the person who finishes what is left.',
    },
    {
      es: 'La versión más barata por conversación puede salir más cara si deja más trabajo a las personas.',
      en: 'The version that costs less per conversation can cost more if it leaves people more work.',
    },
    {
      es: 'Para arreglar una aplicación, busque en la traza el primer paso que falló. Una mala respuesta no siempre es culpa del modelo.',
      en: 'To fix an application, look in the trace for the first step that failed. A bad answer isn’t always the model’s fault.',
    },
    {
      es: 'En RAG, mida la búsqueda y la respuesta, y mantenga los documentos al día. En un agente, la meta, la herramienta y los datos. En un flujo de trabajo, cada paso y el recorrido completo.',
      en: 'In RAG, measure the search and the answer, and keep the documents up to date. In an agent, the goal, the tool and the data. In a workflow, each step and the whole run.',
    },
    {
      es: 'Antes de publicar un cambio, corra todos los casos. Después, siga midiendo con las conversaciones de cada día.',
      en: 'Before you publish a change, run all the cases. After that, keep measuring with each day’s conversations.',
    },
  ],
  terms: [
    {
      id: 'task-completion-rate',
      term: { es: 'tasa de tareas completadas', en: 'task completion rate' },
      definition: {
        es: 'Parte de las tareas empezadas en la aplicación que terminan bien, sin que una persona tenga que completarlas.',
        en: 'The share of the tasks started in the application that end well, without a person having to complete them.',
      },
    },
    {
      id: 'user-satisfaction',
      term: { es: 'satisfacción de los usuarios', en: 'user satisfaction' },
      definition: {
        es: 'Qué tan contentas están las personas con la aplicación, según las notas, los pulgares y los comentarios que dejan. No incluye a quienes no contestan.',
        en: 'How happy people are with the application, going by the ratings, thumbs and comments they leave. It doesn’t include those who don’t answer.',
      },
    },
    {
      id: 'cost-per-interaction',
      term: { es: 'costo por interacción', en: 'cost per interaction' },
      definition: {
        es: 'Lo que se gasta, en promedio, en atender una interacción, como una conversación. Conviene decir si incluye el trabajo de las personas.',
        en: 'What is spent, on average, on handling one interaction, such as a conversation. It helps to say whether people’s work is included.',
      },
    },
    {
      id: 'productivity',
      term: { es: 'productividad', en: 'productivity' },
      definition: {
        es: 'Trabajo que una persona o un equipo termina en un tiempo dado.',
        en: 'The work a person or a team finishes in a given amount of time.',
      },
    },
    {
      id: 'user-engagement',
      term: { es: 'participación de los usuarios', en: 'user engagement' },
      definition: {
        es: 'Cuánto usan las personas la aplicación y si vuelven a usarla.',
        en: 'How much people use the application and whether they come back to it.',
      },
    },
    {
      id: 'context-relevance',
      term: { es: 'relevancia del contexto', en: 'context relevance' },
      definition: {
        es: 'En RAG, cuánto tienen que ver con la pregunta los fragmentos que encontró la búsqueda.',
        en: 'In RAG, how much the chunks that the search found have to do with the question.',
      },
    },
    {
      id: 'online-evaluation',
      term: { es: 'evaluación en producción', en: 'online evaluation' },
      definition: {
        es: 'Evaluación que se hace con datos del uso diario, mientras la gente usa la aplicación.',
        en: 'Evaluation done with live data, while people are using the application.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-sailing-trips',
      type: 'single',
      objective: 'link-goal-and-metric',
      prompt: {
        es: 'Una empresa de paseos en velero quiere que la gente reserve sin llamar por teléfono. Su asistente puede hacer la reserva completa en el chat. ¿Qué medida le dice mejor si lo está logrando?',
        en: 'A company that runs sailing trips wants people to book without calling. Its assistant can make the whole booking in the chat. Which measure best tells the company whether it is getting there?',
      },
      hint: {
        es: 'Pregúntese qué número cambiaría si alguien deja el chat y llama.',
        en: 'Ask yourself which number would change if someone leaves the chat and calls.',
      },
      options: [
        {
          id: 'bookings-finished',
          text: {
            es: 'La parte de las reservas empezadas en el chat que terminan ahí mismo',
            en: 'The share of the bookings started in the chat that finish right there',
          },
          correct: true,
          why: {
            es: 'Es la tasa de tareas completadas. Si alguien abandona el chat y llama, esa reserva no cuenta como terminada.',
            en: 'That is the task completion rate. If someone gives up on the chat and calls, that booking doesn’t count as finished.',
          },
        },
        {
          id: 'messages-per-day',
          text: {
            es: 'El número de mensajes sobre reservas que recibe el asistente cada día',
            en: 'The number of messages about bookings that the assistant gets each day',
          },
          correct: false,
          why: {
            es: 'Puede subir porque el asistente no entiende y la gente insiste. No dice cuántas reservas terminaron.',
            en: 'It can go up because the assistant doesn’t understand and people keep trying. It doesn’t say how many bookings were finished.',
          },
        },
        {
          id: 'rouge-score',
          text: {
            es: 'El puntaje ROUGE de sus respuestas, comparadas con las de un empleado',
            en: 'The ROUGE score of its answers, compared with those of an employee',
          },
          correct: false,
          why: {
            es: 'ROUGE cuenta cuántas palabras coinciden. Una respuesta casi idéntica a la del empleado puede dejar la reserva sin hacer.',
            en: 'ROUGE counts how many words match. An answer almost identical to the employee’s can leave the booking undone.',
          },
        },
        {
          id: 'public-ranking',
          text: {
            es: 'El puesto del modelo del asistente en un ranking público de modelos',
            en: 'The position of the assistant’s model in a public ranking of models',
          },
          correct: false,
          why: {
            es: 'Ese ranking usa preguntas de otros temas. Ayuda a hacer una primera lista de modelos, antes de construir el asistente.',
            en: 'That ranking uses questions on other subjects. It helps you draw up a first list of models, before you build the assistant.',
          },
        },
      ],
    },
    {
      id: 'practice-missing-number',
      type: 'single',
      objective: 'compare-versions',
      prompt: {
        es: 'Un asistente programa visitas de técnicos a las casas. El informe del mes dice que cada interacción cuesta 0.04 dólares y que el 91% de los pulgares son hacia arriba. La gerente quiere saber cuántas visitas quedan programadas sin ayuda de un empleado. ¿Qué medida falta en el informe?',
        en: 'An assistant schedules home visits by technicians. The month’s report says that each interaction costs $0.04 and that 91% of the thumbs are up. The manager wants to know how many visits get scheduled without help from an employee. Which measure is missing from the report?',
      },
      hint: {
        es: 'Piense en lo que pasa con las visitas que el asistente deja a medias.',
        en: 'Think about what happens to the visits the assistant leaves half done.',
      },
      options: [
        {
          id: 'completion-rate',
          text: {
            es: 'La tasa de tareas completadas',
            en: 'The task completion rate',
          },
          correct: true,
          why: {
            es: 'El costo puede ser bajo porque el asistente se rinde pronto, y los pulgares son solo de quienes opinan. Esta tasa cuenta las visitas que sí quedaron programadas.',
            en: 'The cost may be low because the assistant gives up early, and the thumbs only come from people who give an opinion. This rate counts the visits that did get scheduled.',
          },
        },
        {
          id: 'tokens-per-answer',
          text: {
            es: 'El promedio de tokens por respuesta',
            en: 'The average number of tokens per answer',
          },
          correct: false,
          why: {
            es: 'Ayuda a explicar el costo. Una respuesta corta puede dejar la visita lista o a medias.',
            en: 'It helps explain the cost. A short answer can leave the visit scheduled or half done.',
          },
        },
        {
          id: 'active-users',
          text: {
            es: 'El número de usuarios activos al mes',
            en: 'The number of active users per month',
          },
          correct: false,
          why: {
            es: 'Es una medida de participación. Mucha gente puede usar el asistente y terminar llamando a un empleado.',
            en: 'That is a measure of engagement. Many people can use the assistant and end up calling an employee.',
          },
        },
        {
          id: 'response-time',
          text: {
            es: 'El tiempo que tarda cada respuesta',
            en: 'The response time',
          },
          correct: false,
          why: {
            es: 'Una respuesta rápida se agradece, pero no dice si la visita quedó programada.',
            en: 'People like a fast answer, but it doesn’t say whether the visit got scheduled.',
          },
        },
      ],
    },
    {
      id: 'practice-tire-date',
      type: 'single',
      objective: 'locate-failure',
      prompt: {
        es: 'Un cliente le pide a un agente una cita para cambiar las llantas el 4 de marzo. En la traza, el agente usa la herramienta correcta, «reservar cita», con la fecha «04/03». El taller la anota para el 3 de abril. ¿Qué hay que reparar?',
        en: 'A customer asks an agent for an appointment to change his tires on March 4. In the trace, the agent uses the right tool, “book appointment”, with the date “04/03”. The shop books it for April 3. What needs to be repaired?',
      },
      hint: {
        es: 'Lea «04/03» como lo leería alguien de otro país.',
        en: 'Read “04/03” the way someone from another country would.',
      },
      options: [
        {
          id: 'date-format',
          text: {
            es: 'El formato de la fecha que recibe la herramienta',
            en: 'The format of the date that the tool receives',
          },
          correct: true,
          why: {
            es: '«04/03» tiene dos lecturas. Si la herramienta exige el mes con letras, queda una sola, y el agente puede confirmarla con el cliente.',
            en: '“04/03” can be read two ways. If the tool requires the month in letters, only one is left, and the agent can confirm it with the customer.',
          },
        },
        {
          id: 'tool-description',
          text: {
            es: 'La descripción de la herramienta, para que el agente elija otra',
            en: 'The description of the tool, so that the agent chooses another one',
          },
          correct: false,
          why: {
            es: 'La elección fue correcta: había que reservar una cita. Lo que falló fue un dato que le pasó.',
            en: 'The choice was right: an appointment had to be booked. What failed was a piece of data it passed.',
          },
        },
        {
          id: 'document-search',
          text: {
            es: 'La búsqueda en los documentos del taller',
            en: 'The search in the shop’s documents',
          },
          correct: false,
          why: {
            es: 'El agente no buscó en ningún documento. La fecha venía en el mensaje del cliente.',
            en: 'The agent didn’t search any document. The date was in the customer’s message.',
          },
        },
        {
          id: 'reminder-step',
          text: {
            es: 'El recordatorio que sale un día antes de la cita',
            en: 'The reminder that goes out a day before the appointment',
          },
          correct: false,
          why: {
            es: 'El recordatorio saldría el 2 de abril, con la fecha equivocada. Hay que arreglar el primer paso que falló.',
            en: 'The reminder would go out on April 2, with the wrong date. The first step that failed is the one to fix.',
          },
        },
      ],
    },
    {
      id: 'practice-building-rules',
      type: 'multiple',
      objective: 'locate-failure',
      prompt: {
        es: 'En un condominio, un asistente con RAG contesta dudas sobre el reglamento. A veces responde mal, y el administrador quiere saber si falla la búsqueda o si falla la respuesta. ¿Qué dos medidas se lo dicen? Elija dos.',
        en: 'In an apartment complex, an assistant with RAG answers questions about the building rules. Sometimes it answers wrong, and the manager wants to know whether the search is failing or the answer is. Which two measures tell him? Choose two.',
      },
      hint: {
        es: 'Necesita una medida para cada una de las dos partes.',
        en: 'He needs one measure for each of the two parts.',
      },
      options: [
        {
          id: 'context-relevance',
          text: {
            es: 'La relevancia del contexto',
            en: 'Context relevance',
          },
          correct: true,
          why: {
            es: 'Dice si los fragmentos hallados tienen que ver con la pregunta. Si sale baja, hay que revisar la búsqueda y los documentos.',
            en: 'It says whether the chunks that were found have to do with the question. If it comes out low, check the search and the documents.',
          },
        },
        {
          id: 'faithfulness',
          text: {
            es: 'La fidelidad',
            en: 'Faithfulness',
          },
          correct: true,
          why: {
            es: 'Dice si la respuesta afirma solo lo que está en los fragmentos. Si llegaron los correctos y esta sale baja, hay que mirar el prompt o el modelo.',
            en: 'It says whether the answer only states what is in the chunks. If the right ones arrived and this comes out low, look at the prompt or the model.',
          },
        },
        {
          id: 'satisfaction',
          text: {
            es: 'La satisfacción de los usuarios',
            en: 'User satisfaction',
          },
          correct: false,
          why: {
            es: 'Puede avisar de que algo va mal. El vecino que pone un pulgar abajo no sabe qué parte falló.',
            en: 'It can warn you that something is wrong. The resident who gives a thumbs down doesn’t know which part failed.',
          },
        },
        {
          id: 'cost',
          text: {
            es: 'El costo por interacción',
            en: 'Cost per interaction',
          },
          correct: false,
          why: {
            es: 'Dice cuánto se gasta. Una respuesta equivocada puede costar lo mismo que una correcta.',
            en: 'It says how much is spent. A wrong answer can cost the same as a right one.',
          },
        },
        {
          id: 'engagement',
          text: {
            es: 'La participación de los usuarios',
            en: 'User engagement',
          },
          correct: false,
          why: {
            es: 'Muestra cuántos vecinos usan el asistente y vuelven. No mira dentro de cada respuesta.',
            en: 'It shows how many residents use the assistant and come back. It doesn’t look inside each answer.',
          },
        },
      ],
    },
    {
      id: 'practice-eighty-conversations',
      type: 'single',
      objective: 'plan-evaluation',
      prompt: {
        es: 'El modelo que usa el asistente de una casa de cambio dejará de estar disponible en dos meses, y hay otro más nuevo. El equipo guarda 80 conversaciones reales, sin datos de los clientes, con el resultado que debía tener cada una. ¿Qué conviene hacer antes de cambiarlo?',
        en: 'The model behind a currency exchange’s assistant will stop being available in two months, and there is a newer one. The team keeps 80 real conversations, with no customer data, and the result each one should have had. What should it do before switching?',
      },
      hint: {
        es: 'Busque la forma de ver a los dos modelos haciendo el mismo trabajo.',
        en: 'Look for a way to see both models doing the same work.',
      },
      options: [
        {
          id: 'same-cases',
          text: {
            es: 'Correr las 80 conversaciones con los dos modelos y comparar los resultados',
            en: 'Run the 80 conversations through both models and compare the results',
          },
          correct: true,
          why: {
            es: 'Así se ve en qué casos gana el nuevo y en cuáles pierde. Un conjunto de casos con su resultado esperado sirve para evaluar cada modelo que aparezca.[^generative-ai-lens-genperf01-bp01]',
            en: 'That shows in which cases the new one wins and in which it loses. A set of cases with their expected result can be used to evaluate each model that comes along.[^generative-ai-lens-genperf01-bp01]',
          },
        },
        {
          id: 'switch-now',
          text: {
            es: 'Cambiarlo hoy, porque un modelo más nuevo contesta mejor que el anterior',
            en: 'Switch today, because a newer model answers better than the one before it',
          },
          correct: false,
          why: {
            es: 'Puede ser mejor en general y fallar con los prompts y las herramientas de este asistente. Hay dos meses para comprobarlo.',
            en: 'It may be better in general and fail with this assistant’s prompts and tools. There are two months to check.',
          },
        },
        {
          id: 'new-cases-only',
          text: {
            es: 'Escribir 80 conversaciones nuevas, pensadas para el modelo nuevo, y usar solo esas',
            en: 'Write 80 new conversations, designed for the new model, and use only those',
          },
          correct: false,
          why: {
            es: 'Los casos salen del trabajo, y el trabajo no cambió. Hechos a la medida del modelo nuevo, esconderían lo que hace peor.',
            en: 'The cases come from the work, and the work hasn’t changed. Made to suit the new model, they would hide what it does worse.',
          },
        },
        {
          id: 'public-comparison',
          text: {
            es: 'Buscar los dos modelos en un ranking público y quedarse con el que vaya mejor',
            en: 'Look up both models in a public ranking and keep the winner',
          },
          correct: false,
          why: {
            es: 'Ahí no hay preguntas sobre las monedas ni las reglas de esta casa de cambio. El equipo ya tiene casos que sí las tienen.',
            en: 'It has no questions about this business’s currencies or rules. The team already has cases that do.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-bird-songs',
      type: 'single',
      objective: 'link-goal-and-metric',
      prompt: {
        es: 'Una aplicación enseña a reconocer aves por su canto. Muchas personas la prueban una vez y no regresan. La empresa agrega un asistente de IA que propone ejercicios, para que vuelvan cada semana. ¿Qué medida muestra si logra ese objetivo?',
        en: 'An app teaches people to recognize birds by their songs. Many people try it once and don’t return. The company adds an AI assistant that suggests exercises, so that they come back every week. Which measure shows whether it reaches that goal?',
      },
      options: [
        {
          id: 'engagement',
          text: {
            es: 'La participación de los usuarios',
            en: 'User engagement',
          },
          correct: true,
          why: {
            es: 'Cuenta cuántas personas vuelven, que es lo que busca la empresa. Conviene comparar ese número con el de las semanas anteriores al asistente.',
            en: 'It counts how many people come back, which is what the company is after. It helps to compare that number with the one from the weeks before the assistant.',
          },
        },
        {
          id: 'productivity',
          text: {
            es: 'La productividad del equipo',
            en: 'The team’s productivity',
          },
          correct: false,
          why: {
            es: 'Mide el trabajo de los empleados. Puede haber muchos ejercicios nuevos y nadie que vuelva a hacerlos.',
            en: 'It measures the employees’ work. There can be plenty of new exercises and nobody coming back to do them.',
          },
        },
        {
          id: 'cost',
          text: {
            es: 'El costo por interacción',
            en: 'Cost per interaction',
          },
          correct: false,
          why: {
            es: 'Dice si el asistente es caro o barato. La empresa tendrá que mirarlo también, pero responde otra pregunta.',
            en: 'It says whether the assistant is expensive or cheap. The company will have to look at it too, but it answers another question.',
          },
        },
        {
          id: 'faithfulness',
          text: {
            es: 'La fidelidad de las respuestas',
            en: 'The faithfulness of the answers',
          },
          correct: false,
          why: {
            es: 'Dice si cada respuesta se ajusta a la fuente, como la guía de aves. Si la gente no vuelve, puede ayudar a explicar por qué.',
            en: 'It says whether each answer sticks to its source, such as the bird guide. If people don’t come back, it may help explain why.',
          },
        },
      ],
    },
    {
      id: 'quiz-food-bank',
      type: 'single',
      objective: 'link-goal-and-metric',
      prompt: {
        es: 'Un banco de alimentos quiere repartir más cajas con los mismos voluntarios. Un asistente de IA les resume lo que necesita cada familia. El equipo técnico informa que los resúmenes tienen un BERTScore de 0.93, es decir, que su significado se parece mucho al de unos resúmenes de referencia. ¿Qué hay que medir para saber si el asistente cumple el objetivo?',
        en: 'A food bank wants to hand out more boxes with the same volunteers. An AI assistant gives them a summary of what each family needs. The technical team reports that the summaries have a BERTScore of 0.93, meaning that they are very close in meaning to some reference summaries. What has to be measured to know whether the assistant meets the goal?',
      },
      options: [
        {
          id: 'boxes-per-hour',
          text: {
            es: 'Cuántas cajas reparten los voluntarios por hora, antes y después del asistente',
            en: 'How many boxes the volunteers hand out per hour, before and after the assistant',
          },
          correct: true,
          why: {
            es: 'Eso es productividad: más trabajo en el mismo tiempo. El 0.93 describe los textos y deja sin responder si salen más cajas.',
            en: 'That is productivity: more work in the same time. The 0.93 describes the texts and leaves open whether more boxes go out.',
          },
        },
        {
          id: 'higher-bertscore',
          text: {
            es: 'Si el BERTScore de los resúmenes pasa de 0.93 con un modelo más grande y más caro',
            en: 'Whether the BERTScore of the summaries goes above 0.93 with a bigger, more expensive model',
          },
          correct: false,
          why: {
            es: 'Sería otra medida de los textos. Un resumen algo mejor puede no cambiar cuánto tarda un voluntario en llenar la caja.',
            en: 'That would be one more measure of the texts. A slightly better summary may not change how long a volunteer takes to fill the box.',
          },
        },
        {
          id: 'number-of-summaries',
          text: {
            es: 'Cuántos resúmenes de familias escribe el asistente en una semana de trabajo',
            en: 'How many family summaries the assistant writes in a working week',
          },
          correct: false,
          why: {
            es: 'Cuenta lo que hace el asistente. Puede escribir muchos resúmenes que los voluntarios no alcanzan a usar.',
            en: 'It counts what the assistant does. It can write many summaries that the volunteers never get to use.',
          },
        },
        {
          id: 'volunteers-like-it',
          text: {
            es: 'Cuántos voluntarios dicen en una encuesta que ahora llenan las cajas más a gusto',
            en: 'How many volunteers say in a survey that they now enjoy filling the boxes more',
          },
          correct: false,
          why: {
            es: 'Es satisfacción, y ayuda a saber si seguirán usando el asistente. El objetivo se cuenta en cajas repartidas.',
            en: 'That is satisfaction, and it helps you know whether they will keep using the assistant. The goal is counted in boxes handed out.',
          },
        },
      ],
    },
    {
      id: 'quiz-license-office',
      type: 'multiple',
      objective: 'compare-versions',
      prompt: {
        es: 'Una oficina de licencias de conducir recibe 2,000 renovaciones al mes por su asistente. Con la versión nueva llega el mismo número. La tasa de tareas completadas baja del 78 al 70%, y el costo de la IA por interacción, de 5 a 4 centavos. La satisfacción sube de 4.2 a 4.6, y contestó la encuesta el 5% de la gente. Un empleado termina lo que queda a medias. ¿Qué dos conclusiones son correctas? Elija dos.',
        en: 'A driver’s license office gets 2,000 renewals a month through its assistant. With the new version, the same number come in. The task completion rate drops from 78 to 70%, and the AI cost per interaction drops from 5 to 4 cents. Satisfaction goes up from 4.2 to 4.6, and 5% of people answered the survey. An employee finishes whatever is left half done. Which two conclusions are right? Choose two.',
      },
      options: [
        {
          id: 'more-for-staff',
          text: {
            es: 'A los empleados les llegan 160 renovaciones más al mes.',
            en: 'The employees get 160 more renewals a month.',
          },
          correct: true,
          why: {
            es: 'Antes quedaba a medias el 22% de 2,000, que son 440. Ahora queda el 30%, que son 600.',
            en: 'Before, 22% of 2,000 were left half done, which is 440. Now 30% are, which is 600.',
          },
        },
        {
          id: 'few-ratings',
          text: {
            es: 'El 4.6 recoge la opinión de una parte pequeña de la gente.',
            en: 'The 4.6 reflects the opinion of a small share of people.',
          },
          correct: true,
          why: {
            es: 'Contestaron unas 100 personas de 2,000. Las que no consiguieron renovar pueden ser justo las que no opinaron.',
            en: 'About 100 people out of 2,000 answered. Those who couldn’t renew may be the very ones who gave no rating.',
          },
        },
        {
          id: 'two-out-of-three',
          text: {
            es: 'La versión nueva es mejor, porque gana en dos de tres medidas.',
            en: 'The new version is better, because it wins on two of three measures.',
          },
          correct: false,
          why: {
            es: 'Las medidas no se cuentan como puntos. La que empeoró es la que dice cuántas renovaciones quedan hechas.',
            en: 'Measures are not counted like points. The one that got worse is the one that says how many renewals get done.',
          },
        },
        {
          id: 'spends-less',
          text: {
            es: 'La oficina gasta un 20% menos en atender las renovaciones.',
            en: 'The office spends 20% less on handling the renewals.',
          },
          correct: false,
          why: {
            es: 'El 20% es solo de la IA, unos 20 dólares al mes. Falta sumar el tiempo de los empleados con 160 renovaciones más.',
            en: 'The 20% is only on the AI, about $20 a month. The employees’ time on 160 more renewals still has to be added.',
          },
        },
        {
          id: 'model-to-blame',
          text: {
            es: 'La tasa bajó porque el modelo de la versión nueva es peor.',
            en: 'The rate dropped because the new version’s model is worse.',
          },
          correct: false,
          why: {
            es: 'El caso no dice por qué bajó. Puede ser la búsqueda, una herramienta o un paso del flujo, y para saberlo hay que abrir las trazas.',
            en: 'The case doesn’t say why it dropped. It may be the search, a tool or a step of the workflow, and finding out means opening the traces.',
          },
        },
      ],
    },
    {
      id: 'quiz-trampolines',
      type: 'single',
      objective: 'locate-failure',
      prompt: {
        es: 'Un centro de trampolines contesta dudas con RAG. Una madre pregunta si su hijo de 6 años puede saltar solo. La traza muestra que llegó un fragmento: «Los menores de 8 años saltan con un adulto». El asistente responde: «Sí, su hijo puede saltar solo». ¿Qué hay que reparar primero?',
        en: 'A trampoline center answers questions with RAG. A mother asks whether her 6-year-old can jump alone. The trace shows that one chunk arrived: “Children under 8 jump with an adult”. The assistant answers: “Yes, your son can jump alone”. What should be repaired first?',
      },
      options: [
        {
          id: 'the-answer',
          text: {
            es: 'La respuesta: pedir en el prompt que respete las condiciones del fragmento',
            en: 'The answer: say in the prompt that it must respect the conditions in the chunk',
          },
          correct: true,
          why: {
            es: 'La búsqueda hizo su parte. La respuesta contradice el fragmento, así que la fidelidad sale baja. Si el prompt ya lo pedía con claridad, el equipo puede comparar otro modelo.',
            en: 'The search did its part. The answer contradicts the chunk, so faithfulness comes out low. If the prompt already asked for this clearly, the team can compare another model.',
          },
        },
        {
          id: 'the-search',
          text: {
            es: 'La búsqueda: cortar las reglas en fragmentos más cortos y cargarlas de nuevo',
            en: 'The search: cut the rules into shorter chunks and load them again',
          },
          correct: false,
          why: {
            es: 'El fragmento que llegó es el que hacía falta. Otra forma de cortar no cambia lo que el modelo hace con él.',
            en: 'The chunk that arrived is the one that was needed. Cutting differently doesn’t change what the model does with it.',
          },
        },
        {
          id: 'the-documents',
          text: {
            es: 'Los documentos: agregar una regla que hable de los niños de 6 años',
            en: 'The documents: add a rule that talks about 6-year-olds',
          },
          correct: false,
          why: {
            es: 'La regla ya los incluye, porque 6 es menos que 8. Habría que escribir una para cada edad, y la respuesta podría ignorarla también.',
            en: 'The rule already covers them, because 6 is under 8. The center would need one for each age, and the answer could ignore that too.',
          },
        },
        {
          id: 'the-workflow',
          text: {
            es: 'El flujo: agregar un paso que le envíe a la madre un recordatorio de la visita',
            en: 'The workflow: add a step that sends the mother a reminder of the visit',
          },
          correct: false,
          why: {
            es: 'Un recordatorio evita que olvide la visita. La respuesta equivocada seguiría ahí.',
            en: 'A reminder keeps her from forgetting the visit. The wrong answer would still be there.',
          },
        },
      ],
    },
    {
      id: 'quiz-hotel-invoices',
      type: 'single',
      objective: 'locate-failure',
      prompt: {
        es: 'En un hotel, un flujo de trabajo lee cada factura, saca el monto y lo anota en las cuentas. Cada uno de los tres pasos sale bien en 90 de cada 100 facturas, y falla por motivos que no dependen de los otros. Al final, solo unas 73 de cada 100 quedan bien anotadas. ¿Qué lo explica?',
        en: 'At a hotel, a workflow reads each invoice, finds the amount and enters it in the accounts. Each of the three steps works for 90 of every 100 invoices, and fails for reasons that don’t depend on the others. In the end, only about 73 of every 100 are entered correctly. What explains it?',
      },
      options: [
        {
          id: 'errors-build-up',
          text: {
            es: 'Los errores de los tres pasos se acumulan en el recorrido completo.',
            en: 'The errors of the three steps build up over the whole run.',
          },
          correct: true,
          why: {
            es: '0.90 × 0.90 × 0.90 da cerca de 0.73. Por eso se mide cada paso y también el recorrido completo.',
            en: '0.90 × 0.90 × 0.90 comes to about 0.73. That is why you measure each step and the whole run too.',
          },
        },
        {
          id: 'last-step-hides',
          text: {
            es: 'El último paso falla mucho más de lo que dice su propia medida.',
            en: 'The last step fails much more often than its own measure says.',
          },
          correct: false,
          why: {
            es: 'Con un 90% en cada paso ya se llega a 73. No hace falta que ninguna medida esté mal.',
            en: 'With 90% at each step you already get to 73. None of the measures has to be wrong.',
          },
        },
        {
          id: 'counted-wrong',
          text: {
            es: 'Alguien contó mal, porque el total debía ser 90, como en cada paso.',
            en: 'Someone miscounted, because the total should be 90, the same as each step.',
          },
          correct: false,
          why: {
            es: 'El total sería 90 si los tres pasos fallaran siempre en las mismas facturas. Aquí fallan por motivos distintos.',
            en: 'The total would be 90 if all three steps failed on the same invoices every time. Here they fail for different reasons.',
          },
        },
        {
          id: 'model-too-small',
          text: {
            es: 'El modelo que lee las facturas es pequeño, y el resto del flujo sale bien.',
            en: 'The model that reads the invoices is small, and the rest of the workflow works fine.',
          },
          correct: false,
          why: {
            es: 'La lectura acierta en 90 de cada 100. Los otros dos pasos también fallan, y mejorar uno solo no llega a 90 en el total.',
            en: 'Reading works for 90 of every 100. The other two steps fail too, and improving just one doesn’t bring the total to 90.',
          },
        },
      ],
    },
    {
      id: 'quiz-dog-shelter',
      type: 'single',
      objective: 'locate-failure',
      prompt: {
        es: 'Un albergue de perros tiene un agente que agenda visitas. Una familia pide pasar la suya del lunes al miércoles. La traza muestra que el agente usó «nueva visita» con la fecha del miércoles, que es correcta, y ahora hay dos visitas. La herramienta correcta era «cambiar visita». En la lista del agente, las dos dicen «agenda una visita en la fecha indicada». ¿Qué hay que reparar?',
        en: 'A dog shelter has an agent that schedules visits. A family asks to move theirs from Monday to Wednesday. The trace shows that the agent used “new visit” with Wednesday’s date, which is right, and now there are two visits. The right tool was “change visit”. In the agent’s list, both say “schedules a visit on the given date”. What needs to be repaired?',
      },
      options: [
        {
          id: 'tool-descriptions',
          text: {
            es: 'Las descripciones, para que digan cuándo se usa cada herramienta',
            en: 'The descriptions, so that they say when each tool is used',
          },
          correct: true,
          why: {
            es: 'El agente elige por lo que lee de cada herramienta, y aquí leía lo mismo en las dos. Después conviene correr todos los casos, por si una descripción nueva estropea otra elección.',
            en: 'The agent chooses from what it reads about each tool, and here it read the same for both. Afterward, run all the cases, in case a new description makes the agent get another choice wrong.',
          },
        },
        {
          id: 'date-format',
          text: {
            es: 'El formato de la fecha, para que incluya el día, el mes y el año',
            en: 'The date format, so that it includes the day, the month and the year',
          },
          correct: false,
          why: {
            es: 'La fecha llegó bien: la visita nueva quedó el miércoles. El error fue crear otra en lugar de mover la que había.',
            en: 'The date arrived correctly: the new visit is on Wednesday. The mistake was creating another one instead of moving the one there was.',
          },
        },
        {
          id: 'rules-search',
          text: {
            es: 'La búsqueda, para que traiga las reglas de visita antes de agendar',
            en: 'The search, so that it brings back the visiting rules before scheduling',
          },
          correct: false,
          why: {
            es: 'La familia no preguntó por ninguna regla. El agente tenía los datos y eligió mal la herramienta.',
            en: 'The family didn’t ask about any rule. The agent had the data and chose the wrong tool.',
          },
        },
        {
          id: 'step-limit',
          text: {
            es: 'El límite de pasos, para que el agente tenga más vueltas y termine',
            en: 'The step limit, to give the agent enough rounds to finish',
          },
          correct: false,
          why: {
            es: 'El agente terminó, con un resultado equivocado. Más vueltas no le dicen cuál es la herramienta correcta.',
            en: 'The agent did finish, with the wrong result. More rounds don’t tell it which tool is the right one.',
          },
        },
      ],
    },
    {
      id: 'quiz-diving-center',
      type: 'multiple',
      objective: 'plan-evaluation',
      prompt: {
        es: 'Un centro de buceo publicó su asistente cuando este resolvió bien sus 50 casos. Dos meses después empezó a ofrecer salidas nocturnas, y la gente pregunta cosas que no están en esos casos. ¿Qué dos acciones ayudan a descubrir las fallas nuevas? Elija dos.',
        en: 'A diving center launched its assistant once it passed its 50 cases. Two months later it started offering night dives, and people are asking things that aren’t in those cases. Which two actions help find the new failures? Choose two.',
      },
      options: [
        {
          id: 'weekly-sample',
          text: {
            es: 'Revisar cada semana una muestra de conversaciones reales',
            en: 'Checking a sample of real conversations every week',
          },
          correct: true,
          why: {
            es: 'Ahí aparecen las preguntas que nadie previó. Las que salgan mal se agregan a los casos.',
            en: 'That is where the questions nobody foresaw turn up. The ones that go wrong are added to the cases.',
          },
        },
        {
          id: 'follow-rate',
          text: {
            es: 'Seguir la tasa de tareas completadas y leer los comentarios',
            en: 'Following the task completion rate and reading the comments',
          },
          correct: true,
          why: {
            es: 'Si la tasa baja desde que hay salidas nocturnas, el equipo sabe dónde mirar. Los comentarios pueden decir qué faltó.',
            en: 'If the rate has dropped since the night dives began, the team knows where to look. The comments may say what was missing.',
          },
        },
        {
          id: 'same-cases-only',
          text: {
            es: 'Correr otra vez los mismos 50 casos, sin agregar ninguno',
            en: 'Running the same 50 cases again, without adding any',
          },
          correct: false,
          why: {
            es: 'Sirven para ver si un cambio rompió algo que funcionaba. Ninguno habla de las salidas nocturnas, así que pueden salir todos bien.',
            en: 'They are useful for seeing whether a change broke something that worked. None of them is about night dives, so they can all come out fine.',
          },
        },
        {
          id: 'trust-launch',
          text: {
            es: 'Dar por buena la evaluación que se hizo antes de publicar',
            en: 'Relying on the evaluation done before launch',
          },
          correct: false,
          why: {
            es: 'Valía para las preguntas de ese momento. El negocio cambió, y la gente pregunta otras cosas.',
            en: 'It held for the questions of that time. The business has changed, and people are asking other things.',
          },
        },
        {
          id: 'public-ranking',
          text: {
            es: 'Comprobar si su modelo subió en un ranking público',
            en: 'Checking whether its model has moved up in a public ranking',
          },
          correct: false,
          why: {
            es: 'El ranking usa las mismas preguntas para todos los modelos, y ninguna es sobre las salidas de este centro.',
            en: 'The ranking uses the same questions for every model, and none is about this center’s dives.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-completion-rate',
      front: {
        es: '¿Qué mide la tasa de tareas completadas?',
        en: 'What does task completion rate measure?',
      },
      back: {
        es: 'La parte de las tareas empezadas que terminan bien, sin que una persona tenga que completarlas.',
        en: 'The share of the tasks started that end well, without a person having to complete them.',
      },
    },
    {
      id: 'card-high-satisfaction',
      front: {
        es: '¿Cómo puede tener buena nota una aplicación que falla mucho?',
        en: 'How can an application that fails a lot get a good rating?',
      },
      back: {
        es: 'La satisfacción solo recoge a quienes contestan. Quien se cansó y se fue no deja nota.',
        en: 'Satisfaction only covers the people who answer. Anyone who gave up and left gives no rating.',
      },
    },
    {
      id: 'card-cheaper-version',
      front: {
        es: 'Una versión cuesta menos por conversación. ¿Qué falta para saber si sale más barata?',
        en: 'A version costs less per conversation. What else do you need to know whether it works out cheaper?',
      },
      back: {
        es: 'Cuántas conversaciones deja sin terminar y cuánto cuesta la persona que las termina.',
        en: 'How many conversations it leaves unfinished, and what the person who finishes them costs.',
      },
    },
    {
      id: 'card-goal-first',
      front: {
        es: '¿Qué se fija primero, el objetivo del negocio o la métrica?',
        en: 'Which comes first, the business goal or the metric?',
      },
      back: {
        es: 'El objetivo. Después, en qué se notaría, y al final, qué se mide. Las métricas técnicas pueden ayudar a explicar el resultado.',
        en: 'The goal. Then how it would show, and last, what is measured. Technical metrics can help explain the result.',
      },
    },
    {
      id: 'card-productivity-engagement',
      front: {
        es: '¿En qué se diferencian la productividad y la participación de los usuarios?',
        en: 'How are productivity and user engagement different?',
      },
      back: {
        es: 'La productividad es el trabajo que alguien termina en un tiempo dado. La participación es cuánto usa la gente la aplicación y si vuelve.',
        en: 'Productivity is the work someone finishes in a given time. Engagement is how much people use the application and whether they come back.',
      },
    },
    {
      id: 'card-rag-failure',
      front: {
        es: 'Un asistente con RAG responde mal. ¿Qué mira primero?',
        en: 'An assistant with RAG answers wrong. What do you look at first?',
      },
      back: {
        es: 'Los fragmentos que llegaron. Si no eran los que hacían falta, revise la búsqueda y los documentos. Si lo eran y estaban al día, falló la respuesta.',
        en: 'The chunks that arrived. If they weren’t the ones needed, check the search and the documents. If they were, and they were up to date, the answer failed.',
      },
    },
    {
      id: 'card-agent-questions',
      front: {
        es: '¿Qué tres cosas se preguntan al evaluar un agente?',
        en: 'What three things do you ask when you evaluate an agent?',
      },
      back: {
        es: 'Si cumplió la meta, si eligió la herramienta correcta y si le pasó los datos correctos.',
        en: 'Whether it reached the goal, whether it chose the right tool and whether it passed the right data.',
      },
    },
    {
      id: 'card-before-after',
      front: {
        es: '¿Con qué se evalúa antes de publicar y con qué después?',
        en: 'What do you use to evaluate before launch, and what do you use after?',
      },
      back: {
        es: 'Antes, con casos guardados y su resultado esperado. Después, con las conversaciones de cada día: es la evaluación en producción.',
        en: 'Before, with saved cases and their expected result. After, with each day’s conversations: that is online evaluation.',
      },
    },
  ],
}
