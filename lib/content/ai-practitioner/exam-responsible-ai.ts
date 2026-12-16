import type { ExamQuestion } from '@/lib/content/schema'

/** The questions of the practice exam about domain 4, guidelines for responsible AI. */
export const RESPONSIBLE_AI_QUESTIONS: ExamQuestion[] = [
  {
    id: 'exam-hiking-agency-two-policies',
    type: 'multiple',
    task: '4.1',
    lesson: 'responsible-ai-features',
    prompt: {
      es: 'Una agencia de caminatas tiene un asistente que contesta preguntas a partir de la ficha de cada ruta. Cuando alguien pregunta con cortesía si puede subir con mal tiempo, el asistente le da consejos, y la agencia quiere que solo un guía conteste eso. El asistente también dice que una ruta incluye el almuerzo, y su ficha dice que no. ¿Qué dos políticas de Amazon Bedrock Guardrails sirven para estas dos fallas? Elija dos.',
      en: 'A hiking agency has an assistant that answers questions from the information sheet for each hike. When someone asks politely whether they can set out in bad weather, the assistant gives advice, and the agency wants only a guide to answer that. The assistant also says that one hike includes lunch, and its sheet says it doesn’t. Which two Amazon Bedrock Guardrails policies fit these two failures? Choose two.',
    },
    options: [
      {
        id: 'denied-topic-bad-weather',
        correct: true,
        text: {
          es: 'Un tema denegado que describa esas consultas, para cuidar la seguridad de las personas',
          en: 'A denied topic that describes those questions, to protect people’s safety',
        },
        why: {
          es: 'La descripción de un tema abarca el asunto entero, aunque cada persona lo pregunte con otras palabras.[^guardrails-denied-topics] En lugar del consejo, la persona lee un texto que la agencia preparó, y ese texto puede mandarla a hablar con un guía.',
          en: 'The description of a topic covers the whole subject, even when each person words the question differently.[^guardrails-denied-topics] Instead of the advice, the person reads a text the agency prepared, and that text can send them to a guide.',
        },
      },
      {
        id: 'grounding-check-with-sheet',
        correct: true,
        text: {
          es: 'Una verificación de fundamento contextual con la ficha, para cuidar la veracidad',
          en: 'A contextual grounding check against the sheet, to protect veracity',
        },
        why: {
          es: 'Compara cada respuesta con una fuente, y lo que el asistente dice del almuerzo contradice la ficha.[^guardrails-contextual-grounding-check] En inglés se llama contextual grounding check. Si la ficha tuviera un error, esta política no lo notaría.',
          en: 'It compares each answer with a source, and what the assistant says about lunch contradicts the sheet.[^guardrails-contextual-grounding-check] If the sheet itself had a mistake, this policy wouldn’t notice.',
        },
      },
      {
        id: 'strict-content-filter',
        correct: false,
        text: {
          es: 'Un filtro de contenido en su nivel más alto, para cuidar la seguridad de las personas',
          en: 'A content filter at its highest level, to protect people’s safety',
        },
        why: {
          es: 'Busca lenguaje dañino, como insultos, amenazas o ayuda para un delito.[^guardrails-content-filters] Un consejo amable sobre el clima no entra en esas categorías, por alto que sea el nivel.',
          en: 'It looks for harmful language, such as insults, threats or help with a crime.[^guardrails-content-filters] Friendly advice about the weather isn’t in those categories, however high the level.',
        },
      },
      {
        id: 'word-filter-rain-snow',
        correct: false,
        text: {
          es: 'Un filtro de palabras con «lluvia» y «nieve», para cuidar la seguridad de las personas',
          en: 'A word filter with “rain” and “snow”, to protect people’s safety',
        },
        why: {
          es: 'Solo encuentra las palabras exactas de la lista, en mayúsculas o en minúsculas.[^bedrock-guardrails] Dejaría pasar «¿subo mañana con esta niebla?» y bloquearía a quien pregunta qué botas sirven para la nieve.',
          en: 'It finds only the exact words on the list, in capitals or not.[^bedrock-guardrails] It would let “Can I go up tomorrow in this fog?” through and block someone asking which boots are good for snow.',
        },
      },
      {
        id: 'sensitive-filter-on-sheet',
        correct: false,
        text: {
          es: 'Un filtro de información confidencial aplicado a la ficha, para cuidar la veracidad',
          en: 'A sensitive information filter applied to the sheet, to protect veracity',
        },
        why: {
          es: 'Reconoce datos personales, como un nombre o un teléfono, y puede ocultarlos o bloquearlos.[^guardrails-sensitive-filters] Cuida la privacidad. No compara lo que dice una respuesta con lo que dice la ficha.',
          en: 'It recognizes personal data, such as a name or a phone number, and can mask it or block it.[^guardrails-sensitive-filters] That protects privacy. It doesn’t compare what an answer says with what the sheet says.',
        },
      },
    ],
  },
  {
    id: 'exam-ticket-emails-smaller-model',
    type: 'single',
    task: '4.1',
    lesson: 'legal-risks-and-model-choice',
    prompt: {
      es: 'Una empresa que vende boletos clasifica todos sus correos con un modelo grande. Quiere que clasificar cada correo exija menos cálculos, y así menos energía, sin bajar de la calidad mínima que fijó. Un modelo pequeño, incluso con ejemplos en el prompt, quedó algo por debajo de ese mínimo, porque confunde dos categorías propias de la empresa. El personal ya clasificó bien miles de correos. ¿Qué conviene hacer?',
      en: 'A ticket seller sorts all its emails with a large model. It wants sorting each email to take less computing, and so less energy, without dropping below the minimum quality it has set. A small model, even with examples in its prompt, came out a little under that minimum, because it mixes up two categories that only this company uses. The staff have already sorted thousands of emails correctly. What should the company do?',
    },
    options: [
      {
        id: 'tune-small-and-measure',
        correct: true,
        text: {
          es: 'Hacer un ajuste fino del modelo pequeño con esos correos y evaluarlo otra vez',
          en: 'Fine-tune the small model on those emails and evaluate it again',
        },
        why: {
          es: 'Con un ajuste fino (fine-tuning) para una sola tarea, un modelo pequeño puede acercarse, con menos cálculos, a lo que logra uno grande.[^generative-ai-lens-gensus03-bp01] A veces el ajuste no alcanza, y por eso hay que medir antes de cambiar.',
          en: 'Fine-tuned for a single task, a small model can come close to a large one while doing less computing.[^generative-ai-lens-gensus03-bp01] Sometimes the tuning isn’t enough, so the company has to measure before it switches.',
        },
      },
      {
        id: 'accept-small-as-it-is',
        correct: false,
        text: {
          es: 'Usar el modelo pequeño como está y evaluar cada mes en qué se equivoca',
          en: 'Use the small model as it is and evaluate its mistakes every month',
        },
        why: {
          es: 'El mínimo se fija según lo que cuesta cada error, y este modelo no llega. Evaluarlo cada mes mostraría los errores sin corregirlos. Primero se descartan los modelos que no cumplen, y la energía decide entre los que quedan.',
          en: 'A minimum is set by what each mistake costs, and this model doesn’t reach it. Evaluating it every month would show the mistakes without fixing them. First you rule out the models that don’t qualify, and then energy decides among the rest.',
        },
      },
      {
        id: 'large-model-cleaner-region',
        correct: false,
        text: {
          es: 'Seguir con el modelo grande en una Región de AWS que tenga electricidad más limpia',
          en: 'Stay with the large model in an AWS Region that has cleaner electricity',
        },
        why: {
          es: 'Una electricidad más limpia baja las emisiones de carbono.[^framework-sus01-bp03] El modelo sería el mismo y haría los mismos cálculos con cada correo, así que gastaría la misma energía.',
          en: 'Cleaner electricity lowers carbon emissions.[^framework-sus01-bp03] The model would be the same and would do the same computing for each email, so it would use as much energy as before.',
        },
      },
      {
        id: 'large-model-at-night',
        correct: false,
        text: {
          es: 'Seguir con el modelo grande y clasificar los correos por lotes, de noche',
          en: 'Stay with the large model and sort the emails in batches, at night',
        },
        why: {
          es: 'Juntar lo que puede esperar evita tener máquinas de más para la hora de más trabajo.[^framework-sus03-bp02] Es una buena práctica, pero el modelo grande haría los mismos cálculos con cada correo.',
          en: 'Grouping work that can wait avoids keeping extra machines for the busiest hour.[^framework-sus03-bp02] It’s a good practice, but the large model would do the same computing for each email.',
        },
      },
    ],
  },
  {
    id: 'exam-cream-seller-open-risk',
    type: 'single',
    task: '4.1',
    lesson: 'legal-risks-and-model-choice',
    prompt: {
      es: 'Una marca de cosméticos prepara un asistente que recomienda sus cremas. El equipo ya compara cada respuesta con la ficha del producto, busca parecidos con obras ajenas antes de publicar una imagen y comprueba que todos los grupos de clientes reciban el mismo trato. El asistente no pregunta por alergias, y las fichas tampoco las mencionan. ¿Qué riesgo legal de la IA generativa queda sin atender?',
      en: 'A cosmetics brand is preparing an assistant that recommends its creams. The team already compares each answer with the product sheet, checks each image for similarity to other people’s work before publishing it, and tests whether every group of customers is treated the same. The assistant doesn’t ask about allergies, and the sheets don’t mention them either. Which legal risk of generative AI is still not covered?',
    },
    options: [
      {
        id: 'end-user-risk',
        correct: true,
        text: { es: 'El riesgo para el usuario final', en: 'End user risk' },
        why: {
          es: 'Una respuesta puede coincidir con la ficha y hacerle daño a quien la sigue. AWS separa las dos cosas: la veracidad mira si lo que dice es correcto, y la seguridad de las personas (safety), si es dañino.[^responsible-ai-lens] Faltan la pregunta por alergias y un aviso que haya aprobado una persona.',
          en: 'An answer can match the sheet and still harm whoever follows it. AWS keeps the two apart: veracity is about whether the output is correct, and safety is about whether it is harmful.[^responsible-ai-lens] What’s missing is a question about allergies and a warning that a person has approved.',
        },
      },
      {
        id: 'hallucination',
        correct: false,
        text: { es: 'La alucinación', en: 'Hallucination' },
        why: {
          es: 'De eso se ocupa la comparación con la ficha, donde un efecto inventado no aparece. La alergia es otro problema: alguien puede tener una reacción aunque todo lo que dijo el asistente sea cierto.',
          en: 'Comparing answers with the sheet deals with that, because an invented effect isn’t on the sheet. An allergy is a different problem: someone can have a reaction even if everything the assistant said is true.',
        },
      },
      {
        id: 'biased-output',
        correct: false,
        text: { es: 'El resultado sesgado', en: 'Biased output' },
        why: {
          es: 'El equipo ya compara el trato que recibe cada grupo, y así se encuentra un sesgo. Que falte la pregunta por alergias pone en riesgo a personas de todos los grupos.',
          en: 'The team already compares how each group is treated, which is how you find bias. Leaving out the question about allergies puts people from every group at risk.',
        },
      },
      {
        id: 'ip-infringement',
        correct: false,
        text: {
          es: 'La infracción de propiedad intelectual',
          en: 'Intellectual property infringement',
        },
        why: {
          es: 'Buscar imágenes parecidas antes de publicar es una de las medidas que propone la Organización Mundial de la Propiedad Intelectual.[^wipo-generative-ai] No elimina el riesgo, pero el equipo ya lo está atendiendo.',
          en: 'Searching for similar images before publishing is one of the measures the World Intellectual Property Organization suggests.[^wipo-generative-ai] It doesn’t remove the risk, but the team is already dealing with it.',
        },
      },
    ],
  },
  {
    id: 'exam-exercise-videos-missing-data',
    type: 'multiple',
    task: '4.1',
    lesson: 'data-bias-and-variance',
    prompt: {
      es: 'Una clínica quiere un modelo que mire los videos que cada paciente graba en su casa y diga si hace bien los ejercicios. Lo usarán personas de 20 a 90 años. Para entrenarlo tiene 3,000 videos de mujeres y 3,000 de hombres. Todas esas personas tienen entre 20 y 50 años, y la clínica las grabó con permiso en una misma sala. ¿Qué dos conjuntos de videos nuevos llenan los huecos de esos datos? Elija dos.',
      en: 'A clinic wants a model that watches the videos patients record at home and says whether they are doing their exercises correctly. People from 20 to 90 will use it. To train it, the clinic has 3,000 videos of women and 3,000 of men. All of them are between 20 and 50, and the clinic recorded them with permission in a single room. Which two sets of new videos fill the gaps in that data? Choose two.',
    },
    options: [
      {
        id: 'older-people-at-home',
        correct: true,
        text: {
          es: 'Personas de más de 50 años, grabadas con permiso en su casa',
          en: 'People over 50, recorded with permission in their own homes',
        },
        why: {
          es: 'Van a usar el modelo y no hay ningún video suyo: a los datos les falta inclusividad. AWS aconseja buscar qué grupos de usuarios no están en los datos y agregar ejemplos que llenen ese hueco.[^responsible-ai-lens-raidp02-bp01]',
          en: 'They are going to use the model and there isn’t a single video of them, so the data isn’t inclusive. AWS advises looking for groups of users that are missing from the data and adding examples that fill the gap.[^responsible-ai-lens-raidp02-bp01]',
        },
      },
      {
        id: 'younger-people-at-home',
        correct: true,
        text: {
          es: 'Personas de 20 a 50 años, grabadas con permiso en su casa',
          en: 'People aged 20 to 50, recorded with permission in their own homes',
        },
        why: {
          es: 'Este grupo ya está, pero en una sola situación: la sala de la clínica. En una casa cambian la luz, el espacio y el lugar de la cámara. Esa variedad dentro de un grupo es la diversidad, y puede ayudar a que el sistema funcione bien en las casas.[^aws-responsible-use-of-ai-guide-final]',
          en: 'This group is there, but in a single situation: the room at the clinic. In a home, the light, the space and the position of the camera change. That variety inside a group is diversity, and it can help the system work well in people’s homes.[^aws-responsible-use-of-ai-guide-final]',
        },
      },
      {
        id: 'older-people-unknown-source',
        correct: false,
        text: {
          es: 'Personas de más de 50 años en su casa, en videos de internet de origen desconocido',
          en: 'People over 50 in their own homes, in internet videos of unknown origin',
        },
        why: {
          es: 'La edad y el lugar son los que hacen falta, pero nadie sabe quién grabó esos videos, si hay permiso para usarlos ni si el ejercicio está bien hecho. Unos datos seleccionados (curated) vienen de fuentes que alguien eligió y revisó.',
          en: 'The age and the place are the ones the clinic needs, but nobody knows who recorded those videos, whether there is permission to use them, or whether the exercise is done correctly. Curated data comes from sources that someone chose and checked.',
        },
      },
      {
        id: 'younger-people-same-room',
        correct: false,
        text: {
          es: 'Personas de 20 a 50 años, grabadas con permiso en la misma sala',
          en: 'People aged 20 to 50, recorded with permission in the same room',
        },
        why: {
          es: 'Son las mismas edades en el mismo lugar. Habría más videos, y al modelo le seguirían faltando las personas mayores y las casas.',
          en: 'These are the same ages in the same place. There would be more videos, and the model would still be missing older people and homes.',
        },
      },
      {
        id: 'twice-as-many-women',
        correct: false,
        text: {
          es: 'Mujeres de 20 a 50 años, grabadas en la misma sala hasta tener el doble de videos que de hombres',
          en: 'Women aged 20 to 50, recorded in the same room until there are twice as many videos as of men',
        },
        why: {
          es: 'Hoy hay la misma cantidad de videos de mujeres y de hombres, y ese equilibrio se perdería. Un modelo tiende a ajustarse al grupo más grande a costa del pequeño.[^clarify-bias-metric-class-imbalance]',
          en: 'Today there are as many videos of women as of men, and that balance would be lost. A model tends to fit the larger group at the expense of the smaller one.[^clarify-bias-metric-class-imbalance]',
        },
      },
    ],
  },
  {
    id: 'exam-lost-property-two-languages',
    type: 'single',
    task: '4.1',
    lesson: 'data-bias-and-variance',
    prompt: {
      es: 'Una oficina de objetos perdidos entrena un modelo que clasifica los mensajes del público. Lo entrenó tres veces, cada vez con otra muestra de 20,000 mensajes en eslovaco y 90 en húngaro, y probó los tres modelos con los mismos mensajes nuevos. En eslovaco, los tres contestaron casi siempre lo mismo. En húngaro, coincidieron en 5 de cada 10. ¿Qué explica el resultado en húngaro?',
      en: 'A lost property office trains a model that sorts messages from the public. It trained the model three times, each time on another sample of 20,000 messages in Slovak and 90 in Hungarian, and tried the three models on the same new messages. In Slovak, the three almost always gave the same answer. In Hungarian, they agreed on 5 out of every 10. What explains the result in Hungarian?',
    },
    options: [
      {
        id: 'high-variance',
        correct: true,
        text: {
          es: 'Una varianza alta: con pocos ejemplos, el modelo depende de cuáles recibió',
          en: 'High variance: with few examples, the model depends on which ones it got',
        },
        why: {
          es: 'Al cambiar la muestra cambiaron las respuestas, y esa es la señal de una varianza alta.[^bias-variance] Con pocos ejemplos es más fácil que el modelo los memorice, y eso es sobreajuste (overfitting).[^clarify-bias-metric-class-imbalance] Quienes escriben en húngaro reciben peor servicio.',
          en: 'The answers changed when the sample changed, and that is the sign of high variance.[^bias-variance] With few examples, the model is more likely to memorize them, which is overfitting.[^clarify-bias-metric-class-imbalance] People who write in Hungarian get worse service.',
        },
      },
      {
        id: 'high-statistical-bias',
        correct: false,
        text: {
          es: 'Un sesgo estadístico alto: el modelo es demasiado simple para el húngaro',
          en: 'High statistical bias: the model is too simple for messages in Hungarian',
        },
        why: {
          es: 'Un modelo demasiado simple falla de forma parecida con cualquier muestra. Eso es infraajuste (underfitting).[^what-is-overfitting] Aquí las respuestas cambian mucho de una muestra a otra.',
          en: 'A model that is too simple fails in much the same way with any sample. That is underfitting.[^what-is-overfitting] Here the answers change a lot from one sample to another.',
        },
      },
      {
        id: 'misleading-average',
        correct: false,
        text: {
          es: 'Un promedio engañoso: esa cifra mezcla los mensajes de los dos idiomas',
          en: 'A misleading average: that figure mixes the messages in both languages',
        },
        why: {
          es: 'Esos 5 de cada 10 salen solo de los mensajes en húngaro. El promedio engañoso sería el de todos los mensajes juntos: si casi todos están en eslovaco, los desacuerdos en húngaro apenas se notan.',
          en: 'That 5 out of 10 comes only from the messages in Hungarian. The misleading average would be the one for all the messages together: if nearly all of them are in Slovak, the disagreements in Hungarian hardly show.',
        },
      },
      {
        id: 'proxy-attribute-language',
        correct: false,
        text: {
          es: 'Un atributo sustituto: el idioma delata de qué barrio es cada persona',
          en: 'A proxy attribute: the language gives away which neighborhood people live in',
        },
        why: {
          es: 'Un atributo sustituto (proxy attribute) ocupa el lugar de un dato delicado, como el código postal en lugar del ingreso.[^google-glossary-responsible-ai] Eso no explica que tres modelos contesten distinto al mismo mensaje.',
          en: 'A proxy attribute stands in for a sensitive fact, as a postal code can for income.[^google-glossary-responsible-ai] That doesn’t explain why three models would answer the same message differently.',
        },
      },
    ],
  },
  {
    id: 'exam-job-office-monthly-check',
    type: 'single',
    task: '4.1',
    lesson: 'data-bias-and-variance',
    prompt: {
      es: 'Una oficina de empleo usa un modelo que elige a quién ofrecerle un curso gratis. Antes de ponerlo en uso, los orientadores comprobaron que acertaba en la misma proporción con mujeres y con hombres. A la directora le preocupa que eso se pierda con el tiempo, porque los trabajos que ofrecen las empresas van cambiando. ¿Qué revisión mensual le avisaría si eso ocurre?',
      en: 'A job center uses a model that chooses who to offer a free course to. Before it went into use, the advisers checked that it was right as often for women as for men. The director worries that this will stop being true over time, because the jobs that companies offer keep changing. Which monthly check would show her if that happens?',
    },
    options: [
      {
        id: 'each-group-recent-cases',
        correct: true,
        text: {
          es: 'Calcular el porcentaje de aciertos con mujeres y el porcentaje con hombres, en casos de ese mes',
          en: 'Work out the percentage of right choices for women and the percentage for men, in cases from that month',
        },
        why: {
          es: 'Un modelo que empezó bien puede desarrollar un sesgo cuando los casos reales dejan de parecerse a los del entrenamiento.[^clarify-model-monitor-bias-drift] Los casos recientes muestran el cambio, y el porcentaje de cada grupo dice a quién afecta. Un solo mes malo puede ser casualidad.',
          en: 'A model that started well can develop a bias when real cases stop looking like the ones in its training.[^clarify-model-monitor-bias-drift] Recent cases show the change, and the percentage for each group shows who it affects. One bad month may be chance.',
        },
      },
      {
        id: 'each-group-first-cases',
        correct: false,
        text: {
          es: 'Calcular el porcentaje de aciertos con mujeres y el porcentaje con hombres, en los mismos casos de la primera comprobación',
          en: 'Work out the percentage of right choices for women and the percentage for men, in the same cases as the first check',
        },
        why: {
          es: 'La medida es la que hace falta. Pero el modelo es el mismo y los casos también, así que el resultado sería igual cada mes, aunque con los trabajos de ahora ya falle más con un grupo.',
          en: 'This is the right measure. But the model is the same and so are the cases, so the result would be identical every month, even if the model is already wrong more often for one group with today’s jobs.',
        },
      },
      {
        id: 'offers-recent-cases',
        correct: false,
        text: {
          es: 'Contar a cuántas mujeres y a cuántos hombres les ofreció el curso, en casos de ese mes',
          en: 'Count how many women and how many men it offered the course to, in cases from that month',
        },
        why: {
          es: 'Dice cómo reparte el curso, y también conviene mirarlo. Pero el modelo puede ofrecérselo a tantas mujeres como hombres y equivocarse más con un grupo.',
          en: 'It shows how the course is shared out, and that is worth watching too. But the model can offer it to as many women as men and still be wrong more often for one group.',
        },
      },
      {
        id: 'offers-first-cases',
        correct: false,
        text: {
          es: 'Contar a cuántas mujeres y a cuántos hombres les ofrece el curso, en los mismos casos de la primera comprobación',
          en: 'Count how many women and how many men it offers the course to, in the same cases as the first check',
        },
        why: {
          es: 'A quién le ofrece el curso no dice si acertó. Y esos casos son de antes de que cambiaran los trabajos, que es justo lo que le preocupa a la directora.',
          en: 'Who it offers the course to doesn’t say whether it was right. And those cases are from before the jobs changed, which is exactly what worries the director.',
        },
      },
    ],
  },
  {
    id: 'exam-road-crew-models-on-record',
    type: 'single',
    task: '4.2',
    lesson: 'transparency-and-explainability',
    prompt: {
      es: 'Una empresa que repara carreteras entrenó tres modelos que buscan baches en fotos. Una auditora pide un documento por modelo, con los usos previstos, el nivel de riesgo y los resultados de su evaluación. También quiere que se cree una versión nueva cada vez que alguien cambie esa información. ¿Qué le conviene usar a la empresa?',
      en: 'A road repair company trained three models that look for potholes in photos. An auditor asks for one document per model, with its intended uses, its risk rating and the results of its evaluation. She also wants a new version to be created every time someone changes that information. What should the company use?',
    },
    options: [
      {
        id: 'sagemaker-model-cards',
        correct: true,
        text: {
          es: 'Amazon SageMaker Model Cards',
          en: 'Amazon SageMaker Model Cards',
        },
        why: {
          es: 'Guarda en un solo lugar esa información de los modelos propios y crea otra versión de la tarjeta cuando alguien la cambia.[^sagemaker-model-cards] También admite modelos que no se entrenaron en Amazon SageMaker AI, aunque entonces hay que llenar los datos a mano.[^model-cards-faqs]',
          en: 'It keeps that information about your own models in a single place and creates another version of the card when someone changes it.[^sagemaker-model-cards] It also accepts models that weren’t trained in Amazon SageMaker AI, although then you have to fill in the details yourself.[^model-cards-faqs]',
        },
      },
      {
        id: 'aws-ai-service-cards',
        correct: false,
        text: { es: 'AWS AI Service Cards', en: 'AWS AI Service Cards' },
        why: {
          es: 'El nombre se parece, pero esas tarjetas las publica AWS sobre algunos de sus propios servicios de IA.[^aws-responsible-use-of-ai-guide-final] Los modelos de esta empresa no están ahí.',
          en: 'The name is similar, but AWS publishes those cards about some of its own AI services.[^aws-responsible-use-of-ai-guide-final] This company’s models aren’t there.',
        },
      },
      {
        id: 'bedrock-evaluation',
        correct: false,
        text: {
          es: 'Una evaluación de Amazon Bedrock',
          en: 'An Amazon Bedrock evaluation',
        },
        why: {
          es: 'Mide cómo le va a un modelo fundacional o a una base de conocimientos con las solicitudes que usted elige.[^bedrock-evaluation] Una evaluación da resultados. Los usos previstos y el nivel de riesgo los tiene que escribir alguien.',
          en: 'It measures how a foundation model or a knowledge base does on the prompts you choose.[^bedrock-evaluation] An evaluation gives results. Someone still has to write down the intended uses and the risk rating.',
        },
      },
      {
        id: 'license-agreement',
        correct: false,
        text: {
          es: 'Un acuerdo de licencia (EULA)',
          en: 'A license agreement (EULA)',
        },
        why: {
          es: 'Una licencia dice qué tienen permitido hacer otras personas con un modelo. El uso previsto es otra cosa: para qué trabajo se hizo y en cuáles no conviene usarlo.',
          en: 'A license says what other people are allowed to do with a model. The intended use is something else: the job it was made for and the ones it doesn’t suit.',
        },
      },
    ],
  },
  {
    id: 'exam-fisheries-office-four-tasks',
    type: 'single',
    task: '4.2',
    lesson: 'transparency-and-explainability',
    prompt: {
      es: 'Una oficina de pesca quiere usar IA en cuatro tareas. En las cuatro, una red neuronal grande acierta un poco más que un árbol de decisión pequeño. ¿En cuál conviene elegir el árbol?',
      en: 'A fisheries office wants to use AI for four tasks. In all four, a large neural network is right a little more often than a small decision tree. For which one is the tree the better choice?',
    },
    options: [
      {
        id: 'boat-permits-appeal',
        correct: true,
        text: {
          es: 'Decidir a qué barcos se les renueva el permiso. El dueño al que se le niega puede apelar.',
          en: 'Deciding which boats get their permit renewed. An owner who is turned down can appeal.',
        },
        why: {
          es: 'En un árbol pequeño se puede seguir cada pregunta hasta la respuesta, y ese camino es lo que el dueño puede discutir. La red es una caja negra. AWS aconseja acordar cuánta explicación hace falta antes de elegir el modelo, y la considera crítica en decisiones importantes de dinero.[^ml-lens-explainability] De este permiso dependen los ingresos de una tripulación.',
          en: 'In a small tree you can follow each question down to the answer, and that path is what the owner can dispute. The network is a black box. AWS advises agreeing on how much explanation is needed before choosing a model, and considers it critical in important decisions about money.[^ml-lens-explainability] A crew’s income depends on this permit.',
        },
      },
      {
        id: 'news-readers-skip',
        correct: false,
        text: {
          es: 'Ordenar las noticias de la página web. Cada visitante puede saltar las que no le interesen y buscar otras.',
          en: 'Ordering the news on the website. Each visitor can skip the items they don’t care about and look for others.',
        },
        why: {
          es: 'Un sistema de poco riesgo puede no necesitar explicaciones.[^aws-responsible-use-of-ai-guide-final] Una noticia que no interesa se salta, así que aquí cuentan más los aciertos.',
          en: 'A low-risk system may not need explanations.[^aws-responsible-use-of-ai-guide-final] Visitors skip news they don’t care about, so being right more often counts for more here.',
        },
      },
      {
        id: 'docks-all-cleaned',
        correct: false,
        text: {
          es: 'Elegir qué muelles limpiar primero. Un equipo los limpia todos antes de que empiece la temporada.',
          en: 'Choosing which docks to clean first. A team cleans all of them before the season starts.',
        },
        why: {
          es: 'Si el modelo se equivoca, cambia el orden y ningún muelle se queda sin limpiar. Nadie está esperando un motivo, y conviene la red, que acierta más.',
          en: 'If the model is wrong, the order changes and no dock goes uncleaned. Nobody is waiting for a reason, so the network fits better, since it is right more often.',
        },
      },
      {
        id: 'fuel-order-corrected',
        correct: false,
        text: {
          es: 'Calcular cuánto combustible comprar para las lanchas de la oficina. Una encargada revisa la cifra y la corrige antes del pedido.',
          en: 'Working out how much fuel to buy for the office’s own boats. A manager checks the figure and corrects it before the order.',
        },
        why: {
          es: 'Una persona que conoce el trabajo ve la cifra a tiempo y la cambia. Con la red tendría menos que corregir, y la cifra no le niega nada a nadie.',
          en: 'A person who knows the job sees the figure in time and changes it. With the network she would have less to correct, and the figure doesn’t deny anyone anything.',
        },
      },
    ],
  },
  {
    id: 'exam-savings-app-honest-figure',
    type: 'single',
    task: '4.2',
    lesson: 'transparency-and-explainability',
    prompt: {
      es: 'Una aplicación calcula con IA cuánto puede ahorrar cada persona por semana. Solo lee la cuenta del banco, así que no ve el dinero que se gana en efectivo. En las pruebas, casi todos creyeron que la cifra la había escrito una asesora y la siguieron sin dudar. ¿Qué cambio sigue mejor el diseño centrado en las personas (human-centered design)?',
      en: 'An app uses AI to work out how much each person can save per week. It reads only their bank account, so it doesn’t see money they earn in cash. In trials, almost everyone thought an adviser had written the figure, and they followed it without question. Which change best follows human-centered design?',
    },
    options: [
      {
        id: 'say-ai-limit-and-feedback',
        correct: true,
        text: {
          es: 'Decir junto a la cifra que la calculó una IA sin ver el efectivo, con un botón para avisar de un error',
          en: 'Say next to the figure that AI worked it out without seeing cash, with a button to report a mistake',
        },
        why: {
          es: 'En el momento de decidir, la persona sabe que la cifra la calculó una IA y qué le falta. Declarar los límites es uno de los principios de la IA explicable que propone el NIST, un instituto de Estados Unidos.[^four-principles-explainable-artificial-intelligence] Los avisos de la gente le ayudan al equipo a corregir la aplicación.[^aws-responsible-use-of-ai-guide-final]',
          en: 'At the moment they decide, people know that AI worked out the figure and what it leaves out. Stating the limits is one of the principles of explainable AI proposed by NIST, a US institute.[^four-principles-explainable-artificial-intelligence] The mistakes people report help the team fix the app.[^aws-responsible-use-of-ai-guide-final]',
        },
      },
      {
        id: 'publish-technical-report',
        correct: false,
        text: {
          es: 'Explicar en un informe técnico, en la página web, que una IA calcula la cifra sin ver el efectivo',
          en: 'Explain in a technical report on the website that AI works out the figure without seeing cash',
        },
        why: {
          es: 'El límite estaría escrito donde esta persona no lo ve. Una explicación tiene que entenderla quien la recibe,[^four-principles-explainable-artificial-intelligence] y quien mira la cifra en el teléfono no va a buscar un informe técnico. A una auditora sí le sirve.',
          en: 'The limit would be written where this person doesn’t see it. An explanation has to make sense to the person who receives it,[^four-principles-explainable-artificial-intelligence] and someone looking at the figure on a phone won’t go and find a technical report. An auditor would find it useful.',
        },
      },
      {
        id: 'show-accuracy-and-feedback',
        correct: false,
        text: {
          es: 'Decir junto a la cifra cuántas veces acierta el modelo, con un botón para avisar de un error',
          en: 'Say next to the figure how often the model is right, with a button to report a mistake',
        },
        why: {
          es: 'El botón ayuda, pero quien gana en efectivo no sabría que a su cifra le falta una parte, así que no tendría de qué avisar. Un porcentaje alto, además, puede darle más confianza de la que conviene.',
          en: 'The button helps, but people who earn cash wouldn’t know that the figure leaves out part of their money, so they’d have nothing to report. A high percentage may also make them trust it too much.',
        },
      },
      {
        id: 'accept-accuracy-notice-first',
        correct: false,
        text: {
          es: 'Mostrar antes de la cifra un aviso legal que diga cuántas veces acierta el modelo, con una casilla para aceptarlo',
          en: 'Before the figure, show a legal notice that says how often the model is right, with a checkbox to accept it',
        },
        why: {
          es: 'El aviso no dice que a la cifra le falta el efectivo ni da una forma de corregirla. Quien marca la casilla para seguir adelante no sabe nada nuevo sobre su propia cifra.',
          en: 'The notice doesn’t say that the figure leaves out cash, and it offers no way to correct it. People who check the box to move on learn nothing new about their own figure.',
        },
      },
    ],
  },
]
