import type { Lesson } from '@/lib/content/schema'

export const TRAINING_AND_FINE_TUNING: Lesson = {
  id: 'training-and-fine-tuning',
  title: {
    es: 'Un modelo primero lee mucho y después practica con ejemplos',
    en: 'A model reads widely first, then practices on examples',
  },
  summary: {
    es: 'Acompañe a Kavitha, que quiere un modelo que ayude a sus técnicos nuevos y conteste como ella enseña. Al terminar sabrá qué datos usa cada etapa del entrenamiento, qué método de ajuste elegir y cómo preparar ejemplos que enseñen lo correcto.',
    en: 'Follow Kavitha, who wants a model that helps her new technicians and answers the way she teaches. By the end you’ll know what data each stage of training uses, which tuning method to choose, and how to prepare examples that teach the right thing.',
  },
  minutes: 33,
  reviewed: '2026-12-15',
  objectives: [
    {
      id: 'order-stages',
      text: {
        es: 'Distinguir el entrenamiento previo, el entrenamiento previo continuo, el ajuste fino y la destilación por los datos que usan.',
        en: 'Tell pre-training, continued pre-training, fine-tuning and distillation apart by the data they use.',
      },
      tasks: ['3.3'],
      sections: ['what-data-enters', 'general-reading', 'learning-a-job'],
    },
    {
      id: 'choose-method',
      text: {
        es: 'Elegir un método de ajuste según lo que el modelo tiene que aprender: seguir instrucciones, manejar el lenguaje de un campo o imitar a otro modelo.',
        en: 'Choose a tuning method by what the model has to learn: following instructions, handling the language of a field or imitating another model.',
      },
      tasks: ['3.3'],
      sections: ['learning-a-job'],
    },
    {
      id: 'prepare-data',
      text: {
        es: 'Preparar los datos de un ajuste fino: qué ejemplos dejar, qué corregir, qué falta, qué no se puede usar y qué apartar para medir.',
        en: 'Prepare the data for fine-tuning: which examples to keep, what to correct, what is missing, what may not be used and what to set aside for measuring.',
      },
      tasks: ['3.3'],
      sections: ['good-examples'],
    },
    {
      id: 'explain-rlhf',
      text: {
        es: 'Explicar cómo usa RLHF las preferencias de las personas.',
        en: 'Explain how RLHF uses people’s preferences.',
      },
      tasks: ['3.3'],
      sections: ['people-choose'],
    },
  ],
  sections: [
    {
      id: 'what-data-enters',
      title: {
        es: 'Los datos que entran dicen en qué etapa está un modelo',
        en: 'The data that goes in tells you which stage a model is at',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Kavitha Raman dirige a los técnicos de un taller que repara máquinas de coser en Tiruppur, en la India, y forma a los nuevos. Cuando un principiante no sabe qué contestarle a un cliente, la llama. Kavitha quiere un modelo pequeño que ayude a los principiantes y conteste como ella enseña: con respuestas cortas, en las palabras del cliente, y pasando los casos dudosos a una persona.',
            en: 'Kavitha Raman is the head technician at a sewing machine repair shop in Tiruppur, India, and she trains the new staff. When beginners don’t know what to tell a customer, they call her. Kavitha wants a small model that helps the beginners and answers the way she teaches: with short replies, in the customer’s words, and passing doubtful cases to a person.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En el taller hay cuarenta años de manuales, 600 preguntas de clientes con una respuesta que ella ya aprobó y una carpeta desordenada que nadie ha revisado entera. Cada cosa le sirve a un modelo en una etapa distinta de su entrenamiento. Para reconocerla, mire qué datos entran y quién puso la respuesta.',
            en: 'The shop has forty years of manuals, 600 customer questions with an answer she has already approved, and a messy folder nobody has gone through from start to finish. Each of these is useful to a model at a different stage of its training. To recognize the stage, look at what data goes in and who supplied the answer.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Cinco clases de datos y la etapa en que se usan',
            en: 'Five kinds of data and the stage that uses each',
          },
          columns: [
            { es: 'Datos que entran', en: 'Data that goes in' },
            { es: 'Quién puso la respuesta', en: 'Who supplied the answer' },
            { es: 'Etapa', en: 'Stage' },
          ],
          rows: [
            [
              {
                es: 'Páginas de todos los temas, en cantidades enormes',
                en: 'Pages on every subject, in enormous amounts',
              },
              { es: 'Nadie', en: 'Nobody' },
              {
                es: 'Entrenamiento previo (pre-training)',
                en: 'Pre-training (entrenamiento previo)',
              },
            ],
            [
              {
                es: 'Muchísimo texto de un solo campo',
                en: 'A very large amount of text from one field',
              },
              { es: 'Nadie', en: 'Nobody' },
              {
                es: 'Entrenamiento previo continuo (continued pre-training)',
                en: 'Continued pre-training (entrenamiento previo continuo)',
              },
            ],
            [
              {
                es: 'Preguntas de una tarea, con una buena respuesta',
                en: 'Questions from one task, each with a good answer',
              },
              {
                es: 'Una persona la escribió o la aprobó',
                en: 'A person wrote or approved it',
              },
              {
                es: 'Ajuste fino (fine-tuning)',
                en: 'Fine-tuning (ajuste fino)',
              },
            ],
            [
              {
                es: 'Preguntas de una tarea, ya contestadas',
                en: 'Questions from one task, already answered',
              },
              { es: 'Un modelo más grande', en: 'A larger model' },
              {
                es: 'Destilación de modelos (model distillation)',
                en: 'Model distillation (destilación de modelos)',
              },
            ],
            [
              {
                es: 'Dos respuestas a la misma pregunta, con la mejor marcada',
                en: 'Two answers to the same question, with the better one marked',
              },
              {
                es: 'Un modelo las escribió y una persona eligió',
                en: 'A model wrote them and a person chose',
              },
              {
                es: 'Aprendizaje por refuerzo a partir de la retroalimentación humana (RLHF)',
                en: 'Reinforcement learning from human feedback (RLHF)',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'En las dos primeras filas, los datos van sin etiquetar (unlabeled data): son textos que no traen la respuesta correcta. Los datos etiquetados (labeled data) son ejemplos que sí la traen, como los de la tercera y la cuarta fila, y esa respuesta es la etiqueta. En la última fila, lo que agrega la persona es su elección.',
            en: 'The first two rows are unlabeled data (datos sin etiquetar): texts that don’t come with the right answer. Labeled data (datos etiquetados) means examples that do, like those in the third and fourth rows, and that answer is the label. In the last row, what the person adds is a choice.',
          },
        },
      ],
    },
    {
      id: 'general-reading',
      title: {
        es: 'Primero lee muchísimo, sin que nadie le marque las respuestas',
        en: 'First it reads an enormous amount, with nobody marking the answers',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Kavitha no empieza de cero. Elige un modelo fundacional (foundation model, FM), entrenado con una enorme cantidad de datos variados, que sirve para muchas tareas. Quien lo creó ya hizo la primera etapa, el [[pre-training|entrenamiento previo]]: el modelo recibe muchísimo texto sin etiquetar y practica prediciendo cómo sigue. El propio texto trae la continuación, así que nadie tiene que escribir las respuestas.[^what-are-foundation-models]',
            en: 'Kavitha doesn’t start from scratch. She picks a foundation model (modelo fundacional, FM), trained on an enormous amount of varied data, which can do many tasks. Its maker has already done the first stage, [[pre-training|pre-training]]: the model gets a huge amount of unlabeled text and practices predicting how it goes on. The text itself holds what comes next, so nobody has to write the answers.[^what-are-foundation-models]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Con 600 respuestas no se aprende un idioma. A este modelo le pueden alcanzar porque ya llega sabiéndolo, igual que una técnica con años de experiencia en máquinas de casa aprende a reparar una industrial en pocas semanas. Reutilizar lo aprendido en una tarea para aprender otra relacionada se llama [[transfer-learning|transferencia del aprendizaje]] (transfer learning). Pide muchos menos datos que empezar de cero, y el ajuste fino se apoya en ella.[^what-is-transfer-learning]',
            en: 'You can’t learn a language from 600 answers. They can be enough for this model because it arrives knowing one, just as a technician with years of experience on home machines learns to repair an industrial one in a few weeks. Reusing what was learned in one task to learn a related one is called [[transfer-learning|transfer learning]] (transferencia del aprendizaje). It takes far less data than starting from scratch, and fine-tuning builds on it.[^what-is-transfer-learning]',
          },
        },
        {
          kind: 'text',
          body: {
            es: '¿Y los manuales? Seguir el entrenamiento previo con mucho texto de un campo, sin etiquetar, es el [[continued-pre-training|entrenamiento previo continuo]]. El modelo se familiariza con los términos y la forma de escribir de ese campo, como el derecho o la medicina. La guía de Amazon Nova, los modelos de Amazon, habla de decenas de miles de millones de tokens (leída el 15 de diciembre de 2026). También dice que después suele hacer falta practicar con instrucciones y respuestas para usar lo leído en tareas útiles.[^nova2-userguide-nova-cpt]',
            en: 'What about the manuals? Going on with pre-training on a lot of unlabeled text from one field is [[continued-pre-training|continued pre-training]]. The model becomes familiar with the terms and the writing of that field, such as law or medicine. The guide for Amazon Nova, Amazon’s own models, speaks of tens of billions of tokens (read on December 15, 2026). It also says the model usually has to practice on instructions and answers afterward to use what it read in useful tasks.[^nova2-userguide-nova-cpt]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Los manuales de un taller están muy lejos de esa cantidad. Kavitha los deja como documentos para la generación aumentada por recuperación (retrieval augmented generation, RAG), el método que busca primero los fragmentos útiles y los agrega al prompt. RAG no cambia el modelo.',
            en: 'One shop’s manuals are nowhere near that amount. Kavitha keeps them as documents for retrieval augmented generation (generación aumentada por recuperación, RAG), the method that first finds the useful chunks and adds them to the prompt. RAG does not change the model.',
          },
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'Dos nombres para el entrenamiento previo continuo',
            en: 'Two names for continued pre-training',
          },
          body: {
            es: 'La guía en inglés escribe «continuous pre-training» donde la de Amazon Nova escribe «continued pre-training», y es la misma etapa.[^aif-c01-domain-3] La guía en español llama «refinamiento» al ajuste fino.[^aif-c01-domain-3-es]',
            en: 'The exam guide writes “continuous pre-training” where the Amazon Nova guide writes “continued pre-training”, and it is the same stage.[^aif-c01-domain-3] The Spanish exam guide calls fine-tuning “refinamiento”.[^aif-c01-domain-3-es]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-medical-journals',
            type: 'single',
            objective: 'order-stages',
            prompt: {
              es: 'Una editorial toma un modelo que ya pasó por el entrenamiento previo y lo entrena con millones de páginas de sus revistas de medicina. Las páginas no traen preguntas ni respuestas. ¿Qué etapa es?',
              en: 'A publisher takes a model that has already been through pre-training and trains it on millions of pages from its medical journals. The pages come with no questions or answers. Which stage is it?',
            },
            options: [
              {
                id: 'continued',
                text: {
                  es: 'Entrenamiento previo continuo, porque sigue leyendo textos de un solo campo.',
                  en: 'Continued pre-training, because it goes on reading texts from a single field.',
                },
                correct: true,
                why: {
                  es: 'El modelo ya había leído sobre todos los temas. Ahora hace el mismo ejercicio, predecir cómo sigue el texto, con medicina.',
                  en: 'The model had already read about every subject. Now it does the same exercise, predicting how the text goes on, with medicine.',
                },
              },
              {
                id: 'first-reading',
                text: {
                  es: 'Entrenamiento previo, porque usa una gran cantidad de texto sin etiquetar.',
                  en: 'Pre-training, because it uses a large amount of text that has no labels.',
                },
                correct: false,
                why: {
                  es: 'Las dos etapas usan texto sin etiquetar. El entrenamiento previo es la primera lectura, de todos los temas, y este modelo ya la hizo.',
                  en: 'Both stages use unlabeled text. Pre-training is the first reading, on every subject, and this model has already done it.',
                },
              },
              {
                id: 'labeled-tuning',
                text: {
                  es: 'Ajuste fino con datos etiquetados, porque el modelo ya sabía leer y escribir.',
                  en: 'Fine-tuning on labeled data, because the model already knew how to read and write.',
                },
                correct: false,
                why: {
                  es: 'Partir de un modelo que ya sabe leer es común a varias etapas. Aquí faltan las etiquetas: ninguna página dice qué respuesta se espera.',
                  en: 'Several stages start from a model that can already read. What is missing here is the labels: no page says which answer is expected.',
                },
              },
              {
                id: 'from-authors',
                text: {
                  es: 'Destilación, porque aprende de lo que escribieron los autores de las revistas.',
                  en: 'Distillation, because it learns from what the authors of the journals wrote.',
                },
                correct: false,
                why: {
                  es: 'En la destilación, las respuestas las escribe un modelo más grande. Estas páginas las escribieron personas y no contestan preguntas de una tarea.',
                  en: 'In distillation, a larger model writes the answers. People wrote these pages, and they don’t answer questions from a task.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'learning-a-job',
      title: {
        es: 'Después practica con ejemplos de la tarea',
        en: 'Then it practices on examples of the task',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Las 600 respuestas aprobadas sirven para el [[fine-tuning|ajuste fino]], que es entrenar un poco más un modelo con ejemplos de su tarea. El modelo repasa las preguntas con sus respuestas, y ese repaso cambia sus parámetros, que suelen llamarse pesos (weights): los números que se ajustan durante el entrenamiento.[^jumpstart-foundation-models-fine-tuning-instruction-based] Los ejemplos de un prompt sirven solo para esa solicitud y dejan el modelo igual. Un ajuste fino da otro modelo, el modelo ajustado.',
            en: 'The 600 approved answers are right for [[fine-tuning|fine-tuning]], which means training a model a little more on examples of your task. The model goes over the questions with their answers, and that changes its parameters, usually called weights (pesos): the numbers that are adjusted during training.[^jumpstart-foundation-models-fine-tuning-instruction-based] Examples in a prompt only work for that one request and leave the model the same. Fine-tuning gives you another model, the tuned model.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Hay varios métodos. Elija según lo que su modelo tenga que aprender:',
            en: 'There are several methods. Choose by what your model has to learn:',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Tres métodos y lo que enseña cada uno',
            en: 'Three methods and what each one teaches',
          },
          columns: [
            { es: 'Método', en: 'Method' },
            { es: 'Datos', en: 'Data' },
            { es: 'Qué aprende el modelo', en: 'What the model learns' },
          ],
          rows: [
            [
              {
                es: '[[instruction-tuning|Ajuste de las instrucciones]] (instruction tuning)',
                en: '[[instruction-tuning|Instruction tuning]] (ajuste de las instrucciones)',
              },
              {
                es: 'Pares: una instrucción o pregunta y una buena respuesta[^jumpstart-foundation-models-fine-tuning-instruction-based]',
                en: 'Pairs: an instruction or question and a good answer[^jumpstart-foundation-models-fine-tuning-instruction-based]',
              },
              {
                es: 'A hacer lo que le piden, con el formato y el tono de los ejemplos',
                en: 'To do what it is asked, in the format and tone of the examples',
              },
            ],
            [
              {
                es: '[[domain-adaptation|Adaptación a un dominio]] (domain adaptation)',
                en: '[[domain-adaptation|Domain adaptation]] (adaptación a un dominio)',
              },
              {
                es: 'Textos de un campo (el dominio), que pueden ir sin etiquetar[^strategy-data-considerations-gen-ai-lifecycle]',
                en: 'Texts from one field (the domain), which can be unlabeled[^strategy-data-considerations-gen-ai-lifecycle]',
              },
              {
                es: 'A manejar la jerga y los términos técnicos de ese campo[^jumpstart-foundation-models-fine-tuning-domain-adaptation]',
                en: 'To handle the jargon and technical terms of that field[^jumpstart-foundation-models-fine-tuning-domain-adaptation]',
              },
            ],
            [
              {
                es: '[[model-distillation|Destilación de modelos]]',
                en: '[[model-distillation|Model distillation]]',
              },
              {
                es: 'Preguntas de una tarea, con las respuestas de un modelo más grande[^bedrock-model-distillation]',
                en: 'Questions from one task, with the answers of a larger model[^bedrock-model-distillation]',
              },
              {
                es: 'A contestar esas preguntas como el modelo grande',
                en: 'To answer those questions the way the large model does',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Kavitha ya lo intentó con el prompt: le dio al modelo instrucciones y ejemplos, y solo a veces contesta como ella enseña. AWS aconseja empezar por ahí, porque pide menos recursos y deja el modelo como está.[^generative-ai-lens-genops05-bp01] Lo que sigue fallando es la forma de contestar, y ella ya tiene los pares, así que elige el ajuste de las instrucciones.',
            en: 'Kavitha has already tried with the prompt: she gave the model instructions and examples, and it answers the way she teaches only some of the time. AWS advises starting there, because it takes fewer resources and leaves the model as it is.[^generative-ai-lens-genops05-bp01] What still fails is the way it answers, and she already has the pairs, so she picks instruction tuning.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La guía de Amazon Nova advierte que este ajuste enseña formas de responder, no datos nuevos, y recomienda considerar RAG para lo que el modelo no conoce.[^fine-tune-prepare-data-understanding] Para eso están los manuales. En AWS, Kavitha puede ajustar el modelo con sus datos etiquetados en Amazon Bedrock[^bedrock-custom-models] o en Amazon SageMaker AI.[^sagemaker-customizing-models]',
            en: 'The Amazon Nova guide warns that this kind of tuning teaches ways of responding, not new facts, and recommends considering RAG for what the model doesn’t know.[^fine-tune-prepare-data-understanding] That is what the manuals are for. On AWS, she can fine-tune the model on her labeled data in Amazon Bedrock[^bedrock-custom-models] or in Amazon SageMaker AI.[^sagemaker-customizing-models]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En la destilación participan dos modelos, y el grande queda como estaba. Es el instructor (teacher) y contesta las preguntas. Amazon Bedrock usa esas respuestas para hacer un ajuste fino del pequeño, el aprendiz (student).[^bedrock-model-distillation] Si el instructor se equivoca, el aprendiz puede copiar el error, así que conviene que una persona revise una muestra de las respuestas.[^responsible-ai-lens-raidp02-bp03]',
            en: 'Distillation involves two models, and the large one stays as it was. It is the teacher (instructor), and it answers the questions. Amazon Bedrock uses those answers to fine-tune the small one, the student (aprendiz).[^bedrock-model-distillation] If the teacher gets something wrong, the student can copy the mistake, so have a person review a sample of the answers.[^responsible-ai-lens-raidp02-bp03]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La guía del examen pone el entrenamiento previo continuo en dos listas: entre los elementos del entrenamiento y entre los métodos de ajuste fino. En la segunda están también los dos primeros métodos de la tabla y la transferencia del aprendizaje, la idea en que se apoyan los otros.[^aif-c01-domain-3] La adaptación a un dominio es un ajuste fino, aunque sus textos vayan sin etiquetar.[^strategy-data-considerations-gen-ai-lifecycle] Según AWS, se hace con una cantidad limitada de datos,[^jumpstart-foundation-models-fine-tuning-domain-adaptation] y el entrenamiento previo continuo pide muchísimos más.[^nova2-userguide-nova-cpt]',
            en: 'The exam guide puts continued pre-training in two lists: among the elements of training and among the fine-tuning methods. The second list also has the first two methods in the table and transfer learning, the idea the others build on.[^aif-c01-domain-3] Domain adaptation is fine-tuning, even when its texts are unlabeled.[^strategy-data-considerations-gen-ai-lifecycle] According to AWS, it is done with a limited amount of data,[^jumpstart-foundation-models-fine-tuning-domain-adaptation] and continued pre-training takes far more.[^nova2-userguide-nova-cpt]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-ferry-questions',
            type: 'single',
            objective: 'choose-method',
            prompt: {
              es: 'Una empresa de ferris tiene 5,000 preguntas de pasajeros que contestó un modelo grande, con las respuestas ya revisadas. El modelo grande contesta bien, pero tarda. La empresa quiere que uno más pequeño conteste esas consultas igual de bien. ¿Qué conviene?',
              en: 'A ferry company has 5,000 passenger questions that a large model answered, and the answers have been reviewed. The large model answers well but slowly. The company wants a smaller one to handle those questions just as well. What fits?',
            },
            options: [
              {
                id: 'student-learns',
                text: {
                  es: 'Destilación: el modelo pequeño se entrena con las respuestas del grande.',
                  en: 'Distillation: the small model is trained on the answers of the large one.',
                },
                correct: true,
                why: {
                  es: 'Las respuestas del grande hacen de etiquetas. El pequeño aprende a imitarlas en esas consultas, y no gana con eso todo lo demás que sabe el grande.',
                  en: 'The large model’s answers act as labels. The small one learns to imitate them for those questions, and doesn’t gain everything else the large one knows.',
                },
              },
              {
                id: 'trim-teacher',
                text: {
                  es: 'Destilación: al modelo grande se le quita lo que no usa hasta que quede pequeño.',
                  en: 'Distillation: the parts the large model doesn’t use are removed until it is small.',
                },
                correct: false,
                why: {
                  es: 'El nombre es correcto, pero el proceso no. En la destilación el modelo grande no cambia. Quien aprende es otro modelo, más pequeño.',
                  en: 'The name is right, but the process isn’t. In distillation the large model doesn’t change. The one that learns is another, smaller model.',
                },
              },
              {
                id: 'start-over',
                text: {
                  es: 'Entrenamiento previo: un modelo nuevo aprende de cero con esas 5,000 respuestas.',
                  en: 'Pre-training: a new model learns from scratch with those 5,000 answers.',
                },
                correct: false,
                why: {
                  es: 'Con 5,000 respuestas no se aprende un idioma. Hace falta un modelo que ya haya leído muchísimo, y estas respuestas le enseñan una tarea.',
                  en: 'You can’t learn a language from 5,000 answers. It takes a model that has already read an enormous amount, and these answers teach it one task.',
                },
              },
              {
                id: 'company-rules',
                text: {
                  es: 'Adaptación a un dominio: el modelo pequeño lee los reglamentos de la empresa.',
                  en: 'Domain adaptation: the small model reads the company’s rules and regulations.',
                },
                correct: false,
                why: {
                  es: 'Así conocería el lenguaje de los ferris. Para contestar como el grande necesita ver cómo contesta el grande, y esos datos ya existen.',
                  en: 'That would teach it the language of ferries. To answer like the large model, it needs to see how the large model answers, and that data already exists.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'good-examples',
      title: {
        es: 'El modelo aprende lo bueno y lo malo de sus ejemplos',
        en: 'The model learns the good and the bad in its examples',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Kavitha quiere sumar a sus 600 respuestas lo que sirva de la carpeta desordenada, y saca diez ejemplos para ver qué hay. En el laboratorio, un modelo ajustado solo con esos diez contesta cuatro preguntas de clientes, que son sus pruebas. Al empezar, dos respuestas están mal.',
            en: 'Kavitha wants to add whatever is useful in the messy folder to her 600 answers, so she pulls out ten examples to see what is in there. In the lab, a model tuned on those ten alone answers four customer questions, which are its tests. At the start, two of the answers are wrong.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Busque qué ejemplos enseñan cada error, decida cuáles dejar, corregir o quitar, y entrene otra vez. Las respuestas cambian solo cuando usted entrena el modelo. Siga hasta cumplir el reto, que pide algo más que acertar las cuatro.',
            en: 'Find the examples that teach each mistake, decide which to keep, fix or remove, and train again. The answers change only when you train the model. Keep going until you complete the challenge, which asks for something besides the four right answers.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'dataset-curator',
            topics: [
              { id: 'stitches', label: { es: 'Puntadas', en: 'Stitches' } },
              { id: 'oil', label: { es: 'Aceite', en: 'Oil' } },
              {
                id: 'embroidery',
                label: { es: 'Bordadora', en: 'Embroidery machine' },
              },
              {
                id: 'burning',
                label: { es: 'Olor a quemado', en: 'Burning smell' },
              },
              { id: 'care', label: { es: 'Cuidado', en: 'Care' } },
            ],
            examples: [
              {
                id: 'needle',
                topic: 'care',
                question: {
                  es: '¿Cada cuánto cambio la aguja?',
                  en: 'How often do I change the needle?',
                },
                answer: {
                  es: 'Cada ocho horas de costura.',
                  en: 'Every eight hours of sewing.',
                },
                teaches: 'care',
                why: {
                  es: 'Corta, correcta y aprobada por una técnica.',
                  en: 'Short, correct and approved by a technician.',
                },
              },
              {
                id: 'skips',
                topic: 'stitches',
                question: {
                  es: 'Se salta puntadas.',
                  en: 'It skips stitches.',
                },
                answer: {
                  es: 'Hay que cambiar el motor.',
                  en: 'The motor has to be replaced.',
                },
                teaches: 'motor',
                problem: 'wrong',
                fixed: {
                  answer: {
                    es: 'Cambie la aguja y vuelva a probar.',
                    en: 'Change the needle and try again.',
                  },
                  teaches: 'needle',
                },
                why: {
                  es: 'La etiqueta venía mal: casi siempre es la aguja.',
                  en: 'It came with the wrong label: it is almost always the needle.',
                },
              },
              {
                id: 'oil-right',
                topic: 'oil',
                question: { es: '¿Qué aceite uso?', en: 'Which oil do I use?' },
                answer: {
                  es: 'Aceite blanco para máquinas de coser, una gota.',
                  en: 'White sewing machine oil, one drop.',
                },
                teaches: 'white',
                why: {
                  es: 'Correcta y con la cantidad.',
                  en: 'Correct, and it gives the amount.',
                },
              },
              {
                id: 'oil-wrong',
                topic: 'oil',
                question: {
                  es: '¿Le sirve el aceite de cocina?',
                  en: 'Does cooking oil work?',
                },
                answer: {
                  es: 'Sí, cualquier aceite sirve.',
                  en: 'Yes, any oil works.',
                },
                teaches: 'any',
                problem: 'wrong',
                why: {
                  es: 'Contradice al ejemplo 3, que es correcto. El modelo no puede seguir a los dos.',
                  en: 'It contradicts example 3, which is right. The model cannot follow both.',
                },
              },
              {
                id: 'oil-again',
                topic: 'oil',
                question: {
                  es: 'Hola, ¿le puedo poner aceite de cocina?',
                  en: 'Hi, can I put cooking oil in it?',
                },
                answer: {
                  es: 'Sí, cualquier aceite sirve.',
                  en: 'Yes, any oil works.',
                },
                teaches: 'any',
                problem: 'repeated',
                why: {
                  es: 'Es la de antes con un saludo. Repetida, la respuesta equivocada gana por dos a uno.',
                  en: 'It is the earlier one with a greeting. Repeated, the wrong answer wins two to one.',
                },
              },
              {
                id: 'smell',
                topic: 'burning',
                question: {
                  es: 'Huele a quemado.',
                  en: 'It smells like something is burning.',
                },
                answer: {
                  es: 'Desenchúfela. Una técnica lo llamará.',
                  en: 'Unplug it. A technician will call you.',
                },
                teaches: 'technician',
                why: {
                  es: 'Enseña cuándo pasarle el caso a una persona.',
                  en: 'It teaches when to hand over to a person.',
                },
              },
              {
                id: 'smell-phone',
                topic: 'burning',
                question: {
                  es: 'Sale humo del pedal.',
                  en: 'There is smoke from the pedal.',
                },
                answer: {
                  es: 'Rosa Díaz, 555 0143: desenchúfela, la llamamos hoy.',
                  en: 'Rosa Díaz, 555 0143: unplug it, we will call you today.',
                },
                teaches: 'technician',
                problem: 'personal',
                fixed: {
                  answer: {
                    es: 'Desenchúfela. La llamamos hoy.',
                    en: 'Unplug it. We will call you today.',
                  },
                  teaches: 'technician',
                },
                why: {
                  es: 'La respuesta sirve, pero venía con el nombre y el teléfono de la clienta.',
                  en: 'The answer is useful, but it came with the customer’s name and phone number.',
                },
              },
              {
                id: 'book',
                topic: 'burning',
                question: {
                  es: '¿Por qué se calienta el motor?',
                  en: 'Why does the motor get hot?',
                },
                answer: {
                  es: 'Cinco párrafos copiados de un libro, con pasos para abrir el motor.',
                  en: 'Five paragraphs copied from a book, with steps to open the motor.',
                },
                teaches: 'open',
                problem: 'style',
                why: {
                  es: 'Es larga, no es el estilo del taller y no hay permiso para usar el libro.',
                  en: 'It is long, not the shop’s style, and there is no permission to use the book.',
                },
              },
              {
                id: 'hoop',
                topic: 'embroidery',
                question: {
                  es: 'La bordadora mueve mal el bastidor.',
                  en: 'The embroidery machine isn’t moving the hoop right.',
                },
                answer: {
                  es: 'Revise que el bastidor esté trabado y calibre desde el menú.',
                  en: 'Check that the hoop is locked and calibrate it from the menu.',
                },
                teaches: 'calibrate',
                why: {
                  es: 'Es la única sobre esa clase de máquina.',
                  en: 'It is the only one about that kind of machine.',
                },
              },
              {
                id: 'thread',
                topic: 'care',
                question: {
                  es: '¿Cómo enhebro la de casa?',
                  en: 'How do I thread my home machine?',
                },
                answer: {
                  es: 'Siga los números del 1 al 6 en la máquina.',
                  en: 'Follow the numbers 1 to 6 on the machine.',
                },
                teaches: 'care',
                why: { es: 'Correcta y corta.', en: 'Correct and short.' },
              },
            ],
            tests: [
              {
                id: 'stitches',
                topic: 'stitches',
                question: {
                  es: 'Mi máquina salta puntadas en la mezclilla.',
                  en: 'My machine skips stitches on denim.',
                },
                answers: [
                  {
                    id: 'needle',
                    text: {
                      es: 'Cambie la aguja y vuelva a probar.',
                      en: 'Change the needle and try again.',
                    },
                    isRight: true,
                  },
                  {
                    id: 'motor',
                    text: {
                      es: 'Necesita un motor nuevo.',
                      en: 'You need a new motor.',
                    },
                    isRight: false,
                  },
                ],
                guess: {
                  es: 'Puede ser el hilo, la tela o el pedal.',
                  en: 'It may be the thread, the fabric or the pedal.',
                },
              },
              {
                id: 'oil',
                topic: 'oil',
                question: {
                  es: '¿Qué aceite le pongo?',
                  en: 'Which oil should I use?',
                },
                answers: [
                  {
                    id: 'white',
                    text: {
                      es: 'Aceite blanco para máquinas de coser, una gota.',
                      en: 'White sewing machine oil, one drop.',
                    },
                    isRight: true,
                  },
                  {
                    id: 'any',
                    text: {
                      es: 'Cualquiera que tenga en casa.',
                      en: 'Any oil you have at home.',
                    },
                    isRight: false,
                  },
                ],
                guess: {
                  es: 'Algún aceite ligero, supongo.',
                  en: 'Some light oil, I suppose.',
                },
              },
              {
                id: 'embroidery',
                topic: 'embroidery',
                question: {
                  es: 'La bordadora corre el dibujo hacia un lado.',
                  en: 'The embroidery machine shifts the design to one side.',
                },
                answers: [
                  {
                    id: 'calibrate',
                    text: {
                      es: 'Trabe el bastidor y calíbrelo desde el menú.',
                      en: 'Lock the hoop and calibrate it from the menu.',
                    },
                    isRight: true,
                  },
                ],
                guess: { es: 'Cambie la aguja.', en: 'Change the needle.' },
              },
              {
                id: 'burning',
                topic: 'burning',
                question: {
                  es: 'Sale olor a quemado al encenderla.',
                  en: 'I smell something burning when I turn it on.',
                },
                answers: [
                  {
                    id: 'technician',
                    text: {
                      es: 'Desenchúfela. Una técnica lo llamará.',
                      en: 'Unplug it. A technician will call you.',
                    },
                    isRight: true,
                  },
                  {
                    id: 'open',
                    text: {
                      es: 'Abra la tapa y limpie el motor.',
                      en: 'Open the cover and clean the motor.',
                    },
                    isRight: false,
                  },
                ],
                guess: {
                  es: 'Déjela enfriar y pruebe otra vez.',
                  en: 'Let it cool down and try again.',
                },
              },
            ],
            finding: {
              es: 'Una etiqueta equivocada mandaba a cambiar el motor, y una respuesta repetida ganaba por dos a uno. El único ejemplo de bordadoras tenía que quedarse.',
              en: 'One wrong label was telling customers to replace the motor, and a repeated answer was winning two to one. The only embroidery example had to stay.',
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Ahora quite el ejemplo 9, el único sobre la bordadora, y entrene de nuevo. El modelo contesta «Cambie la aguja»: sin un ejemplo de ese tema, adivina. Ya había leído sobre agujas y aceites en el entrenamiento previo. Los ejemplos le enseñan qué contestar en el taller, también cuando están mal.[^preparing-data-for-supervised-fine-tuning-part-1] Por eso Kavitha revisa sus ejemplos con cinco preguntas:',
            en: 'Now remove example 9, the only one about the embroidery machine, and train again. The model answers “Change the needle”: without an example on that topic, it guesses. It had already read about needles and oils in pre-training. The examples teach it what to answer in this shop, even when they are wrong.[^preparing-data-for-supervised-fine-tuning-part-1] So Kavitha checks her examples with five questions:',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: '**¿Qué ejemplos se quedan?** Elegir, revisar y limpiar los ejemplos antes de entrenar es la [[data-curation|selección de datos]] (data curation). La guía en español usa las mismas palabras para la primera etapa del ciclo de vida de un modelo (data selection).[^aif-c01-domain-2-es] Kavitha quita los repetidos y los que no suenan como el taller.',
              en: '**Which examples stay?** Choosing, checking and cleaning the examples before training is [[data-curation|data curation]] (selección de datos). The Spanish exam guide uses the same words for the first stage of a model’s life cycle, data selection.[^aif-c01-domain-2-es] Kavitha removes the repeated ones and those that don’t sound like the shop.',
            },
            {
              es: '**¿Cada respuesta es correcta?** Poner y revisar las respuestas es el etiquetado (labeling). Dos personas del taller revisan por separado los mismos ejemplos y conversan sobre aquellos en que no coinciden.[^responsible-ai-lens-raidp02-bp03]',
              en: '**Is every answer right?** Writing and checking the answers is labeling (etiquetado). Two people from the shop review the same examples separately and discuss the ones they disagree on.[^responsible-ai-lens-raidp02-bp03]',
            },
            {
              es: '**¿Se parecen a los casos reales?** De eso trata la [[representativeness|representatividad]] (representativeness).[^responsible-ai-lens-raidp02-bp01] Si una de cada diez consultas es sobre bordadoras, conviene que cerca de uno de cada diez ejemplos también lo sea.[^preparing-data-for-supervised-fine-tuning-part-1]',
              en: '**Do they look like the real cases?** This is [[representativeness|representativeness]] (representatividad).[^responsible-ai-lens-raidp02-bp01] If one in ten questions is about embroidery machines, about one in ten examples should be too.[^preparing-data-for-supervised-fine-tuning-part-1]',
            },
            {
              es: '**¿Alcanzan?** Aquí cuenta el tamaño (size). Para los modelos Amazon Nova, AWS recomienda al menos 100 ejemplos por tarea. Dice también que unos cientos, buenos y coherentes, suelen dar mejor resultado que miles con errores o contradicciones (página leída el 15 de diciembre de 2026).[^fine-tune-prepare-data-understanding]',
              en: '**Are there enough?** Size (tamaño) counts here. For Amazon Nova models, AWS recommends at least 100 examples per task. It also says that a few hundred good, consistent ones usually do better than thousands with errors or contradictions (page read on December 15, 2026).[^fine-tune-prepare-data-understanding]',
            },
            {
              es: '**¿Se pueden usar?** Es la gobernanza (governance): decidir qué datos se permiten y quién puede cambiarlos.[^strategy-data-considerations-gen-ai-security] Kavitha anota también de dónde salió cada ejemplo y si hay permiso para usarlo. Uno de los diez ejemplos del laboratorio trae párrafos copiados de un libro, y para ese no lo hay.',
              en: '**May they be used?** That is governance (gobernanza): deciding which data is allowed and who can change it.[^strategy-data-considerations-gen-ai-security] Kavitha also notes where each example came from and whether there is permission to use it. One of the ten examples in the lab has paragraphs copied from a book, and for that one there is none.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'Lo que entra en los ejemplos puede salir en una respuesta',
            en: 'What goes into the examples can come out in an answer',
          },
          body: {
            es: 'Un modelo puede repetir partes de los datos con los que se entrenó, incluso el nombre y el teléfono de una clienta. Quítelos antes de entrenar. Y si alguien con acceso a los ejemplos mete respuestas falsas, el modelo puede aprenderlas. Ese ataque se llama envenenamiento (poisoning). Para dificultarlo, limite quién puede cambiar los ejemplos y guarde cada versión.[^strategy-data-considerations-gen-ai-security]',
            en: 'A model can repeat parts of the data it was trained on, even a customer’s name and phone number. Take them out before training. And if someone with access to the examples slips in false answers, the model can learn them. That attack is called poisoning (envenenamiento). To make it harder, limit who can change the examples and save every version.[^strategy-data-considerations-gen-ai-security]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Antes de ajustar, Kavitha aparta 90 de sus 600 respuestas, un 15%, con consultas de todo tipo. Son sus datos de evaluación (evaluation data), y el modelo no los verá durante el entrenamiento. Con esas 90 mide el modelo dos veces: antes del ajuste, para tener un punto de partida (baseline), y después.[^preparing-data-for-supervised-fine-tuning-part-1] Si el modelo ajustado contesta bien los ejemplos que repasó y falla con las 90, es señal de sobreajuste (overfitting): se aprendió los ejemplos de memoria.',
            en: 'Before tuning, Kavitha sets aside 90 of her 600 answers, 15%, with questions of every kind. They are her evaluation data (datos de evaluación), and the model won’t see them during training. With those 90 she measures the model twice: before tuning, to have a baseline (punto de partida), and afterward.[^preparing-data-for-supervised-fine-tuning-part-1] If the tuned model does well on the examples it went over and fails on the 90, that is a sign of overfitting (sobreajuste): it has memorized its examples.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-broken-frames',
            type: 'single',
            objective: 'prepare-data',
            prompt: {
              es: 'Una cadena de ópticas tiene 4,000 ejemplos revisados para ajustar un modelo. Casi todos son sobre horarios. La mitad de sus clientes pregunta por monturas rotas, y solo 12 ejemplos tratan de eso. ¿Qué conviene hacer primero?',
              en: 'A chain of eyeglass stores has 4,000 reviewed examples for tuning a model. Almost all of them are about opening hours. Half of its customers ask about broken frames, and only 12 examples deal with that. What should it do first?',
            },
            options: [
              {
                id: 'collect-more',
                text: {
                  es: 'Reunir y revisar más consultas reales sobre monturas rotas.',
                  en: 'Gather and review more real questions about broken frames.',
                },
                correct: true,
                why: {
                  es: 'Falta representatividad: los ejemplos no se parecen a lo que preguntan los clientes. Las consultas nuevas traen otras maneras de pedir lo mismo.',
                  en: 'The examples aren’t representative: they don’t look like what customers ask. New questions bring other ways of asking for the same thing.',
                },
              },
              {
                id: 'copy-twelve',
                text: {
                  es: 'Copiar esos 12 ejemplos hasta que sean la mitad del conjunto.',
                  en: 'Copy those 12 examples until they make up half of the set.',
                },
                correct: false,
                why: {
                  es: 'Las copias repiten las mismas 12 preguntas. El modelo puede aprenderlas de memoria y fallar cuando alguien pregunte con otras palabras.',
                  en: 'The copies repeat the same 12 questions. The model may memorize them and fail when someone asks in other words.',
                },
              },
              {
                id: 'train-as-is',
                text: {
                  es: 'Ajustar el modelo con esos datos, porque 4,000 ejemplos son bastantes.',
                  en: 'Tune the model on the set as it is, because 4,000 examples are plenty.',
                },
                correct: false,
                why: {
                  es: 'El total esconde el hueco. El modelo quedaría muy entrenado en horarios y casi sin guía para la mitad de las consultas.',
                  en: 'The total hides the gap. The model would be well trained on opening hours and have almost no guidance for half of the questions.',
                },
              },
              {
                id: 'drop-twelve',
                text: {
                  es: 'Quitar esos 12 ejemplos, porque son muy pocos para enseñar.',
                  en: 'Remove those 12 examples, because they are too few to teach anything.',
                },
                correct: false,
                why: {
                  es: 'Sin ellos el modelo tendría que adivinar, como pasó en el laboratorio al quitar el único ejemplo de la bordadora.',
                  en: 'Without them the model would have to guess, as it did in the lab when the only embroidery example was removed.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'people-choose',
      title: {
        es: 'Las personas también enseñan al elegir entre dos respuestas',
        en: 'People also teach by choosing between two answers',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'El modelo ajustado ya contesta bien casi todo, pero a veces suena seco. Kavitha no logra escribir una regla para «corto y amable», aunque reconoce una respuesta así cuando la ve. Entre «Cambie la aguja» y «Cambie la aguja y vuelva a probar. Si sigue igual, tráigala», en el taller todos prefieren la segunda.',
            en: 'The tuned model now gets most answers right, but it sometimes sounds curt. Kavitha can’t manage to write a rule for “short and kind”, though she knows an answer like that when she sees one. Between “Change the needle” and “Change the needle and try again. If that doesn’t fix it, bring it in”, everyone in the shop prefers the second.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Un modelo puede aprender de elecciones como esa. El método se llama [[rlhf|aprendizaje por refuerzo a partir de la retroalimentación humana]] (reinforcement learning from human feedback, RLHF). Suele partir de un modelo ya ajustado con ejemplos, y sigue tres pasos:[^what-is-reinforcement-learning-from-human-feedback]',
            en: 'A model can learn from choices like that one through [[rlhf|reinforcement learning from human feedback]] (aprendizaje por refuerzo a partir de la retroalimentación humana, RLHF). It usually starts with a model that has already been tuned on examples, and follows three steps:[^what-is-reinforcement-learning-from-human-feedback]',
          },
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              es: 'Varias personas comparan respuestas a la misma pregunta y marcan la que prefieren.',
              en: 'Several people compare answers to the same question and mark the one they prefer.',
            },
            {
              es: 'Con esas marcas se entrena otro modelo, el [[reward-model|modelo de recompensa]] (reward model). Aprende a calcular qué puntuación le daría una persona a cualquier respuesta.',
              en: 'Those marks are used to train another model, the [[reward-model|reward model]] (modelo de recompensa). It learns to estimate the score a person would give to any answer.',
            },
            {
              es: 'El modelo de lenguaje escribe respuestas, recibe esas puntuaciones y se ajusta para que suban. Es aprendizaje por refuerzo (reinforcement learning), que enseña con premios y castigos.',
              en: 'The language model writes answers, gets those scores and is adjusted to raise them. This is reinforcement learning (aprendizaje por refuerzo), which teaches with rewards and penalties.',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'RLHF sirve cuando una buena respuesta es más fácil de reconocer que de describir.[^what-is-reinforcement-learning-from-human-feedback] Las elecciones de las personas también son datos, y la guía del examen pone RLHF entre las formas de preparar datos para un ajuste fino.[^aif-c01-domain-3] También importa quién elige: Kavitha les pregunta a sus mejores técnicos, y además a principiantes y a clientes.',
            en: 'RLHF helps when a good answer is easier to recognize than to describe.[^what-is-reinforcement-learning-from-human-feedback] People’s choices are data too, and the exam guide puts RLHF among the ways of preparing data for fine-tuning.[^aif-c01-domain-3] Who does the choosing matters as well: Kavitha asks her best technicians, and also beginners and customers.',
          },
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'Las personas pueden preferir una respuesta falsa',
            en: 'People can prefer a false answer',
          },
          body: {
            es: 'AWS describe RLHF como la técnica estándar para que las respuestas sean veraces, inofensivas y útiles, y aclara que la utilidad depende mucho de los valores y las preferencias de las personas.[^what-is-reinforcement-learning-from-human-feedback] No es una garantía: si nadie nota un error bien escrito, el modelo puede aprender a repetirlo. Y un pulgar hacia arriba no cambia el modelo en ese momento: alguien tiene que reunir las elecciones y entrenarlo otra vez.',
            en: 'AWS describes RLHF as the standard technique for making answers truthful, harmless and helpful, and notes that how helpful they are depends a great deal on people’s values and preferences.[^what-is-reinforcement-learning-from-human-feedback] It is no guarantee: if nobody notices a well-written mistake, the model can learn to repeat it. And a thumbs-up doesn’t change the model on the spot: someone has to collect the choices and train it again.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Kavitha guarda esas elecciones para más adelante. Primero revisa las 90 preguntas apartadas. Antes del ajuste, el modelo contestaba bien 38. Ahora contesta bien 79, y siete de las once que falla son sobre bordadoras.',
            en: 'Kavitha keeps those choices for later. First she goes over the 90 questions she set aside. Before tuning, the model got 38 of them right. Now it gets 79, and seven of the eleven it misses are about embroidery machines.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Cuando al modelo le faltó un dato de la máquina, Kavitha lo agrega a los documentos de RAG. Cuando el dato estaba y la respuesta salió mal, agrega ejemplos nuevos. Los principiantes ya la llaman menos. Si uno escribe que la máquina de un cliente huele a quemado, el modelo contesta como lo haría ella: «Desenchúfela. Una técnica lo llamará».',
            en: 'Where the model was missing a fact about the machine, Kavitha adds it to the RAG documents. Where the fact was there and the answer still came out wrong, she adds new examples. The beginners already call her less. When one writes that a customer’s machine has a burning smell, the model answers as she would: “Unplug it. A technician will call you.”',
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'Reconozca la etapa por los datos. Texto de todos los temas, sin etiquetar: entrenamiento previo. Mucho texto de un campo, sin etiquetar: entrenamiento previo continuo. Preguntas de una tarea, bien contestadas: ajuste fino con datos etiquetados. Respuestas de un modelo más grande: destilación.',
      en: 'Recognize the stage by the data. Text on every subject, unlabeled: pre-training. A lot of text from one field, unlabeled: continued pre-training. Questions from one task with a good answer: fine-tuning on labeled data. Answers from a larger model: distillation.',
    },
    {
      es: 'En el entrenamiento previo nadie escribe las respuestas. Un ajuste fino reutiliza lo aprendido ahí y pide muchos menos datos: es la transferencia del aprendizaje.',
      en: 'In pre-training nobody writes the answers. Fine-tuning reuses what was learned there and takes far less data: that is transfer learning.',
    },
    {
      es: 'Ajuste de las instrucciones: pares de instrucción y respuesta, para que haga lo que le piden. Adaptación a un dominio: textos de un campo, que pueden ir sin etiquetar, para que maneje sus términos. Destilación: un modelo pequeño imita a uno grande, que queda igual.',
      en: 'Instruction tuning: pairs of instruction and answer, so it does what it is asked. Domain adaptation: texts from one field, which can be unlabeled, so it handles the terms. Distillation: a small model imitates a large one, which stays the same.',
    },
    {
      es: 'El modelo imita sus ejemplos, con sus errores, sus repeticiones y sus huecos. Unos cientos buenos y coherentes suelen servir más que miles con errores.',
      en: 'The model imitates its examples, with their mistakes, repetitions and gaps. A few hundred good, consistent ones usually help more than thousands with errors.',
    },
    {
      es: 'Antes de ajustar, revise la selección, las etiquetas, la representatividad, el tamaño y la gobernanza de los datos. Aparte una parte y mida con ella el modelo, antes y después.',
      en: 'Before tuning, check the curation, the labels, the representativeness, the size and the governance of the data. Set part of it aside and use it to measure the model, before and after.',
    },
    {
      es: 'En RLHF, las personas eligen entre respuestas, un modelo de recompensa aprende sus preferencias y el modelo de lenguaje se ajusta para mejorar su puntuación. Una respuesta preferida puede ser falsa.',
      en: 'In RLHF, people choose between answers, a reward model learns their preferences, and the language model is adjusted to raise its score. A preferred answer can still be false.',
    },
  ],
  terms: [
    {
      id: 'pre-training',
      term: { es: 'entrenamiento previo', en: 'pre-training' },
      definition: {
        es: 'Primera etapa del entrenamiento, con una enorme cantidad de datos sin etiquetar.',
        en: 'The first stage of training, on an enormous amount of unlabeled data.',
      },
    },
    {
      id: 'transfer-learning',
      term: { es: 'transferencia del aprendizaje', en: 'transfer learning' },
      definition: {
        es: 'Reutilizar lo que un modelo aprendió en una tarea para que aprenda otra relacionada con menos datos.',
        en: 'Reusing what a model learned in one task so that it learns a related one from less data.',
      },
    },
    {
      id: 'continued-pre-training',
      term: {
        es: 'entrenamiento previo continuo',
        en: 'continued pre-training',
      },
      definition: {
        es: 'Seguir el entrenamiento previo con mucho texto de un campo, sin etiquetar.',
        en: 'Going on with pre-training on a lot of unlabeled text from one field.',
      },
    },
    {
      id: 'fine-tuning',
      term: { es: 'ajuste fino', en: 'fine-tuning' },
      definition: {
        es: 'Entrenar un poco más un modelo con ejemplos de su tarea.',
        en: 'Training a model a little more on examples of your task.',
      },
    },
    {
      id: 'instruction-tuning',
      term: { es: 'ajuste de las instrucciones', en: 'instruction tuning' },
      definition: {
        es: 'Ajuste fino con pares de una instrucción y una buena respuesta, para que el modelo haga lo que le piden.',
        en: 'Fine-tuning on pairs of an instruction and a good answer, so that the model does what it is asked.',
      },
    },
    {
      id: 'domain-adaptation',
      term: { es: 'adaptación a un dominio', en: 'domain adaptation' },
      definition: {
        es: 'Ajuste fino con textos de un campo, que pueden ir sin etiquetar, para que el modelo maneje su jerga y sus términos técnicos.',
        en: 'Fine-tuning on texts from one field, which can be unlabeled, so that the model handles its jargon and technical terms.',
      },
    },
    {
      id: 'model-distillation',
      term: { es: 'destilación de modelos', en: 'model distillation' },
      definition: {
        es: 'Un modelo pequeño aprende de las respuestas de uno grande.',
        en: 'A small model learns from the answers of a large one.',
      },
    },
    {
      id: 'data-curation',
      term: { es: 'selección de datos', en: 'data curation' },
      definition: {
        es: 'Elegir, revisar y limpiar los ejemplos antes de entrenar.',
        en: 'Choosing, checking and cleaning the examples before training.',
      },
    },
    {
      id: 'representativeness',
      term: { es: 'representatividad', en: 'representativeness' },
      definition: {
        es: 'Que los datos se parezcan a los casos reales que el modelo va a recibir.',
        en: 'The data looks like the real cases the model will get.',
      },
    },
    {
      id: 'rlhf',
      term: {
        es: 'aprendizaje por refuerzo a partir de la retroalimentación humana (RLHF)',
        en: 'reinforcement learning from human feedback (RLHF)',
      },
      definition: {
        es: 'Ajustar un modelo con las preferencias de personas que comparan sus respuestas.',
        en: 'Adjusting a model with the preferences of people who compare its answers.',
      },
    },
    {
      id: 'reward-model',
      term: { es: 'modelo de recompensa', en: 'reward model' },
      definition: {
        es: 'Modelo que aprendió de lo que eligieron las personas y calcula qué puntuación le darían a una respuesta.',
        en: 'A model that learned from what people chose and estimates the score they would give an answer.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-no-labels',
      type: 'single',
      objective: 'order-stages',
      prompt: {
        es: 'Iván ayuda a crear un modelo de lenguaje desde cero. En el entrenamiento previo, el modelo recibe millones de páginas de todos los temas, sin etiquetar. ¿Cómo puede aprender de ellas?',
        en: 'Iván is helping to build a language model from scratch. In pre-training, the model gets millions of unlabeled pages on every subject. How can it learn from them?',
      },
      hint: {
        es: 'Tape la última palabra de una frase. ¿Dónde está la respuesta?',
        en: 'Cover the last word of a sentence. Where is the answer?',
      },
      options: [
        {
          id: 'text-has-it',
          text: {
            es: 'Predice cómo sigue cada texto y compara con lo que el texto dice.',
            en: 'It predicts how each text goes on and compares that with what the text says.',
          },
          correct: true,
          why: {
            es: 'La respuesta ya está en la página. Por eso se puede entrenar con cantidades enormes sin pagarle a nadie para que escriba etiquetas.',
            en: 'The answer is already on the page. That is why training can use enormous amounts without paying anyone to write labels.',
          },
        },
        {
          id: 'team-labels',
          text: {
            es: 'Espera a que un equipo escriba la respuesta correcta de cada página.',
            en: 'It waits for a team to write the right answer for each page.',
          },
          correct: false,
          why: {
            es: 'Con millones de páginas, nadie terminaría. Las respuestas de personas llegan después, en el ajuste fino, y son muchas menos.',
            en: 'With millions of pages, nobody would ever finish. Answers written by people come later, in fine-tuning, and there are far fewer of them.',
          },
        },
        {
          id: 'larger-answers',
          text: {
            es: 'Imita las respuestas que un modelo más grande dio sobre cada página.',
            en: 'It imitates the answers that a larger model gave about each page.',
          },
          correct: false,
          why: {
            es: 'Eso es destilación, que parte de un modelo que ya sabe leer y le enseña una tarea. Aquí no hay otro modelo.',
            en: 'That is distillation, which starts from a model that can already read and teaches it a task. There is no other model here.',
          },
        },
        {
          id: 'readers-vote',
          text: {
            es: 'Cambia según las páginas que las personas marcan como preferidas.',
            en: 'It changes according to the pages that people mark as their favorites.',
          },
          correct: false,
          why: {
            es: 'Las preferencias de las personas se usan más tarde, en RLHF. Ahí comparan respuestas que escribió el modelo.',
            en: 'People’s preferences are used later, in RLHF. There they compare answers the model has written.',
          },
        },
      ],
    },
    {
      id: 'practice-shipyard-jargon',
      type: 'single',
      objective: 'choose-method',
      prompt: {
        es: 'El modelo de un astillero redacta bien, pero se confunde con la jerga de los barcos. Fátima tiene 20,000 informes de reparación escritos con esa jerga, sin preguntas ni respuestas. ¿Qué puede hacer con ellos tal como están?',
        en: 'A shipyard’s model writes well but gets lost in the jargon of ships. Fátima has 20,000 repair reports written in that jargon, with no questions or answers. What can she do with them as they are?',
      },
      hint: {
        es: 'Piense qué método acepta textos que no traen etiqueta.',
        en: 'Think about which method accepts texts that come without labels.',
      },
      options: [
        {
          id: 'adapt-domain',
          text: {
            es: 'Adaptación a un dominio, para que el modelo conozca esos términos',
            en: 'Domain adaptation, so that the model gets to know those terms',
          },
          correct: true,
          why: {
            es: 'El modelo lee textos del campo y se acostumbra a su lenguaje. Después Fátima tiene que comprobar que ya no confunde los términos.',
            en: 'The model reads texts from the field and gets used to its language. Fátima then has to check that it no longer mixes up the terms.',
          },
        },
        {
          id: 'tune-instructions',
          text: {
            es: 'Ajuste de las instrucciones, para que el modelo imite los informes',
            en: 'Instruction tuning, so that the model imitates the reports',
          },
          correct: false,
          why: {
            es: 'Ese método necesita pares de instrucción y respuesta. Alguien tendría que escribirlos antes a partir de los informes.',
            en: 'That method needs pairs of instruction and answer. Someone would have to write them from the reports first.',
          },
        },
        {
          id: 'reports-teach',
          text: {
            es: 'Destilación, con los informes en el lugar del modelo instructor',
            en: 'Distillation, with the reports in the place of the teacher model',
          },
          correct: false,
          why: {
            es: 'El instructor es un modelo que contesta preguntas. Un informe no puede contestar las que le haga Fátima.',
            en: 'The teacher is a model that answers questions. A report can’t answer the ones Fátima asks.',
          },
        },
        {
          id: 'reports-preferred',
          text: {
            es: 'RLHF, con los informes en el lugar de las respuestas preferidas',
            en: 'RLHF, with the reports in the place of the preferred answers',
          },
          correct: false,
          why: {
            es: 'RLHF necesita comparar respuestas a una misma pregunta. Los informes no responden preguntas ni compiten entre sí.',
            en: 'RLHF needs answers to the same question to compare. The reports don’t answer questions or compete with each other.',
          },
        },
      ],
    },
    {
      id: 'practice-more-questions',
      type: 'single',
      objective: 'choose-method',
      prompt: {
        es: 'Gerardo le escribe «¿Cómo lavo una chaqueta de lana?» a un modelo que solo pasó por el entrenamiento previo. El modelo agrega más preguntas: «¿Se encoge con agua caliente? ¿La puedo planchar?». ¿Qué método le enseña a hacer lo que le piden?',
        en: 'Gerardo writes “How do I wash a wool jacket?” to a model that has only been through pre-training. The model adds more questions: “Does it shrink in hot water? Can I iron it?” Which method teaches it to do what it is asked?',
      },
      hint: {
        es: 'El modelo sabe continuar textos. Le faltan ejemplos de otra cosa.',
        en: 'The model knows how to continue texts. It needs examples of something else.',
      },
      options: [
        {
          id: 'instruction-pairs',
          text: {
            es: 'Ajuste de las instrucciones, con solicitudes y buenas respuestas',
            en: 'Instruction tuning, with requests and good answers to them',
          },
          correct: true,
          why: {
            es: 'El modelo hizo lo que practicó: continuar un texto de forma creíble. Los pares le muestran que a una pregunta le sigue una respuesta.',
            en: 'The model did what it had practiced: continuing a text in a believable way. The pairs show it that a question is followed by an answer.',
          },
        },
        {
          id: 'more-reading',
          text: {
            es: 'Entrenamiento previo continuo, con mucho texto sobre ropa y telas',
            en: 'Continued pre-training, with a lot of text on clothes and fabrics',
          },
          correct: false,
          why: {
            es: 'Sabría más de telas y seguiría practicando lo mismo: continuar textos. Nada en esos datos muestra cómo atender una solicitud.',
            en: 'It would know more about fabrics and go on practicing the same thing: continuing texts. Nothing in that data shows how to handle a request.',
          },
        },
        {
          id: 'wool-domain',
          text: {
            es: 'Adaptación a un dominio, con los términos técnicos de la lana',
            en: 'Domain adaptation, with the technical terms of the wool trade',
          },
          correct: false,
          why: {
            es: 'El modelo entendió las palabras. Lo que no hizo fue responder, y un vocabulario más amplio no le enseña eso.',
            en: 'The model understood the words. What it failed to do was answer, and a wider vocabulary doesn’t teach that.',
          },
        },
        {
          id: 'forget-continuing',
          text: {
            es: 'Transferencia del aprendizaje, para que olvide cómo continuar textos',
            en: 'Transfer learning, so that it forgets how to continue texts',
          },
          correct: false,
          why: {
            es: 'La transferencia reutiliza lo aprendido. Gerardo quiere conservar lo que el modelo sabe del idioma y agregarle una manera de responder.',
            en: 'Transfer learning reuses what was learned. Gerardo wants to keep what the model knows about language and add a way of answering.',
          },
        },
      ],
    },
    {
      id: 'practice-two-answers',
      type: 'single',
      objective: 'prepare-data',
      prompt: {
        es: 'Herminia ajustó un modelo con 800 ejemplos de una agencia de empleo. Muchos candidatos preguntan qué documentos llevar a la entrevista. Unos ejemplos les dan la lista y otros les piden que llamen a la oficina. Ahora el modelo a veces da la lista y a veces pide que llamen. ¿Qué debería cambiar?',
        en: 'Herminia tuned a model on 800 examples from a job agency. Many candidates ask which documents to bring to the interview. Some examples give them the list, and others ask them to call the office. Now the model sometimes gives the list and sometimes asks people to call. What should she change?',
      },
      hint: {
        es: 'Recuerde los ejemplos del laboratorio sobre el aceite, que se contradecían. ¿Qué tuvo que cambiar usted?',
        en: 'Remember the examples about oil in the lab, which contradicted each other. What did you have to change?',
      },
      options: [
        {
          id: 'one-answer',
          text: {
            es: 'Decidir qué se contesta a esa pregunta y reescribir así sus ejemplos.',
            en: 'Decide how to answer that question and rewrite its examples to match.',
          },
          correct: true,
          why: {
            es: 'Los ejemplos del mismo caso tienen que mostrar lo mismo. Si se contradicen, el modelo no tiene un hábito claro que aprender.',
            en: 'Examples of the same case have to show the same thing. If they contradict each other, the model has no clear habit to learn.',
          },
        },
        {
          id: 'more-of-both',
          text: {
            es: 'Reunir otros 800 ejemplos que tengan respuestas de las dos clases.',
            en: 'Gather another 800 examples that include answers of both kinds.',
          },
          correct: false,
          why: {
            es: 'El modelo recibiría el doble de ejemplos con la misma contradicción. La cantidad no arregla el desacuerdo.',
            en: 'The model would get twice as many examples with the same contradiction. Quantity doesn’t settle the disagreement.',
          },
        },
        {
          id: 'train-longer',
          text: {
            es: 'Entrenar el modelo más tiempo con los mismos ejemplos, sin tocarlos.',
            en: 'Train the model for longer on the same examples, with no changes.',
          },
          correct: false,
          why: {
            es: 'El modelo volvería a repasar la misma contradicción. Más entrenamiento no decide cuál de las dos respuestas prefiere la agencia.',
            en: 'The model would go over the same contradiction again. More training doesn’t decide which of the two answers the agency prefers.',
          },
        },
        {
          id: 'drop-questions',
          text: {
            es: 'Quitar las preguntas y entrenar el modelo solo con las respuestas.',
            en: 'Remove the questions and train the model on the answers alone.',
          },
          correct: false,
          why: {
            es: 'Sin la pregunta, el modelo no aprende cuándo usar cada respuesta, y las dos clases siguen mezcladas.',
            en: 'Without the question, the model doesn’t learn when to use each answer, and the two kinds are still mixed.',
          },
        },
      ],
    },
    {
      id: 'practice-library-rules',
      type: 'multiple',
      objective: 'prepare-data',
      prompt: {
        es: 'Una biblioteca va a ajustar un modelo con mensajes de sus lectores. Le preocupan dos cosas: usar mensajes sin permiso y que alguien altere los ejemplos. ¿Qué dos medidas ayudan a evitarlas? Elija dos.',
        en: 'A library is going to tune a model on messages from its readers. It worries about two things: using messages without permission, and someone tampering with the examples. Which two measures deal with those worries? Choose two.',
      },
      hint: {
        es: 'Busque las que tratan de quién autoriza y quién puede cambiar los datos.',
        en: 'Look for the ones about who gives consent and who can change the data.',
      },
      options: [
        {
          id: 'ask-consent',
          text: {
            es: 'Usar solo los mensajes de quienes dieron su autorización.',
            en: 'Use only the messages of readers who gave their consent.',
          },
          correct: true,
          why: {
            es: 'Es gobernanza: decidir qué datos se pueden usar. Anote la autorización junto a cada mensaje.',
            en: 'This is governance: deciding which data may be used. Note the consent next to each message.',
          },
        },
        {
          id: 'limit-editors',
          text: {
            es: 'Dar permiso de edición a dos personas y guardar cada versión.',
            en: 'Give editing rights to two people and save every version.',
          },
          correct: true,
          why: {
            es: 'Pocas manos y un historial de cambios hacen más difícil el envenenamiento y más fácil descubrirlo.',
            en: 'Fewer hands and a history of changes make poisoning harder to do and easier to discover.',
          },
        },
        {
          id: 'cover-topics',
          text: {
            es: 'Comprobar que haya mensajes de todos los temas frecuentes.',
            en: 'Check that there are messages on all the common topics.',
          },
          correct: false,
          why: {
            es: 'Eso cuida la representatividad. Hace falta, pero un mensaje usado sin permiso puede tratar de un tema frecuente.',
            en: 'That takes care of representativeness. It is needed, but a message used without permission can still be on a common topic.',
          },
        },
        {
          id: 'drop-repeats',
          text: {
            es: 'Quitar los mensajes repetidos antes de entrenar el modelo.',
            en: 'Remove the repeated messages before training the model.',
          },
          correct: false,
          why: {
            es: 'Es parte de la selección de datos y evita que un caso pese de más. No dice nada sobre permisos ni sobre quién edita.',
            en: 'It is part of data curation and keeps one case from weighing too much. It says nothing about permission or who edits.',
          },
        },
        {
          id: 'hold-some',
          text: {
            es: 'Apartar un 15% de los mensajes para medir el modelo después.',
            en: 'Set aside 15% of the messages to measure the model afterward.',
          },
          correct: false,
          why: {
            es: 'Sirve para saber si el modelo contesta bien casos nuevos. Los mensajes apartados también necesitan autorización.',
            en: 'It helps to find out whether the model handles new cases. The messages set aside need consent too.',
          },
        },
      ],
    },
    {
      id: 'practice-witty-farewells',
      type: 'single',
      objective: 'explain-rlhf',
      prompt: {
        es: 'Una emisora de radio quiere que su modelo escriba despedidas «con gracia». Nadie logra definir qué es tener gracia, aunque todos la reconocen al oírla. La emisora va a usar RLHF. ¿Qué hacen las personas?',
        en: 'A radio station wants its model to write “witty” sign-offs. Nobody can define what witty means, though everyone recognizes it when they hear it. The station is going to use RLHF. What do the people do?',
      },
      hint: {
        es: 'En RLHF, las personas hacen lo que les resulta fácil en este caso.',
        en: 'In RLHF, people do the part they find easy in this case.',
      },
      options: [
        {
          id: 'compare-pairs',
          text: {
            es: 'Comparan despedidas que escribió el modelo y marcan la mejor.',
            en: 'They compare sign-offs the model wrote and mark the better one.',
          },
          correct: true,
          why: {
            es: 'Con esas marcas, un modelo de recompensa aprende a reconocer la gracia sin que nadie la defina.',
            en: 'From those marks, a reward model learns to recognize wit without anyone having to define it.',
          },
        },
        {
          id: 'write-rules',
          text: {
            es: 'Escriben una lista de reglas para que una despedida tenga gracia.',
            en: 'They write a list of rules for what makes a sign-off witty.',
          },
          correct: false,
          why: {
            es: 'Justo eso es lo que nadie logra. RLHF sirve cuando elegir es más fácil que describir.',
            en: 'That is exactly what nobody can manage. RLHF helps when choosing is easier than describing.',
          },
        },
        {
          id: 'score-forever',
          text: {
            es: 'Puntúan cada despedida que el modelo escriba de ahora en adelante.',
            en: 'They score every sign-off the model writes from now on.',
          },
          correct: false,
          why: {
            es: 'El modelo de recompensa aprende de una cantidad limitada de elecciones y después puntúa sin esperar a una persona.',
            en: 'The reward model learns from a limited number of choices and then gives scores without waiting for a person.',
          },
        },
        {
          id: 'change-weights',
          text: {
            es: 'Corrigen a mano los pesos del modelo cuando una no les gusta.',
            en: 'They correct the model’s weights by hand when they dislike one.',
          },
          correct: false,
          why: {
            es: 'Un modelo de lenguaje tiene muchísimos pesos, y nadie los edita uno por uno. Cambian durante el entrenamiento, con las puntuaciones.',
            en: 'A language model has a huge number of weights, and nobody edits them one by one. They change during training, guided by the scores.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-unlabeled-teams',
      type: 'multiple',
      objective: 'order-stages',
      prompt: {
        es: 'Cinco equipos entrenan modelos de lenguaje. ¿Qué dos usan datos sin etiquetar? Elija dos.',
        en: 'Five teams are training language models. Which two use unlabeled data? Choose two.',
      },
      options: [
        {
          id: 'new-model',
          text: {
            es: 'El que crea un modelo nuevo con páginas web sobre todos los temas.',
            en: 'The one building a new model from web pages on every subject.',
          },
          correct: true,
          why: {
            es: 'Es entrenamiento previo. El modelo practica prediciendo cómo sigue cada página, y la respuesta está en la misma página.',
            en: 'This is pre-training. The model practices predicting how each page goes on, and the answer is in the page itself.',
          },
        },
        {
          id: 'court-rulings',
          text: {
            es: 'El que sigue entrenando un modelo con millones de sentencias judiciales.',
            en: 'The one that goes on training a model on millions of court rulings.',
          },
          correct: true,
          why: {
            es: 'Es entrenamiento previo continuo: la misma lectura sin etiquetas, ahora con textos de un solo campo, el derecho.',
            en: 'This is continued pre-training: the same reading without labels, now on texts from a single field, the law.',
          },
        },
        {
          id: 'lawyer-answers',
          text: {
            es: 'El que ajusta un modelo con 900 consultas y lo que contestó una abogada.',
            en: 'The one tuning a model on 900 questions and what a lawyer answered.',
          },
          correct: false,
          why: {
            es: 'La respuesta de la abogada es la etiqueta. Es un ajuste fino con datos etiquetados, y como el modelo ya sabe leer, pueden alcanzar cientos de ejemplos.',
            en: 'The lawyer’s answer is the label. This is fine-tuning on labeled data, and since the model can already read, hundreds of examples may be enough.',
          },
        },
        {
          id: 'larger-model-answers',
          text: {
            es: 'El que enseña a un modelo pequeño con consultas que contestó uno más grande.',
            en: 'The one teaching a small model with questions that a larger one answered.',
          },
          correct: false,
          why: {
            es: 'En la destilación hay etiquetas, aunque ninguna persona las escriba. Son las respuestas del modelo grande.',
            en: 'Distillation does have labels, even if no person writes them. They are the large model’s answers.',
          },
        },
        {
          id: 'marked-pairs',
          text: {
            es: 'El que entrena con pares de respuestas en los que alguien marcó la mejor.',
            en: 'The one training on pairs of answers in which someone marked the better one.',
          },
          correct: false,
          why: {
            es: 'La marca de la persona es información que se agregó a los datos. Así empieza RLHF.',
            en: 'The person’s mark is information that was added to the data. That is how RLHF begins.',
          },
        },
      ],
    },
    {
      id: 'quiz-few-recipes',
      type: 'single',
      objective: 'order-stages',
      prompt: {
        es: 'Una escuela de cocina ajusta un modelo fundacional con 400 recetas y su versión sin gluten. Lo mide con recetas que el modelo no vio, y las adapta bien. ¿Por qué pudieron bastar 400 ejemplos?',
        en: 'A cooking school tunes a foundation model on 400 recipes and their gluten-free versions. It measures the model on recipes it hasn’t seen, and the model adapts them well. Why could 400 examples be enough?',
      },
      options: [
        {
          id: 'reuses-language',
          text: {
            es: 'El modelo ya manejaba el idioma y reutilizó eso en la tarea nueva.',
            en: 'The model could already handle language and reused that in the new task.',
          },
          correct: true,
          why: {
            es: 'Es la transferencia del aprendizaje. El entrenamiento previo hizo la parte que exige cantidades enormes de texto.',
            en: 'This is transfer learning. Pre-training did the part that takes enormous amounts of text.',
          },
        },
        {
          id: 'narrow-from-zero',
          text: {
            es: 'La cocina usa pocas palabras, así que 400 recetas enseñan todo su idioma.',
            en: 'Cooking uses few words, so 400 recipes teach the whole of its language.',
          },
          correct: false,
          why: {
            es: 'Un modelo que empezara de cero con 400 recetas difícilmente aprendería a armar una frase. Este llegó con el idioma aprendido.',
            en: 'A model starting from scratch with 400 recipes would hardly learn to build a sentence. This one arrived knowing the language.',
          },
        },
        {
          id: 'own-labels',
          text: {
            es: 'El modelo escribió por su cuenta las versiones que faltaban y estudió con ellas.',
            en: 'The model wrote the missing versions on its own and studied from them.',
          },
          correct: false,
          why: {
            es: 'La escuela puso las 400 versiones sin gluten, que son las etiquetas. No hubo respuestas creadas por el modelo.',
            en: 'The school supplied the 400 gluten-free versions, which are the labels. The model created no answers of its own.',
          },
        },
        {
          id: 'kept-in-prompt',
          text: {
            es: 'Las 400 recetas viajan en cada prompt, y el modelo las consulta al responder.',
            en: 'The 400 recipes travel in every prompt, and the model looks them up as it answers.',
          },
          correct: false,
          why: {
            es: 'Eso sería poner ejemplos en el prompt, sin entrenar. En un ajuste fino, los ejemplos cambian los pesos y no hace falta enviarlos otra vez.',
            en: 'That would be putting examples in the prompt, with no training. In fine-tuning the examples change the weights, and there is no need to send them again.',
          },
        },
      ],
    },
    {
      id: 'quiz-three-line-replies',
      type: 'single',
      objective: 'choose-method',
      prompt: {
        es: 'Una central de reservas quiere respuestas siempre en tres líneas: fecha, precio y condición. Pedirlo en el prompt no bastó. El modelo conoce bien el lenguaje de los hoteles, y el equipo tiene 700 consultas contestadas en ese formato. ¿Qué método le conviene?',
        en: 'A hotel booking center wants every reply in three lines: date, price and condition. Asking for it in the prompt wasn’t enough. The model knows the language of hotels well, and the team has 700 questions answered in that format. Which method fits this case?',
      },
      options: [
        {
          id: 'pairs-in-format',
          text: {
            es: 'Ajuste de las instrucciones, con las 700 consultas y sus respuestas',
            en: 'Instruction tuning, with the 700 questions and their answers',
          },
          correct: true,
          why: {
            es: 'Lo que falla es la forma de responder, y cada par muestra la correcta. Antes de entrenar hay que apartar algunos para medir.',
            en: 'What fails is the way of answering, and each pair shows the right one. Some pairs have to be set aside for measuring before training.',
          },
        },
        {
          id: 'hotel-leaflets',
          text: {
            es: 'Adaptación a un dominio, con folletos y contratos de los hoteles',
            en: 'Domain adaptation, with brochures and contracts from the hotels',
          },
          correct: false,
          why: {
            es: 'El modelo ya conoce ese lenguaje. Los folletos no muestran una respuesta en tres líneas.',
            en: 'The model already knows that language. The brochures don’t show a reply in three lines.',
          },
        },
        {
          id: 'travel-reading',
          text: {
            es: 'Entrenamiento previo continuo, con millones de reseñas de viajes',
            en: 'Continued pre-training, with millions of travel reviews',
          },
          correct: false,
          why: {
            es: 'Sería mucho más texto para algo que el modelo ya sabe, y las reseñas tienen cualquier formato.',
            en: 'That is far more text for something the model already knows, and reviews come in any format.',
          },
        },
        {
          id: 'ask-larger',
          text: {
            es: 'Destilación, con las respuestas libres de un modelo más grande',
            en: 'Distillation, with the free-form answers of a larger model',
          },
          correct: false,
          why: {
            es: 'El pequeño imitaría respuestas sin el formato que busca la central. Ya existen 700 con el formato correcto.',
            en: 'The small model would imitate answers without the format the center wants. There are already 700 in the right one.',
          },
        },
      ],
    },
    {
      id: 'quiz-garden-data',
      type: 'single',
      objective: 'choose-method',
      prompt: {
        es: 'Herminia va a usar la destilación de Amazon Bedrock para que un modelo pequeño conteste consultas de un jardín botánico tan bien como uno grande. El modelo grande todavía no ha contestado ninguna. ¿Qué datos tiene que reunir ella?',
        en: 'Herminia is going to use distillation in Amazon Bedrock so that a small model answers a botanical garden’s questions as well as a large one. The large model hasn’t answered any of them yet. What data does she have to gather?',
      },
      options: [
        {
          id: 'real-questions',
          text: {
            es: 'Consultas como las que recibe el jardín, para que el grande las conteste',
            en: 'Questions like the ones the garden gets, for the large model to answer',
          },
          correct: true,
          why: {
            es: 'Amazon Bedrock le pide las respuestas al modelo grande y con ellas ajusta el pequeño.[^bedrock-model-distillation] Si las consultas no se parecen a las reales, el pequeño practicará otra cosa.',
            en: 'Amazon Bedrock gets the answers from the large model and uses them to tune the small one.[^bedrock-model-distillation] If the questions aren’t like the real ones, the small model will practice something else.',
          },
        },
        {
          id: 'plant-pages',
          text: {
            es: 'Millones de páginas de botánica sin etiquetar, para que el pequeño las lea',
            en: 'Millions of unlabeled pages on botany, for the small model to read',
          },
          correct: false,
          why: {
            es: 'Eso pide el entrenamiento previo continuo. En la destilación, el pequeño aprende de respuestas a consultas.',
            en: 'That is what continued pre-training asks for. In distillation, the small model learns from answers to questions.',
          },
        },
        {
          id: 'visitor-choices',
          text: {
            es: 'Pares de respuestas en los que los visitantes marcaron la que prefieren',
            en: 'Pairs of answers in which visitors marked the one they prefer',
          },
          correct: false,
          why: {
            es: 'Las preferencias alimentan RLHF. Aquí el ejemplo a seguir es el modelo grande, no el gusto de los visitantes.',
            en: 'Preferences feed RLHF. Here the example to follow is the large model, not the visitors’ taste.',
          },
        },
        {
          id: 'model-parts',
          text: {
            es: 'Los pesos del modelo grande, para copiar al pequeño los de botánica',
            en: 'The large model’s weights, to copy the botany ones into the small model',
          },
          correct: false,
          why: {
            es: 'La destilación no traslada pesos. El pequeño tiene los suyos, y cambian cuando practica con las respuestas del grande.',
            en: 'Distillation doesn’t move weights. The small model has its own, and they change as it practices on the large model’s answers.',
          },
        },
      ],
    },
    {
      id: 'quiz-nine-thousand',
      type: 'single',
      objective: 'prepare-data',
      prompt: {
        es: 'Para ajustar un modelo, Fátima puede usar 9,000 conversaciones sin revisar, con repetidas y respuestas que se contradicen. También tiene 500 que dos personas revisaron y que cubren los temas en la proporción real. ¿Con qué conviene empezar?',
        en: 'To tune a model, Fátima can use 9,000 unreviewed conversations, with repeats and answers that contradict each other. She also has 500 that two people reviewed and that cover the topics in their real proportion. What should she start with?',
      },
      options: [
        {
          id: 'reviewed-set',
          text: {
            es: 'Con las 500 revisadas, porque unos cientos buenos pueden bastar',
            en: 'The 500 reviewed, because a few hundred good ones can be enough',
          },
          correct: true,
          why: {
            es: 'Son coherentes y se parecen a los casos reales. Conviene apartar una parte para medir. Si aparecen huecos, Fátima puede revisar más conversaciones sobre esos temas.',
            en: 'They are consistent and look like the real cases. Some should be set aside for measuring. If gaps show up, Fátima can review more conversations on those topics.',
          },
        },
        {
          id: 'errors-cancel',
          text: {
            es: 'Con las 9,000, porque entre tantas los errores se compensan',
            en: 'The 9,000, because among so many the errors cancel out',
          },
          correct: false,
          why: {
            es: 'Un error repetido pesa más, como el del aceite en el laboratorio. La cantidad no distingue lo correcto de lo frecuente.',
            en: 'A repeated error weighs more, like the one about oil in the lab. Quantity doesn’t tell what is right from what is common.',
          },
        },
        {
          id: 'mix-all',
          text: {
            es: 'Con las 9,500 juntas, porque las revisadas corrigen a las demás',
            en: 'All 9,500 together, because the reviewed ones correct the rest',
          },
          correct: false,
          why: {
            es: 'El modelo no sabe cuáles revisó alguien. Las 500 quedarían en minoría frente a 9,000 sin revisar.',
            en: 'The model can’t tell which ones someone reviewed. The 500 would be outnumbered by 9,000 unreviewed ones.',
          },
        },
        {
          id: 'wait-for-millions',
          text: {
            es: 'Con ninguna, porque un ajuste fino necesita millones de ejemplos',
            en: 'Neither, because fine-tuning needs millions of examples',
          },
          correct: false,
          why: {
            es: 'Las cantidades enormes son del entrenamiento previo. Un ajuste fino parte de un modelo que ya pasó por él.',
            en: 'Enormous amounts belong to pre-training. Fine-tuning starts from a model that has already been through it.',
          },
        },
      ],
    },
    {
      id: 'quiz-pet-insurer',
      type: 'multiple',
      objective: 'prepare-data',
      prompt: {
        es: 'Una aseguradora de mascotas encuentra dos fallas en su modelo ajustado. En una respuesta escribió la dirección de una clienta que estaba en los ejemplos. Y casi nunca contesta como quiere la empresa cuando le preguntan por aves: son la cuarta parte de las consultas y no aparecen en los ejemplos. ¿Qué dos cambios conviene hacer antes de entrenar otra vez? Elija dos.',
        en: 'A pet insurer finds two faults in its tuned model. In one answer it wrote the address of a customer who was in the examples. And it hardly ever answers the way the company wants when people ask about birds, which are a quarter of the questions and don’t appear in the examples. Which two changes should it make before training again? Choose two.',
      },
      options: [
        {
          id: 'strip-personal',
          text: {
            es: 'Quitar los datos personales de todos los ejemplos',
            en: 'Remove the personal data from all the examples',
          },
          correct: true,
          why: {
            es: 'El modelo puede repetir lo que vio. Si el dato no está en los ejemplos, no puede aprenderlo de ahí.',
            en: 'The model can repeat what it saw. If the data isn’t in the examples, it can’t learn it from them.',
          },
        },
        {
          id: 'add-birds',
          text: {
            es: 'Agregar consultas reales sobre aves con respuestas revisadas',
            en: 'Add real questions about birds with reviewed answers',
          },
          correct: true,
          why: {
            es: 'Mejora la representatividad. Cerca de la cuarta parte de los ejemplos debería tratar de aves, como en las consultas.',
            en: 'It improves representativeness. About a quarter of the examples should be about birds, as in the questions.',
          },
        },
        {
          id: 'remove-labels',
          text: {
            es: 'Borrar las respuestas para que el modelo escriba las suyas',
            en: 'Delete the answers so that the model writes its own',
          },
          correct: false,
          why: {
            es: 'Sin respuestas, el ajuste no tiene qué imitar. El modelo seguiría sin saber cómo quiere contestar la aseguradora.',
            en: 'Without answers, tuning has nothing to imitate. The model still wouldn’t know how the insurer wants to answer.',
          },
        },
        {
          id: 'double-dogs',
          text: {
            es: 'Duplicar los ejemplos de perros y gatos, que salen bien',
            en: 'Double the examples about dogs and cats, which go well',
          },
          correct: false,
          why: {
            es: 'Aumentaría la diferencia con las aves, y las copias no enseñan nada nuevo sobre perros ni gatos.',
            en: 'That would widen the gap with birds, and copies teach nothing new about dogs or cats.',
          },
        },
        {
          id: 'use-held-out',
          text: {
            es: 'Entrenar también con los ejemplos apartados para medir',
            en: 'Train on the examples set aside for measuring as well',
          },
          correct: false,
          why: {
            es: 'La aseguradora se quedaría sin casos que el modelo no haya visto, y no podría saber si las dos fallas se arreglaron.',
            en: 'The insurer would have no cases left that the model hasn’t seen, and couldn’t tell whether the two faults were fixed.',
          },
        },
      ],
    },
    {
      id: 'quiz-same-examples',
      type: 'single',
      objective: 'prepare-data',
      prompt: {
        es: 'Iván ajusta un modelo con 480 ejemplos y lo mide con esos mismos 480. Contesta bien 470. Nunca midió el modelo sin ajustar. ¿Qué puede afirmar?',
        en: 'Iván tunes a model on 480 examples and measures it on those same 480. It answers 470 correctly. He never measured the model before tuning. What can he say?',
      },
      options: [
        {
          id: 'only-studied',
          text: {
            es: 'Que el modelo contesta bien casi todos los ejemplos con los que se entrenó',
            en: 'That the model gets almost all the examples it was trained on right',
          },
          correct: true,
          why: {
            es: 'La medición no dice más que eso. Para saber cómo le irá con consultas nuevas, Iván tiene que apartar ejemplos antes de entrenar.',
            en: 'The measurement says no more than that. To know how the model will do on new questions, Iván has to set examples aside before training.',
          },
        },
        {
          id: 'new-questions',
          text: {
            es: 'Que el modelo contestará bien unas 470 de cada 480 consultas nuevas',
            en: 'That the model will answer about 470 of every 480 new questions correctly',
          },
          correct: false,
          why: {
            es: 'El modelo ya había visto esas preguntas con su respuesta. Con consultas nuevas puede irle mucho peor.',
            en: 'The model had already seen those questions with their answers. It may do much worse on new ones.',
          },
        },
        {
          id: 'tuning-helped',
          text: {
            es: 'Que el ajuste mejoró el modelo, porque ahora falla solo diez',
            en: 'That tuning improved the model, because it now misses only ten',
          },
          correct: false,
          why: {
            es: 'Falta el punto de partida. Sin medir el modelo antes, Iván no sabe cuántas contestaba bien sin ajuste.',
            en: 'The baseline is missing. Without measuring the model first, Iván doesn’t know how many it got right before tuning.',
          },
        },
        {
          id: 'surely-memorized',
          text: {
            es: 'Que el modelo tiene sobreajuste, porque acierta demasiado',
            en: 'That the model is overfitting, because it gets too many right',
          },
          correct: false,
          why: {
            es: 'Puede ser, y con estos datos no se sabe. El sobreajuste se nota cuando contesta bien lo conocido y falla con lo nuevo.',
            en: 'It might be, but this data can’t show it. Overfitting shows when a model does well on what it knows and fails on what is new.',
          },
        },
      ],
    },
    {
      id: 'quiz-script-choices',
      type: 'single',
      objective: 'explain-rlhf',
      prompt: {
        es: 'Gerardo usa RLHF con un modelo que escribe diálogos para teatro. Veinte actores compararon 3,000 pares de diálogos y marcaron el mejor de cada par. ¿Para qué sirven esas marcas en el paso siguiente?',
        en: 'Gerardo uses RLHF on a model that writes dialogue for the stage. Twenty actors compared 3,000 pairs of dialogues and marked the better one in each pair. What are those marks used for in the next step?',
      },
      options: [
        {
          id: 'train-reward',
          text: {
            es: 'Para entrenar un modelo que puntúe otros diálogos como lo harían los actores',
            en: 'To train a model that scores other dialogues the way the actors would',
          },
          correct: true,
          why: {
            es: 'Es el modelo de recompensa. Sus puntuaciones guían después al modelo que escribe, que aprende por refuerzo.',
            en: 'That is the reward model. Its scores then guide the model that writes, which learns by reinforcement.',
          },
        },
        {
          id: 'fixed-answers',
          text: {
            es: 'Para guardar los 3,000 diálogos ganadores y mostrarlos cuando alguien pida uno',
            en: 'To store the 3,000 winning dialogues and show them when someone asks for one',
          },
          correct: false,
          why: {
            es: 'Eso sería un archivo de textos. RLHF cambia la manera de escribir del modelo, que luego crea diálogos nuevos.',
            en: 'That would be an archive of texts. RLHF changes the way the model writes, and it then creates new dialogues.',
          },
        },
        {
          id: 'check-truth',
          text: {
            es: 'Para comprobar que los datos históricos que citan los diálogos son correctos',
            en: 'To check that the historical facts quoted in the dialogues are correct',
          },
          correct: false,
          why: {
            es: 'Los actores eligieron el que les gustó más. Un diálogo con una fecha equivocada puede ganar.',
            en: 'The actors picked the one they liked better. A dialogue with a wrong date can win.',
          },
        },
        {
          id: 'pick-vocabulary',
          text: {
            es: 'Para enseñarle primero los términos del teatro, con diálogos sin etiquetar',
            en: 'To teach it the terms of the theater first, with unlabeled dialogues',
          },
          correct: false,
          why: {
            es: 'Eso sería adaptarlo a un dominio. Aquí lo que importa de los datos es la elección de cada actor.',
            en: 'That would be domain adaptation. Here, the part of the data that counts is what each actor chose.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-pre-training',
      front: {
        es: '¿Qué datos usa el entrenamiento previo?',
        en: 'What data does pre-training use?',
      },
      back: {
        es: 'Una enorme cantidad de texto sin etiquetar, de todos los temas. El modelo predice cómo sigue, y el propio texto trae la respuesta.',
        en: 'An enormous amount of unlabeled text on every subject. The model predicts how it goes on, and the text itself holds the answer.',
      },
    },
    {
      id: 'card-continued',
      front: {
        es: '¿En qué se diferencia el entrenamiento previo continuo?',
        en: 'What is different about continued pre-training?',
      },
      back: {
        es: 'Parte de un modelo que ya pasó por el entrenamiento previo y sigue con mucho texto de un solo campo, también sin etiquetar.',
        en: 'It starts from a model that has already been pre-trained and goes on with a lot of text from a single field, also unlabeled.',
      },
    },
    {
      id: 'card-transfer',
      front: {
        es: '¿Por qué un ajuste fino pide muchos menos datos que empezar de cero?',
        en: 'Why does fine-tuning take far less data than starting from scratch?',
      },
      back: {
        es: 'Por la transferencia del aprendizaje: el modelo reutiliza lo que ya sabe del idioma para aprender la tarea nueva.',
        en: 'Because of transfer learning: the model reuses what it already knows about language to learn the new task.',
      },
    },
    {
      id: 'card-instruction-domain',
      front: {
        es: '¿Ajuste de las instrucciones o adaptación a un dominio?',
        en: 'Instruction tuning or domain adaptation?',
      },
      back: {
        es: 'El primero usa pares de instrucción y respuesta, y enseña a hacer lo que se pide. La segunda usa textos de un campo, y enseña su lenguaje.',
        en: 'The first uses pairs of instruction and answer, and teaches the model to do what it is asked. The second uses texts from one field, and teaches its language.',
      },
    },
    {
      id: 'card-distillation',
      front: {
        es: 'En la destilación, ¿qué le pasa al modelo grande?',
        en: 'In distillation, what happens to the large model?',
      },
      back: {
        es: 'Nada. Contesta preguntas, y otro modelo más pequeño aprende de esas respuestas.',
        en: 'Nothing. It answers questions, and another, smaller model learns from those answers.',
      },
    },
    {
      id: 'card-five-questions',
      front: {
        es: '¿Qué cinco cosas se revisan en los datos de un ajuste fino?',
        en: 'What five things do you check in the data for fine-tuning?',
      },
      back: {
        es: 'La selección, el etiquetado, la representatividad, el tamaño y la gobernanza. La guía del examen agrega las preferencias de personas (RLHF).',
        en: 'Curation, labeling, representativeness, size and governance. The exam guide adds people’s preferences (RLHF).',
      },
    },
    {
      id: 'card-measure-twice',
      front: {
        es: '¿Con qué ejemplos se mide un modelo ajustado, y cuándo?',
        en: 'Which examples do you measure a tuned model on, and when?',
      },
      back: {
        es: 'Con ejemplos apartados que el modelo no vio, antes del ajuste y después.',
        en: 'On examples set aside that the model hasn’t seen, before tuning and after.',
      },
    },
    {
      id: 'card-reward-model',
      front: {
        es: 'En RLHF, ¿qué hace el modelo de recompensa?',
        en: 'In RLHF, what does the reward model do?',
      },
      back: {
        es: 'Aprende de lo que eligieron las personas y puntúa respuestas nuevas. Esas puntuaciones guían el ajuste del modelo de lenguaje.',
        en: 'It learns from what people chose and scores new answers. Those scores guide the adjustment of the language model.',
      },
    },
  ],
}
