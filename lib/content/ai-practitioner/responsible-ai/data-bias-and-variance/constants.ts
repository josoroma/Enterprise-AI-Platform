import type { Lesson } from '@/lib/content/schema'

export const DATA_BIAS_AND_VARIANCE: Lesson = {
  id: 'data-bias-and-variance',
  title: {
    es: 'Un modelo puede heredar los sesgos de sus datos',
    en: 'A model can inherit the bias in its data',
  },
  summary: {
    es: 'Yadira coordina una escuela a distancia y descubre que el 89% de aciertos de su modelo esconde a los estudiantes rurales. Su caso enseña a leer un resultado grupo por grupo, a reconocer qué les falta a unos datos y a distinguir los dos significados de «sesgo».',
    en: 'Yadira is the academic coordinator of a distance-learning school, and she finds that her model’s 89% accuracy hides the rural students. Her case shows how to read a result group by group, spot what a dataset is missing, and tell apart the two meanings of “bias”.',
  },
  minutes: 35,
  reviewed: '2026-12-15',
  objectives: [
    {
      id: 'accuracy-by-group',
      text: {
        es: 'Calcular la exactitud de cada grupo y compararla con el promedio.',
        en: 'Work out the accuracy for each group and compare it with the average.',
      },
      tasks: ['4.1'],
      sections: ['good-average'],
    },
    {
      id: 'describe-data',
      text: {
        es: 'Distinguir datos inclusivos, diversos, seleccionados y equilibrados.',
        en: 'Tell apart inclusive, diverse, curated and balanced data.',
      },
      tasks: ['4.1'],
      sections: ['good-data'],
    },
    {
      id: 'choose-review',
      text: {
        es: 'Elegir entre revisar las etiquetas, hacer una auditoría humana y analizar subgrupos, según lo que se quiere averiguar.',
        en: 'Choose between checking labels, a human audit and subgroup analysis, depending on what you want to find out.',
      },
      tasks: ['4.1'],
      sections: ['look-for-bias'],
    },
    {
      id: 'fix-a-group',
      text: {
        es: 'Proponer una corrección para un grupo con el que el modelo falla más y decir cómo comprobarla.',
        en: 'Propose a fix for a group the model fails more often, and say how to check it.',
      },
      tasks: ['4.1'],
      sections: ['fix-and-watch', 'good-data'],
    },
    {
      id: 'link-to-fit',
      text: {
        es: 'Relacionar el infraajuste con un sesgo estadístico alto y el sobreajuste con una varianza alta.',
        en: 'Link underfitting with high statistical bias and overfitting with high variance.',
      },
      tasks: ['4.1'],
      sections: ['bias-and-variance'],
    },
  ],
  sections: [
    {
      id: 'good-average',
      title: {
        es: 'Un buen promedio puede esconder a un grupo',
        en: 'A good average can hide a group',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Yadira Rugama coordina el Instituto Cerro Claro, una escuela técnica a distancia de Estelí, Nicaragua. Cada semana, un modelo que aprendió de los estudiantes de años anteriores avisa quiénes se están quedando atrás, y una tutora los llama. El instituto y todas sus cifras son inventados.',
            en: 'Yadira Rugama is the academic coordinator of Instituto Cerro Claro, a distance-learning technical school in Estelí, Nicaragua. Every week, a model that learned from past students flags who is falling behind, and a tutor calls them. The school and all its figures are invented.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Al terminar el trimestre, los profesores revisaron los trabajos de los 1,000 estudiantes y anotaron quién se había quedado atrás. El modelo había acertado en 890. Su exactitud (accuracy), la parte de todas las respuestas que son correctas, es del 89%, y Yadira puso ese número en su informe.',
            en: 'At the end of the term, the teachers went through the work of all 1,000 students and wrote down who had fallen behind. The model had been right in 890 cases. Its accuracy (exactitud), the share of all answers that are right, is 89%, and Yadira put that number in her report.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Esa misma semana, una tutora se queja. Pasó tres días llamando a estudiantes de la zona rural que iban bien. «Allá casi no llega internet», le explica. «Descargan las lecciones cuando van al pueblo y estudian sin conexión». El modelo no lo sabe, porque de cada estudiante recibe dos datos: las horas que pasa conectado por semana y las tareas que entrega.',
            en: 'That same week, a tutor complains. She spent three days calling rural students who were doing fine. “There’s hardly any signal out there,” she explains. “They download the lessons when they go into town and study offline.” The model can’t know that, because it gets two facts about each student: the hours they spend online per week and the assignments they hand in.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En el laboratorio, abra el resultado por grupo y compare la ciudad con la zona rural. Después intente que el modelo acierte el 90% o más en los dos grupos. Pruebe primero con más ejemplos rurales en el entrenamiento (training), la etapa en la que el modelo aprende. Si no alcanza, registre también las lecciones descargadas.',
            en: 'In the lab, open the result by group and compare the city with the rural area. Then try to get the model to 90% or more in both groups. Start with more rural examples in the training (entrenamiento), the stage in which the model learns. If that isn’t enough, record the lessons downloaded as well.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'group-balance',
            groups: [
              { es: 'Ciudad', en: 'City' },
              { es: 'Zona rural', en: 'Rural' },
            ],
            classes: [
              { es: 'Se está quedando atrás', en: 'Falling behind' },
              { es: 'Va al día', en: 'Keeping up' },
            ],
            people: { es: 'estudiantes', en: 'students' },
            features: [
              {
                es: 'Horas conectadas por semana',
                en: 'Hours online per week',
              },
              { es: 'Tareas entregadas', en: 'Assignments handed in' },
            ],
            extra: { es: 'Lecciones descargadas', en: 'Lessons downloaded' },
            finding: {
              es: 'Los ejemplos rurales solos no alcanzaban. Faltaba también un dato que describiera cómo estudia quien se conecta poco.',
              en: 'Rural examples alone were not enough. The model also needed a fact that shows how students study when they are rarely online.',
            },
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'El mismo 89%, grupo por grupo',
            en: 'The same 89%, group by group',
          },
          columns: [
            { es: 'Grupo', en: 'Group' },
            { es: 'Aciertos', en: 'Right answers' },
            { es: 'Exactitud', en: 'Accuracy' },
          ],
          rows: [
            [
              { es: 'Ciudad', en: 'City' },
              { es: '837 de 900', en: '837 of 900' },
              { es: '93%', en: '93%' },
            ],
            [
              { es: 'Zona rural', en: 'Rural' },
              { es: '53 de 100', en: '53 of 100' },
              { es: '**53%**', en: '**53%**' },
            ],
            [
              { es: 'Todos', en: 'Everyone' },
              { es: '890 de 1,000', en: '890 of 1,000' },
              { es: '89%', en: '89%' },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Para calcular la exactitud de un grupo, divida sus aciertos entre sus estudiantes: 53 ÷ 100 = 53%. El promedio quedó en 89% porque nueve de cada diez estudiantes son de la ciudad. Separar así un resultado, grupo por grupo, se llama [[subgroup-analysis|análisis de subgrupos]] (subgroup analysis).[^responsible-ai-lens-rairc03-bp02]',
            en: 'To work out a group’s accuracy, divide its right answers by its number of students: 53 ÷ 100 = 53%. The average came out at 89% because nine out of ten students are from the city. Splitting a result this way, group by group, is called [[subgroup-analysis|subgroup analysis]] (análisis de subgrupos).[^responsible-ai-lens-rairc03-bp02]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En los 47 errores de la zona rural pasa lo mismo: el modelo da por atrasado a alguien que va al día. Un error que se repite en contra de un mismo grupo es un **sesgo** (bias). Daña la equidad (fairness), que pide tratar igual de bien a los distintos grupos de personas. Nadie escribió una regla contra la zona rural. El modelo aprendió casi todo de la ciudad, donde conectarse poco suele ser mala señal.',
            en: 'The 47 mistakes in the rural group are all alike: the model says someone is behind when they are keeping up. An error that keeps going against the same group is a **bias** (sesgo). It damages fairness (equidad), which asks for different groups of people to be treated equally well. Nobody wrote a rule against rural students. The model learned almost everything from the city, where spending few hours online is usually a bad sign.',
          },
        },
      ],
    },
    {
      id: 'good-data',
      title: {
        es: 'Cuatro preguntas muestran qué les falta a los datos',
        en: 'Four questions show what the data is missing',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Yadira abre los ejemplos con los que aprendió el modelo. La guía del examen nombra cuatro características de los conjuntos de datos (datasets),[^aif-c01-domain-4] y ella convierte cada una en una pregunta.',
            en: 'Yadira opens the examples the model learned from. The exam guide names four characteristics of datasets (conjuntos de datos),[^aif-c01-domain-4] and she turns each one into a question.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Cuatro preguntas para un conjunto de datos',
            en: 'Four questions to ask about a dataset',
          },
          columns: [
            { es: 'Los datos son…', en: 'The data is…' },
            { es: 'La pregunta', en: 'The question' },
            { es: 'Lo que ve Yadira', en: 'What Yadira sees' },
          ],
          rows: [
            [
              {
                es: '**Inclusivos** (inclusive)',
                en: '**Inclusive** (inclusivos)',
              },
              {
                es: '¿Están todos los grupos a los que afecta el sistema?',
                en: 'Does it include every group the system affects?',
              },
              {
                es: 'No. Este año entraron seis estudiantes sordos, y no hay ejemplos de ninguno',
                en: 'No. Six deaf students joined this year, and none of the examples is from a deaf student',
              },
            ],
            [
              {
                es: '[[diverse-data|Diversos]] (diverse)',
                en: '[[diverse-data|Diverse]] (diversos)',
              },
              {
                es: '¿Hay situaciones variadas dentro de cada grupo?',
                en: 'Are there varied situations inside each group?',
              },
              {
                es: 'Pocas. Casi todos los ejemplos rurales son de un mismo municipio',
                en: 'Not many. Almost all the rural examples come from one municipality',
              },
            ],
            [
              {
                es: '**Seleccionados** (curated)',
                en: '**Curated** (seleccionados)',
              },
              {
                es: '¿Alguien eligió y revisó cada fuente?',
                en: 'Did someone choose and check each source?',
              },
              {
                es: 'A medias. Nadie preguntó si las horas conectadas muestran todo lo que estudia una persona',
                en: 'Partly. Nobody asked whether the hours online show all the studying a person does',
              },
            ],
            [
              {
                es: '[[balanced-dataset|Equilibrados]] (balanced)',
                en: '[[balanced-dataset|Balanced]] (equilibrados)',
              },
              {
                es: '¿Los grupos tienen cantidades parecidas?',
                en: 'Are the groups of similar size?',
              },
              {
                es: 'No. Hay nueve estudiantes de la ciudad por cada uno rural',
                en: 'No. There are nine city students for every rural one',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'La guía en español dice «orígenes de datos seleccionados»',
            en: 'The Spanish exam guide says “orígenes de datos seleccionados”',
          },
          body: {
            es: 'Así traduce curated data sources.[^aif-c01-domain-4-es] Son fuentes de origen conocido, que alguien eligió y revisó.',
            en: 'That is its translation of curated data sources.[^aif-c01-domain-4-es] They are sources of known origin that someone chose and checked.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Uno de cada diez ejemplos es rural, igual que en el instituto. En eso los datos son representativos (representative): se parecen a los casos reales que el modelo va a recibir. Aun así están desequilibrados, porque un grupo es nueve veces más grande que el otro. Un modelo tiende a ajustarse al grupo grande a costa del pequeño.[^clarify-bias-metric-class-imbalance]',
            en: 'One in ten examples is rural, the same as in the school. In that respect the data is representative (representativos): it looks like the real cases the model will get. Even so, it is unbalanced, because one group is nine times the size of the other. A model tends to fit the large group at the expense of the small one.[^clarify-bias-metric-class-imbalance]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Equilibrar los ejemplos ayuda al grupo pequeño y puede costarle al grande. En el laboratorio, con solo dos datos por estudiante, si los ejemplos rurales pasan de 10% a 40%, la zona rural sube de 53% a 84% y la ciudad baja de 93% a 85%.',
            en: 'Balancing the examples helps the small group and can cost the large one. In the lab, with only two facts per student, going from 10% to 40% rural examples takes the rural group from 53% up to 84% and the city from 93% down to 85%.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Una mezcla pareja ayuda a entrenar. Al evaluar, el promedio solo es útil si la mezcla se parece a la realidad. Si no, el modelo puede parecer mejor o peor de lo que es.[^responsible-ai-lens-raidp02-bp01] Además, cada grupo necesita casos suficientes para dar un resultado confiable.[^responsible-ai-lens-raidp03-bp02]',
            en: 'An even mix helps with training. When you evaluate, the average is only useful if the mix looks like reality. If it doesn’t, the model can seem better or worse than it is.[^responsible-ai-lens-raidp02-bp01] Each group also needs enough cases to give a result you can rely on.[^responsible-ai-lens-raidp03-bp02]',
          },
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'Quitar la columna del grupo no quita el sesgo',
            en: 'Removing the group column doesn’t remove the bias',
          },
          body: {
            es: 'Antes de entrenar, el equipo había quitado la columna «zona» para que el modelo tratara igual a todos. Las horas conectadas la delataban. Un dato así es un [[proxy-attribute|atributo sustituto]] (proxy attribute), como el código postal, que puede delatar los ingresos de una persona.[^google-glossary-responsible-ai] Puede ayudar quitar también ese dato[^google-glossary-responsible-ai] o agregar otro que explique mejor el caso, como las lecciones descargadas. Para saber si funcionó, mida cuánto acierta el modelo con cada grupo. Por eso conviene guardar aparte, y con permiso, el grupo de cada persona.',
            en: 'Before training, the team had removed the “area” column so the model would treat everyone alike. The hours online gave it away. A piece of data like that is a [[proxy-attribute|proxy attribute]] (atributo sustituto), like a postal code, which can give away a person’s income.[^google-glossary-responsible-ai] It can help to remove that data as well,[^google-glossary-responsible-ai] or to add something that explains the case better, such as the lessons downloaded. To find out whether it worked, measure how often the model is right for each group. That is why you keep each person’s group in a separate list, with their permission.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-neat-envelopes',
            type: 'single',
            objective: 'describe-data',
            prompt: {
              es: 'Una oficina de correos quiere un modelo que lea direcciones escritas a mano. Reúne 500 sobres de personas jóvenes y 500 de personas mayores, y una empleada revisa de dónde salió cada uno. Los 500 de personas mayores son de un mismo curso de caligrafía. ¿Qué les falta a esos datos?',
              en: 'A post office wants a model that reads handwritten addresses. It collects 500 envelopes from young people and 500 from older people, and an employee checks where each one came from. All 500 from older people come from the same calligraphy class. What is this data missing?',
            },
            options: [
              {
                id: 'diversity',
                text: {
                  es: 'Diversidad: dentro de un grupo, casi todas las letras se parecen.',
                  en: 'Diversity: inside one group, almost all the handwriting is alike.',
                },
                correct: true,
                why: {
                  es: 'Las personas mayores están, pero en una sola situación: escriben con cuidado. El modelo fallará más con quien escribe con prisa o con la mano temblorosa.',
                  en: 'Older people are there, but in a single situation: they write with care. The model will make more mistakes with people who write in a hurry or with a shaky hand.',
                },
              },
              {
                id: 'balance',
                text: {
                  es: 'Equilibrio: un grupo tiene muchos más sobres que el otro.',
                  en: 'Balance: one group has many more envelopes than the other.',
                },
                correct: false,
                why: {
                  es: 'Hay 500 y 500. Tener la misma cantidad no dice nada de lo variados que son los casos.',
                  en: 'There are 500 and 500. Having the same number says nothing about how varied the cases are.',
                },
              },
              {
                id: 'inclusivity',
                text: {
                  es: 'Inclusividad: las personas mayores quedaron fuera de los datos.',
                  en: 'Inclusivity: older people were left out of the data.',
                },
                correct: false,
                why: {
                  es: 'Son la mitad de los sobres. Faltaría inclusividad si no hubiera ninguno de ellas.',
                  en: 'They are half of the envelopes. Inclusivity would be missing if there were none from them.',
                },
              },
              {
                id: 'curation',
                text: {
                  es: 'Selección: nadie sabe de dónde salieron esos sobres.',
                  en: 'Curation: nobody knows where the envelopes came from.',
                },
                correct: false,
                why: {
                  es: 'La empleada revisó el origen de cada uno. Gracias a eso se sabe que los 500 vienen del mismo curso.',
                  en: 'The employee checked the origin of each one. That is how the office knows that all 500 come from the same class.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'look-for-bias',
      title: {
        es: 'Cada forma de revisar encuentra un problema distinto',
        en: 'Each way of checking finds a different problem',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Yadira supo del problema por una queja. Para encontrar el próximo sin esperar otra, hace las tres revisiones que la guía del examen da como ejemplo: la calidad de las etiquetas, las auditorías humanas y el análisis de subgrupos.[^aif-c01-domain-4]',
            en: 'Yadira heard about the problem through a complaint. To find the next one without waiting for another, she carries out the three checks the exam guide gives as examples: label quality, human audits and subgroup analysis.[^aif-c01-domain-4]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Una etiqueta (label) es la respuesta correcta que trae cada ejemplo. Aquí la escribió un profesor: «se está quedando atrás» o «va al día». Para saber si puede confiar en ellas, Yadira pide a dos profesores que etiqueten otra vez, por separado, 60 casos, 30 de cada grupo. Medir cuánto coinciden las personas que etiquetan es una forma de revisar la [[label-quality|calidad de las etiquetas]] (label quality).[^responsible-ai-lens-raidp02-bp03]',
            en: 'A label (etiqueta) is the right answer that comes with each example. Here a teacher wrote it: “falling behind” or “keeping up”. To find out whether she can trust the labels, Yadira asks two teachers, working separately, to label 60 cases again, 30 from each group. Measuring how often different people give the same label is one way to check [[label-quality|label quality]] (calidad de las etiquetas).[^responsible-ai-lens-raidp02-bp03]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Coinciden en 54 y discuten los otros seis. Al final corrigen cuatro de las etiquetas originales, dos de cada grupo, así que las etiquetas no explican la diferencia entre la ciudad y la zona rural. Las etiquetas equivocadas son un problema común: un estudio de 2021 revisó los datos de evaluación de diez conjuntos muy usados y calculó, en promedio, al menos un 3.3% de etiquetas con error.[^label-errors-paper]',
            en: 'They agree on 54 and talk through the other six. In the end they correct four of the original labels, two from each group, so the labels don’t explain the difference between the city and the rural area. Wrong labels are a common problem: a 2021 study checked the test data of ten widely used datasets and estimated that, on average, at least 3.3% of the labels were wrong.[^label-errors-paper]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Después, dos tutoras leen 20 avisos de la zona rural junto con la ficha de cada estudiante y las notas de la llamada. Es una [[human-audit|auditoría humana]] (human audit): varias personas revisan una muestra de las respuestas y juzgan si son correctas y justas.[^what-is-ai-bias] En 11 avisos el estudiante iba al día, y en las notas aparece la misma explicación: descarga las lecciones y estudia sin conexión. Ninguna columna de los datos lo decía.',
            en: 'Then two tutors read 20 of the model’s rural warnings alongside each student’s file and the notes from the call. This is a [[human-audit|human audit]] (auditoría humana): several people review a sample of the answers and judge whether they are right and fair.[^what-is-ai-bias] In 11 of them the student was keeping up, and the notes give the same explanation: they download the lessons and study offline. No column in the data said so.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El análisis de subgrupos también puede cruzar un grupo con otro. En 2018, un estudio probó tres sistemas comerciales que asignaban un género a partir de una foto de la cara. Con mujeres de piel oscura, el error llegó al 34.7%. Con hombres de piel clara, no pasó del 0.8%.[^gender-shades] Una cuenta de todas las mujeres juntas habría mostrado un error menor que ese 34.7%.',
            en: 'Subgroup analysis can also cross one group with another. In 2018, a study tested three commercial systems that assigned a gender from a photo of a face. For darker-skinned women, the error rate went as high as 34.7%. For lighter-skinned men, it never went above 0.8%.[^gender-shades] A count of all women together would have shown a lower rate than that 34.7%.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Qué responde cada revisión y qué deja sin ver',
            en: 'What each check answers and what it leaves unseen',
          },
          columns: [
            { es: 'Revisión', en: 'Check' },
            { es: 'La pregunta que responde', en: 'The question it answers' },
            { es: 'Lo que no ve', en: 'What it doesn’t see' },
          ],
          rows: [
            [
              { es: 'Calidad de las etiquetas', en: 'Label quality' },
              {
                es: '¿Son correctas las respuestas de los ejemplos?',
                en: 'Are the answers in the examples right?',
              },
              {
                es: 'Un dato que nadie registró',
                en: 'A fact nobody recorded',
              },
            ],
            [
              { es: 'Auditoría humana', en: 'Human audit' },
              {
                es: '¿Tiene sentido esta respuesta, con todo lo que se sabe del caso?',
                en: 'Does this answer make sense, given all we know about the case?',
              },
              {
                es: 'Lo que pasa en los casos que no están en la muestra',
                en: 'What happens in the cases outside the sample',
              },
            ],
            [
              { es: 'Análisis de subgrupos', en: 'Subgroup analysis' },
              {
                es: '¿Con quién falla más el modelo?',
                en: 'Who does the model fail more often?',
              },
              { es: 'Por qué falla', en: 'Why it fails' },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'La guía menciona dos cosas más que hay que supervisar: si se puede confiar en el sistema, que es la confiabilidad (trustworthiness), y si lo que dice es cierto, que es la veracidad (truthfulness).[^aif-c01-domain-4] En inglés, la guía también usa veracity, y en español las dos palabras son «veracidad».[^aif-c01-domain-4-es] En un asistente que responde a partir de los documentos que usted le da, las evaluaciones de Amazon Bedrock pueden medir si cada respuesta se apoya en los textos encontrados y si repite estereotipos sobre un grupo de personas.[^knowledge-base-evaluation-metrics] Una auditoría humana también sirve ahí: varias personas comparan una muestra de respuestas con los documentos.',
            en: 'The guide lists two more things to monitor: whether the system can be trusted, which is its trustworthiness (confiabilidad), and whether what it says is true, which is its truthfulness (veracidad).[^aif-c01-domain-4] The guide also uses veracity, and in Spanish both words are “veracidad”.[^aif-c01-domain-4-es] For an assistant that answers from the documents you give it, Amazon Bedrock evaluations can measure whether each answer is supported by the texts it found and whether it repeats stereotypes about a group of people.[^knowledge-base-evaluation-metrics] A human audit helps there too: several people compare a sample of answers with the documents.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Esas evaluaciones no buscan sesgos en un modelo como el de Yadira, que predice a partir de una tabla. Para eso AWS tiene Amazon SageMaker Clarify, pero el 15 de diciembre de 2026 su documentación decía que ya no acepta clientes nuevos. Proponía calcular las medidas directamente, con los aciertos y los errores de cada grupo,[^clarify-availability-change] como hizo Yadira en su tabla.',
            en: 'Those evaluations don’t look for bias in a model like Yadira’s, which predicts from a table. For that, AWS has Amazon SageMaker Clarify, but on December 15, 2026 its documentation said it no longer takes new customers. It suggested working out the measures directly, from the right and wrong answers in each group,[^clarify-availability-change] as Yadira did in her table.',
          },
        },
      ],
    },
    {
      id: 'fix-and-watch',
      title: {
        es: 'Corregir los datos no termina el trabajo',
        en: 'Fixing the data does not finish the job',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Faltaba un dato y faltaban estudiantes. Este es el plan de Yadira:',
            en: 'A fact was missing, and so were some students. This is Yadira’s plan:',
          },
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              es: 'Registra las lecciones que descarga cada estudiante, en la ciudad y en la zona rural.',
              en: 'She records the lessons each student downloads, in the city and in the rural area.',
            },
            {
              es: 'Reúne más casos rurales, ahora de cinco municipios, hasta llegar a uno de cada cuatro ejemplos. Juntar más casos del grupo que tiene pocos es una de las correcciones que propone AWS.[^responsible-ai-lens-raidp03-bp02]',
              en: 'She collects more rural cases, now from five municipalities, until they are one in four examples. Gathering more cases from the group that has few is one of the fixes AWS suggests.[^responsible-ai-lens-raidp03-bp02]',
            },
            {
              es: 'Corrige las cuatro etiquetas, pide a los profesores que revisen las demás y anota a quiénes incluyen los datos y a quiénes no.[^responsible-ai-lens-raidp02-bp01]',
              en: 'She corrects the four labels, asks the teachers to check the rest, and writes down who the data includes and who it doesn’t.[^responsible-ai-lens-raidp02-bp01]',
            },
            {
              es: 'Entrena otra vez y mide cada grupo con estudiantes que el modelo no vio.',
              en: 'She trains again and measures each group on students the model has not seen.',
            },
            {
              es: 'Pone el modelo en uso y mide cada grupo todos los meses.',
              en: 'She puts the model to work and measures each group every month.',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'La zona rural pasa de 53% a 91%, y la ciudad, de 93% a 94%. Yadira mira los dos números, porque una corrección puede crear otro desequilibrio.[^responsible-ai-lens-raidp03-bp02] También mira qué clase de error queda en cada grupo. Con la misma exactitud, en uno pueden sobrar llamadas y en el otro pueden faltar.[^clarify-post-training-bias-metric-ad]',
            en: 'The rural group goes from 53% to 91%, and the city from 93% to 94%. Yadira looks at both numbers, because a fix can create another imbalance.[^responsible-ai-lens-raidp03-bp02] She also looks at what kind of mistake is left in each group. Even at the same accuracy, one group can get calls it doesn’t need while the other goes without calls it needs.[^clarify-post-training-bias-metric-ad]',
          },
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'Más datos iguales repiten el mismo hueco',
            en: 'More of the same data repeats the same gap',
          },
          body: {
            es: 'Con 10,000 estudiantes más y la mezcla del principio, el modelo habría seguido viendo nueve de la ciudad por cada uno rural, y habría seguido sin saber de las descargas. Antes de pedir más datos, pregunte quién falta y qué dato falta.',
            en: 'With 10,000 more students in the original mix, the model would still have seen nine from the city for every rural one, and it still wouldn’t have known about the downloads. Before you ask for more data, ask who is missing and what fact is missing.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Seis meses después, la zona rural baja a 78%, y el promedio apenas se mueve: pasa de 94% a 92%. Un mes malo puede ser casualidad, sobre todo en un grupo pequeño.[^clarify-model-monitor-bias-drift] El mes siguiente sale igual, y Yadira busca la causa. La aplicación de la escuela empezó a descargar sola las lecciones donde internet llega mal, y en la zona rural ese dato ya no distingue a quien estudia.',
            en: 'Six months later, the rural group drops to 78%, and the average hardly moves: it goes from 94% to 92%. One bad month can be chance, especially in a small group.[^clarify-model-monitor-bias-drift] The next month comes out the same, so Yadira looks for the cause. The school’s app has started downloading lessons on its own wherever the signal is weak, so in the rural area that fact no longer shows who is studying.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Cuando los datos reales dejan de parecerse a los que el modelo aprendió, hay deriva (drift), y con ella puede aparecer un sesgo en un modelo que empezó bien.[^clarify-model-monitor-bias-drift] Yadira cambia «lecciones descargadas» por «lecciones abiertas», agrega casos recientes, entrena otra vez y vuelve a medir. Los dos grupos quedan otra vez por encima del 90%.',
            en: 'When real data stops looking like the data the model learned from, there is drift (deriva), and it can bring bias to a model that started out well.[^clarify-model-monitor-bias-drift] Yadira replaces “lessons downloaded” with “lessons opened”, adds recent cases, trains again and measures again. Both groups are back above 90%.',
          },
        },
      ],
    },
    {
      id: 'bias-and-variance',
      title: {
        es: '«Sesgo» tiene otro significado cuando se habla de varianza',
        en: '“Bias” means something else when the subject is variance',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Hasta aquí, «sesgo» quiso decir un error que se repite en contra de un mismo grupo. Al lado de la palabra varianza significa otra cosa. Yadira lo aprende cuando le ofrecen dos modelos para reemplazar el suyo. Uno usa un solo dato, las tareas entregadas, y el otro usa 140, hasta la hora de cada clic. Ella mide los tres con los estudiantes de los que aprendieron y con otros nuevos.',
            en: 'So far, “bias” has meant an error that keeps going against the same group. Paired with the word variance, it has another meaning. Yadira learns this when she is offered two models to replace hers. One uses a single fact, the assignments handed in, and the other uses 140, down to the time of each click. She measures all three on the students they learned from and on new ones.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Exactitud de los tres modelos',
            en: 'Accuracy of the three models',
          },
          columns: [
            { es: 'Modelo', en: 'Model' },
            {
              es: 'Estudiantes del entrenamiento',
              en: 'Students it learned from',
            },
            { es: 'Estudiantes nuevos', en: 'New students' },
          ],
          rows: [
            [
              { es: 'Con 1 dato', en: 'With 1 fact' },
              { es: '72%', en: '72%' },
              { es: '71%', en: '71%' },
            ],
            [
              {
                es: 'El de Yadira, con 3 datos',
                en: 'Yadira’s, with 3 facts',
              },
              { es: '95%', en: '95%' },
              { es: '94%', en: '94%' },
            ],
            [
              { es: 'Con 140 datos', en: 'With 140 facts' },
              { es: '100%', en: '100%' },
              { es: '73%', en: '73%' },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Después entrena cada modelo otra vez, con otros estudiantes de los mismos años. El de un solo dato vuelve a fallar con la misma clase de casos: da por atrasado a quien entrega todo junto a fin de mes. Ese error es su [[statistical-bias|sesgo estadístico]] (statistical bias). El modelo es demasiado simple, y por eso se equivoca en la misma dirección aunque aprenda de otros ejemplos.[^bias-variance]',
            en: 'Then she trains each model again, on other students from the same years. The one with a single fact fails on the same kind of case again: it says anyone who hands everything in together at the end of the month is behind. That error is its [[statistical-bias|statistical bias]] (sesgo estadístico). The model is too simple, so it is wrong in the same direction even when it learns from other examples.[^bias-variance]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El de 140 datos, en cambio, da una respuesta distinta para 34 de cada 100 estudiantes nuevos. Había memorizado los detalles de sus ejemplos, y con otros ejemplos memorizó otros detalles. Cuánto cambian las respuestas de un modelo según los ejemplos de los que aprendió es su [[variance|varianza]] (variance). Un modelo más complejo suele tener menos sesgo estadístico y más varianza, así que quien lo entrena busca un punto medio.[^bias-variance]',
            en: 'The one with 140 facts gives a different answer for 34 out of every 100 new students. It had memorized the details of its examples, and from other examples it memorized other details. How much a model’s answers change depending on the examples it learned from is its [[variance|variance]] (varianza). A more complex model usually has less statistical bias and more variance, so whoever trains one looks for a balance between the two.[^bias-variance]',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Cómo reconocer cada problema',
            en: 'How to recognize each problem',
          },
          columns: [
            { es: 'Señal', en: 'Sign' },
            { es: 'Sesgo estadístico alto', en: 'High statistical bias' },
            { es: 'Varianza alta', en: 'High variance' },
          ],
          rows: [
            [
              { es: 'Con casos conocidos', en: 'On known cases' },
              { es: 'Falla mucho', en: 'Fails a lot' },
              { es: 'Falla poco', en: 'Fails very little' },
            ],
            [
              { es: 'Con casos nuevos', en: 'On new cases' },
              { es: 'Falla más o menos igual', en: 'Fails about as much' },
              { es: 'Falla mucho más', en: 'Fails far more' },
            ],
            [
              { es: 'Cómo se llama', en: 'What it is called' },
              {
                es: 'Infraajuste (underfitting): el modelo es demasiado simple y falla hasta con sus ejemplos[^what-is-overfitting]',
                en: 'Underfitting (infraajuste): the model is too simple and fails even on its examples[^what-is-overfitting]',
              },
              {
                es: 'Sobreajuste (overfitting): el modelo aprende de memoria sus ejemplos y falla con casos nuevos[^what-is-overfitting]',
                en: 'Overfitting (sobreajuste): the model memorizes its examples and fails on new cases[^what-is-overfitting]',
              },
            ],
            [
              { es: 'Qué suele ayudar', en: 'What usually helps' },
              {
                es: 'Un modelo más flexible o datos que expliquen más[^ml-model-fit]',
                en: 'A more flexible model, or facts that explain more[^ml-model-fit]',
              },
              {
                es: 'Más ejemplos o un modelo más simple[^what-is-overfitting]',
                en: 'More examples or a simpler model[^what-is-overfitting]',
              },
            ],
          ],
        },
        {
          kind: 'check',
          question: {
            id: 'check-coffee-shop',
            type: 'single',
            objective: 'link-to-fit',
            prompt: {
              es: 'Una cafetería entrena un modelo que predice qué clientes volverán. Acierta el 99% con los clientes que estudió y el 61% con otros del mismo mes, apartados antes de entrenar. Si lo entrenan con otra parte de los clientes de ese mes, cambia muchas respuestas. ¿Qué le pasa?',
              en: 'A coffee shop trains a model that predicts which customers will come back. It gets 99% of the customers it studied right, and 61% of others from the same month, set aside before training. Trained on another part of that month’s customers, it changes many of its answers. What is wrong with it?',
            },
            options: [
              {
                id: 'high-variance',
                text: {
                  es: 'Varianza alta: se aprendió de memoria sus ejemplos.',
                  en: 'High variance: it learned its examples by heart.',
                },
                correct: true,
                why: {
                  es: 'Las dos señales coinciden: casi no falla con lo que estudió y sus respuestas dependen de qué clientes le tocaron. Es sobreajuste.',
                  en: 'Both signs point the same way: it hardly fails on what it studied, and its answers depend on which customers it happened to get. It is overfitting.',
                },
              },
              {
                id: 'high-statistical-bias',
                text: {
                  es: 'Sesgo estadístico alto: es demasiado simple para estos datos.',
                  en: 'High statistical bias: it is too simple for this data.',
                },
                correct: false,
                why: {
                  es: 'Un modelo demasiado simple también fallaría con los clientes que estudió, y al entrenarlo otra vez repetiría casi los mismos errores.',
                  en: 'A model that is too simple would also fail on the customers it studied, and training it again would repeat almost the same mistakes.',
                },
              },
              {
                id: 'customer-drift',
                text: {
                  es: 'Deriva: los clientes cambiaron después del entrenamiento.',
                  en: 'Drift: the customers changed after the training.',
                },
                correct: false,
                why: {
                  es: 'Todos son del mismo mes. La deriva aparece cuando pasa el tiempo y los casos reales dejan de parecerse a los del entrenamiento.',
                  en: 'They are all from the same month. Drift shows up as time passes and real cases stop looking like the ones in the training.',
                },
              },
              {
                id: 'group-bias',
                text: {
                  es: 'Sesgo contra un grupo: falla siempre con las mismas personas.',
                  en: 'Bias against a group: it always fails the same people.',
                },
                correct: false,
                why: {
                  es: 'Para saberlo habría que medir los aciertos por grupo, y aquí nadie lo hizo. Lo que se ve es que las respuestas cambian según los ejemplos.',
                  en: 'To know that, someone would have to measure the right answers by group, and nobody has. What you can see is that the answers change with the examples.',
                },
              },
            ],
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Los dos problemas causan inexactitud (inaccuracy). Un grupo demográfico (demographic group) reúne a personas que comparten un rasgo, como la edad, el idioma o, aquí, el lugar donde viven. Si tiene pocos ejemplos, corre más riesgo, porque es más fácil que el modelo los memorice y falle con los casos nuevos de ese grupo.[^clarify-bias-metric-class-imbalance]',
            en: 'Both problems cause inaccuracy (inexactitud). A demographic group (grupo demográfico) is made up of people who share a trait, such as age, language or, here, where they live. With few examples it is at greater risk, because it is easier for the model to memorize them and fail on new cases from that group.[^clarify-bias-metric-class-imbalance]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Yadira se queda con su modelo. Su informe ya no empieza con un promedio. Tiene una línea para la ciudad, otra para la zona rural y otra para los estudiantes sordos, que dice «faltan datos»: con seis personas, un solo error mueve el resultado casi 17 puntos. A ellos les escribe una tutora cada semana, sin esperar ningún aviso.',
            en: 'Yadira keeps her own model. Her report no longer opens with an average. It has a line for the city, one for the rural area, and one for the deaf students that says “not enough data”: with six people, a single mistake moves the result by almost 17 points. A tutor writes to them every week, without waiting for a warning.',
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'Un buen promedio puede esconder a un grupo. Divida los aciertos de cada grupo entre sus casos y compare los resultados.',
      en: 'A good average can hide a group. Divide the right answers in each group by its cases, then compare the results.',
    },
    {
      es: 'Datos inclusivos: están todos los grupos. Diversos: hay variedad dentro de cada grupo. Seleccionados: alguien eligió y revisó cada fuente. Equilibrados: los grupos tienen cantidades parecidas.',
      en: 'Inclusive data: every group is there. Diverse: there is variety inside each group. Curated: someone chose and checked each source. Balanced: the groups are of similar size.',
    },
    {
      es: 'Quitar la columna del grupo no quita el sesgo si otro dato la delata. Ese dato es un atributo sustituto.',
      en: 'Removing the group column doesn’t remove the bias if another piece of data gives it away. That piece of data is a proxy attribute.',
    },
    {
      es: 'La calidad de las etiquetas dice si las respuestas de los ejemplos son correctas. La auditoría humana dice si una respuesta tiene sentido. El análisis de subgrupos dice con quién falla más el modelo.',
      en: 'Label quality tells you whether the answers in the examples are right. A human audit tells you whether an answer makes sense. Subgroup analysis tells you who the model fails more often.',
    },
    {
      es: 'Después de una corrección, mida otra vez cada grupo, y siga midiendo con el modelo en uso. El sesgo puede aparecer más tarde.',
      en: 'After a fix, measure each group again, and keep measuring while the model is in use. Bias can appear later.',
    },
    {
      es: 'Sesgo estadístico alto: el modelo es demasiado simple (infraajuste). Varianza alta: el modelo memoriza sus ejemplos (sobreajuste).',
      en: 'High statistical bias: the model is too simple (underfitting). High variance: the model memorizes its examples (overfitting).',
    },
  ],
  terms: [
    {
      id: 'subgroup-analysis',
      term: { es: 'análisis de subgrupos', en: 'subgroup analysis' },
      definition: {
        es: 'Separar un resultado por grupos de personas, o por combinaciones de grupos, para ver con quién falla más el modelo.',
        en: 'Splitting a result by groups of people, or by combinations of groups, to see who the model fails more often.',
      },
    },
    {
      id: 'diverse-data',
      term: { es: 'datos diversos', en: 'diverse data' },
      definition: {
        es: 'Datos con situaciones variadas dentro de cada grupo.',
        en: 'Data with varied situations inside each group.',
      },
    },
    {
      id: 'balanced-dataset',
      term: {
        es: 'conjunto de datos equilibrado',
        en: 'balanced dataset',
      },
      definition: {
        es: 'Conjunto en el que los grupos, o las respuestas posibles, tienen cantidades parecidas de ejemplos.',
        en: 'A dataset in which the groups, or the possible answers, have a similar number of examples.',
      },
    },
    {
      id: 'proxy-attribute',
      term: { es: 'atributo sustituto (proxy)', en: 'proxy attribute' },
      definition: {
        es: 'Dato que delata otro que se quitó, como el barrio en lugar del ingreso.',
        en: 'A piece of data that gives away another one that was removed, such as the neighborhood in place of income.',
      },
    },
    {
      id: 'label-quality',
      term: { es: 'calidad de las etiquetas', en: 'label quality' },
      definition: {
        es: 'Qué tan correctas son las respuestas anotadas en los ejemplos. Se puede revisar con varias personas que etiquetan lo mismo por separado.',
        en: 'How correct the answers that come with the examples are. You can check it by having several people label the same cases separately.',
      },
    },
    {
      id: 'human-audit',
      term: { es: 'auditoría humana', en: 'human audit' },
      definition: {
        es: 'Revisión en la que varias personas leen una muestra de las respuestas de un sistema y juzgan si son correctas y justas.',
        en: 'A review in which several people read a sample of a system’s answers and judge whether they are right and fair.',
      },
    },
    {
      id: 'statistical-bias',
      term: { es: 'sesgo estadístico', en: 'statistical bias' },
      definition: {
        es: 'Error que un modelo demasiado simple repite en la misma dirección, aunque aprenda de otros ejemplos. Es alto cuando hay infraajuste.',
        en: 'The error of a model that is too simple, which is wrong in the same direction even when it learns from other examples. It is high in underfitting.',
      },
    },
    {
      id: 'variance',
      term: { es: 'varianza', en: 'variance' },
      definition: {
        es: 'Cuánto cambian las respuestas de un modelo según los ejemplos de los que aprendió. Es alta cuando hay sobreajuste.',
        en: 'How much a model’s answers change depending on the examples it learned from. It is high in overfitting.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-coast-calls',
      type: 'single',
      objective: 'accuracy-by-group',
      prompt: {
        es: 'Orlando dirige un centro de llamadas donde un sistema escribe lo que dice cada cliente. De 800 llamadas de la capital, escribió bien 760. De 200 llamadas de la costa, 120. El informe dice que acierta el 88%. ¿Cuánto acierta con los clientes de la costa?',
        en: 'Orlando runs a call center where a system writes down what each customer says. Of 800 calls from the capital, it got 760 right. Of 200 calls from the coast, it got 120 right. The report says it is 88% accurate. How accurate is it for customers on the coast?',
      },
      hint: {
        es: 'Use solo las llamadas de la costa: los aciertos y el total.',
        en: 'Use only the calls from the coast: the right ones and the total.',
      },
      options: [
        {
          id: 'own-total',
          text: {
            es: '60%, porque acertó en 120 de sus 200 llamadas',
            en: '60%, because it got 120 of their 200 calls right',
          },
          correct: true,
          why: {
            es: '120 ÷ 200 = 60%. Con la capital acierta el 95%. El 88% queda cerca de la capital porque de ahí vienen ocho de cada diez llamadas.',
            en: '120 ÷ 200 = 60%. For the capital it is 95%. The 88% stays near the capital’s figure because eight out of ten calls come from there.',
          },
        },
        {
          id: 'same-as-average',
          text: {
            es: '88%, porque el promedio vale para todos los clientes',
            en: '88%, because the average holds for every customer',
          },
          correct: false,
          why: {
            es: 'El promedio mezcla a los dos grupos. Aquí está 28 puntos por encima del resultado de la costa.',
            en: 'The average mixes the two groups. Here it is 28 points above the result for the coast.',
          },
        },
        {
          id: 'all-calls',
          text: {
            es: '12%, porque acertó en 120 de las 1,000 llamadas',
            en: '12%, because it got 120 of the 1,000 calls right',
          },
          correct: false,
          why: {
            es: 'Esa cuenta divide los aciertos de la costa entre las llamadas de todos. Para un grupo, use el total de ese grupo.',
            en: 'That divides the coast’s right answers by everyone’s calls. For one group, use the total of that group.',
          },
        },
        {
          id: 'capital-result',
          text: {
            es: '95%, porque el sistema es el mismo para todos',
            en: '95%, because it is the same system for everyone',
          },
          correct: false,
          why: {
            es: 'Ese es el resultado de la capital: 760 ÷ 800. El mismo sistema puede acertar mucho menos con un grupo del que vio pocos ejemplos.',
            en: 'That is the result for the capital: 760 ÷ 800. The same system can be far less accurate for a group it saw few examples of.',
          },
        },
      ],
    },
    {
      id: 'practice-foot-photos',
      type: 'single',
      objective: 'describe-data',
      prompt: {
        es: 'Natalia vende zapatos para toda la familia y entrena un modelo que calcula la talla con una foto del pie. Tiene 1,000 fotos de hombres y 1,000 de mujeres, todos adultos, de pies y lugares muy distintos. Ella misma eligió y revisó cada foto. ¿Qué les falta a sus datos?',
        en: 'Natalia sells shoes for the whole family and is training a model that works out the size from a photo of the foot. She has 1,000 photos of men and 1,000 of women, all adults, with very different feet and settings. She chose and checked each photo herself. What is her data missing?',
      },
      hint: {
        es: 'Piense en quién va a usar el modelo y busque a esa persona en los datos.',
        en: 'Think about who is going to use the model and look for them in the data.',
      },
      options: [
        {
          id: 'children-missing',
          text: {
            es: 'Inclusividad: ninguna de las 2,000 fotos es de niños.',
            en: 'Inclusivity: none of the 2,000 photos are of children.',
          },
          correct: true,
          why: {
            es: 'Natalia también les vende a ellos. Un grupo entero que falta no se nota al medir con fotos de adultos, porque nadie cuenta sus errores.',
            en: 'Natalia sells to them too. A whole missing group doesn’t show when you measure on photos of adults, because nobody counts its mistakes.',
          },
        },
        {
          id: 'uneven-sexes',
          text: {
            es: 'Equilibrio: hay más fotos de un sexo que del otro.',
            en: 'Balance: there are more photos of one sex than the other.',
          },
          correct: false,
          why: {
            es: 'Hay 1,000 de cada uno. Los datos están equilibrados entre los dos grupos que incluyen.',
            en: 'There are 1,000 of each. The data is balanced between the two groups it includes.',
          },
        },
        {
          id: 'alike-photos',
          text: {
            es: 'Diversidad: las fotos de cada grupo son casi iguales.',
            en: 'Diversity: the photos in each group are almost alike.',
          },
          correct: false,
          why: {
            es: 'Son de pies y lugares muy distintos. Dentro de los dos grupos que tiene, hay variedad.',
            en: 'They show very different feet and settings. There is variety inside the two groups she has.',
          },
        },
        {
          id: 'unknown-source',
          text: {
            es: 'Selección: nadie revisó las fotos ni su origen.',
            en: 'Curation: nobody checked the photos or their origin.',
          },
          correct: false,
          why: {
            es: 'Natalia las eligió y las revisó una por una. Se puede cuidar mucho la fuente y olvidar a un grupo.',
            en: 'Natalia chose and checked them one by one. You can take great care of the source and still forget a group.',
          },
        },
      ],
    },
    {
      id: 'practice-comment-labels',
      type: 'single',
      objective: 'choose-review',
      prompt: {
        es: 'Una revista quiere un modelo que separe los comentarios ofensivos de los demás. Una sola persona etiquetó 4,000 comentarios. Antes de entrenar, Marcos quiere saber si puede confiar en esas etiquetas. ¿Qué le conviene hacer?',
        en: 'A magazine wants a model that separates offensive comments from the rest. A single person labeled 4,000 comments. Before training, Marcos wants to know whether he can trust those labels. What should he do?',
      },
      hint: {
        es: 'Para saber si una respuesta es dudosa, ayuda compararla con otra del mismo caso.',
        en: 'To find out whether an answer is doubtful, it helps to compare it with another one for the same case.',
      },
      options: [
        {
          id: 'label-again',
          text: {
            es: 'Pedir a otras dos personas que etiqueten una parte y medir cuánto coinciden',
            en: 'Ask two other people to label some of them and measure how often they agree',
          },
          correct: true,
          why: {
            es: 'Los desacuerdos muestran las etiquetas dudosas y también las instrucciones poco claras. Con más personas las etiquetas pueden mejorar, y el trabajo cuesta más.[^sms-annotation-consolidation]',
            en: 'The disagreements point to doubtful labels and to unclear instructions too. More people can make the labels better, and they cost more.[^sms-annotation-consolidation]',
          },
        },
        {
          id: 'train-and-compare',
          text: {
            es: 'Entrenar con los 4,000 comentarios y contar cuántos de esos mismos acierta',
            en: 'Train on the 4,000 comments and count how many of those same ones it gets right',
          },
          correct: false,
          why: {
            es: 'Esa cuenta usa las etiquetas como si fueran correctas. Si una está mal y el modelo la repite, cuenta como acierto.',
            en: 'That count treats the labels as if they were right. If one is wrong and the model repeats it, it counts as a right answer.',
          },
        },
        {
          id: 'same-person-more',
          text: {
            es: 'Pedir a la misma persona que etiquete otros 4,000 comentarios y entrenar con todos',
            en: 'Ask the same person to label another 4,000 comments and train on all of them',
          },
          correct: false,
          why: {
            es: 'Si esa persona toma las bromas por ofensas, habrá el doble de ejemplos con la misma confusión.',
            en: 'If that person takes jokes for insults, there will be twice as many examples with the same confusion.',
          },
        },
        {
          id: 'compare-readers',
          text: {
            es: 'Comparar cuánto acierta el modelo con lectores jóvenes y con lectores mayores',
            en: 'Compare how accurate the model is for younger readers and for older readers',
          },
          correct: false,
          why: {
            es: 'Eso es un análisis de subgrupos. Necesita un modelo entrenado y unas etiquetas en las que ya se confía.',
            en: 'That is subgroup analysis. It needs a trained model, and labels you already trust.',
          },
        },
      ],
    },
    {
      id: 'practice-beehives',
      type: 'single',
      objective: 'link-to-fit',
      prompt: {
        es: 'Lidia cría abejas. Su modelo calcula cuántos kilos de miel dará cada colmena, y lo único que recibe es la edad de la colmena. Con colmenas de unos 40 kilos, se equivoca en 14 con las que estudió y en 15 con las nuevas. Entrenado con otras colmenas de la misma cosecha, comete casi los mismos errores. ¿Qué le pasa?',
        en: 'Lidia keeps bees. Her model works out how many kilos of honey each hive will give, and all it gets is the age of the hive. On hives that give about 40 kilos, it is off by 14 on the ones it studied and by 15 on new ones. Trained on other hives from the same harvest, it makes almost the same mistakes. What is wrong with it?',
      },
      hint: {
        es: 'Compare el error con lo que da una colmena y mire si cambia al entrenar otra vez.',
        en: 'Compare the error with what a hive gives, and see whether it changes when the model is trained again.',
      },
      options: [
        {
          id: 'too-simple',
          text: {
            es: 'Tiene un sesgo estadístico alto: es demasiado simple.',
            en: 'It has high statistical bias: it is too simple.',
          },
          correct: true,
          why: {
            es: 'La edad no dice nada de las flores que hay cerca ni de la lluvia. Aprenda de las colmenas que aprenda, le falta lo mismo. Es infraajuste.',
            en: 'Age says nothing about the flowers nearby or the rain. Whichever hives it learns from, it lacks the same thing. It is underfitting.',
          },
        },
        {
          id: 'memorized-hives',
          text: {
            es: 'Tiene una varianza alta: memorizó las colmenas que estudió.',
            en: 'It has high variance: it memorized the hives it studied.',
          },
          correct: false,
          why: {
            es: 'Si las hubiera memorizado, casi no fallaría con ellas, y sus errores cambiarían mucho al entrenarlo con otras.',
            en: 'If it had memorized them, it would almost never be wrong about them, and its mistakes would change a lot when trained on others.',
          },
        },
        {
          id: 'looks-fine',
          text: {
            es: 'Nada: falla casi lo mismo con colmenas conocidas y nuevas.',
            en: 'Nothing: it misses by about the same on known and new hives.',
          },
          correct: false,
          why: {
            es: 'Los dos errores se parecen, y los dos son grandes: más de un tercio de lo que da una colmena. Un buen ajuste tiene errores parecidos y bajos.',
            en: 'The two errors are similar, and both are large: more than a third of what a hive gives. A good fit has errors that are similar and low.',
          },
        },
        {
          id: 'hives-changed',
          text: {
            es: 'Tiene deriva: las colmenas cambiaron con el tiempo.',
            en: 'It has drift: the hives have changed over time.',
          },
          correct: false,
          why: {
            es: 'Con deriva, acertaría con las colmenas que estudió y empezaría a fallar después. Este falla también con las que estudió.',
            en: 'With drift, it would do well on the hives it studied and start to fail later. This one fails on the ones it studied too.',
          },
        },
      ],
    },
    {
      id: 'practice-wheelchair-trips',
      type: 'single',
      objective: 'fix-a-group',
      prompt: {
        es: 'Un servicio de transporte usa un modelo que calcula a qué hora llegará cada pasajero. Aprendió de 3,000 viajes, y en solo 30 el pasajero usaba silla de ruedas. En general acierta el 92% de las veces, y con ellos, el 55%. ¿Qué plan puede corregirlo y además comprobarlo?',
        en: 'A ride service uses a model that works out when each passenger will arrive. It learned from 3,000 trips, and in only 30 of them did the passenger use a wheelchair. It is right 92% of the time overall, and 55% of the time for them. Which plan can both fix this and check the fix?',
      },
      hint: {
        es: 'Busque un plan que agregue lo que falta y que mida a quienes salían perjudicados.',
        en: 'Look for a plan that adds what is missing and measures the people who were badly served.',
      },
      options: [
        {
          id: 'more-varied-trips',
          text: {
            es: 'Reunir más viajes con silla de ruedas, en otras zonas y horas, y medir cada grupo',
            en: 'Gather more wheelchair trips, from other areas and times, and measure each group',
          },
          correct: true,
          why: {
            es: 'Los viajes nuevos muestran lo que casi no había visto, como el tiempo para subir y bajar. Medir los dos grupos dice si mejoró uno sin empeorar el otro.',
            en: 'The new trips show what it had hardly seen, such as the time to get on and off. Measuring both groups shows whether one improved without the other getting worse.',
          },
        },
        {
          id: 'more-of-the-same',
          text: {
            es: 'Reunir 3,000 viajes más con la misma mezcla y medir otra vez el promedio de todos',
            en: 'Gather 3,000 more trips with the same mix and measure the average for everyone again',
          },
          correct: false,
          why: {
            es: 'Llegarían unos 30 viajes con silla de ruedas, muy pocos. Y el promedio casi no los nota: son uno de cada cien.',
            en: 'That would add only about 30 trips by wheelchair users, which is very few. And the average hardly notices them: they make one trip in a hundred.',
          },
        },
        {
          id: 'drop-the-column',
          text: {
            es: 'Quitar el dato de la silla de ruedas y comprobar que el promedio no baje del 92%',
            en: 'Remove the wheelchair information and check that the average doesn’t fall below 92%',
          },
          correct: false,
          why: {
            es: 'Sin ese dato, el modelo no puede calcular el tiempo extra, y nadie podría medir cómo le va a ese grupo.',
            en: 'Without it, the model can’t allow for the extra time, and nobody could measure how that group is doing.',
          },
        },
        {
          id: 'repeat-the-thirty',
          text: {
            es: 'Repasar esos 30 viajes hasta que el modelo los acierte todos y darlo por corregido',
            en: 'Go over those 30 trips until the model gets them all right and call it fixed',
          },
          correct: false,
          why: {
            es: 'Con tan pocos casos, acertar los 30 puede ser memoria. Hay que medir con viajes que el modelo no vio.',
            en: 'With so few cases, getting all 30 right may be memory. You have to measure on trips the model has not seen.',
          },
        },
      ],
    },
    {
      id: 'practice-older-shoppers',
      type: 'multiple',
      objective: 'choose-review',
      prompt: {
        es: 'El asistente de chat de una cadena de mueblerías acierta el 90% de las respuestas. Natalia sospecha que a los clientes mayores les responde peor. ¿Qué dos revisiones pueden mostrar si tiene razón? Elija dos.',
        en: 'The chat assistant of a chain of furniture stores gets 90% of its answers right. Natalia suspects that it gives older customers worse answers. Which two checks can show whether she is right? Choose two.',
      },
      hint: {
        es: 'Descarte las que vuelven a mezclar a todos los clientes.',
        en: 'Rule out the ones that mix all the customers together again.',
      },
      options: [
        {
          id: 'by-age',
          text: {
            es: 'Calcular los aciertos por grupo de edad y compararlos',
            en: 'Working out the share of right answers for each age group and comparing them',
          },
          correct: true,
          why: {
            es: 'Es un análisis de subgrupos. Dice si hay diferencia y de qué tamaño es.',
            en: 'This is subgroup analysis. It shows whether there is a difference and how big it is.',
          },
        },
        {
          id: 'read-a-sample',
          text: {
            es: 'Leer entre varias personas una muestra de chats con clientes mayores y otra con jóvenes',
            en: 'Having several people read a sample of chats with older customers and another with younger ones',
          },
          correct: true,
          why: {
            es: 'Es una auditoría humana. Puede mostrar algo que el porcentaje no cuenta, como respuestas correctas llenas de palabras que el cliente no entiende.',
            en: 'This is a human audit. It can show something the percentage misses, such as right answers full of words the customer doesn’t understand.',
          },
        },
        {
          id: 'bigger-average',
          text: {
            es: 'Medir los aciertos de todos con el doble de conversaciones',
            en: 'Measuring everyone’s share of right answers on twice as many conversations',
          },
          correct: false,
          why: {
            es: 'Saldría un promedio más estable, y la diferencia entre edades seguiría escondida en él.',
            en: 'The average would be steadier, and the difference between ages would still be hidden in it.',
          },
        },
        {
          id: 'known-questions',
          text: {
            es: 'Ver cuánto acierta con las preguntas que ya había estudiado',
            en: 'Seeing how it does on the questions it had already studied',
          },
          correct: false,
          why: {
            es: 'Eso mide lo que recuerda de su entrenamiento. No dice nada de la edad de quien pregunta.',
            en: 'That measures what it remembers from training. It says nothing about the age of the person asking.',
          },
        },
        {
          id: 'hide-the-age',
          text: {
            es: 'Dejar de darle al asistente la edad de cada cliente',
            en: 'No longer giving the assistant each customer’s age',
          },
          correct: false,
          why: {
            es: 'Es un cambio y no una revisión. Además, la forma de escribir o los productos que pide pueden delatar la edad.',
            en: 'That is a change, not a check. And the way a customer writes, or the products they ask for, can give away their age.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-eye-photos',
      type: 'single',
      objective: 'accuracy-by-group',
      prompt: {
        es: 'Una clínica prueba un modelo que busca lesiones en fotos de la retina. De 1,800 fotos de adultos, acertó en 1,710. De 200 fotos de niños, en 130. El proveedor anuncia una exactitud del 92%. ¿Qué debería saber la doctora que atiende a los niños?',
        en: 'A clinic tests a model that looks for damage in photos of the retina. Of 1,800 photos of adults, it got 1,710 right. Of 200 photos of children, it got 130 right. The vendor advertises an accuracy of 92%. What should the doctor who sees the children know?',
      },
      options: [
        {
          id: 'own-figure',
          text: {
            es: 'Con niños acierta el 65%, y el 92% describe sobre todo a los adultos.',
            en: 'It is right for 65% of children, and the 92% mostly describes adults.',
          },
          correct: true,
          why: {
            es: '130 ÷ 200 = 65%, contra 1,710 ÷ 1,800 = 95%. Nueve de cada diez fotos son de adultos, y por eso el promedio se parece al de ellos.',
            en: '130 ÷ 200 = 65%, against 1,710 ÷ 1,800 = 95%. Nine out of ten photos are of adults, which is why the average looks like theirs.',
          },
        },
        {
          id: 'already-included',
          text: {
            es: 'Con niños acierta el 92%, porque el promedio ya incluye sus fotos.',
            en: 'It is right for 92% of children, because the average includes them.',
          },
          correct: false,
          why: {
            es: 'Las incluye, pero pesan poco: son 200 de 2,000. Un grupo puede estar dentro del promedio y muy lejos de él.',
            en: 'It includes them, but they carry little weight: 200 out of 2,000. A group can be inside the average and far away from it.',
          },
        },
        {
          id: 'made-up-for',
          text: {
            es: 'Con niños acierta el 65%, pero el 95% de los adultos compensa esa diferencia.',
            en: 'It is right for 65% of children, but the 95% for adults makes up for the difference.',
          },
          correct: false,
          why: {
            es: 'La compensación existe solo en la cuenta. A un niño con una lesión que nadie vio no le sirven los aciertos de otros.',
            en: 'The difference is made up only in the arithmetic. Being right about other people doesn’t help a child whose eye damage nobody saw.',
          },
        },
        {
          id: 'share-of-total',
          text: {
            es: 'Con niños acierta el 6.5%, porque son 130 aciertos entre 2,000 fotos.',
            en: 'It is right for 6.5% of children, because that is 130 right answers out of 2,000 photos.',
          },
          correct: false,
          why: {
            es: 'Ese es el peso de sus aciertos en el total. Para saber cómo le va a un grupo, divida entre los casos de ese grupo, que son 200.',
            en: 'That is how much their right answers weigh in the total. To know how a group is doing, divide by the cases in that group, which are 200.',
          },
        },
      ],
    },
    {
      id: 'quiz-equal-halves',
      type: 'single',
      objective: 'describe-data',
      prompt: {
        es: 'En la tienda de Lidia, ocho de cada diez clientes son jóvenes y dos son mayores. Para entrenar un modelo que recomienda productos, ella reúne datos de 500 clientes jóvenes y de 500 mayores. ¿Cómo son esos datos?',
        en: 'In Lidia’s store, eight out of ten customers are young and two are older. To train a model that recommends products, she collects data from 500 young customers and 500 older ones. How would you describe that data?',
      },
      options: [
        {
          id: 'balanced-not-real',
          text: {
            es: 'Equilibrados, aunque su mezcla es distinta de la que hay en la tienda.',
            en: 'Balanced, although the mix is different from the one in the store.',
          },
          correct: true,
          why: {
            es: 'La mitad de cada uno ayuda a que el modelo aprenda también de los mayores. Para saber cuánto acierta en total, Lidia necesita otros datos, con la mezcla de todos los días.',
            en: 'An even split helps the model learn from older customers too. To know how accurate it is overall, Lidia needs other data, with the everyday mix.',
          },
        },
        {
          id: 'equal-is-real',
          text: {
            es: 'Representativos, porque los dos grupos tienen la misma cantidad de clientes.',
            en: 'Representative, because both groups have the same number of customers.',
          },
          correct: false,
          why: {
            es: 'Para representar a la tienda en esa proporción, harían falta 800 jóvenes y 200 mayores. Partes iguales es lo que define el equilibrio.',
            en: 'To represent the store in that proportion, she would need 800 young customers and 200 older ones. Equal parts is what balance means.',
          },
        },
        {
          id: 'uneven-store',
          text: {
            es: 'Desequilibrados, porque en la tienda hay menos clientes mayores que jóvenes.',
            en: 'Unbalanced, because the store has fewer older customers than young ones.',
          },
          correct: false,
          why: {
            es: 'El equilibrio se mira en el conjunto de datos. La tienda es desigual, y Lidia reunió 500 y 500.',
            en: 'Balance is about the dataset. The store is uneven, and Lidia collected 500 and 500.',
          },
        },
        {
          id: 'two-groups-only',
          text: {
            es: 'Poco diversos, porque en los datos hay solo dos grupos de clientes.',
            en: 'Not very diverse, because the data has only two customer groups.',
          },
          correct: false,
          why: {
            es: 'La diversidad mira cuánto varían los casos dentro de cada grupo. Con dos grupos puede haber mucha o poca, y aquí no se dice.',
            en: 'Diversity is about how much the cases vary inside each group. Two groups can have a lot or a little, and here we aren’t told.',
          },
        },
      ],
    },
    {
      id: 'quiz-spoken-orders',
      type: 'multiple',
      objective: 'describe-data',
      prompt: {
        es: 'Un restaurante quiere un modelo que entienda los pedidos hablados de sus clientes. Orlando revisa las grabaciones con las que lo va a entrenar. ¿Qué dos hallazgos muestran que falta diversidad dentro de un grupo? Elija dos.',
        en: 'A restaurant wants a model that understands its customers’ spoken orders. Orlando checks the recordings he is going to train it on. Which two findings show a lack of diversity inside a group? Choose two.',
      },
      options: [
        {
          id: 'silent-room',
          text: {
            es: 'Las personas mayores hablaron todas en una misma sala en silencio.',
            en: 'The older people all spoke in the same silent room.',
          },
          correct: true,
          why: {
            es: 'El grupo está, pero en una sola situación. En el restaurante habrá platos, música y otras voces.',
            en: 'The group is there, but in a single situation. In the restaurant there will be dishes, music and other voices.',
          },
        },
        {
          id: 'one-office',
          text: {
            es: 'Las voces de mujeres son todas de empleadas de una misma oficina.',
            en: 'The women’s voices all belong to employees of the same office.',
          },
          correct: true,
          why: {
            es: 'Muchas tendrán edades y acentos parecidos. El número de grabaciones puede ser alto y la variedad, baja.',
            en: 'Many will be of similar age and have similar accents. The number of recordings can be high and the variety low.',
          },
        },
        {
          id: 'nine-to-one',
          text: {
            es: 'Hay nueve grabaciones de hombres por cada una de mujeres.',
            en: 'There are nine recordings of men for every one of women.',
          },
          correct: false,
          why: {
            es: 'Eso es un desequilibrio entre grupos. Dice cuántos casos hay de cada uno, y no cuánto varían.',
            en: 'That is an imbalance between groups. It says how many cases there are of each, not how much they vary.',
          },
        },
        {
          id: 'no-children',
          text: {
            es: 'No hay grabaciones de niños, que también van a pedir comida.',
            en: 'There are no recordings of children, who will order food too.',
          },
          correct: false,
          why: {
            es: 'Ahí falta un grupo completo. Es un problema de inclusividad.',
            en: 'A whole group is missing there. It is a problem of inclusivity.',
          },
        },
        {
          id: 'lost-origin',
          text: {
            es: 'De 300 grabaciones no se sabe quién las hizo ni para qué.',
            en: 'For 300 recordings, nobody knows who made them or what for.',
          },
          correct: false,
          why: {
            es: 'Es una fuente que nadie seleccionó ni revisó. Además de traer errores, puede haber voces grabadas sin permiso.',
            en: 'It is a source nobody chose or checked. Besides bringing in errors, it may hold voices recorded without permission.',
          },
        },
      ],
    },
    {
      id: 'quiz-odd-notices',
      type: 'single',
      objective: 'choose-review',
      prompt: {
        es: 'Una oficina de becas usa un modelo que avisa a las familias cuando su solicitud está incompleta. Acierta el 91% tanto con las familias de la ciudad como con las del campo. Aun así, varias dicen que el aviso que recibieron no tiene sentido. Natalia quiere entender qué pasó en esos casos. ¿Qué revisión le sirve más?',
        en: 'A scholarship office uses a model that tells families when their application is incomplete. It is right 91% of the time for city families and for country families alike. Even so, several say the notice they got makes no sense. Natalia wants to understand what happened in those cases. Which check helps her most?',
      },
      options: [
        {
          id: 'read-notices',
          text: {
            es: 'Una auditoría humana: leer esos avisos junto con la solicitud de cada familia',
            en: 'A human audit: reading those notices alongside each family’s application',
          },
          correct: true,
          why: {
            es: 'Quien lee el caso completo puede ver, por ejemplo, que el documento sí estaba, escaneado al revés. Un porcentaje no cuenta eso.',
            en: 'Someone who reads the whole case may see, for example, that the document was there, scanned upside down. A percentage doesn’t tell you that.',
          },
        },
        {
          id: 'city-country-again',
          text: {
            es: 'Un análisis de subgrupos: contar otra vez los avisos correctos de cada zona',
            en: 'A subgroup analysis: counting the right notices in each area once more',
          },
          correct: false,
          why: {
            es: 'Esa cuenta ya está hecha y dio igual en los dos grupos. Dice con quién falla más el modelo, y Natalia pregunta por qué falla.',
            en: 'That has been done, and the result was the same for both. It says who the model fails more often, and Natalia is asking why it fails.',
          },
        },
        {
          id: 'label-agreement',
          text: {
            es: 'Una revisión de etiquetas: medir cuánto coinciden quienes etiquetaron las solicitudes',
            en: 'A label check: measuring how often the people who labeled the applications agree',
          },
          correct: false,
          why: {
            es: 'Eso revisa los ejemplos con los que aprendió el modelo. Puede hacer falta después, si al leer los avisos aparece un error que viene de ahí.',
            en: 'That checks the examples the model learned from. It may be needed later, if reading the notices turns up a mistake that comes from there.',
          },
        },
        {
          id: 'single-figure',
          text: {
            es: 'Una medición nueva: calcular los aciertos con el doble de solicitudes',
            en: 'A new measurement: working out the accuracy on twice as many applications',
          },
          correct: false,
          why: {
            es: 'El 91% quedaría más firme, y seguiría sin decir nada de lo que tienen en común los avisos equivocados.',
            en: 'The 91% would be on firmer ground, and it still wouldn’t say what the wrong notices have in common.',
          },
        },
      ],
    },
    {
      id: 'quiz-crossed-groups',
      type: 'single',
      objective: 'choose-review',
      prompt: {
        es: 'Una aplicación de salud entiende preguntas habladas. Por edad, acierta el 90% con jóvenes y el 88% con mayores. Por idioma, el 90% en español y el 87% en quechua. Aun así, casi todas las quejas vienen de personas mayores que hablan quechua. ¿Qué conviene medir ahora?',
        en: 'A health app understands spoken questions. By age, it is right 90% of the time for younger people and 88% for older people. By language, 90% in Spanish and 87% in Quechua. Even so, almost all the complaints come from older people who speak Quechua. What should the team measure now?',
      },
      options: [
        {
          id: 'crossed',
          text: {
            es: 'Los aciertos con ese grupo por separado, al cruzar la edad con el idioma',
            en: 'The right answers for that group on its own, crossing age with language',
          },
          correct: true,
          why: {
            es: 'Cada cifra mezcla a ese grupo con otro. Si son pocos dentro de cada cuenta, un resultado muy malo casi no se nota ni por edad ni por idioma.',
            en: 'Each figure mixes that group with another. If they are few in each count, a very poor result hardly shows by age or by language.',
          },
        },
        {
          id: 'four-in-one',
          text: {
            es: 'El promedio de las cuatro cifras, para tener un solo resultado por mes',
            en: 'The average of the four figures, to have a single result each month',
          },
          correct: false,
          why: {
            es: 'Un promedio mezcla todavía más a ese grupo con los demás. Va en la dirección contraria.',
            en: 'An average mixes that group with the others even more. It goes in the opposite direction.',
          },
        },
        {
          id: 'more-older-people',
          text: {
            es: 'Los aciertos con las personas mayores otra vez, con el doble de personas',
            en: 'The right answers for older people again, with twice as many of them',
          },
          correct: false,
          why: {
            es: 'La cifra de las personas mayores seguiría mezclando a quienes hablan español y a quienes hablan quechua.',
            en: 'The figure for older people would still mix those who speak Spanish with those who speak Quechua.',
          },
        },
        {
          id: 'complaints-count',
          text: {
            es: 'El número de quejas de ese grupo, para comparar este mes con el anterior',
            en: 'The number of complaints from that group, to compare this month with the last',
          },
          correct: false,
          why: {
            es: 'Dice si hay más o menos quejas. No dice cuánto falla la aplicación con ese grupo, y muchas personas no se quejan.',
            en: 'It says whether there are more or fewer complaints. It doesn’t say how often the app fails that group, and many people never complain.',
          },
        },
      ],
    },
    {
      id: 'quiz-graduation-year',
      type: 'single',
      objective: 'fix-a-group',
      prompt: {
        es: 'Un modelo elige a quién entrevistar, y casi nunca elegía a mayores de 50. La empresa quitó la columna «edad» y lo entrenó de nuevo. El modelo todavía recibe el año en que cada persona se graduó, y sigue sin elegir a casi nadie de esa edad. ¿Qué conviene hacer?',
        en: 'A model chooses who to interview, and it hardly ever picked anyone over 50. The company removed the “age” column and trained it again. The model still gets the year each person graduated, and it still picks almost nobody of that age. What should the company do?',
      },
      options: [
        {
          id: 'remove-proxies',
          text: {
            es: 'Quitar también los datos que delatan la edad y medir el resultado por edad',
            en: 'Also remove the data that gives age away, and measure the result by age',
          },
          correct: true,
          why: {
            es: 'El año de graduación es un atributo sustituto. Para saber si la corrección sirve, hace falta conocer la edad, guardada aparte del modelo.',
            en: 'The graduation year is a proxy attribute. To know whether the fix works, someone has to know the ages, kept apart from the model.',
          },
        },
        {
          id: 'column-is-enough',
          text: {
            es: 'Dar por corregido el sesgo, porque el modelo ya no recibe la edad',
            en: 'Call the bias fixed, because the model no longer gets the age',
          },
          correct: false,
          why: {
            es: 'El resultado es el mismo que antes. Que una columna falte no prueba que el modelo trate igual a todos.',
            en: 'The result is the same as before. A missing column doesn’t prove that the model treats everyone alike.',
          },
        },
        {
          id: 'erase-every-age',
          text: {
            es: 'Borrar la edad de todos sus archivos, también del que sirve para medir',
            en: 'Delete age from all its files, including the one used for measuring',
          },
          correct: false,
          why: {
            es: 'Así nadie podría comparar los resultados por edad. El sesgo seguiría, y además quedaría escondido.',
            en: 'Then nobody could compare results by age. The bias would continue, and it would be hidden too.',
          },
        },
        {
          id: 'same-data-longer',
          text: {
            es: 'Entrenarlo más tiempo con los mismos datos, hasta que cambie de criterio',
            en: 'Train it for longer on the same data, until it changes its mind',
          },
          correct: false,
          why: {
            es: 'Los datos repiten a quién se entrevistó en el pasado. Con más entrenamiento, el modelo aprende mejor ese mismo patrón.',
            en: 'The data repeats who was interviewed in the past. With more training, the model learns that same pattern better.',
          },
        },
      ],
    },
    {
      id: 'quiz-new-invoices',
      type: 'single',
      objective: 'fix-a-group',
      prompt: {
        es: 'Un modelo que detecta facturas duplicadas empezó acertando el 93% con empresas grandes y el 92% con pequeñas. Ocho meses después, con las pequeñas lleva tres meses seguidos en 74%. Nadie tocó el modelo, pero hace tres meses las empresas pequeñas cambiaron el formato de sus facturas. ¿Qué plan conviene?',
        en: 'A model that spots duplicate invoices started out right 93% of the time for large companies and 92% for small ones. Eight months later, it has been at 74% for small companies three months in a row. Nobody touched the model, but three months ago the small companies changed the format of their invoices. Which plan makes sense?',
      },
      options: [
        {
          id: 'recent-and-measure',
          text: {
            es: 'Agregar facturas del formato nuevo, entrenar otra vez y medir los dos grupos',
            en: 'Add invoices in the new format, train again and measure both groups',
          },
          correct: true,
          why: {
            es: 'Hubo deriva en un solo grupo. Los ejemplos recientes muestran el cambio, y medir los dos grupos comprueba que las grandes no salieron perdiendo.',
            en: 'There was drift in one group only. The recent examples show the change, and measuring both groups checks that the large companies didn’t lose out.',
          },
        },
        {
          id: 'wait-and-see',
          text: {
            es: 'Esperar unos meses más, porque el modelo empezó parejo con los dos grupos',
            en: 'Wait a few more months, because the model started out even for both groups',
          },
          correct: false,
          why: {
            es: 'Un modelo no aprende por su cuenta el formato nuevo. Empezar parejo no protege de lo que cambia después.',
            en: 'A model doesn’t learn the new format by itself. Starting out even is no protection against what changes later.',
          },
        },
        {
          id: 'older-invoices',
          text: {
            es: 'Agregar más facturas del año pasado, entrenar otra vez y medir el promedio',
            en: 'Add more invoices from last year, train again and measure the average',
          },
          correct: false,
          why: {
            es: 'Las del año pasado tienen el formato viejo, así que repiten lo que el modelo ya sabe. Y el promedio puede tapar a las pequeñas.',
            en: 'Last year’s have the old format, so they repeat what the model already knows. And the average can cover up the small companies.',
          },
        },
        {
          id: 'average-only',
          text: {
            es: 'Dejar el modelo como está y medir solo el promedio, que cambia menos',
            en: 'Leave the model as it is and measure only the average, which moves less',
          },
          correct: false,
          why: {
            es: 'El promedio se mueve menos porque mezcla a los dos grupos. Mirar solo esa cifra deja a las pequeñas con el mismo problema.',
            en: 'The average moves less because it mixes both groups. Looking only at that figure leaves small companies with the same problem.',
          },
        },
      ],
    },
    {
      id: 'quiz-two-house-prices',
      type: 'single',
      objective: 'link-to-fit',
      prompt: {
        es: 'Una inmobiliaria entrena dos veces el mismo tipo de modelo, cada vez con 50 ventas distintas del mismo barrio y del mismo mes. Los dos casi no fallan con las ventas que estudiaron. Para una misma casa, uno calcula 80,000 dólares y el otro, 140,000. ¿Qué muestra esa diferencia?',
        en: 'A real estate agency trains the same kind of model twice, each time on 50 different sales from the same neighborhood and the same month. Both are almost never wrong about the sales they studied. For the same house, one estimates $80,000 and the other $140,000. What does that difference show?',
      },
      options: [
        {
          id: 'varies-with-examples',
          text: {
            es: 'Varianza alta: cada modelo memorizó los detalles de sus propias ventas.',
            en: 'High variance: each model memorized the details of its own sales.',
          },
          correct: true,
          why: {
            es: 'La respuesta depende de qué ventas le tocaron a cada uno. Es sobreajuste, y más ventas o un modelo más simple suelen ayudar.',
            en: 'The answer depends on which sales each one happened to get. It is overfitting, and more sales or a simpler model usually help.',
          },
        },
        {
          id: 'too-simple-model',
          text: {
            es: 'Sesgo estadístico alto: el modelo es demasiado simple para esas ventas.',
            en: 'High statistical bias: the model is too simple for those sales.',
          },
          correct: false,
          why: {
            es: 'Dos modelos demasiado simples darían precios parecidos entre sí, y los dos fallarían también con las ventas que estudiaron.',
            en: 'Two models that are too simple would give prices close to each other, and both would also be wrong about the sales they studied.',
          },
        },
        {
          id: 'prices-moved',
          text: {
            es: 'Deriva: los precios del barrio cambiaron entre un entrenamiento y otro.',
            en: 'Drift: prices in the neighborhood changed between one training and the next.',
          },
          correct: false,
          why: {
            es: 'Las 100 ventas son del mismo mes y del mismo barrio. Lo que cambió fue qué ventas estudió cada modelo.',
            en: 'All 100 sales are from the same month and neighborhood. What changed is which sales each model studied.',
          },
        },
        {
          id: 'against-owners',
          text: {
            es: 'Sesgo contra un grupo: el modelo perjudica a los dueños de ese barrio.',
            en: 'Bias against a group: the model works against the owners in that neighborhood.',
          },
          correct: false,
          why: {
            es: 'Un error contra un grupo se repite en la misma dirección. Aquí un cálculo da mucho menos que el otro para la misma casa.',
            en: 'An error against a group repeats in the same direction. Here one estimate is far below the other for the same house.',
          },
        },
      ],
    },
    {
      id: 'quiz-watch-repairs',
      type: 'single',
      objective: 'link-to-fit',
      prompt: {
        es: 'Una relojería calcula cuánto tardará cada reparación con un modelo que recibe un solo dato: la marca del reloj. En reparaciones de unas 5 horas se equivoca en 3, tanto con las que estudió como con las nuevas. ¿Qué cambio tiene más posibilidades de ayudar?',
        en: 'A watch repair shop works out how long each job will take with a model that gets a single fact: the brand of the watch. On jobs of about 5 hours it is off by 3, both on the ones it studied and on new ones. Which change is most likely to help?',
      },
      options: [
        {
          id: 'facts-that-explain',
          text: {
            es: 'Darle datos que expliquen más, como el daño y las piezas que necesita',
            en: 'Giving it facts that explain more, such as the damage and the parts needed',
          },
          correct: true,
          why: {
            es: 'El modelo falla hasta con lo que estudió: es infraajuste, con un sesgo estadístico alto. Con la marca no puede distinguir una pila gastada de una pieza rota.',
            en: 'The model fails even on what it studied: it is underfitting, with high statistical bias. From the brand alone, it can’t tell a dead battery from a broken part.',
          },
        },
        {
          id: 'even-simpler',
          text: {
            es: 'Usar un modelo todavía más simple, para que sus respuestas varíen menos',
            en: 'Using an even simpler model, so that its answers vary less',
          },
          correct: false,
          why: {
            es: 'Eso ayuda cuando la varianza es alta. Este modelo ya es demasiado simple.',
            en: 'That helps when variance is high. This model is already too simple.',
          },
        },
        {
          id: 'known-repairs-only',
          text: {
            es: 'Medirlo solo con las reparaciones que ya estudió, porque las conoce',
            en: 'Measuring it only on the jobs it has already studied, because it knows them',
          },
          correct: false,
          why: {
            es: 'Cambia la forma de medir y deja el modelo igual. Además, también con esas se equivoca en 3 horas.',
            en: 'That changes how you measure and leaves the model as it was. And it is off by 3 hours on those as well.',
          },
        },
        {
          id: 'answer-the-average',
          text: {
            es: 'Quitarle la marca del reloj y dejar que responda siempre el promedio',
            en: 'Taking away the brand and letting it always answer with the average time',
          },
          correct: false,
          why: {
            es: 'Con menos información acertaría igual o menos. Sería el modelo más simple posible, con un sesgo estadístico todavía mayor.',
            en: 'With less information it would do the same or worse. It would be the simplest model possible, with even higher statistical bias.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-group-accuracy',
      front: {
        es: '¿Cómo se calcula la exactitud de un grupo?',
        en: 'How do you work out the accuracy for one group?',
      },
      back: {
        es: 'Los aciertos de ese grupo divididos entre los casos de ese grupo. Después se compara con los demás grupos y con el promedio.',
        en: 'The right answers in that group divided by the cases in that group. Then compare it with the other groups and with the average.',
      },
    },
    {
      id: 'card-inclusive-diverse',
      front: {
        es: '¿En qué se diferencian datos inclusivos y datos diversos?',
        en: 'How do inclusive data and diverse data differ?',
      },
      back: {
        es: 'Inclusivos: están todos los grupos a los que afecta el sistema. Diversos: dentro de cada grupo hay situaciones variadas.',
        en: 'Inclusive: every group the system affects is there. Diverse: there are varied situations inside each group.',
      },
    },
    {
      id: 'card-balanced-representative',
      front: {
        es: '¿Equilibrado y representativo son lo mismo?',
        en: 'Are balanced and representative the same thing?',
      },
      back: {
        es: 'No. Equilibrado: los grupos tienen cantidades parecidas. Representativo: los datos se parecen a los casos reales.',
        en: 'No. Balanced: the groups are of similar size. Representative: the data looks like the real cases.',
      },
    },
    {
      id: 'card-proxy',
      front: {
        es: '¿Qué es un atributo sustituto (proxy)?',
        en: 'What is a proxy attribute?',
      },
      back: {
        es: 'Un dato que delata otro que se quitó. El año de graduación, por ejemplo, delata la edad.',
        en: 'A piece of data that gives away another one that was removed. The year someone graduated, for example, gives away their age.',
      },
    },
    {
      id: 'card-three-checks',
      front: {
        es: 'Etiquetas, auditoría humana y subgrupos: ¿qué pregunta responde cada revisión?',
        en: 'Labels, human audit, subgroups: which question does each check answer?',
      },
      back: {
        es: 'Etiquetas: ¿son correctas las respuestas de los ejemplos? Auditoría: ¿tiene sentido esta respuesta? Subgrupos: ¿con quién falla más el modelo?',
        en: 'Labels: are the answers in the examples right? Audit: does this answer make sense? Subgroups: who does the model fail more often?',
      },
    },
    {
      id: 'card-after-fix',
      front: {
        es: 'Corrigió los datos y entrenó otra vez. ¿Qué falta?',
        en: 'You fixed the data and trained again. What is left to do?',
      },
      back: {
        es: 'Medir cada grupo con casos que el modelo no vio, y seguir midiendo mientras está en uso.',
        en: 'Measure each group on cases the model has not seen, and keep measuring while it is in use.',
      },
    },
    {
      id: 'card-two-meanings',
      front: {
        es: '¿Qué dos significados tiene «sesgo»?',
        en: 'What are the two meanings of “bias”?',
      },
      back: {
        es: 'Un error que se repite en contra de un mismo grupo. Y, junto a la varianza, el error de un modelo demasiado simple (infraajuste).',
        en: 'An error that keeps going against the same group. And, when it is paired with variance, the error of a model that is too simple (underfitting).',
      },
    },
    {
      id: 'card-variance',
      front: {
        es: '¿Qué señales da una varianza alta?',
        en: 'What are the signs of high variance?',
      },
      back: {
        es: 'El modelo falla poco con casos conocidos y mucho con nuevos, y sus respuestas cambian si aprende de otros ejemplos. Es sobreajuste.',
        en: 'The model rarely fails on known cases and often fails on new ones, and its answers change when it learns from other examples. It is overfitting.',
      },
    },
  ],
}
