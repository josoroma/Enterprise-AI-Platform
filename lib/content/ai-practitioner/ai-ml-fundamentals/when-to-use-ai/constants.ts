import type { Lesson } from '@/lib/content/schema'

export const WHEN_TO_USE_AI: Lesson = {
  id: 'when-to-use-ai',
  title: {
    es: 'Use IA cuando una regla no alcanza',
    en: 'Use AI when a rule isn’t enough',
  },
  summary: {
    es: 'Una empresa de agua recibió la orden de poner «IA en todo». Repase su lista de ideas para ver cuáles no la necesitan, qué técnica pide cada pregunta y cuándo conviene un modelo fundacional.',
    en: 'A water company has been told to put “AI in everything”. Go through its list of ideas to see which ones don’t need it, which technique each question calls for, and when a foundation model makes sense.',
  },
  minutes: 32,
  reviewed: '2026-12-15',
  objectives: [
    {
      id: 'reject-ai',
      text: {
        es: 'Determinar cuándo no conviene usar IA, por el tipo de respuesta que se necesita, por falta de ejemplos o por el costo.',
        en: 'Determine when AI isn’t worth using, because of the answer you need, a lack of examples or the cost.',
      },
      tasks: ['1.2'],
      sections: ['rule-first', 'worth-the-cost'],
    },
    {
      id: 'spot-value',
      text: {
        es: 'Reconocer dónde aporta valor la IA: ayudar a una persona a decidir, atender más casos o automatizar un paso.',
        en: 'Recognize where AI adds value: helping a person decide, handling more cases or automating a step.',
      },
      tasks: ['1.2'],
      sections: ['worth-the-cost'],
    },
    {
      id: 'choose-technique',
      text: {
        es: 'Elegir entre regresión, clasificación y agrupación en clústeres según la respuesta que se busca.',
        en: 'Choose between regression, classification and clustering from the answer you need.',
      },
      tasks: ['1.2'],
      sections: ['answer-decides'],
    },
    {
      id: 'traditional-or-fm',
      text: {
        es: 'Decidir entre un modelo tradicional y uno fundacional según la tarea, la explicación exigida y las restricciones operativas.',
        en: 'Decide between a traditional model and a foundation model from the task, the explanation required and the operational constraints.',
      },
      tasks: ['1.2'],
      sections: ['traditional-or-foundation', 'what-tips-the-choice'],
    },
  ],
  sections: [
    {
      id: 'rule-first',
      title: {
        es: 'Si una regla da siempre la respuesta correcta, use la regla',
        en: 'If a rule always gives the right answer, use the rule',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'María Belén dirige la oficina de clientes de la empresa municipal de agua de Loja, en Ecuador. El alcalde volvió de un congreso y quiere «IA en todo». Le entrega una lista de ocho ideas, y la primera es que una IA calcule las facturas.',
            en: 'María Belén runs customer service at the city water company in Loja, Ecuador. The mayor is back from a conference and wants “AI in everything”. He hands her a list of eight ideas, and the first is to have AI calculate the bills.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La factura sale de una tabla de tarifas. Los primeros 10 metros cúbicos cuestan 0.30 dólares cada uno, y los siguientes, 0.50 (precios inventados). Una casa que gastó 18 metros cúbicos paga 3 dólares por los primeros 10 y 4 por los otros 8, es decir, 7 dólares exactos. Un modelo entrenado con miles de facturas anteriores podría decir 6.90 o 7.15, porque un modelo predice, y una predicción puede fallar.',
            en: 'A bill comes from a table of rates. The first 10 cubic meters cost $0.30 each, and the rest cost $0.50 (invented prices). A home that used 18 cubic meters pays $3 for the first 10 and $4 for the other 8, which is exactly $7. A model trained on thousands of past bills might say $6.90 or $7.15, because a model predicts, and a prediction can be wrong.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En esta lección, «IA» quiere decir un modelo que aprendió de ejemplos. En la primera lección, las reglas que ordenaban las urgencias de la clínica también eran IA, porque imitaban el criterio de una veterinaria. Para aplicar una tabla de tarifas solo hay que hacer una cuenta.',
            en: 'In this lesson, “AI” means a model that learned from examples. In the first lesson, the rules that ranked the clinic’s urgent cases were AI too, because they imitated a vet’s judgment. Applying a table of rates only takes arithmetic.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Cada caso del laboratorio es una idea de la lista: la factura y otras cuatro. Uno de los finales posibles es un modelo fundacional (foundation model), que ya viene entrenado y sirve para muchas tareas. Una pregunta habla de texto libre (free text), el que cada persona escribe a su manera, como un correo. Antes de empezar, adivine cuántos de los cinco casos terminarán sin IA. Después lleve cada uno hasta su final y fíjese en qué pregunta se detiene. Si se equivoca, el laboratorio le dice por qué.',
            en: 'Each case in the lab is an idea from the list: the bill and four more. One of the possible ends is a foundation model (modelo fundacional), which comes already trained and can do many tasks. One question mentions free text (texto libre), which is text that people write in their own way, such as an email. Before you start, guess how many of the five cases will end without AI. Then take each one to its end and notice which question stops it. If you’re wrong, the lab tells you why.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'decision-path',
            questions: [
              {
                id: 'rule',
                text: {
                  es: '¿Se puede escribir una regla que dé siempre la respuesta correcta?',
                  en: 'Can someone write a rule that always gives the right answer?',
                },
                answers: [
                  {
                    id: 'yes',
                    label: {
                      es: 'Sí',
                      en: 'Yes',
                    },
                    to: 'program',
                  },
                  {
                    id: 'no',
                    label: {
                      es: 'No',
                      en: 'No',
                    },
                    to: 'examples',
                  },
                ],
              },
              {
                id: 'examples',
                text: {
                  es: '¿Hay ejemplos confiables, o un modelo ya entrenado que sirva?',
                  en: 'Are there reliable examples, or an already trained model that would do?',
                },
                answers: [
                  {
                    id: 'yes',
                    label: {
                      es: 'Sí',
                      en: 'Yes',
                    },
                    to: 'benefit',
                  },
                  {
                    id: 'no',
                    label: {
                      es: 'No',
                      en: 'No',
                    },
                    to: 'not-yet',
                  },
                ],
              },
              {
                id: 'benefit',
                text: {
                  es: '¿El beneficio supera el costo de crearlo, usarlo y corregir sus errores?',
                  en: 'Does the benefit outweigh the cost of building it, running it and fixing its mistakes?',
                },
                answers: [
                  {
                    id: 'yes',
                    label: {
                      es: 'Sí',
                      en: 'Yes',
                    },
                    to: 'free-text',
                  },
                  {
                    id: 'no',
                    label: {
                      es: 'No',
                      en: 'No',
                    },
                    to: 'not-worth-it',
                  },
                ],
              },
              {
                id: 'free-text',
                text: {
                  es: '¿Hay que entender texto libre o crear contenido?',
                  en: 'Does it have to understand free text or create content?',
                },
                answers: [
                  {
                    id: 'yes',
                    label: {
                      es: 'Sí',
                      en: 'Yes',
                    },
                    to: 'foundation',
                  },
                  {
                    id: 'no',
                    label: {
                      es: 'No',
                      en: 'No',
                    },
                    to: 'answer',
                  },
                ],
              },
              {
                id: 'answer',
                text: {
                  es: '¿Qué respuesta se necesita?',
                  en: 'What kind of answer is needed?',
                },
                answers: [
                  {
                    id: 'number',
                    label: {
                      es: 'Un número',
                      en: 'A number',
                    },
                    to: 'regression',
                  },
                  {
                    id: 'category',
                    label: {
                      es: 'Una categoría',
                      en: 'A category',
                    },
                    to: 'classification',
                  },
                  {
                    id: 'groups',
                    label: {
                      es: 'Grupos sin nombre',
                      en: 'Groups with no name yet',
                    },
                    to: 'clustering',
                  },
                ],
              },
            ],
            ends: [
              {
                id: 'program',
                label: {
                  es: 'Programa común',
                  en: 'Ordinary program',
                },
                note: {
                  es: 'Siempre da lo mismo con los mismos datos, y cuesta menos.',
                  en: 'It always gives the same result for the same data, and costs less.',
                },
              },
              {
                id: 'not-yet',
                label: {
                  es: 'Todavía no: primero, reunir ejemplos',
                  en: 'Not yet: gather examples first',
                },
                note: {
                  es: 'Sin ejemplos, el modelo adivinaría.',
                  en: 'Without examples, the model would be guessing.',
                },
              },
              {
                id: 'not-worth-it',
                label: {
                  es: 'No conviene: que siga haciéndolo una persona',
                  en: 'Not worth it: let a person keep doing it',
                },
                note: {
                  es: 'La IA podría hacerlo y costaría más de lo que ahorra.',
                  en: 'AI could do it and would cost more than it saves.',
                },
              },
              {
                id: 'foundation',
                label: {
                  es: 'Modelo fundacional, con revisión',
                  en: 'Foundation model, with review',
                },
                note: {
                  es: 'Escribe el borrador y una persona lo aprueba.',
                  en: 'It writes the draft and a person approves it.',
                },
              },
              {
                id: 'regression',
                label: {
                  es: 'Modelo que predice un número',
                  en: 'A model that predicts a number',
                },
                note: {
                  es: 'Su nombre técnico es regresión.',
                  en: 'Its technical name is regression.',
                },
              },
              {
                id: 'clustering',
                label: {
                  es: 'Modelo que forma grupos',
                  en: 'A model that forms groups',
                },
                note: {
                  es: 'Junta casos parecidos sin etiquetas. Se llama agrupación en clústeres.',
                  en: 'It puts similar cases together without labels. This is called clustering.',
                },
              },
              {
                id: 'classification',
                label: {
                  es: 'Modelo que elige una categoría',
                  en: 'A model that picks a category',
                },
                note: {
                  es: 'Elige entre categorías conocidas. Se llama clasificación.',
                  en: 'It picks among known categories. This is called classification.',
                },
              },
            ],
            cases: [
              {
                id: 'bill',
                text: {
                  es: 'Calcular la factura según la tabla de tarifas',
                  en: 'Work out the bill from the table of rates',
                },
                path: [
                  {
                    question: 'rule',
                    answer: 'yes',
                    why: {
                      es: 'La tabla ya dice cuánto cobrar en cada caso.',
                      en: 'The table already says how much to charge in each case.',
                    },
                  },
                ],
              },
              {
                id: 'leak',
                text: {
                  es: 'Decir si la lectura de un medidor indica una fuga',
                  en: 'Say whether a meter reading points to a leak',
                },
                path: [
                  {
                    question: 'rule',
                    answer: 'no',
                    why: {
                      es: 'Una lectura alta también puede ser una piscina.',
                      en: 'A high reading can be a pool too.',
                    },
                  },
                  {
                    question: 'examples',
                    answer: 'yes',
                    why: {
                      es: 'Hay lecturas de fugas ya confirmadas.',
                      en: 'There are readings from confirmed leaks.',
                    },
                  },
                  {
                    question: 'benefit',
                    answer: 'yes',
                    why: {
                      es: 'Detectar una fuga a tiempo ahorra mucha agua.',
                      en: 'Catching a leak early saves a lot of water.',
                    },
                  },
                  {
                    question: 'free-text',
                    answer: 'no',
                    why: {
                      es: 'Solo hay lecturas.',
                      en: 'There are only readings.',
                    },
                  },
                  {
                    question: 'answer',
                    answer: 'category',
                    why: {
                      es: 'Fuga o no fuga.',
                      en: 'Leak or no leak.',
                    },
                  },
                ],
              },
              {
                id: 'letters',
                text: {
                  es: 'Redactar un borrador de respuesta a 900 reclamos escritos',
                  en: 'Draft replies to 900 written complaints',
                },
                path: [
                  {
                    question: 'rule',
                    answer: 'no',
                    why: {
                      es: 'Cada reclamo cuenta algo distinto.',
                      en: 'Each complaint is about something different.',
                    },
                  },
                  {
                    question: 'examples',
                    answer: 'yes',
                    why: {
                      es: 'Un modelo ya entrenado sabe leer y escribir.',
                      en: 'An already trained model can read and write.',
                    },
                  },
                  {
                    question: 'benefit',
                    answer: 'yes',
                    why: {
                      es: 'Revisar un borrador toma menos que escribirlo.',
                      en: 'Reviewing a draft takes less time than writing it.',
                    },
                  },
                  {
                    question: 'free-text',
                    answer: 'yes',
                    why: {
                      es: 'Entra texto libre y sale texto nuevo.',
                      en: 'Free text goes in and new text comes out.',
                    },
                  },
                ],
              },
              {
                id: 'valve',
                text: {
                  es: 'Predecir cuándo fallará una válvula que ha fallado dos veces en 10 años',
                  en: 'Predict when a valve that has failed twice in 10 years will fail',
                },
                path: [
                  {
                    question: 'rule',
                    answer: 'no',
                    why: {
                      es: 'Nadie sabe qué la hace fallar.',
                      en: 'Nobody knows what makes it fail.',
                    },
                  },
                  {
                    question: 'examples',
                    answer: 'no',
                    why: {
                      es: 'Dos fallas no alcanzan para aprender nada.',
                      en: 'Two failures are too few to learn anything.',
                    },
                  },
                ],
              },
              {
                id: 'twelve-photos',
                text: {
                  es: 'Leer 12 fotos de medidores rurales al mes',
                  en: 'Read 12 photos of rural meters a month',
                },
                path: [
                  {
                    question: 'rule',
                    answer: 'no',
                    why: {
                      es: 'La luz y el ángulo cambian de una foto a otra.',
                      en: 'The light and the angle change from one photo to the next.',
                    },
                  },
                  {
                    question: 'examples',
                    answer: 'yes',
                    why: {
                      es: 'Hay modelos que ya leen números en fotos.',
                      en: 'There are models that already read numbers in photos.',
                    },
                  },
                  {
                    question: 'benefit',
                    answer: 'no',
                    why: {
                      es: 'Una persona las lee en diez minutos.',
                      en: 'A person reads them in ten minutes.',
                    },
                  },
                ],
              },
            ],
            finding: {
              es: 'Tres de los cinco casos terminaron sin IA, por tres razones distintas.',
              en: 'Three of the five cases ended without AI, for three different reasons.',
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Si adivinó tres, acertó. Cada uno de esos tres casos se detuvo en una pregunta distinta. La pregunta sobre la regla va primero porque, con los mismos datos, una regla da el mismo resultado todas las veces y cualquiera puede revisar la cuenta.',
            en: 'If you guessed three, you were right. A different question stopped each of those three cases. The question about the rule comes first because, given the same data, a rule gives the same result every time, and anyone can check the math.',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: '**La factura** se detuvo en la primera. La tabla de tarifas da el monto correcto en todos los casos, así que basta un programa que la siga.[^when-to-use-machine-learning] La guía del examen describe situaciones como esta, en las que se necesita un resultado específico en lugar de una predicción.[^aif-c01-domain-1]',
              en: '**The bill** stopped at the first. The table of rates gives the right amount in every case, so a program that follows it is enough.[^when-to-use-machine-learning] The exam guide describes situations like this one, where you need a specific outcome instead of a prediction.[^aif-c01-domain-1]',
            },
            {
              es: '**La válvula** se detuvo en la segunda. Dos fallas en diez años son muy pocos ejemplos para aprender. Cuando cuesta conseguir ejemplos confiables, AWS aconseja replantear la idea o buscar otra solución.[^responsible-ai-need-for-ai]',
              en: '**The valve** stopped at the second. Two failures in ten years are too few examples to learn from. When reliable examples are hard to get, AWS suggests rethinking the idea or looking for another solution.[^responsible-ai-need-for-ai]',
            },
            {
              es: '**Las 12 fotos** de medidores rurales se detuvieron en la tercera. Hay modelos que pueden leerlas, pero una persona lo hace en diez minutos al mes y casi no queda nada que ahorrar.',
              en: '**The 12 photos** of rural meters stopped at the third. There are models that can read them, but a person does it in ten minutes a month and there is almost nothing left to save.',
            },
          ],
        },
        {
          kind: 'check',
          question: {
            id: 'check-toll-charge',
            type: 'single',
            objective: 'reject-ai',
            prompt: {
              es: 'Un peaje cobra 2 dólares por cada eje del vehículo. El administrador guarda 50,000 cobros anteriores, todos correctos, y quiere entrenar un modelo que calcule lo que paga cada camión. ¿Qué le conviene?',
              en: 'A toll road charges $2 for each axle on a vehicle. The manager has 50,000 past charges, all correct, and wants to train a model that calculates what each truck pays. What should he use?',
            },
            options: [
              {
                id: 'program',
                text: {
                  es: 'Un programa con la tarifa, porque cada camión tiene un solo cobro correcto.',
                  en: 'A program with the rate, because each truck has one correct charge.',
                },
                correct: true,
                why: {
                  es: 'La regla cabe en una línea y ya acierta en todos los casos. Los 50,000 cobros sirven para probar que el programa está bien hecho.',
                  en: 'The rule fits on one line and is already right in every case. The 50,000 charges are useful for testing that the program was written correctly.',
                },
              },
              {
                id: 'many-examples',
                text: {
                  es: 'El modelo, porque 50,000 cobros correctos bastan para que no se equivoque.',
                  en: 'The model, because 50,000 correct charges are enough to keep it from being wrong.',
                },
                correct: false,
                why: {
                  es: 'Tener buenos ejemplos acerca las predicciones a la respuesta, pero siguen siendo predicciones. Un camión de 4 ejes podría terminar pagando 7.80.',
                  en: 'Good examples bring predictions closer to the answer, but they are still predictions. A truck with 4 axles might end up paying $7.80.',
                },
              },
              {
                id: 'adapts-alone',
                text: {
                  es: 'El modelo, porque se adaptará por su cuenta el día que cambie la tarifa.',
                  en: 'The model, because it will adapt on its own the day the rate changes.',
                },
                correct: false,
                why: {
                  es: 'Es al revés. El modelo aprendió de cobros con la tarifa vieja y la seguiría usando. En el programa basta con cambiar un número.',
                  en: 'It is the other way around. The model learned from charges at the old rate and would keep using it. In the program, you change one number.',
                },
              },
              {
                id: 'model-and-person',
                text: {
                  es: 'El modelo, con un empleado que revise cada cobro antes de entregarlo.',
                  en: 'The model, with an employee who checks each charge before handing it over.',
                },
                correct: false,
                why: {
                  es: 'Para revisar, el empleado tendría que aplicar la tarifa. Ese cálculo ya es la respuesta, y el modelo sobra.',
                  en: 'To check a charge, the employee would have to apply the rate. That calculation is already the answer, so the model adds nothing.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'worth-the-cost',
      title: {
        es: 'La IA conviene cuando el beneficio supera el costo',
        en: 'AI is worth it when the benefit outweighs the cost',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'La idea de encontrar fugas en las lecturas de los medidores pasó la primera pregunta porque no cabe en una regla. Una lectura alta puede ser una tubería rota, una piscina recién llena o una casa con visitas. Cuando la respuesta depende de tantas cosas a la vez, es muy difícil escribir las reglas a mano, y ahí sirve un modelo que aprenda de ejemplos.[^when-to-use-machine-learning]',
            en: 'The idea of finding leaks in the meter readings got past the first question because no rule covers it. A high reading can be a broken pipe, a pool that was just filled or a house full of guests. When the answer depends on so many things at once, writing the rules by hand is very hard, and a model that learns from examples can help.[^when-to-use-machine-learning]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'María Belén busca en qué podría ayudar un modelo a su oficina y encuentra tres maneras, las mismas que la guía del examen da como ejemplo.[^aif-c01-domain-1]',
            en: 'María Belén looks for ways a model could help her office and finds three, the same ones the exam guide gives as examples.[^aif-c01-domain-1]',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: '**Ayudar a una persona a decidir.** El modelo señala las 40 lecturas más sospechosas del mes, y la cuadrilla elige qué casas visita primero.',
              en: '**Helping a person decide.** The model points out the 40 most suspicious readings of the month, and the repair crew chooses which homes to visit first.',
            },
            {
              es: '**Atender más casos** (escalabilidad, scalability). La empresa lee 60,000 medidores al mes. Dos empleados revisan unos cientos, y un modelo puede revisarlos todos.',
              en: '**Handling more cases** (scalability, escalabilidad). The company reads 60,000 meters a month. Two employees can look at a few hundred, and a model can look at all of them.',
            },
            {
              es: '**Automatizar un paso.** Cada reclamo escrito llega al empleado con un borrador de respuesta, y él lo corrige en lugar de empezar de cero.',
              en: '**Automating a step.** Each written complaint reaches the employee with a draft reply, and he corrects it instead of starting from scratch.',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Falta saber si el beneficio paga el costo. En el costo entran preparar los datos, crear el modelo, usarlo, mantenerlo y corregir sus errores.[^ml-lens-right-solution][^ml-lens-roi] Comparar las dos partes es hacer un [[cost-benefit-analysis|análisis de costo y beneficio]] (cost-benefit analysis). La guía del examen en español lo llama «análisis de costo-beneficio».[^aif-c01-domain-1-es]',
            en: 'The next question is whether the benefit pays for the cost. The cost includes preparing the data, building the model, running it, maintaining it and fixing its mistakes.[^ml-lens-right-solution][^ml-lens-roi] Comparing the two sides is a [[cost-benefit-analysis|cost-benefit analysis]] (análisis de costo y beneficio). The Spanish exam guide writes it “análisis de costo-beneficio”.[^aif-c01-domain-1-es]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'María Belén hace la cuenta de las fugas y la de la válvula. En las dos calcula que usar el modelo cuesta 500 dólares al mes, o 6,000 al año. Ese costo ya incluye mantenerlo y las salidas de la cuadrilla por falsas alarmas.',
            en: 'María Belén does the math for the leaks and for the valve. In both, she estimates that running the model costs $500 a month, or $6,000 a year. That cost already includes maintaining it and the trips the crew makes for false alarms.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Dos cuentas en dólares, con cifras inventadas',
            en: 'The math for two ideas, with invented figures',
          },
          columns: [
            { es: 'Al año', en: 'Per year' },
            { es: 'Fugas', en: 'Leaks' },
            { es: 'Válvula', en: 'Valve' },
          ],
          rows: [
            [
              { es: 'Lo que se pierde hoy', en: 'Lost today' },
              { es: '36,000', en: '$36,000' },
              {
                es: '800 (dos fallas de 4,000 en 10 años)',
                en: '$800 (two $4,000 failures in 10 years)',
              },
            ],
            [
              {
                es: 'Lo que evitaría el modelo',
                en: 'What the model would prevent',
              },
              { es: '21,600 (el 60%)', en: '$21,600 (60%)' },
              {
                es: '800, si acertara todas las veces',
                en: '$800, if it were right every time',
              },
            ],
            [
              { es: 'Lo que cuesta usarlo', en: 'What it costs to run' },
              { es: '6,000', en: '$6,000' },
              { es: '6,000', en: '$6,000' },
            ],
            [
              { es: 'Resultado', en: 'Result' },
              { es: 'Gana 15,600', en: 'Gains $15,600' },
              { es: 'Pierde 5,200', en: 'Loses $5,200' },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Preparar los datos y crear el modelo de fugas cuesta además 6,500 dólares, una sola vez. Los 15,600 que deja al año son 1,300 al mes, así que la empresa recupera ese gasto en 5 meses. El modelo de la válvula perdería dinero cada año, aunque alguien consiguiera los ejemplos que faltan.',
            en: 'Preparing the data and building the leak model costs another $6,500, only once. The $15,600 it gains a year comes to $1,300 a month, so the company earns that cost back in 5 months. The valve model would lose money every year, even if someone found the missing examples.',
          },
        },
      ],
    },
    {
      id: 'answer-decides',
      title: {
        es: 'El tipo de respuesta decide la técnica',
        en: 'The kind of answer decides the technique',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Las mismas lecturas, guardadas mes a mes, sirven para otras dos ideas del alcalde. Una es saber cuánta agua gastará cada barrio el próximo mes, para planear el bombeo. La otra es descubrir qué tipos de casas hay según su forma de usar el agua. Los datos son los mismos, pero cada pregunta pide otra técnica.',
            en: 'The same readings, kept month after month, work for two more of the mayor’s ideas. One is to know how much water each neighborhood will use next month, to plan the pumping. The other is to find out what types of homes there are, going by how they use water. The data is the same, but each question calls for a different technique.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Tres preguntas para las mismas lecturas',
            en: 'Three questions for the same readings',
          },
          columns: [
            { es: 'Pregunta', en: 'Question' },
            { es: 'Respuesta', en: 'Answer' },
            { es: 'Técnica', en: 'Technique' },
          ],
          rows: [
            [
              {
                es: '¿Cuántos metros cúbicos gastará el barrio?',
                en: 'How many cubic meters will the neighborhood use?',
              },
              { es: 'Un número', en: 'A number' },
              {
                es: 'Regresión (regression)',
                en: 'Regression (regresión)',
              },
            ],
            [
              {
                es: '¿Esta lectura indica una fuga?',
                en: 'Does this reading point to a leak?',
              },
              { es: 'Una categoría conocida', en: 'A known category' },
              {
                es: 'Clasificación (classification)',
                en: 'Classification (clasificación)',
              },
            ],
            [
              {
                es: '¿Qué casas usan el agua de forma parecida?',
                en: 'Which homes use water in a similar way?',
              },
              {
                es: 'Grupos que nadie ha definido',
                en: 'Groups nobody has defined',
              },
              {
                es: 'Agrupación en clústeres (clustering)',
                en: 'Clustering (agrupación en clústeres)',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'La [[regression|regresión]] predice una cantidad, como metros cúbicos, dólares o días. La [[classification|clasificación]] elige entre categorías que ya se conocen. Pueden ser dos (fuga o no fuga) o más (fuga, medidor dañado, consumo normal). Las dos usan aprendizaje supervisado (supervised learning), es decir, aprenden de ejemplos que traen la respuesta.[^sagemaker-algorithm-types]',
            en: '[[regression|Regression]] predicts an amount, such as cubic meters, dollars or days. [[classification|Classification]] picks among categories you already know. There can be two (leak or no leak) or more (leak, broken meter, normal use). Both use supervised learning (aprendizaje supervisado), which means they learn from examples that come with the answer.[^sagemaker-algorithm-types]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La [[clustering|agrupación en clústeres]] recibe lecturas sin ninguna respuesta y junta las casas que más se parecen entre sí. Buscar grupos en datos que no traen la respuesta es aprendizaje no supervisado (unsupervised learning).[^sagemaker-algorithm-types] Los grupos salen sin nombre. María Belén mira uno, ve que gasta casi toda su agua en dos meses del año, y entiende que son casas de vacaciones.',
            en: '[[clustering|Clustering]] receives readings with no answer attached and puts together the homes that are most alike. Looking for groups in data that doesn’t come with the answer is unsupervised learning (aprendizaje no supervisado).[^sagemaker-algorithm-types] The groups come out with no name. María Belén looks at one, sees that it uses almost all its water in two months of the year, and realizes they are vacation homes.',
          },
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'Un número puede ser el nombre de una categoría',
            en: 'A number can be the name of a category',
          },
          body: {
            es: 'Si la empresa escribe 1 cuando hay fuga y 0 cuando no, predecir ese dato sigue siendo clasificación. Pruebe con un valor intermedio. Entre 10 y 20 metros cúbicos está el 15, que también es un consumo posible. Entre fuga y no fuga no hay nada.',
            en: 'If the company writes 1 for a leak and 0 for no leak, predicting that value is still classification. Try a value in between. Between 10 and 20 cubic meters there is 15, which is also a possible amount. Between leak and no leak there is nothing.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-days-late',
            type: 'single',
            objective: 'choose-technique',
            prompt: {
              es: 'Una óptica vende anteojos a plazos y sabe cuántos días se atrasó cada cliente en el pasado. Quiere un modelo que diga cuántos días se atrasará un cliente nuevo. ¿Qué técnica necesita?',
              en: 'An eyeglass store lets customers pay in installments and knows how many days late each past customer paid. It wants a model that says how many days late a new customer will be. Which technique does it need?',
            },
            options: [
              {
                id: 'regression',
                text: {
                  es: 'Regresión, porque la respuesta es una cantidad de días.',
                  en: 'Regression, because the answer is a number of days.',
                },
                correct: true,
                why: {
                  es: 'Entre 4 y 10 días de atraso hay valores intermedios, como 7, y todos significan algo. Además hay ejemplos anteriores que traen la respuesta.',
                  en: 'Between 4 and 10 days late there are values in between, such as 7, and they all mean something. There are also past examples that come with the answer.',
                },
              },
              {
                id: 'yes-or-no',
                text: {
                  es: 'Clasificación, porque cada cliente paga a tiempo o paga tarde.',
                  en: 'Classification, because each customer pays on time or pays late.',
                },
                correct: false,
                why: {
                  es: 'Esa es otra pregunta. Si la óptica quisiera saber «¿pagará tarde, sí o no?», los mismos datos servirían para clasificar.',
                  en: 'That is a different question. If the store wanted to know “will they pay late, yes or no?”, the same data would do for classification.',
                },
              },
              {
                id: 'has-answers',
                text: {
                  es: 'Clasificación, porque los datos anteriores traen la respuesta.',
                  en: 'Classification, because the past data comes with the answer.',
                },
                correct: false,
                why: {
                  es: 'Que los ejemplos traigan la respuesta indica aprendizaje supervisado. La regresión también lo es, así que eso no alcanza para elegir.',
                  en: 'Examples that come with the answer point to supervised learning. Regression is supervised too, so that isn’t enough to choose.',
                },
              },
              {
                id: 'similar-customers',
                text: {
                  es: 'Agrupación en clústeres, porque junta a los clientes que pagan parecido.',
                  en: 'Clustering, because it puts together customers who pay in similar ways.',
                },
                correct: false,
                why: {
                  es: 'La óptica recibiría grupos sin nombre, y lo que necesita es un número de días para cada cliente nuevo.',
                  en: 'The store would get groups with no name, and what it needs is a number of days for each new customer.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'traditional-or-foundation',
      title: {
        es: 'Un modelo tradicional y uno fundacional sirven para cosas distintas',
        en: 'A traditional model and a foundation model are good at different things',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'En el laboratorio, las fugas y los reclamos llegaron a finales distintos. Para las fugas, la empresa entrena un modelo con sus propias lecturas, y ese modelo solo sabe hacer eso. Un modelo entrenado para una sola tarea, con datos de esa tarea, es un [[traditional-model|modelo tradicional]] (traditional model).',
            en: 'In the lab, the leaks and the complaints reached different ends. For the leaks, the company trains a model on its own readings, and that is all the model can do. A model trained for a single task, on data from that task, is a [[traditional-model|traditional model]] (modelo tradicional).',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Para los 900 reclamos puede usar un modelo fundacional (FM). Es un modelo entrenado con una enorme cantidad de datos variados, que sirve para muchas tareas.[^what-are-foundation-models] El mismo puede leer la queja de una vecina, redactar una respuesta amable y escribir un resumen para el jefe. Un tipo de modelo fundacional es el modelo de lenguaje de gran tamaño (large language model, LLM), que aprendió de una enorme cantidad de texto y puede leerlo y escribirlo.',
            en: 'For the 900 complaints it can use a foundation model (FM). This is a model trained on an enormous amount of varied data, which can do many tasks.[^what-are-foundation-models] The same one can read a resident’s complaint, draft a polite reply and write a summary for the manager. One type of foundation model is the large language model (LLM, modelo de lenguaje de gran tamaño), which learned from an enormous amount of text and can read and write it.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'En qué se diferencian',
            en: 'How they differ',
          },
          columns: [
            { es: 'Qué mirar', en: 'Compare' },
            { es: 'Modelo tradicional', en: 'Traditional model' },
            { es: 'Modelo fundacional', en: 'Foundation model' },
          ],
          rows: [
            [
              { es: 'La tarea', en: 'The task' },
              {
                es: 'Una sola, definida desde el principio',
                en: 'Only one, defined from the start',
              },
              {
                es: 'Muchas, explicadas con palabras',
                en: 'Many, explained in words',
              },
            ],
            [
              { es: 'Lo que entra', en: 'What goes in' },
              {
                es: 'Un solo tipo de dato: una tabla de lecturas, por ejemplo, o fotos ya etiquetadas',
                en: 'One type of data: a table of readings, for example, or photos already labeled',
              },
              {
                es: 'Texto libre y mensajes muy distintos entre sí',
                en: 'Free text and messages that vary a lot',
              },
            ],
            [
              { es: 'Para empezar', en: 'To get started' },
              {
                es: 'Reunir ejemplos propios y entrenarlo',
                en: 'Gather your own examples and train it',
              },
              {
                es: 'Escribir qué se necesita y probar, porque ya viene entrenado',
                en: 'Write what you need and try it, because it comes trained',
              },
            ],
            [
              { es: 'La explicación', en: 'The explanation' },
              {
                es: 'Uno simple deja ver sus razones',
                en: 'A simple one lets you see its reasons',
              },
              {
                es: 'Es difícil saber por qué respondió así',
                en: 'It is hard to know why it answered that way',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Un modelo tradicional también puede trabajar con fotos o con textos. Si alguien etiquetó los ejemplos, uno puede aprender a reconocer una tubería rota en una foto, y otro, a separar los comentarios buenos de los malos.[^what-are-foundation-models][^strategy-data-considerations-gen-ai-differences] Ninguno de los dos podría redactar una carta.[^strategy-data-considerations-gen-ai-differences]',
            en: 'A traditional model can also work with photos or with text. If someone has labeled the examples, one can learn to recognize a broken pipe in a photo, and another to tell good comments from bad ones.[^what-are-foundation-models][^strategy-data-considerations-gen-ai-differences] Neither of them could draft a letter.[^strategy-data-considerations-gen-ai-differences]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El modelo más grande o más nuevo no es el mejor en todas las tareas. Un LLM aprendió sobre todo de textos, y AWS advierte que puede interpretar mal los números de una tabla.[^strategy-data-considerations-gen-ai-differences] Para detectar fraudes o predecir la demanda, donde los datos se definen de antemano, AWS sugiere un modelo tradicional.[^responsible-ai-type-of-ai] Si su tarea se parece a esas, empiece por ahí.',
            en: 'The biggest or newest model isn’t the best at every task. An LLM learned mostly from text, and AWS warns that it can misread the numbers in a table.[^strategy-data-considerations-gen-ai-differences] For detecting fraud or predicting demand, where the data is defined in advance, AWS suggests a traditional model.[^responsible-ai-type-of-ai] If your task looks like those, start there.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'También puede combinar las piezas.[^ml-lens-right-solution] Cuando un vecino reclama por su factura, un programa calcula el monto con la tabla de tarifas. El modelo fundacional redacta la carta con ese monto, y un empleado la lee antes de enviarla.',
            en: 'You can also combine the pieces.[^ml-lens-right-solution] When a resident complains about a bill, a program calculates the amount from the table of rates. The foundation model drafts the letter with that amount, and an employee reads it before it goes out.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-olive-mill',
            type: 'single',
            objective: 'traditional-or-fm',
            prompt: {
              es: 'Un molino de aceite de oliva tiene una tabla con cada día de sus últimas cuatro cosechas: kilos de aceitunas, qué tan maduras estaban y litros de aceite que salieron. Quiere predecir los litros de mañana. Un proveedor le ofrece el modelo fundacional más nuevo. ¿Qué conviene probar primero?',
              en: 'An olive oil mill has a table with every day of its last four harvests: kilos of olives, how ripe they were and liters of oil made. It wants to predict tomorrow’s liters. A supplier offers it the newest foundation model. What should the mill try first?',
            },
            options: [
              {
                id: 'traditional',
                text: {
                  es: 'Un modelo tradicional, porque hay una sola tarea y una tabla con la respuesta.',
                  en: 'A traditional model, because there is one task and a table with the answer.',
                },
                correct: true,
                why: {
                  es: 'El molino puede entrenar una regresión con su propia tabla. Si más adelante quiere resumir los apuntes de los trabajadores, ahí sí le serviría el modelo fundacional.',
                  en: 'The mill can train a regression model on its own table. If it later wants to summarize the workers’ notes, the foundation model would help with that.',
                },
              },
              {
                id: 'newest-fm',
                text: {
                  es: 'El modelo fundacional, porque el más nuevo predice mejor cualquier dato.',
                  en: 'The foundation model, because the newest one predicts any data better.',
                },
                correct: false,
                why: {
                  es: 'Ser más nuevo no le enseña cuánto aceite dan las aceitunas de este molino. Además, los modelos que aprendieron de textos pueden leer mal una tabla de números.',
                  en: 'Being newer doesn’t teach it how much oil this mill’s olives give. And models that learned from text can misread a table of numbers.',
                },
              },
              {
                id: 'no-examples',
                text: {
                  es: 'El modelo fundacional, porque el molino no tiene ejemplos para entrenar.',
                  en: 'The foundation model, because the mill has no examples to train on.',
                },
                correct: false,
                why: {
                  es: 'Sí los tiene. Cada fila de la tabla trae las aceitunas de un día y los litros que salieron, que son la respuesta.',
                  en: 'It does have them. Each row of the table has one day’s olives and the liters that came out, which are the answer.',
                },
              },
              {
                id: 'fixed-rule',
                text: {
                  es: 'Una regla fija, porque con los mismos kilos salen los mismos litros.',
                  en: 'A fixed rule, because the same kilos give the same number of liters.',
                },
                correct: false,
                why: {
                  es: 'Dos días con 500 kilos pueden dar cantidades distintas de aceite, porque influyen varias cosas a la vez. Una regla sirve cuando acierta en todos los casos.',
                  en: 'Two days with 500 kilos can give different amounts of oil, because several things matter at once. A rule works when it is right in every case.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'what-tips-the-choice',
      title: {
        es: 'La ley, la explicación y la operación también deciden',
        en: 'Regulations, explanations and daily operations also decide',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Queda una idea en la lista: señalar qué familias necesitan un plan de pago. Esta vez el resultado llega en una carta, y una familia puede preguntar por qué la recibió, o por qué no. María Belén tiene que contestarle. Poder dar las razones de un resultado a la persona que lo recibe se llama explicabilidad (explainability).',
            en: 'One idea is left on the list: pointing out which families need a payment plan. This time the result arrives in a letter, and a family can ask why they got one, or why they didn’t. María Belén has to answer them. Being able to give the reasons for a result to the person who receives it is called explainability (explicabilidad).',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Un árbol de decisión (decision tree) es un modelo tradicional que hace una pregunta tras otra, como el dibujo del laboratorio. Allí, las preguntas las escribió una persona. El árbol de la empresa encontró las suyas en casos anteriores: ¿debe más de tres facturas?, ¿bajó su consumo de golpe? María Belén puede leer el camino que llevó a cada resultado.',
            en: 'A decision tree (árbol de decisión) is a traditional model that asks one question after another, like the drawing in the lab. There, a person wrote the questions. The company’s tree found its own in past cases: do they owe more than three bills, did their use drop suddenly? María Belén can read the path that led to each result.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Una red neuronal profunda (deep neural network) puede acertar más, pero es difícil saber cómo llegó a su respuesta.[^ml-lens-explainability] Los modelos fundacionales son redes de ese tipo.[^what-are-foundation-models] Si le pide a uno sus razones, escribirá unas que suenan bien. Un estudio de 2023 con dos modelos de lenguaje mostró que esas razones no siempre son las que pesaron en la respuesta.[^unfaithful-explanations-paper]',
            en: 'A deep neural network (red neuronal profunda) may be right more often, but it is hard to know how it got to its answer.[^ml-lens-explainability] Foundation models are networks of that kind.[^what-are-foundation-models] If you ask one for its reasons, it will give you some that sound right. A 2023 study of two language models showed that those reasons are not always the ones that shaped the answer.[^unfaithful-explanations-paper]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La guía del examen da tres ejemplos de lo que puede inclinar la elección entre un modelo tradicional y uno fundacional.[^aif-c01-domain-1]',
            en: 'The exam guide gives three examples of what can tip the choice between a traditional model and a foundation model.[^aif-c01-domain-1]',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: '**La reglamentación** (regulatory concerns). Si un hospital o un banco decide algo sobre usted con un modelo, es común que las normas lo obliguen a explicarle la decisión.[^ml-lens-explainability] Averigüe qué exige su sector antes de elegir.',
              en: '**Regulatory concerns** (preocupaciones sobre la reglamentación). If a hospital or a bank uses a model to decide something about you, the rules often require it to explain the decision to you.[^ml-lens-explainability] Find out what your sector requires before you choose.',
            },
            {
              es: '**Los requisitos de explicabilidad** (explainability requirements). A una lista interna de barrios con mucho consumo nadie le pide razones. Una carta a una familia las necesita, aunque la ley no lo diga.',
              en: '**Explainability requirements** (requisitos de explicabilidad). Nobody asks for the reasons behind an internal list of high-use neighborhoods. A letter to a family needs them, even if the law doesn’t say so.',
            },
            {
              es: '**Las restricciones operativas** (operational constraints): cuánto puede tardar y costar cada respuesta, dónde pueden estar los datos y qué sabe mantener el equipo. Para algunos usos, un modelo pequeño y especializado puede dar más por el mismo dinero que uno fundacional grande.[^ml-lens-roi] En una estación de bombeo sin internet, el modelo tiene que funcionar en la computadora que está allí, y es más probable que quepa uno pequeño.',
              en: '**Operational constraints** (restricciones operativas): how long each answer can take, what it can cost, where the data can be and what the team knows how to maintain. For some uses, a small specialized model can give you more for the same money than a large foundation model.[^ml-lens-roi] In a pumping station with no internet, the model has to run on the computer that is there, and a small one is more likely to fit.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'idea',
          title: {
            es: 'Si hay que decir por qué, empiece por un modelo que se pueda leer',
            en: 'If you must say why, start with a model you can read',
          },
          body: {
            es: 'AWS aconseja empezar con un modelo fácil de interpretar y hacerlo más complejo si hace falta.[^ml-lens-problem-framing] Quizá acierte un poco menos que otro. A cambio, María Belén puede contestarle a cada familia.',
            en: 'AWS suggests starting with a model that is easy to interpret and making it more complex if you need to.[^ml-lens-problem-framing] It may be right a little less often than another one. In exchange, María Belén can answer each family.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Un resultado bien explicado también puede estar equivocado. AWS recomienda que una persona revise los resultados cuando un error tendría consecuencias serias.[^responsible-ai-human-oversight] En la oficina, un empleado mira cada caso antes de que salga la carta. De las ocho ideas del alcalde, cinco usarán IA, y junto a cada una María Belén anotó cuánto ahorra y quién revisa sus errores.',
            en: 'A well-explained result can still be wrong. AWS recommends having a person review the results when a mistake would have serious consequences.[^responsible-ai-human-oversight] In the office, an employee looks at each case before the letter goes out. Of the mayor’s eight ideas, five will use AI, and next to each one María Belén has written what it saves and who checks its mistakes.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'La lista que vuelve al alcalde',
            en: 'The list that goes back to the mayor',
          },
          columns: [
            { es: 'Decisión', en: 'Decision' },
            { es: 'Ideas', en: 'Ideas' },
          ],
          rows: [
            [
              { es: 'Sin IA', en: 'No AI' },
              {
                es: 'Calcular la factura, predecir la falla de la válvula y leer las 12 fotos',
                en: 'Calculating the bill, predicting the valve failure and reading the 12 photos',
              },
            ],
            [
              { es: 'Modelo tradicional', en: 'Traditional model' },
              {
                es: 'Detectar fugas, predecir el consumo de cada barrio, agrupar casas y proponer planes de pago',
                en: 'Spotting leaks, predicting each neighborhood’s use, grouping homes and suggesting payment plans',
              },
            ],
            [
              {
                es: 'Modelo fundacional, con revisión',
                en: 'Foundation model, with review',
              },
              {
                es: 'Redactar borradores de respuesta a los 900 reclamos',
                en: 'Drafting replies to the 900 complaints',
              },
            ],
          ],
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'Si una regla da siempre la respuesta correcta, use la regla. Una predicción puede fallar.',
      en: 'If a rule always gives the right answer, use the rule. A prediction can be wrong.',
    },
    {
      es: 'La IA tampoco conviene cuando faltan ejemplos confiables o cuando cuesta más de lo que ahorra.',
      en: 'AI also isn’t worth using when reliable examples are missing, or when it costs more than it saves.',
    },
    {
      es: 'La IA aporta valor cuando ayuda a una persona a decidir, atiende más casos o automatiza un paso.',
      en: 'AI adds value when it helps a person decide, handles more cases or automates a step.',
    },
    {
      es: 'Si la respuesta es un número, use regresión. Si es una categoría conocida, clasificación. Si busca grupos que nadie ha definido, agrupación en clústeres.',
      en: 'If the answer is a number, use regression. If it is a known category, use classification. If you are looking for groups nobody has defined, use clustering.',
    },
    {
      es: 'Un modelo tradicional hace una sola tarea con un tipo de dato definido desde el principio. Uno fundacional entiende texto libre y hace muchas.',
      en: 'A traditional model does a single task on one type of data, set from the start. A foundation model understands free text and does many.',
    },
    {
      es: 'Si hay que explicar el resultado a la persona afectada, empiece por un modelo que se pueda leer.',
      en: 'If you have to explain the result to the person it affects, start with a model you can read.',
    },
  ],
  terms: [
    {
      id: 'cost-benefit-analysis',
      term: {
        es: 'análisis de costo y beneficio',
        en: 'cost-benefit analysis',
      },
      definition: {
        es: 'Comparar lo que se gana con una solución y todo lo que cuesta crearla, usarla y corregir sus errores.',
        en: 'Comparing what you gain from a solution with everything it costs to build it, run it and fix its mistakes.',
      },
    },
    {
      id: 'regression',
      term: { es: 'regresión', en: 'regression' },
      definition: {
        es: 'Predecir una cantidad, como los metros cúbicos del próximo mes.',
        en: 'Predicting an amount, such as next month’s cubic meters.',
      },
    },
    {
      id: 'classification',
      term: { es: 'clasificación', en: 'classification' },
      definition: {
        es: 'Predecir a qué categoría pertenece un caso. Las categorías se conocen de antemano.',
        en: 'Predicting which category a case belongs to. The categories are known in advance.',
      },
    },
    {
      id: 'clustering',
      term: { es: 'agrupación en clústeres', en: 'clustering' },
      definition: {
        es: 'Juntar los casos que se parecen, sin que nadie haya dicho antes qué grupos hay.',
        en: 'Putting similar cases together when nobody has said beforehand what the groups are.',
      },
    },
    {
      id: 'traditional-model',
      term: { es: 'modelo tradicional', en: 'traditional model' },
      definition: {
        es: 'Modelo entrenado para una sola tarea, con datos de esa tarea.',
        en: 'A model trained for a single task, on data from that task.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-seed-customers',
      type: 'single',
      objective: 'choose-technique',
      prompt: {
        es: 'Mauricio vende semillas por correo a 5,000 personas. Quiere saber qué tipos de clientes tiene, según lo que compran. Nadie ha definido esos tipos. ¿Qué técnica le conviene?',
        en: 'Mauricio sells seeds by mail to 5,000 people. He wants to know what types of customers he has, going by what they buy. Nobody has defined those types. Which technique should he use?',
      },
      hint: {
        es: 'Pregúntese si los grupos se conocen antes de empezar.',
        en: 'Ask yourself whether the groups are known before he starts.',
      },
      options: [
        {
          id: 'clustering',
          text: {
            es: 'Agrupación en clústeres, porque busca los grupos en los datos.',
            en: 'Clustering, because it looks for the groups in the data.',
          },
          correct: true,
          why: {
            es: 'Junta a quienes compran cosas parecidas. Después Mauricio mira cada grupo y le pone un nombre que le sirva, como «huertos de balcón».',
            en: 'It puts together people who buy similar things. Then Mauricio looks at each group and gives it a name that helps him, such as “balcony gardens”.',
          },
        },
        {
          id: 'classification',
          text: {
            es: 'Clasificación, porque al final cada cliente queda en un tipo.',
            en: 'Classification, because each customer ends up in a type.',
          },
          correct: false,
          why: {
            es: 'Para clasificar hacen falta tipos conocidos y clientes ya marcados. Mauricio podría usarla después, para poner a cada cliente nuevo en uno de los grupos que encontró.',
            en: 'Classification needs known types and customers already marked with them. Mauricio could use it later, to place each new customer in one of the groups he found.',
          },
        },
        {
          id: 'regression',
          text: {
            es: 'Regresión, porque las compras de cada cliente son cantidades.',
            en: 'Regression, because each customer’s purchases are amounts.',
          },
          correct: false,
          why: {
            es: 'Las cantidades aquí son los datos de entrada. La regresión serviría si quisiera predecir cuánto gastará cada persona.',
            en: 'Here the amounts are the data going in. Regression would fit if he wanted to predict how much each person will spend.',
          },
        },
        {
          id: 'sort-by-spending',
          text: {
            es: 'Una regla, porque un programa puede ordenarlos por gasto.',
            en: 'A rule, because a program can sort them by spending.',
          },
          correct: false,
          why: {
            es: 'Esa lista dice quién gasta más. Dos personas que gastan lo mismo pueden comprar cosas muy distintas, y eso es lo que él quiere ver.',
            en: 'That list says who spends the most. Two people who spend the same can buy very different things, and that is what he wants to see.',
          },
        },
      ],
    },
    {
      id: 'practice-new-shop',
      type: 'single',
      objective: 'reject-ai',
      prompt: {
        es: 'Noelia abrió hace dos semanas una tienda de miel por internet. Tiene 30 clientes y quiere un modelo que prediga cuáles dejarán de comprarle. ¿Qué le conviene hacer?',
        en: 'Noelia opened an online honey shop two weeks ago. She has 30 customers and wants a model that predicts which ones will stop buying from her. What should she do?',
      },
      hint: {
        es: 'Piense de qué ejemplos aprendería ese modelo.',
        en: 'Think about which examples that model would learn from.',
      },
      options: [
        {
          id: 'collect-first',
          text: {
            es: 'Guardar los datos de cada compra hasta tener ejemplos suficientes.',
            en: 'Keep the data from each purchase until she has enough examples.',
          },
          correct: true,
          why: {
            es: 'En dos semanas casi nadie ha tenido tiempo de irse, y eso es justo lo que el modelo debe aprender. Necesita clientes que se quedaron y clientes que se fueron.',
            en: 'In two weeks hardly anyone has had time to leave, and that is exactly what the model has to learn. It needs customers who stayed and customers who left.',
          },
        },
        {
          id: 'train-now',
          text: {
            es: 'Entrenar el modelo con esos 30 clientes y corregirlo cuando falle.',
            en: 'Train the model on those 30 customers and correct it when it fails.',
          },
          correct: false,
          why: {
            es: 'El modelo aprendería de personas que todavía no se han ido. Daría respuestas, pero estaría adivinando.',
            en: 'The model would learn from people who haven’t left yet. It would give answers, but it would be guessing.',
          },
        },
        {
          id: 'ask-fm',
          text: {
            es: 'Preguntarle a un modelo fundacional, porque ya viene entrenado.',
            en: 'Ask a foundation model, because it comes already trained.',
          },
          correct: false,
          why: {
            es: 'Sabe escribir sobre tiendas en general, pero no sabe nada de estas 30 personas. Su respuesta sonaría creíble sin datos que la respalden.',
            en: 'It can write about shops in general, but it knows nothing about these 30 people. Its answer would sound believable with no data behind it.',
          },
        },
        {
          id: 'write-rule',
          text: {
            es: 'Escribir una regla que diga qué clientes se irán y cuándo.',
            en: 'Write a rule that says which customers will leave and when.',
          },
          correct: false,
          why: {
            es: 'Una regla sirve cuando da siempre la respuesta correcta. Hoy nadie sabe por qué se va un cliente de Noelia, así que no hay qué escribir.',
            en: 'A rule works when it always gives the right answer. Today nobody knows why a customer leaves Noelia’s shop, so there is nothing to write down.',
          },
        },
      ],
    },
    {
      id: 'practice-park-cameras',
      type: 'single',
      objective: 'spot-value',
      prompt: {
        es: 'Osvaldo dirige un parque nacional. Sus cámaras toman 40,000 fotos al día y el equipo alcanza a mirar 2,000. Un modelo marcaría las fotos que parecen tener humo, y los guardaparques mirarían esas. ¿Qué aporta el modelo?',
        en: 'Osvaldo runs a national park. Its cameras take 40,000 photos a day and the team can look at 2,000. A model would mark the photos that seem to show smoke, and the rangers would look at those. What does the model add?',
      },
      hint: {
        es: 'Separe lo que hace el modelo de lo que siguen haciendo las personas.',
        en: 'Separate what the model does from what people still do.',
      },
      options: [
        {
          id: 'scale-and-support',
          text: {
            es: 'Revisa todas las fotos y ayuda a los guardaparques a elegir.',
            en: 'It goes through all the photos and helps the rangers choose.',
          },
          correct: true,
          why: {
            es: 'Son dos de las maneras de aportar valor: atender más casos de los que caben en un día y ayudar a una persona a decidir.',
            en: 'Those are two of the ways to add value: handling more cases than fit in a day and helping a person decide.',
          },
        },
        {
          id: 'decides-alone',
          text: {
            es: 'Confirma los incendios sin que los guardaparques miren nada.',
            en: 'It confirms the fires, so the rangers don’t have to look.',
          },
          correct: false,
          why: {
            es: 'El modelo señala fotos sospechosas, y la niebla también puede parecer humo. Quien confirma el incendio sigue siendo una persona.',
            en: 'The model points out suspicious photos, and fog can look like smoke too. A person is still the one who confirms a fire.',
          },
        },
        {
          id: 'no-misses',
          text: {
            es: 'Asegura que alguien verá cada incendio desde la primera foto.',
            en: 'It ensures that someone sees every fire from the first photo.',
          },
          correct: false,
          why: {
            es: 'Una predicción también puede fallar al decir que no hay humo. Osvaldo tiene que contar con esos errores antes de confiar en el sistema.',
            en: 'A prediction can also be wrong when it says there is no smoke. Osvaldo has to allow for those mistakes before he relies on the system.',
          },
        },
        {
          id: 'fixed-rule',
          text: {
            es: 'Aplica una regla fija que distingue el humo en cualquier foto.',
            en: 'It applies a fixed rule that recognizes smoke in any photo.',
          },
          correct: false,
          why: {
            es: 'El humo cambia con la luz, el viento y la distancia, y nadie ha podido escribir esa regla. Por eso el modelo aprende de fotos ya marcadas.',
            en: 'Smoke changes with the light, the wind and the distance, and nobody has managed to write that rule. That is why the model learns from photos already marked.',
          },
        },
      ],
    },
    {
      id: 'practice-kayak-paddles',
      type: 'single',
      objective: 'reject-ai',
      prompt: {
        es: 'Priya alquila kayaks y pierde 900 dólares al año en remos que no vuelven. Un modelo de avisos evitaría la mitad de esa pérdida y costaría 100 dólares al mes. ¿Qué muestra la cuenta?',
        en: 'Priya rents out kayaks and loses $900 a year in paddles that never come back. A model that sends reminders would prevent half of that loss and cost $100 a month. What does the math show?',
      },
      hint: {
        es: 'Ponga el ahorro y el costo en el mismo período.',
        en: 'Put the saving and the cost in the same period.',
      },
      options: [
        {
          id: 'not-worth-it',
          text: {
            es: 'No conviene: evita 450 dólares al año y cuesta 1,200.',
            en: 'It isn’t worth it: it prevents $450 a year and costs $1,200.',
          },
          correct: true,
          why: {
            es: 'La mitad de 900 es 450, y 100 al mes son 1,200 al año. Con el modelo, Priya perdería 750 dólares más cada año.',
            en: 'Half of 900 is 450, and 100 a month is 1,200 a year. With the model, Priya would lose another $750 every year.',
          },
        },
        {
          id: 'mixed-periods',
          text: {
            es: 'Conviene: evita 450 dólares de pérdida y cuesta 100.',
            en: 'It is worth it: it prevents $450 of losses and costs $100.',
          },
          correct: false,
          why: {
            es: 'Esa cuenta compara el ahorro de un año con el costo de un mes. En un año completo, el costo es más del doble del ahorro.',
            en: 'That compares a year’s saving with a month’s cost. Over a full year, the cost is more than twice the saving.',
          },
        },
        {
          id: 'if-perfect',
          text: {
            es: 'Conviene si mejora hasta evitar toda la pérdida.',
            en: 'It is worth it if it improves until it prevents the whole loss.',
          },
          correct: false,
          why: {
            es: 'Aun así evitaría 900 dólares al año y costaría 1,200. A ese precio, ni un modelo perfecto se paga.',
            en: 'Even then it would prevent $900 a year and cost $1,200. At that price, not even a perfect model pays for itself.',
          },
        },
        {
          id: 'whole-loss',
          text: {
            es: 'No conviene: evita 900 dólares al año y cuesta 1,200.',
            en: 'It isn’t worth it: it prevents $900 a year and costs $1,200.',
          },
          correct: false,
          why: {
            es: 'El modelo evita la mitad de la pérdida. Con esa cifra equivocada, uno que costara 600 dólares al año parecería buen negocio, y no lo sería.',
            en: 'The model prevents half of the loss. With that wrong figure, one that cost $600 a year would look like a good deal, and it wouldn’t be.',
          },
        },
      ],
    },
    {
      id: 'practice-childcare-aid',
      type: 'single',
      objective: 'traditional-or-fm',
      prompt: {
        es: 'Una ciudad reparte ayudas para pagar la guardería, y la ley la obliga a explicar cada rechazo. Probó dos modelos con los mismos casos. Una red neuronal profunda acertó 91 de cada 100, y un árbol de decisión, 89. ¿Cuál conviene?',
        en: 'A city gives out grants for childcare, and the law requires it to explain each rejection. It tested two models on the same cases. A deep neural network got 91 out of 100 right, and a decision tree got 89. Which one should the city use?',
      },
      hint: {
        es: 'Piense en la carta que recibirá una familia rechazada.',
        en: 'Think about the letter a rejected family will get.',
      },
      options: [
        {
          id: 'readable-tree',
          text: {
            es: 'El árbol, porque muestra qué respuestas llevaron al rechazo.',
            en: 'The tree, because it shows which answers led to the rejection.',
          },
          correct: true,
          why: {
            es: 'Ese camino se puede contar en la carta. La ciudad acepta dos aciertos menos de cada 100 y necesita personas que revisen los casos antes de enviarla.',
            en: 'That path can go in the letter. The city accepts two fewer right answers in every 100, and it needs people to review the cases before it is sent.',
          },
        },
        {
          id: 'more-accurate',
          text: {
            es: 'La red neuronal, porque acertó más casos en la misma prueba.',
            en: 'The neural network, because it got more cases right in the same test.',
          },
          correct: false,
          why: {
            es: 'Dos aciertos más no resuelven la obligación de explicar. La ciudad no sabría qué escribir en la carta que la ley exige.',
            en: 'Two more right answers don’t settle the duty to explain. The city wouldn’t know what to write in the letter the law requires.',
          },
        },
        {
          id: 'explain-on-request',
          text: {
            es: 'La red neuronal, y explicar solo a quienes presenten un reclamo.',
            en: 'The neural network, explaining only to those who file a complaint.',
          },
          correct: false,
          why: {
            es: 'La ley habla de cada rechazo. Y cuando una familia reclamara, seguiría siendo difícil saber por qué la red la rechazó.',
            en: 'The law covers every rejection. And when a family did complain, it would still be hard to know why the network rejected them.',
          },
        },
        {
          id: 'either-one',
          text: {
            es: 'Cualquiera, porque los dos aciertan más de 85 de cada 100 casos.',
            en: 'Either one, because both get more than 85 out of 100 cases right.',
          },
          correct: false,
          why: {
            es: 'Con aciertos tan parecidos, decide la obligación de explicar. Solo uno de los dos deja leer sus razones.',
            en: 'With results this close, the duty to explain decides. Only one of the two lets you read its reasons.',
          },
        },
      ],
    },
    {
      id: 'practice-botanical-garden',
      type: 'multiple',
      objective: 'traditional-or-fm',
      prompt: {
        es: 'Un jardín botánico tiene cinco tareas pendientes. ¿Qué dos conviene probar primero con un modelo fundacional? Elija dos.',
        en: 'A botanical garden has five jobs to do. Which two are best tried first with a foundation model? Choose two.',
      },
      hint: {
        es: 'Busque dónde entra texto libre o hay que crear contenido.',
        en: 'Look for free text going in, or content that has to be created.',
      },
      options: [
        {
          id: 'answer-emails',
          text: {
            es: 'Contestar correos de visitantes, cada uno escrito a su manera',
            en: 'Answering visitors’ emails, each one written in its own way',
          },
          correct: true,
          why: {
            es: 'Entra texto libre y sale texto nuevo. El jardín no necesita entrenar nada para empezar, y alguien revisa las respuestas.',
            en: 'Free text goes in and new text comes out. The garden doesn’t need to train anything to get started, and someone reviews the replies.',
          },
        },
        {
          id: 'children-leaflet',
          text: {
            es: 'Escribir una versión para niños de los folletos de plantas',
            en: 'Writing a children’s version of the leaflets about plants',
          },
          correct: true,
          why: {
            es: 'Esa versión es contenido nuevo, hecho a partir de otro texto. Una persona que sepa de plantas tiene que leerla antes de que se imprima.',
            en: 'That version is new content, made from another text. Someone who knows plants has to read it before it is printed.',
          },
        },
        {
          id: 'sunday-visits',
          text: {
            es: 'Predecir las visitas del domingo con diez años de registros',
            en: 'Predicting Sunday’s visitors from ten years of records',
          },
          correct: false,
          why: {
            es: 'La respuesta es un número y hay una tabla con muchos ejemplos. Es una regresión, que se entrena con los datos del jardín.',
            en: 'The answer is a number and there is a table with many examples. That is regression, trained on the garden’s own data.',
          },
        },
        {
          id: 'ticket-price',
          text: {
            es: 'Cobrar la entrada según la edad y el día de la semana',
            en: 'Charging for tickets by age and day of the week',
          },
          correct: false,
          why: {
            es: 'La lista de precios ya da el resultado exacto. Basta un programa con esa regla.',
            en: 'The price list already gives the exact result. A program with that rule is enough.',
          },
        },
        {
          id: 'dry-plants',
          text: {
            es: 'Avisar qué plantas se secarán, con una tabla de humedad',
            en: 'Warning which plants will dry out, from a moisture table',
          },
          correct: false,
          why: {
            es: 'Es una sola tarea, con una tabla de datos y dos categorías: se secará o no. Le va bien un modelo tradicional de clasificación.',
            en: 'It is a single task, with a table of data and two categories: it will dry out or it won’t. A traditional classification model suits it.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-theme-park-rules',
      type: 'multiple',
      objective: 'reject-ai',
      prompt: {
        es: 'Un parque de diversiones quiere usar IA en cinco tareas. ¿Qué dos resuelve mejor un programa con reglas? Elija dos.',
        en: 'A theme park wants to use AI for five jobs. Which two does a program with rules do better? Choose two.',
      },
      options: [
        {
          id: 'group-discount',
          text: {
            es: 'Descontar el 10% a los grupos de más de 20 personas',
            en: 'Taking 10% off for groups of more than 20 people',
          },
          correct: true,
          why: {
            es: 'El descuento está escrito y cada grupo tiene un solo precio correcto. Un modelo podría descontar el 9% a unos y el 11% a otros.',
            en: 'The discount is written down and each group has one correct price. A model might take 9% off for some and 11% for others.',
          },
        },
        {
          id: 'minimum-height',
          text: {
            es: 'No dejar subir a un juego a quien mida menos de 1.20 metros',
            en: 'Turning away anyone under 1.20 meters tall from a ride',
          },
          correct: true,
          why: {
            es: 'Basta con medir a la persona y comparar con el límite. Es una norma de seguridad, y una predicción podría dejar subir a un niño que no tiene la altura.',
            en: 'You measure the person and compare with the limit. It is a safety rule, and a prediction could let a child who is too short get on.',
          },
        },
        {
          id: 'holiday-crowd',
          text: {
            es: 'Estimar cuántas personas vendrán el próximo feriado',
            en: 'Estimating how many people will come on the next holiday',
          },
          correct: false,
          why: {
            es: 'Nadie puede escribir una regla que acierte ese número. Con los registros de otros feriados, una regresión puede acercarse.',
            en: 'Nobody can write a rule that gets that number right. With the records of past holidays, regression can come close.',
          },
        },
        {
          id: 'crowded-line',
          text: {
            es: 'Detectar en las cámaras que una fila bloquea el paso',
            en: 'Spotting on camera that a line is blocking the way',
          },
          correct: false,
          why: {
            es: 'La luz, la ropa y los ángulos cambian en cada imagen. No hay una lista corta de reglas para eso, y un modelo puede aprenderlo de ejemplos.',
            en: 'The light, the clothes and the angles change in every image. There is no short list of rules for that, and a model can learn it from examples.',
          },
        },
        {
          id: 'visitor-types',
          text: {
            es: 'Descubrir qué tipos de visitantes hay por sus recorridos',
            en: 'Finding out what types of visitors there are from their routes',
          },
          correct: false,
          why: {
            es: 'Los tipos todavía no existen, así que no hay regla que los asigne. La agrupación en clústeres puede buscarlos en los datos.',
            en: 'The types don’t exist yet, so no rule can assign them. Clustering can look for them in the data.',
          },
        },
      ],
    },
    {
      id: 'quiz-solar-panels',
      type: 'single',
      objective: 'reject-ai',
      prompt: {
        es: 'Una planta solar quiere un modelo que diga qué paneles limpiar. Le ahorraría 900 dólares al mes. Usarlo costaría 300 al mes y crearlo, 7,200 una sola vez. ¿En cuánto tiempo recupera lo que cuesta crearlo?',
        en: 'A solar plant wants a model that says which panels to clean. It would save $900 a month. Running it would cost $300 a month, and building it would cost $7,200 once. How long does it take to earn back the cost of building it?',
      },
      options: [
        {
          id: 'twelve',
          text: { es: '12 meses', en: '12 months' },
          correct: true,
          why: {
            es: '900 − 300 = 600 dólares libres cada mes, y 7,200 ÷ 600 = 12. Si el modelo dejara de servir antes de un año, la planta perdería dinero.',
            en: '900 − 300 = $600 left each month, and 7,200 ÷ 600 = 12. If the model stopped being useful within a year, the plant would lose money.',
          },
        },
        {
          id: 'eight',
          text: { es: '8 meses', en: '8 months' },
          correct: false,
          why: {
            es: 'Sale de dividir 7,200 entre los 900 que ahorra. Esa cuenta olvida que usar el modelo también cuesta, todos los meses.',
            en: 'That comes from dividing 7,200 by the 900 it saves. It forgets that running the model costs money too, every month.',
          },
        },
        {
          id: 'twenty-four',
          text: { es: '24 meses', en: '24 months' },
          correct: false,
          why: {
            es: 'Sale de dividir 7,200 entre los 300 que cuesta usarlo. Lo que paga la creación del modelo es el ahorro que queda después de ese gasto.',
            en: 'That comes from dividing 7,200 by the 300 it costs to run. What pays for building the model is the saving left after that expense.',
          },
        },
        {
          id: 'six',
          text: { es: '6 meses', en: '6 months' },
          correct: false,
          why: {
            es: 'Sale de sumar 900 y 300. El costo de usarlo se resta del ahorro, porque es dinero que sale.',
            en: 'That comes from adding 900 and 300. The cost of running it is taken away from the saving, because that money goes out.',
          },
        },
      ],
    },
    {
      id: 'quiz-supermarket-budget',
      type: 'single',
      objective: 'spot-value',
      prompt: {
        es: 'Una cadena de supermercados tiene presupuesto para una sola idea de IA. ¿Cuál tiene más posibilidades de aportar valor?',
        en: 'A supermarket chain has the budget for a single AI idea. Which one is most likely to add value?',
      },
      options: [
        {
          id: 'restocking',
          text: {
            es: 'Sugerir cada noche cuánto pedir de 8,000 productos, con años de ventas',
            en: 'Suggesting each night how much to order of 8,000 products, from years of sales',
          },
          correct: true,
          why: {
            es: 'Hay ejemplos, son demasiados productos para una persona y el encargado puede corregir la sugerencia antes de hacer el pedido.',
            en: 'There are examples, there are too many products for one person, and the manager can correct the suggestion before placing the order.',
          },
        },
        {
          id: 'change-due',
          text: {
            es: 'Calcular en cada caja el cambio que recibe el cliente al pagar en efectivo',
            en: 'Calculating the change at each checkout when a customer pays in cash',
          },
          correct: false,
          why: {
            es: 'Ocurre miles de veces al día, pero es una resta. La caja ya la hace sin equivocarse.',
            en: 'It happens thousands of times a day, but it is a subtraction. The cash register already does it without mistakes.',
          },
        },
        {
          id: 'oven-failure',
          text: {
            es: 'Predecir la primera falla de un horno especial que nunca se ha dañado',
            en: 'Predicting the first failure of a special oven that has never broken down',
          },
          correct: false,
          why: {
            es: 'Sin una sola falla registrada, el modelo no tiene ejemplos de lo que debe reconocer.',
            en: 'Without a single recorded failure, the model has no examples of what it has to recognize.',
          },
        },
        {
          id: 'yearly-sign',
          text: {
            es: 'Escribir el saludo del cartel de la entrada, que cambia una vez al año',
            en: 'Writing the greeting on the sign at the entrance, which changes once a year',
          },
          correct: false,
          why: {
            es: 'Un modelo podría escribirlo, y una persona también, en cinco minutos al año. El ahorro es casi nada.',
            en: 'A model could write it, and so could a person, in five minutes a year. The saving is next to nothing.',
          },
        },
      ],
    },
    {
      id: 'quiz-airport-questions',
      type: 'multiple',
      objective: 'choose-technique',
      prompt: {
        es: 'Un aeropuerto pequeño tiene cinco años de registros de sus vuelos. ¿Qué dos preguntas se responden con regresión? Elija dos.',
        en: 'A small airport has five years of records of its flights. Which two questions are answered with regression? Choose two.',
      },
      options: [
        {
          id: 'friday-suitcases',
          text: {
            es: '¿Cuántas maletas llegarán el viernes?',
            en: 'How many suitcases will arrive on Friday?',
          },
          correct: true,
          why: {
            es: 'La respuesta es una cantidad. Con los viernes anteriores, el modelo aprende qué la hace subir o bajar.',
            en: 'The answer is an amount. From earlier Fridays, the model learns what makes it go up or down.',
          },
        },
        {
          id: 'minutes-late',
          text: {
            es: '¿Cuántos minutos tardará el vuelo de la tarde?',
            en: 'How many minutes will the afternoon flight take?',
          },
          correct: true,
          why: {
            es: 'Los minutos son una cantidad, y entre 40 y 50 cabe 45. Si preguntara «¿llegará tarde, sí o no?», sería clasificación.',
            en: 'Minutes are an amount, and 45 fits between 40 and 50. If the question were “will it be late, yes or no?”, it would be classification.',
          },
        },
        {
          id: 'gate-number',
          text: {
            es: '¿A cuál de las puertas 1, 2, 3 o 4 llegará el próximo vuelo?',
            en: 'At which of gates 1, 2, 3 or 4 will the next flight arrive?',
          },
          correct: false,
          why: {
            es: 'Aquí los números son nombres, y la puerta 2.5 no existe. Elegir entre cuatro puertas conocidas es clasificación.',
            en: 'Here the numbers are names, and gate 2.5 doesn’t exist. Picking among four known gates is classification.',
          },
        },
        {
          id: 'canceled-flight',
          text: {
            es: '¿Se cancelará el vuelo de las ocho?',
            en: 'Will the eight o’clock flight be canceled?',
          },
          correct: false,
          why: {
            es: 'La respuesta es sí o no, es decir, una de dos categorías conocidas. Eso pide clasificación.',
            en: 'The answer is yes or no, which is one of two known categories. That calls for classification.',
          },
        },
        {
          id: 'traveler-types',
          text: {
            es: '¿Qué tipos de viajeros hay, si nadie los ha definido?',
            en: 'What types of travelers are there, if nobody has defined them?',
          },
          correct: false,
          why: {
            es: 'Buscar grupos que nadie ha definido es agrupación en clústeres. El modelo los encuentra y una persona les pone nombre.',
            en: 'Looking for groups nobody has defined is clustering. The model finds them and a person names them.',
          },
        },
      ],
    },
    {
      id: 'quiz-podcast-groups',
      type: 'single',
      objective: 'choose-technique',
      prompt: {
        es: 'Un podcast pasa los hábitos de 9,000 oyentes por un modelo de agrupación en clústeres. El modelo devuelve cuatro grupos sin nombre. ¿Qué debería hacer ahora el equipo?',
        en: 'A podcast runs the habits of 9,000 listeners through a clustering model. The model returns four groups with no names. What should the team do now?',
      },
      options: [
        {
          id: 'look-inside',
          text: {
            es: 'Mirar qué comparten los oyentes de cada grupo y ver si les sirve.',
            en: 'Look at what the listeners in each group share and see if it helps.',
          },
          correct: true,
          why: {
            es: 'El modelo junta a los que se parecen, pero no sabe qué significa cada grupo. El equipo descubre, por ejemplo, que uno escucha camino al trabajo.',
            en: 'The model puts similar listeners together, but it doesn’t know what each group means. The team finds out, for example, that one group listens on the way to work.',
          },
        },
        {
          id: 'train-for-names',
          text: {
            es: 'Entrenar el modelo otra vez hasta que les ponga nombre a los grupos.',
            en: 'Train the model again until it gives the groups their names.',
          },
          correct: false,
          why: {
            es: 'Los grupos salen sin nombre porque los datos no traían ninguno. Repetir el entrenamiento no agrega esa información.',
            en: 'The groups come out with no names because the data had none. Training again doesn’t add that information.',
          },
        },
        {
          id: 'count-right',
          text: {
            es: 'Contar en cuántos oyentes acertó, comparando con el grupo correcto.',
            en: 'Count how many listeners it got right, against the correct group.',
          },
          correct: false,
          why: {
            es: 'No hay un grupo correcto con el que comparar. Esa cuenta se hace en la clasificación, donde los ejemplos traen la respuesta.',
            en: 'There is no correct group to compare with. You can count that in classification, where the examples come with the answer.',
          },
        },
        {
          id: 'rank-groups',
          text: {
            es: 'Ordenar los grupos del 1 al 4, porque el cuarto es el que más escucha.',
            en: 'Rank the groups from 1 to 4, because the fourth one listens the most.',
          },
          correct: false,
          why: {
            es: 'El número solo distingue un grupo de otro. Para saber cuál escucha más, hay que mirar sus datos.',
            en: 'The number only tells one group from another. To know which one listens most, they have to look at its data.',
          },
        },
      ],
    },
    {
      id: 'quiz-embassy-emails',
      type: 'single',
      objective: 'traditional-or-fm',
      prompt: {
        es: 'Una embajada recibe 2,000 correos al mes en varios idiomas y quiere un resumen corto de cada uno. No tiene correos ya resumidos ni un equipo que entrene modelos. ¿Qué conviene probar primero?',
        en: 'An embassy gets 2,000 emails a month in several languages and wants a short summary of each one. It has no emails already summarized and no team to train models. What should it try first?',
      },
      options: [
        {
          id: 'foundation-model',
          text: {
            es: 'Un modelo fundacional, y que una persona revise los resúmenes.',
            en: 'A foundation model, with a person who reviews the summaries.',
          },
          correct: true,
          why: {
            es: 'Entra texto libre muy variado y sale texto nuevo. Como ya viene entrenado, la embajada puede empezar sin ejemplos propios.',
            en: 'Free text of many kinds goes in and new text comes out. Since it comes trained, the embassy can start without examples of its own.',
          },
        },
        {
          id: 'own-traditional',
          text: {
            es: 'Un modelo tradicional, entrenado con los correos del último año.',
            en: 'A traditional model, trained on the emails from the past year.',
          },
          correct: false,
          why: {
            es: 'Esos correos no traen el resumen, que es la respuesta que habría que aprender. Tampoco hay quien entrene y mantenga el modelo.',
            en: 'Those emails don’t come with a summary, which is the answer it would have to learn. There is also nobody to train and maintain the model.',
          },
        },
        {
          id: 'first-sentences',
          text: {
            es: 'Un programa que copie las tres primeras frases de cada correo.',
            en: 'A program that copies the first three sentences of each email.',
          },
          correct: false,
          why: {
            es: 'La regla se cumple siempre, pero el resultado no es un resumen. Muchas personas saludan primero y piden lo importante al final.',
            en: 'The rule always runs, but the result isn’t a summary. Many people greet first and ask for the important thing at the end.',
          },
        },
        {
          id: 'language-classifier',
          text: {
            es: 'Un modelo de clasificación que separe los correos por idioma.',
            en: 'A classification model that sorts the emails by language.',
          },
          correct: false,
          why: {
            es: 'Responde otra pregunta. Sabrían en qué idioma está cada correo, y todavía tendrían que leerlo entero.',
            en: 'It answers another question. They would know which language each email is in, and they would still have to read all of it.',
          },
        },
      ],
    },
    {
      id: 'quiz-boat-engine',
      type: 'single',
      objective: 'traditional-or-fm',
      prompt: {
        es: 'Un barco pesquero quiere una alarma que avise en un segundo si el motor vibra de forma peligrosa. En alta mar no hay internet. El fabricante tiene miles de mediciones de motores sanos y dañados. ¿Qué conviene?',
        en: 'A fishing boat wants an alarm that warns within a second if the engine vibrates dangerously. Out at sea there is no internet. The manufacturer has thousands of measurements from healthy and damaged engines. What fits best?',
      },
      options: [
        {
          id: 'small-on-board',
          text: {
            es: 'Un modelo tradicional pequeño, que funcione en una computadora del barco.',
            en: 'A small traditional model that runs on a computer on the boat.',
          },
          correct: true,
          why: {
            es: 'Es una sola tarea, con un solo tipo de dato y ejemplos que traen la respuesta. Al estar a bordo, responde a tiempo y sin conexión.',
            en: 'It is a single task, with one type of data and examples that come with the answer. Because it is on board, it answers in time and with no connection.',
          },
        },
        {
          id: 'fm-by-internet',
          text: {
            es: 'Un modelo fundacional al que se consulta por internet, porque sabe de más temas.',
            en: 'A foundation model reached over the internet, because it knows about more subjects.',
          },
          correct: false,
          why: {
            es: 'En alta mar no habría cómo consultarlo. Las restricciones operativas pueden descartar un modelo aunque sea muy capaz.',
            en: 'Out at sea there would be no way to reach it. Operational constraints can rule out a model even when it is very capable.',
          },
        },
        {
          id: 'weekly-report',
          text: {
            es: 'Un modelo fundacional que resuma las mediciones al volver al puerto cada semana.',
            en: 'A foundation model that sums up the measurements back in port each week.',
          },
          correct: false,
          why: {
            es: 'El resumen puede ser útil para el taller, pero llega días tarde. La tripulación necesita el aviso en un segundo.',
            en: 'The summary may be useful for the repair shop, but it comes days late. The crew needs the warning within a second.',
          },
        },
        {
          id: 'any-vibration',
          text: {
            es: 'Una regla que haga sonar la alarma cada vez que el motor vibre un poco.',
            en: 'A rule that sounds the alarm every time the engine vibrates a little.',
          },
          correct: false,
          why: {
            es: 'Todos los motores vibran, así que la alarma sonaría sin parar y la apagarían. Distinguir una vibración peligrosa es lo que el modelo aprende de las mediciones.',
            en: 'Every engine vibrates, so the alarm would never stop and the crew would turn it off. Telling a dangerous vibration apart is what the model learns from the measurements.',
          },
        },
      ],
    },
    {
      id: 'quiz-loan-reasons',
      type: 'single',
      objective: 'traditional-or-fm',
      prompt: {
        es: 'Una cooperativa de ahorro usa un modelo fundacional para decidir préstamos. Cuando un cliente rechazado pregunta por qué, nadie sabe contestar, y la ley exige una explicación. ¿Qué cambio resuelve el problema?',
        en: 'A credit union uses a foundation model to decide on loans. When a rejected customer asks why, nobody can answer, and the law requires an explanation. Which change solves the problem?',
      },
      options: [
        {
          id: 'readable-model',
          text: {
            es: 'Decidir con un modelo tradicional simple, cuyas razones se puedan leer.',
            en: 'Deciding with a simple traditional model whose reasons can be read.',
          },
          correct: true,
          why: {
            es: 'La explicación sale del mismo modelo que decidió. El modelo fundacional todavía puede ayudar a redactar la carta con esas razones.',
            en: 'The explanation comes from the same model that decided. The foundation model can still help to draft the letter with those reasons.',
          },
        },
        {
          id: 'ask-for-reason',
          text: {
            es: 'Pedirle al modelo fundacional que agregue una razón a cada rechazo.',
            en: 'Asking the foundation model to add a reason to each rejection.',
          },
          correct: false,
          why: {
            es: 'Escribiría una razón que suena bien, y nadie podría comprobar que fue la que pesó en la decisión.',
            en: 'It would write a reason that sounds right, and nobody could check that it was the one that mattered in the decision.',
          },
        },
        {
          id: 'larger-model',
          text: {
            es: 'Cambiar a un modelo fundacional más grande, que se equivoque menos.',
            en: 'Switching to a larger foundation model that makes fewer mistakes.',
          },
          correct: false,
          why: {
            es: 'Equivocarse menos ayuda, pero el cliente rechazado seguiría sin saber por qué. La ley pide razones.',
            en: 'Making fewer mistakes helps, but the rejected customer still wouldn’t know why. The law asks for reasons.',
          },
        },
        {
          id: 'publish-hit-rate',
          text: {
            es: 'Informar en cada carta qué porcentaje de aciertos tiene el modelo.',
            en: 'Stating in each letter what percentage of cases the model gets right.',
          },
          correct: false,
          why: {
            es: 'Ese porcentaje describe todos los casos juntos. No dice qué dato de esta persona llevó al rechazo.',
            en: 'That percentage describes all the cases together. It doesn’t say which fact about this person led to the rejection.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-rule-first',
      front: {
        es: '¿Cuándo basta un programa con reglas?',
        en: 'When is a program with rules enough?',
      },
      back: {
        es: 'Cuando una regla da siempre la respuesta correcta, como en una tabla de tarifas. Un modelo predice y puede fallar.',
        en: 'When a rule always gives the right answer, as with a table of rates. A model predicts and can be wrong.',
      },
    },
    {
      id: 'card-no-ai',
      front: {
        es: '¿Qué tres motivos hay para no usar IA en una tarea?',
        en: 'What are three reasons not to use AI for a job?',
      },
      back: {
        es: 'Una regla ya lo resuelve, faltan ejemplos confiables o cuesta más de lo que ahorra.',
        en: 'A rule already does it, reliable examples are missing, or it costs more than it saves.',
      },
    },
    {
      id: 'card-value',
      front: {
        es: '¿De qué tres maneras aporta valor la IA?',
        en: 'In what three ways does AI add value?',
      },
      back: {
        es: 'Ayuda a una persona a decidir, atiende más casos y automatiza pasos.',
        en: 'It helps a person decide, handles more cases and automates steps.',
      },
    },
    {
      id: 'card-cost-benefit',
      front: {
        es: '¿Qué costos entran en un análisis de costo y beneficio de un modelo?',
        en: 'Which costs go into a cost-benefit analysis of a model?',
      },
      back: {
        es: 'Preparar los datos, crear el modelo, usarlo, mantenerlo y corregir sus errores.',
        en: 'Preparing the data, building the model, running it, maintaining it and fixing its mistakes.',
      },
    },
    {
      id: 'card-regression-classification',
      front: {
        es: '¿Cómo distingue la regresión de la clasificación?',
        en: 'How do you tell regression from classification?',
      },
      back: {
        es: 'Por la respuesta. Una cantidad es regresión. Una categoría conocida es clasificación, aunque se escriba con un número.',
        en: 'By the answer. An amount is regression. A known category is classification, even if it is written as a number.',
      },
    },
    {
      id: 'card-clustering',
      front: {
        es: '¿En qué se diferencian la clasificación y la agrupación en clústeres?',
        en: 'How are classification and clustering different?',
      },
      back: {
        es: 'La clasificación usa categorías conocidas y ejemplos con la respuesta. La agrupación en clústeres busca grupos que nadie ha definido.',
        en: 'Classification uses known categories and examples with the answer. Clustering looks for groups nobody has defined.',
      },
    },
    {
      id: 'card-traditional-fm',
      front: {
        es: '¿Para qué sirve un modelo tradicional y para qué uno fundacional?',
        en: 'What is a traditional model good for, and what is a foundation model good for?',
      },
      back: {
        es: 'El tradicional, para una sola tarea con un tipo de dato definido desde el principio. El fundacional, para texto libre, contenido nuevo y tareas variadas.',
        en: 'A traditional one, for a single task on one type of data, set from the start. A foundation model, for free text, new content and varied tasks.',
      },
    },
    {
      id: 'card-explain',
      front: {
        es: 'Hay que explicarle el resultado a la persona afectada. ¿Por dónde se empieza?',
        en: 'You have to explain the result to the person it affects. Where do you start?',
      },
      back: {
        es: 'Por un modelo que se pueda leer, como un árbol de decisión, y con una persona que revise cada caso.',
        en: 'With a model you can read, such as a decision tree, and a person who reviews each case.',
      },
    },
  ],
}
