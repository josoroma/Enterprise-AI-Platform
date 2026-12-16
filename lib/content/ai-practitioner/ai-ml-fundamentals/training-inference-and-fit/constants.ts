import type { Lesson } from '@/lib/content/schema'

export const TRAINING_INFERENCE_AND_FIT: Lesson = {
  id: 'training-inference-and-fit',
  title: {
    es: 'Entrenar un modelo y usarlo son etapas distintas',
    en: 'Training a model and using it are separate stages',
  },
  summary: {
    es: 'Martín vende helados y quiere saber cuántos preparar para mañana. Con él verá qué ocurre al entrenar un modelo y qué ocurre al usarlo, por qué uno que acierta en todos sus ejemplos puede fallar al día siguiente y cómo descubrirlo a tiempo.',
    en: 'Martín sells ice cream and wants to know how much to make for tomorrow. Follow him to see what happens when a model is trained and when it is used, why one that gets all its examples right can fail the next day, and how to find out in time.',
  },
  minutes: 27,
  reviewed: '2026-12-15',
  objectives: [
    {
      id: 'separate-stages',
      text: {
        es: 'Distinguir el entrenamiento de la inferencia en un caso concreto.',
        en: 'Tell training apart from inference in a concrete case.',
      },
      tasks: ['1.1'],
      sections: ['two-stages'],
    },
    {
      id: 'diagnose-fit',
      text: {
        es: 'Diagnosticar sobreajuste o infraajuste comparando el error con datos conocidos y con datos nuevos.',
        en: 'Diagnose overfitting or underfitting by comparing the error on known data and on new data.',
      },
      tasks: ['1.1'],
      sections: ['unseen-days', 'simple-or-memorized'],
    },
    {
      id: 'explain-split',
      text: {
        es: 'Explicar por qué se apartan datos para evaluar un modelo.',
        en: 'Explain why some data is held back to evaluate a model.',
      },
      tasks: ['1.1'],
      sections: ['held-back-data'],
    },
  ],
  sections: [
    {
      id: 'two-stages',
      title: {
        es: 'Entrenar encuentra el patrón y la inferencia lo usa',
        en: 'Training finds the pattern and inference uses it',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Martín tiene unas pocas heladerías en Montevideo. Cada noche decide cuántos helados preparar para el día siguiente. Si prepara pocos, pierde ventas, y si prepara muchos, le sobran. Sabe que el calor influye, así que en 10 días repartidos por el año anotó la temperatura máxima y los helados que vendió.',
            en: 'Martín owns a few ice cream shops in Montevideo, Uruguay. Every night he decides how many ice creams to make for the next day. If he makes too few, he loses sales, and if he makes too many, he has leftovers. He knows the heat plays a part, so on 10 days spread over the year he wrote down the high temperature and how many ice creams he sold.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Esos 10 días son sus datos de entrenamiento (training data). Un algoritmo (algorithm), que es el procedimiento que busca el patrón en los ejemplos, los recibe y dibuja una curva que une la temperatura con las ventas. La curva es el modelo (model): lo que queda después de aprender de los ejemplos. Esta etapa se llama [[training|entrenamiento]] (training).[^sagemaker-ml-overview]',
            en: 'Those 10 days are his training data (datos de entrenamiento). An algorithm (algoritmo), the procedure that looks for the pattern in the examples, takes them and draws a curve that links temperature to sales. The curve is the model (modelo): what is left after learning from examples. This stage is called [[training|training]] (entrenamiento).[^sagemaker-ml-overview]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Con la curva lista, Martín ya puede usarla. El pronóstico anuncia 30\u00a0°C para mañana. Le da ese número al modelo y recibe otro: 297 helados. Usar un modelo ya entrenado con un caso nuevo se llama [[inference|inferencia]] (inference). Un chatbot hace lo mismo: cada respuesta que escribe es una inferencia de un modelo que se entrenó antes.[^bedrock-key-terms]',
            en: 'Once he has the curve, Martín can use it. The forecast says 30\u00a0°C for tomorrow. He gives that number to the model and gets another one back: 297 ice creams. Using a trained model on a new case is called [[inference|inference]] (inferencia). A chatbot does the same: each answer it writes is an inference by a model that was trained earlier.[^bedrock-key-terms]',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Las dos etapas en las heladerías de Martín',
            en: 'The two stages in Martín’s shops',
          },
          columns: [
            { es: 'Pregunta', en: 'Question' },
            { es: 'Entrenamiento', en: 'Training' },
            { es: 'Inferencia', en: 'Inference' },
          ],
          rows: [
            [
              { es: '¿Qué entra?', en: 'What goes in?' },
              {
                es: '10 días, cada uno con su temperatura y sus ventas',
                en: '10 days, each with its temperature and its sales',
              },
              {
                es: 'La temperatura de mañana',
                en: 'Tomorrow’s temperature',
              },
            ],
            [
              { es: '¿Qué sale?', en: 'What comes out?' },
              {
                es: 'La curva, que es el modelo',
                en: 'The curve, which is the model',
              },
              { es: 'Un número de helados', en: 'A number of ice creams' },
            ],
            [
              { es: '¿Cuándo ocurre?', en: 'When does it happen?' },
              {
                es: 'Cuando Martín decide hacerlo',
                en: 'When Martín decides to do it',
              },
              { es: 'Cada noche', en: 'Every night' },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Responder no le enseña nada al modelo: cuando dice 297, nadie sabe todavía cuántos helados se van a vender. Para que aprenda de los días nuevos, Martín tiene que anotar las ventas reales, agregarlas a sus ejemplos y entrenar otra vez.[^sagemaker-ml-overview] Algunos equipos entrenan de nuevo muy seguido, y otros usan el mismo modelo durante un buen tiempo.[^google-static-dynamic-training] En el aprendizaje por refuerzo, en cambio, los intentos que reciben premios o castigos son parte del entrenamiento.[^what-is-reinforcement-learning]',
            en: 'Answering doesn’t teach the model anything: when it says 297, nobody knows yet how many ice creams will be sold. For it to learn from the new days, Martín has to write down the real sales, add them to his examples and train again.[^sagemaker-ml-overview] Some teams train again very often, and others use the same model for quite a while.[^google-static-dynamic-training] In reinforcement learning, by contrast, the tries that earn rewards or penalties are part of the training.[^what-is-reinforcement-learning]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-laundry-questions',
            type: 'single',
            objective: 'separate-stages',
            prompt: {
              es: 'En una lavandería, un modelo calcula cuánto tardará cada lavado. Hoy respondió 500 consultas. ¿Cómo está el modelo a la hora de cerrar?',
              en: 'At a laundry, a model predicts how long each wash will take. Today it answered 500 questions. What is the model like at closing time?',
            },
            options: [
              {
                id: 'unchanged',
                text: {
                  es: 'Igual que por la mañana, porque solo hizo inferencias',
                  en: 'The same as in the morning, because it only made inferences',
                },
                correct: true,
                why: {
                  es: 'Cada consulta usó el mismo modelo. Para cambiarlo hay que entrenar otra vez, con lavados que ya tengan anotada su duración real.',
                  en: 'Every question used the same model. To change it, the laundry has to train again, on washes whose real time is already written down.',
                },
              },
              {
                id: 'more-accurate',
                text: {
                  es: 'Más exacto, porque aprendió algo de cada consulta',
                  en: 'More accurate, because it learned something from each question',
                },
                correct: false,
                why: {
                  es: 'La consulta no trae la respuesta correcta. El modelo no se entera de si el lavado tardó lo que dijo.',
                  en: 'A question doesn’t come with the right answer. The model never finds out whether the wash took as long as it said.',
                },
              },
              {
                id: 'bigger',
                text: {
                  es: 'Más grande, porque guardó las 500 consultas como ejemplos',
                  en: 'Bigger, because it kept the 500 questions as examples',
                },
                correct: false,
                why: {
                  es: 'El modelo no guarda lo que le preguntan. La lavandería sí puede anotar las consultas y los tiempos reales, y usarlos para entrenar más adelante.',
                  en: 'The model doesn’t keep what it is asked. The laundry can write down the questions and the real times, and use them for training later on.',
                },
              },
              {
                id: 'worn-out',
                text: {
                  es: 'Desgastado, porque cada respuesta lo vuelve menos exacto',
                  en: 'Worn out, because each answer makes it less accurate',
                },
                correct: false,
                why: {
                  es: 'Responder no desgasta un modelo. Si un día empieza a fallar, suele ser porque algo cambió en la lavandería, como unas máquinas nuevas.',
                  en: 'Answering doesn’t wear a model out. If it starts to fail one day, the usual reason is that something changed at the laundry, such as new machines.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'unseen-days',
      title: {
        es: 'La mejor curva es la que acierta en días que no vio',
        en: 'The best curve is the one that works on days it didn’t see',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'La curva que dio 297 es una de varias posibles, y Martín todavía no sabe si es la mejor. Puede pedir una línea recta o una curva que se doble más. Para compararlas mide el error: en cuántos helados se equivoca la curva cada día, en promedio.',
            en: 'The curve that gave 297 is one of several, and Martín doesn’t know yet whether it is the best one. He can ask for a straight line or for a curve that bends more. To compare them he measures the error: how many ice creams the curve misses by each day, on average.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En el laboratorio, la complejidad va del 1 al 9 y dice cuánto puede doblarse la curva. Antes de moverla, apueste qué número servirá mejor para mañana. Suba la complejidad poco a poco hasta 9 y mire qué hace el error con los días conocidos. Después muestre los días que la curva no vio (otros 10, anotados más tarde), busque la complejidad que menos se equivoca con ellos y pulse «Responder con este valor».',
            en: 'In the lab, complexity goes from 1 to 9 and says how much the curve can bend. Before you move it, bet on the number that will work best for tomorrow. Raise the complexity little by little up to 9 and watch what the error does on the known days. Then show the days the curve has not seen (another 10, written down later), find the complexity with the lowest error on them and press “Answer with this value”.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'curve-fitter',
            axes: {
              x: {
                label: {
                  es: 'Temperatura máxima (°C)',
                  en: 'High temperature (°C)',
                },
                min: 6,
                max: 38,
              },
              y: {
                label: { es: 'Helados vendidos', en: 'Ice creams sold' },
                min: 0,
                max: 380,
              },
            },
            unit: { es: 'helados', en: 'ice creams' },
            things: { es: 'días', en: 'days' },
            known: [
              { x: 8, y: 62 },
              { x: 11, y: 78 },
              { x: 14, y: 108 },
              { x: 17, y: 110 },
              { x: 20, y: 152 },
              { x: 23, y: 214 },
              { x: 26, y: 260 },
              { x: 29, y: 339 },
              { x: 32, y: 277 },
              { x: 36, y: 212 },
            ],
            fresh: [
              { x: 9, y: 69 },
              { x: 12, y: 49 },
              { x: 15, y: 83 },
              { x: 18, y: 132 },
              { x: 21, y: 201 },
              { x: 24, y: 255 },
              { x: 27, y: 274 },
              { x: 30, y: 300 },
              { x: 33, y: 320 },
              { x: 35, y: 232 },
            ],
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Con los días conocidos, el error solo baja. Llega a 0 con la complejidad 9, porque esa curva pasa por todos los puntos. Con los días nuevos, el error baja al principio y después sube.',
            en: 'On the known days, the error only goes down. It reaches 0 at complexity 9, because that curve passes through every point. On the new days, the error goes down at first and then climbs.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Error promedio, en helados por día',
            en: 'Average error, in ice creams per day',
          },
          columns: [
            { es: 'Complejidad', en: 'Complexity' },
            { es: 'Días conocidos', en: 'Known days' },
            { es: 'Días nuevos', en: 'New days' },
          ],
          rows: [
            [
              { es: '1 (línea recta)', en: '1 (straight line)' },
              { es: '32.3', en: '32.3' },
              { es: '38.8', en: '38.8' },
            ],
            [
              { es: '3', en: '3' },
              { es: '17.3', en: '17.3' },
              { es: '11.7', en: '11.7' },
            ],
            [
              { es: '9', en: '9' },
              { es: '0', en: '0' },
              { es: '65.7', en: '65.7' },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'La curva perfecta para los días viejos es la peor para los nuevos. Martín va a usar el modelo con días que todavía no llegan, así que le conviene la de complejidad 3. Es la misma que respondió 297 para 30\u00a0°C. En el día nuevo de 30\u00a0°C vendió 300.',
            en: 'The curve that is perfect for the old days is the worst one for the new days. Martín is going to use the model on days that haven’t come yet, so complexity 3 suits him best. It is the same curve that answered 297 for 30\u00a0°C. On the new day with 30\u00a0°C, he sold 300.',
          },
        },
      ],
    },
    {
      id: 'simple-or-memorized',
      title: {
        es: 'Un modelo se queda corto y otro aprende de memoria',
        en: 'One model falls short and another memorizes',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'La línea recta supone que a más calor, más ventas. Los días de Martín cuentan otra cosa: en los más calurosos mucha gente se queda en casa y las ventas bajan. Una recta que sube no puede bajar después, así que se equivoca bastante con los días conocidos y también con los nuevos. Ese problema se llama [[underfitting|infraajuste]] (underfitting): el modelo es demasiado simple y falla hasta con sus ejemplos.[^ml-model-fit]',
            en: 'The straight line assumes that more heat always means more sales. Martín’s days tell another story: on the hottest ones many people stay home and sales drop. A line that goes up can’t come down later, so it misses the known days by a lot and the new ones too. This problem is called [[underfitting|underfitting]] (infraajuste): the model is too simple and fails even on its examples.[^ml-model-fit]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La curva de complejidad 9 sigue cada punto y, con él, lo que ese día pasó por casualidad, como un partido que llenó una de las heladerías. Para pasar por todos, se desploma después de los 30\u00a0°C y vuelve a subir de golpe antes de los 36\u00a0°C. Cerca de 35\u00a0°C predice menos de cero helados, y en el día nuevo de 35\u00a0°C Martín vendió 232. Es un caso de [[overfitting|sobreajuste]] (overfitting): el modelo aprende de memoria sus ejemplos y falla con casos nuevos.[^what-is-overfitting]',
            en: 'The curve at complexity 9 follows every point, and with it whatever happened by chance that day, like a soccer game that filled one of the shops. To pass through them all, it plunges after 30\u00a0°C and shoots back up before 36\u00a0°C. Near 35\u00a0°C it predicts fewer than zero ice creams, and on the new day with 35\u00a0°C Martín sold 232. This is [[overfitting|overfitting]] (sobreajuste): the model memorizes its examples and fails on new cases.[^what-is-overfitting]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La curva de complejidad 3 sube con el calor desde unos 11\u00a0°C, baja en los días más calurosos y no se desvía por cada casualidad. Falla un poco con casi todos los días conocidos y aun así es la mejor con los nuevos. Qué tan bien sigue un modelo el patrón de los datos se llama [[model-fit|ajuste del modelo]] (fit). Para juzgarlo hay que mirar los dos errores.[^ml-model-fit]',
            en: 'The curve at complexity 3 goes up with the heat from about 11\u00a0°C, comes down on the hottest days and doesn’t bend for every chance event. It misses almost every known day by a little and is still the best on the new ones. How well a model follows the pattern in the data is its [[model-fit|fit]] (ajuste del modelo). To judge it, look at both errors.[^ml-model-fit]',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Qué dicen los dos errores juntos',
            en: 'What the two errors say together',
          },
          columns: [
            { es: 'Error', en: 'Error' },
            { es: 'Diagnóstico', en: 'Diagnosis' },
            { es: 'Qué suele ayudar', en: 'What usually helps' },
          ],
          rows: [
            [
              {
                es: 'Alto con los datos conocidos y con los nuevos',
                en: 'High on known data and on new data',
              },
              { es: 'Infraajuste', en: 'Underfitting' },
              {
                es: 'Un modelo más flexible, más repasos de los mismos ejemplos o datos de entrada que expliquen más, por ejemplo si es feriado[^ml-model-fit][^what-is-overfitting]',
                en: 'A more flexible model, more passes over the same examples, or inputs that explain more, such as whether it is a holiday[^ml-model-fit][^what-is-overfitting]',
              },
            ],
            [
              {
                es: 'Bajo con los conocidos y alto con los nuevos',
                en: 'Low on known data and high on new data',
              },
              { es: 'Sobreajuste', en: 'Overfitting' },
              {
                es: 'Más ejemplos, datos más limpios o un modelo más simple[^what-is-overfitting]',
                en: 'More examples, cleaner data, or a simpler model[^what-is-overfitting]',
              },
            ],
            [
              {
                es: 'Bajo con los dos, y parecido',
                en: 'Low on both, and similar',
              },
              { es: 'Buen ajuste', en: 'Good fit' },
              {
                es: 'Seguir comparándolo con casos nuevos',
                en: 'Keep comparing it with new cases',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'Un error de cero puede ser mala señal',
            en: 'Zero error can be a bad sign',
          },
          body: {
            es: 'Si un modelo no falla nunca con los datos de su entrenamiento, puede que haya encontrado el patrón o que se los sepa de memoria. Para saber cuál de las dos cosas pasó, mida el error con datos nuevos.',
            en: 'If a model never misses on its training data, it may have found the pattern or it may know those examples by heart. To find out which, measure the error on new data.',
          },
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'La guía en español dice «adecuación»',
            en: 'The Spanish exam guide says “adecuación”',
          },
          body: {
            es: 'Si presenta el examen en español, puede encontrar esa palabra donde esta lección dice ajuste del modelo.[^aif-c01-domain-1-es] Otra página de AWS en español llama «ajuste insuficiente» al infraajuste.[^what-is-overfitting-es]',
            en: 'If you take the exam in Spanish, you may find that word for the fit of a model.[^aif-c01-domain-1-es] Another Spanish AWS page calls underfitting “ajuste insuficiente”.[^what-is-overfitting-es]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-parking-errors',
            type: 'single',
            objective: 'diagnose-fit',
            prompt: {
              es: 'Leticia administra un estacionamiento. Su modelo predice cuántos autos llegarán. Se equivoca en 2 autos con los días del entrenamiento y en 55 con los nuevos. ¿Qué le pasa al modelo?',
              en: 'Leticia runs a parking lot. Her model predicts how many cars will arrive. It misses by 2 cars on the training days and by 55 on new ones. What is wrong with the model?',
            },
            options: [
              {
                id: 'overfit',
                text: {
                  es: 'Sobreajuste: se sabe de memoria los días del entrenamiento.',
                  en: 'Overfitting: it knows the training days by heart.',
                },
                correct: true,
                why: {
                  es: 'La señal es la distancia entre los dos errores. El modelo siguió detalles de aquellos días que no se repiten en los demás.',
                  en: 'The sign is the gap between the two errors. The model followed details of those days that don’t repeat on others.',
                },
              },
              {
                id: 'underfit',
                text: {
                  es: 'Infraajuste: es demasiado simple para seguir estos datos.',
                  en: 'Underfitting: it is too simple to follow this data.',
                },
                correct: false,
                why: {
                  es: 'Un modelo demasiado simple también fallaría mucho con los días del entrenamiento. Este casi no falla con ellos.',
                  en: 'A model that is too simple would also miss the training days by a lot. This one hardly misses them.',
                },
              },
              {
                id: 'good-fit',
                text: {
                  es: 'Nada: un error de 2 autos indica un ajuste muy bueno.',
                  en: 'Nothing: an error of 2 cars means a very good fit.',
                },
                correct: false,
                why: {
                  es: 'Ese 2 sale de días que el modelo ya conocía. Mañana es un día nuevo, y con esos se equivoca en 55.',
                  en: 'That 2 comes from days the model already knew. Tomorrow is a new day, and on those it misses by 55.',
                },
              },
              {
                id: 'more-passes',
                text: {
                  es: 'Falta de práctica: tiene que repasar los mismos días.',
                  en: 'Too little practice: it has to go over the same days again.',
                },
                correct: false,
                why: {
                  es: 'Repasar ayuda a un modelo que todavía falla con esos días. A este le faltan días distintos.',
                  en: 'Going over them helps a model that still misses those days. What this one lacks is different days.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'held-back-data',
      title: {
        es: 'Guarde datos que el modelo no pueda estudiar',
        en: 'Keep some data where the model can’t study it',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Con solo sus primeros 10 días, Martín habría elegido la complejidad 9, que no se equivocaba en ninguno. Si la prueba usa los mismos ejemplos del entrenamiento, el modelo que se los sabe de memoria saca la mejor nota.[^ml-splitting-data] Por la misma razón, una maestra pone en el examen ejercicios que no resolvió en la pizarra.',
            en: 'With only his first 10 days, Martín would have chosen complexity 9, which didn’t miss any of them. If the test uses the same examples as the training, the model that knows them by heart gets the best score.[^ml-splitting-data] For the same reason, a teacher gives a test with exercises she didn’t solve on the board.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Martín tuvo que esperar a juntar 10 días más. Lo común es reservarlos desde el principio. Quien entrena toma sus datos etiquetados (labeled data), los ejemplos que ya traen la respuesta correcta, y aparta una parte antes de empezar. Esa parte son los [[evaluation-data|datos de evaluación]] (evaluation data). Muchas veces usa entre un 70% y un 80% de los ejemplos para entrenar y el resto para evaluar.[^ml-splitting-data]',
            en: 'Martín had to wait until he had 10 more days. It is more common to reserve them from the start. You take your labeled data (datos etiquetados), the examples that already come with the right answer, and set a part aside before you train. That part is the [[evaluation-data|evaluation data]] (datos de evaluación). People often train on 70% to 80% of the examples and evaluate on the rest.[^ml-splitting-data]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La parte apartada tiene que parecerse a los casos que vendrán.[^google-dividing-datasets] Si Martín reserva solo días de invierno, el error no le dirá nada sobre enero, que en Montevideo es pleno verano.',
            en: 'The part you set aside has to look like the cases to come.[^google-dividing-datasets] If Martín reserves only winter days, the error will tell him nothing about January, which is midsummer in Montevideo.',
          },
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'Los días que sirvieron para elegir dejan de ser nuevos',
            en: 'Days used for choosing stop being new',
          },
          body: {
            es: 'Martín comparó nueve curvas con los mismos 10 días y se quedó con la que salió mejor. Esos días ya influyeron en su elección, así que el error de 11.7 puede ser más bajo que el que tendrá de verdad. Para saber cuánto falla la curva elegida hacen falta días que no hayan servido para elegirla.[^google-dividing-datasets]',
            en: 'Martín compared nine curves on the same 10 days and kept the one that did best. Those days have already shaped his choice, so the error of 11.7 may be lower than the one he’ll really get. To know how far off the chosen curve is, he needs days that had no part in choosing it.[^google-dividing-datasets]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Por eso hace una última prueba con otros siete días, repartidos por el año. La curva de complejidad 3, sin ningún cambio, se equivoca con ellos en 14 helados en promedio, y así Martín sabe cuánto suele fallar. Cada noche le pide el número de mañana y prepara unos 14 helados más, para quedarse corto menos veces.',
            en: 'So he runs one last test with another seven days, spread over the year. The curve at complexity 3, left exactly as it was, misses them by 14 ice creams on average, and now Martín knows how far off it usually is. Every night he asks it for tomorrow’s number and makes about 14 more ice creams, so he runs short less often.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-print-shop-split',
            type: 'single',
            objective: 'explain-split',
            prompt: {
              es: 'Una imprenta guarda 400 pedidos con las horas que tomó cada uno. Quiere saber si un modelo acertará con los pedidos que vengan. ¿Cómo lo averigua?',
              en: 'A print shop has records of 400 orders and the hours each one took. It wants to know whether a model will be right about the orders to come. How does it find out?',
            },
            options: [
              {
                id: 'train-300-test-100',
                text: {
                  es: 'Entrena con 300 pedidos y evalúa con los otros 100.',
                  en: 'It trains on 300 orders and evaluates on the other 100.',
                },
                correct: true,
                why: {
                  es: 'Esos 100 hacen el papel de los pedidos que vendrán. El modelo no los estudió, y la imprenta ya sabe cuántas horas tomaron.',
                  en: 'Those 100 play the part of the orders to come. The model didn’t study them, and the shop already knows how many hours they took.',
                },
              },
              {
                id: 'train-400-test-400',
                text: {
                  es: 'Entrena con los 400 pedidos y evalúa con los mismos 400.',
                  en: 'It trains on all 400 orders and evaluates on the same 400.',
                },
                correct: false,
                why: {
                  es: 'Más pedidos ayudan a aprender, pero ya no queda ninguno desconocido. Un modelo que los memorizara sacaría el mejor resultado.',
                  en: 'More orders help it learn, but no unknown ones are left. A model that memorized them would get the best result.',
                },
              },
              {
                id: 'train-400-test-100',
                text: {
                  es: 'Entrena con los 400 pedidos y evalúa con 100 de ellos.',
                  en: 'It trains on all 400 orders and evaluates on 100 of them.',
                },
                correct: false,
                why: {
                  es: 'Esos 100 también estuvieron en el entrenamiento. Para que sean nuevos de verdad, hay que apartarlos antes de entrenar.',
                  en: 'Those 100 were in the training too. To be really new, they have to be set aside before training.',
                },
              },
              {
                id: 'train-300-test-300',
                text: {
                  es: 'Entrena con 300 pedidos y evalúa con esos mismos 300.',
                  en: 'It trains on 300 orders and evaluates on those same 300.',
                },
                correct: false,
                why: {
                  es: 'Los 100 que podían servir de prueba quedan sin usar, y el resultado vuelve a medir la memoria del modelo.',
                  en: 'The 100 that could serve as a test go unused, and the result measures the model’s memory again.',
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
      es: 'El entrenamiento busca el patrón en los ejemplos y deja un modelo. La inferencia usa ese modelo con un caso nuevo.',
      en: 'Training looks for the pattern in the examples and leaves a model. Inference uses that model on a new case.',
    },
    {
      es: 'Un modelo no aprende por responder. Para que aprenda de casos nuevos hay que entrenarlo otra vez con ellos. Si aprende de datos etiquetados, cada caso nuevo tiene que traer su respuesta.',
      en: 'A model doesn’t learn by answering. To learn from new cases, it has to be trained again on them. If it learns from labeled data, each new case has to come with its answer.',
    },
    {
      es: 'Infraajuste: falla mucho con los datos conocidos y con los nuevos. Sobreajuste: falla poco con los conocidos y mucho con los nuevos.',
      en: 'Underfitting: large errors on known data and on new data. Overfitting: small errors on known data and large ones on new data.',
    },
    {
      es: 'Un error de cero con los datos del entrenamiento no prueba que el modelo sirva. Mire el error con datos que no vio.',
      en: 'Zero error on the training data doesn’t prove the model is any good. Look at the error on data it has not seen.',
    },
    {
      es: 'Aparte los datos de evaluación antes de entrenar y cuide que se parezcan a los casos que vendrán. Si los usa muchas veces para decidir, dejan de ser nuevos.',
      en: 'Set evaluation data aside before training, and make sure it looks like the cases to come. If you use it many times to decide, it stops being new.',
    },
  ],
  terms: [
    {
      id: 'training',
      term: { es: 'entrenamiento', en: 'training' },
      definition: {
        es: 'Etapa en la que el modelo aprende de los ejemplos.',
        en: 'The stage in which the model learns from the examples.',
      },
    },
    {
      id: 'inference',
      term: { es: 'inferencia', en: 'inference' },
      definition: {
        es: 'Usar un modelo ya entrenado con un caso nuevo.',
        en: 'Using a trained model on a new case.',
      },
    },
    {
      id: 'model-fit',
      term: { es: 'ajuste del modelo', en: 'fit (of a model)' },
      definition: {
        es: 'Qué tan bien sigue un modelo el patrón de los datos. Con un buen ajuste se equivoca poco, tanto con los ejemplos conocidos como con casos nuevos.',
        en: 'How well a model follows the pattern in the data. With a good fit it misses by little, on the known examples and on new cases.',
      },
    },
    {
      id: 'underfitting',
      term: { es: 'infraajuste', en: 'underfitting' },
      definition: {
        es: 'El modelo es demasiado simple y falla hasta con sus ejemplos.',
        en: 'The model is too simple and fails even on its examples.',
      },
    },
    {
      id: 'overfitting',
      term: { es: 'sobreajuste', en: 'overfitting' },
      definition: {
        es: 'El modelo aprende de memoria sus ejemplos y falla con casos nuevos.',
        en: 'The model memorizes its examples and fails on new cases.',
      },
    },
    {
      id: 'evaluation-data',
      term: { es: 'datos de evaluación', en: 'evaluation data' },
      definition: {
        es: 'Ejemplos que se apartan antes de entrenar, para probar el modelo con casos que no vio.',
        en: 'Examples set aside before training, to test the model on cases it has not seen.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-post-office-stage',
      type: 'single',
      objective: 'separate-stages',
      prompt: {
        es: 'Ileana trabaja en una oficina de correos que usa un modelo para repartir los sobres por ruta. ¿Cuál de estas tareas es una inferencia?',
        en: 'Ileana works at a post office that uses a model to sort envelopes by route. Which of these tasks is an inference?',
      },
      hint: {
        es: 'Busque la tarea en la que el modelo ya existe y recibe un caso nuevo.',
        en: 'Look for the task where the model already exists and gets a new case.',
      },
      options: [
        {
          id: 'propose-route',
          text: {
            es: 'El modelo lee un sobre recién llegado y propone su ruta.',
            en: 'The model reads an envelope that just arrived and proposes its route.',
          },
          correct: true,
          why: {
            es: 'El modelo ya aprendió el patrón y lo usa con un sobre que no conocía. Hace lo mismo con cada sobre del día.',
            en: 'The model has already learned the pattern and uses it on an envelope it didn’t know. It does the same with every envelope of the day.',
          },
        },
        {
          id: 'search-pattern',
          text: {
            es: 'Un algoritmo recorre 8,000 sobres ya repartidos y busca el patrón.',
            en: 'An algorithm goes through 8,000 delivered envelopes and looks for the pattern.',
          },
          correct: false,
          why: {
            es: 'Eso es entrenar. De ahí sale el modelo que después leerá los sobres nuevos.',
            en: 'That is training. The model that will read the new envelopes comes out of it.',
          },
        },
        {
          id: 'write-labels',
          text: {
            es: 'Ileana escribe la ruta correcta junto a cada sobre de ejemplo.',
            en: 'Ileana writes the correct route next to each example envelope.',
          },
          correct: false,
          why: {
            es: 'Así se preparan los datos etiquetados. Lo hace una persona, antes de que haya un modelo.',
            en: 'That is how labeled data is prepared. A person does it, before there is a model.',
          },
        },
        {
          id: 'set-aside',
          text: {
            es: 'La oficina aparta 500 sobres para probar el modelo más adelante.',
            en: 'The office sets 500 envelopes aside to test the model later on.',
          },
          correct: false,
          why: {
            es: 'Son los datos de evaluación. Apartarlos no es una inferencia, porque todavía nadie le pide una respuesta al modelo.',
            en: 'That is the evaluation data. Setting it aside is not an inference, because nobody is asking the model for an answer yet.',
          },
        },
      ],
    },
    {
      id: 'practice-museum-new-room',
      type: 'single',
      objective: 'separate-stages',
      prompt: {
        es: 'Un museo consulta cada día un modelo que predice cuántas personas vendrán. Hace dos meses abrió una sala muy popular, y el modelo sigue dando los números de antes. ¿Qué hace falta?',
        en: 'A museum asks a model every day how many people will come. Two months ago it opened a very popular room, and the model still gives the old numbers. What does it need?',
      },
      hint: {
        es: 'Piense en qué etapa aprende el modelo.',
        en: 'Think about the stage in which the model learns.',
      },
      options: [
        {
          id: 'train-again',
          text: {
            es: 'Entrenarlo otra vez con los días posteriores a la apertura',
            en: 'To train it again with the days since the opening',
          },
          correct: true,
          why: {
            es: 'El patrón cambió y el modelo aprendió el anterior. Con las visitas reales de estos dos meses puede encontrar el nuevo.',
            en: 'The pattern changed and the model learned the old one. With the real visits of these two months it can find the new one.',
          },
        },
        {
          id: 'ask-more',
          text: {
            es: 'Consultarlo más veces al día, hasta que note el cambio',
            en: 'To ask it more times a day, until it notices the change',
          },
          correct: false,
          why: {
            es: 'Cada consulta es una inferencia y usa el mismo modelo. Cien consultas darían cien respuestas viejas.',
            en: 'Each question is an inference and uses the same model. A hundred questions would give a hundred old answers.',
          },
        },
        {
          id: 'wait',
          text: {
            es: 'Esperar a que corrija sus cuentas con sus propios errores',
            en: 'To wait for it to correct its numbers from its own mistakes',
          },
          correct: false,
          why: {
            es: 'El modelo no sabe que se equivocó. Alguien tiene que anotar cuántas personas vinieron y entrenarlo con ese dato.',
            en: 'The model doesn’t know it was wrong. Somebody has to write down how many people came and train it with that.',
          },
        },
        {
          id: 'evaluate-old',
          text: {
            es: 'Evaluarlo con los días de antes, para ver si aún acierta',
            en: 'To evaluate it on the days before, to see if it is still right',
          },
          correct: false,
          why: {
            es: 'Saldría bien, porque con esos días sí aprendió. El problema está en los días que vinieron después.',
            en: 'It would do well, because it did learn from those days. The trouble is with the days that came afterward.',
          },
        },
      ],
    },
    {
      id: 'practice-ferry-models',
      type: 'single',
      objective: 'diagnose-fit',
      prompt: {
        es: 'Kofi compara cuatro modelos que predicen cuántos pasajeros subirán a su ferry. Estos son sus errores, en pasajeros por viaje. ¿Cuál le conviene?',
        en: 'Kofi compares four models that predict how many passengers will board his ferry. These are their errors, in passengers per trip. Which one suits him best?',
      },
      hint: {
        es: 'Pregúntese con qué viajes va a usar Kofi el modelo.',
        en: 'Ask yourself which trips Kofi will use the model for.',
      },
      options: [
        {
          id: 'nine-eleven',
          text: {
            es: '9 con los viajes conocidos y 11 con los nuevos',
            en: '9 on the known trips and 11 on the new ones',
          },
          correct: true,
          why: {
            es: 'Es el que menos se equivoca con viajes que no vio. Sus dos errores son bajos y se parecen, señal de que encontró el patrón.',
            en: 'It has the lowest error on trips it has not seen. Its two errors are low and similar, a sign that it found the pattern.',
          },
        },
        {
          id: 'zero-forty-eight',
          text: {
            es: '0 con los viajes conocidos y 48 con los nuevos',
            en: '0 on the known trips and 48 on the new ones',
          },
          correct: false,
          why: {
            es: 'El 0 llama la atención, pero es de viajes que ya pasaron. Es el modelo que más memorizó y el peor para mañana.',
            en: 'The 0 stands out, but it belongs to trips already made. This model memorized the most and is the worst one for tomorrow.',
          },
        },
        {
          id: 'four-twenty-six',
          text: {
            es: '4 con los viajes conocidos y 26 con los nuevos',
            en: '4 on the known trips and 26 on the new ones',
          },
          correct: false,
          why: {
            es: 'Tiene sobreajuste, aunque menos que el de 0 y 48. Con los viajes nuevos falla más del doble que el de 9 y 11.',
            en: 'It overfits, though less than the one with 0 and 48. On new trips it misses by more than twice as much as the one with 9 and 11.',
          },
        },
        {
          id: 'thirty-thirty-one',
          text: {
            es: '30 con los viajes conocidos y 31 con los nuevos',
            en: '30 on the known trips and 31 on the new ones',
          },
          correct: false,
          why: {
            es: 'Los dos errores se parecen, pero son altos. Es infraajuste: ni con los viajes conocidos encuentra el patrón.',
            en: 'The two errors are similar, but they are high. This is underfitting: it can’t find the pattern even in the known trips.',
          },
        },
      ],
    },
    {
      id: 'practice-water-delivery',
      type: 'single',
      objective: 'diagnose-fit',
      prompt: {
        es: 'Joaquín reparte agua embotellada, y una entrega suele tomarle unos 40 minutos. Su modelo calcula los minutos de cada entrega solo con la distancia. Se equivoca en 25 minutos con las entregas conocidas y en 27 con las nuevas. ¿Qué conviene probar?',
        en: 'Joaquín delivers bottled water, and a delivery usually takes him about 40 minutes. His model estimates the minutes for each one from the distance alone. It misses by 25 minutes on known deliveries and by 27 on new ones. What should he try?',
      },
      hint: {
        es: 'Mire primero el error con las entregas conocidas. Para una entrega de 40 minutos, ¿es alto o bajo?',
        en: 'Look at the error on the known deliveries first. For a 40-minute delivery, is it high or low?',
      },
      options: [
        {
          id: 'more-inputs',
          text: {
            es: 'Darle también el piso y la hora de cada entrega',
            en: 'Giving it the floor and the time of day as well',
          },
          correct: true,
          why: {
            es: 'Los dos errores pasan de la mitad de lo que tarda una entrega, así que hay infraajuste. La distancia sola no dice nada de las escaleras ni del tráfico. Con el piso y la hora, el modelo puede seguir mejor el patrón.',
            en: 'Both errors are more than half the length of a delivery, so the model underfits. Distance alone says nothing about stairs or traffic. With the floor and the time of day, the model can follow the pattern better.',
          },
        },
        {
          id: 'fewer-examples',
          text: {
            es: 'Quitarle ejemplos, para que no los memorice',
            en: 'Taking examples away, so it can’t memorize them',
          },
          correct: false,
          why: {
            es: 'Nada indica que memorice: si lo hiciera, acertaría con las entregas conocidas. Con menos ejemplos aprendería todavía menos.',
            en: 'There is no sign of memorizing: if it did, it would get the known deliveries right. With fewer examples it would learn even less.',
          },
        },
        {
          id: 'leave-it',
          text: {
            es: 'Dejarlo así, porque los dos errores se parecen',
            en: 'Leaving it alone, because the two errors are similar',
          },
          correct: false,
          why: {
            es: 'Parecidos no quiere decir bajos. Un buen ajuste necesita las dos cosas.',
            en: 'Similar doesn’t mean low. A good fit needs both.',
          },
        },
        {
          id: 'simpler-model',
          text: {
            es: 'Usar un modelo aún más simple, que falle menos',
            en: 'Using an even simpler model, which misses less',
          },
          correct: false,
          why: {
            es: 'Un modelo más simple ayuda contra el sobreajuste. Este ya se queda corto, y simplificarlo lo alejaría más del patrón.',
            en: 'A simpler model helps against overfitting. This one already falls short, and simplifying it would take it further from the pattern.',
          },
        },
      ],
    },
    {
      id: 'practice-same-receipts',
      type: 'single',
      objective: 'explain-split',
      prompt: {
        es: 'Un contador entrena un modelo con 200 recibos para reconocer gastos de viaje. Después lo prueba con esos mismos 200 y acierta en todos. ¿Por qué no basta esa prueba?',
        en: 'An accountant trains a model on 200 receipts to recognize travel expenses. Then he tests it on the same 200 and it gets them all right. Why isn’t that test enough?',
      },
      hint: {
        es: 'Imagine un modelo que solo memorizó los recibos. ¿Qué nota sacaría?',
        en: 'Imagine a model that only memorized the receipts. What score would it get?',
      },
      options: [
        {
          id: 'memory-passes-too',
          text: {
            es: 'Un modelo que solo los memorizara también acertaría en todos.',
            en: 'A model that only memorized them would get them all right too.',
          },
          correct: true,
          why: {
            es: 'La prueba da el mismo resultado si el modelo aprendió el patrón y si no lo aprendió. Con recibos que no vio se nota la diferencia.',
            en: 'The test gives the same result whether the model learned the pattern or not. On receipts it has not seen, the difference shows.',
          },
        },
        {
          id: 'should-repeat',
          text: {
            es: 'Hay que repetirla varias veces con los 200 para confirmarla.',
            en: 'It has to be repeated several times on the 200 to confirm it.',
          },
          correct: false,
          why: {
            es: 'Los recibos serían los mismos y el resultado también. Repetir no los vuelve desconocidos.',
            en: 'The receipts would be the same, and so would the result. Repeating doesn’t make them unknown.',
          },
        },
        {
          id: 'testing-teaches',
          text: {
            es: 'El modelo aprendió durante la prueba y ya no es el mismo.',
            en: 'The model learned during the test and is no longer the same.',
          },
          correct: false,
          why: {
            es: 'En la prueba el modelo hace inferencias, y las inferencias no lo cambian. El problema es qué recibos se usaron.',
            en: 'In the test the model makes inferences, and inferences don’t change it. The problem is which receipts were used.',
          },
        },
        {
          id: 'perfect-means-underfit',
          text: {
            es: 'Acertar en todos indica que el modelo es demasiado simple.',
            en: 'Getting them all right means the model is too simple.',
          },
          correct: false,
          why: {
            es: 'Un modelo demasiado simple falla hasta con sus propios ejemplos. Este acierta en los 200, así que puede haberlos memorizado.',
            en: 'A model that is too simple fails even on its own examples. This one gets all 200 right, so it may have memorized them.',
          },
        },
      ],
    },
    {
      id: 'practice-egg-farm-fixes',
      type: 'multiple',
      objective: 'diagnose-fit',
      prompt: {
        es: 'Una granja predice cuántos huevos recogerá cada día. El modelo se equivoca en 3 huevos con los días del entrenamiento y en 40 con los nuevos. ¿Qué dos cambios pueden ayudar? Elija dos.',
        en: 'A farm predicts how many eggs it will collect each day. The model misses by 3 eggs on the training days and by 40 on new ones. Which two changes can help? Choose two.',
      },
      hint: {
        es: 'Póngale nombre al problema y después busque qué le hace más difícil memorizar.',
        en: 'Name the problem first, then look for what makes it harder to memorize.',
      },
      options: [
        {
          id: 'more-days',
          text: {
            es: 'Entrenarlo con más días, de todas las épocas del año',
            en: 'Training it on more days, from every season of the year',
          },
          correct: true,
          why: {
            es: 'Con más días y más variados, las casualidades pesan menos y se ve mejor lo que se repite.',
            en: 'With more days, and more varied ones, chance events count for less and what repeats is easier to see.',
          },
        },
        {
          id: 'simpler',
          text: {
            es: 'Probar un modelo más simple, que siga menos detalles',
            en: 'Trying a simpler model, which follows fewer details',
          },
          correct: true,
          why: {
            es: 'Un modelo con menos libertad no puede pasar por todos los puntos. Se queda con la forma general, que es lo que sirve mañana.',
            en: 'A model with less freedom can’t pass through every point. It keeps the general shape, which is what helps tomorrow.',
          },
        },
        {
          id: 'same-days-again',
          text: {
            es: 'Repetir el entrenamiento con los mismos días',
            en: 'Repeating the training on the same days',
          },
          correct: false,
          why: {
            es: 'Ya se sabe esos días casi de memoria. Verlos otra vez no le muestra nada distinto.',
            en: 'It already knows those days almost by heart. Seeing them again shows it nothing different.',
          },
        },
        {
          id: 'grade-on-known',
          text: {
            es: 'Evaluarlo con los días del entrenamiento',
            en: 'Evaluating it on the training days',
          },
          correct: false,
          why: {
            es: 'El informe diría 3 en lugar de 40, y el modelo seguiría siendo el mismo. Mañana volvería a equivocarse en unos 40.',
            en: 'The report would say 3 instead of 40, and the model would still be the same. Tomorrow it would miss by about 40 again.',
          },
        },
        {
          id: 'more-flexible',
          text: {
            es: 'Pasar a un modelo más flexible, que se doble más',
            en: 'Moving to a more flexible model, which bends more',
          },
          correct: false,
          why: {
            es: 'Eso ayuda cuando el modelo falla también con los días conocidos. Aquí los seguiría aún más de cerca.',
            en: 'That helps when the model also misses the known days. Here it would follow them even more closely.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-library-correction',
      type: 'single',
      objective: 'separate-stages',
      prompt: {
        es: 'Una lectora le avisa al chatbot de una biblioteca que el horario cambió, y el chatbot le da las gracias. Al día siguiente le da el horario viejo a otra persona. ¿Qué lo explica?',
        en: 'A reader tells a library’s chatbot that the opening hours have changed, and the chatbot thanks her. The next day it gives the old hours to somebody else. What explains it?',
      },
      options: [
        {
          id: 'only-inference',
          text: {
            es: 'La conversación fue una inferencia y no cambió el modelo.',
            en: 'The conversation was an inference and didn’t change the model.',
          },
          correct: true,
          why: {
            es: 'Dar las gracias es una respuesta más, no una señal de que aprendió. La biblioteca tiene que actualizar la información que usa el chatbot o entrenar otra vez.',
            en: 'A thank-you is one more answer, not a sign of learning. The library has to update the information the chatbot uses, or train again.',
          },
        },
        {
          id: 'needs-repeats',
          text: {
            es: 'El modelo aprende un dato cuando se lo repiten muchas personas.',
            en: 'The model learns a fact once many people have repeated it.',
          },
          correct: false,
          why: {
            es: 'Mil avisos serían mil inferencias con el mismo modelo. Repetir un dato en el chat no lo convierte en entrenamiento.',
            en: 'A thousand messages would be a thousand inferences with the same model. Repeating a fact in the chat doesn’t turn it into training.',
          },
        },
        {
          id: 'forgot',
          text: {
            es: 'El modelo aprendió el horario y lo olvidó al atender a otros.',
            en: 'The model learned the hours and forgot them while helping others.',
          },
          correct: false,
          why: {
            es: 'Para olvidarlo tendría que haberlo aprendido. Atender a otras personas tampoco cambia el modelo.',
            en: 'To forget the hours it would have had to learn them. Helping other people doesn’t change the model either.',
          },
        },
        {
          id: 'overfit-chat',
          text: {
            es: 'El modelo tiene sobreajuste y solo recuerda a los primeros lectores.',
            en: 'The model is overfit and only remembers the first readers.',
          },
          correct: false,
          why: {
            es: 'El sobreajuste viene de los ejemplos del entrenamiento. Lo que escriben los lectores no entra ahí por sí solo.',
            en: 'Overfitting comes from the training examples. What readers write doesn’t get in there on its own.',
          },
        },
      ],
    },
    {
      id: 'quiz-power-company-training',
      type: 'multiple',
      objective: 'separate-stages',
      prompt: {
        es: 'Una compañía eléctrica usa un modelo para saber cuánta electricidad gastarán sus clientes. ¿En qué dos situaciones se está entrenando un modelo? Elija dos.',
        en: 'A power company uses a model to know how much electricity its customers will use. In which two situations is a model being trained? Choose two.',
      },
      options: [
        {
          id: 'three-years',
          text: {
            es: 'Un algoritmo busca el patrón en el consumo medido de los últimos tres años.',
            en: 'An algorithm looks for the pattern in the measured consumption of the last three years.',
          },
          correct: true,
          why: {
            es: 'Son ejemplos que ya traen la respuesta: lo que de verdad se gastó. De esa búsqueda sale un modelo.',
            en: 'These are examples that already come with the answer: what was really used. A model comes out of that search.',
          },
        },
        {
          id: 'add-winter',
          text: {
            es: 'El equipo suma el último invierno a los ejemplos y obtiene una versión nueva.',
            en: 'The team adds last winter to the examples and gets a new version.',
          },
          correct: true,
          why: {
            es: 'Entrenar otra vez también es entrenar. El modelo nuevo aprendió de ese invierno y el anterior no.',
            en: 'Training again is also training. The new model learned from that winter and the old one didn’t.',
          },
        },
        {
          id: 'tomorrow',
          text: {
            es: 'El modelo recibe el pronóstico del tiempo y calcula el consumo de mañana.',
            en: 'The model gets the weather forecast and predicts tomorrow’s consumption.',
          },
          correct: false,
          why: {
            es: 'El consumo de mañana todavía no existe, así que no hay respuesta de la cual aprender. Es una inferencia.',
            en: 'Tomorrow’s consumption doesn’t exist yet, so there is no answer to learn from. This is an inference.',
          },
        },
        {
          id: 'forty-districts',
          text: {
            es: 'Un programa le pide al modelo el consumo de 40 barrios a la vez.',
            en: 'A program asks the model for the consumption of 40 neighborhoods at once.',
          },
          correct: false,
          why: {
            es: 'Son 40 inferencias juntas. La cantidad de respuestas no convierte la inferencia en entrenamiento.',
            en: 'Those are 40 inferences together. The number of answers doesn’t turn inference into training.',
          },
        },
        {
          id: 'new-building',
          text: {
            es: 'El modelo calcula el consumo de un edificio que acaba de abrir.',
            en: 'The model estimates the consumption of a building that has just opened.',
          },
          correct: false,
          why: {
            es: 'El edificio es nuevo para el modelo, y justo para eso sirve la inferencia: casos que no estaban en los ejemplos.',
            en: 'The building is new to the model, and that is what inference is for: cases that were not in the examples.',
          },
        },
      ],
    },
    {
      id: 'quiz-skating-rink',
      type: 'single',
      objective: 'diagnose-fit',
      prompt: {
        es: 'En una pista de patinaje, un modelo predice casi la misma cantidad de visitantes todos los días, sea martes o domingo. Se equivoca mucho con las fechas del entrenamiento y también con las nuevas. ¿Qué diagnóstico le corresponde?',
        en: 'At a skating rink, a model predicts almost the same number of visitors every day, whether it’s a Tuesday or a Sunday. It misses by a lot on the training dates and on new ones. What is the diagnosis?',
      },
      options: [
        {
          id: 'underfit',
          text: {
            es: 'Infraajuste: no sigue el patrón ni siquiera en sus ejemplos.',
            en: 'Underfitting: it doesn’t follow the pattern even in its own examples.',
          },
          correct: true,
          why: {
            es: 'Le falta flexibilidad o información. Saber si es fin de semana podría bajar los dos errores.',
            en: 'It lacks flexibility or information. Knowing whether it is a weekend could lower both errors.',
          },
        },
        {
          id: 'overfit',
          text: {
            es: 'Sobreajuste: memorizó un número y lo repite en cada fecha.',
            en: 'Overfitting: it memorized one number and repeats it for every date.',
          },
          correct: false,
          why: {
            es: 'Un modelo que memoriza acierta con las fechas que ya vio. Este falla también con esas.',
            en: 'A model that memorizes gets the dates it has seen right. This one misses those as well.',
          },
        },
        {
          id: 'good-fit',
          text: {
            es: 'Buen ajuste: se comporta igual con las fechas viejas y las nuevas.',
            en: 'Good fit: it behaves the same on old dates and new ones.',
          },
          correct: false,
          why: {
            es: 'Se comporta igual de mal. En un buen ajuste, los dos errores se parecen y además son bajos.',
            en: 'It does equally badly on both. In a good fit the two errors are similar, and they are low as well.',
          },
        },
        {
          id: 'odd-dates',
          text: {
            es: 'Mala evaluación: las fechas nuevas no se parecen a las otras.',
            en: 'Bad evaluation: the new dates don’t look like the others.',
          },
          correct: false,
          why: {
            es: 'Eso explicaría un error alto solo con las fechas nuevas. Aquí el modelo falla también con las del entrenamiento.',
            en: 'That would explain a high error on the new dates alone. Here the model misses the training dates too.',
          },
        },
      ],
    },
    {
      id: 'quiz-pencil-factory',
      type: 'single',
      objective: 'diagnose-fit',
      prompt: {
        es: 'Una fábrica de lápices entrena un modelo con 300 fotos para separar los lápices buenos de los rotos. Acierta en las 300 y falla en uno de cada tres lápices nuevos. ¿Qué es lo más probable?',
        en: 'A pencil factory trains a model on 300 photos to tell good pencils from broken ones. It gets all 300 right and fails on one new pencil in three. What is most likely?',
      },
      options: [
        {
          id: 'learned-details',
          text: {
            es: 'Se fijó en detalles de esas 300 fotos que otros lápices no tienen.',
            en: 'It picked up details of those 300 photos that other pencils don’t have.',
          },
          correct: true,
          why: {
            es: 'Pudo aprender, por ejemplo, la sombra de una mesa. Con más fotos, tomadas en condiciones distintas, ese detalle deja de servirle.',
            en: 'It may have learned the shadow of a table, for example. With more photos, taken in different conditions, that detail stops being useful.',
          },
        },
        {
          id: 'too-simple',
          text: {
            es: 'Es un modelo demasiado simple para distinguir un lápiz bueno de uno roto.',
            en: 'It is too simple a model to tell a good pencil from a broken one.',
          },
          correct: false,
          why: {
            es: 'Si lo fuera, tampoco habría acertado en las 300 fotos del entrenamiento.',
            en: 'If it were, it wouldn’t have gotten the 300 training photos right either.',
          },
        },
        {
          id: 'needs-use',
          text: {
            es: 'Le falta uso, y acertará más cuando revise miles de lápices.',
            en: 'It needs more use, and will improve after checking thousands of pencils.',
          },
          correct: false,
          why: {
            es: 'Revisar lápices es hacer inferencias, y con ellas no aprende. Esos lápices servirían si alguien anota cuáles estaban rotos y lo entrena otra vez.',
            en: 'Checking pencils means making inferences, and it doesn’t learn from them. Those pencils would help if somebody noted which were broken and trained it again.',
          },
        },
        {
          id: 'bad-luck',
          text: {
            es: 'Tuvo mala suerte, porque acertar en las 300 prueba que conoce el patrón.',
            en: 'It had bad luck, because getting all 300 right proves it knows the pattern.',
          },
          correct: false,
          why: {
            es: 'Un modelo también puede acertar de memoria en todas las fotos del entrenamiento. Mire el resultado con los lápices nuevos.',
            en: 'A model can also get all the training photos right from memory. Look at the result on new pencils.',
          },
        },
      ],
    },
    {
      id: 'quiz-moving-company-versions',
      type: 'single',
      objective: 'diagnose-fit',
      prompt: {
        es: 'Una empresa de mudanzas prueba cuatro versiones de un modelo, cada una más compleja que la anterior. El error con las mudanzas conocidas baja: 40, 25, 12 y 3 minutos. Con las nuevas es de 42, 28, 35 y 61. ¿Qué ocurre de la segunda versión a la tercera?',
        en: 'A moving company tries four versions of a model, each more complex than the last. The error on known moves goes down: 40, 25, 12 and 3 minutes. On new moves it is 42, 28, 35 and 61. What happens from the second version to the third?',
      },
      options: [
        {
          id: 'starts-memorizing',
          text: {
            es: 'El modelo empieza a seguir detalles que no se repiten en otras mudanzas.',
            en: 'The model starts to follow details that don’t repeat in other moves.',
          },
          correct: true,
          why: {
            es: 'Mejora con lo conocido y empeora con lo nuevo: ahí comienza el sobreajuste. A la empresa le conviene la segunda versión.',
            en: 'It gets better on what it knows and worse on what is new: overfitting begins there. The second version suits the company best.',
          },
        },
        {
          id: 'keeps-improving',
          text: {
            es: 'El modelo sigue mejorando, porque su error con las conocidas baja a la mitad.',
            en: 'The model keeps improving, because its error on known moves drops by half.',
          },
          correct: false,
          why: {
            es: 'Ese error baja casi siempre que el modelo se vuelve más complejo. Con las mudanzas nuevas pasó de 28 a 35 minutos.',
            en: 'That error almost always drops when a model gets more complex. On new moves it went from 28 to 35 minutes.',
          },
        },
        {
          id: 'too-simple',
          text: {
            es: 'El modelo se queda corto, porque todavía se equivoca en 12 minutos con las conocidas.',
            en: 'The model falls short, because it still misses known moves by 12 minutes.',
          },
          correct: false,
          why: {
            es: 'La que se queda corta es la primera versión, con 40 y 42. Hacer la tercera más compleja dio la cuarta, que se equivoca en 61 con las nuevas.',
            en: 'The one that falls short is the first version, with 40 and 42. Making the third more complex gave the fourth, which misses new moves by 61.',
          },
        },
        {
          id: 'broken-training',
          text: {
            es: 'El entrenamiento salió mal, porque los dos errores deberían bajar juntos.',
            en: 'The training went wrong, because the two errors should go down together.',
          },
          correct: false,
          why: {
            es: 'Bajan juntos al principio y después se separan. Es lo que se espera al subir la complejidad, y por eso se miden los dos.',
            en: 'They go down together at first and then separate. That is to be expected as complexity grows, which is why both are measured.',
          },
        },
      ],
    },
    {
      id: 'quiz-bike-insurer',
      type: 'single',
      objective: 'explain-split',
      prompt: {
        es: 'Una aseguradora de bicicletas tiene 1,000 casos resueltos para entrenar un modelo que calcule los pagos. El gerente quiere usarlos todos, porque apartar 200 le parece un desperdicio. ¿Qué perdería la empresa?',
        en: 'A bicycle insurer has 1,000 settled claims to train a model that estimates payments. The manager wants to use them all, because setting 200 aside seems like a waste. What would the company lose?',
      },
      options: [
        {
          id: 'way-to-know',
          text: {
            es: 'La forma de saber cuánto falla el modelo con casos que no vio',
            en: 'The way to know how far off the model is on claims it has not seen',
          },
          correct: true,
          why: {
            es: 'Los 200 son los únicos casos con respuesta que el modelo no estudiaría. Sin ellos, el primer aviso de un error llegaría con un cliente real.',
            en: 'The 200 are the only claims with an answer that the model wouldn’t study. Without them, the first sign of a mistake would come with a real customer.',
          },
        },
        {
          id: 'retraining',
          text: {
            es: 'La posibilidad de entrenarlo otra vez cuando haya más casos resueltos',
            en: 'The chance to train it again as soon as new claims are settled',
          },
          correct: false,
          why: {
            es: 'La empresa puede entrenarlo otra vez cuando haga falta. Los casos apartados sirven para evaluarlo cada vez que lo entrena.',
            en: 'The company can train it again whenever it needs to. The claims set aside are for evaluating the model each time.',
          },
        },
        {
          id: 'inference-ability',
          text: {
            es: 'La capacidad del modelo de responder sobre casos que no conoce',
            en: 'The model’s ability to answer about claims that it doesn’t know',
          },
          correct: false,
          why: {
            es: 'Respondería igual. La empresa no sabría qué tan buena es esa respuesta.',
            en: 'It would still answer. The company wouldn’t know how good that answer is.',
          },
        },
        {
          id: 'memory',
          text: {
            es: 'La ventaja de que el modelo recuerde sin error los 800 restantes',
            en: 'The advantage of a model that remembers the other 800 perfectly',
          },
          correct: false,
          why: {
            es: 'Recordar los ejemplos sin error no es una ventaja. Puede ser una señal de sobreajuste.',
            en: 'Remembering the examples perfectly is no advantage. It can be a sign of overfitting.',
          },
        },
      ],
    },
    {
      id: 'quiz-cafeteria-sixty-models',
      type: 'single',
      objective: 'explain-split',
      prompt: {
        es: 'La cafetería de una universidad prueba 60 modelos para calcular cuántos almuerzos servir, y los compara siempre con los mismos 50 días apartados. El mejor se equivoca en 4 almuerzos. ¿Qué conviene hacer antes de confiar en ese 4?',
        en: 'A university cafeteria tries 60 models to predict how many lunches to serve, and always compares them on the same 50 days set aside. The best one misses by 4 lunches. What should it do before trusting that 4?',
      },
      options: [
        {
          id: 'untouched-days',
          text: {
            es: 'Medirlo con días que no sirvieron para comparar los modelos',
            en: 'Measure it on days that played no part in comparing the models',
          },
          correct: true,
          why: {
            es: 'Entre 60 modelos, alguno pudo acertar en esos 50 días por suerte. Con días que nadie usó para elegir se ve si el 4 se mantiene.',
            en: 'Out of 60 models, one may have done well on those 50 days by luck. Days nobody used for choosing show whether the 4 holds.',
          },
        },
        {
          id: 'same-days-again',
          text: {
            es: 'Medirlo otra vez con los mismos 50 días, para confirmar el 4',
            en: 'Measure it again on the same 50 days, in order to confirm the 4',
          },
          correct: false,
          why: {
            es: 'Daría 4 de nuevo, porque ni el modelo ni los días cambiaron.',
            en: 'It would give 4 again, because neither the model nor the days have changed.',
          },
        },
        {
          id: 'train-on-them',
          text: {
            es: 'Entrenarlo también con los 50 días y medirlo después con ellos',
            en: 'Train it on the 50 days as well, and then measure it on them',
          },
          correct: false,
          why: {
            es: 'Los 50 días pasarían a ser datos conocidos. El error bajaría sin que el modelo fuera mejor para mañana.',
            en: 'The 50 days would become known data. The error would drop without the model being any better for tomorrow.',
          },
        },
        {
          id: 'average-sixty',
          text: {
            es: 'Sacar el promedio de los errores que dieron los 60 modelos',
            en: 'Calculate the average of the errors that the 60 models gave',
          },
          correct: false,
          why: {
            es: 'Ese promedio describe a 60 modelos, y la cafetería va a usar uno. Tampoco agrega ningún día nuevo.',
            en: 'That average describes 60 models, and the cafeteria will use one. It doesn’t add any new days either.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-training',
      front: {
        es: '¿Qué entra y qué sale del entrenamiento?',
        en: 'What goes into training, and what comes out?',
      },
      back: {
        es: 'Entran ejemplos y sale un modelo, que es el patrón que encontró el algoritmo.',
        en: 'Examples go in and a model comes out: the pattern the algorithm found.',
      },
    },
    {
      id: 'card-inference',
      front: { es: '¿Qué es la inferencia?', en: 'What is inference?' },
      back: {
        es: 'Usar un modelo ya entrenado con un caso nuevo.',
        en: 'Using a trained model on a new case.',
      },
    },
    {
      id: 'card-learns-by-answering',
      front: {
        es: '¿Aprende un modelo cada vez que responde?',
        en: 'Does a model learn each time it answers?',
      },
      back: {
        es: 'No. Para que aprenda hay que entrenarlo otra vez, con ejemplos nuevos. Si aprende de datos etiquetados, esos ejemplos tienen que traer la respuesta correcta.',
        en: 'No. To learn, it has to be trained again, on new examples. If it learns from labeled data, those examples have to come with the right answer.',
      },
    },
    {
      id: 'card-overfitting',
      front: {
        es: 'El error es bajo con los datos conocidos y alto con los nuevos. ¿Qué tiene el modelo?',
        en: 'The error is low on known data and high on new data. What is wrong with the model?',
      },
      back: {
        es: 'Sobreajuste. Suelen ayudar más ejemplos, datos más limpios o un modelo más simple.',
        en: 'Overfitting. More examples, cleaner data or a simpler model usually help.',
      },
    },
    {
      id: 'card-underfitting',
      front: {
        es: 'El error es alto con los datos conocidos y con los nuevos. ¿Qué tiene el modelo?',
        en: 'The error is high on known data and on new data. What is wrong with the model?',
      },
      back: {
        es: 'Infraajuste. Suele ayudar un modelo más flexible, más repasos de los mismos ejemplos o datos de entrada que expliquen más.',
        en: 'Underfitting. A more flexible model, more passes over the same examples or inputs that explain more usually help.',
      },
    },
    {
      id: 'card-evaluation-data',
      front: {
        es: '¿Cuándo se apartan los datos de evaluación, y para qué?',
        en: 'When is evaluation data set aside, and what for?',
      },
      back: {
        es: 'Antes de entrenar, para probar el modelo con casos que no vio.',
        en: 'Before training, to test the model on cases it has not seen.',
      },
    },
    {
      id: 'card-reused-data',
      front: {
        es: 'Comparó muchos modelos con los mismos datos de evaluación. ¿Qué falta?',
        en: 'You compared many models on the same evaluation data. What is missing?',
      },
      back: {
        es: 'Medir el elegido con datos que no haya usado para decidir. Los otros ya influyeron en la elección.',
        en: 'Measuring the chosen one on data you didn’t use to decide. The other data has already shaped the choice.',
      },
    },
  ],
}
