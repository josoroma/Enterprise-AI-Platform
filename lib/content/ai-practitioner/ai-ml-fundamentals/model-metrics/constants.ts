import type { Lesson } from '@/lib/content/schema'

export const MODEL_METRICS: Lesson = {
  id: 'model-metrics',
  title: {
    es: 'La exactitud sola puede engañar',
    en: 'Accuracy alone can mislead',
  },
  summary: {
    es: 'Un modelo que acierta el 95% de los días puede no servir de nada. Calcule su precisión y su exhaustividad, elija cuál mirar según lo que cuesta cada error y averigüe si valió lo que costó.',
    en: 'A model that is right on 95% of days can still be useless. Calculate its precision and recall, choose which one to watch based on what each mistake costs, and find out whether it was worth its price.',
  },
  minutes: 32,
  reviewed: '2026-12-15',
  objectives: [
    {
      id: 'doubt-accuracy',
      text: {
        es: 'Explicar por qué una exactitud alta puede esconder un modelo inútil cuando el caso que importa es raro.',
        en: 'Explain why high accuracy can hide a useless model when the case that matters is rare.',
      },
      tasks: ['1.3'],
      sections: ['always-no', 'four-outcomes'],
    },
    {
      id: 'compute-metrics',
      text: {
        es: 'Calcular la exactitud, la precisión y la exhaustividad a partir de cuatro conteos, e interpretar la puntuación F1.',
        en: 'Calculate accuracy, precision and recall from four counts, and interpret the F1 score.',
      },
      tasks: ['1.3'],
      sections: ['four-outcomes', 'precision-and-recall'],
    },
    {
      id: 'choose-metric',
      text: {
        es: 'Elegir la métrica y el umbral según el error que más cuesta.',
        en: 'Choose the metric and the threshold based on the mistake that costs the most.',
      },
      tasks: ['1.3'],
      sections: ['costlier-mistake'],
    },
    {
      id: 'business-metrics',
      text: {
        es: 'Evaluar un modelo con métricas de negocio: costos de desarrollo, costo por usuario, ROI y comentarios de clientes.',
        en: 'Evaluate a model with business metrics: development costs, cost per user, ROI and customer feedback.',
      },
      tasks: ['1.3'],
      sections: ['worth-it'],
    },
  ],
  sections: [
    {
      id: 'always-no',
      title: {
        es: 'Decir siempre «no habrá granizo» acierta el 95% de los días',
        en: 'Always saying “no hail” is right on 95% of days',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Lautaro coordina una cooperativa de 50 productores de uva en Mendoza, Argentina. Unas mallas protegen las vides del granizo, si alguien las cierra a tiempo. Cerrarlas cuesta 300 dólares por día en jornales, y cada granizada con las mallas abiertas cuesta 6,000. La cooperativa y todas sus cifras son inventadas.',
            en: 'Lautaro runs a cooperative of 50 grape growers in Mendoza, Argentina. Nets protect the vines from hail, as long as someone closes them in time. Closing them costs $300 a day in wages, and each hailstorm with the nets open costs $6,000. The cooperative and all its figures are invented.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Un vendedor le ofrece un modelo que avisa cada mañana si va a granizar. «Acierta el 95% de los días», le dice. Lo probó con los 200 días de la temporada pasada, que son sus datos de evaluación (evaluation data): ejemplos que se apartan antes de entrenar, para probar el modelo con casos que no vio.',
            en: 'A salesman offers him a model that warns each morning if hail is coming. “It’s right on 95% of days,” he says. He tested it on the 200 days of last season, which are its evaluation data (datos de evaluación): examples set aside before training, to test the model on cases it has not seen.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Lautaro abre su cuaderno y ve que granizó en 10 de esos 200 días. Entonces imagina un papel pegado en la pared que todas las mañanas dice «Hoy no habrá granizo». El papel habría acertado los otros 190 días, y 190 ÷ 200 = 95%. Acierta tanto como el modelo y no avisa de ninguna granizada.',
            en: 'Lautaro opens his notebook and sees that hail fell on 10 of those 200 days. Then he imagines a piece of paper taped to the wall that says “No hail today” every morning. The paper would have been right on the other 190 days, and 190 ÷ 200 = 95%. It is right as often as the model and doesn’t warn of a single hailstorm.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La cifra del vendedor es la [[accuracy|exactitud]] (accuracy) del modelo, la parte de todas las respuestas que son correctas.[^sagemaker-canvas-metrics] En esa cuenta, un día tranquilo vale lo mismo que un día de granizo. Como hubo 190 días tranquilos, el 95% dice muy poco de los 10 que le importan a Lautaro.',
            en: 'The salesman’s figure is the model’s [[accuracy|accuracy]] (exactitud), the share of all answers that are right.[^sagemaker-canvas-metrics] In that calculation, a calm day counts as much as a day of hail. Since 190 days were calm, the 95% says very little about the 10 that matter to Lautaro.',
          },
        },
        {
          kind: 'callout',
          tone: 'idea',
          title: {
            es: 'Calcule primero cuánto acierta quien siempre dice que no',
            en: 'First calculate how often someone who always says “no” is right',
          },
          body: {
            es: 'Si 2 de cada 100 paquetes llegan rotos, quien siempre dice «llegará bien» acierta el 98% y no encuentra ninguno. Cuando el caso que usted busca es raro, la exactitud puede ser alta aunque el modelo no sirva.[^google-accuracy-precision-recall] Haga esa cuenta antes de juzgar un porcentaje.',
            en: 'If 2 in every 100 packages arrive broken, someone who always says “it will arrive fine” is right 98% of the time and finds none of them. When the case you are looking for is rare, accuracy can be high even if the model is useless.[^google-accuracy-precision-recall] Do that calculation before you judge a percentage.',
          },
        },
      ],
    },
    {
      id: 'four-outcomes',
      title: {
        es: 'Cada respuesta del modelo cae en una de cuatro casillas',
        en: 'Each of the model’s answers lands in one of four boxes',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Avisar o no avisar es una clasificación (classification): predecir a qué categoría pertenece un caso. El modelo le da a cada día un puntaje de 0 a 1. Cuanto más seguro está de que va a granizar, más alto es el puntaje. Una persona elige desde qué puntaje se avisa, y ese valor es el [[threshold|umbral]] (threshold).[^google-thresholds] El vendedor lo puso en 0.6.',
            en: 'Deciding whether to warn is a classification (clasificación): predicting which category a case belongs to. The model gives each day a score from 0 to 1. The surer it is that hail is coming, the higher the score. A person chooses the score at which it starts to warn, and that value is the [[threshold|threshold]] (umbral).[^google-thresholds] The salesman set it at 0.6.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En el laboratorio, active primero la comparación con el papel que siempre dice «no», debajo del gráfico. Después apáguela, mueva el umbral hacia los dos lados y fíjese en las falsas alarmas y en las granizadas que se escapan. Al final, busque el umbral con el que la temporada cuesta menos y pulse «Responder con este valor». También verá la precisión (precision), que es la parte de los avisos que acertaron, y la exhaustividad (recall), que es la parte de las granizadas que tuvieron aviso. F1 junta las dos.',
            en: 'In the lab, first turn on the comparison with the piece of paper that always says “no”, below the chart. Then turn it off, move the threshold both ways and watch the false alarms and the missed hailstorms. Finally, look for the threshold where the season costs least and press “Answer with this value”. You’ll also see precision (precisión), the share of alerts that were right, and recall (exhaustividad), the share of hailstorms that had an alert. F1 combines the two.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'threshold-metrics',
            words: {
              hit: { es: 'Granizo', en: 'Hail' },
              other: { es: 'Sin granizo', en: 'No hail' },
              alert: { es: 'Cerrar las mallas', en: 'Close the nets' },
              things: { es: 'días', en: 'days' },
              paper: {
                es: 'Un papel que siempre dice «no»',
                en: 'A piece of paper that always says “no”',
              },
            },
            hits: [95, 91, 86, 78, 71, 62, 55, 47, 34, 22],
            others: [85, 47, 26, 14, 8, 4, 3, 2, 1, 0],
            costs: { perAlert: 300, perMiss: 6000 },
            start: 6,
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Al subir el umbral, el modelo avisa menos: hay menos falsas alarmas y se le escapan más granizadas. Al bajarlo ocurre lo contrario.[^sagemaker-autopilot-metrics][^google-accuracy-precision-recall] De 0.6 a 0.9, las falsas alarmas pasan de 6 a 0 y las granizadas sin aviso, de 4 a 8.',
            en: 'When you raise the threshold, the model warns less: there are fewer false alarms and more missed hailstorms. When you lower it, the opposite happens.[^sagemaker-autopilot-metrics][^google-accuracy-precision-recall] From 0.6 to 0.9, false alarms go from 6 to 0 and missed hailstorms from 4 to 8.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Con el umbral en 0.6, el modelo acierta 190 de los 200 días, igual que el papel, pero en 6 de esos días sí granizó y hubo aviso. Para ver esa diferencia hay que contar por separado cada tipo de acierto y de error. La tabla que lo hace se llama [[confusion-matrix|matriz de confusión]] (confusion matrix).[^google-thresholds]',
            en: 'With the threshold at 0.6, the model is right on 190 of the 200 days, the same as the paper, but on 6 of those days there was hail and it warned. To see that difference you have to count each kind of right and wrong answer separately. The table that does it is called a [[confusion-matrix|confusion matrix]] (matriz de confusión).[^google-thresholds]',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Los 200 días con el umbral en 0.6',
            en: 'The 200 days with the threshold at 0.6',
          },
          columns: [
            { es: 'El modelo', en: 'The model' },
            { es: 'Granizó', en: 'It hailed' },
            { es: 'No granizó', en: 'It didn’t hail' },
          ],
          rows: [
            [
              { es: 'Avisó', en: 'Warned' },
              {
                es: '**6** granizadas con aviso (verdaderos positivos)',
                en: '**6** hailstorms with an alert (true positives)',
              },
              {
                es: '**6** falsas alarmas (falsos positivos)',
                en: '**6** false alarms (false positives)',
              },
            ],
            [
              { es: 'No avisó', en: 'Didn’t warn' },
              {
                es: '**4** granizadas sin aviso (falsos negativos)',
                en: '**4** missed hailstorms (false negatives)',
              },
              {
                es: '**184** días tranquilos (verdaderos negativos)',
                en: '**184** calm days (true negatives)',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'En esos nombres, «positivo» quiere decir que el modelo avisó, aunque la noticia sea mala. «Verdadero» o «falso» dice si tuvo razón. Un [[false-positive|falso positivo]] (false positive) es una falsa alarma, y un [[false-negative|falso negativo]] (false negative) es una granizada que llegó sin aviso. La exactitud suma las dos casillas verdaderas: (6 + 184) ÷ 200 = 95%.',
            en: 'In those names, “positive” means that the model warned, even when the news is bad. “True” or “false” says whether it was right. A [[false-positive|false positive]] (falso positivo) is a false alarm, and a [[false-negative|false negative]] (falso negativo) is a hailstorm that came with no alert. Accuracy adds up the two true boxes: (6 + 184) ÷ 200 = 95%.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-burnt-toast',
            type: 'single',
            objective: 'compute-metrics',
            prompt: {
              es: 'Emeka tuesta pan y suena la alarma de incendios de su cocina. No hay ningún incendio. Si «positivo» quiere decir que la alarma anuncia un incendio, ¿en qué casilla cae este caso?',
              en: 'Emeka is making toast and the fire alarm in his kitchen goes off. There is no fire. If “positive” means that the alarm reports a fire, which box does this case go in?',
            },
            options: [
              {
                id: 'false-positive',
                text: {
                  es: 'Falso positivo, porque sonó sin que hubiera fuego.',
                  en: 'False positive, because it went off with no fire.',
                },
                correct: true,
                why: {
                  es: 'Es positivo porque la alarma avisó, y falso porque se equivocó. En la tabla de Lautaro iría con las 6 falsas alarmas.',
                  en: 'It is positive because the alarm warned, and false because it was wrong. In Lautaro’s table it would go with the 6 false alarms.',
                },
              },
              {
                id: 'false-negative',
                text: {
                  es: 'Falso negativo, porque sonar por un pan es un error.',
                  en: 'False negative, because going off over toast is a mistake.',
                },
                correct: false,
                why: {
                  es: 'Es un error, pero del otro tipo. En un falso negativo hay fuego y la alarma no suena.',
                  en: 'It is a mistake, but of the other kind. In a false negative there is a fire and the alarm stays silent.',
                },
              },
              {
                id: 'true-positive',
                text: {
                  es: 'Verdadero positivo, porque sonó, y para eso está.',
                  en: 'True positive, because it went off, and that is its job.',
                },
                correct: false,
                why: {
                  es: 'Para ser verdadero, el aviso tiene que coincidir con un incendio. Aquí solo había humo del pan.',
                  en: 'To be true, the alert has to match a real fire. Here there was only smoke from the toast.',
                },
              },
              {
                id: 'true-negative',
                text: {
                  es: 'Verdadero negativo, porque es verdad que no había fuego.',
                  en: 'True negative, because it is true that there was no fire.',
                },
                correct: false,
                why: {
                  es: 'Un verdadero negativo es una noche sin fuego y con la alarma en silencio. Esta alarma sonó.',
                  en: 'A true negative is a night with no fire and a silent alarm. This one went off.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'precision-and-recall',
      title: {
        es: 'La precisión mira los avisos y la exhaustividad mira las granizadas',
        en: 'Precision looks at the alerts and recall looks at the hailstorms',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Antes de confiar en el modelo, Lautaro quiere saber dos cosas. Cuando avisa, ¿cuántas veces tiene razón? Avisó 12 días y granizó en 6 de ellos: un 50%. Esa es la [[precision|precisión]].[^sagemaker-canvas-metrics]',
            en: 'Before he trusts the model, Lautaro wants to know two things. When it warns, how often is it right? It warned on 12 days and hail fell on 6 of them: 50%. That is its [[precision|precision]].[^sagemaker-canvas-metrics]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La otra pregunta es de cuántas granizadas avisó. Hubo 10, y 6 tuvieron aviso: un 60%. Esa es la [[recall|exhaustividad]].[^sagemaker-canvas-metrics] Las dos cuentas parten de los mismos 6 aciertos. La precisión los divide entre los avisos, y la exhaustividad, entre las granizadas.',
            en: 'The other question is how many hailstorms it warned of. There were 10, and 6 of them had an alert: 60%. That is its [[recall|recall]].[^sagemaker-canvas-metrics] Both calculations start from the same 6 right alerts. Precision divides them by the alerts, and recall divides them by the hailstorms.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La [[f1-score|puntuación F1]] (F1 score) junta las dos en un solo número de 0 a 1.[^sagemaker-canvas-metrics] Es alta solo si las dos lo son, porque se queda cerca de la peor.[^google-accuracy-precision-recall] Con el umbral en 0.9, por ejemplo, la precisión es del 100% y la exhaustividad, del 20%. El promedio sería del 60% (0.60), y F1 da 0.33.',
            en: 'The [[f1-score|F1 score]] (puntuación F1) combines the two in a single number from 0 to 1.[^sagemaker-canvas-metrics] It is high only when both are, because it stays close to the worse one.[^google-accuracy-precision-recall] With the threshold at 0.9, for example, precision is 100% and recall is 20%. The average would be 60% (0.60), and F1 comes out at 0.33.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La exactitud, la precisión, la exhaustividad y F1 son métricas (metrics): números que dicen qué tan bien hace su trabajo un modelo.',
            en: 'Accuracy, precision, recall and F1 are metrics (métricas): numbers that tell you how well a model does its job.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Las cuatro métricas con el umbral en 0.6',
            en: 'The four metrics with the threshold at 0.6',
          },
          columns: [
            { es: 'Métrica', en: 'Metric' },
            { es: 'Qué pregunta responde', en: 'The question it answers' },
            { es: 'La cuenta', en: 'The calculation' },
          ],
          rows: [
            [
              { es: 'Exactitud', en: 'Accuracy' },
              {
                es: 'De las 200 respuestas, ¿cuántas son correctas?',
                en: 'Of the 200 answers, how many are right?',
              },
              {
                es: '190 ÷ 200, el 95%',
                en: '190 ÷ 200, or 95%',
              },
            ],
            [
              { es: 'Precisión', en: 'Precision' },
              {
                es: 'De los 12 avisos, ¿cuántos fueron ciertos?',
                en: 'Of the 12 alerts, how many were right?',
              },
              {
                es: '6 ÷ 12, el 50%',
                en: '6 ÷ 12, or 50%',
              },
            ],
            [
              { es: 'Exhaustividad', en: 'Recall' },
              {
                es: 'De las 10 granizadas, ¿cuántas tuvieron aviso?',
                en: 'Of the 10 hailstorms, how many had an alert?',
              },
              {
                es: '6 ÷ 10, el 60%',
                en: '6 ÷ 10, or 60%',
              },
            ],
            [
              { es: 'Puntuación F1', en: 'F1 score' },
              {
                es: '¿Son altas a la vez la precisión y la exhaustividad?',
                en: 'Are precision and recall high at the same time?',
              },
              {
                es: '0.55, casi el promedio, porque están cerca',
                en: '0.55, almost the average, because they are close',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'La exhaustividad sola también puede engañar',
            en: 'Recall alone can mislead too',
          },
          body: {
            es: 'Un papel que dijera «Hoy habrá granizo» los 200 días avisaría de las 10 granizadas. Su exhaustividad sería del 100% y su precisión, del 5%. Predecir siempre «sí» da una exhaustividad perfecta, así que mire las dos.[^sagemaker-canvas-metrics]',
            en: 'A piece of paper that said “Hail today” on all 200 days would warn of all 10 hailstorms. Its recall would be 100% and its precision 5%. Always predicting “yes” gives perfect recall, so look at both.[^sagemaker-canvas-metrics]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-elevator-alerts',
            type: 'single',
            objective: 'compute-metrics',
            prompt: {
              es: 'Cada mañana, un modelo predice si el ascensor de un edificio se va a averiar ese día. En un año avisó 20 veces y acertó 5. Hubo 6 averías en total. ¿Qué problema tiene?',
              en: 'Each morning, a model predicts whether a building’s elevator will break down that day. In a year it warned 20 times and was right 5 times. There were 6 breakdowns in all. What is its problem?',
            },
            options: [
              {
                id: 'false-alarms',
                text: {
                  es: 'Da muchas falsas alarmas: su precisión es del 25%.',
                  en: 'It raises many false alarms: its precision is 25%.',
                },
                correct: true,
                why: {
                  es: '5 ÷ 20 = 25%. Las otras 15 veces alguien revisó un ascensor que estaba bien. Su exhaustividad es buena: 5 de 6, un 83%.',
                  en: '5 ÷ 20 = 25%. The other 15 times someone checked an elevator that was fine. Its recall is good: 5 of 6, or 83%.',
                },
              },
              {
                id: 'missed-breakdowns',
                text: {
                  es: 'Se le escapan casi todas las averías: su exhaustividad es del 25%.',
                  en: 'It misses almost every breakdown: its recall is 25%.',
                },
                correct: false,
                why: {
                  es: 'El 25% sale de dividir entre los avisos, y eso es la precisión. De las 6 averías se le escapó una.',
                  en: 'The 25% comes from dividing by the alerts, and that is precision. Of the 6 breakdowns, it missed one.',
                },
              },
              {
                id: 'wrong-most-days',
                text: {
                  es: 'Se equivoca la mayoría de los días: su exactitud es del 25%.',
                  en: 'It is wrong on most days: its accuracy is 25%.',
                },
                correct: false,
                why: {
                  es: 'La exactitud cuenta también los días sin aviso ni avería. Con 16 errores en 365 días, pasa del 95%.',
                  en: 'Accuracy also counts the days with no alert and no breakdown. With 16 mistakes in 365 days, it is above 95%.',
                },
              },
              {
                id: 'no-problem',
                text: {
                  es: 'Ninguno: avisó de 5 de las 6 averías y su precisión es del 83%.',
                  en: 'None: it warned of 5 of the 6 breakdowns and its precision is 83%.',
                },
                correct: false,
                why: {
                  es: 'Ese 83% es la exhaustividad, porque divide entre las averías. La precisión mira los avisos, y 15 de 20 fueron falsos.',
                  en: 'That 83% is recall, because it divides by the breakdowns. Precision looks at the alerts, and 15 of 20 were false.',
                },
              },
            ],
          },
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'La guía en español usa «precisión» con dos sentidos',
            en: 'The Spanish exam guide uses “precisión” in two senses',
          },
          body: {
            es: 'En la lista de métricas, la guía escribe «exactitud» para accuracy y «precisión» para precision.[^aif-c01-domain-1-es] Las alucinaciones (hallucinations) son respuestas falsas o inventadas que un modelo da con la misma seguridad que las verdaderas. Cuando la guía trata de ellas, pide «mejorar la precisión de los resultados», y la versión en inglés dice accuracy.[^aif-c01-domain-5-es][^aif-c01-domain-5] Ahí «precisión» quiere decir que las respuestas sean correctas.',
            en: 'If you take the exam in Spanish, the guide’s list of metrics has “exactitud” for accuracy and “precisión” for precision.[^aif-c01-domain-1-es] Hallucinations (alucinaciones) are false or made-up answers that a model gives as confidently as true ones. Where the guide covers them, it writes “precisión” and the English version says accuracy.[^aif-c01-domain-5-es][^aif-c01-domain-5] There, “precisión” means that the answers are correct.',
          },
        },
      ],
    },
    {
      id: 'costlier-mistake',
      title: {
        es: 'El error más caro decide qué métrica mirar',
        en: 'The costlier mistake decides which metric to watch',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Cada aviso cuesta 300 dólares, porque alguien cierra las mallas. Una granizada sin aviso cuesta 6,000, lo mismo que cerrarlas 20 días. Con el umbral del vendedor, la temporada suma 12 avisos y 4 granizadas sin aviso: 3,600 + 24,000 = 27,600 dólares.',
            en: 'Each alert costs $300, because someone closes the nets. A missed hailstorm costs $6,000, the same as closing them on 20 days. With the salesman’s threshold, the season adds up to 12 alerts and 4 missed hailstorms: 3,600 + 24,000 = $27,600.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Casi todo ese dinero se va en las granizadas que se escaparon. A Lautaro le conviene una exhaustividad más alta, aunque vengan más falsas alarmas.',
            en: 'Almost all of that money goes to the hailstorms it missed. Lautaro is better off with higher recall, even if more false alarms come with it.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'La misma temporada con dos umbrales',
            en: 'The same season with two thresholds',
          },
          columns: [
            { es: 'Umbral', en: 'Threshold' },
            { es: '0.6, el del vendedor', en: '0.6, the salesman’s' },
            { es: '0.3, el más barato', en: '0.3, the cheapest' },
          ],
          rows: [
            [
              { es: 'Falsas alarmas', en: 'False alarms' },
              { es: '6', en: '6' },
              { es: '32', en: '32' },
            ],
            [
              { es: 'Granizadas sin aviso', en: 'Missed hailstorms' },
              { es: '4', en: '4' },
              { es: '1', en: '1' },
            ],
            [
              { es: 'Exactitud', en: 'Accuracy' },
              { es: '95%', en: '95%' },
              { es: '83.5%', en: '83.5%' },
            ],
            [
              { es: 'Precisión', en: 'Precision' },
              { es: '50%', en: '50%' },
              { es: '22%', en: '22%' },
            ],
            [
              { es: 'Exhaustividad', en: 'Recall' },
              { es: '60%', en: '60%' },
              { es: '90%', en: '90%' },
            ],
            [
              { es: 'Puntuación F1', en: 'F1 score' },
              { es: '0.55', en: '0.55' },
              { es: '0.35', en: '0.35' },
            ],
            [
              { es: 'Costo en dólares', en: 'Cost' },
              { es: '27,600', en: '$27,600' },
              { es: '**18,300**', en: '**$18,300**' },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Con 0.3, el modelo avisa 29 días más que con 0.6, y eso cuesta 8,700 dólares. A cambio avisa de otras tres granizadas, que sin aviso costarían 18,000. La exactitud baja al 83.5%, y la temporada cuesta 18,300 dólares en lugar de los 60,000 que cuesta con el papel. Con 0.2 avisaría de las 10 granizadas, pero daría 58 falsas alarmas y la temporada costaría 20,400.',
            en: 'At 0.3, the model warns on 29 more days than at 0.6, and that costs $8,700. In return it warns of three more hailstorms, which would cost $18,000 if it missed them. Accuracy drops to 83.5%, and the season costs $18,300 instead of the $60,000 it costs with the paper. At 0.2 it would warn of all 10 hailstorms, but it would raise 58 false alarms and the season would cost $20,400.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Con 0.7, la exactitud (96%) y F1 (0.56) llegan a su valor más alto. Aun así, la temporada cuesta 32,400 dólares, 14,100 más que con 0.3. Esas dos métricas no saben que, en esta cooperativa, una granizada sin aviso cuesta veinte veces lo que una falsa alarma.',
            en: 'At 0.7, accuracy (96%) and F1 (0.56) reach their highest value. Even so, the season costs $32,400, which is $14,100 more than at 0.3. Those two metrics don’t know that, in this cooperative, a missed hailstorm costs twenty times as much as a false alarm.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En un filtro de correo no deseado puede pasar al revés. Esconder un mensaje importante hace más daño que dejar pasar un anuncio, así que conviene un umbral alto y más precisión.[^google-thresholds] AWS aconseja elegir entre precisión y exhaustividad según el error que más le cuesta al negocio.[^ml-lens-evaluation-metrics]',
            en: 'In a spam filter it can be the other way around. Hiding an important message does more harm than letting an ad through, so a high threshold and more precision make sense.[^google-thresholds] AWS advises choosing between precision and recall based on which mistake costs the business more.[^ml-lens-evaluation-metrics]',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: '**Exhaustividad**: cuando lo caro es que un caso se escape.[^google-accuracy-precision-recall]',
              en: '**Recall**: when the costly mistake is a missed case.[^google-accuracy-precision-recall]',
            },
            {
              es: '**Precisión**: cuando lo caro es una falsa alarma.[^sagemaker-canvas-metrics]',
              en: '**Precision**: when the costly mistake is a false alarm.[^sagemaker-canvas-metrics]',
            },
            {
              es: '**Puntuación F1**: cuando el caso es raro, los dos errores cuentan y quiere comparar modelos con un solo número.[^google-accuracy-precision-recall]',
              en: '**F1 score**: when the case is rare, both mistakes count and you want one number for comparing models.[^google-accuracy-precision-recall]',
            },
            {
              es: '**Exactitud**: como medida aproximada y junto con otras, cuando hay más o menos tantos casos de un tipo como del otro y los dos errores cuestan parecido.[^google-accuracy-precision-recall]',
              en: '**Accuracy**: as a rough measure alongside others, when there are about as many cases of one kind as of the other and both mistakes cost about the same.[^google-accuracy-precision-recall]',
            },
          ],
        },
        {
          kind: 'check',
          question: {
            id: 'check-second-look',
            type: 'single',
            objective: 'choose-metric',
            prompt: {
              es: 'Un hospital usa un modelo que marca radiografías para que una segunda persona las mire. Mirar una de más toma unos minutos. Si una lesión queda sin marcar, el tratamiento se retrasa. ¿Qué métrica conviene cuidar primero?',
              en: 'A hospital uses a model that flags X-rays for a second person to look at. An extra look takes a few minutes. If an injury goes unflagged, treatment is delayed. Which metric should come first?',
            },
            options: [
              {
                id: 'recall',
                text: {
                  es: 'La exhaustividad, para que queden pocas lesiones sin marcar.',
                  en: 'Recall, so that few injuries go unflagged.',
                },
                correct: true,
                why: {
                  es: 'El error caro es el falso negativo, una lesión sin marcar. La exhaustividad dice qué parte de las lesiones encontró el modelo.',
                  en: 'The costly mistake is the false negative, an injury with no flag. Recall tells you what share of the injuries the model found.',
                },
              },
              {
                id: 'precision',
                text: {
                  es: 'La precisión, para que cada radiografía marcada tenga una lesión.',
                  en: 'Precision, so that every flagged X-ray has an injury.',
                },
                correct: false,
                why: {
                  es: 'Eso ahorra minutos de revisión. Pero un modelo que marca solo lo más claro deja pasar las lesiones difíciles de ver.',
                  en: 'That saves minutes of checking. But a model that flags only the clearest cases lets the hard-to-see injuries through.',
                },
              },
              {
                id: 'accuracy',
                text: {
                  es: 'La exactitud, para que acierte en la mayoría de las radiografías.',
                  en: 'Accuracy, so that it is right on most of the X-rays.',
                },
                correct: false,
                why: {
                  es: 'Si casi todas las radiografías están bien, un modelo que no marca ninguna también acierta en la mayoría.',
                  en: 'If almost all the X-rays are normal, a model that flags none of them is right on most of them too.',
                },
              },
              {
                id: 'f1',
                text: {
                  es: 'La puntuación F1, para que los dos errores pesen lo mismo.',
                  en: 'The F1 score, so that both mistakes weigh the same.',
                },
                correct: false,
                why: {
                  es: 'Aquí no pesan lo mismo. Uno toma unos minutos y el otro retrasa un tratamiento.',
                  en: 'They don’t weigh the same here. One takes a few minutes and the other delays a treatment.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'worth-it',
      title: {
        es: 'Las métricas de negocio dicen si valió la pena',
        en: 'Business metrics tell you whether it was worth it',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Lautaro ya sabe dónde poner el umbral. Ahora los productores le preguntan si conviene pagar el modelo, y eso lo contestan las métricas de negocio (business metrics). La guía del examen da cuatro ejemplos: costos de desarrollo (development costs), costo por usuario (cost per user), retorno de la inversión (return on investment) y comentarios de clientes (customer feedback). La guía en español escribe «métricas empresariales» en lugar de métricas de negocio y «opinión de los clientes» en lugar de comentarios de clientes.[^aif-c01-domain-1][^aif-c01-domain-1-es]',
            en: 'Lautaro knows where to set the threshold. Now the growers ask him whether the model is worth paying for, and business metrics (métricas de negocio) answer that. The exam guide gives four examples: development costs (costos de desarrollo), cost per user (costo por usuario), return on investment (retorno de la inversión) and customer feedback (comentarios de clientes). The Spanish guide uses “métricas empresariales” for business metrics and “opinión de los clientes” for customer feedback.[^aif-c01-domain-1][^aif-c01-domain-1-es]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Sin avisos, la temporada pasada costó 60,000 dólares. Con el modelo y el umbral en 0.3 habría costado 18,300, o sea, 41,700 menos. Adaptar el modelo a los viñedos cuesta 10,900 dólares y usarlo una temporada, 3,000. Esos 13,900 incluyen las horas de trabajo y el mantenimiento, que AWS aconseja contar.[^ml-lens-roi]',
            en: 'With no alerts, last season cost $60,000. With the model and the threshold at 0.3 it would have cost $18,300, which is $41,700 less. Adapting the model to the vineyards costs $10,900 and using it for a season costs $3,000. That $13,900 includes staff time and maintenance, which AWS advises counting.[^ml-lens-roi]',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'El modelo visto desde el negocio',
            en: 'The model seen from the business side',
          },
          columns: [
            { es: 'Métrica', en: 'Metric' },
            { es: 'Qué dice', en: 'What it tells you' },
            { es: 'En la cooperativa', en: 'In the cooperative' },
          ],
          rows: [
            [
              { es: 'Costos de desarrollo', en: 'Development costs' },
              {
                es: 'Lo que cuesta construirlo o adaptarlo',
                en: 'What it costs to build it or adapt it',
              },
              { es: '10,900 dólares', en: '$10,900' },
            ],
            [
              {
                es: '[[cost-per-user|Costo por usuario]]',
                en: '[[cost-per-user|Cost per user]]',
              },
              {
                es: 'El gasto total dividido entre las personas que lo usan',
                en: 'The total spend divided by the people who use it',
              },
              {
                es: '13,900 ÷ 50 = 278 dólares',
                en: '13,900 ÷ 50 = $278',
              },
            ],
            [
              {
                es: '[[return-on-investment|Retorno de la inversión (ROI)]]',
                en: '[[return-on-investment|Return on investment (ROI)]]',
              },
              {
                es: 'Lo que se gana menos lo que se gasta, dividido entre lo que se gasta',
                en: 'What you gain minus what you spend, divided by what you spend',
              },
              {
                es: '27,800 ÷ 13,900 = 2, o sea, 200%',
                en: '27,800 ÷ 13,900 = 2, or 200%',
              },
            ],
            [
              { es: 'Comentarios de clientes', en: 'Customer feedback' },
              {
                es: 'Lo que cuentan las personas que lo usan',
                en: 'What the people who use it say',
              },
              {
                es: 'En la primera temporada con el modelo, 9 productores dejaron de mirar los avisos',
                en: 'In the first season with the model, 9 growers stopped looking at the alerts',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Para calcular el ROI, la cooperativa parte de lo que ahorra y resta lo que gasta: 41,700 − 13,900 = 27,800. Un 200% quiere decir que, por cada dólar gastado, recupera ese dólar y gana otros dos. Con un ROI de 0% apenas recuperaría lo gastado, y con uno negativo perdería dinero. El umbral también cuenta aquí: con 0.6, el mismo modelo daría un 133%.',
            en: 'To calculate the ROI, the cooperative starts from what it saves and subtracts what it spends: 41,700 − 13,900 = 27,800. A result of 200% means that, for every dollar it spends, it gets that dollar back and gains two more. An ROI of 0% would only return what it spent, and a negative one would lose money. The threshold counts here too: at 0.6, the same model would give 133%.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La cuenta del ROI supone dos cosas. Una es que la próxima temporada se parecerá a la pasada. Lautaro eligió el 0.3 con esos mismos 200 días, así que el ahorro real puede ser menor.[^google-dividing-datasets] La otra es que todos cierran las mallas cuando llega un aviso.',
            en: 'The ROI calculation assumes two things. One is that next season will be like the last one. Lautaro chose 0.3 on those same 200 days, so the real savings may be smaller.[^google-dividing-datasets] The other is that everyone closes the nets when an alert comes.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'A mitad de la primera temporada con el modelo, después de varias falsas alarmas, 9 productores le cuentan a Lautaro que ya no miran los avisos. La precisión y la exhaustividad siguen igual, y el ahorro baja. AWS aconseja seguir midiendo el ROI cuando el modelo ya está en uso, además de las métricas técnicas, como la exactitud.[^ml-lens-monitor-roi]',
            en: 'Halfway through the first season with the model, after several false alarms, 9 growers tell Lautaro that they no longer look at the alerts. Precision and recall haven’t changed, and the savings are falling. AWS advises measuring ROI after launch too, along with technical metrics such as accuracy.[^ml-lens-monitor-roi]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Para volver a calcular la exhaustividad hay que saber cuántos casos se escaparon. Una granizada se ve aunque nadie avise. En cambio, una fábrica que revisa solo los juguetes que el modelo marca no se entera de los defectuosos que dejó pasar, los falsos negativos. Por eso le conviene revisar también algunos de los demás, elegidos al azar.',
            en: 'To calculate recall again, you have to know how many cases were missed. People notice a hailstorm even if nothing warned them. But a factory that checks only the toys the model flags never learns about the faulty ones it let through, the false negatives. That is why it should also check some of the others, chosen at random.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Lautaro agrega dos líneas a cada aviso: «De cada cinco avisos, más o menos uno trae granizo. Cerrar las mallas cuesta 300 dólares, y una granizada con ellas abiertas, 6,000». También empieza a anotar cuántos productores las cierran. Cuando otro vendedor le promete una exactitud del 97%, le pregunta de cuántas granizadas avisó su modelo y cuántas falsas alarmas dio.',
            en: 'Lautaro adds two lines to every alert: “About one alert in five brings hail. Closing the nets costs $300, and a hailstorm with them open costs $6,000.” He also starts writing down how many growers close them. When another salesman promises 97% accuracy, he asks how many hailstorms the model warned of and how many false alarms it raised.',
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'Cuando el caso que importa es raro, un modelo que siempre dice «no» tiene una exactitud alta y no sirve.',
      en: 'When the case that matters is rare, a model that always says “no” has high accuracy and is useless.',
    },
    {
      es: 'La precisión dice qué parte de los avisos fue cierta. La exhaustividad dice qué parte de los casos encontró el modelo.',
      en: 'Precision tells you what share of the alerts were right. Recall tells you what share of the cases the model found.',
    },
    {
      es: 'La puntuación F1 junta la precisión y la exhaustividad en un número, y se queda cerca de la peor de las dos.',
      en: 'The F1 score combines precision and recall in one number, and stays close to the worse of the two.',
    },
    {
      es: 'Al bajar el umbral se escapan menos casos y hay más falsas alarmas. Al subirlo ocurre lo contrario.',
      en: 'Lowering the threshold means fewer missed cases and more false alarms. Raising it does the opposite.',
    },
    {
      es: 'Cuide la exhaustividad si lo caro es que un caso se escape, y la precisión si lo caro es una falsa alarma.',
      en: 'Put recall first if the costly mistake is a missed case, and precision if it is a false alarm.',
    },
    {
      es: 'El ROI es lo que se gana menos lo que se gasta, dividido entre lo que se gasta. Mírelo junto con los costos de desarrollo, el costo por usuario y los comentarios de clientes.',
      en: 'ROI is what you gain minus what you spend, divided by what you spend. Look at it together with development costs, cost per user and customer feedback.',
    },
  ],
  terms: [
    {
      id: 'accuracy',
      term: { es: 'exactitud', en: 'accuracy' },
      definition: {
        es: 'Parte de todas las respuestas que son correctas.',
        en: 'The share of all answers that are right.',
      },
    },
    {
      id: 'threshold',
      term: { es: 'umbral', en: 'threshold' },
      definition: {
        es: 'Valor desde el que un puntaje se toma como un sí.',
        en: 'The value from which a score counts as a yes.',
      },
    },
    {
      id: 'confusion-matrix',
      term: { es: 'matriz de confusión', en: 'confusion matrix' },
      definition: {
        es: 'Tabla que reparte las respuestas de un modelo en cuatro casillas, según si avisó o no y si tuvo razón o no.',
        en: 'A table that sorts a model’s answers into four boxes, by whether it warned or not and whether it was right or not.',
      },
    },
    {
      id: 'false-positive',
      term: { es: 'falso positivo', en: 'false positive' },
      definition: {
        es: 'Error en el que el modelo avisa y el caso no ocurre. Es una falsa alarma.',
        en: 'A mistake in which the model warns and the case doesn’t happen. It is a false alarm.',
      },
    },
    {
      id: 'false-negative',
      term: { es: 'falso negativo', en: 'false negative' },
      definition: {
        es: 'Error en el que el caso ocurre y el modelo no avisa.',
        en: 'A mistake in which the case happens and the model doesn’t warn.',
      },
    },
    {
      id: 'precision',
      term: { es: 'precisión', en: 'precision' },
      definition: {
        es: 'De los casos que el modelo marcó, la parte en la que acertó.',
        en: 'Of the cases the model flagged, the share it got right.',
      },
    },
    {
      id: 'recall',
      term: { es: 'exhaustividad', en: 'recall' },
      definition: {
        es: 'De los casos que había, la parte que el modelo encontró.',
        en: 'Of the cases there were, the share the model found.',
      },
    },
    {
      id: 'f1-score',
      term: { es: 'puntuación F1', en: 'F1 score' },
      definition: {
        es: 'Número de 0 a 1 que junta la precisión y la exhaustividad. Es alto solo si las dos lo son.',
        en: 'A number from 0 to 1 that combines precision and recall. It is high only when both are.',
      },
    },
    {
      id: 'return-on-investment',
      term: {
        es: 'retorno de la inversión (ROI)',
        en: 'return on investment (ROI)',
      },
      definition: {
        es: 'Lo que se gana menos lo que se gasta, dividido entre lo que se gasta.',
        en: 'What you gain minus what you spend, divided by what you spend.',
      },
    },
    {
      id: 'cost-per-user',
      term: { es: 'costo por usuario', en: 'cost per user' },
      definition: {
        es: 'Gasto total en el modelo dividido entre las personas que lo usan.',
        en: 'The total spend on the model divided by the people who use it.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-unreturned-books',
      type: 'single',
      objective: 'doubt-accuracy',
      prompt: {
        es: 'Una biblioteca prueba un modelo que señala qué libros prestados no van a volver. De 1,000 préstamos, 20 no volvieron, y la exactitud del modelo es del 98%. ¿Qué pregunta ayuda más a saber si sirve?',
        en: 'A library tests a model that flags which borrowed books won’t come back. Of 1,000 loans, 20 never came back, and the model’s accuracy is 98%. Which question helps most to find out whether it is useful?',
      },
      hint: {
        es: 'Calcule cuánto acertaría alguien que dijera siempre «este libro va a volver».',
        en: 'Calculate how often someone would be right by always saying “this book will come back”.',
      },
      options: [
        {
          id: 'lost-books',
          text: {
            es: '¿Cuántos de los 20 libros que no volvieron señaló?',
            en: 'How many of the 20 books that never came back did it flag?',
          },
          correct: true,
          why: {
            es: 'Decir siempre «va a volver» acierta 980 de 1,000, el mismo 98%. La diferencia está en lo que el modelo hizo con los otros 20.',
            en: 'Always saying “it will come back” is right 980 times in 1,000, the same 98%. The difference is what the model did with the other 20.',
          },
        },
        {
          id: 'returned-books',
          text: {
            es: '¿En cuántos de los 980 libros devueltos acertó el modelo?',
            en: 'How many of the 980 returned books did the model get right?',
          },
          correct: false,
          why: {
            es: 'Quien siempre dice «va a volver» acierta los 980. Esa cifra no separa un modelo útil de uno que nunca señala nada.',
            en: 'Someone who always says “it will come back” gets all 980 right. That figure doesn’t separate a useful model from one that never flags anything.',
          },
        },
        {
          id: 'more-examples',
          text: {
            es: '¿Llegaría a una exactitud del 98.5% con más ejemplos?',
            en: 'Would it reach 98.5% accuracy with more examples?',
          },
          correct: false,
          why: {
            es: 'Medio punto más no diría si mejoró con los libros perdidos o con los que sí vuelven.',
            en: 'Half a point more wouldn’t say whether it got better at the lost books or at the ones that do come back.',
          },
        },
        {
          id: 'other-libraries',
          text: {
            es: '¿Qué exactitud tienen los modelos de otras bibliotecas?',
            en: 'What accuracy do the models in other libraries have?',
          },
          correct: false,
          why: {
            es: 'Una biblioteca que pierde el 10% de sus libros tiene un problema distinto. Su exactitud no se puede comparar con esta.',
            en: 'A library that loses 10% of its books has a different problem. Its accuracy can’t be compared with this one.',
          },
        },
      ],
    },
    {
      id: 'practice-faulty-bottles',
      type: 'single',
      objective: 'compute-metrics',
      prompt: {
        es: 'Damián prueba un modelo que señala botellas con defectos. En un turno señaló 40, y 30 tenían un defecto de verdad. Otras 20 defectuosas pasaron sin que las señalara. ¿Cuál es su exhaustividad (recall)?',
        en: 'Damián is testing a model that flags faulty bottles. In one shift it flagged 40, and 30 of them really were faulty. Another 20 faulty ones went by unflagged. What is its recall (exhaustividad)?',
      },
      hint: {
        es: 'Cuente primero cuántas botellas defectuosas había en total.',
        en: 'First count how many faulty bottles there were in all.',
      },
      options: [
        {
          id: 'found-of-all',
          text: { es: '60%', en: '60%' },
          correct: true,
          why: {
            es: 'Había 30 + 20 = 50 defectuosas y encontró 30. 30 ÷ 50 = 60%.',
            en: 'There were 30 + 20 = 50 faulty ones and it found 30. 30 ÷ 50 = 60%.',
          },
        },
        {
          id: 'found-of-flagged',
          text: { es: '75%', en: '75%' },
          correct: false,
          why: {
            es: '30 ÷ 40 es la precisión, la parte de las botellas señaladas que tenía un defecto.',
            en: '30 ÷ 40 is precision, the share of flagged bottles that were faulty.',
          },
        },
        {
          id: 'missed-of-all',
          text: { es: '40%', en: '40%' },
          correct: false,
          why: {
            es: '20 ÷ 50 es la parte que se le escapó. La exhaustividad cuenta la parte que encontró.',
            en: '20 ÷ 50 is the share it missed. Recall counts the share it found.',
          },
        },
        {
          id: 'missed-over-found',
          text: { es: '67%', en: '67%' },
          correct: false,
          why: {
            es: 'Sale de dividir las 20 que pasaron entre las 30 que encontró. Hay que dividir entre las 50 defectuosas.',
            en: 'That comes from dividing the 20 it missed by the 30 it found. You have to divide by all 50 faulty bottles.',
          },
        },
      ],
    },
    {
      id: 'practice-duplicate-invoices',
      type: 'single',
      objective: 'compute-metrics',
      prompt: {
        es: 'Celia revisa las facturas que un modelo señala como duplicadas. El modelo tiene una precisión del 90% y una exhaustividad del 30%. ¿Qué va a encontrar?',
        en: 'Celia checks the invoices that a model flags as duplicates. The model has a precision of 90% and a recall of 30%. What will she find?',
      },
      hint: {
        es: 'Una cifra habla de lo que el modelo señaló. La otra, de todos los duplicados que había.',
        en: 'One figure is about what the model flagged. The other is about all the duplicates there were.',
      },
      options: [
        {
          id: 'right-but-few',
          text: {
            es: 'Casi todo lo señalado es un duplicado, pero la mayoría de los duplicados queda sin señalar.',
            en: 'Almost everything flagged is a duplicate, but most of the duplicates go unflagged.',
          },
          correct: true,
          why: {
            es: 'De cada 10 facturas señaladas, 9 son duplicados. De cada 10 duplicados, 7 se escapan, así que Celia no puede confiar en que las demás facturas estén bien.',
            en: 'Of every 10 flagged invoices, 9 are duplicates. Of every 10 duplicates, 7 slip through, so Celia can’t assume that the rest are fine.',
          },
        },
        {
          id: 'found-but-noisy',
          text: {
            es: 'Casi todos los duplicados están señalados, pero mezclados con muchas facturas que están bien.',
            en: 'Almost all the duplicates are flagged, but mixed in with many invoices that are fine.',
          },
          correct: false,
          why: {
            es: 'Eso pasaría con las cifras al revés: una exhaustividad del 90% y una precisión del 30%.',
            en: 'That would happen with the figures the other way around: a recall of 90% and a precision of 30%.',
          },
        },
        {
          id: 'right-on-all',
          text: {
            es: 'De todas las facturas de la oficina, el modelo clasifica bien 9 de cada 10, duplicadas o no.',
            en: 'Of all the invoices in the office, the model gets 9 out of 10 right, duplicates or not.',
          },
          correct: false,
          why: {
            es: 'Eso sería la exactitud, que cuenta también las facturas normales. La precisión mira solo las señaladas.',
            en: 'That would be accuracy, which also counts the normal invoices. Precision looks only at the flagged ones.',
          },
        },
        {
          id: 'flagged-share',
          text: {
            es: 'El modelo señaló el 30% de las facturas de la oficina, y el 90% de ellas son duplicados.',
            en: 'The model flagged 30% of the invoices in the office, and 90% of those are duplicates.',
          },
          correct: false,
          why: {
            es: 'El 90% está bien leído. El 30% es la parte de los duplicados que encontró, y no dice cuántas facturas señaló.',
            en: 'The 90% is read correctly. The 30% is the share of the duplicates it found, and doesn’t say how many invoices it flagged.',
          },
        },
      ],
    },
    {
      id: 'practice-brake-checks',
      type: 'single',
      objective: 'choose-metric',
      prompt: {
        es: 'Un modelo avisa qué tranvías necesitan una revisión de frenos. La empresa acepta más revisiones innecesarias con tal de que se le escapen menos averías. ¿Qué le conviene hacer con el umbral?',
        en: 'A model says which trams need a brake check. The company will accept more unnecessary checks as long as it misses fewer faults. What should it do with the threshold?',
      },
      hint: {
        es: 'Recuerde qué pasó en el laboratorio con las granizadas sin aviso al mover el umbral.',
        en: 'Remember what happened to the missed hailstorms in the lab when you moved the threshold.',
      },
      options: [
        {
          id: 'lower-it',
          text: {
            es: 'Bajarlo, para que el modelo avise con puntajes más pequeños.',
            en: 'Lower it, so that the model warns at lower scores.',
          },
          correct: true,
          why: {
            es: 'Así avisa más veces. Sube la exhaustividad y vienen más falsas alarmas, que la empresa está dispuesta a pagar.',
            en: 'That way it warns more often. Recall goes up and more false alarms come with it, which the company is willing to pay for.',
          },
        },
        {
          id: 'raise-it',
          text: {
            es: 'Subirlo, para que el modelo busque las averías con más cuidado.',
            en: 'Raise it, so that the model looks for faults more carefully.',
          },
          correct: false,
          why: {
            es: 'El modelo da los mismos puntajes con cualquier umbral. Uno más alto quita falsas alarmas y deja pasar más averías, lo contrario de lo que busca la empresa.',
            en: 'The model gives the same scores at any threshold. A higher one removes false alarms and lets more faults go by, the opposite of what the company wants.',
          },
        },
        {
          id: 'keep-it',
          text: {
            es: 'Dejarlo igual y mirar la exhaustividad en lugar de la exactitud.',
            en: 'Leave it alone and watch recall instead of accuracy.',
          },
          correct: false,
          why: {
            es: 'Es la métrica correcta, pero mirarla no cambia los avisos. Con el mismo umbral se escapan las mismas averías.',
            en: 'That is the right metric, but watching it doesn’t change the alerts. With the same threshold, the same faults slip through.',
          },
        },
        {
          id: 'set-to-half',
          text: {
            es: 'Ponerlo en 0.5, donde los dos errores cuestan lo mismo.',
            en: 'Set it to 0.5, where both mistakes cost the same.',
          },
          correct: false,
          why: {
            es: 'El 0.5 es la mitad de la escala y no sabe cuánto cuesta cada error. Si uno cuesta más que el otro, no es una buena elección.[^google-thresholds]',
            en: '0.5 is the middle of the scale and doesn’t know what each mistake costs. If one costs more than the other, it is not a good choice.[^google-thresholds]',
          },
        },
      ],
    },
    {
      id: 'practice-precision-first',
      type: 'multiple',
      objective: 'choose-metric',
      prompt: {
        es: '¿En qué dos situaciones conviene cuidar primero la precisión? Elija dos.',
        en: 'In which two situations should precision come first? Choose two.',
      },
      hint: {
        es: 'Busque los casos en los que un aviso equivocado hace más daño que un caso sin aviso.',
        en: 'Look for the ones where a wrong alert does more harm than a missed case.',
      },
      options: [
        {
          id: 'banned-players',
          text: {
            es: 'Un juego en línea expulsa para siempre a quien el modelo señala. Un tramposo sin señalar gana alguna partida de más.',
            en: 'An online game permanently bans every flagged player. A cheater with no flag wins a few extra matches.',
          },
          correct: true,
          why: {
            es: 'Un falso positivo deja sin cuenta a alguien que jugaba limpio. El tramposo que se escapa hace poco daño.',
            en: 'A false positive takes the account away from someone who played fair. The cheater who slips through does little harm.',
          },
        },
        {
          id: 'shredded-papers',
          text: {
            es: 'Un archivo destruye, sin que nadie los mire, los papeles señalados como repetidos. Guardar uno de más cuesta muy poco.',
            en: 'An archive shreds the papers flagged as duplicates without anyone looking. Keeping one too many costs very little.',
          },
          correct: true,
          why: {
            es: 'Si el modelo se equivoca, se pierde para siempre un documento del que no había copia.',
            en: 'If the model is wrong, a document that had no copy is gone for good.',
          },
        },
        {
          id: 'suitcases',
          text: {
            es: 'Un aeropuerto abre en dos minutos cada maleta señalada. Una peligrosa sin señalar puede llegar al avión.',
            en: 'An airport opens every flagged suitcase in two minutes. A dangerous one with no flag could reach the plane.',
          },
          correct: false,
          why: {
            es: 'Lo grave es la maleta que se escapa, así que va primero la exhaustividad.',
            en: 'The serious mistake is the suitcase that slips through, so recall comes first.',
          },
        },
        {
          id: 'baby-chairs',
          text: {
            es: 'Una fábrica repite una prueba barata en cada silla de bebé señalada. Una defectuosa sin señalar puede romperse.',
            en: 'A factory repeats a cheap test on every flagged high chair. A faulty one with no flag could collapse.',
          },
          correct: false,
          why: {
            es: 'Probar de más cuesta poco y una silla defectuosa puede herir a alguien. Conviene la exhaustividad.',
            en: 'An extra test costs little and a faulty chair can hurt someone. Recall is the better choice.',
          },
        },
        {
          id: 'school-calls',
          text: {
            es: 'Una escuela llama a cada estudiante que podría abandonar. Una llamada de más no molesta a nadie.',
            en: 'A school calls every student who might drop out. One call too many bothers nobody.',
          },
          correct: false,
          why: {
            es: 'La falsa alarma casi no cuesta. Lo caro es el estudiante que se va sin que nadie lo llame.',
            en: 'The false alarm costs next to nothing. The costly mistake is the student who leaves without a call.',
          },
        },
      ],
    },
    {
      id: 'practice-bakery-roi',
      type: 'single',
      objective: 'business-metrics',
      prompt: {
        es: 'Francisca tiene una pescadería y un modelo que calcula cuánto pescado pedir. Desarrollarlo costó 6,000 dólares y usarlo el primer año, 2,000. Ese año evitó tirar pescado por valor de 20,000. ¿Cuál fue el ROI?',
        en: 'Francisca has a fish shop and a model that predicts how much fish to order. Developing it cost $6,000 and using it for the first year cost $2,000. That year she avoided throwing away $20,000 worth of fish. What was the ROI?',
      },
      hint: {
        es: 'Sume primero todo lo que gastó en el modelo.',
        en: 'First add up everything she spent on the model.',
      },
      options: [
        {
          id: 'gain-over-spend',
          text: { es: '150%', en: '150%' },
          correct: true,
          why: {
            es: '(20,000 − 8,000) ÷ 8,000 = 1.5, o sea, 150%. Por cada dólar gastado recuperó ese dólar y ganó 1.50 más.',
            en: '(20,000 − 8,000) ÷ 8,000 = 1.5, or 150%. For every dollar spent she got that dollar back and gained $1.50 more.',
          },
        },
        {
          id: 'nothing-subtracted',
          text: { es: '250%', en: '250%' },
          correct: false,
          why: {
            es: '20,000 ÷ 8,000 = 2.5 no resta lo gastado. Los primeros 8,000 dólares solo devuelven la inversión.',
            en: '20,000 ÷ 8,000 = 2.5 doesn’t subtract what she spent. The first $8,000 only pays back the investment.',
          },
        },
        {
          id: 'only-development',
          text: { es: '233%', en: '233%' },
          correct: false,
          why: {
            es: '(20,000 − 6,000) ÷ 6,000 olvida los 2,000 dólares del año de uso. El costo de usar el modelo también cuenta.',
            en: '(20,000 − 6,000) ÷ 6,000 leaves out the $2,000 for the year of use. Running the model counts as well.',
          },
        },
        {
          id: 'divided-by-gain',
          text: { es: '60%', en: '60%' },
          correct: false,
          why: {
            es: '(20,000 − 8,000) ÷ 20,000 divide entre lo que ganó. El ROI divide entre lo que gastó.',
            en: '(20,000 − 8,000) ÷ 20,000 divides by what she gained. ROI divides by what she spent.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-two-fraud-models',
      type: 'single',
      objective: 'doubt-accuracy',
      prompt: {
        es: 'Un banco prueba dos modelos con 10,000 pagos, 50 de ellos fraudulentos. El modelo A tiene una exactitud del 99.5% y no señaló ninguno de los 50. El B tiene una del 98% y señaló 40. ¿Cuál le sirve para detener fraudes?',
        en: 'A bank tests two models on 10,000 payments, 50 of them fraudulent. Model A has an accuracy of 99.5% and flagged none of the 50. Model B has 98% and flagged 40. Which one helps it stop fraud?',
      },
      options: [
        {
          id: 'b-finds-fraud',
          text: {
            es: 'El B, porque encuentra la mayor parte de los fraudes.',
            en: 'Model B, because it finds most of the fraud.',
          },
          correct: true,
          why: {
            es: 'Su exhaustividad es del 80%. También da 190 falsas alarmas, y el banco tiene que ver si puede revisarlas.',
            en: 'Its recall is 80%. It also raises 190 false alarms, and the bank has to see whether it can check them.',
          },
        },
        {
          id: 'a-fewer-mistakes',
          text: {
            es: 'El A, porque se equivoca en menos pagos que el otro.',
            en: 'Model A, because it gets fewer payments wrong than the other.',
          },
          correct: false,
          why: {
            es: 'Acierta 9,950 de 10,000, lo mismo que decir siempre «no es fraude». Sus 50 errores son los 50 fraudes.',
            en: 'It is right on 9,950 of 10,000, the same as always saying “not fraud”. Its 50 mistakes are the 50 frauds.',
          },
        },
        {
          id: 'a-no-false-alarms',
          text: {
            es: 'El A, porque no molesta a ningún cliente con falsas alarmas.',
            en: 'Model A, because it bothers no customer with false alarms.',
          },
          correct: false,
          why: {
            es: 'No da falsas alarmas porque nunca avisa. Tampoco detiene un solo fraude.',
            en: 'It raises no false alarms because it never warns. It doesn’t stop a single fraud either.',
          },
        },
        {
          id: 'either-one',
          text: {
            es: 'Cualquiera de los dos, porque ambos pasan del 95%.',
            en: 'Either of them, because both are above 95%.',
          },
          correct: false,
          why: {
            es: 'Con un caso tan raro, hasta un modelo que no hace nada pasa del 95%. Esa cifra no los distingue.',
            en: 'With a case this rare, even a model that does nothing is above 95%. That figure doesn’t tell them apart.',
          },
        },
      ],
    },
    {
      id: 'quiz-empty-rooms',
      type: 'multiple',
      objective: 'doubt-accuracy',
      prompt: {
        es: 'Le ofrecen a un hotel un modelo que predice en qué reservas no va a llegar nadie. Su exactitud es del 97%. ¿Qué dos datos indican que puede ser inútil? Elija dos.',
        en: 'A hotel is offered a model that predicts no-shows, the reservations where nobody arrives. Its accuracy is 97%. Which two facts suggest that it may be useless? Choose two.',
      },
      options: [
        {
          id: 'three-percent',
          text: {
            es: 'En ese hotel, el 3% de las reservas termina sin que llegue nadie.',
            en: 'At that hotel, 3% of reservations are no-shows.',
          },
          correct: true,
          why: {
            es: 'Decir siempre «van a llegar» también acierta el 97%, lo mismo que el modelo.',
            en: 'Always saying “they’ll come” is right 97% of the time too, the same as the model.',
          },
        },
        {
          id: 'flagged-none',
          text: {
            es: 'En la prueba no señaló ninguna de las 30 reservas en las que no llegó nadie.',
            en: 'In the test it flagged none of the 30 no-shows.',
          },
          correct: true,
          why: {
            es: 'Su exhaustividad es del 0%. Se le escapó todo lo que el hotel quería saber.',
            en: 'Its recall is 0%. It missed everything the hotel wanted to know.',
          },
        },
        {
          id: 'unseen-bookings',
          text: {
            es: 'En la prueba se usaron reservas que el modelo no había visto al entrenar.',
            en: 'The test used reservations that the model had not seen in training.',
          },
          correct: false,
          why: {
            es: 'Así se debe probar un modelo. Con los ejemplos de su entrenamiento, la cifra sería menos confiable.',
            en: 'That is how a model should be tested. With its own training examples, the figure would be less reliable.',
          },
        },
        {
          id: 'hotel-sets-threshold',
          text: {
            es: 'El modelo da un puntaje de 0 a 1, y el hotel tiene que elegir el umbral.',
            en: 'The model gives a score from 0 to 1, and the hotel has to choose the threshold.',
          },
          correct: false,
          why: {
            es: 'Es lo normal, y es una ventaja. El hotel puede elegir el umbral según lo que le cuesta cada error.',
            en: 'That is normal, and it helps. The hotel can choose the threshold based on what each mistake costs it.',
          },
        },
        {
          id: 'recent-bookings',
          text: {
            es: 'La prueba se hizo con las 1,000 reservas más recientes del mismo hotel.',
            en: 'The test was run on the 1,000 most recent reservations at the same hotel.',
          },
          correct: false,
          why: {
            es: 'Son datos de su propio negocio y están al día. Eso hace la prueba más útil para el hotel.',
            en: 'They are from its own business and up to date. That makes the test more useful to the hotel.',
          },
        },
      ],
    },
    {
      id: 'quiz-blurry-photos',
      type: 'single',
      objective: 'compute-metrics',
      prompt: {
        es: 'Un modelo busca fotos borrosas en un álbum de 200. Al final hay 20 verdaderos positivos, 5 falsos positivos, 20 falsos negativos y 155 verdaderos negativos. ¿Cuál es su precisión (precision)?',
        en: 'A model looks for blurry photos in an album of 200. In the end there are 20 true positives, 5 false positives, 20 false negatives and 155 true negatives. What is its precision (precisión)?',
      },
      options: [
        {
          id: 'of-flagged',
          text: { es: '80%', en: '80%' },
          correct: true,
          why: {
            es: 'Señaló 20 + 5 = 25 fotos, y 20 eran borrosas. 20 ÷ 25 = 80%.',
            en: 'It flagged 20 + 5 = 25 photos, and 20 were blurry. 20 ÷ 25 = 80%.',
          },
        },
        {
          id: 'of-blurry',
          text: { es: '50%', en: '50%' },
          correct: false,
          why: {
            es: '20 ÷ (20 + 20) es la exhaustividad. Encontró la mitad de las 40 fotos borrosas.',
            en: '20 ÷ (20 + 20) is recall. It found half of the 40 blurry photos.',
          },
        },
        {
          id: 'of-all-answers',
          text: { es: '87.5%', en: '87.5%' },
          correct: false,
          why: {
            es: '(20 + 155) ÷ 200 es la exactitud. Cuenta también las 155 fotos nítidas que el modelo dejó en paz.',
            en: '(20 + 155) ÷ 200 is accuracy. It also counts the 155 sharp photos the model left alone.',
          },
        },
        {
          id: 'of-album',
          text: { es: '10%', en: '10%' },
          correct: false,
          why: {
            es: '20 ÷ 200 divide entre todo el álbum. La precisión divide entre las fotos que el modelo señaló.',
            en: '20 ÷ 200 divides by the whole album. Precision divides by the photos the model flagged.',
          },
        },
      ],
    },
    {
      id: 'quiz-higher-f1',
      type: 'single',
      objective: 'compute-metrics',
      prompt: {
        es: 'Dos modelos buscan anuncios repetidos en un periódico. El primero tiene una precisión del 95% y una exhaustividad del 15%. El segundo, del 60% y del 50%. ¿Cuál tiene la puntuación F1 más alta?',
        en: 'Two models look for repeated ads in a newspaper. The first has a precision of 95% and a recall of 15%. The second has 60% and 50%. Which one has the higher F1 score?',
      },
      options: [
        {
          id: 'second',
          text: {
            es: 'El segundo, porque ninguna de sus dos cifras es muy baja.',
            en: 'The second, because neither of its two figures is very low.',
          },
          correct: true,
          why: {
            es: 'F1 se queda cerca de la peor cifra de cada modelo. Da 0.55 para el segundo y 0.26 para el primero.',
            en: 'F1 stays close to the worse figure of each model. It gives 0.55 for the second and 0.26 for the first.',
          },
        },
        {
          id: 'first',
          text: {
            es: 'El primero, porque tiene la cifra más alta de las cuatro.',
            en: 'The first, because it has the highest figure of the four.',
          },
          correct: false,
          why: {
            es: 'El 95% no compensa el 15%. A ese modelo se le escapan 85 de cada 100 anuncios repetidos.',
            en: 'The 95% doesn’t make up for the 15%. That model misses 85 of every 100 repeated ads.',
          },
        },
        {
          id: 'tie',
          text: {
            es: 'Empatan, porque el promedio de cada modelo es del 55%.',
            en: 'They tie, because the average of each model is 55%.',
          },
          correct: false,
          why: {
            es: 'El promedio común sí empata. F1 usa otra cuenta, que baja mucho si una de las dos cifras es baja.',
            en: 'The ordinary average does tie. F1 uses another calculation, which drops a lot when one of the two figures is low.',
          },
        },
        {
          id: 'needs-accuracy',
          text: {
            es: 'No se puede saber sin la exactitud de los dos modelos.',
            en: 'You can’t tell without the accuracy of the two models.',
          },
          correct: false,
          why: {
            es: 'F1 se calcula solo con la precisión y la exhaustividad. La exactitud no entra en la cuenta.',
            en: 'F1 is calculated from precision and recall alone. Accuracy plays no part in it.',
          },
        },
      ],
    },
    {
      id: 'quiz-cancelled-subscriptions',
      type: 'single',
      objective: 'choose-metric',
      prompt: {
        es: 'Una revista cancela, sin que nadie lo revise, las suscripciones que un modelo señala como pagadas con tarjetas robadas. Con cada cancelación equivocada pierde a un lector. Una suscripción robada que sigue activa casi no le cuesta nada. ¿Qué le conviene?',
        en: 'A magazine cancels the subscriptions a model flags as paid with stolen cards, and nobody checks them. Each wrong cancellation costs it a reader. A stolen subscription that stays active costs it next to nothing. What should it do?',
      },
      options: [
        {
          id: 'precision-up',
          text: {
            es: 'Cuidar la precisión y subir el umbral',
            en: 'Put precision first and raise the threshold',
          },
          correct: true,
          why: {
            es: 'El error caro es el falso positivo. Con un umbral más alto, el modelo cancela solo cuando está más seguro.',
            en: 'The costly mistake is the false positive. With a higher threshold, the model cancels only when it is surer.',
          },
        },
        {
          id: 'recall-down',
          text: {
            es: 'Cuidar la exhaustividad y bajar el umbral',
            en: 'Put recall first and lower the threshold',
          },
          correct: false,
          why: {
            es: 'Así encontraría más tarjetas robadas y también cancelaría a más lectores honestos, que es lo que hace daño.',
            en: 'That would find more stolen cards and also cancel more honest readers, which is what does the harm.',
          },
        },
        {
          id: 'precision-down',
          text: {
            es: 'Cuidar la precisión y bajar el umbral',
            en: 'Put precision first and lower the threshold',
          },
          correct: false,
          why: {
            es: 'La métrica es la correcta, pero el umbral va al revés. Más bajo trae más cancelaciones equivocadas.',
            en: 'The metric is right, but the threshold goes the wrong way. A lower one brings more wrong cancellations.',
          },
        },
        {
          id: 'accuracy-same',
          text: {
            es: 'Cuidar la exactitud y dejar el umbral como está',
            en: 'Put accuracy first and leave the threshold as it is',
          },
          correct: false,
          why: {
            es: 'La exactitud cuenta igual los dos errores. No muestra cuántos lectores se pierden.',
            en: 'Accuracy counts both mistakes the same. It doesn’t show how many readers are lost.',
          },
        },
      ],
    },
    {
      id: 'quiz-water-park-pumps',
      type: 'single',
      objective: 'choose-metric',
      prompt: {
        es: 'Un modelo avisa de averías en las bombas de un parque acuático. Una falsa alarma cuesta 100 dólares y una avería sin aviso, 2,000. Con el umbral en 0.7 hubo 2 falsas alarmas y 6 averías sin aviso. Con 0.4 hubo 20 falsas alarmas y 1 avería sin aviso. ¿Cuál conviene?',
        en: 'A model warns of faults in the pumps at a water park. A false alarm costs $100 and a missed fault costs $2,000. With the threshold at 0.7 there were 2 false alarms and 6 missed faults. At 0.4 there were 20 false alarms and 1 missed fault. Which one is better?',
      },
      options: [
        {
          id: 'cheaper-mistakes',
          text: {
            es: '0.4, porque sus errores cuestan menos de la mitad que los de 0.7.',
            en: '0.4, because its mistakes cost less than half as much as those at 0.7.',
          },
          correct: true,
          why: {
            es: '20 × 100 + 1 × 2,000 = 4,000 dólares. Con 0.7 son 2 × 100 + 6 × 2,000 = 12,200.',
            en: '20 × 100 + 1 × 2,000 = $4,000. At 0.7 it is 2 × 100 + 6 × 2,000 = $12,200.',
          },
        },
        {
          id: 'fewer-mistakes',
          text: {
            es: '0.7, porque comete 8 errores en lugar de 21 y su exactitud es mayor.',
            en: '0.7, because it makes 8 mistakes instead of 21 and its accuracy is higher.',
          },
          correct: false,
          why: {
            es: 'Tiene menos errores, pero 6 de ellos son de los caros. La exactitud los cuenta todos igual.',
            en: 'It makes fewer mistakes, but 6 of them are the costly kind. Accuracy counts them all the same.',
          },
        },
        {
          id: 'trusted-alerts',
          text: {
            es: '0.7, porque con pocas falsas alarmas casi nadie revisa bombas de más.',
            en: '0.7, because with few false alarms hardly anyone checks pumps for nothing.',
          },
          correct: false,
          why: {
            es: 'Ahorra 18 revisiones, que valen 1,800 dólares. A cambio deja pasar 5 averías más, que cuestan 10,000.',
            en: 'It saves 18 checks, worth $1,800. In exchange it misses 5 more faults, which cost $10,000.',
          },
        },
        {
          id: 'same-model',
          text: {
            es: 'Cualquiera, porque es el mismo modelo y encuentra las mismas averías.',
            en: 'Either one, because it is the same model and finds the same faults.',
          },
          correct: false,
          why: {
            es: 'Los puntajes son los mismos, pero el umbral decide cuáles se vuelven un aviso. Por eso cambian las averías que se escapan.',
            en: 'The scores are the same, but the threshold decides which ones become an alert. That is why the missed faults change.',
          },
        },
      ],
    },
    {
      id: 'quiz-laundry-value',
      type: 'multiple',
      objective: 'business-metrics',
      prompt: {
        es: 'Una cadena de lavanderías lleva seis meses con un modelo que avisa qué máquina va a fallar. Quiere saber si le conviene seguir pagándolo. ¿Qué dos datos ayudan más? Elija dos.',
        en: 'A chain of laundromats has spent six months with a model that says which machine is about to fail. It wants to know whether to keep paying for it. Which two facts help most? Choose two.',
      },
      options: [
        {
          id: 'savings-and-cost',
          text: {
            es: 'Cuánto ahorró en reparaciones y cuánto gastó en el modelo',
            en: 'How much it saved on repairs and how much it spent on the model',
          },
          correct: true,
          why: {
            es: 'Con esas dos cifras calcula el ROI. Si el ahorro no alcanza lo gastado, el ROI es negativo.',
            en: 'Those two figures give it the ROI. If the savings don’t reach what it spent, the ROI is negative.',
          },
        },
        {
          id: 'ignored-alerts',
          text: {
            es: 'Cuántos empleados dejaron de mirar los avisos y por qué',
            en: 'How many employees stopped looking at the alerts, and why',
          },
          correct: true,
          why: {
            es: 'Un aviso que nadie mira no evita una avería. Eso aparece en los comentarios de quienes usan el modelo.',
            en: 'An alert that nobody looks at doesn’t prevent a breakdown. That shows up in what the people who use the model say.',
          },
        },
        {
          id: 'evaluation-f1',
          text: {
            es: 'Qué puntuación F1 obtuvo el modelo con los datos de evaluación',
            en: 'What F1 score the model got on its evaluation data',
          },
          correct: false,
          why: {
            es: 'Dice qué tan bien predecía el modelo antes de usarse. No dice cuánto ganó o perdió la cadena.',
            en: 'It tells you how well the model predicted before it was used. It doesn’t say what the chain gained or lost.',
          },
        },
        {
          id: 'best-accuracy-threshold',
          text: {
            es: 'Con qué umbral llega el modelo a su exactitud más alta',
            en: 'At which threshold the model reaches its highest accuracy',
          },
          correct: false,
          why: {
            es: 'Ese umbral puede salir caro. A Lautaro, uno con la exactitud más alta le costaba 14,100 dólares más que el mejor.',
            en: 'That threshold can turn out expensive. For Lautaro, one with the highest accuracy cost $14,100 more than the best one.',
          },
        },
        {
          id: 'true-negatives',
          text: {
            es: 'Cuántos verdaderos negativos hay en la matriz de confusión',
            en: 'How many true negatives there are in the confusion matrix',
          },
          correct: false,
          why: {
            es: 'Son las veces que la máquina estaba bien y nadie recibió un aviso. Ahí no hubo nada que ahorrar.',
            en: 'Those are the times the machine was fine and nobody got an alert. There was nothing to save there.',
          },
        },
      ],
    },
    {
      id: 'quiz-cost-per-student',
      type: 'single',
      objective: 'business-metrics',
      prompt: {
        es: 'Una universidad gasta 12,000 dólares al año en un modelo que sugiere cursos a 400 estudiantes. Al año siguiente gasta 15,000 y lo usan 1,000. ¿Qué pasó con el costo por usuario?',
        en: 'A university spends $12,000 a year on a model that suggests courses to 400 students. The next year it spends $15,000 and 1,000 students use it. What happened to the cost per user?',
      },
      options: [
        {
          id: 'halved',
          text: {
            es: 'Bajó de 30 a 15 dólares',
            en: 'It fell from $30 to $15',
          },
          correct: true,
          why: {
            es: '12,000 ÷ 400 = 30 y 15,000 ÷ 1,000 = 15. El gasto total subió, pero se reparte entre más personas.',
            en: '12,000 ÷ 400 = 30 and 15,000 ÷ 1,000 = 15. The total spend went up, but more people share it.',
          },
        },
        {
          id: 'old-users',
          text: {
            es: 'Subió de 30 a 37.50 dólares',
            en: 'It rose from $30 to $37.50',
          },
          correct: false,
          why: {
            es: '15,000 ÷ 400 mezcla el gasto del segundo año con los estudiantes del primero.',
            en: '15,000 ÷ 400 mixes the second year’s spend with the first year’s students.',
          },
        },
        {
          id: 'old-spend',
          text: {
            es: 'Bajó de 30 a 12 dólares',
            en: 'It fell from $30 to $12',
          },
          correct: false,
          why: {
            es: '12,000 ÷ 1,000 usa el gasto del primer año. En el segundo la universidad gastó 15,000.',
            en: '12,000 ÷ 1,000 uses the first year’s spend. In the second year the university spent $15,000.',
          },
        },
        {
          id: 'total-spend',
          text: {
            es: 'Subió 3,000 dólares en un año',
            en: 'It rose by $3,000 in a year',
          },
          correct: false,
          why: {
            es: 'Eso es lo que subió el gasto total. Para el costo por usuario hay que dividir el gasto de cada año entre los estudiantes de ese año.',
            en: 'That is how much the total spend rose. For the cost per user, divide each year’s spend by that year’s students.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-rare-case',
      front: {
        es: 'El caso que busca es raro. ¿Qué cuenta hace antes de juzgar la exactitud?',
        en: 'The case you are looking for is rare. What do you calculate before judging accuracy?',
      },
      back: {
        es: 'Cuánto acertaría quien siempre dice «no». Con un caso que ocurre el 5% de las veces, acierta el 95%.',
        en: 'How often someone who always says “no” would be right. With a case that happens 5% of the time, that answer is right 95% of the time.',
      },
    },
    {
      id: 'card-two-mistakes',
      front: {
        es: '¿En qué se diferencian un falso positivo y un falso negativo?',
        en: 'What is the difference between a false positive and a false negative?',
      },
      back: {
        es: 'En el falso positivo, el modelo avisa y el caso no ocurre. En el falso negativo, el caso ocurre y el modelo no avisó.',
        en: 'In a false positive, the model warns and the case doesn’t happen. In a false negative, the case happens and the model didn’t warn.',
      },
    },
    {
      id: 'card-precision',
      front: {
        es: '¿Qué pregunta responde la precisión (precision)?',
        en: 'Which question does precision answer?',
      },
      back: {
        es: 'De los avisos, ¿cuántos fueron ciertos? Son los verdaderos positivos divididos entre todos los avisos.',
        en: 'Of the alerts, how many were right? It is the true positives divided by all the alerts.',
      },
    },
    {
      id: 'card-recall',
      front: {
        es: '¿Qué pregunta responde la exhaustividad (recall)?',
        en: 'Which question does recall answer?',
      },
      back: {
        es: 'De los casos que había, ¿cuántos encontró el modelo? Son los verdaderos positivos divididos entre todos los casos.',
        en: 'Of the cases there were, how many did the model find? It is the true positives divided by all the cases.',
      },
    },
    {
      id: 'card-f1',
      front: {
        es: 'La precisión es del 100% y la exhaustividad, del 20%. ¿Por qué F1 es baja?',
        en: 'Precision is 100% and recall is 20%. Why is F1 low?',
      },
      back: {
        es: 'Porque F1 se queda cerca de la peor de las dos. Es alta solo si ambas lo son.',
        en: 'Because F1 stays close to the worse of the two. It is high only when both are.',
      },
    },
    {
      id: 'card-threshold',
      front: {
        es: '¿Qué cambia al bajar el umbral?',
        en: 'What changes when you lower the threshold?',
      },
      back: {
        es: 'El modelo avisa más. Se escapan menos casos y hay más falsas alarmas.',
        en: 'The model warns more. Fewer cases are missed and there are more false alarms.',
      },
    },
    {
      id: 'card-costly-mistake',
      front: {
        es: '¿Qué métrica cuida si lo caro es que un caso se escape? ¿Y si lo caro es una falsa alarma?',
        en: 'Which metric do you put first if a missed case is the costly mistake? And if a false alarm is?',
      },
      back: {
        es: 'La exhaustividad si lo caro es el caso que se escapa. La precisión si lo caro es la falsa alarma.',
        en: 'Recall if the missed case is the costly one. Precision if the false alarm is.',
      },
    },
    {
      id: 'card-roi',
      front: {
        es: '¿Cómo se calcula el ROI?',
        en: 'How do you calculate ROI?',
      },
      back: {
        es: 'Lo que se gana menos lo que se gasta, dividido entre lo que se gasta. En el gasto van el desarrollo y el uso.',
        en: 'What you gain minus what you spend, divided by what you spend. The spend covers both development and use.',
      },
    },
    {
      id: 'card-feedback',
      front: {
        es: '¿Qué pueden mostrar los comentarios de clientes que no muestra la exactitud?',
        en: 'What can customer feedback show that accuracy doesn’t?',
      },
      back: {
        es: 'Que las personas dejaron de usar el modelo, aunque siga acertando igual.',
        en: 'That people have stopped using the model, even though it is right as often as before.',
      },
    },
  ],
}
