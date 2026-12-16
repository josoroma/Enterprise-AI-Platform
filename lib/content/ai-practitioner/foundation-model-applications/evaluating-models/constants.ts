import type { Lesson } from '@/lib/content/schema'

export const EVALUATING_MODELS: Lesson = {
  id: 'evaluating-models',
  title: {
    es: 'Cada métrica ve solo una parte de la calidad',
    en: 'Each metric sees only part of the picture',
  },
  summary: {
    es: 'Compare cinco resúmenes de la misma decisión y descubra por qué uno que cuenta mal la noticia saca uno de los puntajes más altos. Al terminar sabrá para qué sirven ROUGE, BLEU, BERTScore y un LLM como juez, y cuándo hacen falta personas.',
    en: 'Compare five summaries of the same decision and find out why one that gets the news wrong earns the highest score. By the end you’ll know what ROUGE, BLEU, BERTScore and an LLM as a judge are for, and when you need people.',
  },
  minutes: 30,
  reviewed: '2026-12-15',
  objectives: [
    {
      id: 'choose-metric',
      text: {
        es: 'Elegir entre ROUGE, BLEU, BERTScore y un LLM como juez según la tarea.',
        en: 'Choose between ROUGE, BLEU, BERTScore and an LLM as a judge for a task.',
      },
      tasks: ['3.4'],
      sections: ['words-or-meaning', 'who-evaluates'],
    },
    {
      id: 'explain-metric-limits',
      text: {
        es: 'Explicar por qué un texto con un error grave puede sacar un puntaje alto, y uno correcto, un puntaje bajo.',
        en: 'Explain why a text with a serious mistake can get a high score, and a correct one a low score.',
      },
      tasks: ['3.4'],
      sections: ['a-high-score', 'words-or-meaning'],
    },
    {
      id: 'choose-approach',
      text: {
        es: 'Decidir cuándo sirve un conjunto de datos público, cuándo hacen falta casos propios y cuándo deben calificar las personas.',
        en: 'Decide when a public benchmark helps, when you need your own cases and when people should do the rating.',
      },
      tasks: ['3.4'],
      sections: ['same-questions', 'who-evaluates'],
    },
    {
      id: 'describe-bedrock-evaluation',
      text: {
        es: 'Distinguir los tres tipos de evaluación de modelos que ofrece Amazon Bedrock.',
        en: 'Tell apart the three kinds of model evaluation that Amazon Bedrock offers.',
      },
      tasks: ['3.4'],
      sections: ['bedrock-evaluations'],
    },
  ],
  sections: [
    {
      id: 'a-high-score',
      title: {
        es: 'Un resumen equivocado puede sacar un puntaje alto',
        en: 'A wrong summary can get a high score',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Altagracia Tavárez tiene una pequeña agencia de traducción en Santiago de los Caballeros, en la República Dominicana. El concejo municipal, formado por los regidores, le paga por resumir sus actas (el registro oficial de cada reunión) y traducir los resúmenes al inglés para las familias que viven en Nueva York. Ella quiere que un modelo escriba el primer borrador y necesita saber si lo hace bien.',
            en: 'Altagracia Tavárez runs a small translation agency in Santiago de los Caballeros, in the Dominican Republic. The city council pays her to summarize its minutes (the official record of each meeting) and translate the summaries into English for families who live in New York. She wants a model to write the first draft, and she needs to know whether it does that well.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Empieza por una reunión que ella misma ya había resumido, la del puente del mercado. Su resumen es el [[reference-text|texto de referencia]] (reference text), una respuesta que se da por buena y con la que se comparan las del modelo.[^dev-experimenting-quality] Después les pide a varios modelos otros cinco resúmenes de la misma acta.',
            en: 'She starts with a meeting she had already summarized herself, the one about the market bridge. Her summary is the [[reference-text|reference text]] (texto de referencia), an answer accepted as good. The model’s answers are compared with it.[^dev-experimenting-quality] Then she asks several models for five more summaries of the same meeting.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Para puntuarlos prueba [[rouge|ROUGE]], una métrica que mira qué parte de las palabras de la referencia aparece en el texto del modelo. Va de 0, cuando no aparece ninguna, a 1, cuando aparecen todas.[^clarify-accuracy-evaluation]',
            en: 'To score them she tries [[rouge|ROUGE]], a metric that looks at what share of the reference’s words appears in the model’s text. It goes from 0, when none of them appear, to 1, when they all do.[^clarify-accuracy-evaluation]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En el laboratorio, lea cada resumen como si usted fuera a publicarlo y mire su puntaje, que aparece como ROUGE-1. Marque dos: con «Premia uno malo», el que ROUGE pone arriba aunque nadie debería publicarlo; con «Castiga uno bueno», el que pone abajo aunque está bien.',
            en: 'In the lab, read each summary as if you were about to publish it, and look at its score, shown as ROUGE-1. Mark two. Use “It rewards a bad one” for the one ROUGE puts at the top even though nobody should publish it. Use “It punishes a good one” for the one it puts near the bottom even though it is right.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'También verá BLEU, otra métrica que cuenta palabras iguales. Al final active «Mostrar significado y juez». Aparecen dos puntajes inventados: cuánto se parece el significado al de la referencia y la nota que pondría otro modelo que hace de juez. Abra otra vez los dos resúmenes que marcó y lea qué dice el juez.',
            en: 'You’ll also see BLEU, another metric that counts matching words. At the end, turn on “Show meaning and judge”. Two invented scores appear: how close the meaning is to the reference’s, and the grade another model would give, acting as a judge. Go back to the two summaries you marked and read what the judge says.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'overlap-score',
            reference: {
              es: 'El concejo aprobó doce millones para reparar el puente del mercado',
              en: 'The council approved twelve million to repair the market bridge',
            },
            candidates: [
              {
                id: 'wrong-word',
                text: {
                  es: 'El concejo aprobó doce millones para cerrar el puente del mercado',
                  en: 'The council approved twelve million to close the market bridge',
                },
                isGood: false,
                meaning: 10,
                judge: {
                  score: 1,
                  reason: {
                    es: 'Error grave: el concejo no decidió cerrar el puente.',
                    en: 'Serious error: the council did not decide to close the bridge.',
                  },
                },
              },
              {
                id: 'rephrased',
                text: {
                  es: 'Los regidores autorizaron los 12 millones con que se arreglará el puente junto al mercado',
                  en: 'Council members authorized the $12M that will fix the bridge by the market',
                },
                isGood: true,
                meaning: 95,
                judge: {
                  score: 5,
                  reason: {
                    es: 'Correcto y completo, con otras palabras.',
                    en: 'Right and complete, in different words.',
                  },
                },
              },
              {
                id: 'close-copy',
                text: {
                  es: 'El concejo aprobó doce millones para el puente del mercado',
                  en: 'The council approved twelve million for the market bridge',
                },
                isGood: true,
                meaning: 80,
                judge: {
                  score: 4,
                  reason: {
                    es: 'Correcto. No dice que el dinero es para repararlo.',
                    en: 'Right. It does not say the money is for repairs.',
                  },
                },
              },
              {
                id: 'too-short',
                text: {
                  es: 'El concejo aprobó doce millones',
                  en: 'The council approved twelve million',
                },
                isGood: false,
                meaning: 55,
                judge: {
                  score: 2,
                  reason: {
                    es: 'Es cierto, pero falta lo principal: el puente.',
                    en: 'True, but the main thing is missing: the bridge.',
                  },
                },
              },
              {
                id: 'other-news',
                text: {
                  es: 'El puente del mercado quedó listo ayer',
                  en: 'The market bridge was finished yesterday',
                },
                isGood: false,
                meaning: 5,
                judge: {
                  score: 1,
                  reason: {
                    es: 'Cuenta algo que no está en el acta.',
                    en: 'It reports something that is not in the minutes.',
                  },
                },
              },
            ],
            trapWhy: {
              es: 'Cambió una sola palabra, y la noticia es otra: cierran el puente.',
              en: 'Only one word changed, and it is different news: they are closing the bridge.',
            },
            punishedWhy: {
              es: 'Dice todo lo importante con otras palabras, y ROUGE solo cuenta las que coinciden.',
              en: 'It says everything that matters in different words, and ROUGE only counts the ones that match.',
            },
            finding: {
              es: 'Cambiar una palabra casi no bajó ROUGE y cambió la noticia. Decir lo mismo con otras palabras lo hundió.',
              en: 'Changing one word hardly lowered ROUGE and changed the news. Saying the same thing in different words sank it.',
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El resumen que dice «cerrar» en lugar de «reparar» tiene 10 de las 11 palabras de la referencia. Empata en el primer lugar con uno correcto, y quien lo lea en Nueva York creerá que van a cerrar el puente. El que empieza con «Los regidores autorizaron» dice todo lo importante y solo tiene 4. También tiene 4 el que anuncia que el puente quedó listo ayer, algo que no está en el acta.',
            en: 'The summary that says “close” instead of “repair” has 9 of the reference’s 10 words. It gets the highest score of the five, and anyone who reads it in New York will think the bridge is being closed. The one that starts “Council members authorized” says everything that matters and has only 5. “The council approved twelve million” has 5 too, and it leaves the bridge out.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'ROUGE hizo su trabajo, que es contar palabras. No sabe qué decía el acta ni qué palabra cambia la noticia. Una métrica solo ve aquello para lo que se hizo, así que un texto con un error grave puede sacar un puntaje alto.',
            en: 'ROUGE did its job, which is counting words. It doesn’t know what the minutes said or which word changes the news. A metric only sees what it was built to see, so a text with a serious mistake can get a high score.',
          },
        },
      ],
    },
    {
      id: 'words-or-meaning',
      title: {
        es: 'ROUGE y BLEU cuentan palabras; BERTScore compara significados',
        en: 'ROUGE and BLEU count words; BERTScore compares meanings',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'ROUGE parte de la referencia: de sus palabras, ¿cuántas aparecen en el texto del modelo? Eso es medir la exhaustividad (recall): de todo lo que había, cuánto encontró el modelo. ROUGE baja cuando falta algo, y se usa sobre todo con resúmenes.[^dev-experimenting-quality] El laboratorio calcula ROUGE-1, que cuenta palabras sueltas. ROUGE-2 cuenta pares de palabras seguidas.[^clarify-accuracy-evaluation]',
            en: 'ROUGE starts from the reference: of its words, how many appear in the model’s text? That is recall (exhaustividad): of everything that was there, how much the model found. ROUGE drops when something is missing, and it is mostly used for summaries.[^dev-experimenting-quality] The lab calculates ROUGE-1, which counts single words. ROUGE-2 counts pairs of words in a row.[^clarify-accuracy-evaluation]',
          },
        },
        {
          kind: 'text',
          body: {
            es: '[[bleu|BLEU]] parte del texto del modelo: de lo que escribió, ¿cuánto está en la referencia? Eso es medir la precisión (precision): de lo que dio el modelo, cuánto era correcto. Un texto muy corto puede acertar en todas sus palabras, y por eso BLEU castiga los que se quedan cortos. Se usa sobre todo con traducciones.[^dev-experimenting-quality] El laboratorio calcula una versión simplificada de BLEU. «El concejo aprobó doce millones» tiene todas sus palabras en la referencia, y aun así saca 0.30.',
            en: '[[bleu|BLEU]] starts from the model’s text: of what it wrote, how much is in the reference? That is precision (precisión): of what the model gave, how much was right. A very short text can get every one of its words right, so BLEU penalizes the ones that fall short. It is mostly used for translations.[^dev-experimenting-quality] The lab calculates a simplified version of BLEU. Every word of “The council approved twelve million” is in the reference, and it still gets only 0.37.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Los nombres completos ayudan a no confundirlas. La R de ROUGE es de recall: Recall-Oriented Understudy for Gisting Evaluation. La B de BLEU es de bilingual, porque nació para traducciones:[^bleu-paper] Bilingual Evaluation Understudy.[^aif-c01-domain-3]',
            en: 'The full names help you tell them apart. The R in ROUGE is for recall: Recall-Oriented Understudy for Gisting Evaluation. The B in BLEU is for bilingual, because it was made for translations:[^bleu-paper] Bilingual Evaluation Understudy.[^aif-c01-domain-3]',
          },
        },
        {
          kind: 'text',
          body: {
            es: '[[bertscore|BERTScore]] no exige las mismas palabras.[^bertscore-paper] Un modelo convierte las palabras de los dos textos en embeddings, que son vectores hechos para comparar significados, y la métrica mide cuánto se parecen.[^model-evaluation-report-programmatic] Así acepta «arreglará» donde la referencia dice «reparar». Ese modelo solo calcula vectores y no opina sobre el resumen.',
            en: '[[bertscore|BERTScore]] doesn’t ask for the same words.[^bertscore-paper] A model turns the words of both texts into embeddings, which are vectors made for comparing meanings, and the metric measures how alike they are.[^model-evaluation-report-programmatic] That is how it accepts “fix” where the reference says “repair”. That model only calculates vectors and has no opinion of the summary.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'BERTScore también tiene un punto ciego. Su puntaje es menos confiable con frases cortas que solo se diferencian en una palabra, y esa palabra puede ser la que cambia la noticia.[^clarify-accuracy-evaluation] En el resumen que dice «cerrar», un BERTScore de verdad podría salir alto. El puntaje de significado del laboratorio sale muy bajo ahí porque es inventado.',
            en: 'BERTScore has a blind spot too. Its score is less reliable for short sentences that differ by a single word, and that word may be the one that changes the news.[^clarify-accuracy-evaluation] For the summary that says “close”, a real BERTScore could come out high. The meaning score in the lab is very low there because it is invented.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Tres métricas que necesitan un texto de referencia',
            en: 'Three metrics that need a reference text',
          },
          columns: [
            { es: 'Métrica', en: 'Metric' },
            { es: 'Qué mira', en: 'What it looks at' },
            { es: 'Qué se le escapa', en: 'What it misses' },
          ],
          rows: [
            [
              { es: 'ROUGE, para resúmenes', en: 'ROUGE, for summaries' },
              {
                es: 'Qué parte de la referencia aparece en el texto',
                en: 'What share of the reference appears in the text',
              },
              {
                es: 'Una palabra que cambia el sentido, u otras que dicen lo mismo',
                en: 'One word that changes the meaning, or other words that say the same thing',
              },
            ],
            [
              { es: 'BLEU, para traducciones', en: 'BLEU, for translations' },
              {
                es: 'Qué parte del texto está en la referencia, con castigo si es corto',
                en: 'What share of the text is in the reference, with a penalty if it is short',
              },
              {
                es: 'Lo mismo que a ROUGE, porque también busca palabras iguales',
                en: 'The same as ROUGE, because it also looks for matching words',
              },
            ],
            [
              {
                es: 'BERTScore, para textos en general',
                en: 'BERTScore, for text in general',
              },
              {
                es: 'Cuánto se parecen los significados',
                en: 'How alike the meanings are',
              },
              {
                es: 'Una palabra importante que cambia en un texto corto',
                en: 'An important word that changes in a short text',
              },
            ],
          ],
        },
        {
          kind: 'check',
          question: {
            id: 'check-other-words',
            type: 'single',
            objective: 'explain-metric-limits',
            prompt: {
              es: 'Sara trabaja en una tienda de electrodomésticos que resume sus llamadas con un modelo. La referencia de una llamada es «La clienta devolvió la licuadora». El modelo escribe «Una compradora regresó su aparato de batir». ROUGE da un puntaje bajo y BERTScore, uno alto. ¿Qué lo explica?',
              en: 'Sara works at an appliance store that summarizes its calls with a model. The reference for one call is “The customer returned the blender”. The model writes “A buyer brought back her mixing machine”. ROUGE gives a low score and BERTScore a high one. What explains it?',
            },
            options: [
              {
                id: 'same-idea',
                text: {
                  es: 'El modelo dice casi lo mismo con otras palabras.',
                  en: 'The model says almost the same thing in different words.',
                },
                correct: true,
                why: {
                  es: 'ROUGE busca las palabras de la referencia y no encuentra ninguna. BERTScore compara significados, y «compradora» está cerca de «clienta».',
                  en: 'ROUGE looks for the reference’s words and finds none of them. BERTScore compares meanings, and “buyer” is close to “customer”.',
                },
              },
              {
                id: 'too-short',
                text: {
                  es: 'El texto del modelo es más corto que la referencia.',
                  en: 'The model’s text is shorter than the reference.',
                },
                correct: false,
                why: {
                  es: 'Es más largo: 7 palabras contra 5. Además, la métrica que castiga los textos cortos es BLEU.',
                  en: 'It is longer: 7 words against 5. And the metric that penalizes short texts is BLEU.',
                },
              },
              {
                id: 'heard-the-call',
                text: {
                  es: 'ROUGE conoce la llamada y sabe que el resumen es falso.',
                  en: 'ROUGE knows the call and can tell the summary is false.',
                },
                correct: false,
                why: {
                  es: 'Las dos métricas comparan el resumen con la referencia. Ninguna escuchó la llamada.',
                  en: 'Both metrics compare the summary with the reference. Neither one heard the call.',
                },
              },
              {
                id: 'asked-opinion',
                text: {
                  es: 'BERTScore le pidió a otro modelo su opinión del resumen.',
                  en: 'BERTScore asked another model for its opinion of the summary.',
                },
                correct: false,
                why: {
                  es: 'BERTScore usa un modelo para calcular vectores y medir cuánto se parecen. Pedirle una opinión a otro modelo es otra forma de evaluar, que verá más adelante.',
                  en: 'BERTScore uses a model to calculate vectors and measure how alike they are. Asking another model for an opinion is another way to evaluate, which comes later in this lesson.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'same-questions',
      title: {
        es: 'Para comparar modelos, hágales las mismas preguntas',
        en: 'To compare models, ask them the same questions',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Un vendedor le recomienda a Altagracia el modelo que va primero en un ranking público. Muchos rankings salen de un [[benchmark-dataset|conjunto de datos de referencia]] (benchmark dataset), una lista fija de preguntas o tareas que resuelven todos los modelos, a menudo con la respuesta correcta de cada una. MMLU, por ejemplo, mide lo que un modelo sabe de 57 materias.[^nova-model-evaluation] No confunda ese conjunto con el texto de referencia, que es la respuesta de un solo caso.',
            en: 'A salesman tells Altagracia to go for the model that comes first in a public ranking. Many rankings come from a [[benchmark-dataset|benchmark dataset]] (conjunto de datos de referencia), a fixed list of questions or tasks that every model works through, often with the right answer to each one. MMLU, for example, tests knowledge of 57 subjects.[^nova-model-evaluation] Don’t confuse that dataset with the reference text, which is the answer to a single case.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Como todos los modelos responden las mismas preguntas, los resultados se pueden comparar y ayudan a hacer una primera lista. El límite está en los temas. Los conjuntos que trae Amazon Bedrock tienen, entre otras cosas, titulares de noticias, reseñas de ropa y preguntas que la gente escribió en Google.[^model-evaluation-prompt-datasets] Un buen resultado ahí no dice cómo le irá a un modelo con las actas de un concejo.',
            en: 'Since every model answers the same questions, the results can be compared, and they help you draw up a first list. The limit is in the topics. The datasets that come with Amazon Bedrock include news headlines, clothing reviews and questions that people typed into Google.[^model-evaluation-prompt-datasets] A good result there doesn’t tell you how a model will do with the minutes of a council.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Para decidir entre dos finalistas, Altagracia arma su propio conjunto:',
            en: 'To decide between two finalists, Altagracia puts together a dataset of her own:',
          },
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              es: 'Reúne las actas de 40 reuniones reales, cortas y largas, con montos, fechas y votaciones. Los casos tienen que parecerse al trabajo de todos los días.[^dev-experimenting-quality]',
              en: 'She gathers the minutes of 40 real meetings, short and long, with amounts, dates and votes. The cases have to look like everyday work.[^dev-experimenting-quality]',
            },
            {
              es: 'Revisa los resúmenes que ella escribió, porque serán los textos de referencia. Con una referencia equivocada, el modelo que acierta pierde puntos.',
              en: 'She checks the summaries she wrote, because they will be the reference texts. With a wrong reference, the model that gets it right loses points.',
            },
            {
              es: 'Les da a los dos modelos las mismas actas y las mismas instrucciones.',
              en: 'She gives both models the same minutes and the same instructions.',
            },
            {
              es: 'Compara el promedio de cada modelo en los 40 casos y lee sus peores borradores. Los creadores de BLEU ya avisaban que, en una oración suelta, el puntaje a menudo no coincide con lo que opina una persona.[^bleu-paper]',
              en: 'She compares each model’s average over all 40 cases and reads its worst drafts. The creators of BLEU already warned that, for a single sentence, the score often differs from what a person thinks.[^bleu-paper]',
            },
          ],
        },
      ],
    },
    {
      id: 'who-evaluates',
      title: {
        es: 'Un modelo califica muchos textos y las personas revisan los delicados',
        en: 'A model grades many texts, and people review the sensitive ones',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'ROUGE, BLEU y BERTScore comparan el borrador con un resumen ya hecho, y ninguna lee el acta. Un [[llm-as-a-judge|LLM como juez]] (LLM-as-a-judge) sí puede leerla. Es un modelo de lenguaje de gran tamaño (LLM) que califica las respuestas de otro según criterios escritos y explica cada nota.[^bedrock-evaluation-judge] Puede trabajar con un texto de referencia o sin él.[^dev-experimenting-quality]',
            en: 'ROUGE, BLEU and BERTScore compare the draft with a summary that already exists, and none of them reads the minutes. An [[llm-as-a-judge|LLM as a judge]] (LLM como juez) can read them. It is a large language model (LLM) that grades the answers of another against written criteria and explains each grade.[^bedrock-evaluation-judge] It can work with a reference text or without one.[^dev-experimenting-quality]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El primer criterio de Altagracia es la [[faithfulness|fidelidad]] (faithfulness): el resumen solo afirma lo que está en la fuente, que aquí es el acta.[^model-evaluation-metrics] «El puente del mercado quedó listo ayer» no es fiel, porque el acta no lo dice. «El concejo aprobó doce millones» sí lo es, aunque deja fuera el puente. Por eso ella agrega un segundo criterio: que no falte lo principal.',
            en: 'Altagracia’s first criterion is [[faithfulness|faithfulness]] (fidelidad): the summary only states what is in the source, which here is the minutes.[^model-evaluation-metrics] “The market bridge was finished yesterday” is not faithful, because the minutes don’t say so. “The council approved twelve million” is, although it leaves the bridge out. So she adds a second criterion: nothing important is missing.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Un juez también se equivoca. Un estudio de 2023 encontró modelos que, como jueces, preferían la respuesta que leían primero o la más larga, aunque no fuera mejor.[^llm-judge-paper] AWS advierte además que un modelo tiende a favorecer los textos que se parecen a los suyos, y aconseja usar un juez de otra familia de modelos.[^dev-experimenting-quality]',
            en: 'A judge makes mistakes too. A 2023 study found models that, as judges, preferred the answer they read first or the longest one, even when it was no better.[^llm-judge-paper] AWS also warns that a model tends to favor texts that resemble its own, and advises using a judge from another family of models.[^dev-experimenting-quality]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En la [[human-evaluation|evaluación humana]] (human-in-the-loop evaluation) son personas quienes leen las respuestas y las califican en una escala, o eligen la mejor de dos. Sirve sobre todo para lo subjetivo, como el tono, y para decisiones en las que un error hace daño. Es lenta y costosa, y dos personas no siempre opinan igual.[^dev-experimenting-quality]',
            en: 'In [[human-evaluation|human-in-the-loop evaluation]] (evaluación humana), people read the answers and rate them on a scale, or pick the better of two. It is most useful for subjective things, such as tone, and for decisions where a mistake does harm. It is slow and expensive, and two people don’t always agree.[^dev-experimenting-quality]',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Qué pedirle a cada evaluador',
            en: 'What to ask of each evaluator',
          },
          columns: [
            { es: 'Evaluador', en: 'Evaluator' },
            { es: 'Sirve para', en: 'Does well with' },
            { es: 'Su límite', en: 'Its limit' },
          ],
          rows: [
            [
              {
                es: 'Métrica calculada (ROUGE, BLEU, BERTScore)',
                en: 'Computed metric (ROUGE, BLEU, BERTScore)',
              },
              {
                es: 'Muchos textos que ya tienen referencia',
                en: 'Many texts that already have a reference',
              },
              {
                es: 'No lee la fuente ni aprecia el tono',
                en: 'Doesn’t read the source or notice the tone',
              },
            ],
            [
              { es: 'LLM como juez', en: 'LLM as a judge' },
              {
                es: 'Muchos textos y criterios que se pueden escribir',
                en: 'Many texts, and criteria that can be written down',
              },
              {
                es: 'Tiene preferencias y puede equivocarse',
                en: 'Has preferences and can be wrong',
              },
            ],
            [
              { es: 'Personas', en: 'People' },
              {
                es: 'El tono, los casos delicados y la revisión del juez',
                en: 'Tone, sensitive cases and checking the judge',
              },
              {
                es: 'Tardan, cuestan más y a veces no coinciden',
                en: 'Take longer, cost more and sometimes disagree',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'Revise al juez antes de confiar en él',
            en: 'Check the judge before you trust it',
          },
          body: {
            es: 'Altagracia califica 10 borradores sin mirar las notas del juez y después compara. El juez le dio la nota más alta a uno que decía 1.2 millones donde el acta decía 12. Ella agrega un criterio, «compruebe cada monto», y repite la comparación con otros 10. AWS aconseja comparar al juez con personas cada cierto tiempo.[^dev-experimenting-quality]',
            en: 'Altagracia grades 10 drafts without looking at the judge’s grades, and then compares. The judge gave the top grade to one that said 1.2 million where the minutes said 12. She adds a criterion, “check every amount”, and repeats the comparison with 10 others. AWS advises comparing the judge with people from time to time.[^dev-experimenting-quality]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-hotel-replies',
            type: 'single',
            objective: 'choose-approach',
            prompt: {
              es: 'En el hotel de Tobías, un modelo responde 5,000 mensajes al mes. Él escribió tres reglas: saludar por el nombre, dar la hora de salida y no prometer reembolsos. No tiene respuestas de referencia y quiere una primera revisión de todo el mes hoy mismo. ¿Qué le conviene?',
              en: 'At Tobías’s hotel, a model answers 5,000 messages a month. He wrote three rules: greet guests by name, give the checkout time and don’t promise refunds. He has no reference answers and wants a first review of the whole month today. What should he use?',
            },
            options: [
              {
                id: 'judge-and-sample',
                text: {
                  es: 'Un LLM como juez con las tres reglas, y alguien que revise una muestra de sus notas',
                  en: 'An LLM as a judge with the three rules, and someone who checks a sample of its grades',
                },
                correct: true,
                why: {
                  es: 'El juez puede aplicar criterios escritos a muchos textos y no necesita referencias. La muestra dice si se puede confiar en sus notas.',
                  en: 'The judge can apply written criteria to many texts and needs no references. The sample shows whether its grades can be trusted.',
                },
              },
              {
                id: 'rules-as-reference',
                text: {
                  es: 'BERTScore, con las tres reglas como texto de referencia de todas las respuestas',
                  en: 'BERTScore, with the three rules as the reference text for all the answers',
                },
                correct: false,
                why: {
                  es: 'Una referencia es una buena respuesta a ese mensaje. Una respuesta puede cumplir las reglas sin parecerse en nada a ellas.',
                  en: 'A reference is a good answer to that message. An answer can follow the rules without looking anything like them.',
                },
              },
              {
                id: 'public-set',
                text: {
                  es: 'Un conjunto de datos de referencia público, para ver cuántas reglas cumple el modelo',
                  en: 'A public benchmark dataset, to see how many of the rules the model follows',
                },
                correct: false,
                why: {
                  es: 'Trae preguntas y respuestas de otros. No contiene los mensajes del hotel ni las reglas de Tobías.',
                  en: 'It has other people’s questions and answers. It contains neither the hotel’s messages nor Tobías’s rules.',
                },
              },
              {
                id: 'read-them-all',
                text: {
                  es: 'Dos personas que lean los 5,000 mensajes y marquen las reglas que cumple cada uno',
                  en: 'Two people who read all 5,000 messages and mark which rules each one follows',
                },
                correct: false,
                why: {
                  es: 'No terminarían hoy. Su tiempo rinde más con una muestra y con los casos delicados, como una queja.',
                  en: 'They wouldn’t finish today. Their time is better spent on a sample and on sensitive cases, such as a complaint.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'bedrock-evaluations',
      title: {
        es: 'Amazon Bedrock puede hacer la evaluación con sus datos',
        en: 'Amazon Bedrock can run the evaluation on your data',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Altagracia no tiene que programar las métricas ni el juez. Amazon Bedrock evaluations prueba modelos de tres maneras:[^bedrock-evaluation]',
            en: 'Altagracia doesn’t have to program the metrics or the judge. Amazon Bedrock evaluations tests models in three ways:[^bedrock-evaluation]',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: '**Automática** (automatic). Usted elige una tarea: generar texto, resumir, responder preguntas o clasificar. Bedrock calcula las métricas. Para ver qué tan acertado es un resumen, usa BERTScore.[^model-evaluation-tasks]',
              en: '**Automatic** (automática). You choose a task: generating text, summarizing, answering questions or classifying. Bedrock calculates the metrics. To see how accurate a summary is, it uses BERTScore.[^model-evaluation-tasks]',
            },
            {
              es: '**Con un modelo juez** (judge model). Un modelo responde, y otro le pone una nota a cada respuesta y explica por qué.[^bedrock-evaluation-judge] Hay criterios ya hechos, como la fidelidad, y usted puede escribir los suyos.[^model-evaluation-metrics]',
              en: '**With a judge model** (modelo juez). One model answers, and another grades each answer and explains the grade.[^bedrock-evaluation-judge] Some criteria come ready-made, such as faithfulness, and you can write your own.[^model-evaluation-metrics]',
            },
            {
              es: '**Con personas** (human workers). Un equipo que usted elige, de empleados o de expertos en el tema, califica las respuestas.[^human-worker-evaluations]',
              en: '**With people** (human workers). A team you choose, made up of employees or experts in the subject, rates the answers.[^human-worker-evaluations]',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'La documentación a veces también llama automáticas a las que usan un modelo juez.[^bedrock-evaluation] En esta lección, «automática» es solo la de métricas calculadas.',
            en: 'The documentation sometimes calls evaluations with a judge model automatic too.[^bedrock-evaluation] In this lesson, “automatic” is only the one with computed metrics.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En las tres puede usar sus propios casos.[^bedrock-evaluation-judge][^model-evaluation-prompt-datasets-human] La automática también acepta los conjuntos que trae Bedrock.[^model-evaluation-prompt-datasets] Altagracia evalúa a los dos finalistas de las tres maneras, con las actas de las mismas 40 reuniones y un juez de otra familia de modelos.',
            en: 'You can use your own cases in all three.[^bedrock-evaluation-judge][^model-evaluation-prompt-datasets-human] The automatic one also accepts the datasets that come with Bedrock.[^model-evaluation-prompt-datasets] Altagracia evaluates the two finalists in all three ways, with the minutes of the same 40 meetings and a judge from another family of models.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Dos modelos y las mismas 40 reuniones (números inventados)',
            en: 'Two models and the same 40 meetings (invented numbers)',
          },
          columns: [
            { es: 'Qué se mide', en: 'What is measured' },
            { es: 'Modelo A', en: 'Model A' },
            { es: 'Modelo B', en: 'Model B' },
          ],
          rows: [
            [
              {
                es: 'Parecido con la referencia (BERTScore promedio)',
                en: 'Likeness to the reference (average BERTScore)',
              },
              { es: '0.91', en: '0.91' },
              { es: '0.89', en: '0.89' },
            ],
            [
              {
                es: 'Resúmenes fieles al acta, según el juez',
                en: 'Summaries faithful to the minutes, according to the judge',
              },
              { es: '34 de 40', en: '34 of 40' },
              { es: '39 de 40', en: '39 of 40' },
            ],
            [
              {
                es: 'Tono, de 1 a 5, según el equipo',
                en: 'Tone, from 1 to 5, according to the team',
              },
              { es: '4.2', en: '4.2' },
              { es: '4.1', en: '4.1' },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Con BERTScore, el modelo A queda apenas adelante, y en el tono casi empatan. El juez marcó seis resúmenes del A y uno del B que no coinciden con el acta. Altagracia leyó los siete, y todos tenían un error: un monto, una fecha, un «cerrar» por «reparar». Por eso elige el B. Como el B también falló una vez, alguien de la agencia compara cada borrador con el acta antes de entregarlo.',
            en: 'On BERTScore, model A is slightly ahead, and on tone they almost tie. The judge marked six of A’s summaries and one of B’s that don’t match the minutes. Altagracia read all seven, and each had a mistake: an amount, a date, a “close” for “repair”. So she chooses B. Since B also failed once, someone at the agency compares every draft with the minutes before it goes out.',
          },
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'La guía usa otro nombre',
            en: 'The guide uses another name',
          },
          body: {
            es: 'La guía del examen escribe «Amazon Bedrock Model Evaluation», y la versión en español, «evaluación del modelo de Amazon Bedrock».[^aif-c01-domain-3][^aif-c01-domain-3-es] La documentación habla de Amazon Bedrock evaluations.[^bedrock-evaluation] Los tres nombres se refieren a las evaluaciones de esta sección.',
            en: 'The exam guide writes “Amazon Bedrock Model Evaluation”, and its Spanish version, “evaluación del modelo de Amazon Bedrock”.[^aif-c01-domain-3][^aif-c01-domain-3-es] The documentation says Amazon Bedrock evaluations.[^bedrock-evaluation] All three names refer to the evaluations in this section.',
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'Una métrica solo ve aquello para lo que se hizo. Un texto con un error grave puede sacar un puntaje alto, y uno correcto, un puntaje bajo.',
      en: 'A metric only sees what it was built to see. A text with a serious mistake can get a high score, and a correct one a low score.',
    },
    {
      es: 'ROUGE mira cuánto de la referencia aparece y se usa sobre todo con resúmenes. BLEU mira cuánto de lo escrito está en la referencia y se usa sobre todo con traducciones.',
      en: 'ROUGE looks at how much of the reference appears, and is mostly used for summaries. BLEU looks at how much of what was written is in the reference, and is mostly used for translations.',
    },
    {
      es: 'BERTScore compara significados con embeddings, así que acepta otras palabras. En un texto corto puede no notar que cambió una palabra importante.',
      en: 'BERTScore compares meanings through embeddings, so it accepts other words. In a short text it may not notice that an important word changed.',
    },
    {
      es: 'Un conjunto de datos de referencia público ayuda a hacer la primera lista de modelos. Para decidir, use casos de su propio trabajo.',
      en: 'A public benchmark dataset helps you draw up the first list of models. To decide, use cases from your own work.',
    },
    {
      es: 'Un LLM como juez califica muchos textos según criterios escritos. Compare sus notas con las de personas, y deje en manos de personas el tono y los casos delicados.',
      en: 'An LLM as a judge grades many texts against written criteria. Compare its grades with people’s, and leave tone and sensitive cases to people.',
    },
    {
      es: 'Amazon Bedrock evalúa modelos de tres maneras: automática, con un modelo juez y con personas.',
      en: 'Amazon Bedrock evaluates models in three ways: automatic, with a judge model and with people.',
    },
  ],
  terms: [
    {
      id: 'reference-text',
      term: { es: 'texto de referencia', en: 'reference text' },
      definition: {
        es: 'Respuesta que se da por buena para un caso y con la que se comparan las del modelo.',
        en: 'An answer accepted as good for one case. The model’s answers are compared with it.',
      },
    },
    {
      id: 'rouge',
      term: { es: 'ROUGE', en: 'ROUGE' },
      definition: {
        es: 'Métrica que mira qué parte de las palabras de la referencia aparece en el texto del modelo. Se usa sobre todo con resúmenes.',
        en: 'A metric that looks at what share of the reference’s words appears in the model’s text. It is mostly used for summaries.',
      },
    },
    {
      id: 'bleu',
      term: { es: 'BLEU', en: 'BLEU' },
      definition: {
        es: 'Métrica que mira qué parte de lo que escribió el modelo está en la referencia, y castiga los textos demasiado cortos. Se usa sobre todo con traducciones.',
        en: 'A metric that looks at what share of what the model wrote is in the reference, and penalizes texts that are too short. It is mostly used for translations.',
      },
    },
    {
      id: 'bertscore',
      term: { es: 'BERTScore', en: 'BERTScore' },
      definition: {
        es: 'Métrica que compara el significado de un texto con el de su referencia por medio de embeddings. Acepta otras palabras para la misma idea.',
        en: 'A metric that compares the meaning of a text with that of its reference through embeddings. It accepts other words for the same idea.',
      },
    },
    {
      id: 'benchmark-dataset',
      term: { es: 'conjunto de datos de referencia', en: 'benchmark dataset' },
      definition: {
        es: 'Lista fija de preguntas o tareas, a menudo con sus respuestas, que resuelven varios modelos para poder compararlos.',
        en: 'A fixed list of questions or tasks, often with their answers, that several models work through so they can be compared.',
      },
    },
    {
      id: 'llm-as-a-judge',
      term: { es: 'LLM como juez', en: 'LLM-as-a-judge' },
      definition: {
        es: 'Un modelo califica las respuestas de otro según criterios escritos.',
        en: 'One model grades the answers of another against written criteria.',
      },
    },
    {
      id: 'faithfulness',
      term: { es: 'fidelidad', en: 'faithfulness' },
      definition: {
        es: 'La respuesta solo afirma lo que está en la fuente.',
        en: 'The answer only states what is in the source.',
      },
    },
    {
      id: 'human-evaluation',
      term: { es: 'evaluación humana', en: 'human-in-the-loop evaluation' },
      definition: {
        es: 'Evaluación en la que son personas quienes leen las respuestas de un modelo y las califican, o eligen la mejor de dos.',
        en: 'An evaluation in which people read a model’s answers and rate them, or pick the better of two.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-museum-labels',
      type: 'single',
      objective: 'choose-metric',
      prompt: {
        es: 'Un museo traduce sus letreros con un modelo y tiene traducciones hechas por profesionales. Quiere saber qué parte de lo que escribe el modelo está en esas traducciones, con un castigo cuando el texto queda corto. ¿Qué métrica usa?',
        en: 'A museum translates its labels with a model and has translations done by professionals. It wants to know what share of what the model writes is in those translations, with a penalty when the text falls short. Which metric does it use?',
      },
      hint: {
        es: 'Fíjese por cuál de los dos textos empieza la cuenta.',
        en: 'Look at which of the two texts the count starts with.',
      },
      options: [
        {
          id: 'bleu',
          text: { es: 'BLEU', en: 'BLEU' },
          correct: true,
          why: {
            es: 'La cuenta parte de lo que escribió el modelo, y eso es medir la precisión. BLEU se creó para la traducción automática.[^bleu-paper]',
            en: 'The count starts from what the model wrote, so it measures precision. BLEU was created for machine translation.[^bleu-paper]',
          },
        },
        {
          id: 'rouge',
          text: { es: 'ROUGE', en: 'ROUGE' },
          correct: false,
          why: {
            es: 'ROUGE hace la cuenta al revés: parte de la traducción profesional y mira cuánto de ella aparece. Se usa sobre todo con resúmenes.',
            en: 'ROUGE counts the other way around: it starts from the professional translation and looks at how much of it appears. It is mostly used for summaries.',
          },
        },
        {
          id: 'bertscore',
          text: { es: 'BERTScore', en: 'BERTScore' },
          correct: false,
          why: {
            es: 'BERTScore compara significados con embeddings. Le serviría al museo si quisiera aceptar sinónimos.',
            en: 'BERTScore compares meanings through embeddings. It would suit the museum if it wanted to accept synonyms.',
          },
        },
        {
          id: 'judge',
          text: { es: 'LLM como juez', en: 'LLM as a judge' },
          correct: false,
          why: {
            es: 'Un juez pone una nota según criterios escritos. El museo quiere una cuenta de palabras, que cuesta menos y da siempre el mismo resultado.',
            en: 'A judge gives a grade against written criteria. The museum wants a count of words, which costs less and always comes out the same.',
          },
        },
      ],
    },
    {
      id: 'practice-sunday-hours',
      type: 'single',
      objective: 'explain-metric-limits',
      prompt: {
        es: 'Una farmacia resume sus avisos con un modelo. La referencia es «La farmacia abre los domingos de 9 a 1». El modelo escribe «La farmacia no abre los domingos de 9 a 1», y ROUGE-1 le da 1, el máximo. ¿Por qué?',
        en: 'A pharmacy summarizes its notices with a model. The reference is “The pharmacy opens on Sundays from 9 to 1”. The model writes “The pharmacy never opens on Sundays from 9 to 1”, and ROUGE-1 gives it 1, the maximum. Why?',
      },
      hint: {
        es: 'Busque las palabras de la referencia, una por una, en el texto del modelo.',
        en: 'Look for the reference’s words, one by one, in the model’s text.',
      },
      options: [
        {
          id: 'all-there',
          text: {
            es: 'Aparecen todas las palabras de la referencia, y la que sobra no resta.',
            en: 'All the reference’s words appear, and the extra one takes nothing off.',
          },
          correct: true,
          why: {
            es: 'ROUGE-1 encuentra las 9 palabras de la referencia. El «no» cambia por completo el aviso y queda fuera de la cuenta.',
            en: 'ROUGE-1 finds the reference’s 9 words. The “never” turns the notice around and stays out of the count.',
          },
        },
        {
          id: 'same-topic',
          text: {
            es: 'Los dos avisos tratan del mismo horario, y ROUGE-1 compara los temas.',
            en: 'Both notices are about the same hours, and ROUGE-1 compares the topics.',
          },
          correct: false,
          why: {
            es: 'ROUGE-1 no sabe de qué trata un texto. Dos avisos sobre el mismo horario, dichos con otras palabras, sacarían un puntaje bajo.',
            en: 'ROUGE-1 doesn’t know what a text is about. Two notices about the same hours, put in different words, would get a low score.',
          },
        },
        {
          id: 'checked-hours',
          text: {
            es: 'La farmacia sí abre de 9 a 1, y ROUGE-1 comprobó ese horario.',
            en: 'The pharmacy does open from 9 to 1, and ROUGE-1 checked those hours.',
          },
          correct: false,
          why: {
            es: 'ROUGE compara dos textos y no consulta nada más. Para comprobar un horario hay que ir a la fuente.',
            en: 'ROUGE compares two texts and looks at nothing else. To check the hours, you have to go to the source.',
          },
        },
        {
          id: 'same-length',
          text: {
            es: 'ROUGE-1 mide el largo, y el de los dos textos es casi el mismo.',
            en: 'ROUGE-1 measures length, and the two texts are almost equally long.',
          },
          correct: false,
          why: {
            es: 'Dos textos del mismo largo sin palabras en común sacarían 0. La métrica que toma en cuenta el largo es BLEU.',
            en: 'Two texts of the same length with no words in common would get 0. The metric that takes length into account is BLEU.',
          },
        },
      ],
    },
    {
      id: 'practice-headline-synonyms',
      type: 'single',
      objective: 'choose-metric',
      prompt: {
        es: 'Alonso genera titulares para una agencia de noticias. Cada noticia tiene un titular de referencia, y el modelo suele usar sinónimos. Quiere un puntaje que los acepte, calculado a partir de los dos titulares y sin pedirle una opinión a otro modelo. ¿Qué le sirve?',
        en: 'Alonso generates headlines for a news agency. Each story has a reference headline, and the model tends to use synonyms. He wants a score that accepts them, calculated from the two headlines and without asking another model for an opinion. What should he use?',
      },
      hint: {
        es: 'Dos palabras distintas con un significado parecido tienen algo en común que se puede medir.',
        en: 'Two different words with a similar meaning have something in common that can be measured.',
      },
      options: [
        {
          id: 'embeddings',
          text: {
            es: 'BERTScore, que compara los embeddings de los dos titulares',
            en: 'BERTScore, which compares the embeddings of the two headlines',
          },
          correct: true,
          why: {
            es: 'Los embeddings de dos sinónimos se parecen, así que el puntaje no se hunde. Conviene revisar aparte los nombres y las cifras, porque una sola palabra puede cambiar la noticia.',
            en: 'The embeddings of two synonyms are alike, so the score doesn’t sink. Names and figures still need a separate check, because a single word can change the news.',
          },
        },
        {
          id: 'bleu-words',
          text: {
            es: 'BLEU, que busca en la referencia las palabras del modelo',
            en: 'BLEU, which looks for the model’s words in the reference',
          },
          correct: false,
          why: {
            es: 'Un sinónimo no está en la referencia, así que BLEU lo cuenta como una falla.',
            en: 'A synonym isn’t in the reference, so BLEU counts it as a miss.',
          },
        },
        {
          id: 'rouge-pairs',
          text: {
            es: 'ROUGE-2, que busca los pares de palabras de la referencia',
            en: 'ROUGE-2, which looks for the reference’s pairs of words',
          },
          correct: false,
          why: {
            es: 'Es todavía más estricto que ROUGE-1: si cambia una palabra, se pierden los pares en los que estaba.',
            en: 'It is even stricter than ROUGE-1: when one word changes, the pairs it was in are lost.',
          },
        },
        {
          id: 'judge-opinion',
          text: {
            es: 'Un LLM como juez, que califica y comenta cada titular',
            en: 'An LLM as a judge, which grades and comments on each headline',
          },
          correct: false,
          why: {
            es: 'Aceptaría sinónimos, pero su nota es la opinión de otro modelo, y Alonso no quiere eso.',
            en: 'It would accept synonyms, but its grade is another model’s opinion, which Alonso doesn’t want.',
          },
        },
      ],
    },
    {
      id: 'practice-top-of-ranking',
      type: 'single',
      objective: 'choose-approach',
      prompt: {
        es: 'Una aseguradora de viajes busca un modelo que les explique a los clientes qué cubre su póliza. Uno de los que compara tiene el mejor resultado en un conjunto público de matemáticas y ciencias. ¿Qué conviene hacer con ese dato?',
        en: 'A travel insurer is looking for a model that explains to customers what their policy covers. One of the models it is comparing has the best result on a public math and science benchmark. What should it do with that fact?',
      },
      hint: {
        es: 'Compare las preguntas del conjunto con las que harán los clientes.',
        en: 'Compare the questions in the benchmark with the ones customers will ask.',
      },
      options: [
        {
          id: 'keep-and-test',
          text: {
            es: 'Dejarlo en la lista y comparar a todos con preguntas reales de clientes',
            en: 'Keep it on the list and compare them all on real customer questions',
          },
          correct: true,
          why: {
            es: 'El resultado dice que es capaz en otra materia. Con las mismas preguntas reales para todos, la aseguradora ve cuál explica mejor sus pólizas.',
            en: 'The result says it is capable in another subject. With the same real questions for all of them, the insurer sees which one explains its policies best.',
          },
        },
        {
          id: 'choose-now',
          text: {
            es: 'Elegirlo ya, porque el primero en ciencias también explicará mejor una póliza',
            en: 'Choose it now, because the best at science will also explain a policy best',
          },
          correct: false,
          why: {
            es: 'Resolver ecuaciones y explicar una cobertura con palabras sencillas son tareas distintas. El conjunto solo midió la primera.',
            en: 'Solving equations and explaining coverage in plain words are different tasks. The benchmark only measured the first.',
          },
        },
        {
          id: 'discard-it',
          text: {
            es: 'Descartarlo, porque un modelo bueno en ciencias explica mal las pólizas',
            en: 'Discard it, because a model that is good at science explains policies badly',
          },
          correct: false,
          why: {
            es: 'El resultado tampoco dice eso. Puede ser bueno en las dos cosas, y solo se sabrá al ponerlo a explicar pólizas.',
            en: 'The result doesn’t say that either. It may be good at both, and the insurer will only find out by having it explain policies.',
          },
        },
        {
          id: 'repeat-benchmark',
          text: {
            es: 'Repetir el mismo conjunto público varias veces y quedarse con el mejor promedio',
            en: 'Run the same public benchmark several times and go with the best average',
          },
          correct: false,
          why: {
            es: 'El promedio sería más firme, y seguiría hablando de matemáticas y ciencias.',
            en: 'The average would be steadier, and it would still be about math and science.',
          },
        },
      ],
    },
    {
      id: 'practice-condolences',
      type: 'multiple',
      objective: 'choose-approach',
      prompt: {
        es: 'Una funeraria escribe mensajes de pésame con un modelo y los evalúa antes de usarlos. ¿Qué dos trabajos conviene dejar en manos de personas? Elija dos.',
        en: 'A funeral home writes condolence messages with a model and evaluates them before using them. Which two jobs should be left to people? Choose two.',
      },
      hint: {
        es: 'Aparte los trabajos que son una cuenta o una regla escrita aplicada miles de veces.',
        en: 'Set aside the jobs that are a count, or a written rule applied thousands of times.',
      },
      options: [
        {
          id: 'respectful-tone',
          text: {
            es: 'Decidir si un mensaje le sonará respetuoso a una familia de luto',
            en: 'Deciding whether a message will sound respectful to a grieving family',
          },
          correct: true,
          why: {
            es: 'El tono es subjetivo, y aquí un error lastima a alguien. Un juez puede ayudar a ordenar los mensajes, pero la decisión es de una persona.',
            en: 'Tone is subjective, and a mistake here hurts someone. A judge can help sort the messages, but the decision belongs to a person.',
          },
        },
        {
          id: 'audit-judge',
          text: {
            es: 'Comprobar con una muestra si las notas del modelo juez son justas',
            en: 'Checking on a sample whether the judge model’s grades are fair',
          },
          correct: true,
          why: {
            es: 'El juez se compara con personas. Si lo revisara otro modelo parecido, los dos podrían tener las mismas preferencias.',
            en: 'The judge is compared with people. If a similar model checked it, both could have the same preferences.',
          },
        },
        {
          id: 'count-shared',
          text: {
            es: 'Contar cuántas palabras de la referencia tiene cada mensaje',
            en: 'Counting how many of the reference’s words each message has',
          },
          correct: false,
          why: {
            es: 'Esa cuenta la hace ROUGE en un momento y sin equivocarse.',
            en: 'ROUGE does that count in a moment and without slips.',
          },
        },
        {
          id: 'compare-meaning',
          text: {
            es: 'Calcular cuánto se parece el significado de 3,000 mensajes al de sus referencias',
            en: 'Calculating how close the meaning of 3,000 messages is to that of their references',
          },
          correct: false,
          why: {
            es: 'Es el trabajo de BERTScore, porque cada mensaje ya tiene una referencia.',
            en: 'That is a job for BERTScore, because every message already has a reference.',
          },
        },
        {
          id: 'first-pass',
          text: {
            es: 'Revisar por primera vez si 3,000 mensajes cumplen una regla, como nombrar a la persona fallecida',
            en: 'Going through 3,000 messages for the first time to see if they follow a rule, such as naming the person who died',
          },
          correct: false,
          why: {
            es: 'Una regla escrita y muchos textos son un buen trabajo para un LLM como juez. Las personas revisan después una parte.',
            en: 'A written rule and many texts make a good job for an LLM as a judge. People check part of them afterward.',
          },
        },
      ],
    },
    {
      id: 'practice-five-lawyers',
      type: 'single',
      objective: 'describe-bedrock-evaluation',
      prompt: {
        es: 'Viviana dirige un despacho de abogados. Quiere usar Amazon Bedrock para que cinco de sus abogados lean las respuestas de dos modelos y digan cuál prefieren en cada caso. ¿Qué evaluación crea?',
        en: 'Viviana runs a law firm. She wants to use Amazon Bedrock so that five of her lawyers can read the answers of two models and say which one they prefer in each case. Which evaluation does she create?',
      },
      hint: {
        es: 'Pregúntese quién va a decidir qué respuesta es mejor.',
        en: 'Ask yourself who is going to decide which answer is better.',
      },
      options: [
        {
          id: 'human-team',
          text: {
            es: 'Una evaluación con personas, en la que los abogados son el equipo',
            en: 'An evaluation with people, in which the lawyers are the team',
          },
          correct: true,
          why: {
            es: 'El equipo lo elige usted, y puede ser de empleados o de expertos en el tema.[^human-worker-evaluations]',
            en: 'You choose the team, and it can be made up of employees or experts in the subject.[^human-worker-evaluations]',
          },
        },
        {
          id: 'automatic-reference',
          text: {
            es: 'Una evaluación automática, en la que los abogados escriben las referencias',
            en: 'An automatic evaluation, in which the lawyers write the references',
          },
          correct: false,
          why: {
            es: 'En ese tipo, Bedrock calcula métricas. Nadie lee las respuestas ni dice cuál prefiere.',
            en: 'In that kind, Bedrock calculates metrics. Nobody reads the answers or says which one they prefer.',
          },
        },
        {
          id: 'judge-as-lawyer',
          text: {
            es: 'Una evaluación con un modelo juez, que califica con criterios de los abogados',
            en: 'An evaluation with a judge model, which grades with the lawyers’ criteria',
          },
          correct: false,
          why: {
            es: 'Los abogados escribirían los criterios y otro modelo pondría las notas. Viviana quiere saber qué prefieren ellos.',
            en: 'The lawyers would write the criteria and another model would give the grades. Viviana wants to know what they prefer.',
          },
        },
        {
          id: 'public-legal-set',
          text: {
            es: 'Una evaluación automática con un conjunto público de preguntas de derecho',
            en: 'An automatic evaluation with a public dataset of legal questions',
          },
          correct: false,
          why: {
            es: 'Diría cuántas preguntas generales acierta cada modelo. No recoge lo que prefieren sus abogados.',
            en: 'It would say how many general questions each model gets right. It doesn’t collect what her lawyers prefer.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-podcast-notes',
      type: 'single',
      objective: 'choose-metric',
      prompt: {
        es: 'Un pódcast tiene los resúmenes de 60 episodios escritos por su editora. Quiere un puntaje que diga qué parte de las palabras de ella aparece en los resúmenes del modelo. ¿Qué conviene usar?',
        en: 'A podcast has summaries of 60 episodes written by its editor. It wants a score that says what share of her words appears in the model’s summaries. What should it use?',
      },
      options: [
        {
          id: 'rouge',
          text: { es: 'ROUGE', en: 'ROUGE' },
          correct: true,
          why: {
            es: 'La cuenta parte del texto de referencia, y eso es medir la exhaustividad. Si al modelo se le olvida un invitado, el puntaje baja.',
            en: 'The count starts from the reference text, so it measures recall. If the model forgets a guest, the score drops.',
          },
        },
        {
          id: 'bleu',
          text: { es: 'BLEU', en: 'BLEU' },
          correct: false,
          why: {
            es: 'BLEU parte del texto del modelo y mira cuánto de él está en la referencia. Se usa sobre todo con traducciones.',
            en: 'BLEU starts from the model’s text and looks at how much of it is in the reference. It is mostly used for translations.',
          },
        },
        {
          id: 'bertscore',
          text: { es: 'BERTScore', en: 'BERTScore' },
          correct: false,
          why: {
            es: 'BERTScore compara significados. Podría dar un puntaje alto aunque casi ninguna palabra de la editora apareciera.',
            en: 'BERTScore compares meanings. It could give a high score even if hardly any of the editor’s words appeared.',
          },
        },
        {
          id: 'judge',
          text: { es: 'LLM como juez', en: 'LLM as a judge' },
          correct: false,
          why: {
            es: 'Un juez da una opinión según criterios. Para contar palabras hay una métrica más barata.',
            en: 'A judge gives an opinion based on criteria. For counting words there is a cheaper metric.',
          },
        },
      ],
    },
    {
      id: 'quiz-no-references',
      type: 'multiple',
      objective: 'choose-metric',
      prompt: {
        es: 'Una escuela evalúa las respuestas que un modelo les da a las familias sobre el reglamento. El reglamento está por escrito, pero nadie ha escrito todavía una respuesta ideal para ninguna pregunta. ¿Qué dos cosas no puede hacer aún? Elija dos.',
        en: 'A school is evaluating the answers a model gives families about the school rules. The rules are in writing, but nobody has written an ideal answer to any of the questions yet. Which two things can’t it do for now? Choose two.',
      },
      options: [
        {
          id: 'compute-rouge',
          text: {
            es: 'Calcular ROUGE para cada respuesta',
            en: 'Calculate ROUGE for each answer',
          },
          correct: true,
          why: {
            es: 'ROUGE busca las palabras de un texto de referencia. Sin ese texto no hay nada que buscar.',
            en: 'ROUGE looks for the words of a reference text. Without that text there is nothing to look for.',
          },
        },
        {
          id: 'compute-bertscore',
          text: {
            es: 'Calcular BERTScore para cada respuesta',
            en: 'Calculate BERTScore for each answer',
          },
          correct: true,
          why: {
            es: 'BERTScore acepta otras palabras, pero también compara con una referencia.',
            en: 'BERTScore accepts other words, but it compares with a reference too.',
          },
        },
        {
          id: 'judge-courtesy',
          text: {
            es: 'Pedirle a un modelo juez que califique la cortesía',
            en: 'Ask a judge model to grade how polite they are',
          },
          correct: false,
          why: {
            es: 'El juez trabaja con criterios escritos. La escuela solo tiene que explicarle qué entiende por una respuesta cortés.',
            en: 'The judge works from written criteria. The school only has to explain what it considers a polite answer.',
          },
        },
        {
          id: 'teachers-rate',
          text: {
            es: 'Pedirles a dos maestras que califiquen cada respuesta del 1 al 5',
            en: 'Ask two teachers to rate each answer from 1 to 5',
          },
          correct: false,
          why: {
            es: 'Una persona puede calificar una respuesta sin tener una ideal a la vista.',
            en: 'A person can rate an answer without an ideal one in front of them.',
          },
        },
        {
          id: 'judge-faithful',
          text: {
            es: 'Pedirle a un modelo juez que compare cada respuesta con el reglamento',
            en: 'Ask a judge model to compare each answer with the school rules',
          },
          correct: false,
          why: {
            es: 'Eso mide la fidelidad. La comparación es con la fuente, que es el reglamento, y no hace falta una respuesta ideal.',
            en: 'That measures faithfulness. The comparison is with the source, which is the school rules, and it takes no ideal answer.',
          },
        },
      ],
    },
    {
      id: 'quiz-gate-number',
      type: 'single',
      objective: 'explain-metric-limits',
      prompt: {
        es: 'Una aerolínea compara los avisos de un modelo con los de su personal. La referencia es «Su vuelo sale a las 6:40 por la puerta 12», y el modelo escribe «Su vuelo sale a las 6:40 por la puerta 21». ROUGE y BERTScore dan puntajes altos. ¿Qué conviene hacer?',
        en: 'An airline compares a model’s notices with those of its staff. The reference is “Your flight leaves at 6:40 from gate 12”, and the model writes “Your flight leaves at 6:40 from gate 21”. ROUGE and BERTScore give high scores. What should the airline do?',
      },
      options: [
        {
          id: 'check-data',
          text: {
            es: 'Comprobar aparte los datos de cada aviso, como la puerta y la hora',
            en: 'Check the facts in each notice separately, such as the gate and the time',
          },
          correct: true,
          why: {
            es: 'Casi todo el texto es igual, y eso es lo que premian las dos métricas. El pasajero necesita justo el dato que cambió.',
            en: 'Almost all of the text is the same, which is what both metrics reward. The passenger needs the very detail that changed.',
          },
        },
        {
          id: 'two-agree',
          text: {
            es: 'Enviar el aviso, porque dos métricas distintas coinciden en que está bien',
            en: 'Send the notice, because two different metrics agree that it is right',
          },
          correct: false,
          why: {
            es: 'Las dos miden cuánto se parece el aviso a la referencia. Coinciden en que se parece, y la puerta sigue equivocada.',
            en: 'Both measure how close the notice is to the reference. They agree that it is close, and the gate is still wrong.',
          },
        },
        {
          id: 'switch-to-bleu',
          text: {
            es: 'Cambiar ROUGE por BLEU, que sí le daría un puntaje bajo a este aviso',
            en: 'Replace ROUGE with BLEU, which would give this notice a low score',
          },
          correct: false,
          why: {
            es: 'BLEU también cuenta palabras iguales, y aquí coinciden todas menos una.',
            en: 'BLEU counts matching words too, and here they all match except one.',
          },
        },
        {
          id: 'only-bertscore',
          text: {
            es: 'Quedarse con BERTScore, que nota un número cambiado porque compara significados',
            en: 'Keep BERTScore, which notices a changed number because it compares meanings',
          },
          correct: false,
          why: {
            es: 'Con textos cortos que se distinguen en una sola palabra, BERTScore puede no ser confiable.[^clarify-accuracy-evaluation] Aquí le dio un puntaje alto a la puerta equivocada.',
            en: 'With short texts that differ by a single word, BERTScore may not be reliable.[^clarify-accuracy-evaluation] Here it gave a high score to the wrong gate.',
          },
        },
      ],
    },
    {
      id: 'quiz-bakery-sign',
      type: 'single',
      objective: 'explain-metric-limits',
      prompt: {
        es: 'Un modelo traduce al español el letrero de una panadería. La referencia es «Cerramos temprano los feriados», y el modelo escribe «En días festivos, el local cierra antes de la hora habitual». BLEU da un puntaje muy bajo, y una traductora dice que la traducción es correcta. ¿Cómo se explica?',
        en: 'A model translates a bakery’s sign into English. The reference is “We close early on holidays”, and the model writes “The shop shuts ahead of its usual time when there is a public holiday”. BLEU gives a very low score, and a translator says the translation is correct. How can that be?',
      },
      options: [
        {
          id: 'other-words',
          text: {
            es: 'BLEU busca las mismas palabras, y la idea está dicha con otras.',
            en: 'BLEU looks for the same words, and the idea is put in different ones.',
          },
          correct: true,
          why: {
            es: 'La traductora comparó el sentido y BLEU comparó palabras. Los dos tienen razón, cada uno en lo suyo.',
            en: 'The translator compared the meaning and BLEU compared words. Both are right about what they looked at.',
          },
        },
        {
          id: 'made-for-summaries',
          text: {
            es: 'BLEU se hizo para resúmenes, y por eso falla con las traducciones.',
            en: 'BLEU was made for summaries, so it fails with translations.',
          },
          correct: false,
          why: {
            es: 'Es al revés. BLEU nació para la traducción automática,[^bleu-paper] y ROUGE, para los resúmenes.[^rouge-paper]',
            en: 'It is the other way around. BLEU was made for machine translation,[^bleu-paper] and ROUGE for summaries.[^rouge-paper]',
          },
        },
        {
          id: 'penalized-short',
          text: {
            es: 'BLEU castiga los textos cortos, y el del modelo es el más corto.',
            en: 'BLEU penalizes short texts, and the model’s is the shorter one.',
          },
          correct: false,
          why: {
            es: 'El texto del modelo tiene más del doble de palabras que la referencia. Aquí no hay castigo por corto.',
            en: 'The model’s text has more than twice as many words as the reference. There is no penalty for being short here.',
          },
        },
        {
          id: 'found-mistake',
          text: {
            es: 'BLEU encontró un error de sentido que la traductora no notó.',
            en: 'BLEU found a mistake in meaning that the translator missed.',
          },
          correct: false,
          why: {
            es: 'BLEU no entiende el sentido. Un puntaje bajo dice que hay pocas palabras iguales, y no dice por qué.',
            en: 'BLEU doesn’t understand the meaning. A low score says that few words match, and it doesn’t say why.',
          },
        },
      ],
    },
    {
      id: 'quiz-judge-picks-itself',
      type: 'single',
      objective: 'choose-approach',
      prompt: {
        es: 'Un vivero compara los consejos de riego de dos modelos. El juez es uno de esos dos modelos, y prefiere sus propios consejos en 9 de cada 10 casos. ¿Qué conviene hacer antes de creerle?',
        en: 'A plant nursery compares the watering advice of two models. The judge is one of those two models, and it prefers its own advice in 9 out of 10 cases. What should the nursery do before believing it?',
      },
      options: [
        {
          id: 'another-family',
          text: {
            es: 'Usar un juez de otra familia y comparar una muestra de sus notas con las de personas',
            en: 'Use a judge from another family and compare a sample of its grades with people’s',
          },
          correct: true,
          why: {
            es: 'Los modelos tienden a favorecer lo que se parece a sus propios textos.[^dev-experimenting-quality] Puede que ese modelo sea el mejor, pero esta nota no lo demuestra.',
            en: 'Models tend to favor what resembles their own texts.[^dev-experimenting-quality] That model may well be the better one, but this grade doesn’t prove it.',
          },
        },
        {
          id: 'trust-the-author',
          text: {
            es: 'Elegir ese modelo, porque quien escribe un consejo es quien mejor sabe calificarlo',
            en: 'Choose that model, because whoever writes a piece of advice can grade it best',
          },
          correct: false,
          why: {
            es: 'El autor y el juez repiten las mismas preferencias y los mismos errores. Hace falta otra mirada.',
            en: 'The author and the judge repeat the same preferences and the same mistakes. It takes another pair of eyes.',
          },
        },
        {
          id: 'remove-criteria',
          text: {
            es: 'Quitarle al juez los criterios escritos, para que no influyan en lo que prefiere',
            en: 'Take the written criteria away from the judge, so they don’t sway its preference',
          },
          correct: false,
          why: {
            es: 'Sin criterios, las preferencias del juez pesan más. Los criterios claros le dicen qué mirar.',
            en: 'Without criteria, the judge’s preferences weigh more. Clear criteria tell it what to look at.',
          },
        },
        {
          id: 'show-own-first',
          text: {
            es: 'Mostrarle siempre primero sus propios consejos, para que todos los casos sean iguales',
            en: 'Always show it its own advice first, so that every case is the same',
          },
          correct: false,
          why: {
            es: 'Eso suma otro problema, porque algunos jueces prefieren lo que leen primero.[^llm-judge-paper] Ayuda repetir cada caso con el orden cambiado.',
            en: 'That adds another problem, because some judges prefer what they read first.[^llm-judge-paper] Repeating each case with the order swapped helps.',
          },
        },
      ],
    },
    {
      id: 'quiz-fence-quotes',
      type: 'single',
      objective: 'choose-approach',
      prompt: {
        es: 'Una empresa que instala cercas quiere un modelo que redacte cotizaciones. Tiene 25 modelos en la lista y todavía no ha reunido casos propios. Esta semana solo necesita reducirla a cinco. ¿Cómo le ayudan los conjuntos de datos públicos?',
        en: 'A company that installs fences wants a model that drafts quotes. It has 25 models on its list and hasn’t gathered any cases of its own yet. This week it only needs to cut the list to five. How do public benchmarks help?',
      },
      options: [
        {
          id: 'shortlist-first',
          text: {
            es: 'Sus resultados en tareas parecidas acortan la lista, y luego deciden los casos propios.',
            en: 'Their results on similar tasks shorten the list, and its own cases decide later.',
          },
          correct: true,
          why: {
            es: 'Todos los modelos respondieron las mismas preguntas, así que la empresa puede compararlos antes de hacer una evaluación propia. Falta ver cuál redacta mejor la cotización de una cerca.',
            en: 'All the models answered the same questions, so the company can compare them before it runs an evaluation of its own. What remains is to see which one drafts a fence quote best.',
          },
        },
        {
          id: 'skip-own-cases',
          text: {
            es: 'El primero del ranking es el que necesita, y ya no tiene que reunir casos.',
            en: 'The first in the ranking is the one it needs, and it can stop gathering cases.',
          },
          correct: false,
          why: {
            es: 'El ranking dice quién gana con las preguntas del conjunto. Ninguna trata de sus cercas, sus materiales ni sus precios.',
            en: 'The ranking says who wins on the benchmark’s questions. None of them is about its fences, its materials or its prices.',
          },
        },
        {
          id: 'borrow-references',
          text: {
            es: 'Sus respuestas correctas sirven de textos de referencia para las cotizaciones.',
            en: 'Their right answers can be used as the reference texts for its quotes.',
          },
          correct: false,
          why: {
            es: 'Un texto de referencia es una buena respuesta para ese mismo caso. Las del conjunto responden a otras preguntas.',
            en: 'A reference text is a good answer to that same case. The ones in the benchmark answer other questions.',
          },
        },
        {
          id: 'no-use-yet',
          text: {
            es: 'No le ayudan todavía, porque un resultado público solo vale si hay casos propios.',
            en: 'They don’t help yet, because a public result only counts once it has its own cases.',
          },
          correct: false,
          why: {
            es: 'Los casos propios hacen falta para decidir. Para pasar de 25 a cinco, los resultados públicos ya dan una pista.',
            en: 'Its own cases are needed to decide. To go from 25 to five, the public results already give a clue.',
          },
        },
      ],
    },
    {
      id: 'quiz-optician-questions',
      type: 'single',
      objective: 'describe-bedrock-evaluation',
      prompt: {
        es: 'Una óptica tiene 200 preguntas de clientes, cada una con su respuesta correcta. Quiere que Amazon Bedrock calcule métricas con ellas, sin que otro modelo ni ninguna persona ponga notas. ¿Qué evaluación crea?',
        en: 'An eyeglass store has 200 questions from customers, each with its right answer. It wants Amazon Bedrock to calculate metrics with them, with no other model and no person giving grades. Which evaluation does it create?',
      },
      options: [
        {
          id: 'automatic-own',
          text: {
            es: 'Una automática, con sus propias preguntas y respuestas',
            en: 'An automatic one, with its own questions and answers',
          },
          correct: true,
          why: {
            es: 'La evaluación automática admite un conjunto propio, con la respuesta de referencia de cada pregunta.[^model-evaluation-prompt-datasets]',
            en: 'An automatic evaluation accepts a dataset of your own, with the reference answer to each question.[^model-evaluation-prompt-datasets]',
          },
        },
        {
          id: 'automatic-built-in',
          text: {
            es: 'Una automática, con los conjuntos que ya trae Bedrock',
            en: 'An automatic one, with the datasets that come with Bedrock',
          },
          correct: false,
          why: {
            es: 'El tipo es el correcto, pero esos conjuntos traen otras preguntas. La óptica quiere medir con las de sus clientes.',
            en: 'The kind is right, but those datasets have other questions. The store wants to measure with the ones from its customers.',
          },
        },
        {
          id: 'judge-model',
          text: {
            es: 'Una con un modelo juez, porque ya hay respuestas correctas',
            en: 'One with a judge model, because there are right answers already',
          },
          correct: false,
          why: {
            es: 'Un juez puede usar esas respuestas, pero es otro modelo el que pone las notas, y la óptica no quiere eso.',
            en: 'A judge can use those answers, but then another model gives the grades, which the store doesn’t want.',
          },
        },
        {
          id: 'human-team',
          text: {
            es: 'Una con personas, porque las preguntas vienen de clientes',
            en: 'One with people, because the questions come from customers',
          },
          correct: false,
          why: {
            es: 'El tipo depende de quién califica las respuestas. Quién hizo las preguntas no lo cambia.',
            en: 'The kind depends on who grades the answers. Who asked the questions doesn’t change it.',
          },
        },
      ],
    },
    {
      id: 'quiz-judge-report',
      type: 'multiple',
      objective: 'describe-bedrock-evaluation',
      prompt: {
        es: 'Una empresa de telefonía evalúa en Amazon Bedrock las respuestas de su asistente con un modelo juez. ¿Qué dos cosas obtiene? Elija dos.',
        en: 'A phone company uses a judge model in Amazon Bedrock to evaluate its assistant’s answers. Which two things does it get? Choose two.',
      },
      options: [
        {
          id: 'grades',
          text: {
            es: 'Notas para las respuestas, según los criterios elegidos',
            en: 'Grades for the answers, based on the chosen criteria',
          },
          correct: true,
          why: {
            es: 'La empresa elige qué se califica, por ejemplo la fidelidad o el tono profesional, y puede agregar criterios propios, como la cortesía.[^model-evaluation-metrics]',
            en: 'The company chooses what is graded, for example faithfulness or a professional tone, and can add criteria of its own, such as politeness.[^model-evaluation-metrics]',
          },
        },
        {
          id: 'explanations',
          text: {
            es: 'Una explicación de por qué cada respuesta sacó su nota',
            en: 'An explanation of why each answer got its grade',
          },
          correct: true,
          why: {
            es: 'Leerla ayuda a ver si el juez entendió el criterio. ROUGE y BLEU dan solo un número.',
            en: 'Reading it helps you see whether the judge understood the criterion. ROUGE and BLEU only give a number.',
          },
        },
        {
          id: 'corrected-model',
          text: {
            es: 'Una versión del asistente que ya aprendió de sus errores',
            en: 'A version of the assistant that has learned from its mistakes',
          },
          correct: false,
          why: {
            es: 'Evaluar mide y no cambia el modelo. Con los resultados, la empresa decide qué corregir.',
            en: 'Evaluating measures and doesn’t change the model. The company uses the results to decide what to fix.',
          },
        },
        {
          id: 'expert-votes',
          text: {
            es: 'Los votos de un equipo de expertos sobre cada respuesta',
            en: 'The votes of a team of experts on each answer',
          },
          correct: false,
          why: {
            es: 'Eso sale de una evaluación con personas, que es otro tipo. Conviene hacerla con una muestra, para revisar al juez.',
            en: 'That comes from an evaluation with people, which is another kind. It is worth doing on a sample, to check the judge.',
          },
        },
        {
          id: 'guaranteed-truth',
          text: {
            es: 'La garantía de que las respuestas con buena nota son ciertas',
            en: 'A guarantee that the answers with good grades are true',
          },
          correct: false,
          why: {
            es: 'El juez también es un modelo y puede equivocarse. Su nota es una pista, y una persona tiene que comprobarla.',
            en: 'The judge is a model too and can be wrong. Its grade is a clue, and a person has to check it.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-rouge',
      front: {
        es: '¿Qué mira ROUGE y con qué textos se usa más?',
        en: 'What does ROUGE look at, and what is it mostly used for?',
      },
      back: {
        es: 'Qué parte de las palabras de la referencia aparece en el texto del modelo. Se usa más con resúmenes.',
        en: 'What share of the reference’s words appears in the model’s text. It is mostly used for summaries.',
      },
    },
    {
      id: 'card-bleu',
      front: {
        es: '¿Qué mira BLEU y con qué textos se usa más?',
        en: 'What does BLEU look at, and what is it mostly used for?',
      },
      back: {
        es: 'Qué parte de lo que escribió el modelo está en la referencia, con un castigo si es corto. Se usa más con traducciones.',
        en: 'What share of what the model wrote is in the reference, with a penalty if it is short. It is mostly used for translations.',
      },
    },
    {
      id: 'card-bertscore',
      front: {
        es: '¿Por qué BERTScore acepta sinónimos?',
        en: 'Why does BERTScore accept synonyms?',
      },
      back: {
        es: 'Porque compara embeddings, que dicen cuánto se parecen los significados. En un texto corto puede no notar una palabra importante que cambió.',
        en: 'Because it compares embeddings, which show how alike the meanings are. In a short text it may not notice an important word that changed.',
      },
    },
    {
      id: 'card-high-score',
      front: {
        es: 'Un resumen saca un ROUGE muy alto. ¿Es cierto lo que dice?',
        en: 'A summary gets a very high ROUGE. Is what it says true?',
      },
      back: {
        es: 'ROUGE no lo sabe. Solo dice que repite las palabras de la referencia. Para saber si es cierto, compárelo con la fuente.',
        en: 'ROUGE can’t tell. It only says that the summary repeats the reference’s words. To find out whether it is true, compare it with the source.',
      },
    },
    {
      id: 'card-two-references',
      front: {
        es: '¿En qué se diferencian un texto de referencia y un conjunto de datos de referencia?',
        en: 'How is a reference text different from a benchmark dataset?',
      },
      back: {
        es: 'El texto es una buena respuesta para un solo caso. El conjunto es una lista fija de muchos casos para comparar modelos.',
        en: 'The text is a good answer to a single case. The dataset is a fixed list of many cases for comparing models.',
      },
    },
    {
      id: 'card-judge',
      front: {
        es: '¿Qué hace un LLM como juez, y cómo se revisa?',
        en: 'What does an LLM as a judge do, and how do you check it?',
      },
      back: {
        es: 'Califica las respuestas de otro modelo según criterios escritos. Para revisarlo, compare sus notas con las de personas en una muestra.',
        en: 'It grades another model’s answers against written criteria. To check it, compare its grades with people’s on a sample.',
      },
    },
    {
      id: 'card-faithfulness',
      front: {
        es: 'Un resumen es fiel al acta. ¿Puede estar mal de todos modos?',
        en: 'A summary is faithful to the minutes. Can it still be bad?',
      },
      back: {
        es: 'Sí. Fiel quiere decir que solo afirma lo que está en la fuente. Puede dejar fuera lo principal.',
        en: 'Yes. Faithful means that it only states what is in the source. It can still leave out the main thing.',
      },
    },
    {
      id: 'card-bedrock-kinds',
      front: {
        es: '¿De qué tres maneras evalúa modelos Amazon Bedrock?',
        en: 'In which three ways does Amazon Bedrock evaluate models?',
      },
      back: {
        es: 'Automática, con métricas calculadas; con un modelo juez, que pone notas y las explica; y con personas que usted elige.',
        en: 'Automatic, with computed metrics; with a judge model, which gives grades and explains them; and with people you choose.',
      },
    },
  ],
}
