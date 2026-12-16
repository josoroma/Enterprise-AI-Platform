import type { Lesson } from '@/lib/content/schema'

export const ML_LIFECYCLE: Lesson = {
  id: 'ml-lifecycle',
  title: {
    es: 'El trabajo sigue después de entrenar el modelo',
    en: 'The work continues after the model is trained',
  },
  summary: {
    es: 'Un equipo reparte bicicletas con la ayuda de un modelo, y una línea de metro cambia los viajes de la gente. Así es un proyecto de ML completo: las etapas en orden, el servicio de AWS que ayuda en cada una y la señal de que hay que volver a entrenar.',
    en: 'A team moves bikes around a neighborhood with the help of a model, and then a metro line changes how people travel. This is a whole ML project: the stages in order, the AWS service that helps at each one, and the sign that it is time to train the model again.',
  },
  minutes: 33,
  reviewed: '2026-12-15',
  objectives: [
    {
      id: 'order-stages',
      text: {
        es: 'Ordenar las etapas de una canalización de ML y decir qué aporta cada una.',
        en: 'Put the stages of an ML pipeline in order and say what each one contributes.',
      },
      tasks: ['1.3'],
      sections: ['starts-with-a-question'],
    },
    {
      id: 'match-services',
      text: {
        es: 'Asociar servicios y funciones de AWS con la etapa en la que ayudan.',
        en: 'Match AWS services and features to the stage where they help.',
      },
      tasks: ['1.3'],
      sections: ['services-by-stage'],
    },
    {
      id: 'explain-drift',
      text: {
        es: 'Explicar por qué un modelo empeora sin que nadie lo toque y decidir cuándo volver a entrenarlo.',
        en: 'Explain why a model gets worse when nobody has touched it, and decide when to train it again.',
      },
      tasks: ['1.3'],
      sections: ['world-changes'],
    },
    {
      id: 'apply-mlops',
      text: {
        es: 'Elegir la práctica de MLOps que resuelve un problema concreto del equipo.',
        en: 'Choose the MLOps practice that solves a particular problem of a team.',
      },
      tasks: ['1.3'],
      sections: ['repeatable-work'],
    },
  ],
  sections: [
    {
      id: 'starts-with-a-question',
      title: {
        es: 'Todo empieza con una pregunta del negocio',
        en: 'It all starts with a business question',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Teresa dirige el servicio de bicicletas compartidas de un barrio de Oporto, en Portugal. Tiene 8 estaciones. Cada día, unas amanecen vacías y otras, tan llenas que nadie puede devolver una bicicleta. Su equipo puede repartirlas de noche, pero necesita saber cuántas harán falta en cada estación al día siguiente.',
            en: 'Teresa runs a neighborhood bike-sharing service in Porto, Portugal. It has 8 stations. Each morning some of them are empty, and others are so full that nobody can return a bike. Her team can move bikes at night, but they need to know how many each station will need the next day.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'De esa pregunta del negocio sale su proyecto de machine learning (ML). Para responderla, el equipo sigue una [[ml-pipeline|canalización de ML]] (ML pipeline), la serie de etapas que va de la pregunta al modelo en uso.[^ml-lens-lifecycle] Estas fueron las etapas:',
            en: 'That business question is where their machine learning (ML) project starts. To answer it, the team follows an [[ml-pipeline|ML pipeline]] (canalización de ML), the series of stages that leads from the question to a model in use.[^ml-lens-lifecycle] These were the stages:',
          },
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              es: '**Definir la meta y el problema.** Teresa quiere menos estaciones vacías. El modelo tendrá que pronosticar cuántas bicicletas harán falta mañana en cada estación.',
              en: '**Set the goal and frame the problem.** Teresa wants fewer empty stations. The model will have to forecast how many bikes each station will need tomorrow.',
            },
            {
              es: '**Reunir y preparar los datos.** El equipo junta 12 meses de viajes con el clima de esos días, quita los viajes repetidos y aparta una parte de los ejemplos para la prueba final.[^ml-lens-data-preprocessing]',
              en: '**Collect and prepare the data.** The team joins 12 months of trips with the weather on those days, removes repeated trips and sets some of the examples aside for the final test.[^ml-lens-data-preprocessing]',
            },
            {
              es: '**Elegir las características.** Una [[feature|característica]] (feature) es un dato de entrada que el modelo usa para predecir.[^ml-lens-feature-engineering] Aquí son la estación, el día de la semana y la lluvia. Elegir estos datos y transformarlos se llama ingeniería de características (feature engineering).[^ml-lens-feature-engineering]',
              en: '**Choose the features.** A [[feature|feature]] (característica) is a piece of input data the model uses to predict.[^ml-lens-feature-engineering] Here, the features are the station, the day of the week and the rain. Choosing this data and transforming it is called feature engineering (ingeniería de características).[^ml-lens-feature-engineering]',
            },
            {
              es: '**Entrenar y afinar.** En el entrenamiento, el modelo aprende de los ejemplos. El equipo lo repite con distintas configuraciones, un experimento por cada una, y compara los resultados. Los valores que fija antes de cada entrenamiento son los hiperparámetros (hyperparameters), y buscar los mejores se llama ajuste de hiperparámetros (hyperparameter tuning).[^what-is-hyperparameter-tuning]',
              en: '**Train and tune.** In training, the model learns from the examples. The team repeats it with different settings, one trial for each, and compares the results. The values it sets before each training run are the hyperparameters (hiperparámetros), and looking for the best ones is called hyperparameter tuning (ajuste de hiperparámetros).[^what-is-hyperparameter-tuning]',
            },
            {
              es: '**Evaluar.** El equipo prueba el modelo con los ejemplos que apartó y que el modelo nunca vio.[^ml-lens-model-evaluation]',
              en: '**Evaluate.** The team tests the model on the examples it set aside, which the model has never seen.[^ml-lens-model-evaluation]',
            },
            {
              es: '**Implementar.** La [[deployment|implementación]] (deployment) pone el modelo en uso. Ahora, en su recorrido de cada noche, el equipo le pregunta desde una app cuántas bicicletas necesitará la próxima estación.',
              en: '**Deploy.** [[deployment|Deployment]] (implementación) puts the model to use. Now, on its nightly round, the team uses an app to ask it how many bikes the next station will need.',
            },
            {
              es: '**Supervisar.** La [[model-monitoring|supervisión de modelos]] (model monitoring) compara cada pronóstico con las bicicletas que de verdad hicieron falta.',
              en: '**Monitor.** [[model-monitoring|Model monitoring]] (supervisión de modelos) compares each forecast with the bikes that were really needed.',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'La última etapa no cierra el proyecto. Si los pronósticos empeoran, el equipo regresa a los datos, al entrenamiento o incluso a la pregunta del principio. Por eso AWS describe el recorrido como un ciclo.[^ml-lens-lifecycle]',
            en: 'The last stage doesn’t end the project. If the forecasts get worse, the team goes back to the data, to training or even to the original question. That is why AWS describes the whole path as a cycle.[^ml-lens-lifecycle]',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Tres etapas que buscan errores en momentos distintos',
            en: 'Three stages that look for mistakes at different times',
          },
          columns: [
            { es: 'Etapa', en: 'Stage' },
            { es: 'Qué revisa', en: 'What it checks' },
            { es: 'Cuándo', en: 'When' },
          ],
          rows: [
            [
              { es: 'Preparar los datos', en: 'Prepare the data' },
              {
                es: 'Los datos: viajes repetidos, fechas imposibles',
                en: 'The data: repeated trips, impossible dates',
              },
              { es: 'Antes de entrenar', en: 'Before training' },
            ],
            [
              { es: 'Evaluar', en: 'Evaluate' },
              {
                es: 'El modelo, con ejemplos que no vio',
                en: 'The model, on examples it has not seen',
              },
              {
                es: 'Después de entrenar y antes de usarlo',
                en: 'After training and before it is used',
              },
            ],
            [
              { es: 'Supervisar', en: 'Monitor' },
              {
                es: 'El modelo, con casos reales',
                en: 'The model, on real cases',
              },
              {
                es: 'Todo el tiempo que está en uso',
                en: 'The whole time it is in use',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'También existe la evaluación en producción (online evaluation), que se hace con casos reales.[^ml-lens-model-evaluation] La verá más adelante en el curso. En esta lección, evaluar es probar el modelo antes de usarlo.',
            en: 'There is also online evaluation (evaluación en producción), which is done on live cases.[^ml-lens-model-evaluation] You’ll see it later in the course. In this lesson, evaluating means testing the model before it is used.',
          },
        },
      ],
    },
    {
      id: 'services-by-stage',
      title: {
        es: 'Cada etapa tiene sus herramientas',
        en: 'Each stage has its own tools',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'El equipo anotó ocho tareas. El laboratorio reúne en cuatro grupos las etapas que siguen a la pregunta. Lea cada tarea y piense cuándo ocurre: antes de entrenar, mientras el equipo entrena y prueba el modelo, al ponerlo en uso o cuando ya está trabajando. Al colocar una tarea verá un servicio de AWS que ayuda con ella. No hace falta que lo conozca de antes.',
            en: 'The team wrote down eight tasks. The lab gathers the stages after the question into four groups. Read each task and think about when it happens: before training, while the team trains and tests the model, when it goes into use, or once it is already working. When you place a task, you’ll see an AWS service that helps with it. You don’t need to know the service beforehand.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'sorting-tray',
            layout: 'stages',
            task: {
              es: 'Piense cuándo ocurre cada tarea del equipo de Teresa y póngala en su etapa. El servicio aparece después.',
              en: 'Think about when each task of Teresa’s team happens and put it in its stage. The service appears afterward.',
            },
            groups: [
              {
                id: 'prepare',
                label: {
                  es: 'Preparar los datos',
                  en: 'Prepare the data',
                },
              },
              {
                id: 'train',
                label: {
                  es: 'Entrenar y evaluar',
                  en: 'Train and evaluate',
                },
              },
              {
                id: 'deploy',
                label: {
                  es: 'Poner en uso',
                  en: 'Put into use',
                },
              },
              {
                id: 'watch',
                label: {
                  es: 'Supervisar e informar',
                  en: 'Monitor and report',
                },
              },
            ],
            cards: [
              {
                id: 'glue',
                text: {
                  es: 'Reunir viajes y clima de varias fuentes',
                  en: 'Bring together trips and weather from several sources',
                },
                group: 'prepare',
                reason: {
                  es: 'Primero hay que reunir los datos. Sin ellos no hay con qué entrenar.',
                  en: 'The data has to be gathered first. Without it there is nothing to train on.',
                },
                back: {
                  es: 'AWS Glue',
                  en: 'AWS Glue',
                },
              },
              {
                id: 'wrangler',
                text: {
                  es: 'Limpiar los viajes repetidos y las fechas equivocadas',
                  en: 'Clean out repeated trips and wrong dates',
                },
                group: 'prepare',
                reason: {
                  es: 'Los errores se limpian antes de entrenar, para que el modelo no los aprenda.',
                  en: 'Mistakes are cleaned out before training, so the model does not learn them.',
                },
                nearMisses: [
                  {
                    group: 'watch',
                    why: {
                      es: 'La supervisión busca errores del modelo en uso. Estos están en los datos, antes de entrenar.',
                      en: 'Monitoring looks for the mistakes of a model in use. These are in the data, before training.',
                    },
                  },
                ],
                back: {
                  es: 'SageMaker Data Wrangler',
                  en: 'SageMaker Data Wrangler',
                },
              },
              {
                id: 'training',
                text: {
                  es: 'Entrenar con 12 meses de viajes',
                  en: 'Train with 12 months of trips',
                },
                group: 'train',
                reason: {
                  es: 'Aquí el modelo aprende de los 12 meses.',
                  en: 'This is where the model learns from the 12 months.',
                },
                back: {
                  es: 'SageMaker AI',
                  en: 'SageMaker AI',
                },
              },
              {
                id: 'mlflow',
                text: {
                  es: 'Comparar diez experimentos y anotar cuál ganó',
                  en: 'Compare ten trials and note which one won',
                },
                group: 'train',
                reason: {
                  es: 'Comparar experimentos es parte de afinar el modelo, antes de elegir una versión.',
                  en: 'Comparing trials is part of tuning the model, before a version is chosen.',
                },
                nearMisses: [
                  {
                    group: 'deploy',
                    why: {
                      es: 'Todavía no hay una versión aprobada. El equipo está buscando cuál lo merece.',
                      en: 'No version is approved yet. The team is still working out which one deserves it.',
                    },
                  },
                ],
                back: {
                  es: 'MLflow en SageMaker AI',
                  en: 'MLflow on SageMaker AI',
                },
              },
              {
                id: 'registry',
                text: {
                  es: 'Guardar la versión aprobada',
                  en: 'Keep the approved version',
                },
                group: 'deploy',
                reason: {
                  es: 'Se guarda para saber qué versión está en uso y poder volver a ella.',
                  en: 'It is kept so the team knows which version is in use and can go back to it.',
                },
                nearMisses: [
                  {
                    group: 'train',
                    why: {
                      es: 'El entrenamiento ya terminó. Con la versión aprobada empieza la etapa siguiente.',
                      en: 'Training is over. The approved version starts the next stage.',
                    },
                  },
                ],
                back: {
                  es: 'SageMaker Model Registry',
                  en: 'SageMaker Model Registry',
                },
              },
              {
                id: 'endpoint',
                text: {
                  es: 'Responder a la app cuántas bicicletas hacen falta',
                  en: 'Answer the app with how many bikes are needed',
                },
                group: 'deploy',
                reason: {
                  es: 'La app ya recibe respuestas del modelo.',
                  en: 'The app already gets answers from the model.',
                },
                nearMisses: [
                  {
                    group: 'watch',
                    why: {
                      es: 'Aquí el modelo hace su trabajo. Supervisar es comprobar que lo siga haciendo bien.',
                      en: 'Here the model is doing its job. Monitoring checks that it keeps doing it well.',
                    },
                  },
                ],
                back: {
                  es: 'Punto de conexión de SageMaker AI',
                  en: 'SageMaker AI endpoint',
                },
              },
              {
                id: 'cloudwatch',
                text: {
                  es: 'Avisar si los errores suben',
                  en: 'Warn if the errors rise',
                },
                group: 'watch',
                reason: {
                  es: 'El aviso llega cuando el modelo ya está en uso.',
                  en: 'The warning comes when the model is already in use.',
                },
                nearMisses: [
                  {
                    group: 'train',
                    why: {
                      es: 'Al evaluar, el equipo mira los errores antes de usar el modelo. Este aviso llega después, con el modelo en uso.',
                      en: 'In evaluation, the team looks at the errors before the model is used. This warning comes later, with the model in use.',
                    },
                  },
                ],
                back: {
                  es: 'Amazon CloudWatch',
                  en: 'Amazon CloudWatch',
                },
              },
              {
                id: 'quick',
                text: {
                  es: 'Mostrar a la alcaldía el uso de cada estación',
                  en: 'Show the city council how each station is used',
                },
                group: 'watch',
                reason: {
                  es: 'Un tablero informa a quienes deciden.',
                  en: 'A dashboard informs the people who decide.',
                },
                back: {
                  es: 'AWS Quick (en la guía, Amazon Quick)',
                  en: 'AWS Quick (Amazon Quick in the exam guide)',
                },
              },
            ],
            backLabel: {
              es: 'Un servicio de AWS que ayuda',
              en: 'An AWS service that helps',
            },
            finding: {
              es: 'Entrenar es una etapa de cuatro y tuvo dos tareas de ocho.',
              en: 'Training is one stage of four and had two of the eight tasks.',
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Amazon SageMaker AI es el servicio de AWS para crear, entrenar y poner en uso modelos propios.[^what-is-sagemaker-ai] Está en cinco de las ocho tarjetas. En una, el equipo entrena con él su modelo. En las otras cuatro usa estas funciones:',
            en: 'Amazon SageMaker AI is the AWS service for building, training and deploying your own models.[^what-is-sagemaker-ai] It is on five of the eight cards. On one of them, the team uses it to train its model. On the other four, it uses these features:',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: '**Data Wrangler** limpia los datos con clics.[^sagemaker-data-preparation]',
              en: '**Data Wrangler** cleans the data with clicks.[^sagemaker-data-preparation]',
            },
            {
              es: '**MLflow** guarda el resultado de cada experimento y permite compararlos.[^sagemaker-mlflow]',
              en: '**MLflow** keeps the result of each trial and lets the team compare them.[^sagemaker-mlflow]',
            },
            {
              es: '**Model Registry** ordena las versiones del modelo y dice cuál está aprobada.[^sagemaker-model-registry]',
              en: '**Model Registry** organizes the versions of the model and says which one is approved.[^sagemaker-model-registry]',
            },
            {
              es: 'El **punto de conexión** (endpoint) es la dirección a la que la app envía los datos para recibir el pronóstico.[^sagemaker-real-time-inference] Si bastara con calcular las 8 estaciones juntas una vez por noche, el equipo lo haría por lotes (batch), sin un punto de conexión abierto.[^sagemaker-batch-transform]',
              en: 'The **endpoint** (punto de conexión) is the address where the app sends data to get the forecast.[^sagemaker-real-time-inference] If it were enough to forecast all 8 stations together once a night, the team would do it in batch (por lotes), with no endpoint left open.[^sagemaker-batch-transform]',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Teresa entrenó un modelo propio. Otro equipo puede partir de un modelo fundacional (foundation model), que ya viene entrenado con una enorme cantidad de datos variados y sirve para muchas tareas. Amazon Bedrock da acceso a modelos de ese tipo,[^what-is-bedrock] así que el otro equipo pasa de la pregunta a elegir uno y evaluarlo. Kiro ayuda a programar la aplicación, desde el prototipo hasta la versión final.[^kiro-docs]',
            en: 'Teresa trained a model of her own. Another team can start from a foundation model (modelo fundacional), which has already been trained on an enormous amount of varied data and can do many tasks. Amazon Bedrock gives access to models of that kind,[^what-is-bedrock] so the other team goes from the question to choosing one and evaluating it. Kiro helps build the application, from the prototype to the finished version.[^kiro-docs]',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Otros servicios que conviene reconocer',
            en: 'Other services worth recognizing',
          },
          columns: [
            { es: 'Servicio', en: 'Service' },
            { es: 'Qué hace', en: 'What it does' },
          ],
          rows: [
            [
              { es: 'Amazon S3', en: 'Amazon S3' },
              {
                es: 'Guarda archivos de cualquier tipo: los viajes, el clima y el modelo ya entrenado.[^what-is-s3]',
                en: 'Stores files of any kind: the trips, the weather and the trained model.[^what-is-s3]',
              },
            ],
            [
              { es: 'AWS Glue', en: 'AWS Glue' },
              {
                es: 'Busca, junta y limpia datos que están en varios lugares.[^what-is-glue]',
                en: 'Finds, joins and cleans data that sits in several places.[^what-is-glue]',
              },
            ],
            [
              { es: 'AWS Glue DataBrew', en: 'AWS Glue DataBrew' },
              {
                es: 'Corrige una tabla en pantalla, sin escribir código.[^what-is-databrew] Se parece a Data Wrangler y es parte de AWS Glue.',
                en: 'Corrects a table on screen, with no code.[^what-is-databrew] It is similar to Data Wrangler and belongs to AWS Glue.',
              },
            ],
            [
              { es: 'Amazon EMR', en: 'Amazon EMR' },
              {
                es: 'Procesa cantidades enormes de datos con herramientas de código abierto, como Apache Spark.[^what-is-emr]',
                en: 'Processes enormous amounts of data with open-source tools such as Apache Spark.[^what-is-emr]',
              },
            ],
            [
              { es: 'Amazon Redshift', en: 'Amazon Redshift' },
              {
                es: 'Es un almacén de datos (data warehouse): responde preguntas sobre tablas muy grandes, como qué estación se usó más cada lunes.[^what-is-redshift]',
                en: 'Is a data warehouse (almacén de datos): it answers questions about very large tables, such as which station was busiest each Monday.[^what-is-redshift]',
              },
            ],
            [
              { es: 'AWS Data Exchange', en: 'AWS Data Exchange' },
              {
                es: 'Da acceso a datos que ofrecen otras organizaciones, como un calendario de eventos.[^data-exchange-end]',
                en: 'Gives access to data that other organizations offer, such as a calendar of events.[^data-exchange-end]',
              },
            ],
            [
              { es: 'Amazon CloudWatch', en: 'Amazon CloudWatch' },
              {
                es: 'Reúne mediciones de lo que está en uso y avisa cuando una pasa de un límite.[^sagemaker-cloudwatch-metrics]',
                en: 'Collects measurements of what is in use and warns when one passes a limit.[^sagemaker-cloudwatch-metrics]',
              },
            ],
            [
              { es: 'AWS Quick', en: 'AWS Quick' },
              {
                es: 'Analiza datos y los muestra en tableros, para explorar los viajes al principio e informar a la alcaldía al final.[^what-is-quick] La guía del examen lo llama Amazon Quick.',
                en: 'Analyzes data and shows it on dashboards, to explore the trips at the start and report to the city council at the end.[^what-is-quick] The exam guide calls it Amazon Quick.',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'Hay servicios que cambian de nombre o cierran',
            en: 'Some services get renamed or close',
          },
          body: {
            es: 'Esto decían las páginas de AWS el 15 de diciembre de 2026. Amazon Quick se llama AWS Quick desde noviembre de 2026.[^amazon-quick-aws-quick] AWS Data Exchange no recibirá suscriptores nuevos después del 15 de enero de 2027 y terminará el 28 de febrero de 2028.[^data-exchange-end] SageMaker Model Monitor, que supervisa modelos en uso, ya no acepta clientes nuevos. En su lugar, AWS propone Amazon CloudWatch, tableros y herramientas de código abierto.[^model-monitor-availability]',
            en: 'This is what the AWS pages said on December 15, 2026. Amazon Quick has been called AWS Quick since November 2026.[^amazon-quick-aws-quick] AWS Data Exchange takes no new subscribers after January 15, 2027 and ends on February 28, 2028.[^data-exchange-end] SageMaker Model Monitor, which monitors models in use, no longer accepts new customers. AWS suggests Amazon CloudWatch, dashboards and open-source tools in its place.[^model-monitor-availability]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-no-code',
            type: 'single',
            objective: 'match-services',
            prompt: {
              es: 'Abril trabaja en una red de bibliotecas. Tiene que preparar una tabla de préstamos con fechas imposibles y celdas vacías, y no sabe programar. ¿Qué servicio le sirve?',
              en: 'Abril works for a network of libraries. She has to prepare a table of loans with impossible dates and empty cells, and she doesn’t know how to code. Which service suits her?',
            },
            options: [
              {
                id: 'databrew',
                text: {
                  es: 'AWS Glue DataBrew',
                  en: 'AWS Glue DataBrew',
                },
                correct: true,
                why: {
                  es: 'DataBrew muestra la tabla y ofrece cambios listos para aplicar, como rellenar valores que faltan o dar el mismo formato a las fechas.[^what-is-databrew]',
                  en: 'DataBrew shows the table and offers ready-made changes, such as filling in missing values or giving every date the same format.[^what-is-databrew]',
                },
              },
              {
                id: 's3',
                text: {
                  es: 'Amazon S3',
                  en: 'Amazon S3',
                },
                correct: false,
                why: {
                  es: 'S3 guarda el archivo tal como llega. Las fechas imposibles y las celdas vacías seguirían ahí.',
                  en: 'S3 stores the file just as it arrives. The impossible dates and the empty cells would still be there.',
                },
              },
              {
                id: 'emr',
                text: {
                  es: 'Amazon EMR',
                  en: 'Amazon EMR',
                },
                correct: false,
                why: {
                  es: 'EMR también prepara datos, pero con herramientas para programadores, como Apache Spark.',
                  en: 'EMR prepares data too, but with tools for programmers, such as Apache Spark.',
                },
              },
              {
                id: 'registry',
                text: {
                  es: 'SageMaker Model Registry',
                  en: 'SageMaker Model Registry',
                },
                correct: false,
                why: {
                  es: 'Model Registry guarda las versiones de un modelo e indica cuáles están aprobadas. No corrige ni ordena tablas.',
                  en: 'Model Registry keeps track of the versions of a model and whether they are approved. It doesn’t correct or organize tables.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'world-changes',
      title: {
        es: 'El mundo cambia y el modelo se queda en el pasado',
        en: 'The world changes and the model stays in the past',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'El modelo de Teresa trabaja bien durante nueve semanas. En la semana 10 abre una línea de metro en el barrio. Poco a poco, mucha gente deja de ir al trabajo en bicicleta, y la mitad de las estaciones recibe menos viajes. Nadie ha tocado el modelo.',
            en: 'Teresa’s model works well for nine weeks. In week 10 a metro line opens in the neighborhood. Little by little, many people stop cycling to work, and half of the stations get fewer trips. Nobody has touched the model.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El laboratorio sigue el modelo durante 24 semanas, y sus ocho lugares son las estaciones de Teresa. Deje «Volver a entrenar» en «Nunca», pulse «Ver las 24 semanas» y mire qué ocurre desde la semana 10. Después pruebe «Por calendario» y «Con una alerta» con distintos valores, y vuelva a ver las 24 semanas cada vez. Busque cómo lograr al menos 795 pronósticos buenos sin pasar de seis entrenamientos.',
            en: 'The lab follows the model for 24 weeks, and its eight places are Teresa’s stations. Leave “Train again” on “Never”, press “Show all 24 weeks” and see what happens from week 10 on. Then try “On a calendar” and “On an alert” with different values, and watch the 24 weeks again each time. Look for a way to get at least 795 good forecasts with no more than six retrainings.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'drift-monitor',
            forecast: {
              es: 'las bicicletas que harán falta en cada estación',
              en: 'the bikes each station will need',
            },
            within: 15,
            change: {
              label: {
                es: 'Abre la línea de metro',
                en: 'The metro line opens',
              },
              week: 10,
              lasts: 6,
              drop: 45,
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Sin volver a entrenar, 624 de los 960 pronósticos fueron buenos. Antes del metro, el modelo acertaba entre 33 y 38 cada semana, y desde la semana 12 nunca pasó de 20. Seguía pronosticando el barrio de antes. Cuando los datos reales dejan de parecerse a los que el modelo aprendió, hay [[drift|deriva]] (drift).[^ml-lens-monitoring]',
            en: 'With no retraining, 624 of the 960 forecasts were good. Before the metro, the model got between 33 and 38 right each week, and from week 12 on it never got more than 20. It was still forecasting the old neighborhood. When real data stops looking like the data the model learned from, that is [[drift|drift]] (deriva).[^ml-lens-monitoring]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La solución es el [[retraining|reentrenamiento]] (retraining): entrenar otra vez el modelo, ahora con datos recientes. Un equipo puede hacerlo en fechas fijas o cuando los resultados bajan de cierto nivel.[^ml-lens-retraining] Para saberlo, el equipo de Teresa compara los pronósticos con los viajes reales y envía el resultado a Amazon CloudWatch,[^model-monitor-availability] que le avisa si baja de ese nivel.',
            en: 'The solution is [[retraining|retraining]] (reentrenamiento): training the model again, now on recent data. A team can do it on fixed dates or when the results fall below a certain level.[^ml-lens-retraining] To find out, Teresa’s team compares the forecasts with the real trips and sends the result to Amazon CloudWatch,[^model-monitor-availability] which warns them if it drops below that level.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Las 24 semanas del laboratorio, con cifras inventadas',
            en: 'The lab’s 24 weeks, with invented figures',
          },
          columns: [
            { es: 'Cuándo se entrena', en: 'When it is trained' },
            { es: 'Veces', en: 'Times' },
            { es: 'Buenos, de 960', en: 'Good, of 960' },
          ],
          rows: [
            [
              { es: 'Nunca', en: 'Never' },
              { es: '0', en: '0' },
              { es: '624', en: '624' },
            ],
            [
              { es: 'Cada 8 semanas', en: 'Every 8 weeks' },
              { es: '2', en: '2' },
              { es: '771', en: '771' },
            ],
            [
              { es: 'Cada 4 semanas', en: 'Every 4 weeks' },
              { es: '5', en: '5' },
              { es: '785', en: '785' },
            ],
            [
              {
                es: 'Si una semana baja de 30',
                en: 'If a week drops below 30',
              },
              { es: '5', en: '5' },
              { es: '803', en: '803' },
            ],
            [
              {
                es: 'Si una semana baja de 33',
                en: 'If a week drops below 33',
              },
              { es: '6', en: '6' },
              { es: '814', en: '814' },
            ],
            [
              {
                es: 'Si una semana baja de 36',
                en: 'If a week drops below 36',
              },
              { es: '10', en: '10' },
              { es: '816', en: '816' },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'El calendario de 4 semanas y la alerta en 30 entrenaron el modelo cinco veces cada uno. La alerta ganó por 18 pronósticos: lo entrenó las cinco veces mientras los viajes cambiaban, y el calendario gastó dos antes de que abriera el metro. Con la alerta en 36 hubo cuatro entrenamientos más que en 33 y solo 2 pronósticos buenos más, y cada entrenamiento gasta tiempo y recursos.[^why-mlops] Entre los malos hábitos que menciona AWS están entrenar en fechas fijas sin mirar cómo va el modelo y esperar a que falle del todo.[^ml-lens-retraining]',
            en: 'The 4-week calendar and the alert at 30 each trained the model five times. The alert won by 18 forecasts: all five of its retrainings came while the trips were changing, and the calendar spent two before the metro opened. With the alert at 36 there were four more retrainings than at 33 and only 2 more good forecasts, and each retraining uses time and resources.[^why-mlops] The bad habits AWS lists include training on fixed dates without looking at how the model is doing, and waiting until it fails completely.[^ml-lens-retraining]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-tablecloths',
            type: 'single',
            objective: 'explain-drift',
            prompt: {
              es: 'Bruno tiene una lavandería y un modelo que pronostica cuántos kilos de ropa llegarán cada día. El año pasado acertó casi siempre. En marzo de este año, un restaurante empezó a enviarle sus manteles, y desde entonces los pronósticos se quedan cortos. Nadie ha tocado el modelo. ¿Qué pasó?',
              en: 'Bruno has a laundry service and a model that forecasts how many kilos of laundry will come in each day. Last year it was almost always right. In March of this year a restaurant started sending its tablecloths, and since then the forecasts have been too low. Nobody has touched the model. What happened?',
            },
            options: [
              {
                id: 'data-moved',
                text: {
                  es: 'Los datos reales ya no se parecen a los que el modelo aprendió.',
                  en: 'The real data no longer looks like the data the model learned from.',
                },
                correct: true,
                why: {
                  es: 'Es deriva. El modelo aprendió de días sin manteles y sigue pronosticando días como esos.',
                  en: 'This is drift. The model learned from days without tablecloths and goes on forecasting days like those.',
                },
              },
              {
                id: 'worn-out',
                text: {
                  es: 'El algoritmo estaba mal elegido desde el principio.',
                  en: 'The algorithm was the wrong choice from the start.',
                },
                correct: false,
                why: {
                  es: 'Con un algoritmo que no sirviera, el modelo tampoco habría acertado el año pasado. Lo que cambió fue la ropa que llega.',
                  en: 'With an algorithm that didn’t work, the model wouldn’t have been right last year either. What changed is the laundry coming in.',
                },
              },
              {
                id: 'learned-wrong',
                text: {
                  es: 'El modelo aprendió de los manteles y ahora los confunde con la ropa.',
                  en: 'The model learned from the tablecloths and now mixes them up with clothes.',
                },
                correct: false,
                why: {
                  es: 'Un modelo en uso no aprende de los casos que responde. Los manteles entrarán en la cuenta cuando Bruno lo entrene otra vez.',
                  en: 'A model in use doesn’t learn from the cases it answers. The tablecloths will count once Bruno trains it again.',
                },
              },
              {
                id: 'bad-evaluation',
                text: {
                  es: 'La evaluación se hizo mal, porque debió mostrar este problema.',
                  en: 'The evaluation was done badly, because it should have shown this.',
                },
                correct: false,
                why: {
                  es: 'Cuando evaluaron el modelo, el restaurante todavía no enviaba nada. La evaluación usa ejemplos del pasado, y por eso después hace falta supervisar.',
                  en: 'When the model was evaluated, the restaurant wasn’t sending anything yet. Evaluation uses past examples, and that is why monitoring comes after it.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'repeatable-work',
      title: {
        es: 'MLOps convierte el trabajo en un proceso que se puede repetir',
        en: 'MLOps turns the work into a process that can be repeated',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'En el laboratorio, volver a entrenar toma un instante. La primera vez, al equipo de Teresa le tomó dos semanas. Nadie recordaba cómo habían limpiado las fechas, la lista de estaciones estaba copiada en cinco archivos y no había acuerdo sobre qué versión del modelo estaba en uso.',
            en: 'In the lab, training again takes an instant. The first time, it took Teresa’s team two weeks. Nobody remembered how they had cleaned up the dates, the list of stations was copied in five files, and there was no agreement on which version of the model was in use.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Esos atajos ahorraron tiempo al principio y ahora encarecen cada cambio. Ese costo pendiente se llama [[technical-debt|deuda técnica]] (technical debt). En 2015, un grupo de autores de Google advirtió que lo difícil y lo caro de un sistema de ML llega después de ponerlo en uso, cuando hay que mantenerlo.[^hidden-technical-debt]',
            en: 'Those shortcuts saved time at first and now make every change cost more. That unpaid cost is called [[technical-debt|technical debt]] (deuda técnica). In 2015, a group of authors at Google warned that the hard and expensive part of an ML system comes after it goes into use, when someone has to maintain it.[^hidden-technical-debt]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Teresa decide organizar el trabajo con [[mlops|MLOps]], las operaciones de ML (machine learning operations). Son prácticas para que preparar, entrenar, poner en uso y supervisar un modelo sea un proceso ordenado que se puede repetir.[^what-is-mlops] La guía del examen nombra siete ideas,[^aif-c01-domain-1] y su equipo puso en práctica las siete:',
            en: 'Teresa decides to organize the work with [[mlops|MLOps]], machine learning operations (operaciones de ML). These are practices that make preparing, training, deploying and monitoring a model an orderly process that can be repeated.[^what-is-mlops] The exam guide names seven ideas,[^aif-c01-domain-1] and her team put all seven into practice:',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: '**Experimentación (experimentation).** Anota cada experimento con sus datos, su configuración y su resultado, para poder repetirlo.[^why-mlops]',
              en: '**Experimentation (experimentación).** They log each trial with its data, its settings and its result, so it can be repeated.[^why-mlops]',
            },
            {
              es: '**Procesos repetibles (repeatable processes).** Un programa limpia los datos, entrena el modelo y lo evalúa, siempre con los mismos pasos. Amazon SageMaker Pipelines sirve para armar y ejecutar una secuencia así.[^sagemaker-pipelines]',
              en: '**Repeatable processes (procesos repetibles).** A program cleans the data, trains the model and evaluates it, always in the same steps. Amazon SageMaker Pipelines is for building and running a sequence like that.[^sagemaker-pipelines]',
            },
            {
              es: '**Sistemas escalables (scalable systems).** El proceso que atiende 8 estaciones puede atender 80 sin empezar de cero.',
              en: '**Scalable systems (sistemas escalables).** The process that handles 8 stations can handle 80 without starting over.',
            },
            {
              es: '**Administración de la deuda técnica.** La lista de estaciones está en un solo archivo, y cada cambio se hace una sola vez.',
              en: '**Managing technical debt.** The list of stations is in a single file, and each change is made only once.',
            },
            {
              es: '**Preparación para producción (production readiness).** Producción es el uso del modelo con casos reales. Una versión nueva entra en producción cuando ya pasó las pruebas, alguien la aprobó y hay una forma de volver a la anterior.[^what-is-mlops]',
              en: '**Production readiness (preparación para producción).** Production is the model’s use on real cases. A new version goes into production once it has passed its tests, someone has approved it and there is a way back to the previous one.[^what-is-mlops]',
            },
            {
              es: '**Supervisión de modelos.** Cada semana, el equipo compara los pronósticos con los viajes reales, y una alerta avisa si hubo pocos buenos.',
              en: '**Model monitoring.** Every week, the team compares the forecasts with the real trips, and an alert warns if too few were good.',
            },
            {
              es: '**Reentrenamiento.** Cuando la alerta suena, el proceso empieza otra vez con los viajes recientes.',
              en: '**Retraining.** When the alert goes off, the process starts again with the recent trips.',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Un año después, la ciudad cierra una avenida por obras. La alerta suena un lunes y el proceso se ejecuta esa misma noche. La versión nueva pasa las pruebas y Teresa la aprueba, con la anterior guardada por si falla. Ya está [[production-readiness|lista para producción]]. El miércoles, las bicicletas amanecen donde hacen falta.',
            en: 'A year later, the city closes an avenue for repairs. The alert goes off on a Monday and the process runs that same night. The new version passes its tests and Teresa approves it, with the previous one kept in case it fails. Now it is [[production-readiness|ready for production]]. On Wednesday morning, the bikes are where people need them.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-worse-version',
            type: 'single',
            objective: 'apply-mlops',
            prompt: {
              es: 'Un supermercado en línea pone en uso una versión nueva de su modelo de pronósticos. El sábado falla más que la anterior, y nadie sabe todavía por qué. ¿Qué debió tener listo el equipo para resolverlo ese mismo día?',
              en: 'An online supermarket puts a new version of its forecasting model into use. On Saturday it does worse than the previous one, and nobody knows why yet. What should the team have had ready to solve it that same day?',
            },
            options: [
              {
                id: 'way-back',
                text: {
                  es: 'La versión anterior guardada y una forma de volver a ella',
                  en: 'The previous version, kept, and a way to go back to it',
                },
                correct: true,
                why: {
                  es: 'Con la versión anterior otra vez en uso, el supermercado sigue trabajando y el equipo busca el error con calma. Es parte de la preparación para producción.',
                  en: 'With the previous version back in use, the supermarket keeps working and the team can look for the mistake without rushing. It is part of production readiness.',
                },
              },
              {
                id: 'weekly-calendar',
                text: {
                  es: 'Un calendario para volver a entrenar el modelo cada semana',
                  en: 'A calendar for training the model again every week',
                },
                correct: false,
                why: {
                  es: 'Entrenar sin conocer la causa puede repetir el mismo error. Mientras tanto, la versión que falla seguiría en uso.',
                  en: 'Training without knowing the cause can repeat the same mistake. Meanwhile, the version that fails would still be in use.',
                },
              },
              {
                id: 'data-copy',
                text: {
                  es: 'Una copia de los datos de entrenamiento en otro lugar',
                  en: 'A copy of the training data in another location',
                },
                correct: false,
                why: {
                  es: 'La copia sirve para investigar después. El sábado no cambia nada para los clientes.',
                  en: 'The copy helps to investigate later. On Saturday it changes nothing for the customers.',
                },
              },
              {
                id: 'one-more-alert',
                text: {
                  es: 'Una alerta que avise cuando los pronósticos empeoren',
                  en: 'An alert that warns when the forecasts get worse',
                },
                correct: false,
                why: {
                  es: 'La alerta dice que hay un problema, y este equipo ya lo sabe. Le falta una forma de resolverlo.',
                  en: 'An alert says there is a problem, and this team already knows. What it lacks is a way to solve it.',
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
      es: 'Un proyecto de ML es un ciclo. Empieza con una pregunta del negocio y sigue después de poner el modelo en uso.',
      en: 'An ML project is a cycle. It starts with a business question and goes on after the model is in use.',
    },
    {
      es: 'Evaluar es probar el modelo con ejemplos que no vio, antes de usarlo. Supervisar es revisarlo con casos reales, mientras está en uso.',
      en: 'Evaluating is testing the model on examples it has not seen, before it is used. Monitoring is checking it on real cases, while it is in use.',
    },
    {
      es: 'SageMaker AI sirve para crear, entrenar y poner en uso modelos propios. AWS Glue y DataBrew preparan los datos, Amazon S3 los guarda y Amazon CloudWatch avisa cuando una medida pasa de un límite.',
      en: 'SageMaker AI is for building, training and deploying your own models. AWS Glue and DataBrew prepare the data, Amazon S3 stores it and Amazon CloudWatch warns when a measurement passes a limit.',
    },
    {
      es: 'Hay deriva cuando los datos reales dejan de parecerse a los que el modelo aprendió. El modelo puede empeorar aunque nadie lo toque.',
      en: 'Drift happens when real data stops looking like the data the model learned from. The model can get worse even if nobody touches it.',
    },
    {
      es: 'Conviene volver a entrenar cuando los pronósticos empeoran. Un calendario que no mira los resultados puede entrenar de más o llegar tarde.',
      en: 'Train again when the forecasts get worse. A calendar that ignores the results can train too much or arrive late.',
    },
    {
      es: 'MLOps hace repetible el trabajo: experimentos anotados, pasos automáticos, versiones aprobadas y una forma de volver a la anterior.',
      en: 'MLOps makes the work repeatable: logged trials, automatic steps, approved versions and a way back to the previous one.',
    },
  ],
  terms: [
    {
      id: 'ml-pipeline',
      term: { es: 'canalización de ML', en: 'ML pipeline' },
      definition: {
        es: 'Serie de etapas que lleva de una pregunta del negocio a un modelo en uso: datos, entrenamiento, evaluación, implementación y supervisión.',
        en: 'The series of stages that leads from a business question to a model in use: data, training, evaluation, deployment and monitoring.',
      },
    },
    {
      id: 'feature',
      term: { es: 'característica (feature)', en: 'feature' },
      definition: {
        es: 'Dato de entrada que el modelo usa para predecir, como el día de la semana o la lluvia.',
        en: 'A piece of input data the model uses to predict, such as the day of the week or the rain.',
      },
    },
    {
      id: 'deployment',
      term: { es: 'implementación (deployment)', en: 'deployment' },
      definition: {
        es: 'Poner el modelo en uso para que reciba casos reales.',
        en: 'Putting the model to use so it receives real cases.',
      },
    },
    {
      id: 'model-monitoring',
      term: { es: 'supervisión de modelos', en: 'model monitoring' },
      definition: {
        es: 'Revisar, mientras el modelo está en uso, si los datos cambian y si sus respuestas siguen siendo buenas.',
        en: 'Checking, while the model is in use, whether the data is changing and whether its answers are still good.',
      },
    },
    {
      id: 'drift',
      term: { es: 'deriva (drift)', en: 'drift' },
      definition: {
        es: 'Los datos reales dejan de parecerse a los que el modelo aprendió.',
        en: 'Real data stops looking like the data the model learned from.',
      },
    },
    {
      id: 'retraining',
      term: { es: 'reentrenamiento', en: 'retraining' },
      definition: {
        es: 'Entrenar otra vez un modelo con datos recientes, para que aprenda cómo son las cosas ahora.',
        en: 'Training a model again on recent data, so it learns how things are now.',
      },
    },
    {
      id: 'mlops',
      term: { es: 'MLOps', en: 'MLOps' },
      definition: {
        es: 'Operaciones de ML: prácticas para que preparar, entrenar, poner en uso y supervisar un modelo sea un proceso ordenado que se puede repetir.',
        en: 'Machine learning operations: practices that make preparing, training, deploying and monitoring a model an orderly process that can be repeated.',
      },
    },
    {
      id: 'technical-debt',
      term: { es: 'deuda técnica', en: 'technical debt' },
      definition: {
        es: 'Costo que dejan los atajos: ahorran tiempo hoy y encarecen cada cambio que viene después.',
        en: 'The cost that shortcuts leave behind: they save time today and make every later change more expensive.',
      },
    },
    {
      id: 'production-readiness',
      term: { es: 'preparación para producción', en: 'production readiness' },
      definition: {
        es: 'Lo que una versión necesita antes de usarse con casos reales: pruebas superadas, una aprobación y una forma de volver a la anterior.',
        en: 'What a version needs before it is used on real cases: passed tests, an approval and a way back to the previous one.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-first-step',
      type: 'single',
      objective: 'order-stages',
      prompt: {
        es: 'Una piscina municipal quiere usar un modelo para organizar los turnos de sus salvavidas. Yolanda, la directora, pregunta por dónde empezar. ¿Qué le recomienda usted?',
        en: 'A city pool wants to use a model to plan its lifeguards’ shifts. Yolanda, the director, asks where to start. What do you recommend?',
      },
      hint: {
        es: 'Piense en qué tiene que saber el equipo para elegir los datos.',
        en: 'Think about what the team has to know before it can choose the data.',
      },
      options: [
        {
          id: 'goal-first',
          text: {
            es: 'Decidir qué quiere mejorar y qué debe pronosticar el modelo',
            en: 'Deciding what to improve and what the model should forecast',
          },
          correct: true,
          why: {
            es: 'Si la meta es que nunca falten salvavidas, el modelo puede pronosticar cuántos bañistas habrá cada hora. Con eso claro, el equipo sabe qué datos buscar y cómo medir el resultado.',
            en: 'If the goal is never to run short of lifeguards, the model can forecast how many swimmers there will be each hour. Once that is clear, the team knows which data to look for and how to measure the result.',
          },
        },
        {
          id: 'all-the-data',
          text: {
            es: 'Reunir todos los datos que la piscina guarda desde que abrió',
            en: 'Collecting all the data the pool has kept since it opened',
          },
          correct: false,
          why: {
            es: 'Sin una pregunta, nadie sabe cuáles sirven. El equipo podría pasar semanas limpiando datos que no dicen nada sobre los turnos.',
            en: 'Without a question, nobody knows which data is useful. The team could spend weeks cleaning data that says nothing about the shifts.',
          },
        },
        {
          id: 'trial-model',
          text: {
            es: 'Entrenar un primer modelo y ver después para qué puede servir',
            en: 'Training a first model and then seeing what it could be good for',
          },
          correct: false,
          why: {
            es: 'Para entrenar un modelo hay que saber qué respuesta tiene que dar. Eso sale de la meta, así que la meta va primero.',
            en: 'To train a model, you have to know what answer it should give. That depends on the goal, so the goal comes first.',
          },
        },
        {
          id: 'service-first',
          text: {
            es: 'Elegir el servicio de AWS en el que va a funcionar el modelo',
            en: 'Choosing the AWS service where the model is going to run',
          },
          correct: false,
          why: {
            es: 'La herramienta depende del trabajo. Con el problema definido, el equipo elige qué servicio le ayuda en cada etapa.',
            en: 'The tool depends on the job. Once the problem is defined, the team picks the service that helps at each stage.',
          },
        },
      ],
    },
    {
      id: 'practice-sixty-days',
      type: 'single',
      objective: 'order-stages',
      prompt: {
        es: 'Una panadería entrenó un modelo que pronostica cuántos panes hornear. Antes de usarlo, compara sus pronósticos con 60 días de ventas que había apartado. ¿En qué etapa está?',
        en: 'A bakery trained a model that forecasts how many loaves to bake. Before using it, the bakery compares its forecasts with 60 days of sales it had set aside. Which stage is this?',
      },
      hint: {
        es: 'Busque dos pistas: si el modelo vio esos días y si ya decide cuánto se hornea.',
        en: 'Look for two clues: whether the model saw those days, and whether it already decides how much to bake.',
      },
      options: [
        {
          id: 'evaluation',
          text: {
            es: 'La evaluación del modelo',
            en: 'Evaluating the model',
          },
          correct: true,
          why: {
            es: 'El modelo no aprendió de esos 60 días, así que muestran cómo le iría con días nuevos.',
            en: 'The model didn’t learn from those 60 days, so they show how it would do on new ones.',
          },
        },
        {
          id: 'monitoring',
          text: {
            es: 'La supervisión del modelo',
            en: 'Monitoring the model',
          },
          correct: false,
          why: {
            es: 'La supervisión revisa el modelo mientras se usa. Aquí todavía nadie hornea según sus pronósticos.',
            en: 'Monitoring checks the model while it is in use. Here nobody is baking by its forecasts yet.',
          },
        },
        {
          id: 'training',
          text: {
            es: 'El entrenamiento del modelo',
            en: 'Training the model',
          },
          correct: false,
          why: {
            es: 'Entrenar es aprender de los ejemplos. La panadería apartó estos días para que el modelo no aprendiera de ellos.',
            en: 'Training is learning from the examples. The bakery set these days aside so the model would not learn from them.',
          },
        },
        {
          id: 'data-preparation',
          text: {
            es: 'La preparación de los datos',
            en: 'Preparing the data',
          },
          correct: false,
          why: {
            es: 'Los 60 días se apartaron en esa etapa. Usarlos para probar el modelo viene después.',
            en: 'The 60 days were set aside at that stage. Using them to test the model comes later.',
          },
        },
      ],
    },
    {
      id: 'practice-parking-charts',
      type: 'single',
      objective: 'match-services',
      prompt: {
        es: 'Un modelo pronostica cuántos autos llegarán a los estacionamientos de un aeropuerto. La gerente no programa, y quiere un tablero con la ocupación de cada uno para decidir dónde ampliar. ¿Qué servicio le ayuda?',
        en: 'A model forecasts how many cars will reach an airport’s parking lots. The manager doesn’t code, and she wants a dashboard of how full each one gets so she can decide where to expand. Which service helps her?',
      },
      hint: {
        es: 'Busque el servicio pensado para quien lee los resultados y decide.',
        en: 'Look for the service meant for the person who reads the results and decides.',
      },
      options: [
        {
          id: 'quick',
          text: { es: 'AWS Quick', en: 'AWS Quick' },
          correct: true,
          why: {
            es: 'Analiza datos y los muestra en tableros que se pueden explorar.[^what-is-quick] En la guía del examen aparece como Amazon Quick.',
            en: 'It analyzes data and shows it on dashboards people can explore.[^what-is-quick] The exam guide calls it Amazon Quick.',
          },
        },
        {
          id: 'glue',
          text: { es: 'AWS Glue', en: 'AWS Glue' },
          correct: false,
          why: {
            es: 'Glue junta y limpia datos de varias fuentes. Puede alimentar el tablero, pero no es lo que la gerente va a mirar.',
            en: 'Glue joins and cleans data from several sources. It can feed the dashboard, but it isn’t what the manager will look at.',
          },
        },
        {
          id: 'emr',
          text: { es: 'Amazon EMR', en: 'Amazon EMR' },
          correct: false,
          why: {
            es: 'EMR procesa cantidades enormes de datos con herramientas para programadores, como Apache Spark. La gerente solo quiere ver los resultados.',
            en: 'EMR processes enormous amounts of data with tools for programmers, such as Apache Spark. The manager only wants to see the results.',
          },
        },
        {
          id: 'registry',
          text: {
            es: 'SageMaker Model Registry',
            en: 'SageMaker Model Registry',
          },
          correct: false,
          why: {
            es: 'Model Registry guarda las versiones del modelo. No dice nada sobre los autos ni los estacionamientos.',
            en: 'Model Registry keeps track of the model’s versions. It says nothing about the cars or the parking lots.',
          },
        },
      ],
    },
    {
      id: 'practice-ferry-tickets',
      type: 'multiple',
      objective: 'match-services',
      prompt: {
        es: 'Una empresa de ferris tiene sus boletos en tres sistemas, y el nombre de cada puerto está escrito de varias maneras. Todavía está preparando los datos. ¿Qué dos opciones le ayudan en esa etapa? Elija dos.',
        en: 'A ferry company keeps its tickets in three systems, and the name of each port is spelled in several ways. It is still preparing the data. Which two options help at that stage? Choose two.',
      },
      hint: {
        es: 'En esa etapa todavía no hay un modelo.',
        en: 'At that stage there is no model yet.',
      },
      options: [
        {
          id: 'glue',
          text: {
            es: 'AWS Glue',
            en: 'AWS Glue',
          },
          correct: true,
          why: {
            es: 'Reunir datos que están en varios lugares es el trabajo de Glue.[^what-is-glue]',
            en: 'Bringing together data that sits in several places is what Glue does.[^what-is-glue]',
          },
        },
        {
          id: 'wrangler',
          text: {
            es: 'SageMaker Data Wrangler',
            en: 'SageMaker Data Wrangler',
          },
          correct: true,
          why: {
            es: 'Data Wrangler limpia tablas con clics.[^sagemaker-data-preparation] Si «Pto. Norte» y «Puerto Norte» quedan separados, el modelo aprende como si fueran dos puertos.',
            en: 'Data Wrangler cleans tables with clicks.[^sagemaker-data-preparation] If “N. Port” and “North Port” stay separate, the model learns as if they were two ports.',
          },
        },
        {
          id: 'cloudwatch',
          text: {
            es: 'Amazon CloudWatch',
            en: 'Amazon CloudWatch',
          },
          correct: false,
          why: {
            es: 'CloudWatch avisa si algo en uso pasa de un límite. Aquí todavía no hay un modelo ni pronósticos que medir.',
            en: 'CloudWatch warns when something in use passes a limit. Here there is no model yet, and no forecasts to measure.',
          },
        },
        {
          id: 'registry',
          text: {
            es: 'SageMaker Model Registry',
            en: 'SageMaker Model Registry',
          },
          correct: false,
          why: {
            es: 'Model Registry guarda las versiones de un modelo e indica cuáles están aprobadas. No corrige los nombres de los puertos.',
            en: 'Model Registry keeps track of a model’s versions and their approval. It doesn’t correct the names of the ports.',
          },
        },
        {
          id: 'endpoint',
          text: {
            es: 'Un punto de conexión de SageMaker AI',
            en: 'A SageMaker AI endpoint',
          },
          correct: false,
          why: {
            es: 'El punto de conexión recibe datos para que un modelo entrenado responda. Esa etapa llega después.',
            en: 'An endpoint receives data so that a trained model can answer. That stage comes later.',
          },
        },
      ],
    },
    {
      id: 'practice-office-lunches',
      type: 'single',
      objective: 'explain-drift',
      prompt: {
        es: 'Una cocina prepara almuerzos para oficinas y entrena su modelo de pronósticos cada enero. En abril, muchas oficinas empiezan a trabajar solo tres días por semana, y sobra comida hasta fin de año. ¿Qué cambio habría ayudado más?',
        en: 'A kitchen makes lunches for offices and trains its forecasting model every January. In April, many offices start working only three days a week, and food is left over for the rest of the year. Which change would have helped most?',
      },
      hint: {
        es: 'Pregúntese cuándo se pudo notar el problema por primera vez.',
        en: 'Ask yourself when the problem could first have been noticed.',
      },
      options: [
        {
          id: 'alert',
          text: {
            es: 'Entrenar también cuando una alerta avise que hay más errores',
            en: 'Also training when an alert warns that errors are rising',
          },
          correct: true,
          why: {
            es: 'La alerta habría sonado en abril, con las primeras semanas de sobras. El calendario espera hasta enero, aunque las oficinas cambien antes.',
            en: 'The alert would have gone off in April, in the first weeks of leftovers. The calendar waits until January, even if the offices change sooner.',
          },
        },
        {
          id: 'more-years',
          text: {
            es: 'Entrenar cada enero con el doble de años de almuerzos vendidos',
            en: 'Training every January on twice as many years of lunches sold',
          },
          correct: false,
          why: {
            es: 'Más años de antes del cambio enseñan mejor una rutina que ya no existe.',
            en: 'More years from before the change teach the model a routine that no longer exists.',
          },
        },
        {
          id: 'longer-evaluation',
          text: {
            es: 'Dedicar más tiempo en enero a la evaluación del modelo nuevo',
            en: 'Spending more time in January on evaluating the new model',
          },
          correct: false,
          why: {
            es: 'En enero las oficinas trabajaban toda la semana. Ninguna prueba de ese mes podía mostrar lo que pasó en abril.',
            en: 'In January the offices worked all week. No test that month could show what happened in April.',
          },
        },
        {
          id: 'faster-endpoint',
          text: {
            es: 'Usar un punto de conexión que dé los pronósticos más rápido',
            en: 'Using an endpoint that returns the forecasts more quickly',
          },
          correct: false,
          why: {
            es: 'El mismo pronóstico equivocado llegaría antes. La cocina seguiría preparando comida de más.',
            en: 'The same wrong forecast would arrive sooner. The kitchen would still make too much food.',
          },
        },
      ],
    },
    {
      id: 'practice-twelve-copies',
      type: 'single',
      objective: 'apply-mlops',
      prompt: {
        es: 'Zacarías mantiene el modelo de pronósticos de una cadena de ópticas. Con cada local nuevo copia los archivos de otro y los corrige a mano. Ya son 12 locales, y cualquier cambio le toma dos días. ¿Qué le conviene hacer?',
        en: 'Zacarías looks after the forecasting model of a chain of eyeglass stores. For each new store he copies the files of another one and corrects them by hand. There are 12 stores now, and any change takes him two days. What should he do?',
      },
      hint: {
        es: 'Imagine qué pasará cuando la cadena tenga 50 locales.',
        en: 'Imagine what will happen when the chain has 50 stores.',
      },
      options: [
        {
          id: 'one-process',
          text: {
            es: 'Dejar un solo proceso que lea una lista de locales',
            en: 'Keep a single process that reads a list of stores',
          },
          correct: true,
          why: {
            es: 'Así paga la deuda técnica que dejaron las copias. Abrir el local 13 será agregar una línea a la lista, y el sistema podrá crecer.',
            en: 'That pays off the technical debt the copies left. Opening store 13 will mean adding a line to the list, and the system will be able to grow.',
          },
        },
        {
          id: 'more-hands',
          text: {
            es: 'Pedir que otra persona corrija la mitad de los archivos',
            en: 'Ask another person to correct half of the files',
          },
          correct: false,
          why: {
            es: 'El trabajo se reparte y sigue creciendo con cada local. Además, dos personas pueden corregir de maneras distintas.',
            en: 'The work is shared and still grows with each store. Two people may also correct the files in different ways.',
          },
        },
        {
          id: 'train-more',
          text: {
            es: 'Entrenar los 12 modelos más a menudo',
            en: 'Train the 12 models more often',
          },
          correct: false,
          why: {
            es: 'Entrenar sirve cuando los pronósticos empeoran. Aquí el problema es lo que cuesta cada cambio, y habría que pasar más veces por las 12 copias.',
            en: 'Training helps when the forecasts get worse. Here the problem is what each change costs, and he would have to go through the 12 copies more times.',
          },
        },
        {
          id: 'faster-server',
          text: {
            es: 'Pasar los archivos de los 12 locales a un servidor más rápido',
            en: 'Move the files of the 12 stores to a faster server',
          },
          correct: false,
          why: {
            es: 'Los dos días se van en corregir a mano. Una máquina más rápida no acorta ese trabajo.',
            en: 'The two days go into correcting by hand. A faster machine doesn’t shorten that work.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-too-many-roses',
      type: 'single',
      objective: 'order-stages',
      prompt: {
        es: 'Una florería entrena un modelo con dos años de ventas y comprueba que acierta casi todas. Al día siguiente, el modelo ya decide cuántas rosas comprar, y la primera semana falla mucho. ¿Qué etapa se saltó el equipo?',
        en: 'A flower shop trains a model on two years of sales and sees that it gets almost all of them right. The next day the model already decides how many roses to buy, and in the first week it is wrong a lot. Which stage did the team skip?',
      },
      options: [
        {
          id: 'evaluation',
          text: {
            es: 'La evaluación, que prueba el modelo con ventas que nunca vio',
            en: 'Evaluation, which tests the model on sales it never saw',
          },
          correct: true,
          why: {
            es: 'Acertar las ventas con las que aprendió no dice cómo le irá con días nuevos. Unos meses apartados desde el principio habrían mostrado el problema antes de comprar rosas.',
            en: 'Getting right the sales it learned from doesn’t tell you how it will do on new days. A few months set aside from the start would have shown the problem before any roses were bought.',
          },
        },
        {
          id: 'deployment',
          text: {
            es: 'La implementación, que pone el modelo a decidir las compras',
            en: 'Deployment, which puts the model to work on purchases',
          },
          correct: false,
          why: {
            es: 'Esa etapa sí ocurrió, y demasiado pronto. El modelo ya decide cuántas rosas se compran.',
            en: 'That stage did happen, and too soon. The model already decides how many roses to buy.',
          },
        },
        {
          id: 'monitoring',
          text: {
            es: 'La supervisión, que revisa el modelo antes de empezar a usarlo',
            en: 'Monitoring, which checks the model before anyone uses it',
          },
          correct: false,
          why: {
            es: 'La supervisión revisa el modelo mientras se usa. Lo que faltó fue una prueba anterior.',
            en: 'Monitoring checks the model while it is in use. What was missing was an earlier test.',
          },
        },
        {
          id: 'goal',
          text: {
            es: 'La definición del problema, que dice qué se quiere pronosticar',
            en: 'Framing the problem, which says what to forecast',
          },
          correct: false,
          why: {
            es: 'El equipo sabía qué quería: cuántas rosas comprar. Le faltó comprobar si el modelo lo hacía bien con días nuevos.',
            en: 'The team knew what it wanted: how many roses to buy. It didn’t check whether the model could do that well on new days.',
          },
        },
      ],
    },
    {
      id: 'quiz-zoo-holidays',
      type: 'single',
      objective: 'order-stages',
      prompt: {
        es: 'El modelo de un zoológico pronostica cuántas personas llegarán cada día. La supervisión muestra que falla en todos los feriados, porque nada en sus datos dice qué días lo son. ¿A qué etapa conviene volver?',
        en: 'A zoo’s model forecasts how many people will come each day. Monitoring shows that it fails on every public holiday, because nothing in its data says which days are holidays. Which stage should the team go back to?',
      },
      options: [
        {
          id: 'add-feature',
          text: {
            es: 'A las características, para agregar una que marque los feriados',
            en: 'Choosing the features, to add one that marks the holidays',
          },
          correct: true,
          why: {
            es: 'El modelo no puede tener en cuenta un dato que no recibe. Con la característica nueva habrá que entrenarlo y evaluarlo otra vez.',
            en: 'The model can’t take into account something it never receives. With the new feature, it will have to be trained and evaluated again.',
          },
        },
        {
          id: 'deploy-again',
          text: {
            es: 'A la implementación, para que el pronóstico llegue más temprano',
            en: 'Deployment, so that the forecast arrives earlier',
          },
          correct: false,
          why: {
            es: 'Un pronóstico más temprano seguiría sin saber que ese día es feriado.',
            en: 'An earlier forecast would still not know that the day is a holiday.',
          },
        },
        {
          id: 'trim-evaluation',
          text: {
            es: 'A la evaluación, para quitar los feriados de los ejemplos de prueba',
            en: 'Evaluation, to take the holidays out of the test examples',
          },
          correct: false,
          why: {
            es: 'Eso esconde el error. Los feriados seguirían llegando, con el zoológico mal preparado.',
            en: 'That hides the mistake. The holidays would still come, with the zoo badly prepared for them.',
          },
        },
        {
          id: 'change-goal',
          text: {
            es: 'A la meta, para dejar de pronosticar los días con más visitantes',
            en: 'The goal, to stop forecasting the days with the most visitors',
          },
          correct: false,
          why: {
            es: 'Son los días que más le importan al zoológico. La pregunta sigue siendo buena y falta un dato para responderla.',
            en: 'Those are the days the zoo cares about most. The question is still a good one, and a piece of data is missing to answer it.',
          },
        },
      ],
    },
    {
      id: 'quiz-fourteen-versions',
      type: 'single',
      objective: 'match-services',
      prompt: {
        es: 'Un equipo tiene 14 versiones de un modelo. Antes de poner una en uso, quiere un lugar que las ordene y muestre cuál está aprobada. ¿Qué opción está hecha para eso?',
        en: 'A team has 14 versions of a model. Before putting one into use, it wants a place that organizes them and shows which one is approved. Which option is made for that?',
      },
      options: [
        {
          id: 'registry',
          text: {
            es: 'SageMaker Model Registry',
            en: 'SageMaker Model Registry',
          },
          correct: true,
          why: {
            es: 'Guarda las versiones de cada modelo e indica cuáles están aprobadas.[^sagemaker-model-registry] Así el equipo también sabe a cuál volver si la nueva falla.',
            en: 'It keeps the versions of each model and their approval status.[^sagemaker-model-registry] That way the team also knows which one to go back to if the new one fails.',
          },
        },
        {
          id: 'wrangler',
          text: {
            es: 'SageMaker Data Wrangler',
            en: 'SageMaker Data Wrangler',
          },
          correct: false,
          why: {
            es: 'Data Wrangler prepara los datos antes de entrenar. Aquí los modelos ya están entrenados.',
            en: 'Data Wrangler prepares the data before training. Here the models are already trained.',
          },
        },
        {
          id: 'redshift',
          text: { es: 'Amazon Redshift', en: 'Amazon Redshift' },
          correct: false,
          why: {
            es: 'Redshift responde preguntas sobre tablas muy grandes. No lleva la aprobación de un modelo.',
            en: 'Redshift answers questions about very large tables. It doesn’t track the approval of a model.',
          },
        },
        {
          id: 'cloudwatch',
          text: { es: 'Amazon CloudWatch', en: 'Amazon CloudWatch' },
          correct: false,
          why: {
            es: 'CloudWatch mide lo que ya está en uso y avisa si algo pasa de un límite. El equipo todavía está eligiendo una versión.',
            en: 'CloudWatch measures what is already in use and warns if something passes a limit. The team is still choosing a version.',
          },
        },
      ],
    },
    {
      id: 'quiz-house-listings',
      type: 'multiple',
      objective: 'match-services',
      prompt: {
        es: 'Una inmobiliaria quiere una aplicación que redacte anuncios de casas. Va a usar un modelo fundacional ya entrenado, y tiene que programar la aplicación desde cero. ¿Qué dos opciones le ayudan más? Elija dos.',
        en: 'A real estate agency wants an application that writes house listings. It will use a foundation model that is already trained, and it has to build the application from scratch. Which two options help most? Choose two.',
      },
      options: [
        {
          id: 'bedrock',
          text: { es: 'Amazon Bedrock', en: 'Amazon Bedrock' },
          correct: true,
          why: {
            es: 'Da acceso a modelos fundacionales de varias empresas.[^what-is-bedrock] La inmobiliaria elige uno y lo evalúa con sus propias casas.',
            en: 'It gives access to foundation models from several companies.[^what-is-bedrock] The agency picks one and evaluates it on its own houses.',
          },
        },
        {
          id: 'kiro',
          text: { es: 'Kiro', en: 'Kiro' },
          correct: true,
          why: {
            es: 'Ayuda a crear software con IA, desde el prototipo hasta la versión final.[^kiro-docs] Aquí, la aplicación que le pide los anuncios al modelo.',
            en: 'It helps build software with AI, from the prototype to the finished version.[^kiro-docs] Here, that is the application that asks the model for the listings.',
          },
        },
        {
          id: 'emr',
          text: { es: 'Amazon EMR', en: 'Amazon EMR' },
          correct: false,
          why: {
            es: 'EMR procesa cantidades enormes de datos, por ejemplo para entrenar un modelo propio. La inmobiliaria usa uno que ya viene entrenado.',
            en: 'EMR processes enormous amounts of data, for example to train a model of your own. The agency is using one that is already trained.',
          },
        },
        {
          id: 'databrew',
          text: { es: 'AWS Glue DataBrew', en: 'AWS Glue DataBrew' },
          correct: false,
          why: {
            es: 'DataBrew corrige tablas en pantalla. Podría limpiar la lista de casas, pero no redacta anuncios ni crea la aplicación.',
            en: 'DataBrew corrects tables on screen. It could clean up the list of houses, but it doesn’t write listings or build the application.',
          },
        },
        {
          id: 'mlflow',
          text: { es: 'MLflow', en: 'MLflow' },
          correct: false,
          why: {
            es: 'MLflow guarda y compara los experimentos de un equipo. Puede servir al evaluar, pero no da el modelo ni programa la aplicación.',
            en: 'MLflow keeps and compares a team’s trials. It may help during evaluation, but it provides neither the model nor the application.',
          },
        },
      ],
    },
    {
      id: 'quiz-closed-bridge',
      type: 'single',
      objective: 'explain-drift',
      prompt: {
        es: 'Un modelo estima cuánto tarda una pizzería en entregar un pedido. La ciudad cerró un puente hace dos meses y, desde entonces, las estimaciones son demasiado cortas. ¿Qué debe hacer el equipo?',
        en: 'A model estimates how long a pizzeria takes to deliver an order. The city closed a bridge two months ago and, since then, the estimates have been too short. What should the team do?',
      },
      options: [
        {
          id: 'recent-data',
          text: {
            es: 'Volver a entrenar con entregas posteriores al cierre del puente',
            en: 'Train again on deliveries made after the bridge closed',
          },
          correct: true,
          why: {
            es: 'Esas entregas muestran cuánto se tarda hoy, con el desvío. Después conviene evaluar la versión nueva antes de usarla.',
            en: 'Those deliveries show how long it takes today, with the detour. The new version should then be evaluated before it is used.',
          },
        },
        {
          id: 'same-data',
          text: {
            es: 'Volver a entrenar con las mismas entregas de la primera vez',
            en: 'Train again on the same deliveries as the first time',
          },
          correct: false,
          why: {
            es: 'Saldría un modelo casi igual. En esas entregas el puente todavía estaba abierto.',
            en: 'The result would be almost the same model. In those deliveries the bridge was still open.',
          },
        },
        {
          id: 'previous-version',
          text: {
            es: 'Volver a la versión del modelo que se usaba antes del cierre',
            en: 'Go back to the version of the model used before the bridge closed',
          },
          correct: false,
          why: {
            es: 'Es la misma que está fallando. Volver atrás ayuda cuando falla una versión nueva, y aquí lo que cambió fue la ciudad.',
            en: 'It is the same one that is failing. Going back helps when a new version fails, and here it was the city that changed.',
          },
        },
        {
          id: 'more-capacity',
          text: {
            es: 'Pasar el modelo a un punto de conexión con más capacidad',
            en: 'Move the model to an endpoint with more capacity',
          },
          correct: false,
          why: {
            es: 'Más capacidad sirve para atender más solicitudes. La estimación equivocada sería la misma.',
            en: 'More capacity helps to handle more requests. The wrong estimate would stay the same.',
          },
        },
      ],
    },
    {
      id: 'quiz-same-count',
      type: 'single',
      objective: 'explain-drift',
      prompt: {
        es: 'Una red de cargadores para autos eléctricos comparó dos formas de mantener su modelo, siempre con los datos más recientes. Por calendario lo entrenó 4 veces en un año, y 1,480 de 2,000 pronósticos fueron buenos. Con una alerta también lo entrenó 4 veces, y los pronósticos buenos fueron 1,610 (cifras inventadas). ¿Qué explica mejor la diferencia?',
        en: 'A network of electric car chargers compared two ways of maintaining its model, always with the most recent data. On a calendar it trained the model 4 times in a year, and 1,480 of 2,000 forecasts were good. With an alert it also trained it 4 times, and 1,610 were good (invented figures). What best explains the difference?',
      },
      options: [
        {
          id: 'right-moment',
          text: {
            es: 'La alerta entrenó el modelo cuando empezaba a fallar.',
            en: 'The alert trained the model when it was starting to fail.',
          },
          correct: true,
          why: {
            es: 'Los dos métodos entrenaron las mismas veces. Un calendario gasta parte de sus entrenamientos cuando nada ha cambiado, y puede llegar tarde al cambio.',
            en: 'Both methods trained the same number of times. A calendar spends some of its retrainings when nothing has changed, and can come late to the change.',
          },
        },
        {
          id: 'fixed-one-by-one',
          text: {
            es: 'La alerta corrigió uno por uno los pronósticos equivocados.',
            en: 'The alert corrected the wrong forecasts one by one.',
          },
          correct: false,
          why: {
            es: 'Una alerta solo avisa. Lo que mejora los pronósticos siguientes es el entrenamiento con datos recientes.',
            en: 'An alert only warns. What improves the forecasts that follow is training on recent data.',
          },
        },
        {
          id: 'trained-more',
          text: {
            es: 'La alerta entrenó el modelo más veces que el calendario.',
            en: 'The alert trained the model more times than the calendar did.',
          },
          correct: false,
          why: {
            es: 'Fueron cuatro veces en los dos casos. Con el mismo número de entrenamientos, lo que cambia es el momento.',
            en: 'It was four times in both cases. With the same number of retrainings, what changes is the timing.',
          },
        },
        {
          id: 'deeper-training',
          text: {
            es: 'La alerta hizo más completo cada entrenamiento.',
            en: 'The alert made each retraining more thorough.',
          },
          correct: false,
          why: {
            es: 'La alerta solo decide cuándo se entrena. El entrenamiento se hace igual en las dos formas.',
            en: 'The alert only decides when to train. The training itself is done the same way in both methods.',
          },
        },
      ],
    },
    {
      id: 'quiz-lost-recipe',
      type: 'single',
      objective: 'apply-mlops',
      prompt: {
        es: 'Un equipo perdió su mejor modelo porque alguien lo borró por accidente. Quiere hacer otro igual, pero nadie recuerda cómo lo entrenaron. ¿Qué práctica de MLOps le faltó?',
        en: 'A team lost its best model because someone deleted it by accident. It wants to make another one like it, but nobody remembers how the first one was trained. Which MLOps practice was missing?',
      },
      options: [
        {
          id: 'log-trials',
          text: {
            es: 'Anotar los datos, la configuración y el resultado de cada experimento',
            en: 'Logging the data, the settings and the result of each trial',
          },
          correct: true,
          why: {
            es: 'Es parte de la experimentación. Con ese registro, el equipo puede repetir el entrenamiento y llegar a un modelo equivalente.',
            en: 'It is part of experimentation. With that log, the team can repeat the training and reach an equivalent model.',
          },
        },
        {
          id: 'weekly-check',
          text: {
            es: 'Comparar cada semana los pronósticos con los casos reales',
            en: 'Comparing the forecasts with the real cases every week',
          },
          correct: false,
          why: {
            es: 'Eso es supervisar, y muestra si un modelo en uso empeora. No dice cómo se entrenó.',
            en: 'That is monitoring, and it shows whether a model in use is getting worse. It doesn’t say how it was trained.',
          },
        },
        {
          id: 'retrain-on-alert',
          text: {
            es: 'Entrenar otra vez el modelo cuando sus errores pasen de un límite',
            en: 'Training the model again when its errors pass a certain limit',
          },
          correct: false,
          why: {
            es: 'Para entrenarlo otra vez hace falta saber cómo se hizo la primera, que es lo que el equipo perdió.',
            en: 'To train it again, you need to know how it was done the first time, which is what the team has lost.',
          },
        },
        {
          id: 'approval',
          text: {
            es: 'Pedir que otra persona apruebe el modelo antes de ponerlo en uso',
            en: 'Having another person approve the model before it goes into use',
          },
          correct: false,
          why: {
            es: 'La aprobación evita usar una versión mala. No guarda los pasos que produjeron una buena.',
            en: 'An approval keeps a bad version out of use. It doesn’t record the steps that produced a good one.',
          },
        },
      ],
    },
    {
      id: 'quiz-launch-day',
      type: 'multiple',
      objective: 'apply-mlops',
      prompt: {
        es: 'Una empresa de agua embotellada va a poner en uso una versión nueva de su modelo. ¿Qué dos pasos la dejan lista para producción? Elija dos.',
        en: 'A bottled water company is about to put a new version of its model into use. Which two steps make it ready for production? Choose two.',
      },
      options: [
        {
          id: 'test-and-approve',
          text: {
            es: 'Probarla con ejemplos apartados y pedir que alguien la apruebe',
            en: 'Testing it on examples set aside and having someone approve it',
          },
          correct: true,
          why: {
            es: 'La prueba dice cómo le irá con casos nuevos, y una persona responde por la decisión de usarla.',
            en: 'The test shows how it will do on new cases, and a person answers for the decision to use it.',
          },
        },
        {
          id: 'rehearse-return',
          text: {
            es: 'Guardar la versión actual y ensayar cómo volver a ella',
            en: 'Keeping the current version and rehearsing how to go back to it',
          },
          correct: true,
          why: {
            es: 'Una versión puede pasar las pruebas y fallar con casos reales. El ensayo ahorra tiempo el día que haga falta.',
            en: 'A version can pass its tests and fail on real cases. The rehearsal saves time on the day it is needed.',
          },
        },
        {
          id: 'delete-old-ones',
          text: {
            es: 'Borrar las versiones viejas para que nadie las confunda',
            en: 'Deleting the old versions so nobody mixes them up',
          },
          correct: false,
          why: {
            es: 'Sin ellas no hay a dónde volver. La confusión se evita con un registro que diga cuál está en uso.',
            en: 'Without them there is nothing to go back to. A registry that says which one is in use avoids the confusion.',
          },
        },
        {
          id: 'train-on-test',
          text: {
            es: 'Entrenarla también con los ejemplos que eran para evaluar',
            en: 'Training it on the examples meant for evaluation as well',
          },
          correct: false,
          why: {
            es: 'El modelo ya habría visto esos ejemplos, y la prueba dejaría de mostrar cómo le va con casos nuevos.',
            en: 'The model would already have seen those examples, and the test would no longer show how it does on new cases.',
          },
        },
        {
          id: 'wait-for-complaints',
          text: {
            es: 'Esperar los reclamos de los clientes para saber cómo va',
            en: 'Waiting for customer complaints to find out how it is doing',
          },
          correct: false,
          why: {
            es: 'Cuando llega un reclamo, el daño ya está hecho. El equipo puede comparar los pronósticos con los casos reales desde el primer día.',
            en: 'By the time a complaint arrives, the damage is done. The team can compare the forecasts with the real cases from the first day.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-stages',
      front: {
        es: '¿Cuáles son las etapas de una canalización de ML?',
        en: 'What are the stages of an ML pipeline?',
      },
      back: {
        es: 'Definir la meta y el problema, preparar los datos, elegir las características, entrenar, evaluar, implementar y supervisar. La última lleva de vuelta a las primeras.',
        en: 'Set the goal and frame the problem, prepare the data, choose the features, train, evaluate, deploy and monitor. The last one leads back to the first ones.',
      },
    },
    {
      id: 'card-feature',
      front: {
        es: '¿Qué es una característica (feature)?',
        en: 'What is a feature?',
      },
      back: {
        es: 'Un dato de entrada que el modelo usa para predecir, como el día de la semana o la lluvia.',
        en: 'A piece of input data the model uses to predict, such as the day of the week or the rain.',
      },
    },
    {
      id: 'card-evaluate-or-monitor',
      front: {
        es: '¿En qué se diferencian evaluar y supervisar?',
        en: 'How are evaluating and monitoring different?',
      },
      back: {
        es: 'Se evalúa antes de usar el modelo, con ejemplos que no vio. Se supervisa mientras está en uso, con casos reales.',
        en: 'You evaluate before the model is used, on examples it has not seen. You monitor while it is in use, on real cases.',
      },
    },
    {
      id: 'card-drift',
      front: {
        es: '¿Qué es la deriva (drift)?',
        en: 'What is drift?',
      },
      back: {
        es: 'Los datos reales dejan de parecerse a los que el modelo aprendió. El modelo puede empeorar sin que nadie lo cambie.',
        en: 'Real data stops looking like the data the model learned from. The model can get worse without anyone changing it.',
      },
    },
    {
      id: 'card-when-to-retrain',
      front: {
        es: '¿Cuándo conviene volver a entrenar un modelo?',
        en: 'When should you train a model again?',
      },
      back: {
        es: 'Cuando una alerta muestra que los pronósticos empeoran, y con datos recientes. Un calendario que no mira los resultados puede llegar tarde.',
        en: 'When an alert shows that the forecasts are getting worse, and on recent data. A calendar that ignores the results can arrive late.',
      },
    },
    {
      id: 'card-data-services',
      front: {
        es: '¿Qué hacen Amazon S3, AWS Glue y AWS Glue DataBrew?',
        en: 'What do Amazon S3, AWS Glue and AWS Glue DataBrew do?',
      },
      back: {
        es: 'S3 guarda archivos. Glue junta y limpia datos de varios lugares. DataBrew corrige tablas en pantalla, sin código.',
        en: 'S3 stores files. Glue joins and cleans data from several places. DataBrew corrects tables on screen, with no code.',
      },
    },
    {
      id: 'card-sagemaker-or-bedrock',
      front: {
        es: '¿Para qué sirven Amazon SageMaker AI y Amazon Bedrock en un proyecto?',
        en: 'What are Amazon SageMaker AI and Amazon Bedrock for in a project?',
      },
      back: {
        es: 'SageMaker AI, para crear, entrenar y poner en uso un modelo propio. Bedrock, para usar un modelo fundacional que ya viene entrenado.',
        en: 'SageMaker AI is for building, training and deploying your own model. Bedrock is for using a foundation model that is already trained.',
      },
    },
    {
      id: 'card-technical-debt',
      front: {
        es: '¿Qué es la deuda técnica?',
        en: 'What is technical debt?',
      },
      back: {
        es: 'El costo que dejan los atajos. Ahorran tiempo hoy y encarecen cada cambio que viene después.',
        en: 'The cost that shortcuts leave behind. They save time today and make every later change more expensive.',
      },
    },
    {
      id: 'card-production-readiness',
      front: {
        es: '¿Qué necesita una versión nueva para estar lista para producción?',
        en: 'What does a new version need to be ready for production?',
      },
      back: {
        es: 'Pasar las pruebas, recibir una aprobación y tener guardada la versión anterior, con una forma de volver a ella.',
        en: 'To pass its tests, get an approval and have the previous version kept, with a way to go back to it.',
      },
    },
  ],
}
