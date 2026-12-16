import type { Lesson } from '@/lib/content/schema'

export const LEARNING_FROM_DATA: Lesson = {
  id: 'learning-from-data',
  title: {
    es: 'Un modelo aprende de ejemplos',
    en: 'A model learns from examples',
  },
  summary: {
    es: 'Rosaura le enseña a un programa a reconocer qué mangos están listos para vender. ¿Cuál es ahí el algoritmo y cuál es el modelo, de qué otras dos formas se puede aprender de los datos y por qué el programa falla siempre con la fruta de una misma finca?',
    en: 'Rosaura teaches a program to tell which mangoes are ready to sell. Which part is the algorithm and which is the model, what are the other two ways of learning from data, and why does the program always get the fruit from one farm wrong?',
  },
  minutes: 34,
  reviewed: '2026-12-15',
  objectives: [
    {
      id: 'algorithm-vs-model',
      text: {
        es: 'Distinguir los datos, el algoritmo y el modelo que sale de combinarlos.',
        en: 'Tell apart the data, the algorithm and the model that comes from combining them.',
      },
      tasks: ['1.1'],
      sections: ['rule-from-examples', 'recipe-and-result'],
    },
    {
      id: 'choose-learning',
      text: {
        es: 'Identificar si un caso usa aprendizaje supervisado, no supervisado o por refuerzo.',
        en: 'Identify whether a case uses supervised, unsupervised or reinforcement learning.',
      },
      tasks: ['1.1'],
      sections: ['three-ways'],
    },
    {
      id: 'classify-data',
      text: {
        es: 'Clasificar datos por su forma y por si traen etiquetas.',
        en: 'Classify data by its shape and by whether it comes with labels.',
      },
      tasks: ['1.1'],
      sections: ['shapes-of-data'],
    },
    {
      id: 'explain-bias',
      text: {
        es: 'Explicar cómo unos ejemplos incompletos producen un modelo con sesgo y qué tiene que ver eso con la equidad.',
        en: 'Explain how incomplete examples lead to a biased model, and what that has to do with fairness.',
      },
      tasks: ['1.1'],
      sections: ['missing-examples'],
    },
  ],
  sections: [
    {
      id: 'rule-from-examples',
      title: {
        es: 'La regla sale de los ejemplos',
        en: 'The rule comes from the examples',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Rosaura revisa la fruta en una empacadora de mangos de Piura, en el norte de Perú. Lleva tantos años en eso que aprieta un mango, prueba otro de la misma caja y sabe si la caja ya se puede vender. Cuando una compañera nueva le pide la regla, no sabe cómo decírsela.',
            en: 'Rosaura checks fruit at a mango packing plant in Piura, in northern Peru. She has done it for so many years that she presses one mango, tastes another from the same box and knows whether the box is ready to sell. When a new coworker asks for the rule, she doesn’t know how to put it into words.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Lo que sí puede hacer es mostrar ejemplos. Toma 14 mangos y anota dos medidas de cada uno: la firmeza, en kilos de presión, y el dulzor, en grados Brix (°Brix). Después prueba la fruta y escribe al lado «lista para vender» o «aún no». En esa hoja, un programa va a buscar la regla. Las fincas y las medidas de esta historia son inventadas.',
            en: 'What she can do is show examples. She takes 14 mangoes and writes down two measurements for each: firmness, in kilos of pressure, and sweetness, in degrees Brix (°Brix). Then she tastes the fruit and writes “ready to sell” or “not yet” beside it. A program is going to look for the rule in that sheet. The farms and measurements in this story are invented.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En el laboratorio, cada mango tiene su lugar: más a la derecha, más firme; más arriba, más dulce. Los círculos son fruta lista para vender, y los cuadrados, fruta que aún no lo está. Una línea divide el dibujo en dos: de un lado, el programa dice «lista para vender», y del otro, «aún no». Cada mango que queda del lado equivocado lleva una cruz.',
            en: 'In the lab, each mango has its place: farther right is firmer, and higher up is sweeter. Circles are fruit that is ready to sell, and squares are fruit that isn’t yet. A line divides the drawing in two: on one side the program says “ready to sell”, and on the other, “not yet”. Each mango on the wrong side has a cross.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Avance un paso a la vez y mire cuántos mangos acierta. Esos pasos son el entrenamiento (training), la etapa en la que el modelo aprende de los ejemplos. Cuando la línea acierte los 14, pruébela con los casos nuevos.',
            en: 'Go one step at a time and watch how many mangoes it gets right. Those steps are the training (entrenamiento), the stage in which the model learns from the examples. When the line gets all 14, try it on the new cases.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Después cambie la etiqueta (la nota que escribió Rosaura) de los tres mangos listos más firmes. Son los de 5.2, 5.9 y 6.1 kilos, los tres círculos rellenos que están más a la derecha (los huecos son casos nuevos). Antes de entrenar otra vez, adivine si la línea se dará cuenta del error.',
            en: 'Then change the label (the note Rosaura wrote) on the three firmest ready mangoes. They are the ones at 5.2, 5.9 and 6.1 kilos, the three filled circles farthest to the right (the hollow ones are new cases). Before you train again, guess whether the line will notice the mistake.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'boundary-trainer',
            axes: {
              x: {
                label: { es: 'Firmeza (kg)', en: 'Firmness (kg)' },
                min: 2,
                max: 12,
              },
              y: {
                label: { es: 'Dulzor (°Brix)', en: 'Sweetness (°Brix)' },
                min: 7,
                max: 17,
              },
            },
            classes: {
              yes: { es: 'Lista para vender', en: 'Ready to sell' },
              no: { es: 'Aún no', en: 'Not yet' },
            },
            things: { es: 'mangos', en: 'mangoes' },
            examples: [
              { x: 3.2, y: 11.4, yes: true },
              { x: 4.1, y: 13.2, yes: true },
              { x: 4.6, y: 11.8, yes: true },
              { x: 5.2, y: 12.6, yes: true },
              { x: 5.9, y: 12.9, yes: true },
              { x: 3.8, y: 12.2, yes: true },
              { x: 6.1, y: 11.6, yes: true },
              { x: 8.9, y: 10.4, yes: false },
              { x: 9.6, y: 11.8, yes: false },
              { x: 7.8, y: 10.9, yes: false },
              { x: 8.3, y: 12.2, yes: false },
              { x: 10.4, y: 11.1, yes: false },
              { x: 8.1, y: 11.5, yes: false },
              { x: 9.2, y: 12.6, yes: false },
            ],
            fresh: [
              { x: 4.9, y: 12.4, yes: true },
              { x: 9.4, y: 11.2, yes: false },
              { x: 6.3, y: 12.5, yes: true },
              { x: 7.9, y: 11.8, yes: false },
            ],
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En cada paso, los 14 mangos empujan un poco la línea hacia donde quedarían bien, y los que están en el lado equivocado empujan más. Los aciertos suben así: 3 al empezar, después 6, 10, 11, 13, 13 y, en el paso 6, los 14. Los cuatro mangos nuevos no estaban en la hoja, y la línea también los acierta porque se parecen a los que sí estaban.',
            en: 'At each step, all 14 mangoes push the line a little toward where they would be right, and the ones on the wrong side push hardest. The line starts with 3 right, then gets 6, 10, 11, 13, 13 and, at step 6, all 14. The four new mangoes weren’t on the sheet, and the line gets them right too because they are similar to the ones that were.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Con las tres etiquetas cambiadas, la línea no nota nada raro. Se acomoda a las 14 respuestas que recibió, y la regla que queda rechaza esos tres mangos buenos (por eso acierta 11 de 14) y uno de los cuatro nuevos. Una sola etiqueta falsa no habría bastado para engañarla, porque las otras 13 habrían pesado más. El programa nunca prueba la fruta, así que lo único que conoce es la hoja.',
            en: 'With the three labels changed, the line doesn’t notice anything odd. It settles where it agrees with the 14 answers it was given, and the rule you end up with rejects those three good mangoes (so it gets 11 of 14 right) and one of the four new ones. One false label wouldn’t have been enough to fool it, because the other 13 would have outweighed it. The program never tastes the fruit, so all it knows is the sheet.',
          },
        },
      ],
    },
    {
      id: 'recipe-and-result',
      title: {
        es: 'El algoritmo es la receta y el modelo es el resultado',
        en: 'The algorithm is the recipe and the model is the result',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Rosaura no tuvo que escribir la regla. Anotó ejemplos, y un programa encontró la regla en ellos. Eso es machine learning (ML), la parte de la IA en la que un programa aprende de ejemplos.[^what-is-machine-learning] En la historia de los mangos hay cuatro piezas:',
            en: 'Rosaura never had to write the rule. She wrote down examples, and a program found the rule in them. That is machine learning (ML), the part of AI in which a program learns from examples.[^what-is-machine-learning] The mango story has four pieces:',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: 'Los **datos** (data) son las dos medidas de cada mango.',
              en: 'The **data** (datos) is the two measurements of each mango.',
            },
            {
              es: 'La **etiqueta** (label) es la respuesta escrita al lado: «lista para vender» o «aún no». Los ejemplos que la traen son [[labeled-data|datos etiquetados]] (labeled data).[^what-is-data-labeling]',
              en: 'The **label** (etiqueta) is the answer written beside it: “ready to sell” or “not yet”. Examples that come with one are [[labeled-data|labeled data]] (datos etiquetados).[^what-is-data-labeling]',
            },
            {
              es: 'El [[algorithm|algoritmo]] (algorithm) es el procedimiento que mira los errores y mueve la línea.',
              en: 'The [[algorithm|algorithm]] (algoritmo) is the procedure that looks at the mistakes and moves the line.',
            },
            {
              es: 'El **modelo** (model) es la línea que queda al final. Es lo que da las respuestas: recibe las medidas de un mango y dice de qué lado cae.',
              en: 'The **model** (modelo) is the line left at the end. It is what gives the answers: it takes the measurements of a mango and says which side it falls on.',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Un algoritmo se parece a una receta de mermelada. La misma receta sirve para el mango y para la piña, y los dos frascos no saben igual. El algoritmo y los datos de ejemplo dan un modelo.[^supervised-vs-unsupervised] Con otros datos, el mismo algoritmo da otro. En el laboratorio dejó una línea con las etiquetas de Rosaura y otra con las que usted cambió.',
            en: 'An algorithm is like a recipe for jam. The same recipe works for mango and for pineapple, and the two jars don’t taste the same. The algorithm and the example data produce a model.[^supervised-vs-unsupervised] With other data, the same algorithm gives another one. In the lab it left one line with Rosaura’s labels and another with the ones you changed.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Por eso, los aciertos de un modelo dependen de que sus etiquetas sean correctas.[^what-is-data-labeling] Con tres notas equivocadas, la empacadora dejaría esperando fruta que ya se puede vender, aunque el algoritmo hiciera bien su trabajo.',
            en: 'So how well a model answers depends on how accurate its labels are.[^what-is-data-labeling] With three wrong notes, the plant would hold back fruit that is ready to sell, even though the algorithm did its job.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Tal vez haya oído decir «el algoritmo rechazó mi solicitud». Si el sistema aprendió de ejemplos, quien respondió fue el modelo. El algoritmo hizo su parte antes, mientras buscaba el patrón.',
            en: 'You may have heard someone say “the algorithm turned down my application”. If the system learned from examples, it was the model that answered. The algorithm did its part earlier, while it was looking for the pattern.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-avocados',
            type: 'single',
            objective: 'algorithm-vs-model',
            prompt: {
              es: 'Rosaura mide 60 aguacates, escribe al lado cuáles están listos y usa el mismo algoritmo de los mangos. ¿Qué obtiene?',
              en: 'Rosaura measures 60 avocados, writes down which ones are ready and uses the same algorithm as for the mangoes. What does she get?',
            },
            options: [
              {
                id: 'new-model',
                text: {
                  es: 'Otro modelo, con una regla que sale de los aguacates.',
                  en: 'Another model, with a rule that comes from the avocados.',
                },
                correct: true,
                why: {
                  es: 'Cambiaron los datos, así que la línea termina en otro lugar. El modelo de los mangos sigue existiendo y sirve para mangos.',
                  en: 'The data changed, so the line ends up somewhere else. The mango model still exists and still works for mangoes.',
                },
              },
              {
                id: 'same-model',
                text: {
                  es: 'El mismo modelo de los mangos, porque el algoritmo no cambió.',
                  en: 'The same model as for the mangoes, because the algorithm didn’t change.',
                },
                correct: false,
                why: {
                  es: 'El algoritmo es solo el procedimiento. Lo que aprende depende de los ejemplos, y estos son de otra fruta.',
                  en: 'The algorithm is only the procedure. What it learns depends on the examples, and these come from another fruit.',
                },
              },
              {
                id: 'new-algorithm',
                text: {
                  es: 'Otro algoritmo, porque cada fruta necesita su propio procedimiento.',
                  en: 'Another algorithm, because each fruit needs a procedure of its own.',
                },
                correct: false,
                why: {
                  es: 'Mirar los errores y mover la línea funciona igual con las medidas de otra fruta. El resultado es lo que cambia.',
                  en: 'Looking at the mistakes and moving the line works the same way with measurements from another fruit. The result is what changes.',
                },
              },
              {
                id: 'both-fruits',
                text: {
                  es: 'El modelo de los mangos, que ahora también sabe de aguacates.',
                  en: 'The mango model, which now knows about avocados too.',
                },
                correct: false,
                why: {
                  es: 'Lo que aprende un modelo no pasa a otro. Para responder sobre las dos frutas, tendría que aprender de ejemplos de las dos.',
                  en: 'What one model learns doesn’t pass to another. To answer about both fruits, it would have to learn from examples of both.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'three-ways',
      title: {
        es: 'Hay tres formas de aprender, según lo que recibe el algoritmo',
        en: 'There are three ways to learn, depending on what the algorithm gets',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Rosaura escribió la respuesta de cada mango. Aprender de ejemplos que traen la respuesta es [[supervised-learning|aprendizaje supervisado]] (supervised learning).[^supervised-vs-unsupervised] Las etiquetas hacen de maestra, porque le muestran al algoritmo dónde se equivocó.',
            en: 'Rosaura wrote the answer for each mango. Learning from examples that come with the answer is [[supervised-learning|supervised learning]] (aprendizaje supervisado).[^supervised-vs-unsupervised] The labels play the part of the teacher, because they show the algorithm where it went wrong.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En la oficina hay otra hoja, con las entregas de 90 productores: cuántos kilos trae cada uno y cada cuántos días viene. Nadie los ha clasificado, así que son datos sin etiquetar (unlabeled data). Un algoritmo puede juntar a los que se parecen sin que nadie le diga qué grupos hay. Buscar grupos o patrones en datos que no traen la respuesta es [[unsupervised-learning|aprendizaje no supervisado]] (unsupervised learning).[^supervised-vs-unsupervised]',
            en: 'The office has another sheet, with the deliveries of 90 growers: how many kilos each one brings and how often. Nobody has classified them, so this is unlabeled data (datos sin etiquetar). An algorithm can put similar growers together without being told what the groups are. Looking for groups or patterns in data that doesn’t come with the answer is [[unsupervised-learning|unsupervised learning]] (aprendizaje no supervisado).[^supervised-vs-unsupervised]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La banda que mueve la fruta es un caso distinto. Si va muy rápido, los mangos se golpean; si va muy despacio, el camión espera. Nadie tiene una hoja con la velocidad correcta. Un programa puede probar una, ganar un punto por cada mango que llega sano, perder uno por cada golpeado y volver a probar. Aprender así, de premios y castigos, es [[reinforcement-learning|aprendizaje por refuerzo]] (reinforcement learning).[^what-is-reinforcement-learning]',
            en: 'The belt that carries the fruit is a different case. If it goes too fast, the mangoes get bruised; if it goes too slowly, the truck has to wait. Nobody has a sheet with the right speed. A program can try one, gain a point for each mango that arrives undamaged, lose a point for each bruised one, and try again. Learning that way, from rewards and penalties, is [[reinforcement-learning|reinforcement learning]] (aprendizaje por refuerzo).[^what-is-reinforcement-learning]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Estas son las tres formas básicas que describe AWS.[^sagemaker-algorithm-types] Para reconocerlas, mire qué recibe el algoritmo.',
            en: 'These are the three basic kinds that AWS describes.[^sagemaker-algorithm-types] To recognize them, look at what the algorithm gets.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Cómo se distinguen las tres formas de aprender',
            en: 'How to tell the three ways of learning apart',
          },
          columns: [
            { es: 'Aprendizaje', en: 'Learning' },
            { es: 'Qué recibe', en: 'What it gets' },
            { es: 'Qué busca', en: 'What it looks for' },
          ],
          rows: [
            [
              { es: 'Supervisado', en: 'Supervised' },
              {
                es: 'Ejemplos con la respuesta',
                en: 'Examples with the answer',
              },
              {
                es: 'La respuesta de un caso nuevo',
                en: 'The answer for a new case',
              },
            ],
            [
              { es: 'No supervisado', en: 'Unsupervised' },
              { es: 'Datos sin respuesta', en: 'Data with no answer' },
              {
                es: 'Grupos o patrones que ya están en los datos',
                en: 'Groups or patterns already in the data',
              },
            ],
            [
              { es: 'Por refuerzo', en: 'Reinforcement' },
              {
                es: 'Premios o castigos según el resultado de sus acciones',
                en: 'Rewards or penalties for the results of its actions',
              },
              {
                es: 'Las acciones que suman más puntos',
                en: 'The actions that add up to the most points',
              },
            ],
          ],
        },
        {
          kind: 'check',
          question: {
            id: 'check-named-groups',
            type: 'single',
            objective: 'choose-learning',
            prompt: {
              es: 'Un algoritmo recibe los pedidos de 200 compradores, sin ninguna categoría, y los separa en cuatro grupos. Rosaura los mira después y les pone nombre: «hoteles», «fábricas de jugo» y otros dos. ¿Qué clase de aprendizaje fue?',
              en: 'An algorithm gets the orders of 200 buyers, with no categories, and splits them into four groups. Rosaura looks at them afterward and names them: “hotels”, “juice makers” and two more. What kind of learning was it?',
            },
            options: [
              {
                id: 'unsupervised',
                text: {
                  es: 'No supervisado, porque formó los grupos sin tener las respuestas.',
                  en: 'Unsupervised, because it formed the groups without having the answers.',
                },
                correct: true,
                why: {
                  es: 'Cuando Rosaura puso los nombres, el algoritmo ya había terminado. Los grupos salieron del parecido entre los pedidos.',
                  en: 'By the time Rosaura added the names, the algorithm had finished. The groups came from how alike the orders were.',
                },
              },
              {
                id: 'names-are-labels',
                text: {
                  es: 'Supervisado, porque al final cada grupo quedó con su nombre y su categoría.',
                  en: 'Supervised, because in the end each group was given a name and a category.',
                },
                correct: false,
                why: {
                  es: 'Para ser supervisado, los nombres tendrían que estar en los ejemplos antes de aprender. Aquí llegaron después.',
                  en: 'For it to be supervised, the names would have to be in the examples before the learning. Here they came afterward.',
                },
              },
              {
                id: 'person-involved',
                text: {
                  es: 'Supervisado, porque una persona con experiencia revisó el resultado.',
                  en: 'Supervised, because a person with experience reviewed the result.',
                },
                correct: false,
                why: {
                  es: '«Supervisado» habla de los ejemplos con respuesta. Una persona puede revisar el resultado de cualquiera de las tres formas.',
                  en: '“Supervised” refers to the examples having answers. A person can review the result of any of the three kinds.',
                },
              },
              {
                id: 'names-are-rewards',
                text: {
                  es: 'Por refuerzo, porque ponerle nombre a un grupo es darle un premio.',
                  en: 'Reinforcement, because giving a group a name is a kind of reward.',
                },
                correct: false,
                why: {
                  es: 'Un premio sirve si el algoritmo lo recibe y cambia lo que hace. Estos nombres no volvieron al algoritmo.',
                  en: 'A reward works when the algorithm receives it and changes what it does. These names never went back to the algorithm.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'shapes-of-data',
      title: {
        es: 'Los datos llegan en tablas, series de tiempo, imágenes y texto',
        en: 'Data comes as tables, time series, images and text',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'La hoja de los mangos tiene una fila por fruta y una columna por medida. Los datos que caben así, en filas y columnas, son [[structured-data|datos estructurados]] (structured data). Una foto, una grabación o un texto largo no caben bien en una tabla y son datos no estructurados (unstructured data).[^structured-vs-unstructured-data]',
            en: 'The mango sheet has one row for each fruit and one column for each measurement. Data that fits that way, in rows and columns, is [[structured-data|structured data]] (datos estructurados). A photo, a recording or a long text doesn’t fit neatly into a table, so it is unstructured data (datos no estructurados).[^structured-vs-unstructured-data]',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Los datos de la empacadora',
            en: 'The packing plant’s data',
          },
          columns: [
            { es: 'Datos', en: 'Data' },
            { es: 'Forma', en: 'Shape' },
            { es: 'Una etiqueta posible', en: 'A possible label' },
          ],
          rows: [
            [
              {
                es: 'Firmeza y dulzor de cada mango',
                en: 'Firmness and sweetness of each mango',
              },
              { es: 'Tabla (estructurados)', en: 'Table (structured)' },
              { es: '«Lista para vender»', en: '“Ready to sell”' },
            ],
            [
              {
                es: 'Temperatura de la cámara fría, cada hora',
                en: 'Temperature of the cold room, every hour',
              },
              {
                es: 'Serie de tiempo (estructurados)',
                en: 'Time series (structured)',
              },
              { es: '«Falla del motor»', en: '“Motor failure”' },
            ],
            [
              { es: 'Fotos de la fruta', en: 'Photos of the fruit' },
              { es: 'Imagen (no estructurados)', en: 'Image (unstructured)' },
              { es: '«Golpeada»', en: '“Bruised”' },
            ],
            [
              { es: 'Correos de los compradores', en: 'Emails from buyers' },
              { es: 'Texto (no estructurados)', en: 'Text (unstructured)' },
              { es: '«Reclamo»', en: '“Complaint”' },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Los datos que vienen en una tabla son [[tabular-data|datos tabulares]] (tabular data). Si alguien cambia el orden de las filas, cada mango sigue siendo el mismo. Una [[time-series|serie de tiempo]] (time series) repite la misma medida a lo largo de un período,[^timestream-concepts] y ahí el orden sí importa: con las horas mezcladas, nadie vería que la cámara fría se fue calentando toda la noche.',
            en: 'Data in a table is called [[tabular-data|tabular data]] (datos tabulares). If someone changes the order of the rows, each mango is still the same mango. A [[time-series|time series]] (serie de tiempo) repeats the same measurement over a period,[^timestream-concepts] and there the order does matter: with the hours shuffled, nobody would see that the cold room kept getting warmer all night.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Una lectura por hora cabe en una tabla de dos columnas. En cambio, AWS pone entre los datos no estructurados los valores que un sensor envía sin parar, porque pasarlos a una tabla sería poco práctico.[^structured-vs-unstructured-data] La guía del examen en español llama «series temporales» a las series de tiempo.[^aif-c01-domain-1-es]',
            en: 'One reading an hour fits in a table with two columns. AWS, however, puts the values that a sensor sends nonstop with unstructured data, because moving them into a table would be impractical.[^structured-vs-unstructured-data] The Spanish exam guide calls time series “series temporales”.[^aif-c01-domain-1-es]',
          },
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'No estructurado no quiere decir sin etiquetar',
            en: 'Unstructured doesn’t mean unlabeled',
          },
          body: {
            es: 'La forma de los datos y sus etiquetas son dos preguntas distintas. Una foto con la palabra «golpeada» al lado es un dato no estructurado y tiene etiqueta. Una tabla con las medidas de mil mangos que nadie ha probado es estructurada y no tiene ninguna.',
            en: 'The shape of the data and its labels are two separate questions. A photo with the word “bruised” beside it is unstructured and has a label. A table with the measurements of a thousand mangoes nobody has tasted is structured and has none.',
          },
        },
      ],
    },
    {
      id: 'missing-examples',
      title: {
        es: 'El modelo no conoce lo que faltó en sus ejemplos',
        en: 'The model doesn’t know what its examples left out',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'A mitad de la temporada, la empacadora empieza a comprarle a una segunda finca. Sus mangos son de otra variedad: ya están dulces y listos para vender cuando todavía se sienten firmes. Rosaura los prueba y los aprueba. El modelo nunca ha visto uno así.',
            en: 'Halfway through the season, the plant starts buying from a second farm. Its mangoes are another variety: they are already sweet and ready to sell while they still feel firm. Rosaura tastes them and approves them. The model has never seen one like that.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En este laboratorio, la línea ya aprendió con los 14 mangos de la primera finca. Busque los cuatro de la segunda, arriba a la derecha, y cuente cuántos acierta. Después, en «Entrenar con», elija «Las dos fincas», avance hasta el último paso y mire cómo gira la línea.',
            en: 'In this lab, the line has already learned from the 14 mangoes of the first farm. Find the four from the second one, in the upper right, and count how many it gets right. Then, under “Train with”, choose “Both farms”, go to the last step and watch how the line turns.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'boundary-trainer',
            axes: {
              x: {
                label: { es: 'Firmeza (kg)', en: 'Firmness (kg)' },
                min: 2,
                max: 12,
              },
              y: {
                label: { es: 'Dulzor (°Brix)', en: 'Sweetness (°Brix)' },
                min: 7,
                max: 17,
              },
            },
            classes: {
              yes: { es: 'Lista para vender', en: 'Ready to sell' },
              no: { es: 'Aún no', en: 'Not yet' },
            },
            things: { es: 'mangos', en: 'mangoes' },
            examples: [
              { x: 3.2, y: 11.4, yes: true },
              { x: 4.1, y: 13.2, yes: true },
              { x: 4.6, y: 11.8, yes: true },
              { x: 5.2, y: 12.6, yes: true },
              { x: 5.9, y: 12.9, yes: true },
              { x: 3.8, y: 12.2, yes: true },
              { x: 6.1, y: 11.6, yes: true },
              { x: 8.9, y: 10.4, yes: false },
              { x: 9.6, y: 11.8, yes: false },
              { x: 7.8, y: 10.9, yes: false },
              { x: 8.3, y: 12.2, yes: false },
              { x: 10.4, y: 11.1, yes: false },
              { x: 8.1, y: 11.5, yes: false },
              { x: 9.2, y: 12.6, yes: false },
            ],
            fresh: [
              { x: 4.9, y: 12.4, yes: true },
              { x: 9.4, y: 11.2, yes: false },
              { x: 6.3, y: 12.5, yes: true },
              { x: 7.9, y: 11.8, yes: false },
            ],
            missing: {
              first: { es: 'Primera finca', en: 'First farm' },
              label: { es: 'Segunda finca', en: 'Second farm' },
              both: { es: 'Las dos fincas', en: 'Both farms' },
              examples: [
                { x: 8.4, y: 14.8, yes: true },
                { x: 9.1, y: 15.1, yes: true },
                { x: 8, y: 14.3, yes: true },
                { x: 9.6, y: 15.4, yes: true },
              ],
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Mientras solo conoce la primera finca, el modelo acierta 14 de 18 mangos, el 78%. Contados por finca, son 14 de 14 en la primera y 0 de 4 en la segunda. En la hoja no había ningún mango firme que estuviera listo, y la línea aprendió a rechazar los firmes.',
            en: 'While it knows only the first farm, the model gets 14 of 18 mangoes right, which is 78%. Counted by farm, that is 14 of 14 for the first and 0 of 4 for the second. The sheet had no firm mango that was ready, so the line learned to reject firm ones.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Un error que se repite en contra de un mismo grupo se llama [[bias|sesgo]] (bias). Aquí viene de un hueco en los ejemplos, y cuesta notarlo. También puede venir de las etiquetas, cuando quien las escribe pone en ellas sus preferencias sin darse cuenta.[^what-is-ai-bias] Mil mangos más de la primera finca no ayudarían, porque ninguno muestra que una fruta firme puede estar lista.',
            en: 'An error that keeps going against the same group is called [[bias|bias]] (sesgo). Here it comes from a gap in the examples, which is hard to notice. It can also come from the labels, when the person writing them lets their own preferences in without noticing.[^what-is-ai-bias] A thousand more mangoes from the first farm wouldn’t help, because none of them shows that firm fruit can be ready.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Detrás de esa fruta hay familias que viven de la cosecha. Si la empacadora pagara según el modelo, ellas cobrarían menos por mangos buenos. La [[fairness|equidad]] (fairness) pide que el sistema trate igual de bien a los distintos grupos de personas. Según AWS, consiste en tener en cuenta cómo afecta el sistema a cada uno.[^aws-responsible-ai]',
            en: 'Behind that fruit there are families who live off the harvest. If the plant paid by what the model says, they would earn less for good mangoes. [[fairness|Fairness]] (equidad) asks that the system treat different groups of people equally well. AWS describes it as considering how the system affects each of them.[^aws-responsible-ai]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Rosaura agrega a la hoja los cuatro mangos de la segunda finca, con su etiqueta, y entrena otra vez. El algoritmo es el mismo, y el modelo nuevo acierta los 18. Falta ver si acierta con mangos de la segunda finca que no estén en la hoja. Cuando el dueño le avisa que viene una tercera finca, ella pide una caja para probar y medir la fruta antes de confiar en el modelo.',
            en: 'Rosaura adds the four mangoes from the second farm to the sheet, with their labels, and trains again. The algorithm is the same, and the new model gets all 18 right. It still has to be tried on mangoes from the second farm that aren’t on the sheet. When the owner tells her a third farm is coming, she asks for a box to taste and measure the fruit before trusting the model with it.',
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'El algoritmo es el procedimiento que busca el patrón. El modelo es lo que queda después de aprender de los ejemplos. El mismo algoritmo con otros datos da otro modelo.',
      en: 'The algorithm is the procedure that looks for the pattern. The model is what is left after learning from the examples. The same algorithm with other data gives another model.',
    },
    {
      es: 'Un modelo no sabe si una etiqueta está equivocada. Si varios ejemplos parecidos llevan la misma etiqueta falsa, aprende el error.',
      en: 'A model can’t tell that a label is wrong. If several similar examples carry the same false label, it learns the mistake.',
    },
    {
      es: 'Supervisado: ejemplos con la respuesta. No supervisado: datos sin respuesta, en los que el algoritmo busca grupos o patrones. Por refuerzo: prueba y error, con premios o castigos según el resultado de las acciones.',
      en: 'Supervised: examples with the answer. Unsupervised: data with no answer, where the algorithm looks for groups or patterns. Reinforcement: trial and error, with rewards or penalties for the results of the actions.',
    },
    {
      es: 'Los datos estructurados caben en filas y columnas. Las imágenes, el audio y los textos largos son no estructurados.',
      en: 'Structured data fits in rows and columns. Images, audio and long texts are unstructured.',
    },
    {
      es: 'La forma de los datos y sus etiquetas son dos preguntas distintas. Una foto puede tener etiqueta y una tabla puede no tenerla.',
      en: 'The shape of the data and its labels are two separate questions. A photo can have a label, and a table can lack one.',
    },
    {
      es: 'El sesgo es un error que se repite en contra de un mismo grupo, por ejemplo uno que faltó en los datos. La equidad pide tratar igual de bien a los distintos grupos de personas.',
      en: 'Bias is an error that keeps going against the same group, such as one missing from the data. Fairness asks for different groups of people to be treated equally well.',
    },
  ],
  terms: [
    {
      id: 'algorithm',
      term: { es: 'algoritmo', en: 'algorithm' },
      definition: {
        es: 'Procedimiento que busca el patrón en los ejemplos. Su resultado es el modelo.',
        en: 'The procedure that looks for the pattern in the examples. Its result is the model.',
      },
    },
    {
      id: 'labeled-data',
      term: {
        es: 'datos etiquetados y sin etiquetar',
        en: 'labeled and unlabeled data',
      },
      definition: {
        es: 'Datos etiquetados: ejemplos que traen la respuesta correcta. Los datos sin etiquetar no la traen.',
        en: 'Labeled data: examples that come with the right answer. Unlabeled data does not.',
      },
    },
    {
      id: 'supervised-learning',
      term: { es: 'aprendizaje supervisado', en: 'supervised learning' },
      definition: {
        es: 'Aprender de ejemplos que traen la respuesta.',
        en: 'Learning from examples that come with the answer.',
      },
    },
    {
      id: 'unsupervised-learning',
      term: { es: 'aprendizaje no supervisado', en: 'unsupervised learning' },
      definition: {
        es: 'Buscar grupos o patrones en datos que no traen la respuesta.',
        en: 'Looking for groups or patterns in data that does not come with the answer.',
      },
    },
    {
      id: 'reinforcement-learning',
      term: { es: 'aprendizaje por refuerzo', en: 'reinforcement learning' },
      definition: {
        es: 'Aprender por prueba y error, con premios o castigos según el resultado de las acciones.',
        en: 'Learning by trial and error, with rewards or penalties for the results of the actions.',
      },
    },
    {
      id: 'structured-data',
      term: {
        es: 'datos estructurados y no estructurados',
        en: 'structured and unstructured data',
      },
      definition: {
        es: 'Los estructurados caben bien en filas y columnas. Los no estructurados, como las fotos, el audio y los textos largos, no.',
        en: 'Structured data fits neatly into rows and columns. Unstructured data, such as photos, audio and long texts, does not.',
      },
    },
    {
      id: 'tabular-data',
      term: { es: 'datos tabulares', en: 'tabular data' },
      definition: {
        es: 'Datos en una tabla: cada fila es un caso y cada columna es un dato de ese caso.',
        en: 'Data in a table: each row is one case and each column is one fact about it.',
      },
    },
    {
      id: 'time-series',
      term: { es: 'serie de tiempo', en: 'time series' },
      definition: {
        es: 'La misma medida repetida a lo largo de un período, en orden.',
        en: 'The same measurement repeated over a period, in order.',
      },
    },
    {
      id: 'bias',
      term: { es: 'sesgo', en: 'bias' },
      definition: {
        es: 'Error que se repite en contra de un mismo grupo.',
        en: 'An error that keeps going against the same group.',
      },
    },
    {
      id: 'fairness',
      term: { es: 'equidad', en: 'fairness' },
      definition: {
        es: 'Que el sistema trate igual de bien a los distintos grupos de personas.',
        en: 'The system treats different groups of people equally well.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-library-loans',
      type: 'single',
      objective: 'algorithm-vs-model',
      prompt: {
        es: 'Edith trabaja en una biblioteca. Reúne 3,000 préstamos pasados y anota si cada libro volvió a tiempo. Un programa prueba una fórmula, mira en cuáles falló y la ajusta, una y otra vez. Al final, Edith usa la fórmula con cada préstamo nuevo. ¿Cuál es el modelo?',
        en: 'Edith works at a library. She gathers 3,000 past loans and notes whether each book came back on time. A program tries a formula, looks at where it failed and adjusts it, over and over. In the end, Edith uses the formula on each new loan. Which part is the model?',
      },
      hint: {
        es: 'Busque lo que le da una respuesta a Edith cuando llega un préstamo nuevo.',
        en: 'Look for what gives Edith an answer when a new loan comes in.',
      },
      options: [
        {
          id: 'final-formula',
          text: {
            es: 'La fórmula que quedó después del último ajuste',
            en: 'The formula left after the last adjustment',
          },
          correct: true,
          why: {
            es: 'Es lo que queda después de aprender de los ejemplos, y es lo que le responde a Edith.',
            en: 'It is what is left after learning from the examples, and it is what answers Edith.',
          },
        },
        {
          id: 'adjusting-procedure',
          text: {
            es: 'El procedimiento que prueba la fórmula y la corrige',
            en: 'The procedure that tries the formula and corrects it',
          },
          correct: false,
          why: {
            es: 'Ese es el algoritmo. Con los préstamos de otra biblioteca seguiría los mismos pasos y dejaría otra fórmula.',
            en: 'That is the algorithm. With another library’s loans it would follow the same steps and leave a different formula.',
          },
        },
        {
          id: 'past-loans',
          text: {
            es: 'La lista con los 3,000 préstamos que Edith reunió',
            en: 'The list of 3,000 loans that Edith gathered',
          },
          correct: false,
          why: {
            es: 'Esos son los datos. De ellos salió la fórmula, pero la lista sola no dice qué pasará con un préstamo nuevo.',
            en: 'That is the data. The formula came from it, but the list alone doesn’t say what will happen with a new loan.',
          },
        },
        {
          id: 'on-time-note',
          text: {
            es: 'La nota que dice si cada libro volvió a tiempo',
            en: 'The note that says whether each book came back on time',
          },
          correct: false,
          why: {
            es: 'Esa es la etiqueta, la respuesta conocida de cada ejemplo. Sin ella, el programa no sabría en cuáles falló.',
            en: 'That is the label, the known answer for each example. Without it, the program couldn’t tell where it failed.',
          },
        },
      ],
    },
    {
      id: 'practice-crooked-seams',
      type: 'single',
      objective: 'algorithm-vs-model',
      prompt: {
        es: 'Una fábrica de camisetas entrena un modelo con fotos para encontrar costuras torcidas. Quien preparó las fotos marcó como «bien» casi todas las costuras torcidas en tela negra. ¿Qué es lo más probable?',
        en: 'A T-shirt factory trains a model on photos so it can find crooked seams. Whoever prepared the photos marked almost all the crooked ones on black fabric as “good”. What is most likely?',
      },
      hint: {
        es: 'Recuerde qué hizo la línea cuando usted cambió tres etiquetas.',
        en: 'Remember what the line did when you changed three labels.',
      },
      options: [
        {
          id: 'passes-black',
          text: {
            es: 'El modelo dará por buenas muchas costuras torcidas en tela negra.',
            en: 'The model will pass many crooked seams on black fabric as good.',
          },
          correct: true,
          why: {
            es: 'Aprendió la respuesta que le dieron. La fábrica tiene que corregir esas etiquetas y entrenar otra vez.',
            en: 'It learned the answer it was given. The factory has to correct those labels and train again.',
          },
        },
        {
          id: 'fixes-labels',
          text: {
            es: 'El modelo verá que esas etiquetas no encajan y las corregirá solo.',
            en: 'The model will see that those labels don’t fit and correct them itself.',
          },
          correct: false,
          why: {
            es: 'Para el algoritmo, la etiqueta es la respuesta correcta. No tiene una camiseta en la mano para comprobarla.',
            en: 'To the algorithm, the label is the right answer. It has no T-shirt in its hands to check it against.',
          },
        },
        {
          id: 'fails-everywhere',
          text: {
            es: 'El modelo fallará por igual en todas las telas, sin un patrón claro.',
            en: 'The model will fail equally on every fabric, with no clear pattern.',
          },
          correct: false,
          why: {
            es: 'Las fotos de las otras telas tienen la etiqueta correcta. El error se concentra en la tela negra, donde lo aprendió.',
            en: 'The photos of the other fabrics have the right labels. The errors gather on black fabric, where the model learned them.',
          },
        },
        {
          id: 'stops-answering',
          text: {
            es: 'El modelo dejará de responder cuando reciba una tela negra.',
            en: 'The model will stop answering when it gets black fabric.',
          },
          correct: false,
          why: {
            es: 'Un modelo que aprendió mal sigue dando respuestas. La fábrica solo notará el problema si revisa las camisetas.',
            en: 'A model that learned the wrong thing still gives answers. The factory will only notice if it checks the T-shirts.',
          },
        },
      ],
    },
    {
      id: 'practice-elevator',
      type: 'single',
      objective: 'choose-learning',
      prompt: {
        es: 'Hamza administra un edificio. El programa del ascensor prueba en qué piso esperar: gana un punto si la siguiente persona sube en menos de 20 segundos y pierde uno si tarda más. Nadie le dio una lista de los mejores pisos. ¿Qué clase de aprendizaje es?',
        en: 'Hamza manages a building. The elevator’s program tries different floors to wait on: it gains a point if the next person gets on within 20 seconds and loses one if it takes longer. Nobody gave it a list of the best floors. What kind of learning is it?',
      },
      hint: {
        es: 'Fíjese en qué recibe el programa y en qué momento lo recibe.',
        en: 'Look at what the program gets, and when it gets it.',
      },
      options: [
        {
          id: 'reinforcement',
          text: {
            es: 'Por refuerzo, porque mejora con los puntos que siguen a cada intento.',
            en: 'Reinforcement, because it improves from the points that follow each try.',
          },
          correct: true,
          why: {
            es: 'Prueba una acción, recibe un premio o un castigo y ajusta la siguiente. Con los días, repite los pisos que más puntos le dan.',
            en: 'It tries an action, gets a reward or a penalty and adjusts the next one. Over the days, it repeats the floors that earn the most points.',
          },
        },
        {
          id: 'person-set-points',
          text: {
            es: 'Supervisado, porque una persona decidió cuándo se gana o se pierde un punto.',
            en: 'Supervised, because a person decided when a point is gained or lost.',
          },
          correct: false,
          why: {
            es: 'Poner los premios es fijar la meta. Sería supervisado con ejemplos que ya trajeran escrito el piso correcto.',
            en: 'Setting the rewards means setting the goal. It would be supervised with examples that already had the right floor written down.',
          },
        },
        {
          id: 'no-answers',
          text: {
            es: 'No supervisado, porque nadie le dijo cuál era el piso correcto.',
            en: 'Unsupervised, because nobody told it which floor was the right one.',
          },
          correct: false,
          why: {
            es: 'Es cierto que faltan las respuestas, pero cada intento le da o le quita un punto. El no supervisado busca grupos o patrones y no recibe premios.',
            en: 'It is true that the answers are missing, but each try earns or costs it a point. Unsupervised learning looks for groups or patterns and gets no rewards.',
          },
        },
        {
          id: 'fixed-rule',
          text: {
            es: 'Ninguno, porque el ascensor obedece una regla que escribió Hamza.',
            en: 'None, because the elevator follows a rule that Hamza wrote.',
          },
          correct: false,
          why: {
            es: 'Una regla fija daría siempre el mismo piso. Este programa cambia de piso según los puntos que junta.',
            en: 'A fixed rule would always give the same floor. This program changes floors according to the points it collects.',
          },
        },
      ],
    },
    {
      id: 'practice-bird-songs',
      type: 'single',
      objective: 'classify-data',
      prompt: {
        es: 'Gloria grabó 800 cantos de pájaros y escribió junto a cada grabación el nombre del ave. ¿Cómo son esos datos?',
        en: 'Gloria recorded 800 bird songs and wrote the name of the bird beside each recording. How would you describe that data?',
      },
      hint: {
        es: 'Responda dos preguntas por separado: si cabe en una tabla y si trae la respuesta.',
        en: 'Answer two questions separately: does it fit in a table, and does it come with the answer?',
      },
      options: [
        {
          id: 'unstructured-labeled',
          text: {
            es: 'No estructurados y etiquetados',
            en: 'Unstructured and labeled',
          },
          correct: true,
          why: {
            es: 'Un canto es audio, que no cabe bien en filas y columnas. El nombre del ave es la respuesta de cada ejemplo.',
            en: 'A song is audio, which doesn’t fit neatly into rows and columns. The name of the bird is the answer for each example.',
          },
        },
        {
          id: 'unstructured-unlabeled',
          text: {
            es: 'No estructurados y sin etiquetar',
            en: 'Unstructured and unlabeled',
          },
          correct: false,
          why: {
            es: 'Así eran antes de que Gloria escribiera los nombres. Con ellos, un algoritmo ya puede aprender a reconocer cada ave.',
            en: 'That is what the data was before Gloria wrote the names. With the names, an algorithm can learn to recognize each bird.',
          },
        },
        {
          id: 'structured-labeled',
          text: {
            es: 'Estructurados y etiquetados',
            en: 'Structured and labeled',
          },
          correct: false,
          why: {
            es: 'El nombre le pone una etiqueta a la grabación, pero la grabación sigue siendo audio.',
            en: 'The name gives the recording a label, but the recording is still audio.',
          },
        },
        {
          id: 'structured-unlabeled',
          text: {
            es: 'Estructurados y sin etiquetar',
            en: 'Structured and unlabeled',
          },
          correct: false,
          why: {
            es: 'Así sería una tabla con la hora y el lugar de cada grabación, sin decir qué ave canta.',
            en: 'That would be a table with the time and place of each recording, without saying which bird is singing.',
          },
        },
      ],
    },
    {
      id: 'practice-taxi-data',
      type: 'multiple',
      objective: 'classify-data',
      prompt: {
        es: 'Fabricio ordena los datos de una cooperativa de taxis. ¿Qué dos son datos no estructurados? Elija dos.',
        en: 'Fabricio is sorting the data of a taxi cooperative. Which two are unstructured data? Choose two.',
      },
      hint: {
        es: 'Imagine cada uno en una tabla. Las etiquetas no cambian la respuesta.',
        en: 'Picture each one in a table. Labels don’t change the answer.',
      },
      options: [
        {
          id: 'calls',
          text: {
            es: 'Las grabaciones de las llamadas de los pasajeros',
            en: 'The recordings of calls from passengers',
          },
          correct: true,
          why: {
            es: 'Es audio. La fecha de la llamada cabe en una columna, pero la voz y lo que cuenta la persona no.',
            en: 'It is audio. The date of the call fits in a column, but the voice and what the person says do not.',
          },
        },
        {
          id: 'crash-photos',
          text: {
            es: 'Las fotos de choques, marcadas «leve» o «grave»',
            en: 'The crash photos, marked “minor” or “serious”',
          },
          correct: true,
          why: {
            es: 'Son imágenes, aunque traigan etiqueta. La marca sirve para aprender de ellas y no las convierte en una tabla.',
            en: 'They are images, even though they have labels. The mark helps a model learn from them and doesn’t turn them into a table.',
          },
        },
        {
          id: 'trips',
          text: {
            es: 'Los viajes del mes, con su hora, distancia y precio',
            en: 'The month’s trips, with their time, distance and price',
          },
          correct: false,
          why: {
            es: 'Hay una fila por viaje y una columna por dato. Son tabulares, aunque nadie les haya puesto etiquetas.',
            en: 'There is one row for each trip and one column for each fact. This is tabular data, even if nobody has labeled it.',
          },
        },
        {
          id: 'fuel',
          text: {
            es: 'El combustible de un taxi, anotado cada hora',
            en: 'The fuel level of one taxi, noted every hour',
          },
          correct: false,
          why: {
            es: 'Es una serie de tiempo con una lectura por hora, y cabe en dos columnas: la hora y el nivel.',
            en: 'It is a time series with one reading an hour, and it fits in two columns: the hour and the level.',
          },
        },
        {
          id: 'drivers',
          text: {
            es: 'La lista de conductores, con su licencia y su edad',
            en: 'The list of drivers, with their license and age',
          },
          correct: false,
          why: {
            es: 'Los números, las fechas y los textos cortos, como un nombre, caben bien en una tabla.[^structured-vs-unstructured-data]',
            en: 'Numbers, dates and short texts, such as a name, fit neatly into a table.[^structured-vs-unstructured-data]',
          },
        },
      ],
    },
    {
      id: 'practice-border-plates',
      type: 'single',
      objective: 'explain-bias',
      prompt: {
        es: 'Un estacionamiento cerca de una frontera lee las placas con un modelo que aprendió solo con placas de un país. Lee bien 95 de cada 100. Casi todos los errores caen en autos del país vecino, y a sus conductores les llega el cobro de otra persona. ¿Cuál es la mejor explicación?',
        en: 'A parking lot near a border reads license plates with a model that learned only from one country’s plates. It reads 95 out of 100 correctly. Almost all the errors fall on cars from the neighboring country, whose drivers get charged for someone else’s parking. What is the best explanation?',
      },
      hint: {
        es: 'Mire sobre quién caen los errores, además de cuántos son.',
        en: 'Look at who the errors fall on, as well as how many there are.',
      },
      options: [
        {
          id: 'bias',
          text: {
            es: 'Es un sesgo, porque el error se repite con un grupo que faltó en los ejemplos.',
            en: 'It is a bias, because the error keeps hitting a group the examples left out.',
          },
          correct: true,
          why: {
            es: 'También falta equidad: los conductores de un país pagan por un hueco en los datos. Hacen falta placas de los dos países.',
            en: 'Fairness is missing too: drivers from one country pay for a gap in the data. The model needs plates from both countries.',
          },
        },
        {
          id: 'chance',
          text: {
            es: 'Es mala suerte, porque cinco errores de cada cien siempre le tocan a alguien.',
            en: 'It is bad luck, because five errors in a hundred always land on someone.',
          },
          correct: false,
          why: {
            es: 'Por azar, los errores se repartirían entre todos los autos. Aquí caen casi siempre en el mismo grupo.',
            en: 'By chance, the errors would be spread across all the cars. Here they almost always fall on the same group.',
          },
        },
        {
          id: 'wrong-algorithm',
          text: {
            es: 'Es el algoritmo, porque uno que funciona bien lee las placas de cualquier país.',
            en: 'It is the algorithm, because one that works well reads plates from any country.',
          },
          correct: false,
          why: {
            es: 'Un algoritmo solo encuentra patrones en los ejemplos que recibe. Este mismo, con placas de los dos países, daría otro modelo.',
            en: 'An algorithm only finds patterns in the examples it gets. This same one, with plates from both countries, would give another model.',
          },
        },
        {
          id: 'no-labels',
          text: {
            es: 'Son las etiquetas, porque nadie anotó qué decía cada placa.',
            en: 'It is the labels, because nobody wrote down what each plate said.',
          },
          correct: false,
          why: {
            es: 'El modelo lee bien las placas que conoce, así que tuvo buenas respuestas de donde aprender. Le faltaron ejemplos de un grupo.',
            en: 'The model reads the plates it knows well, so it had good answers to learn from. What it lacked was examples from one group.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-two-repair-shops',
      type: 'single',
      objective: 'algorithm-vs-model',
      prompt: {
        es: 'Dos talleres que arreglan zapatos usan el mismo algoritmo para calcular cuánto tardará cada par. Cada uno lo entrenó con los arreglos que ya hizo. Para el mismo par de botas, uno calcula 5 horas y el otro, 20. ¿Qué lo explica?',
        en: 'Two shoe repair shops use the same algorithm to predict how long each pair will take. Each one trained it on the repairs it has already done. For the same pair of boots, one says 5 hours and the other says 20. What explains it?',
      },
      options: [
        {
          id: 'two-models',
          text: {
            es: 'Hay dos modelos, y cada uno aprendió de datos distintos.',
            en: 'There are two models, and each one learned from different data.',
          },
          correct: true,
          why: {
            es: 'Por ejemplo, un taller con más personas termina antes cada par, y eso es lo que aprende su modelo.',
            en: 'For example, a shop with more people finishes each pair sooner, and that is what its model learns.',
          },
        },
        {
          id: 'badly-installed',
          text: {
            es: 'Uno lo instaló mal, porque un algoritmo da siempre la misma respuesta.',
            en: 'One installed it wrong, because an algorithm always gives the same answer.',
          },
          correct: false,
          why: {
            es: 'Las respuestas las da el modelo, y cada taller tiene el suyo. Los dos pueden acertar, cada uno con sus propios arreglos.',
            en: 'The model gives the answers, and each shop has its own. Both can be right, each for its own repairs.',
          },
        },
        {
          id: 'guessing',
          text: {
            es: 'El algoritmo elige un número al azar cuando no conoce las botas.',
            en: 'The algorithm picks a number at random when it doesn’t know the boots.',
          },
          correct: false,
          why: {
            es: 'El número sale del patrón que cada modelo encontró en arreglos parecidos, aunque nunca haya visto esas botas.',
            en: 'The number comes from the pattern each model found in similar repairs, even if it has never seen those boots.',
          },
        },
        {
          id: 'shared-model',
          text: {
            es: 'Comparten un modelo, que responde según el taller que pregunta.',
            en: 'They share one model, which answers according to the shop that asks.',
          },
          correct: false,
          why: {
            es: 'Comparten el procedimiento. Cada uno entrenó por su lado, y de ahí salieron dos resultados.',
            en: 'What they share is the procedure. Each one trained separately, and two results came out of that.',
          },
        },
      ],
    },
    {
      id: 'quiz-old-coins',
      type: 'single',
      objective: 'algorithm-vs-model',
      prompt: {
        es: 'Hamza entrenó un programa con 5,000 fotos de monedas antiguas y el nombre de cada una. Quiere que los socios de su club apunten el teléfono a una moneda y lean su nombre. ¿Qué parte de su trabajo es la que responde en el teléfono?',
        en: 'Hamza trained a program on 5,000 photos of old coins and the name of each one. He wants the members of his club to point their phones at a coin and read its name. Which part of his work gives the answers on the phone?',
      },
      options: [
        {
          id: 'trained-model',
          text: {
            es: 'El modelo que quedó después de aprender de las fotos',
            en: 'The model left after learning from the photos',
          },
          correct: true,
          why: {
            es: 'Ahí está el patrón que distingue una moneda de otra. Puede reconocer esas monedas en una foto nueva, que no estaba entre las 5,000.',
            en: 'It holds the pattern that tells one coin from another. It can recognize those coins in a new photo that wasn’t among the 5,000.',
          },
        },
        {
          id: 'the-algorithm',
          text: {
            es: 'El algoritmo, que es la parte que sabe reconocer monedas',
            en: 'The algorithm, which is the part that can recognize coins',
          },
          correct: false,
          why: {
            es: 'El algoritmo sabe buscar patrones en cualquier ejemplo. El patrón de las monedas quedó en el modelo.',
            en: 'The algorithm knows how to look for patterns in any examples. The pattern of the coins stayed in the model.',
          },
        },
        {
          id: 'all-photos',
          text: {
            es: 'Las 5,000 fotos, para comparar la moneda con cada una',
            en: 'The 5,000 photos, to compare the coin with each one',
          },
          correct: false,
          why: {
            es: 'Las fotos hicieron falta para aprender. Para responder, el modelo usa el patrón que encontró en ellas.',
            en: 'The photos were needed for learning. To answer, the model uses the pattern it found in them.',
          },
        },
        {
          id: 'the-labels',
          text: {
            es: 'Las etiquetas, que son la lista de respuestas correctas',
            en: 'The labels, which are the list of right answers',
          },
          correct: false,
          why: {
            es: 'Cada etiqueta es la respuesta de una foto que ya se conoce. La moneda del socio todavía no tiene ninguna.',
            en: 'Each label is the answer for a photo that is already known. The member’s coin doesn’t have one yet.',
          },
        },
      ],
    },
    {
      id: 'quiz-theater-seats',
      type: 'single',
      objective: 'choose-learning',
      prompt: {
        es: 'Un teatro guarda 8,000 reservas pasadas. En cada una quedó registrado si la persona llegó o no. Quiere calcular quién faltará a la próxima función. ¿Qué clase de aprendizaje es?',
        en: 'A theater keeps 8,000 past reservations. Each one has a record of whether the person showed up. It wants to predict who will miss the next show. What kind of learning is this?',
      },
      options: [
        {
          id: 'supervised',
          text: {
            es: 'Supervisado, porque cada reserva pasada trae su resultado.',
            en: 'Supervised, because each past reservation comes with its outcome.',
          },
          correct: true,
          why: {
            es: '«Llegó» o «no llegó» es la etiqueta. Aquí salió de un registro, sin que nadie tuviera que sentarse a escribirla.',
            en: '“Showed up” or “didn’t” is the label. Here it came from a record, and nobody had to sit down and write it.',
          },
        },
        {
          id: 'no-hand-labels',
          text: {
            es: 'No supervisado, porque nadie etiquetó las reservas a mano.',
            en: 'Unsupervised, because nobody labeled the reservations by hand.',
          },
          correct: false,
          why: {
            es: 'Lo que cuenta es que la respuesta esté en los ejemplos. Puede venir de una persona o de un registro automático.',
            en: 'What counts is that the answer is in the examples. It can come from a person or from an automatic record.',
          },
        },
        {
          id: 'future-unknown',
          text: {
            es: 'No supervisado, porque todavía no se sabe quién va a faltar.',
            en: 'Unsupervised, because nobody knows yet who is going to miss it.',
          },
          correct: false,
          why: {
            es: 'Eso es lo que el modelo va a calcular. Para aprender usa las reservas pasadas, que ya tienen respuesta.',
            en: 'That is what the model will predict. To learn, it uses the past reservations, which already have an answer.',
          },
        },
        {
          id: 'seats-as-rewards',
          text: {
            es: 'Por refuerzo, porque cada butaca ocupada es un premio para el teatro.',
            en: 'Reinforcement, because each filled seat is a reward for the theater.',
          },
          correct: false,
          why: {
            es: 'En el aprendizaje por refuerzo, el premio responde a una acción que probó el programa. Este aprende de un historial y no prueba nada.',
            en: 'In reinforcement learning, the reward responds to an action the program tried. This one learns from a history and tries nothing.',
          },
        },
      ],
    },
    {
      id: 'quiz-reader-letters',
      type: 'single',
      objective: 'choose-learning',
      prompt: {
        es: 'Una revista de jardinería recibió 6,000 mensajes y quiere descubrir de qué temas hablan sus lectores. No tiene una lista de temas ni mensajes clasificados. ¿Qué clase de aprendizaje conviene?',
        en: 'A gardening magazine has received 6,000 messages and wants to discover what topics its readers talk about. It has no list of topics and no sorted messages. What kind of learning fits?',
      },
      options: [
        {
          id: 'unsupervised',
          text: {
            es: 'No supervisado, porque hay que encontrar grupos que nadie ha definido.',
            en: 'Unsupervised, because it has to find groups that nobody has defined.',
          },
          correct: true,
          why: {
            es: 'El algoritmo junta los mensajes que se parecen. Después alguien de la revista los lee y decide cómo llamar a cada tema.',
            en: 'The algorithm puts similar messages together. Then someone at the magazine reads them and decides what to call each topic.',
          },
        },
        {
          id: 'message-is-label',
          text: {
            es: 'Supervisado, porque el texto que escribió cada lector es su etiqueta.',
            en: 'Supervised, because the text each reader wrote is its label.',
          },
          correct: false,
          why: {
            es: 'El texto es el dato. La etiqueta sería el tema, y nadie lo ha anotado.',
            en: 'The text is the data. The label would be the topic, and nobody has written it down.',
          },
        },
        {
          id: 'tries-topics',
          text: {
            es: 'Por refuerzo, porque el algoritmo prueba temas hasta dar con los buenos.',
            en: 'Reinforcement, because the algorithm tries topics until it hits the good ones.',
          },
          correct: false,
          why: {
            es: 'Nadie le da puntos después de cada intento. Los grupos salen de comparar los mensajes entre sí.',
            en: 'Nobody gives it points after each try. The groups come from comparing the messages with each other.',
          },
        },
        {
          id: 'needs-table',
          text: {
            es: 'Ninguno, porque un algoritmo solo puede aprender de datos en tablas.',
            en: 'None, because an algorithm can only learn from data in tables.',
          },
          correct: false,
          why: {
            es: 'También hay algoritmos que reciben texto o imágenes. AWS ofrece algunos que organizan documentos por temas que nadie conocía de antemano.[^sagemaker-built-in-algorithms]',
            en: 'There are algorithms that take text or images too. AWS offers some that organize documents into topics nobody knew in advance.[^sagemaker-built-in-algorithms]',
          },
        },
      ],
    },
    {
      id: 'quiz-rewards',
      type: 'multiple',
      objective: 'choose-learning',
      prompt: {
        es: '¿Qué dos programas usan aprendizaje por refuerzo? Elija dos.',
        en: 'Which two programs use reinforcement learning? Choose two.',
      },
      options: [
        {
          id: 'chess',
          text: {
            es: 'Uno juega ajedrez contra sí mismo y suma puntos cuando gana.',
            en: 'One plays chess against itself and scores points when it wins.',
          },
          correct: true,
          why: {
            es: 'Nadie le dice cuál era la mejor jugada. El premio llega al final de la partida y refuerza las decisiones que llevaron a ganar.',
            en: 'Nobody tells it what the best move was. The reward comes at the end of the game and reinforces the choices that led to the win.',
          },
        },
        {
          id: 'thermostat',
          text: {
            es: 'Uno prueba temperaturas en una oficina y pierde puntos con cada queja.',
            en: 'One tries temperatures in an office and loses points with each complaint.',
          },
          correct: true,
          why: {
            es: 'Cada queja es un castigo que sigue a una acción. Con las semanas, el programa se queda con las temperaturas que menos puntos le quitan.',
            en: 'Each complaint is a penalty that follows an action. Over the weeks, the program settles on the temperatures that cost it the fewest points.',
          },
        },
        {
          id: 'signatures',
          text: {
            es: 'Uno revisa 4,000 firmas marcadas como «auténtica» o «falsa».',
            en: 'One goes through 4,000 signatures marked “genuine” or “forged”.',
          },
          correct: false,
          why: {
            es: 'Esas marcas son etiquetas, así que es supervisado. El programa no prueba acciones ni recibe puntos.',
            en: 'Those marks are labels, so this is supervised. The program doesn’t try actions or collect points.',
          },
        },
        {
          id: 'team-points',
          text: {
            es: 'Uno usa 900 partidos jugados para predecir los puntos de un equipo.',
            en: 'One uses 900 past games to predict how many points a team will score.',
          },
          correct: false,
          why: {
            es: 'Los puntos de cada partido son la etiqueta, que también puede ser un número. El programa no los gana ni los pierde, así que es supervisado.',
            en: 'The points from each game are the label, which can be a number too. The program doesn’t win or lose them, so this is supervised.',
          },
        },
        {
          id: 'songs',
          text: {
            es: 'Uno junta canciones parecidas sin que nadie le dé categorías.',
            en: 'One puts similar songs together without being given categories.',
          },
          correct: false,
          why: {
            es: 'Busca grupos en datos que no traen la respuesta. Eso es aprendizaje no supervisado.',
            en: 'It looks for groups in data that doesn’t come with the answer. That is unsupervised learning.',
          },
        },
      ],
    },
    {
      id: 'quiz-shuffled-tides',
      type: 'single',
      objective: 'classify-data',
      prompt: {
        es: 'Fabricio midió la altura de la marea cada diez minutos durante un mes, para calcular la de mañana. Por error, un programa borró las horas y mezcló las filas. ¿Qué se perdió?',
        en: 'Fabricio measured the height of the tide every ten minutes for a month, to predict tomorrow’s. By mistake, a program erased the times and shuffled the rows. What was lost?',
      },
      options: [
        {
          id: 'order-in-time',
          text: {
            es: 'El orden en el tiempo, porque era una serie de tiempo.',
            en: 'The order in time, because it was a time series.',
          },
          correct: true,
          why: {
            es: 'Las alturas siguen ahí, pero ya no se ve cuándo sube y cuándo baja la marea. El cálculo para mañana dependía de ese orden.',
            en: 'The heights are still there, but you can no longer see when the tide rises and falls. Tomorrow’s estimate depended on that order.',
          },
        },
        {
          id: 'only-structure',
          text: {
            es: 'La estructura, porque una sola columna ya no es una tabla.',
            en: 'The structure, because a single column is no longer a table.',
          },
          correct: false,
          why: {
            es: 'Una columna de números también es una tabla. Le falta decir a qué momento corresponde cada altura.',
            en: 'A column of numbers is still a table. What it doesn’t say is which moment each height belongs to.',
          },
        },
        {
          id: 'labels-gone',
          text: {
            es: 'Las etiquetas, porque la hora decía si cada medida era correcta.',
            en: 'The labels, because the time said whether each measurement was right.',
          },
          correct: false,
          why: {
            es: 'La hora dice cuándo se midió. Una etiqueta sería, por ejemplo, «marea alta» al lado de una altura.',
            en: 'The time says when it was measured. A label would be, for example, “high tide” beside a height.',
          },
        },
        {
          id: 'nothing-lost',
          text: {
            es: 'Nada, porque en una tabla da lo mismo el orden de las filas.',
            en: 'Nothing, because in a table the order of the rows doesn’t matter.',
          },
          correct: false,
          why: {
            es: 'Eso vale cuando cada fila es un caso distinto, como un mango. Aquí todas las filas son la misma medida en momentos seguidos.',
            en: 'That holds when each row is a separate case, such as a mango. Here all the rows are the same measurement at successive moments.',
          },
        },
      ],
    },
    {
      id: 'quiz-coffee-leaves',
      type: 'single',
      objective: 'classify-data',
      prompt: {
        es: 'Edith tiene 2,000 fotos de hojas de café sin nada anotado. Quiere entrenar un modelo que reconozca las enfermas. ¿Qué paso las convierte en datos etiquetados?',
        en: 'Edith has 2,000 photos of coffee leaves with nothing written on them. She wants to train a model that recognizes the sick ones. Which step turns them into labeled data?',
      },
      options: [
        {
          id: 'expert-notes',
          text: {
            es: 'Una agrónoma anota en cada foto si la hoja está sana o enferma.',
            en: 'An agronomist notes on each photo whether the leaf is healthy or sick.',
          },
          correct: true,
          why: {
            es: 'Esa nota es la respuesta que el modelo tiene que aprender. Las fotos siguen siendo datos no estructurados.',
            en: 'That note is the answer the model has to learn. The photos are still unstructured data.',
          },
        },
        {
          id: 'table-of-details',
          text: {
            es: 'Edith guarda en una tabla la fecha, el lugar y el tamaño de cada foto.',
            en: 'Edith puts the date, place and size of each photo in a table.',
          },
          correct: false,
          why: {
            es: 'La tabla agrega datos estructurados sobre las fotos. Ninguna columna dice si la hoja está enferma.',
            en: 'The table adds structured data about the photos. No column says whether the leaf is sick.',
          },
        },
        {
          id: 'same-format',
          text: {
            es: 'Un programa deja las 2,000 fotos con el mismo formato y tamaño.',
            en: 'A program gives all 2,000 photos the same format and size.',
          },
          correct: false,
          why: {
            es: 'Eso puede facilitar el trabajo, pero las fotos siguen sin decir cuál es la respuesta.',
            en: 'That may make the work easier, but the photos still don’t say what the answer is.',
          },
        },
        {
          id: 'similar-groups',
          text: {
            es: 'Un algoritmo separa las fotos en dos grupos de hojas parecidas.',
            en: 'An algorithm splits the photos into two groups of similar leaves.',
          },
          correct: false,
          why: {
            es: 'El parecido puede venir de la luz o del fondo de la foto. Hasta que alguien revise las hojas, nadie sabe cuáles están enfermas.',
            en: 'What makes them similar could be the light or the background. Until someone checks the leaves, nobody knows which ones are sick.',
          },
        },
      ],
    },
    {
      id: 'quiz-older-voices',
      type: 'single',
      objective: 'explain-bias',
      prompt: {
        es: 'Un servicio telefónico entiende 96 de cada 100 llamadas. Con los jóvenes acierta 99 de 100, y con los mayores de 70 años, 60 de 100. Aprendió de grabaciones de estudiantes universitarios. ¿Qué conviene hacer primero?',
        en: 'A phone service understands 96 out of 100 calls. With young people it gets 99 out of 100 right, and with people over 70, 60 out of 100. It learned from recordings of university students. What should be done first?',
      },
      options: [
        {
          id: 'add-older-voices',
          text: {
            es: 'Agregar grabaciones de personas mayores y entrenar otra vez',
            en: 'Add recordings of older people and train again',
          },
          correct: true,
          why: {
            es: 'El error se concentra en un grupo que faltó en los ejemplos. Cuando esas voces estén ahí, el modelo podrá aprender a entenderlas.',
            en: 'The errors are concentrated in a group the examples left out. Once those voices are there, the model can learn to understand them.',
          },
        },
        {
          id: 'more-students',
          text: {
            es: 'Agregar más grabaciones de estudiantes y entrenar otra vez',
            en: 'Add more recordings of students and train again',
          },
          correct: false,
          why: {
            es: 'El modelo ya conoce esas voces. Tener más datos no ayuda si el mismo grupo sigue sin aparecer.',
            en: 'The model already knows those voices. More data doesn’t help if the same group is still absent.',
          },
        },
        {
          id: 'another-algorithm',
          text: {
            es: 'Cambiar de algoritmo y entrenar con las mismas grabaciones',
            en: 'Switch algorithms and train on the same recordings',
          },
          correct: false,
          why: {
            es: 'Otro algoritmo buscaría el patrón en las mismas voces jóvenes. Lo que falta no está en esas grabaciones.',
            en: 'Another algorithm would look for the pattern in the same young voices. What is missing isn’t in those recordings.',
          },
        },
        {
          id: 'leave-it',
          text: {
            es: 'Dejarlo como está, porque 96 de cada 100 es un buen resultado',
            en: 'Leave it as it is, because 96 out of 100 is a good result',
          },
          correct: false,
          why: {
            es: 'Ese total esconde a un grupo. El servicio no entiende 40 de cada 100 llamadas de personas mayores de 70.',
            en: 'That total hides a group. The service fails to understand 40 out of 100 calls from people over 70.',
          },
        },
      ],
    },
    {
      id: 'quiz-street-repairs',
      type: 'single',
      objective: 'explain-bias',
      prompt: {
        es: 'Una ciudad ordena las reparaciones de calles con un modelo que aprendió de los avisos de una aplicación. Los barrios donde casi nadie la usa quedan siempre al final, con calles igual de dañadas. ¿Por qué es un problema de equidad?',
        en: 'A city orders its street repairs with a model that learned from reports sent through an app. Neighborhoods where hardly anyone uses the app always end up last, with streets just as damaged. Why is this a fairness problem?',
      },
      options: [
        {
          id: 'worse-service',
          text: {
            es: 'Porque unos vecinos reciben peor servicio con el mismo daño en su calle.',
            en: 'Because some residents get worse service for the same damage on their street.',
          },
          correct: true,
          why: {
            es: 'El modelo confunde «pocos avisos» con «poco daño». El costo lo paga siempre el mismo grupo de personas.',
            en: 'The model takes “few reports” to mean “little damage”. The same group of people always pays for it.',
          },
        },
        {
          id: 'many-errors',
          text: {
            es: 'Porque el modelo se equivoca en más de la mitad de las calles.',
            en: 'Because the model gets more than half of the streets wrong.',
          },
          correct: false,
          why: {
            es: 'El caso no dice cuántas acierta. Con pocos errores también faltaría equidad, si caen siempre en los mismos barrios.',
            en: 'The case doesn’t say how many it gets right. Even a few errors would be unfair if they always fall on the same neighborhoods.',
          },
        },
        {
          id: 'text-reports',
          text: {
            es: 'Porque los avisos son textos, y un modelo aprende mejor de una tabla.',
            en: 'Because the reports are text, and a model learns better from a table.',
          },
          correct: false,
          why: {
            es: 'La forma de los datos no decide quién sale perjudicado. Aquí importa de qué barrios llegan los avisos.',
            en: 'The shape of the data doesn’t decide who is harmed. What matters here is which neighborhoods the reports come from.',
          },
        },
        {
          id: 'someone-last',
          text: {
            es: 'Porque ningún barrio debería quedar al final de una lista de reparaciones.',
            en: 'Because no neighborhood should ever be last on a list of repairs.',
          },
          correct: false,
          why: {
            es: 'En una lista siempre hay un último lugar. El orden sería justo si dependiera del daño de cada calle.',
            en: 'Every list has a last place. The order would be fair if it depended on how damaged each street is.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-algorithm-model',
      front: {
        es: '¿Qué diferencia hay entre un algoritmo y un modelo?',
        en: 'What is the difference between an algorithm and a model?',
      },
      back: {
        es: 'El algoritmo es el procedimiento que busca el patrón. El modelo es lo que queda después de aprender, y es lo que responde.',
        en: 'The algorithm is the procedure that looks for the pattern. The model is what is left after learning, and it is what answers.',
      },
    },
    {
      id: 'card-other-data',
      front: {
        es: 'Mismo algoritmo, otros datos. ¿Qué sale?',
        en: 'Same algorithm, other data. What comes out?',
      },
      back: { es: 'Otro modelo.', en: 'Another model.' },
    },
    {
      id: 'card-wrong-labels',
      front: {
        es: '¿Qué pasa si algunas etiquetas están mal?',
        en: 'What happens if some labels are wrong?',
      },
      back: {
        es: 'El modelo no las distingue de las correctas. Si varias etiquetas falsas caen en casos parecidos, aprende el error y lo repite.',
        en: 'The model can’t tell them from the right ones. If several false labels fall on similar cases, it learns the mistake and repeats it.',
      },
    },
    {
      id: 'card-supervised',
      front: {
        es: '¿Qué recibe el aprendizaje supervisado?',
        en: 'What does supervised learning get?',
      },
      back: {
        es: 'Ejemplos que traen la respuesta, es decir, datos etiquetados.',
        en: 'Examples that come with the answer, that is, labeled data.',
      },
    },
    {
      id: 'card-unsupervised',
      front: {
        es: '¿Qué busca el aprendizaje no supervisado?',
        en: 'What does unsupervised learning look for?',
      },
      back: {
        es: 'Grupos o patrones en datos que no traen la respuesta. Los nombres de los grupos los pone después una persona.',
        en: 'Groups or patterns in data that doesn’t come with the answer. A person names the groups afterward.',
      },
    },
    {
      id: 'card-reinforcement',
      front: {
        es: '¿Cómo se aprende por refuerzo?',
        en: 'How does reinforcement learning work?',
      },
      back: {
        es: 'Por prueba y error, con premios o castigos según el resultado de las acciones.',
        en: 'By trial and error, with rewards or penalties for the results of the actions.',
      },
    },
    {
      id: 'card-structured',
      front: {
        es: '¿Una foto con su etiqueta es un dato estructurado?',
        en: 'Is a photo with a label structured data?',
      },
      back: {
        es: 'No. Es un dato no estructurado y etiquetado. La forma y la etiqueta son dos preguntas distintas.',
        en: 'No. It is unstructured and labeled. The shape and the label are two separate questions.',
      },
    },
    {
      id: 'card-time-series',
      front: {
        es: '¿Qué distingue a una serie de tiempo de otra tabla?',
        en: 'What sets a time series apart from any other table?',
      },
      back: {
        es: 'Es la misma medida repetida a lo largo de un período, y el orden importa.',
        en: 'It is the same measurement repeated over a period, and the order matters.',
      },
    },
    {
      id: 'card-bias-fairness',
      front: {
        es: '¿Qué es el sesgo y qué pide la equidad?',
        en: 'What is bias, and what does fairness ask for?',
      },
      back: {
        es: 'El sesgo es un error que se repite en contra de un mismo grupo. La equidad pide tratar igual de bien a los distintos grupos de personas.',
        en: 'Bias is an error that keeps going against the same group. Fairness asks for different groups of people to be treated equally well.',
      },
    },
  ],
}
