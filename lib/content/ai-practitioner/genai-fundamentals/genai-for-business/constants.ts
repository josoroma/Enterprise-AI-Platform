import type { Lesson } from '@/lib/content/schema'

export const GENAI_FOR_BUSINESS: Lesson = {
  id: 'genai-for-business',
  title: {
    es: 'El ahorro depende de los casos que la IA sí resuelve',
    en: 'Savings depend on the cases AI really solves',
  },
  summary: {
    es: 'Un modelo cobra 1 centavo por pregunta y otro, 5, y el más barato puede salir más caro. Con las cuentas de una escuela de música calculará si una aplicación de IA generativa ahorra dinero, elegirá la métrica que contesta cada pregunta de negocio y averiguará si una mejora se debe a la IA.',
    en: 'One model charges 1 cent a question and another charges 5, and the cheaper one can end up costing more. With a music school’s numbers, you’ll work out whether a generative AI application saves money, choose the metric that answers each business question, and find out whether an improvement comes from the AI.',
  },
  minutes: 32,
  reviewed: '2026-12-15',
  objectives: [
    {
      id: 'work-out-whether-generative',
      text: {
        es: 'Calcular si una aplicación de IA generativa ahorra dinero, contando los casos que no resuelve.',
        en: 'Work out whether a generative AI application saves money, counting the cases it does not solve.',
      },
      tasks: ['2.2'],
      sections: ['before-you-start', 'cost-per-case', 'first-year'],
    },
    {
      id: 'choose-business-metric-answers',
      text: {
        es: 'Elegir la métrica que contesta una pregunta de negocio concreta.',
        en: 'Choose the metric that answers a specific business question.',
      },
      tasks: ['2.2'],
      sections: ['before-you-start', 'which-number'],
    },
    {
      id: 'recognize-whether-improvement-comes',
      text: {
        es: 'Reconocer si una mejora se debe a la IA o a otra cosa.',
        en: 'Recognize whether an improvement comes from the AI or from something else.',
      },
      tasks: ['2.2'],
      sections: ['was-it-the-ai'],
    },
  ],
  sections: [
    {
      id: 'before-you-start',
      title: {
        es: 'Mida antes de instalar nada',
        en: 'Measure before you install anything',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Wanjiru dirige una escuela de música en línea desde Nairobi, Kenia. Cada mes, sus alumnos le envían 1,200 preguntas: cómo cambiar una clase de horario, cada cuánto se cambian las cuerdas de una guitarra, qué quiere decir un signo de la partitura. Las contestan dos profesoras, a las que casi no les queda tiempo para dar clases. La escuela y todas sus cifras son inventadas.',
            en: 'Wanjiru runs an online music school from Nairobi, Kenya. Every month her students write in with 1,200 questions: how to move a lesson to another time, how often to change guitar strings, what a mark in the sheet music means. Two teachers answer them, which leaves them little time for teaching. The school and all its figures are invented.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Un proveedor le ofrece un asistente de IA generativa (generative AI) que lee cada pregunta y escribe la respuesta por 5 centavos de dólar. Wanjiru quiere saber si eso es barato. Todavía no puede contestar, porque no sabe cuánto le cuesta hoy cada respuesta.',
            en: 'A provider offers her a generative AI (IA generativa) assistant that reads each question and writes the answer for 5 cents. Wanjiru wants to know if that is cheap. She can’t tell yet, because she doesn’t know what each answer costs her today.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Antes de firmar, les pide a las profesoras que durante un mes anoten lo que hacen con cada pregunta. Al final tiene cuatro números:',
            en: 'Before she signs anything, she asks the teachers to write down what they do with each question for a month. At the end she has four numbers:',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: '**Cuántas llegan:** 1,200 al mes.',
              en: '**How many arrive:** 1,200 a month.',
            },
            {
              es: '**Cuánto cuesta cada una:** unos 12 minutos de una profesora. A 15 dólares la hora, son 3 dólares.',
              en: '**What each one costs:** about 12 minutes of a teacher’s time. At $15 an hour, that is $3.',
            },
            {
              es: '**Cuánto espera el alumno:** 9 horas, en promedio.',
              en: '**How long the student waits:** 9 hours, on average.',
            },
            {
              es: '**Cuántas vuelven:** 60, porque la primera respuesta no bastó.',
              en: '**How many come back:** 60, because the first answer wasn’t enough.',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Esos números son su [[baseline|punto de partida]] (baseline): cómo funciona el trabajo antes de la IA.[^ml-lens-monitor-roi] A 3 dólares cada una, las 1,200 preguntas cuestan 3,600 dólares al mes.',
            en: 'Those numbers are her [[baseline|baseline]] (punto de partida): how the work goes before the AI.[^ml-lens-monitor-roi] At $3 each, the 1,200 questions cost $3,600 a month.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Conviene medirlo antes de empezar. Si Wanjiru esperara tres meses y les preguntara a las profesoras cuánto tardaban, ellas recordarían la pregunta que les llevó media hora y no las diez que contestaron en un minuto. El costo de antes parecería más alto, y el ahorro también.[^optimizing-cost-per-task-and-proving-agent-roi]',
            en: 'It pays to measure this before starting. If Wanjiru waited three months and then asked the teachers how long answers used to take, they would remember the question that took half an hour and not the ten they answered in a minute. The old cost would look higher, and so would the savings.[^optimizing-cost-per-task-and-proving-agent-roi]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Con el punto de partida, Wanjiru puede medir la [[efficiency|eficiencia]] (efficiency): si el mismo trabajo cuesta menos tiempo o menos dinero. Hoy las 1,200 preguntas ocupan 240 horas de las profesoras. Si esas mismas 1,200 pasan a ocupar 120 horas, la eficiencia subió. Si son 120 horas porque solo llegaron 600 preguntas, la eficiencia es la misma de antes.',
            en: 'With a baseline, Wanjiru can measure [[efficiency|efficiency]] (eficiencia): whether the same work takes less time or less money. Today the 1,200 questions take 240 hours of the teachers’ time. If the same 1,200 drop to 120 hours, efficiency has gone up. If it is 120 because only 600 questions came in, efficiency is the same as before.',
          },
        },
      ],
    },
    {
      id: 'cost-per-case',
      title: {
        es: 'Cuente también las preguntas que la IA no resuelve',
        en: 'Count the questions the AI doesn’t solve, too',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'El asistente puede usar uno de dos modelos. El Modelo A cobra 1 centavo por cada pregunta que intenta contestar y el Modelo B cobra 5. Ese precio es lo que suman, en promedio, los tokens de una pregunta y de su respuesta. Los dos tienen además una cuota fija de 400 dólares al mes y una puesta en marcha (setup) de 6,000, que se paga una sola vez. Por ahora, compárelos solo por su costo. Otros requisitos, como el idioma o el tiempo de respuesta, vienen más adelante en el curso.',
            en: 'The assistant can run on either of two models. Model A charges 1 cent for each question it tries to answer, and Model B charges 5. That price is what the tokens of a question and its answer come to, on average. Both also have a fixed fee of $400 a month and a setup cost (puesta en marcha) of $6,000, paid once. For now, compare them only on cost. Other requirements, such as language or response time, come later in the course.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Wanjiru le da a cada modelo las mismas 200 preguntas, tomadas del mes que anotaron las profesoras. Una de ellas revisa las respuestas. Cada pregunta es un caso, y está resuelto si la respuesta es correcta y el alumno ya no necesita a nadie más. El Modelo A resuelve 120 (el 60%) y el Modelo B, 160 (el 80%). Las preguntas que queden sin resolver se pagan dos veces: el intento y los 3 dólares de la profesora que las termina.',
            en: 'Wanjiru gives each model the same 200 questions, taken from the month the teachers recorded. One of them checks the answers. Each question is a case, and it counts as solved if the answer is right and the student no longer needs anyone else. Model A solves 120 (60%) and Model B solves 160 (80%). Any question left unsolved is paid for twice: the attempt, and the $3 for the teacher who finishes it.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Antes de mirar el laboratorio, adivine qué cuesta menos al mes: seguir como hoy, el Modelo A o el Modelo B. Después haga dos cambios en el Modelo B y anote cuánto sube su «Total al mes» con cada uno. Primero suba «Cada intento de Modelo B» de 0.05 a 0.10 dólares. Luego devuélvalo a 0.05 y baje «Modelo B resuelve» del 80 al 70%. Al final, responda el reto.',
            en: 'Before you look at the lab, guess which costs less a month: keeping things as they are today, Model A or Model B. Then make two changes to Model B and note how much its “Total a month” goes up each time. First raise “Each attempt by Model B” from $0.05 to $0.10. Then put it back to $0.05 and lower “Model B solves” from 80 to 70%. Last, answer the challenge.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'value-calculator',
            cases: { es: 'preguntas', en: 'questions' },
            person: { es: 'una profesora', en: 'a teacher' },
            options: [
              {
                id: 'today',
                name: { es: 'Como hoy', en: 'As today' },
                perCase: 0,
                solved: 0,
              },
              {
                id: 'model-a',
                name: { es: 'Modelo A', en: 'Model A' },
                perCase: 0.01,
                solved: 60,
                monthly: 400,
                setup: 6000,
              },
              {
                id: 'model-b',
                name: { es: 'Modelo B', en: 'Model B' },
                perCase: 0.05,
                solved: 80,
                monthly: 400,
                setup: 6000,
              },
            ],
            volume: { min: 200, max: 3000, step: 100, start: 1200 },
            personCents: { min: 100, max: 600, step: 25, start: 300 },
            attemptCents: { min: 0, max: 50, step: 1, start: 5 },
            goal: 'model-b',
            finding: {
              es: 'Si cada intento cuesta unos pocos centavos, su precio casi no mueve la cuenta. La mueve la parte que termina en una persona.',
              en: 'When each attempt costs a few cents, its price hardly moves the bill. The part that ends with a person does.',
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Pagar el doble por cada intento añade 60 dólares al mes. Que el modelo resuelva el 70% en lugar del 80 añade 360, porque les deja 120 preguntas más a las profesoras. En esta escuela, una pregunta que contesta una persona cuesta lo mismo que 60 intentos del Modelo B. El precio del intento pesaría mucho más si fuera de 50 centavos, o si contestar a mano costara casi nada.',
            en: 'Paying double for each attempt adds $60 a month. Lowering the share the model solves from 80 to 70% adds $360, because it leaves the teachers 120 more questions. In this school, one question answered by a person costs as much as 60 attempts by Model B. The price of an attempt would weigh much more if it were 50 cents, or if answering by hand cost next to nothing.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Un mes de 1,200 preguntas, en dólares, si el Modelo A resuelve el 60% y el Modelo B, el 80%. Hoy cuesta 3,600',
            en: 'A month of 1,200 questions, in dollars, if Model A solves 60% and Model B solves 80%. Today it costs 3,600',
          },
          columns: [
            { es: 'Qué se paga', en: 'What is paid for' },
            { es: 'Modelo A', en: 'Model A' },
            { es: 'Modelo B', en: 'Model B' },
          ],
          rows: [
            [
              { es: 'Intentos', en: 'Attempts' },
              { es: '12', en: '12' },
              { es: '60', en: '60' },
            ],
            [
              { es: 'Cuota fija', en: 'Fixed fee' },
              { es: '400', en: '400' },
              { es: '400', en: '400' },
            ],
            [
              {
                es: 'Preguntas que termina una profesora, a 3 dólares',
                en: 'Questions finished by a teacher, at $3',
              },
              { es: '1,440 (480 preguntas)', en: '1,440 (480 questions)' },
              { es: '720 (240 preguntas)', en: '720 (240 questions)' },
            ],
            [
              { es: '**Total**', en: '**Total**' },
              { es: '**1,852**', en: '**1,852**' },
              { es: '**1,180**', en: '**1,180**' },
            ],
            [
              { es: 'Por pregunta', en: 'Per question' },
              { es: '1.54', en: '1.54' },
              { es: '0.98', en: '0.98' },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'idea',
          title: {
            es: 'El costo de un caso incluye a la persona que lo termina',
            en: 'The cost of a case includes the person who finishes it',
          },
          body: {
            es: 'Cuando una persona termina lo que la IA no resuelve, el costo promedio de un caso se calcula así: multiplique la parte sin resolver por lo que cuesta esa persona, y sume el precio del intento.[^optimizing-cost-per-task-and-proving-agent-roi] Con el Modelo A: 0.01 + 40% de 3 = 1.21 dólares. Con el Modelo B: 0.05 + 20% de 3 = 0.65. La cuota fija, repartida entre las 1,200 preguntas, añade 0.33 a cada una.',
            en: 'When a person finishes what the AI doesn’t solve, this is how to work out the average cost of a case: multiply the unsolved share by what that person costs, and add the price of the attempt.[^optimizing-cost-per-task-and-proving-agent-roi] With Model A: 0.01 + 40% of 3 = $1.21. With Model B: 0.05 + 20% of 3 = $0.65. The fixed fee, spread over the 1,200 questions, adds $0.33 to each.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-dearer-attempt',
            type: 'single',
            objective: 'work-out-whether-generative',
            prompt: {
              es: 'Una óptica compara dos asistentes para contestar consultas. El primero cobra 2 centavos por intento y resuelve el 50%. El segundo cobra 10 centavos y resuelve el 75%. Una empleada termina las demás, a 2 dólares cada una. No hay otros costos. ¿Con cuál cuesta menos cada consulta?',
              en: 'An eyeglass store compares two assistants for answering inquiries. The first charges 2 cents an attempt and solves 50%. The second charges 10 cents and solves 75%. An employee finishes the rest, at $2 each. There are no other costs. With which one does each inquiry cost less?',
            },
            options: [
              {
                id: 'second-fewer-left',
                text: {
                  es: 'Con el segundo, porque a la empleada le llega la mitad de las consultas que con el primero.',
                  en: 'With the second, because it leaves the employee half as many inquiries as the first does.',
                },
                correct: true,
                why: {
                  es: '0.10 + 25% de 2 = 0.60 dólares, frente a 0.02 + 50% de 2 = 1.02. Los 8 centavos de más en el intento ahorran 50 en trabajo de la empleada.',
                  en: '0.10 + 25% of 2 = $0.60, against 0.02 + 50% of 2 = $1.02. The 8 extra cents per attempt save 50 cents of the employee’s work.',
                },
              },
              {
                id: 'first-cheaper-attempt',
                text: {
                  es: 'Con el primero, porque cada intento cuesta la quinta parte de lo que cuesta el otro.',
                  en: 'With the first, because each attempt costs a fifth of what the other does.',
                },
                correct: false,
                why: {
                  es: 'Eso compara solo los intentos. La mitad de las consultas cuesta además 2 dólares, cien veces el precio del intento.',
                  en: 'That compares only the attempts. Half the inquiries cost another $2 as well, a hundred times the price of the attempt.',
                },
              },
              {
                id: 'same-employee',
                text: {
                  es: 'Con los dos igual, porque la empleada cobra lo mismo en ambos casos.',
                  en: 'The same with both, because the employee costs the same in either case.',
                },
                correct: false,
                why: {
                  es: 'Cada consulta que ella termina cuesta lo mismo, pero el primer asistente le pasa el doble.',
                  en: 'Each inquiry she finishes costs the same, but the first assistant passes her twice as many.',
                },
              },
              {
                id: 'need-volume',
                text: {
                  es: 'No se sabe, porque falta el número de consultas que llegan al mes.',
                  en: 'You can’t tell, because the number of inquiries a month is missing.',
                },
                correct: false,
                why: {
                  es: 'El volumen haría falta para repartir una cuota fija. Aquí no la hay, y el costo por consulta es el mismo con 100 que con 10,000.',
                  en: 'You would need the volume to spread a fixed fee. There isn’t one here, so the cost per inquiry is the same with 100 as with 10,000.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'first-year',
      title: {
        es: 'El ahorro tiene que pagar la puesta en marcha',
        en: 'The savings have to pay for the setup',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'En el reto, el Modelo B tenía que costar menos que hoy y también menos que el Modelo A. Con las cifras de la escuela, eso ocurre cuando resuelve al menos el 62% de las preguntas. Para costar menos que hoy le basta con resolver el 13%. Si resuelve menos, sale más caro que no tener asistente, porque la cuota y los intentos se pagan igual.',
            en: 'In the challenge, Model B had to cost less than today and less than Model A too. With the school’s figures, that happens when it solves at least 62% of the questions. To cost less than today, solving 13% is enough. If it solves less than that, it costs more than having no assistant, because the fee and the attempts are paid either way.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El Modelo B resuelve el 80%, y el mes cuesta 2,420 dólares menos que hoy. En el tercer mes, ese ahorro ya cubre los 6,000 de la puesta en marcha. Es el mes que marca la bandera del laboratorio con los valores del principio.',
            en: 'Model B solves 80%, and the month costs $2,420 less than today. By the third month, those savings have covered the $6,000 setup. That is the month the flag marks in the lab with the first values.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Para saber si el primer año vale la pena, Wanjiru calcula el retorno de la inversión (return on investment, ROI): lo que se gana menos lo que se gasta, dividido entre lo que se gasta.',
            en: 'To see whether the first year is worth it, Wanjiru works out the return on investment (retorno de la inversión, ROI): what you gain minus what you spend, divided by what you spend.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'El primer año con el Modelo B, en dólares',
            en: 'The first year with Model B, in dollars',
          },
          columns: [
            { es: 'Concepto', en: 'Item' },
            { es: 'La cuenta', en: 'The arithmetic' },
          ],
          rows: [
            [
              {
                es: 'Se gana: el tiempo de las profesoras en las 960 preguntas resueltas cada mes',
                en: 'Gained: the teachers’ time on the 960 questions solved each month',
              },
              {
                es: '960 × 3 dólares × 12 meses = 34,560',
                en: '960 × $3 × 12 months = 34,560',
              },
            ],
            [
              {
                es: 'Se gasta: puesta en marcha, cuotas e intentos',
                en: 'Spent: setup, fees and attempts',
              },
              {
                es: '6,000 + (400 + 60) × 12 meses = 11,520',
                en: '6,000 + (400 + 60) × 12 months = 11,520',
              },
            ],
            [
              { es: 'ROI', en: 'ROI' },
              {
                es: '(34,560 − 11,520) ÷ 11,520 = 2, o sea, 200%',
                en: '(34,560 − 11,520) ÷ 11,520 = 2, or 200%',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'A esa cuenta le falta un gasto que muchos equipos olvidan: el tiempo de las personas que revisan lo que hace la IA.[^optimizing-cost-per-task-and-proving-agent-roi] Leer 200 respuestas al mes, a 3 minutos cada una, ocupa 10 horas de una profesora y cuesta 150 dólares. Con esos 1,800 al año, el ROI baja del 200 al 159%. AWS aconseja sumar también lo que cuesta guardar datos, moverlos y supervisar el sistema.[^calculating-the-roi-of-ai]',
            en: 'That calculation leaves out a cost many teams forget: the time people spend checking the AI’s work.[^optimizing-cost-per-task-and-proving-agent-roi] Reading 200 answers a month, at 3 minutes each, takes 10 hours of a teacher’s time and costs $150. With that extra $1,800 a year, the ROI drops from 200 to 159%. AWS advises adding the cost of storing data, moving it and monitoring the system too.[^calculating-the-roi-of-ai]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La cuenta supone además que las preguntas sin resolver toman 12 minutos, como el promedio, y que arreglar una respuesta equivocada no cuesta más que eso. Si a las profesoras les quedan las preguntas más difíciles, o si un alumno se va por un error, el ahorro será menor.',
            en: 'The calculation also assumes that unsolved questions take 12 minutes, like the average, and that fixing a wrong answer costs no more than that. If the teachers are left with the hardest questions, or a student leaves over a mistake, the savings will be smaller.',
          },
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'Decida qué hará con las horas ahorradas',
            en: 'Decide what you will do with the hours saved',
          },
          body: {
            es: 'El cálculo del ROI da por hecho que cada hora que recupera una profesora vale 15 dólares. Es cierto si la escuela paga menos horas, o si las dedica a algo que trae ingresos, como dar más clases. Antes de anotar el ahorro, pregunte qué va a pasar con ese tiempo.',
            en: 'The ROI calculation takes for granted that each hour a teacher gets back is worth $15. This is true if the school pays for fewer hours, or uses them for something that brings in money, such as more lessons. Before you write down the savings, ask what will happen to that time.',
          },
        },
      ],
    },
    {
      id: 'which-number',
      title: {
        es: 'Cada pregunta de negocio tiene su métrica',
        en: 'Each business question has its own metric',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Wanjiru contrata el asistente con el Modelo B. Un mes después, una profesora revisa 200 respuestas elegidas al azar, y 184 son correctas. «Acierta el 92%», le cuenta Wanjiru a su socia. «¿Y eso nos deja más dinero?», pregunta ella. El 92% es la exactitud (accuracy), la parte de todas las respuestas que son correctas, y solo describe las respuestas. El valor de negocio (business value) se mide con otros números.',
            en: 'Wanjiru hires the assistant with Model B. A month later, a teacher checks 200 answers picked at random, and 184 are right. “It gets 92% right,” Wanjiru tells her business partner. “And does that leave us more money?” her partner asks. The 92% is accuracy (exactitud), the share of all answers that are right, and it only describes the answers. Business value (valor de negocio) is measured with other numbers.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Cómo responde y cuánto trabajo ahorra',
            en: 'How well it answers and how much work it saves',
          },
          columns: [
            { es: 'Métrica', en: 'Metric' },
            { es: 'Qué contesta', en: 'What it answers' },
            { es: 'En la escuela', en: 'At the school' },
          ],
          rows: [
            [
              { es: 'Exactitud', en: 'Accuracy' },
              {
                es: '¿Qué parte de las respuestas es correcta?',
                en: 'What share of the answers is right?',
              },
              { es: '184 de 200, el 92%', en: '184 out of 200, or 92%' },
            ],
            [
              { es: 'Eficiencia', en: 'Efficiency' },
              {
                es: '¿Cuánto tiempo o dinero cuesta el mismo trabajo?',
                en: 'How much time or money does the same work take?',
              },
              {
                es: 'De 240 a 58 horas al mes: 48 para contestar 240 preguntas y 10 para revisar',
                en: 'From 240 to 58 hours a month: 48 answering 240 questions and 10 checking',
              },
            ],
            [
              {
                es: '[[cross-domain-performance|Rendimiento entre dominios]] (cross-domain performance)',
                en: '[[cross-domain-performance|Cross-domain performance]] (rendimiento entre dominios)',
              },
              {
                es: '¿Responde igual de bien en todos los temas?',
                en: 'Does it do equally well on every subject?',
              },
              {
                es: '98% en horarios y pagos, 96% en teoría, 76% en cuidado del instrumento',
                en: '98% on schedules and payments, 96% on theory, 76% on instrument care',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Acertar el 92% no quiere decir resolver el 92%. El asistente puede explicar bien cómo se cambia una clase de horario, pero alguien tiene que cambiarla de todos modos. Por eso sigue resolviendo el 80%. AWS advierte sobre un error común: mirar solo métricas técnicas, como la exactitud, sin relacionarlas con un resultado del negocio.[^ml-lens-monitor-roi]',
            en: 'Getting 92% right doesn’t mean solving 92%. The assistant can explain correctly how to move a lesson, but someone still has to move it. That is why it still solves 80%. AWS warns about a common mistake: looking only at technical metrics, such as accuracy, without linking them to a business result.[^ml-lens-monitor-roi]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Un dominio es un campo o un tema, y un promedio puede esconder uno que va mal. De las 50 respuestas revisadas sobre el cuidado del instrumento, 12 tenían errores. Wanjiru corrige primero los documentos que el asistente lee sobre ese tema. La guía del examen nombra el rendimiento entre dominios sin definirlo, así que en este curso lo entendemos como los resultados de la misma aplicación, tema por tema.[^aif-c01-domain-2]',
            en: 'A domain is a field or a subject, and an average can hide one that is going badly. Of the 50 checked answers about instrument care, 12 had mistakes. Wanjiru starts by correcting the documents the assistant reads on that subject. The exam guide names cross-domain performance without defining it, so in this course we take it to mean the results of the same application, subject by subject.[^aif-c01-domain-2]',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Cuánto dinero entra y cuánto queda',
            en: 'How much money comes in and how much is left',
          },
          columns: [
            { es: 'Métrica', en: 'Metric' },
            { es: 'Qué contesta', en: 'What it answers' },
            { es: 'En la escuela', en: 'At the school' },
          ],
          rows: [
            [
              {
                es: '[[conversion-rate|Tasa de conversión]] (conversion rate)',
                en: '[[conversion-rate|Conversion rate]] (tasa de conversión)',
              },
              {
                es: '¿Qué parte de los visitantes da el paso que usted busca?[^nngroup-conversion-rates]',
                en: 'What share of visitors takes the step you want?[^nngroup-conversion-rates]',
              },
              {
                es: '480 de 20,000 visitantes reservan una primera clase gratuita: el 2.4%',
                en: '480 of 20,000 visitors book a free first lesson: 2.4%',
              },
            ],
            [
              {
                es: '[[average-revenue-per-user|Ingreso promedio por usuario]] (average revenue per user)',
                en: '[[average-revenue-per-user|Average revenue per user]] (ingreso promedio por usuario)',
              },
              {
                es: '¿Cuánto ingresa por cada alumno en un período?[^stripe-arpu]',
                en: 'How much comes in from each student in a period?[^stripe-arpu]',
              },
              {
                es: '18,000 dólares al mes ÷ 600 alumnos = 30 dólares',
                en: '$18,000 a month ÷ 600 students = $30',
              },
            ],
            [
              {
                es: '[[customer-lifetime-value|Valor del cliente en el tiempo]] (customer lifetime value)',
                en: '[[customer-lifetime-value|Customer lifetime value]] (valor del cliente en el tiempo)',
              },
              {
                es: '¿Cuánto paga un alumno en todo el tiempo que se queda?[^saas-growth-metrics-what-to-track-at-each]',
                en: 'How much does a student pay over their whole stay?[^saas-growth-metrics-what-to-track-at-each]',
              },
              {
                es: '30 dólares × 14 meses = 420 dólares, antes de restar costos',
                en: '$30 × 14 months = $420, before costs',
              },
            ],
            [
              { es: 'ROI', en: 'ROI' },
              {
                es: '¿Se gana más de lo que se gasta?',
                en: 'Do you gain more than you spend?',
              },
              {
                es: '159% previsto para el primer año, con la revisión incluida',
                en: '159% expected for the first year, checking included',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'El ingreso promedio por usuario y el valor del cliente en el tiempo se parecen, pero uno mira un período y el otro, toda la relación.[^stripe-arpu] Suponga que los alumnos, mejor atendidos, se quedan 16 meses en lugar de 14 y siguen pagando 30 dólares. El ingreso promedio por usuario no cambia. El valor de cada alumno sube de 420 a 480 dólares.',
            en: 'Average revenue per user and customer lifetime value look alike, but one covers a period and the other the whole relationship.[^stripe-arpu] Suppose that students, with better service, stay 16 months instead of 14 and still pay $30. Average revenue per user doesn’t change. The lifetime value of each student goes from $420 to $480.',
          },
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'En la guía en español, «valor empresarial» es el valor de negocio',
            en: 'In the Spanish exam guide, “valor empresarial” is business value',
          },
          body: {
            es: 'La misma guía llama «desempeño entre dominios» al rendimiento entre dominios, y «valor del ciclo de vida del cliente» al valor del cliente en el tiempo.[^aif-c01-domain-2-es]',
            en: 'The same guide says “desempeño entre dominios” for cross-domain performance, and “valor del ciclo de vida del cliente” for customer lifetime value.[^aif-c01-domain-2-es]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-more-signups',
            type: 'single',
            objective: 'choose-business-metric-answers',
            prompt: {
              es: 'Una academia de cocina agrega un asistente a su sitio web. Entran 8,000 visitantes al mes, igual que antes. Antes se inscribían 160 y ahora se inscriben 240. Cada inscrito paga lo mismo y se queda el mismo tiempo que antes. ¿Qué métrica subió?',
              en: 'A cooking school adds an assistant to its website. It gets 8,000 visitors a month, the same as before. It used to have 160 sign-ups and now it has 240. Each person who signs up pays the same and stays as long as before. Which metric went up?',
            },
            options: [
              {
                id: 'conversion',
                text: {
                  es: 'La tasa de conversión, porque se inscribe una parte mayor de los visitantes.',
                  en: 'The conversion rate, because a larger share of visitors signs up.',
                },
                correct: true,
                why: {
                  es: '160 ÷ 8,000 es el 2%, y 240 ÷ 8,000, el 3%. La métrica dice cuánto subió. Para saber si fue por el asistente hace falta otra comparación.',
                  en: '160 ÷ 8,000 is 2%, and 240 ÷ 8,000 is 3%. The metric says how much it rose. Knowing whether the assistant caused it takes another comparison.',
                },
              },
              {
                id: 'revenue-per-user',
                text: {
                  es: 'El ingreso promedio por usuario, porque ahora paga más gente cada mes.',
                  en: 'Average revenue per user, because more people now pay.',
                },
                correct: false,
                why: {
                  es: 'Sube el ingreso total y sube también el número de inscritos entre los que se divide. Como cada uno paga lo mismo, el promedio no se mueve.',
                  en: 'Total revenue rises, and so does the number of people it is divided by. Since each one pays the same, the average doesn’t move.',
                },
              },
              {
                id: 'lifetime-value',
                text: {
                  es: 'El valor del cliente en el tiempo, porque la academia gana más clientes.',
                  en: 'Customer lifetime value, because the school gains customers.',
                },
                correct: false,
                why: {
                  es: 'Esa métrica mira lo que paga una persona mientras es clienta. Subiría si pagara más al mes o si se quedara más tiempo.',
                  en: 'That metric looks at what one person pays for as long as they are a customer. It would rise if they paid more a month or stayed longer.',
                },
              },
              {
                id: 'accuracy',
                text: {
                  es: 'La exactitud, porque más inscritos indican que el asistente acierta más.',
                  en: 'Accuracy, because more sign-ups mean more right answers.',
                },
                correct: false,
                why: {
                  es: 'Para conocer la exactitud hay que revisar las respuestas. Las inscripciones no dicen cuántas eran correctas.',
                  en: 'To know the accuracy, someone has to check the answers. Sign-ups don’t say how many of them were right.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'was-it-the-ai',
      title: {
        es: '¿Fue el asistente o fue enero?',
        en: 'Was it the assistant, or was it January?',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'En enero, Wanjiru quiere poner el asistente en la página principal, para que atienda también a quienes todavía no son alumnos. Espera que más visitantes reserven la primera clase gratuita. Pero las reservas suben todos los eneros, aunque no haya asistente. Si solo mira el resultado del mes, no sabrá qué parte se debe a él.',
            en: 'In January, Wanjiru wants to put the assistant on the home page, so that it also helps people who aren’t students yet. She hopes more visitors will book the free first lesson. But bookings go up every January, assistant or no assistant. If she only looks at the month’s result, she won’t know which part is due to it.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Por eso el sitio reparte a los visitantes al azar. La mitad ve la página con el asistente y la otra mitad ve la de siempre. Los que ven la de siempre son el [[control-group|grupo de control]] (control group). Comparar así dos versiones se llama prueba A/B (A/B testing).[^personalize-ab-testing]',
            en: 'So the site splits visitors at random. Half of them see the page with the assistant, and the other half see the usual one. Those who see the usual one are the [[control-group|control group]] (grupo de control). Comparing two versions like this is called A/B testing (prueba A/B).[^personalize-ab-testing]',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Las reservas de enero en cada grupo',
            en: 'January bookings in each group',
          },
          columns: [
            { es: 'Grupo', en: 'Group' },
            { es: 'Reservas', en: 'Bookings' },
            { es: 'Tasa de conversión', en: 'Conversion rate' },
          ],
          rows: [
            [
              {
                es: 'De control, sin asistente',
                en: 'Control, no assistant',
              },
              {
                es: '300 de 10,000 visitantes',
                en: '300 of 10,000 visitors',
              },
              { es: '3.0%', en: '3.0%' },
            ],
            [
              { es: 'Con asistente', en: 'With the assistant' },
              {
                es: '360 de 10,000 visitantes',
                en: '360 of 10,000 visitors',
              },
              { es: '3.6%', en: '3.6%' },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'En diciembre, la tasa fue del 2.4%. Quien compare ese número con el 3.6% dirá que el asistente la subió 1.2 puntos. El grupo de control muestra que en enero llegó al 3.0% sin él. Al asistente le corresponde la diferencia entre los dos grupos: 0.6 puntos, es decir, 60 reservas más por cada 10,000 visitantes.',
            en: 'In December, the rate was 2.4%. Anyone who compares that with the 3.6% will say the assistant raised it by 1.2 points. The control group shows that in January it reached 3.0% without the assistant. The assistant’s part is the difference between the two groups: 0.6 points, or 60 more bookings for every 10,000 visitors.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La comparación sirve porque los dos grupos entraron en los mismos días y lo único distinto era el asistente. También importa que haya muchos visitantes. Con 20 visitantes por grupo, una sola reserva mueve la tasa 5 puntos, y la diferencia puede ser casualidad. En su guía sobre pruebas A/B de recomendaciones, AWS aconseja comprobar que haya suficientes personas y vigilar causas externas, como un feriado o una campaña.[^personalize-ab-testing]',
            en: 'The comparison works because both groups came in on the same days and the only thing that differed was the assistant. It also matters that there were many visitors. With 20 visitors in a group, a single booking moves the rate by 5 points, and the difference may be chance. In its guidance on A/B testing for recommendations, AWS advises checking that there are enough people and watching for outside causes, such as a holiday or a campaign.[^personalize-ab-testing]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Un buen enero no asegura un buen marzo. Cambian las preguntas, el uso y los precios, así que AWS aconseja seguir el ROI de forma continua en lugar de calcularlo una sola vez.[^gen-ai-lifecycle-operational-excellence-prod-value] Wanjiru anota cada mes:',
            en: 'A good January doesn’t guarantee a good March. Questions, usage and prices change, so AWS advises tracking ROI continuously instead of working it out once.[^gen-ai-lifecycle-operational-excellence-prod-value] Every month, Wanjiru writes down:',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: 'Qué parte de las preguntas resuelve el asistente.',
              en: 'What share of the questions the assistant solves.',
            },
            {
              es: 'Cuántas preguntas llegan y cuánto paga por los intentos.',
              en: 'How many questions arrive and what she pays for the attempts.',
            },
            {
              es: 'Cuántas horas dedican las profesoras a contestar y a revisar.',
              en: 'How many hours the teachers spend answering and checking.',
            },
            {
              es: 'La exactitud en cada tema y lo que opinan los alumnos.',
              en: 'The accuracy on each subject and what students think.',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'En marzo, la escuela abre clases de violín. El asistente no tiene documentos sobre violín, y la parte resuelta baja del 80 al 71%. Con 1,200 preguntas, el mes cuesta 1,504 dólares en lugar de 1,180, sin contar la revisión. Sigue muy por debajo de los 3,600 que costaba sin asistente. Wanjiru nota la baja en su lista, encuentra el tema que falla y le da al asistente los apuntes de violín.',
            en: 'In March, the school starts offering violin. The assistant has no documents about the violin, and the share it solves falls from 80 to 71%. With 1,200 questions, the month costs $1,504 instead of $1,180, not counting the checking. That is still far below the $3,600 it cost without an assistant. Wanjiru spots the drop on her list, finds the subject that is failing and gives the assistant the violin notes.',
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'Mida el punto de partida antes de instalar la IA: cuántos casos hay, cuánto cuesta cada uno, cuánto se espera y cuántos salen mal.',
      en: 'Measure the baseline before you install the AI: how many cases there are, what each one costs, how long people wait and how many go wrong.',
    },
    {
      es: 'Para el costo promedio de un caso, multiplique la parte que la IA no resuelve por lo que cuesta la persona que la termina. Sume el precio del intento y lo que le toca de la cuota fija.',
      en: 'For the average cost of a case, multiply the share the AI doesn’t solve by what the person who finishes it costs. Add the price of the attempt and the case’s part of the fixed fee.',
    },
    {
      es: 'El modelo que cobra menos por intento puede salir más caro si deja más casos sin resolver.',
      en: 'The model that charges less per attempt can cost more if it leaves more cases unsolved.',
    },
    {
      es: 'La exactitud y el rendimiento entre dominios dicen qué tan bien responde la aplicación. La eficiencia, la tasa de conversión, el ingreso promedio por usuario, el valor del cliente en el tiempo y el ROI dicen qué cambia en el negocio.',
      en: 'Accuracy and cross-domain performance tell you how well the application answers. Efficiency, conversion rate, average revenue per user, customer lifetime value and ROI tell you what changes for the business.',
    },
    {
      es: 'El ingreso promedio por usuario mira un período. El valor del cliente en el tiempo mira toda la relación.',
      en: 'Average revenue per user covers a period. Customer lifetime value covers the whole relationship.',
    },
    {
      es: 'Para saber qué parte de una mejora se debe a la IA, reparta a las personas al azar y compare con un grupo de control en las mismas fechas.',
      en: 'To find out which part of an improvement comes from the AI, split people at random and compare with a control group over the same dates.',
    },
  ],
  terms: [
    {
      id: 'baseline',
      term: { es: 'punto de partida', en: 'baseline' },
      definition: {
        es: 'Los números de un trabajo antes de cambiarlo. Con ellos se compara lo que pasa después.',
        en: 'The numbers of a job before you change it. What happens afterward is compared with them.',
      },
    },
    {
      id: 'efficiency',
      term: { es: 'eficiencia', en: 'efficiency' },
      definition: {
        es: 'Cuánto trabajo se hace con cierto tiempo o dinero. Sube cuando el mismo trabajo cuesta menos.',
        en: 'How much work gets done for a given amount of time or money. It goes up when the same work takes less.',
      },
    },
    {
      id: 'cross-domain-performance',
      term: {
        es: 'rendimiento entre dominios',
        en: 'cross-domain performance',
      },
      definition: {
        es: 'Qué tan bien funciona la misma aplicación en cada tema o campo. Muestra lo que un promedio esconde.',
        en: 'How well the same application does in each subject or field. It shows what an average hides.',
      },
    },
    {
      id: 'conversion-rate',
      term: { es: 'tasa de conversión', en: 'conversion rate' },
      definition: {
        es: 'Parte de los visitantes que da el paso que usted busca, como reservar, inscribirse o comprar.',
        en: 'The share of visitors who take the step you want, such as booking, signing up or buying.',
      },
    },
    {
      id: 'average-revenue-per-user',
      term: {
        es: 'ingreso promedio por usuario',
        en: 'average revenue per user',
      },
      definition: {
        es: 'Los ingresos de un período divididos entre los usuarios de ese período.',
        en: 'The revenue of a period divided by the users in that period.',
      },
    },
    {
      id: 'customer-lifetime-value',
      term: {
        es: 'valor del cliente en el tiempo',
        en: 'customer lifetime value',
      },
      definition: {
        es: 'Lo que un cliente paga durante toda su relación con la empresa. Una forma corta de calcularlo es multiplicar lo que paga al mes por los meses que se queda.',
        en: 'What a customer pays over their whole relationship with the business. A short way to work it out is to multiply what they pay a month by the months they stay.',
      },
    },
    {
      id: 'control-group',
      term: { es: 'grupo de control', en: 'control group' },
      definition: {
        es: 'Personas elegidas al azar que no reciben el cambio. Muestran qué habría pasado sin él.',
        en: 'People chosen at random who don’t get the change. They show what would have happened without it.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-no-baseline',
      type: 'single',
      objective: 'work-out-whether-generative',
      prompt: {
        es: 'Blanca vende uniformes escolares. Hace tres meses puso un asistente que contesta consultas sobre tallas. Hoy le preguntan cuánto tiempo ahorra y no puede decirlo: solo sabe cuánto trabajo hay ahora. ¿Qué debió hacer?',
        en: 'Blanca sells school uniforms. Three months ago she added an assistant that answers inquiries about sizes. Now someone asks how much time it saves and she can’t say: she only knows how much work there is today. What should she have done?',
      },
      hint: {
        es: 'Para decir cuánto bajó algo hacen falta dos números.',
        en: 'To say how much something fell, you need two numbers.',
      },
      options: [
        {
          id: 'measure-before',
          text: {
            es: 'Anotar, antes de ponerlo, cuántas consultas llegaban y cuánto tiempo tomaban.',
            en: 'Written down, before adding it, how many inquiries came in and how long they took.',
          },
          correct: true,
          why: {
            es: 'Ese es el punto de partida. Con él podría comparar cuánto tiempo tomaba antes el mismo número de consultas y cuánto toma ahora.',
            en: 'That is the baseline. With it, she could compare how long the same number of inquiries took before and how long it takes now.',
          },
        },
        {
          id: 'time-assistant',
          text: {
            es: 'Anotar, desde el primer día, cuántos segundos tarda el asistente.',
            en: 'Written down, from day one, how many seconds the assistant takes to answer.',
          },
          correct: false,
          why: {
            es: 'Eso describe al asistente. El ahorro se mide contra el tiempo que dedicaban las personas, y ese número sigue faltando.',
            en: 'That describes the assistant. The saving is measured against the time people used to spend, and that number is still missing.',
          },
        },
        {
          id: 'ask-staff',
          text: {
            es: 'Pedir a los empleados que calculen de memoria cuánto tardaban antes.',
            en: 'Asked the staff to work out from memory how long they used to take.',
          },
          correct: false,
          why: {
            es: 'Los empleados recordarán mejor las consultas largas que las rápidas. Con esos cálculos, el asistente parecería ahorrar más de lo que ahorra.',
            en: 'The staff will remember the long inquiries better than the quick ones. With those estimates, the assistant would seem to save more than it does.',
          },
        },
        {
          id: 'better-model',
          text: {
            es: 'Elegir, antes de ponerlo, el modelo con la exactitud más alta de todos.',
            en: 'Chosen, before adding it, the model with the highest accuracy of all.',
          },
          correct: false,
          why: {
            es: 'Un modelo más exacto contesta mejor. Aun así, Blanca no sabría cuánto trabajo había antes de usarlo.',
            en: 'A more accurate model answers better. Even so, Blanca wouldn’t know how much work there was before it.',
          },
        },
      ],
    },
    {
      id: 'practice-quotes-faster',
      type: 'single',
      objective: 'choose-business-metric-answers',
      prompt: {
        es: 'Cecilio tiene una imprenta que prepara 300 presupuestos al mes. Con un asistente que escribe el borrador, sus empleados preparan los mismos 300 en 50 horas, en lugar de 100. Las ventas, los precios y los clientes no han cambiado. ¿Qué métrica mejoró?',
        en: 'Cecilio has a print shop that prepares 300 quotes a month. With an assistant that writes the draft, his staff prepares the same 300 in 50 hours instead of 100. Sales, prices and customers haven’t changed. Which metric improved?',
      },
      hint: {
        es: 'Fíjese en lo que quedó igual y en lo que bajó.',
        en: 'Look at what stayed the same and what went down.',
      },
      options: [
        {
          id: 'efficiency',
          text: { es: 'La eficiencia', en: 'Efficiency' },
          correct: true,
          why: {
            es: 'El mismo trabajo toma la mitad del tiempo. Será dinero cuando la imprenta pague menos horas o las use en algo que venda.',
            en: 'The same work takes half the time. It will become money when the shop pays for fewer hours or uses them for something it sells.',
          },
        },
        {
          id: 'conversion',
          text: { es: 'La tasa de conversión', en: 'Conversion rate' },
          correct: false,
          why: {
            es: 'Subiría si una parte mayor de los presupuestos terminara en venta. Las ventas siguen iguales.',
            en: 'It would rise if a larger share of the quotes ended in a sale. Sales are the same.',
          },
        },
        {
          id: 'revenue-per-user',
          text: {
            es: 'El ingreso promedio por usuario',
            en: 'Average revenue per user',
          },
          correct: false,
          why: {
            es: 'Con las mismas ventas y los mismos clientes, la división da lo mismo que antes.',
            en: 'With the same sales and the same customers, the division gives the same result as before.',
          },
        },
        {
          id: 'lifetime-value',
          text: {
            es: 'El valor del cliente en el tiempo',
            en: 'Customer lifetime value',
          },
          correct: false,
          why: {
            es: 'Haría falta que los clientes compraran durante más tiempo o gastaran más. Aquí cambió el trabajo de los empleados.',
            en: 'Customers would have to keep buying for longer or spend more. What changed here is the work of the staff.',
          },
        },
      ],
    },
    {
      id: 'practice-movers-month',
      type: 'single',
      objective: 'work-out-whether-generative',
      prompt: {
        es: 'Anselmo tiene una empresa de mudanzas que recibe 500 consultas al mes. Un asistente cobra 0.10 dólares por cada una, resuelve el 70% y tiene una cuota fija de 100 dólares al mes. Un empleado termina las demás, a 4 dólares cada una. ¿Cuánto cuesta el mes con el asistente?',
        en: 'Anselmo has a moving company that gets 500 inquiries a month. An assistant charges $0.10 for each one, solves 70% and has a fixed fee of $100 a month. An employee finishes the rest, at $4 each. How much does the month cost with the assistant?',
      },
      hint: {
        es: 'Son tres partes: los intentos, la cuota fija y las consultas que termina el empleado.',
        en: 'There are three parts: the attempts, the fixed fee and the inquiries the employee finishes.',
      },
      options: [
        {
          id: 'all-three',
          text: { es: '750 dólares', en: '$750' },
          correct: true,
          why: {
            es: '500 × 0.10 = 50 de intentos, 100 de cuota fija y 150 consultas × 4 = 600 del empleado. Sin asistente, las 500 costarían 2,000.',
            en: '500 × 0.10 = 50 for attempts, 100 for the fixed fee, and 150 inquiries × 4 = 600 for the employee. Without the assistant, all 500 would cost $2,000.',
          },
        },
        {
          id: 'no-person',
          text: { es: '150 dólares', en: '$150' },
          correct: false,
          why: {
            es: 'Eso es lo que cobra el proveedor. Faltan las 150 consultas sin resolver, que son la mayor parte del gasto.',
            en: 'That is what the provider charges. The 150 unsolved inquiries are missing, and they are most of the cost.',
          },
        },
        {
          id: 'no-fixed',
          text: { es: '650 dólares', en: '$650' },
          correct: false,
          why: {
            es: 'Suma los intentos y el trabajo del empleado, y olvida la cuota fija. Esos 100 se pagan aunque no llegue ninguna consulta.',
            en: 'It adds the attempts and the employee’s work, and forgets the fixed fee. That $100 is due even if no inquiry comes in.',
          },
        },
        {
          id: 'all-by-person',
          text: { es: '2,150 dólares', en: '$2,150' },
          correct: false,
          why: {
            es: 'Esa cuenta supone que el empleado contesta las 500. Solo le llega el 30%: las que el asistente no resuelve.',
            en: 'That assumes the employee answers all 500. Only 30% reach him, the ones the assistant doesn’t solve.',
          },
        },
      ],
    },
    {
      id: 'practice-library-questions',
      type: 'multiple',
      objective: 'choose-business-metric-answers',
      prompt: {
        es: 'El asistente de una biblioteca acierta el 90% en promedio. La directora quiere saber dos cosas: si acierta igual en horarios, préstamos y multas, y si el personal dedica menos horas a las mismas consultas. ¿Qué dos métricas se lo dicen? Elija dos.',
        en: 'A library’s assistant gets 90% right on average. The director wants to know two things: whether it does equally well on opening hours, loans and fines, and whether the staff spends fewer hours on the same inquiries. Which two metrics tell her? Choose two.',
      },
      hint: {
        es: 'Primero quiere comparar temas. Después, horas de trabajo.',
        en: 'First she wants to compare subjects. Then, hours of work.',
      },
      options: [
        {
          id: 'cross-domain',
          text: {
            es: 'El rendimiento entre dominios',
            en: 'Cross-domain performance',
          },
          correct: true,
          why: {
            es: 'Mira cada tema por separado. Un 90% de promedio puede salir de acertar casi todo en horarios y fallar mucho en multas.',
            en: 'It looks at each subject separately. An average of 90% can come from getting almost everything right on hours and a lot wrong on fines.',
          },
        },
        {
          id: 'efficiency',
          text: { es: 'La eficiencia', en: 'Efficiency' },
          correct: true,
          why: {
            es: 'Compara las horas que toma el mismo trabajo, antes y después del asistente.',
            en: 'It compares the hours the same work takes, before and after the assistant.',
          },
        },
        {
          id: 'conversion',
          text: { es: 'La tasa de conversión', en: 'Conversion rate' },
          correct: false,
          why: {
            es: 'Serviría para saber qué parte de los visitantes del sitio saca un carné. La directora no pregunta eso.',
            en: 'It would show what share of the website’s visitors get a library card. The director isn’t asking that.',
          },
        },
        {
          id: 'lifetime-value',
          text: {
            es: 'El valor del cliente en el tiempo',
            en: 'Customer lifetime value',
          },
          correct: false,
          why: {
            es: 'Dice cuánto paga una persona durante toda la relación. La directora pregunta por aciertos y por horas.',
            en: 'It says how much a person pays over the whole relationship. The director is asking about right answers and hours.',
          },
        },
        {
          id: 'revenue-per-user',
          text: {
            es: 'El ingreso promedio por usuario',
            en: 'Average revenue per user',
          },
          correct: false,
          why: {
            es: 'Divide ingresos entre usuarios. No distingue los temas ni cuenta el trabajo del personal.',
            en: 'It divides revenue by users. It doesn’t tell subjects apart or count the staff’s work.',
          },
        },
      ],
    },
    {
      id: 'practice-where-to-push',
      type: 'single',
      objective: 'work-out-whether-generative',
      prompt: {
        es: 'El servicio técnico de una marca de licuadoras recibe 2,000 casos al mes. El asistente cobra 3 centavos por caso, más 600 dólares fijos al mes, y resuelve el 65%. Los demás los termina una persona, a 5 dólares cada uno. ¿Qué cambio baja más el costo del mes?',
        en: 'The support team of a blender brand gets 2,000 cases a month. The assistant charges 3 cents a case, plus a fixed $600 a month, and solves 65%. A person finishes the rest, at $5 each. Which change lowers the month’s cost the most?',
      },
      hint: {
        es: 'Calcule cuántos dólares quita cada cambio.',
        en: 'Work out how many dollars each change takes off.',
      },
      options: [
        {
          id: 'more-solved',
          text: {
            es: 'Que el asistente resuelva el 70% de los casos',
            en: 'Having the assistant solve 70% of the cases',
          },
          correct: true,
          why: {
            es: 'Cinco puntos más son 100 casos que ya no llegan a una persona: 100 × 5 = 500 dólares menos.',
            en: 'Five points more means 100 cases that no longer reach a person: 100 × 5 = $500 less.',
          },
        },
        {
          id: 'free-attempts',
          text: {
            es: 'Que el proveedor deje de cobrar los intentos',
            en: 'Having the provider stop charging for attempts',
          },
          correct: false,
          why: {
            es: 'Todos los intentos del mes cuestan 2,000 × 0.03 = 60 dólares. Ni siquiera regalados cambian mucho la cuenta.',
            en: 'All the attempts in the month cost 2,000 × 0.03 = $60. Even for free, they don’t change the bill much.',
          },
        },
        {
          id: 'lower-fee',
          text: {
            es: 'Que la cuota fija baje de 600 a 400 dólares al mes',
            en: 'Having the fixed fee drop from $600 to $400 a month',
          },
          correct: false,
          why: {
            es: 'Quita 200 dólares, menos de la mitad de lo que se ahorra al resolver 100 casos más.',
            en: 'It takes off $200, less than half of what solving 100 more cases saves.',
          },
        },
        {
          id: 'cheaper-person',
          text: {
            es: 'Que cada caso de una persona cueste 4.50 dólares',
            en: 'Having each case a person finishes cost $4.50',
          },
          correct: false,
          why: {
            es: 'A una persona le llegan 700 casos. A 50 centavos menos cada uno, son 350 dólares.',
            en: 'A person gets 700 cases. At 50 cents less each, that is $350.',
          },
        },
      ],
    },
    {
      id: 'practice-water-park',
      type: 'single',
      objective: 'recognize-whether-improvement-comes',
      prompt: {
        es: 'Zulema administra un parque acuático donde el verano empieza en diciembre. Ese mes puso un asistente en la página, y las ventas duplicaron las de noviembre. ¿Qué comparación le dice mejor cuánto se debe al asistente?',
        en: 'Zulema manages a water park in a place where summer starts in December. That month she put an assistant on the website, and sales were double November’s. Which comparison best tells her how much is due to the assistant?',
      },
      hint: {
        es: 'Busque la comparación en la que lo único distinto sea el asistente.',
        en: 'Look for the comparison in which the only difference is the assistant.',
      },
      options: [
        {
          id: 'random-half',
          text: {
            es: 'Las ventas de enero con el asistente visible para la mitad de los visitantes, elegida al azar, y las de la otra mitad.',
            en: 'January sales to half the visitors, chosen at random to see the assistant, and to the other half.',
          },
          correct: true,
          why: {
            es: 'El calor, los precios y los anuncios son iguales para las dos mitades. La diferencia entre ellas corresponde al asistente.',
            en: 'The heat, the prices and the ads are the same for both halves. The difference between them belongs to the assistant.',
          },
        },
        {
          id: 'last-year',
          text: {
            es: 'Las ventas de este diciembre, con el asistente en la página, y las de diciembre del año pasado, cuando todavía no lo había.',
            en: 'Sales this December, with the assistant on the website, and sales last December, when it wasn’t there yet.',
          },
          correct: false,
          why: {
            es: 'Quita el efecto de la temporada, y por eso es mejor que mirar noviembre. Pero en un año cambian también los precios, los anuncios y el clima.',
            en: 'It removes the effect of the season, so it beats looking at November. But over a year, prices, ads and the weather change too.',
          },
        },
        {
          id: 'talked-and-bought',
          text: {
            es: 'Las ventas a quienes hablaron con el asistente en diciembre y las ventas a quienes entraron a la página y no lo usaron.',
            en: 'Sales to people who talked to the assistant in December and sales to people who visited the website and didn’t use it.',
          },
          correct: false,
          why: {
            es: 'Quien se toma el tiempo de preguntar quizá ya pensaba comprar. Los dos grupos eran distintos antes de usar el asistente.',
            en: 'People who take the time to ask may have been planning to buy already. The two groups were different before they used the assistant.',
          },
        },
        {
          id: 'first-week',
          text: {
            es: 'Las ventas de la última semana de noviembre y las de la primera semana de diciembre, cuando el asistente empezó.',
            en: 'Sales in the last week of November and sales in the first week of December, when the assistant started.',
          },
          correct: false,
          why: {
            es: 'Acerca las fechas, pero el verano empezó a la vez que el asistente. No se puede separar una causa de la otra.',
            en: 'It brings the dates closer, but summer began at the same time as the assistant. One cause can’t be separated from the other.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-few-solved',
      type: 'single',
      objective: 'work-out-whether-generative',
      prompt: {
        es: 'Una agencia de empleo contesta 800 consultas al mes, a 1.50 dólares cada una. Un asistente cobraría 0.10 por consulta y 200 fijos al mes, y resolvería el 20%. Las demás las terminaría el personal, al mismo costo de hoy. ¿Qué pasaría con el costo del mes?',
        en: 'A job agency answers 800 inquiries a month, at $1.50 each. An assistant would charge $0.10 per inquiry and a fixed $200 a month, and would solve 20%. The staff would finish the rest, at today’s cost. What would happen to the month’s cost?',
      },
      options: [
        {
          id: 'up-40',
          text: { es: 'Subiría 40 dólares', en: 'It would go up by $40' },
          correct: true,
          why: {
            es: 'Hoy son 800 × 1.50 = 1,200. Con el asistente: 80 de intentos, 200 fijos y 640 × 1.50 = 960 del personal, 1,240 en total. Resuelve muy pocas consultas para pagar su cuota.',
            en: 'Today it is 800 × 1.50 = $1,200. With the assistant: 80 for attempts, 200 fixed and 640 × 1.50 = 960 for staff, $1,240 in all. It solves too few inquiries to pay for its fee.',
          },
        },
        {
          id: 'down-240',
          text: { es: 'Bajaría 240 dólares', en: 'It would go down by $240' },
          correct: false,
          why: {
            es: 'Eso vale el trabajo que se evita: 160 consultas × 1.50. Falta restarle los 280 que cobra el asistente.',
            en: 'That is the value of the work avoided: 160 inquiries × 1.50. The $280 the assistant charges still has to come off.',
          },
        },
        {
          id: 'down-160',
          text: { es: 'Bajaría 160 dólares', en: 'It would go down by $160' },
          correct: false,
          why: {
            es: 'Esa cuenta suma los intentos y el personal, 1,040 dólares, y olvida los 200 de la cuota fija.',
            en: 'That calculation adds the attempts and the staff, $1,040, and forgets the $200 fixed fee.',
          },
        },
        {
          id: 'down-920',
          text: { es: 'Bajaría 920 dólares', en: 'It would go down by $920' },
          correct: false,
          why: {
            es: 'Compara los 1,200 de hoy con los 280 del asistente, como si resolviera todo. Al personal le quedan 640 consultas.',
            en: 'It compares today’s $1,200 with the assistant’s $280, as if it solved everything. The staff still has 640 inquiries.',
          },
        },
      ],
    },
    {
      id: 'quiz-missing-review',
      type: 'single',
      objective: 'work-out-whether-generative',
      prompt: {
        es: 'Una empresa calcula un ROI del 150% para un asistente que escribe las actas de sus reuniones. Contó las horas que ahorran quienes las escribían, la cuota mensual y la puesta en marcha. Ahora, además, una persona revisa cada acta durante 15 minutos, algo que antes no hacía falta, y nadie contó ese tiempo. ¿Cómo es el ROI real?',
        en: 'A company works out an ROI of 150% for an assistant that writes the minutes of its meetings. It counted the hours saved by the people who used to write them, the monthly fee and the setup. Someone now also spends 15 minutes checking each set of minutes, which wasn’t needed before, and nobody counted that time. How does the real ROI compare?',
      },
      options: [
        {
          id: 'lower',
          text: {
            es: 'Es menor, porque revisar también es un gasto del proyecto.',
            en: 'It is lower, because checking is also a cost of the project.',
          },
          correct: true,
          why: {
            es: 'Esas horas son otro gasto: queda menos ganancia y se divide entre un gasto mayor. Si revisar tomara tanto como escribir, no habría ahorro.',
            en: 'Those hours are one more cost: less gain is left, and it is divided by more spending. If checking took as long as writing, there would be no savings.',
          },
        },
        {
          id: 'same',
          text: {
            es: 'Es igual, porque quien revisa ya recibe un sueldo de la empresa.',
            en: 'It is the same, because whoever checks is already on the payroll.',
          },
          correct: false,
          why: {
            es: 'También tenían sueldo quienes escribían las actas, y sus horas sí se contaron como ahorro. Las de revisión se cuentan igual, como gasto.',
            en: 'The people who wrote the minutes were on the payroll too, and their hours were counted as savings. Checking hours count too, as a cost.',
          },
        },
        {
          id: 'higher',
          text: {
            es: 'Es mayor, porque un acta revisada vale más que una sin revisar.',
            en: 'It is higher, because checked minutes are worth more than unchecked ones.',
          },
          correct: false,
          why: {
            es: 'Un acta sin errores es mejor, pero la empresa solo contó horas. En esa cuenta, 15 minutos más por acta son un gasto.',
            en: 'Minutes without mistakes are better, but the company only counted hours. In that calculation, 15 more minutes each time is a cost.',
          },
        },
        {
          id: 'not-valid',
          text: {
            es: 'No existe, porque el ROI solo se calcula cuando suben las ventas.',
            en: 'There isn’t one, because ROI is only worked out when sales go up.',
          },
          correct: false,
          why: {
            es: 'Ahorrar también es ganar. El ROI compara lo que se gana con lo que se gasta, venga de ventas o de un costo que baja.',
            en: 'Saving is a gain too. ROI compares what you gain with what you spend, whether it comes from sales or from a lower cost.',
          },
        },
      ],
    },
    {
      id: 'quiz-language-app',
      type: 'single',
      objective: 'choose-business-metric-answers',
      prompt: {
        es: 'En una aplicación para aprender idiomas, cada suscriptor pagaba 8 dólares al mes y se quedaba 10 meses. Desde que hay un tutor de IA generativa, paga los mismos 8 dólares y se queda 15 meses. ¿Qué métrica muestra ese cambio?',
        en: 'In a language-learning app, each subscriber used to pay $8 a month and stay for 10 months. Since a generative AI tutor was added, they pay the same $8 and stay for 15 months. Which metric shows that change?',
      },
      options: [
        {
          id: 'lifetime-value',
          text: {
            es: 'El valor del cliente en el tiempo',
            en: 'Customer lifetime value',
          },
          correct: true,
          why: {
            es: 'Pasa de 80 a 120 dólares por suscriptor, porque cuenta toda la relación y esta ahora dura más.',
            en: 'It goes from $80 to $120 per subscriber, because it counts the whole relationship, which now lasts longer.',
          },
        },
        {
          id: 'revenue-per-user',
          text: {
            es: 'El ingreso promedio por usuario al mes',
            en: 'Average revenue per user per month',
          },
          correct: false,
          why: {
            es: 'Antes eran 8 dólares al mes y ahora también. Mira un solo período, y en cada uno se paga lo mismo.',
            en: 'It was $8 a month before and it still is. It looks at one period, and people pay the same in each one.',
          },
        },
        {
          id: 'conversion',
          text: {
            es: 'La tasa de conversión de los visitantes',
            en: 'The conversion rate of visitors',
          },
          correct: false,
          why: {
            es: 'Mide cuántos visitantes se suscriben. Aquí cambia lo que pasa después de suscribirse.',
            en: 'It measures how many visitors subscribe. What changes here happens after they subscribe.',
          },
        },
        {
          id: 'efficiency',
          text: {
            es: 'La eficiencia del equipo de la aplicación',
            en: 'The efficiency of the team behind the app',
          },
          correct: false,
          why: {
            es: 'La eficiencia compara el tiempo o el dinero que cuesta un trabajo. El caso no dice nada del trabajo del equipo.',
            en: 'Efficiency compares the time or money a job takes. The case says nothing about the team’s work.',
          },
        },
      ],
    },
    {
      id: 'quiz-craft-fair',
      type: 'multiple',
      objective: 'choose-business-metric-answers',
      prompt: {
        es: 'Una feria de artesanías se celebra dos veces al año y tiene un asistente en su sitio web que atiende a los artesanos. La organizadora quiere saber qué parte de quienes entran al sitio alquila un puesto y cuánto ingresa en promedio por cada artesano en una feria. ¿Qué dos métricas contestan? Elija dos.',
        en: 'A craft fair takes place twice a year and has an assistant on its website that helps the artisans. The organizer wants to know what share of the people who visit the site rent a booth, and how much comes in on average from each artisan at one fair. Which two metrics answer her? Choose two.',
      },
      options: [
        {
          id: 'conversion',
          text: { es: 'La tasa de conversión', en: 'Conversion rate' },
          correct: true,
          why: {
            es: 'El paso que busca la feria es alquilar un puesto. Divida el número de personas que lo alquilan entre el de las que entraron al sitio.',
            en: 'The step the fair wants is renting a booth. Divide the number of people who rent one by the number who visited the site.',
          },
        },
        {
          id: 'revenue-per-user',
          text: {
            es: 'El ingreso promedio por usuario',
            en: 'Average revenue per user',
          },
          correct: true,
          why: {
            es: 'Los ingresos de una feria, divididos entre los artesanos de esa feria. El período es la feria.',
            en: 'The revenue of one fair, divided by the artisans at that fair. The period is the fair.',
          },
        },
        {
          id: 'lifetime-value',
          text: {
            es: 'El valor del cliente en el tiempo',
            en: 'Customer lifetime value',
          },
          correct: false,
          why: {
            es: 'Sumaría lo que paga un artesano en todas las ferias a las que vuelve. La organizadora pregunta por una.',
            en: 'It would add up what an artisan pays across all the fairs they come back to. The organizer is asking about one.',
          },
        },
        {
          id: 'accuracy',
          text: {
            es: 'La exactitud del asistente',
            en: 'The assistant’s accuracy',
          },
          correct: false,
          why: {
            es: 'Dice qué parte de sus respuestas es correcta. Un asistente muy exacto puede no alquilar ni un puesto más.',
            en: 'It says what share of its answers is right. A very accurate assistant may not rent out a single extra booth.',
          },
        },
        {
          id: 'cross-domain',
          text: {
            es: 'El rendimiento entre dominios',
            en: 'Cross-domain performance',
          },
          correct: false,
          why: {
            es: 'Compara cómo responde en cada tema, por ejemplo precios, horarios y permisos. No cuenta puestos ni dinero.',
            en: 'It compares how it does on each subject, such as prices, opening hours and permits. It doesn’t count booths or money.',
          },
        },
      ],
    },
    {
      id: 'quiz-better-answers',
      type: 'single',
      objective: 'choose-business-metric-answers',
      prompt: {
        es: 'Un club de jardinería en línea mejora su asistente, y la exactitud sube del 88 al 95%. En los meses siguientes, el personal dedica las mismas horas al mismo número de consultas, y los ingresos y los gastos no cambian. ¿Qué se puede concluir?',
        en: 'An online gardening club improves its assistant, and accuracy goes from 88 to 95%. Over the next months, the staff spends the same hours on the same number of inquiries, and revenue and spending don’t change. What can you conclude?',
      },
      options: [
        {
          id: 'not-in-business',
          text: {
            es: 'El asistente contesta mejor, y eso todavía no se nota en el negocio.',
            en: 'The assistant answers better, and that doesn’t show in the business yet.',
          },
          correct: true,
          why: {
            es: 'Son dos medidas distintas. El club puede averiguar por qué: quizá las respuestas correctas todavía dejan un trámite que hace una persona.',
            en: 'They are two different measures. The club can find out why: perhaps the right answers still leave a step that a person has to do.',
          },
        },
        {
          id: 'seven-percent',
          text: {
            es: 'El club ahorra un 7% en personal, lo mismo que subió la exactitud.',
            en: 'The club saves 7% on staff, the same amount that accuracy went up.',
          },
          correct: false,
          why: {
            es: 'El personal dedica las mismas horas. Un punto de exactitud no equivale a un punto de ahorro.',
            en: 'The staff spends the same hours. A point of accuracy is not a point of savings.',
          },
        },
        {
          id: 'roi-95',
          text: {
            es: 'El ROI del asistente es ahora del 95%, porque acierta el 95%.',
            en: 'The assistant’s ROI is now 95%, because it gets 95% right.',
          },
          correct: false,
          why: {
            es: 'El ROI compara dinero ganado con dinero gastado. La exactitud cuenta respuestas correctas.',
            en: 'ROI compares money gained with money spent. Accuracy counts right answers.',
          },
        },
        {
          id: 'measured-wrong',
          text: {
            es: 'La exactitud está mal medida, porque los ingresos tenían que subir.',
            en: 'Accuracy was measured wrong, because revenue had to go up.',
          },
          correct: false,
          why: {
            es: 'La medida puede ser buena. Acertar más no obliga a nadie a pagar más ni a quedarse más tiempo.',
            en: 'The measurement may be fine. Better answers don’t make anyone pay more or stay longer.',
          },
        },
      ],
    },
    {
      id: 'quiz-umbrellas',
      type: 'single',
      objective: 'recognize-whether-improvement-comes',
      prompt: {
        es: 'Una tienda de paraguas mostró un asistente a la mitad de sus visitantes, elegida al azar, durante dos semanas. La tasa de conversión era del 3.5% antes de empezar. En esas semanas fue del 5.1% con asistente y del 5.0% sin él, con 12,000 visitantes en cada grupo. ¿Qué indica esto?',
        en: 'An umbrella shop showed an assistant to half its visitors, chosen at random, for two weeks. The conversion rate was 3.5% before it started. During those weeks it was 5.1% with the assistant and 5.0% without it, with 12,000 visitors in each group. What does this show?',
      },
      options: [
        {
          id: 'another-cause',
          text: {
            es: 'Casi toda la subida tiene otra causa, ajena al asistente.',
            en: 'Almost all of the rise has another cause, not the assistant.',
          },
          correct: true,
          why: {
            es: 'El grupo de control subió 1.5 puntos sin el asistente, quizá porque llovió. Entre los dos grupos hay una décima, y una diferencia tan pequeña puede ser casualidad.',
            en: 'The control group rose by 1.5 points without the assistant, perhaps because it rained. The two groups are a tenth of a point apart, and a difference that small may be chance.',
          },
        },
        {
          id: 'all-assistant',
          text: {
            es: 'El asistente subió la tasa 1.6 puntos, del 3.5 al 5.1%.',
            en: 'The assistant raised the rate by 1.6 points, from 3.5 to 5.1%.',
          },
          correct: false,
          why: {
            es: 'Esa resta compara fechas distintas. Quienes no vieron el asistente también compraron más que antes.',
            en: 'That subtraction compares different dates. People who didn’t see the assistant also bought more than before.',
          },
        },
        {
          id: 'lost-sales',
          text: {
            es: 'El asistente estorbó, porque sin él se vendió casi igual.',
            en: 'The assistant got in the way, because sales were almost equal without it.',
          },
          correct: false,
          why: {
            es: 'Para decir que estorbó, su grupo tendría que haber comprado menos. Compró casi lo mismo.',
            en: 'To say it got in the way, its group would have had to buy less. It bought about the same.',
          },
        },
        {
          id: 'spoiled-test',
          text: {
            es: 'Nada, porque la comparación falla si suben los dos grupos.',
            en: 'Nothing, because the comparison fails if both groups go up.',
          },
          correct: false,
          why: {
            es: 'La comparación sirve aunque suban los dos. El asistente no explica lo que suben juntos. Su efecto está en lo que los separa.',
            en: 'The comparison works even if both go up. The assistant doesn’t explain what they gain together. Its effect is in what separates them.',
          },
        },
      ],
    },
    {
      id: 'quiz-theater-tickets',
      type: 'multiple',
      objective: 'recognize-whether-improvement-comes',
      prompt: {
        es: 'Un teatro quiere saber si un asistente hace que más visitantes de su sitio web compren entradas. Habrá un grupo con asistente y un grupo de control. ¿Qué dos decisiones hacen más confiable la comparación? Elija dos.',
        en: 'A theater wants to know whether an assistant gets more of its website’s visitors to buy tickets. There will be a group with the assistant and a control group. Which two decisions make the comparison more reliable? Choose two.',
      },
      options: [
        {
          id: 'random-split',
          text: {
            es: 'Decidir al azar a qué grupo va cada visitante',
            en: 'Deciding at random which group each visitor goes to',
          },
          correct: true,
          why: {
            es: 'Con muchos visitantes, el azar forma dos grupos parecidos en lo demás: edades, gustos, ganas de comprar. Lo que los distingue es el asistente.',
            en: 'With many visitors, chance forms two groups that are alike in everything else: ages, tastes, how eager they are to buy. What sets them apart is the assistant.',
          },
        },
        {
          id: 'same-dates',
          text: {
            es: 'Medir los dos grupos durante las mismas semanas',
            en: 'Measuring both groups over the same weeks',
          },
          correct: true,
          why: {
            es: 'Un estreno o un feriado afecta a los dos por igual, y no se confunde con el efecto del asistente.',
            en: 'An opening night or a holiday affects both equally and doesn’t get mistaken for the effect of the assistant.',
          },
        },
        {
          id: 'loyal-customers',
          text: {
            es: 'Mostrar el asistente a quienes ya compraron otras veces',
            en: 'Showing the assistant to people who have bought before',
          },
          correct: false,
          why: {
            es: 'Quien ya compró suele comprar de nuevo. Ese grupo ganaría aunque el asistente no sirviera.',
            en: 'People who have bought before tend to buy again. That group would win even if the assistant were useless.',
          },
        },
        {
          id: 'discount',
          text: {
            es: 'Ofrecer un descuento en la página que tiene el asistente',
            en: 'Offering a discount on the page that has the assistant',
          },
          correct: false,
          why: {
            es: 'Entonces cambian dos cosas a la vez, y no se sabría si vendió el asistente o el descuento.',
            en: 'Then two things change at once, and you couldn’t tell whether the assistant or the discount made the sales.',
          },
        },
        {
          id: 'stop-when-winning',
          text: {
            es: 'Terminar en cuanto el grupo del asistente vaya ganando',
            en: 'Stopping as soon as the assistant’s group is ahead',
          },
          correct: false,
          why: {
            es: 'Con pocos visitantes, cualquiera de los grupos puede ir adelante por casualidad. Conviene fijar la duración antes de empezar.',
            en: 'With few visitors, either group can be ahead by chance. It is better to set the length before you start.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-baseline',
      front: {
        es: '¿Qué se mide antes de instalar una IA, y para qué?',
        en: 'What do you measure before installing an AI, and why?',
      },
      back: {
        es: 'El punto de partida: cuántos casos hay, cuánto cuestan, cuánto tardan y cuántos salen mal. Sin él no hay con qué comparar.',
        en: 'The baseline: how many cases there are, what they cost, how long they take and how many go wrong. Without it there is nothing to compare with.',
      },
    },
    {
      id: 'card-cost-per-case',
      front: {
        es: '¿Cuánto cuesta un caso si una persona termina lo que la IA no resuelve?',
        en: 'What does a case cost if a person finishes what the AI doesn’t solve?',
      },
      back: {
        es: 'El precio del intento, más la parte sin resolver multiplicada por lo que cuesta la persona, más lo que le toca de la cuota fija.',
        en: 'The attempt, plus the unsolved share times the cost of the person, plus its part of the fixed fee.',
      },
    },
    {
      id: 'card-cheap-attempt',
      front: {
        es: '¿Cuándo sale más caro el modelo que cobra menos por intento?',
        en: 'When does the model that charges less per attempt cost more?',
      },
      back: {
        es: 'Cuando deja más casos a las personas y ese trabajo cuesta más que la diferencia de precio.',
        en: 'When it leaves more cases to people and that work costs more than the difference in price.',
      },
    },
    {
      id: 'card-efficiency',
      front: {
        es: '¿Cuándo sube la eficiencia?',
        en: 'When does efficiency go up?',
      },
      back: {
        es: 'Cuando el mismo trabajo cuesta menos tiempo o menos dinero.',
        en: 'When the same work takes less time or less money.',
      },
    },
    {
      id: 'card-cross-domain',
      front: {
        es: '¿Qué muestra el rendimiento entre dominios?',
        en: 'What does cross-domain performance show?',
      },
      back: {
        es: 'Cómo funciona la misma aplicación en cada tema. Un buen promedio puede esconder un tema que va mal.',
        en: 'How the same application does on each subject. A good average can hide a subject that is going badly.',
      },
    },
    {
      id: 'card-conversion-rate',
      front: {
        es: '¿Cómo se calcula la tasa de conversión?',
        en: 'How do you work out the conversion rate?',
      },
      back: {
        es: 'Las personas que dan el paso que usted busca, divididas entre todos los visitantes.',
        en: 'The people who take the step you want, divided by all the visitors.',
      },
    },
    {
      id: 'card-arpu-or-clv',
      front: {
        es: '¿En qué se diferencian el ingreso promedio por usuario y el valor del cliente en el tiempo?',
        en: 'How do average revenue per user and customer lifetime value differ?',
      },
      back: {
        es: 'El primero cuenta lo que ingresa por persona en un período. El segundo, lo que paga una persona en toda la relación.',
        en: 'The first counts what comes in per person in a period. The second counts what one person pays over the whole relationship.',
      },
    },
    {
      id: 'card-control-group',
      front: {
        es: '¿Para qué sirve un grupo de control?',
        en: 'What is a control group for?',
      },
      back: {
        es: 'Muestra qué habría pasado sin el cambio. La diferencia con el otro grupo es lo que se debe a él, si los grupos se formaron al azar y son grandes.',
        en: 'It shows what would have happened without the change. The difference from the other group is what the change did, if the groups were formed at random and are large.',
      },
    },
  ],
}
