import type { Lesson } from '@/lib/content/schema'

export const CUSTOMIZATION_TRADEOFFS: Lesson = {
  id: 'customization-tradeoffs',
  title: {
    es: 'Hay varias formas de adaptar un modelo, con costos distintos',
    en: 'There are several ways to adapt a model, at different costs',
  },
  summary: {
    es: 'Una empresa pagó por entrenar un modelo y el problema sigue ahí. Busque el arreglo que pide cada una de sus seis quejas, compare lo que se paga antes de empezar y calcule desde qué volumen conviene entrenar.',
    en: 'A company paid to train a model and the problem is still there. Find the fix that each of its six complaints needs, compare what you pay before you start, and work out how much volume it takes for training to pay off.',
  },
  minutes: 33,
  reviewed: '2026-12-15',
  objectives: [
    {
      id: 'match-approach',
      text: {
        es: 'Asociar un problema del asistente con la forma de adaptar el modelo que lo resuelve.',
        en: 'Match a problem with an assistant to the way of adapting the model that solves it.',
      },
      tasks: ['3.1'],
      sections: ['six-complaints', 'start-without-training', 'facts-or-habits'],
    },
    {
      id: 'order-by-cost',
      text: {
        es: 'Ordenar por datos, tiempo y costo el aprendizaje en contexto, RAG, el ajuste fino, la destilación y el entrenamiento previo.',
        en: 'Order in-context learning, RAG, fine-tuning, distillation and pre-training by data, time and cost.',
      },
      tasks: ['3.1'],
      sections: ['start-without-training', 'what-each-one-costs'],
    },
    {
      id: 'weigh-volume',
      text: {
        es: 'Explicar por qué el volumen decide si se recupera lo que cuesta entrenar.',
        en: 'Explain why volume decides whether training pays for itself.',
      },
      tasks: ['3.1'],
      sections: ['when-training-pays'],
    },
    {
      id: 'compare-rag-and-fine-tuning',
      text: {
        es: 'Distinguir cuándo conviene RAG, cuándo el ajuste fino y cuándo los dos.',
        en: 'Tell when RAG fits, when fine-tuning fits and when to use both.',
      },
      tasks: ['3.1'],
      sections: ['facts-or-habits'],
    },
  ],
  sections: [
    {
      id: 'six-complaints',
      title: {
        es: 'Seis quejas sobre el mismo asistente piden arreglos distintos',
        en: 'Six complaints about one assistant need different fixes',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Amparo Ferrer atiende a los clientes de Paquetería Albufera, una empresa de envíos de Valencia, España. La ayuda un asistente que escribe cartas y contesta preguntas con un modelo de lenguaje. En noviembre la empresa pagó por entrenar ese modelo con sus tarifas. En diciembre subió el recargo por paquete grande, y el asistente sigue citando el de noviembre.',
            en: 'Amparo Ferrer handles customer service at Paquetería Albufera, a parcel delivery company in Valencia, Spain. An assistant that runs on a language model writes letters and answers questions for her. In November the company paid to train that model on its rates. In December the surcharge for large parcels went up, and the assistant still quotes November’s.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La gerenta propone pagar otro entrenamiento. Amparo le pide unos días y anota lo que sus compañeros critican del asistente. Reúne seis quejas.',
            en: 'The manager suggests paying for another round of training. Amparo asks her for a few days and writes down what her coworkers criticize about the assistant. She ends up with six complaints.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Adaptar un modelo a lo que usted necesita se llama [[model-customization|personalización del modelo]] (model customization). Hay varias formas. Con las dos primeras de esta lista el modelo queda igual, y con las demás se entrena:',
            en: 'Adapting a model to what you need is called [[model-customization|model customization]] (personalización del modelo). There are several ways to do it. The first two on this list leave the model as it is, and the rest train one:',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: '**Aprendizaje en contexto** (in-context learning). El modelo sigue los ejemplos que van dentro del prompt, el texto que recibe en cada solicitud. No aprende nada para la próxima vez.',
              en: '**In-context learning** (aprendizaje en contexto). The model follows the examples inside the prompt, the text it receives in each request. It learns nothing for the next time.',
            },
            {
              es: '**RAG**, o generación aumentada por recuperación (retrieval augmented generation). Método que busca primero los fragmentos útiles en sus documentos y los agrega al prompt, para que el modelo responda con ellos.',
              en: '**RAG**, or retrieval augmented generation (generación aumentada por recuperación). A method that first finds the useful chunks in your documents and adds them to the prompt, so the model can answer from them.',
            },
            {
              es: '**Ajuste fino** (fine-tuning). Entrenar un poco más un modelo con ejemplos de su tarea. La guía del examen en español lo llama «refinamiento».[^aif-c01-domain-3-es]',
              en: '**Fine-tuning** (ajuste fino). Training a model a little more on examples of your task. The Spanish exam guide calls it “refinamiento”.[^aif-c01-domain-3-es]',
            },
            {
              es: '**Destilación de modelos** (model distillation). Un modelo pequeño aprende de las respuestas de uno grande.[^bedrock-model-distillation]',
              en: '**Model distillation** (destilación de modelos). A small model learns from the answers of a large one.[^bedrock-model-distillation]',
            },
            {
              es: '**Entrenamiento previo** (pre-training). Primera etapa del entrenamiento, con una enorme cantidad de datos sin etiquetar, es decir, sin la respuesta marcada. Quien crea un modelo desde cero empieza por aquí.',
              en: '**Pre-training** (entrenamiento previo). The first stage of training, on an enormous amount of unlabeled data, which means data without the right answer marked. Anyone who builds a model from scratch starts here.',
            },
            {
              es: '**Entrenamiento previo continuo** (continued pre-training). Seguir esa etapa, en un modelo que ya existe, con mucho texto de un campo y sin etiquetar.',
              en: '**Continued pre-training** (entrenamiento previo continuo). Going on with that stage, in a model that already exists, on a lot of unlabeled text from one field.',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'En el laboratorio, cada queja es un caso. Lea los seis antes de responder y anote cuántos cree que piden entrenar un modelo. Después lleve cada caso por las preguntas hasta su final.',
            en: 'In the lab, each complaint is a case. Read all six before you answer, and write down how many you think need a model to be trained. Then take each case through the questions to its end.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'decision-path',
            questions: [
              {
                id: 'prompt',
                text: {
                  es: '¿Ya responde bien, o le bastan mejores instrucciones y unos ejemplos en el prompt?',
                  en: 'Does it already answer well, or would better instructions and a few examples in the prompt be enough?',
                },
                answers: [
                  {
                    id: 'yes',
                    label: {
                      es: 'Sí',
                      en: 'Yes',
                    },
                    to: 'bill',
                  },
                  {
                    id: 'no',
                    label: {
                      es: 'No',
                      en: 'No',
                    },
                    to: 'facts',
                  },
                ],
              },
              {
                id: 'bill',
                text: {
                  es: '¿El volumen es tan alto que el problema es la factura?',
                  en: 'Is the volume so high that the bill is the problem?',
                },
                answers: [
                  {
                    id: 'yes',
                    label: {
                      es: 'Sí',
                      en: 'Yes',
                    },
                    to: 'distillation',
                  },
                  {
                    id: 'no',
                    label: {
                      es: 'No',
                      en: 'No',
                    },
                    to: 'in-context',
                  },
                ],
              },
              {
                id: 'facts',
                text: {
                  es: '¿Le faltan datos suyos, o datos que cambian?',
                  en: 'Is it missing your own facts, or facts that change?',
                },
                answers: [
                  {
                    id: 'yes',
                    label: {
                      es: 'Sí',
                      en: 'Yes',
                    },
                    to: 'rag',
                  },
                  {
                    id: 'no',
                    label: {
                      es: 'No',
                      en: 'No',
                    },
                    to: 'form',
                  },
                ],
              },
              {
                id: 'form',
                text: {
                  es: '¿Falla la forma o el criterio, y hay cientos de ejemplos revisados?',
                  en: 'Is it getting the form or the judgment wrong, and are there hundreds of reviewed examples?',
                },
                answers: [
                  {
                    id: 'yes',
                    label: {
                      es: 'Sí',
                      en: 'Yes',
                    },
                    to: 'fine-tuning',
                  },
                  {
                    id: 'no',
                    label: {
                      es: 'No',
                      en: 'No',
                    },
                    to: 'language',
                  },
                ],
              },
              {
                id: 'language',
                text: {
                  es: '¿No entiende el lenguaje de su campo, y hay muchísimo texto de ese campo?',
                  en: 'Does it not understand the language of your field, and is there a huge amount of text from it?',
                },
                answers: [
                  {
                    id: 'yes',
                    label: {
                      es: 'Sí',
                      en: 'Yes',
                    },
                    to: 'continued',
                  },
                  {
                    id: 'no',
                    label: {
                      es: 'No',
                      en: 'No',
                    },
                    to: 'none',
                  },
                ],
              },
              {
                id: 'none',
                text: {
                  es: '¿Ningún modelo sirve, y hay millones de presupuesto y un equipo de investigación?',
                  en: 'Is there no model that will do, and is there a budget of millions and a research team?',
                },
                answers: [
                  {
                    id: 'yes',
                    label: {
                      es: 'Sí',
                      en: 'Yes',
                    },
                    to: 'from-zero',
                  },
                  {
                    id: 'no',
                    label: {
                      es: 'No',
                      en: 'No',
                    },
                    to: 'back',
                  },
                ],
              },
            ],
            ends: [
              {
                id: 'in-context',
                label: {
                  es: 'Ejemplos en el prompt',
                  en: 'Examples in the prompt',
                },
                note: {
                  es: 'Puede probarlo hoy y cambiarlo mañana.',
                  en: 'You can try it today and change it tomorrow.',
                },
              },
              {
                id: 'distillation',
                label: {
                  es: 'Destilación',
                  en: 'Distillation',
                },
                note: {
                  es: 'Un modelo pequeño aprende de las respuestas del grande.',
                  en: 'A small model learns from the large one’s answers.',
                },
              },
              {
                id: 'rag',
                label: {
                  es: 'RAG',
                  en: 'RAG',
                },
                note: {
                  es: 'El asistente busca el dato en cada solicitud. Basta con mantener el documento al día y sincronizarlo.',
                  en: 'The assistant looks up the fact in each request. You only have to keep the document current and sync it.',
                },
              },
              {
                id: 'fine-tuning',
                label: {
                  es: 'Ajuste fino',
                  en: 'Fine-tuning',
                },
                note: {
                  es: 'Los ejemplos revisados cambian el modelo.',
                  en: 'The reviewed examples change the model.',
                },
              },
              {
                id: 'continued',
                label: {
                  es: 'Entrenamiento previo continuo',
                  en: 'Continued pre-training',
                },
                note: {
                  es: 'Lee mucho texto del campo, sin etiquetas.',
                  en: 'It reads a lot of text from the field, without labels.',
                },
              },
              {
                id: 'from-zero',
                label: {
                  es: 'Entrenar desde cero',
                  en: 'Training from scratch',
                },
                note: {
                  es: 'Solo cuando nada de lo que existe sirve.',
                  en: 'Only when nothing that exists will do.',
                },
              },
              {
                id: 'back',
                label: {
                  es: 'Volver al prompt y reunir ejemplos',
                  en: 'Back to the prompt, and collect examples',
                },
                note: {
                  es: 'Falta saber qué tiene que mejorar.',
                  en: 'It is not clear yet what has to improve.',
                },
              },
            ],
            cases: [
              {
                id: 'cold',
                text: {
                  es: 'Las cartas suenan frías. Hay tres cartas de muestra con el tono que la empresa quiere',
                  en: 'The letters sound cold. There are three sample letters with the tone the company wants',
                },
                path: [
                  {
                    question: 'prompt',
                    answer: 'yes',
                    why: {
                      es: 'Tres muestras en el prompt enseñan el tono.',
                      en: 'Three samples in the prompt show the tone.',
                    },
                  },
                  {
                    question: 'bill',
                    answer: 'no',
                    why: {
                      es: 'Son pocas cartas al día.',
                      en: 'It is a few letters a day.',
                    },
                  },
                ],
              },
              {
                id: 'surcharge',
                text: {
                  es: 'El recargo por paquete grande cambia cada mes, y el asistente cita el del mes pasado',
                  en: 'The surcharge for large parcels changes every month, and the assistant quotes last month’s',
                },
                path: [
                  {
                    question: 'prompt',
                    answer: 'no',
                    why: {
                      es: 'Ningún ejemplo le dice el recargo de hoy.',
                      en: 'No example tells it today’s surcharge.',
                    },
                  },
                  {
                    question: 'facts',
                    answer: 'yes',
                    why: {
                      es: 'Es un dato de la empresa y cambia cada mes.',
                      en: 'It is the company’s own fact and it changes every month.',
                    },
                  },
                ],
              },
              {
                id: 'codes',
                text: {
                  es: 'Confunde los 40 códigos de incidentes, aun con reglas y ejemplos en el prompt. Hay 6,000 incidentes ya codificados por personas',
                  en: 'It confuses the 40 incident codes, even with rules and examples in the prompt. There are 6,000 incidents already coded by people',
                },
                path: [
                  {
                    question: 'prompt',
                    answer: 'no',
                    why: {
                      es: 'El prompt ya lleva reglas y ejemplos, y sigue confundiéndolos.',
                      en: 'The prompt already has rules and examples, and it still confuses them.',
                    },
                  },
                  {
                    question: 'facts',
                    answer: 'no',
                    why: {
                      es: 'El incidente está bien descrito. Falla al elegir el código.',
                      en: 'The incident is well described. The mistake is in the choice of code.',
                    },
                  },
                  {
                    question: 'form',
                    answer: 'yes',
                    why: {
                      es: 'Falla el criterio, y hay 6,000 ejemplos revisados.',
                      en: 'The model judges badly, and there are 6,000 reviewed examples.',
                    },
                  },
                ],
              },
              {
                id: 'two-million',
                text: {
                  es: 'El modelo grande clasifica bien 2 millones de notas de entrega al mes, pero cuesta demasiado. Uno pequeño, con el mismo prompt, falla',
                  en: 'The large model does well at classifying 2 million delivery notes a month, but it costs too much. A small one, with the same prompt, gets them wrong',
                },
                path: [
                  {
                    question: 'prompt',
                    answer: 'yes',
                    why: {
                      es: 'El modelo grande ya clasifica bien.',
                      en: 'The large model already classifies well.',
                    },
                  },
                  {
                    question: 'bill',
                    answer: 'yes',
                    why: {
                      es: 'La queja es por el costo: el volumen es enorme y el modelo pequeño no basta.',
                      en: 'The complaint is about the cost: the volume is huge and the small model isn’t enough.',
                    },
                  },
                ],
              },
              {
                id: 'lab',
                text: {
                  es: 'El equipo de empaques tiene un archivo enorme de informes, y el modelo no sigue su lenguaje',
                  en: 'The packaging team has an enormous archive of reports, and the model does not follow their language',
                },
                path: [
                  {
                    question: 'prompt',
                    answer: 'no',
                    why: {
                      es: 'Unos ejemplos no enseñan un vocabulario entero.',
                      en: 'A few examples do not teach a whole vocabulary.',
                    },
                  },
                  {
                    question: 'facts',
                    answer: 'no',
                    why: {
                      es: 'Los datos están en los informes. Lo que falla es el lenguaje.',
                      en: 'The facts are in the reports. What it gets wrong is the language.',
                    },
                  },
                  {
                    question: 'form',
                    answer: 'no',
                    why: {
                      es: 'Los informes no traen respuestas revisadas.',
                      en: 'The reports have no reviewed answers.',
                    },
                  },
                  {
                    question: 'language',
                    answer: 'yes',
                    why: {
                      es: 'No sigue el lenguaje de los informes, y el archivo es enorme.',
                      en: 'It doesn’t follow the language of the reports, and the archive is enormous.',
                    },
                  },
                ],
              },
              {
                id: 'own-model',
                text: {
                  es: 'La gerenta quiere «un modelo propio», como el de un competidor. Dice que el de hoy responde mal, pero no sabe decir en qué',
                  en: 'The manager wants “our own model”, like a competitor’s. She says the current one answers badly, but can’t say how',
                },
                path: [
                  {
                    question: 'prompt',
                    answer: 'no',
                    why: {
                      es: 'Dice que responde mal. Sin saber en qué, nadie puede corregir el prompt.',
                      en: 'She says it answers badly. Without knowing how, nobody can fix the prompt.',
                    },
                  },
                  {
                    question: 'facts',
                    answer: 'no',
                    why: {
                      es: 'No dice que falte ningún dato.',
                      en: 'She doesn’t say that any fact is missing.',
                    },
                  },
                  {
                    question: 'form',
                    answer: 'no',
                    why: {
                      es: 'Nadie sabe qué falla, así que tampoco hay ejemplos revisados.',
                      en: 'Nobody knows what is wrong, so there are no reviewed examples either.',
                    },
                  },
                  {
                    question: 'language',
                    answer: 'no',
                    why: {
                      es: 'La gerenta no se queja del lenguaje.',
                      en: 'The manager isn’t complaining about the language.',
                    },
                  },
                  {
                    question: 'none',
                    answer: 'no',
                    why: {
                      es: 'Nadie ha probado otros modelos, y el caso no habla de ese presupuesto.',
                      en: 'Nobody has tried other models, and the case says nothing about that kind of budget.',
                    },
                  },
                ],
              },
            ],
            finding: {
              es: 'Solo tres de las seis quejas pedían entrenar un modelo. La del «modelo propio» no decía qué falla, y sin eso no hay nada que entrenar.',
              en: 'Only three of the six complaints called for training a model. The one about “our own model” didn’t say what was wrong, and without that there is nothing to train.',
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Compare el número que anotó con lo que encontró. Hay que entrenar un modelo para los 40 códigos de incidentes, los 2 millones de notas de entrega y los informes de empaques, cada vez de una forma distinta. El recargo, por el que la empresa ya pagó un entrenamiento, se arregla con RAG. A las cartas frías les bastan tres muestras en el prompt.',
            en: 'Compare the number you wrote down with what you found. The 40 incident codes, the 2 million delivery notes and the packaging reports need a model to be trained, in a different way each time. The surcharge, the reason the company already paid for training, is fixed with RAG. For the cold letters, three samples in the prompt are enough.',
          },
        },
      ],
    },
    {
      id: 'start-without-training',
      title: {
        es: 'Empiece por lo que no cambia el modelo',
        en: 'Start with what leaves the model unchanged',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'La empresa vuelve al modelo que usaba antes del entrenamiento. Amparo pone en el prompt tres cartas de muestra, y esa misma tarde las cartas del asistente suenan más amables. Los ejemplos van dentro del prompt. El modelo los sigue en esa solicitud y no los recuerda en la siguiente.[^prompting-provide-examples][^few-shot-paper] Por eso van en todas las solicitudes, y la empresa los paga cada vez como tokens de entrada (input tokens), las piezas de texto que recibe el modelo.',
            en: 'The company goes back to the model it used before the training. Amparo puts three sample letters in the prompt, and that same afternoon the assistant’s letters sound warmer. The examples go inside the prompt. The model follows them in that request and does not remember them in the next one.[^prompting-provide-examples][^few-shot-paper] That is why they go in every request, and the company pays for them each time as input tokens (tokens de entrada), the pieces of text the model receives.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Para el recargo, Amparo carga la tabla de tarifas en una base de conocimientos (knowledge base), un conjunto de documentos propios en el que el asistente busca antes de responder. Cada mes alguien cambia la tabla y sincroniza, para que la base procese el cambio. RAG no cambia el modelo. Para corregir una respuesta, corrija el documento y vuelva a sincronizar.[^bedrock-knowledge-base-sync]',
            en: 'For the surcharge, Amparo loads the rate table into a knowledge base (base de conocimientos), a collection of the company’s own documents that the assistant searches before it answers. Each month someone changes the table and syncs, so that the knowledge base processes the change. RAG does not change the model. To correct an answer, correct the document and sync again.[^bedrock-knowledge-base-sync]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'RAG también tiene su costo. Alguien tiene que mantener los documentos y la búsqueda, y los fragmentos que encuentra se pagan en cada solicitud, igual que los ejemplos. Si Amazon Bedrock administra la base, AWS cobra además por los datos que guarda y por cada búsqueda.[^bedrock-pricing]',
            en: 'RAG has a cost too. Someone has to maintain the documents and the search, and the chunks it finds are paid for in every request, just like the examples. If Amazon Bedrock manages the knowledge base, AWS also charges for the data it stores and for each search.[^bedrock-pricing]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Si algo sale mal con los ejemplos o con RAG, Amparo quita una carta o corrige la tabla, y el modelo sigue como estaba. AWS recomienda este orden: empezar por el prompt, considerar RAG y entrenar cuando eso no alcance.[^generative-ai-lens-genops05-bp01]',
            en: 'If something goes wrong with the examples or with RAG, Amparo takes out a letter or corrects the table, and the model stays as it was. AWS recommends this order: start with the prompt, consider RAG, and train when those aren’t enough.[^generative-ai-lens-genops05-bp01]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-opera-programs',
            type: 'single',
            objective: 'match-approach',
            prompt: {
              es: 'Una compañía de ópera escribe sus programas de mano con un modelo. Quiere que sigan un estilo nuevo, del que hay cuatro programas de muestra. También tienen que decir quién canta, y el reparto cambia de una función a otra. ¿Qué conviene probar primero?',
              en: 'An opera company writes its programs with a model. It wants them to follow a new style, and it has four sample programs. They also have to say who is singing, and the cast changes from one performance to the next. What should it try first?',
            },
            options: [
              {
                id: 'samples-and-search',
                text: {
                  es: 'Poner las muestras en el prompt y buscar el reparto en una lista al día.',
                  en: 'Put the samples in the prompt and look up the cast in an up-to-date list.',
                },
                correct: true,
                why: {
                  es: 'Las muestras enseñan el estilo en cada solicitud, y el reparto sale de un documento que la compañía corrige cuando alguien se enferma. El modelo queda igual.',
                  en: 'The samples show the style in each request, and the cast comes from a document the company corrects when someone falls ill. The model stays the same.',
                },
              },
              {
                id: 'tune-everything',
                text: {
                  es: 'Hacer un ajuste fino con las muestras y el reparto de toda la temporada.',
                  en: 'Fine-tune the model on the samples and the cast for the whole season.',
                },
                correct: false,
                why: {
                  es: 'Cuatro muestras son muy pocas para entrenar. Y si otra cantante toma el papel, el modelo puede seguir nombrando a la que vio en el entrenamiento.',
                  en: 'Four samples are far too few to train on. And if a singer is replaced, the model may go on naming the one it saw in training.',
                },
              },
              {
                id: 'send-once',
                text: {
                  es: 'Enviar las muestras y el reparto una sola vez, para que el modelo los aprenda.',
                  en: 'Send the samples and the cast just once, so that the model learns them.',
                },
                correct: false,
                why: {
                  es: 'El modelo no guarda lo que recibe en una solicitud. En la siguiente, las muestras y el reparto tienen que ir otra vez.',
                  en: 'The model doesn’t keep what it receives in a request. In the next one, the samples and the cast have to go in again.',
                },
              },
              {
                id: 'larger-model',
                text: {
                  es: 'Pasar a un modelo más grande, que sabrá más de ópera y de estilos.',
                  en: 'Switch to a larger model, which will know more about opera and style.',
                },
                correct: false,
                why: {
                  es: 'Puede saber más de ópera, pero no quién canta esta noche ni cómo escribe esta compañía. Esos datos tiene que dárselos ella.',
                  en: 'It may know more about opera, but not who is singing tonight or how this company writes. The company has to supply that.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'what-each-one-costs',
      title: {
        es: 'Entrenar cambia el modelo y hay que pagarlo antes de usarlo',
        en: 'Training changes the model, and you pay before you use it',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Las demás formas entrenan un modelo. Antes de la primera respuesta hay que reunir datos, pagar el entrenamiento y esperar a que termine. La tabla empieza por lo que suele pedir menos por adelantado y termina con lo que pide más.',
            en: 'The other ways train a model. Before the first answer you have to collect data, pay for the training and wait for it to finish. The table starts with what usually asks for the least up front and ends with what asks for the most.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Lo que pide cada forma de adaptar un modelo',
            en: 'What each way of adapting a model asks for',
          },
          columns: [
            { es: 'Forma', en: 'Approach' },
            { es: 'Qué reunir', en: 'What to collect' },
            { es: 'Costo y tiempo', en: 'Cost and time' },
          ],
          rows: [
            [
              { es: 'Aprendizaje en contexto', en: 'In-context learning' },
              { es: 'Unos pocos ejemplos', en: 'A few examples' },
              {
                es: 'Nada por adelantado. Los ejemplos se pagan en cada solicitud',
                en: 'Nothing up front. You pay for the examples in every request',
              },
            ],
            [
              { es: 'RAG', en: 'RAG' },
              {
                es: 'Sus documentos, al día',
                en: 'Your documents, kept current',
              },
              {
                es: 'Preparar la búsqueda. Un documento nuevo entra en minutos,[^rag-vs-fine-tuning] y los fragmentos se pagan en cada solicitud',
                en: 'Setting up the search. A new document goes in within minutes,[^rag-vs-fine-tuning] and you pay for the chunks in every request',
              },
            ],
            [
              { es: 'Ajuste fino', en: 'Fine-tuning' },
              {
                es: 'Cientos o miles de ejemplos revisados, según la tarea[^fine-tune-prepare-data-understanding]',
                en: 'Hundreds or thousands of reviewed examples, depending on the task[^fine-tune-prepare-data-understanding]',
              },
              {
                es: 'Revisar los ejemplos. Después, entrenar toma de unas horas a varios días, según el tamaño del modelo[^rag-vs-fine-tuning]',
                en: 'Reviewing the examples. Then training takes a few hours to days, depending on the size of the model[^rag-vs-fine-tuning]',
              },
            ],
            [
              { es: 'Destilación', en: 'Distillation' },
              {
                es: 'Prompts de la tarea. El modelo grande escribe las respuestas',
                en: 'Prompts for the task. The large model writes the answers',
              },
              {
                es: 'Generar esas respuestas y después hacer un ajuste fino del modelo pequeño[^bedrock-model-distillation]',
                en: 'Generating those answers, then fine-tuning the small model[^bedrock-model-distillation]',
              },
            ],
            [
              {
                es: 'Entrenamiento previo continuo',
                en: 'Continued pre-training',
              },
              {
                es: 'Muchísimo texto del campo, sin etiquetar',
                en: 'A huge amount of unlabeled text from the field',
              },
              {
                es: 'Entrenar con todo ese texto y, por lo general, un ajuste después[^nova2-userguide-nova-cpt]',
                en: 'Training on all that text and, usually, some tuning afterward[^nova2-userguide-nova-cpt]',
              },
            ],
            [
              {
                es: 'Entrenamiento previo, desde cero',
                en: 'Pre-training, from scratch',
              },
              {
                es: 'Una enorme cantidad de texto variado',
                en: 'An enormous amount of varied text',
              },
              {
                es: 'Millones de dólares. Entrenarlo puede tomar meses[^what-are-foundation-models]',
                en: 'Millions of dollars. Training it can take months[^what-are-foundation-models]',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'El ajuste fino y la destilación pueden cambiar de lugar. En el primero, varias personas revisan los ejemplos. En la segunda los escribe el modelo grande, y Amazon Bedrock puede cobrar esas respuestas.[^bedrock-model-distillation]',
            en: 'Fine-tuning and distillation can swap places. In fine-tuning, people review the examples. In distillation the large model writes them, and Amazon Bedrock may charge for those answers.[^bedrock-model-distillation]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El gasto sigue después de entrenar. Albufera entrenó su modelo en Amazon Bedrock, el servicio de AWS que da acceso a modelos de varias empresas.[^what-is-bedrock] AWS cobra por guardarlo, cada mes y por cada modelo.[^bedrock-custom-models] Albufera ya no lo usa, pero lo sigue pagando.',
            en: 'The spending goes on after training. Albufera trained its model in Amazon Bedrock, the AWS service that gives access to models from several companies.[^what-is-bedrock] AWS charges for storing it, per month and per model.[^bedrock-custom-models] Albufera no longer uses it but still pays for it.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Usarlo se paga aparte. Muchos modelos personalizados necesitan Provisioned Throughput (rendimiento aprovisionado), que es capacidad apartada a un precio fijo por hora, y algunos funcionan con pago por uso (on-demand). Consulte la página del modelo.[^bedrock-provisioned-throughput][^deploy-custom-model-on-demand]',
            en: 'Using it is billed separately. Many customized models need Provisioned Throughput (rendimiento aprovisionado), which is capacity set aside at a fixed price per hour, and some work on demand (pago por uso). Check the model’s page.[^bedrock-provisioned-throughput][^deploy-custom-model-on-demand]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Un modelo entrenado también envejece. Según una guía de AWS para el sector de la salud, cada 6 a 12 meses salen modelos nuevos, y pueden alcanzar al que usted ajustó.[^generative-ai-nlp-healthcare-fine-tuning] Quizá el nuevo responda igual de bien solo con el prompt. Si no, hay que entrenarlo también.',
            en: 'A trained model also ages. According to an AWS guide for healthcare, new models come out every 6 to 12 months, and they can catch up with the one you tuned.[^generative-ai-nlp-healthcare-fine-tuning] The new one may answer just as well with the prompt alone. If it doesn’t, you have to train it too.',
          },
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: '«Personalizar» abarca más en la guía del examen',
            en: '“Customization” covers more in the exam guide',
          },
          body: {
            es: 'La guía pone bajo ese nombre el entrenamiento previo, el ajuste fino, el aprendizaje en contexto, RAG y la destilación.[^aif-c01-domain-3] En la documentación de Amazon Bedrock, personalizar un modelo es entrenarlo con sus datos.[^bedrock-custom-models]',
            en: 'The guide puts pre-training, fine-tuning, in-context learning, RAG and distillation under that name.[^aif-c01-domain-3] In the Amazon Bedrock documentation, customizing a model means training it on your data.[^bedrock-custom-models]',
          },
        },
      ],
    },
    {
      id: 'when-training-pays',
      title: {
        es: 'El costo inicial se recupera con volumen',
        en: 'It takes volume to recover the upfront cost',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'El asistente tiene otra tarea, y esa la hace bien. Cada mes lee 20,000 quejas de clientes y manda cada una a la oficina que la atiende. Usa un modelo grande con un prompt largo, lleno de ejemplos, y la gerenta quiere bajar la factura.',
            en: 'The assistant has another job, and it does that one well. Every month it reads 20,000 complaints from customers and sends each one to the office that deals with it. It uses a large model with a long prompt, full of examples, and the manager wants a smaller bill.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Antes de entrenar para ahorrar, pruebe lo que no exige entrenar. Un modelo más pequeño puede bastar con el mismo prompt. El almacenamiento en caché de prompts (prompt caching) puede abaratar los ejemplos que se repiten,[^bedrock-prompt-caching] y la inferencia por lotes (batch inference) cuesta menos en varios modelos, si la respuesta puede esperar.[^bedrock-batch-inference][^bedrock-pricing] Amparo ya repasó las tres: el modelo pequeño se equivoca de oficina, la caché está encendida y los clientes no pueden esperar.',
            en: 'Before you train to save money, try what needs no training. A smaller model may be enough with the same prompt. Prompt caching (almacenamiento en caché de prompts) can make the examples that repeat cheaper,[^bedrock-prompt-caching] and batch inference (inferencia por lotes) costs less on several models, if the answer can wait.[^bedrock-batch-inference][^bedrock-pricing] Amparo has already been through all three: the small model picks the wrong office, the cache is on and the customers can’t wait.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Queda entrenar un modelo pequeño para esa tarea. Cada solicitud costaría menos, porque el prompt ya no llevaría los ejemplos. El gráfico suma seis meses con precios inventados. Mueva las solicitudes al mes, busque desde cuántas conviene el ajuste fino y responda con ese valor. Después cargue «Todo el grupo», con las solicitudes de todas las empresas del grupo al que pertenece Albufera, y mire qué pasa con la destilación.',
            en: 'That leaves training a small model for that job. Each request would cost less, because the prompt would no longer carry the examples. The chart adds up six months at invented prices. Move the requests a month, find how many it takes for fine-tuning to pay off and answer with that value. Then load “The whole group”, with the requests from every company in the group that Albufera belongs to, and see what happens to distillation.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'cost-meter',
            volume: {
              max: 300000,
              step: 5000,
              start: 20000,
            },
            months: {
              max: 12,
              start: 6,
            },
            plans: [
              {
                id: 'prompt',
                name: {
                  es: 'Modelo grande, prompt largo',
                  en: 'Large model, long prompt',
                },
                note: {
                  es: 'No se entrena nada. Cada solicitud lleva los ejemplos.',
                  en: 'Nothing is trained. Every request carries the examples.',
                },
                perThousand: 12,
              },
              {
                id: 'tuned',
                name: {
                  es: 'Modelo pequeño con ajuste fino',
                  en: 'Small model, fine-tuned',
                },
                note: {
                  es: 'Hay que preparar los datos, entrenar el modelo y mantenerlo.',
                  en: 'You have to prepare the data, train the model and maintain it.',
                },
                setup: 2400,
                monthly: 300,
                perThousand: 2,
              },
              {
                id: 'distilled',
                name: {
                  es: 'Modelo pequeño por destilación',
                  en: 'Small model, distilled',
                },
                note: {
                  es: 'Un modelo aún más pequeño, que aprende de las respuestas del grande.',
                  en: 'An even smaller model, which learns from the large one’s answers.',
                },
                setup: 3600,
                monthly: 300,
                perThousand: 1,
              },
            ],
            jobs: [
              {
                id: 'now',
                label: {
                  es: 'Las quejas de hoy',
                  en: 'Complaints today',
                },
                requests: 20000,
                isLive: true,
              },
              {
                id: 'group',
                label: {
                  es: 'Todo el grupo',
                  en: 'The whole group',
                },
                requests: 200000,
                isLive: true,
              },
            ],
            goal: 'tuned',
            finding: {
              es: 'Con 70,000 solicitudes al mes, el ajuste fino y el prompt largo cuestan lo mismo en seis meses. Con más, el ajuste fino cuesta menos.',
              en: 'At 70,000 requests a month, fine-tuning and the long prompt cost the same over six months. With more, fine-tuning costs less.',
            },
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'De qué se compone la cuenta de seis meses, en dólares',
            en: 'What makes up the six-month bill, in dollars',
          },
          columns: [
            { es: 'Opción', en: 'Choice' },
            { es: 'Costo fijo', en: 'Fixed cost' },
            { es: 'Cada 1,000 solicitudes', en: 'Each 1,000 requests' },
          ],
          rows: [
            [
              { es: 'Prompt largo', en: 'Long prompt' },
              { es: '0', en: '0' },
              { es: '12', en: '12' },
            ],
            [
              { es: 'Ajuste fino', en: 'Fine-tuning' },
              { es: '4,200', en: '4,200' },
              { es: '2', en: '2' },
            ],
            [
              { es: 'Destilación', en: 'Distillation' },
              { es: '5,400', en: '5,400' },
              { es: '1', en: '1' },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Preparar el ajuste fino cuesta 2,400 dólares, y mantenerlo, 300 al mes. En seis meses son los 4,200 de la tabla. A cambio, cada 1,000 solicitudes cuestan 10 dólares menos. Para recuperar el costo fijo hacen falta 420,000 solicitudes, que son 70,000 al mes. Con ese volumen, el prompt largo y el ajuste fino cuestan 5,040 dólares cada uno, y ese cruce es el [[break-even-point|punto de equilibrio]] (break-even point).',
            en: 'Preparing the fine-tuned model costs $2,400, and maintaining it costs $300 a month. Over six months that is the $4,200 in the table. In return, every 1,000 requests cost $10 less. Recovering the fixed cost takes 420,000 requests, which is 70,000 a month. At that volume the long prompt and fine-tuning cost $5,040 each, and that crossing is the [[break-even-point|break-even point]] (punto de equilibrio).',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El tiempo también cuenta. Si pone «Meses» en 12, el punto de equilibrio baja a 50,000, porque hay más meses para recuperar la preparación. A Amparo ni eso le sirve. Aunque la preparación fuera gratis, con 20,000 quejas el modelo ajustado le costaría 340 dólares al mes y el prompt largo, 240. Se queda con el prompt largo.',
            en: 'Time counts too. If you set “Months” to 12, the break-even point drops to 50,000, because there are more months to recover the preparation. Not even that helps Amparo. Even if the preparation were free, with 20,000 complaints the tuned model would cost her $340 a month, against $240 for the long prompt. She keeps the long prompt.',
          },
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'La cuenta depende de lo que supusimos',
            en: 'The bill depends on what we assumed',
          },
          body: {
            es: 'Con «Todo el grupo» y seis meses, la destilación alcanza al ajuste fino, y con más solicitudes gana, porque le dimos un modelo aún más pequeño. También supusimos que los modelos entrenados se pagan por uso. Con Provisioned Throughput, casi todo el costo sería fijo y las líneas se cruzarían en otro punto. La cuenta tampoco mide la calidad. La destilación busca que el modelo pequeño se acerque a la del grande en una tarea,[^bedrock-custom-models] así que mida los dos con los mismos casos antes de cambiar.',
            en: 'With “The whole group” and six months, distillation catches up with fine-tuning, and with more requests it wins, because we gave it an even smaller model. We also assumed that you pay for the trained models on demand. With Provisioned Throughput almost all of the cost would be fixed, and the lines would cross at a different point. The bill doesn’t measure quality either. Distillation aims to bring the small model close to the large one’s quality on one task,[^bedrock-custom-models] so measure both on the same cases before you switch.',
          },
        },
      ],
    },
    {
      id: 'facts-or-habits',
      title: {
        es: 'Para datos que cambian, RAG; para la forma de responder, ajuste fino',
        en: 'For facts that change, RAG; for the way it answers, fine-tuning',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'El entrenamiento de noviembre falló porque intentaba enseñar un dato. El modelo practicó con ejemplos que traían el recargo de ese mes, y en diciembre lo siguió repitiendo. El ajuste fino sirve para enseñar cómo responder: un tono, un formato, un criterio. Para los datos, AWS aconseja considerar RAG.[^fine-tune-prepare-data-understanding][^sagemaker-customizing-models]',
            en: 'November’s training failed because it tried to teach a fact. The model practiced on examples that carried that month’s surcharge, and went on repeating it in December. Fine-tuning is for teaching how to answer: a tone, a format, a way of deciding. For facts, AWS advises considering RAG.[^fine-tune-prepare-data-understanding][^sagemaker-customizing-models]',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Dos arreglos para dos problemas[^rag-vs-fine-tuning]',
            en: 'Two fixes for two problems[^rag-vs-fine-tuning]',
          },
          columns: [
            { es: 'Pregunta', en: 'Question' },
            { es: 'RAG', en: 'RAG' },
            { es: 'Ajuste fino', en: 'Fine-tuning' },
          ],
          rows: [
            [
              { es: '¿Qué aporta?', en: 'What does it add?' },
              {
                es: 'Datos de sus documentos',
                en: 'Facts from your documents',
              },
              { es: 'Una forma de responder', en: 'A way of answering' },
            ],
            [
              { es: '¿Y si el dato cambia?', en: 'What if the fact changes?' },
              {
                es: 'Se corrige el documento y se sincroniza',
                en: 'You correct the document and sync',
              },
              {
                es: 'Hay que entrenar otra vez',
                en: 'You have to train again',
              },
            ],
            [
              {
                es: '¿Puede mostrar la fuente?',
                en: 'Can it show its source?',
              },
              {
                es: 'Sí, el documento que encontró',
                en: 'Yes, the document it found',
              },
              {
                es: 'No. El modelo no sabe decir de qué ejemplo salió la respuesta',
                en: 'No. The model can’t say which example the answer came from',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'A veces hacen falta los dos, y se pueden combinar.[^rag-vs-fine-tuning] Cuando un paquete llega roto, el asistente tiene que elegir uno de los 40 códigos de incidentes y decir cuánto paga la empresa ese mes. Para elegir el código hace falta un criterio que el prompt no logró enseñar. Las personas ya lo aplicaron en 6,000 incidentes, y con un ajuste fino el modelo puede aprenderlo de ahí. El monto cambia cada mes, y lo trae RAG.',
            en: 'Sometimes you need both, and they can be combined.[^rag-vs-fine-tuning] When a parcel arrives broken, the assistant has to choose one of the 40 incident codes and say how much the company pays that month. Choosing the code takes judgment that the prompt couldn’t teach. People have already applied theirs to 6,000 incidents, and with fine-tuning the model can learn from those. The amount changes every month, and RAG brings it.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-rare-books',
            type: 'single',
            objective: 'compare-rag-and-fine-tuning',
            prompt: {
              es: 'Una tienda de libros antiguos escribe con un modelo la ficha de cada ejemplar. Aun con instrucciones y diez ejemplos en el prompt, el modelo no aplica bien el criterio de la tienda para describir el estado de los libros. Hay 4,000 fichas revisadas. Cada ficha lleva también el precio, que puede cambiar de un día a otro. ¿Qué conviene?',
              en: 'A rare book dealer has a model write the entry for each book. Even with instructions and ten examples in the prompt, the model doesn’t apply the shop’s criteria for describing a book’s condition. There are 4,000 reviewed entries. Each entry also gives the price, which can change from one day to the next. What fits?',
            },
            options: [
              {
                id: 'tune-criteria-rag-prices',
                text: {
                  es: 'Ajuste fino para el criterio y RAG para los precios.',
                  en: 'Fine-tuning for the criteria and RAG for the prices.',
                },
                correct: true,
                why: {
                  es: 'El criterio es una forma de trabajar, y las 4,000 fichas la muestran. El precio se busca en la lista del día cada vez que el modelo escribe una ficha.',
                  en: 'The criteria are a way of working, and the 4,000 entries show it. The price is looked up in the day’s list each time the model writes an entry.',
                },
              },
              {
                id: 'rag-criteria-tune-prices',
                text: {
                  es: 'RAG para el criterio y ajuste fino para los precios.',
                  en: 'RAG for the criteria and fine-tuning for the prices.',
                },
                correct: false,
                why: {
                  es: 'Está al revés. Un precio aprendido en el entrenamiento queda viejo en cuanto cambia, y volver a entrenar toma de horas a días.',
                  en: 'It is the other way around. A price learned in training is out of date as soon as it changes, and training again takes hours to days.',
                },
              },
              {
                id: 'tune-both',
                text: {
                  es: 'Ajuste fino para las dos cosas, con los precios de hoy.',
                  en: 'Fine-tuning for both, using today’s prices.',
                },
                correct: false,
                why: {
                  es: 'El criterio mejoraría. Los precios serían los de hoy, y si mañana cambia uno habría que entrenar otra vez.',
                  en: 'The criteria would improve. The prices would be today’s, and if one changes tomorrow the shop would have to train again.',
                },
              },
              {
                id: 'rag-both',
                text: {
                  es: 'RAG para las dos cosas, con la lista de precios.',
                  en: 'RAG for both, using the price list.',
                },
                correct: false,
                why: {
                  es: 'La lista trae los precios al día y no dice cómo describir una mancha o un lomo roto. Ese criterio está en las fichas revisadas.',
                  en: 'The list has the current prices and doesn’t say how to describe a stain or a broken spine. Those criteria are in the reviewed entries.',
                },
              },
            ],
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Amparo vuelve con la gerenta. Las cartas y el recargo ya están arreglados sin otro entrenamiento. Pide un ajuste fino para los códigos. Para los 2 millones de notas de entrega, que siguen saliendo caras aun por lotes, propone probar la destilación: el modelo grande ya las clasifica bien, así que puede escribir los ejemplos.',
            en: 'Amparo goes back to the manager. The letters and the surcharge are already fixed, without more training. She asks for fine-tuning for the codes. For the 2 million delivery notes, which are still too expensive even in batch, she suggests trying distillation: the large model already classifies them well, so it can write the examples.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Al equipo de empaques le pide contar su texto, porque un archivo enorme para una empresa puede ser poco para un entrenamiento previo continuo.[^nova2-userguide-nova-cpt] Si no alcanza, probará un glosario en el prompt. Ayuda con los términos más usados, aunque no enseña todo el lenguaje. El «modelo propio» queda fuera hasta que alguien diga qué responde mal el asistente.',
            en: 'She asks the packaging team to count its text, because an archive that is enormous for a company can be small for continued pre-training.[^nova2-userguide-nova-cpt] If there isn’t enough, she’ll try a glossary in the prompt. It helps with the most common terms, though it doesn’t teach the whole language. “Our own model” stays off the list until someone says what the assistant gets wrong.',
          },
        },
        {
          kind: 'callout',
          tone: 'idea',
          title: {
            es: 'Pruebe primero el cambio más barato que pueda resolverlo',
            en: 'First try the cheapest change that could solve it',
          },
          body: {
            es: 'Sume lo que cuesta empezar, lo que cuesta cada solicitud y el mantenimiento. El ajuste fino se justifica cuando falla la forma de responder, el prompt no bastó y hay ejemplos revisados. Si el asistente ya responde bien y el problema es la factura, pruebe primero un modelo más pequeño, la caché o los lotes. Entrene uno pequeño si eso no basta y el volumen alcanza para recuperar el costo inicial.',
            en: 'Add up the cost of starting, the cost of each request and the upkeep. Fine-tuning makes sense when the way of answering is wrong, the prompt wasn’t enough and there are reviewed examples. If the assistant already answers well and the bill is the problem, try a smaller model, the cache or batch first. Train a small one if that isn’t enough and the volume is high enough to recover the upfront cost.',
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'Pruebe primero el cambio más barato que pueda resolver el problema: el prompt, después RAG y, si no alcanza, el entrenamiento.',
      en: 'First try the cheapest change that could solve the problem: the prompt, then RAG and, if that isn’t enough, training.',
    },
    {
      es: 'El aprendizaje en contexto y RAG no cambian el modelo. Los ejemplos y los fragmentos se pagan en cada solicitud.',
      en: 'In-context learning and RAG don’t change the model. You pay for the examples and the chunks in every request.',
    },
    {
      es: 'El entrenamiento se paga antes de la primera respuesta. Después hay que guardar el modelo, usarlo y, quizá, volver a entrenar cuando salga uno mejor.',
      en: 'You pay for training before the first answer. After that you have to store the model, run it and, perhaps, train again when a better one comes out.',
    },
    {
      es: 'RAG sirve para datos que cambian o que deben mostrar su fuente. El ajuste fino sirve para la forma de responder. Se pueden combinar.',
      en: 'RAG is for facts that change or must show their source. Fine-tuning is for the way the model answers. They can be combined.',
    },
    {
      es: 'Si el problema es la factura, pruebe antes un modelo más pequeño, la caché o los lotes. El costo inicial de entrenar se recupera con muchas solicitudes y con meses de uso.',
      en: 'If the bill is the problem, try a smaller model, the cache or batch first. It takes many requests and months of use to recover the upfront cost of training.',
    },
    {
      es: 'Crear un modelo desde cero cuesta millones de dólares y entrenarlo puede tomar meses. Para responder sobre su negocio, empiece por darle sus documentos a uno que ya existe.',
      en: 'Building a model from scratch costs millions of dollars, and training it can take months. To answer about your business, start by giving your documents to one that already exists.',
    },
  ],
  terms: [
    {
      id: 'model-customization',
      term: { es: 'personalización del modelo', en: 'model customization' },
      definition: {
        es: 'Adaptar un modelo a una tarea o a una empresa. La guía del examen incluye los ejemplos en el prompt y RAG. En Amazon Bedrock, quiere decir entrenar el modelo con datos propios.',
        en: 'Adapting a model to a task or a company. The exam guide includes examples in the prompt and RAG. In Amazon Bedrock, it means training the model on your own data.',
      },
    },
    {
      id: 'break-even-point',
      term: { es: 'punto de equilibrio', en: 'break-even point' },
      definition: {
        es: 'Volumen en el que dos opciones cuestan lo mismo. A partir de ahí conviene la que costó más al principio y cobra menos por solicitud.',
        en: 'The volume at which two choices cost the same. Beyond it, the one that cost more at the start and charges less per request is the better deal.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-wine-labels',
      type: 'single',
      objective: 'order-by-cost',
      prompt: {
        es: 'Josefina escribe con un modelo las etiquetas de los vinos de una bodega. Agregó cinco etiquetas de muestra al prompt, y el tono quedó como quería. Hoy las quita para gastar menos tokens. ¿Qué es lo más probable?',
        en: 'Josefina uses a model to write the labels for a winery’s wines. She added five sample labels to the prompt, and the tone came out the way she wanted. Today she takes them out to use fewer tokens. What is most likely?',
      },
      hint: {
        es: 'Piense dónde estaban las muestras: en el modelo o en la solicitud.',
        en: 'Think about where the samples were: in the model or in the request.',
      },
      options: [
        {
          id: 'tone-goes-back',
          text: {
            es: 'El tono vuelve a ser el que tenía sin las muestras.',
            en: 'The tone goes back to what it was without the samples.',
          },
          correct: true,
          why: {
            es: 'Las muestras iban en cada solicitud, y el modelo no las guardó. Mientras Josefina quiera ese tono, tiene que enviarlas y pagarlas.',
            en: 'The samples went in every request, and the model didn’t keep them. For as long as Josefina wants that tone, she has to send them and pay for them.',
          },
        },
        {
          id: 'tone-learned',
          text: {
            es: 'El tono se mantiene, porque el modelo ya lo aprendió.',
            en: 'The tone stays, because the model has already learned it.',
          },
          correct: false,
          why: {
            es: 'Un modelo cambia cuando alguien lo entrena. Leer ejemplos en un prompt no lo entrena, aunque los lea mil veces.',
            en: 'A model changes when someone trains it. Reading examples in a prompt doesn’t train it, even if it reads them a thousand times.',
          },
        },
        {
          id: 'same-wines',
          text: {
            es: 'El tono se mantiene, siempre que los vinos sean los mismos.',
            en: 'The tone stays, as long as the wines are the same ones.',
          },
          correct: false,
          why: {
            es: 'El modelo tampoco recuerda los vinos. En cada solicitud trabaja con lo que lleva ese prompt.',
            en: 'The model doesn’t remember the wines either. In each request it works with what that prompt contains.',
          },
        },
        {
          id: 'error',
          text: {
            es: 'El modelo devuelve un error, porque le faltan las muestras.',
            en: 'The model returns an error, because the samples are missing.',
          },
          correct: false,
          why: {
            es: 'Las muestras son texto opcional. Sin ellas, el modelo también escribe etiquetas, pero con otro tono.',
            en: 'The samples are optional text. Without them the model still writes labels, but in a different tone.',
          },
        },
      ],
    },
    {
      id: 'practice-restaurant-reviews',
      type: 'single',
      objective: 'match-approach',
      prompt: {
        es: 'Una empresa resume tres millones de reseñas de restaurantes al mes con un modelo grande. Los resúmenes están bien, pero la factura es demasiado alta. Un modelo pequeño, con el mismo prompt, los escribe peor. ¿Qué conviene probar?',
        en: 'A company summarizes three million restaurant reviews a month with a large model. The summaries are good, but the bill is too high. A small model with the same prompt writes worse ones. What should the company try?',
      },
      hint: {
        es: 'Pregúntese qué falla hoy: la calidad o el precio.',
        en: 'Ask yourself what is wrong today: the quality or the price.',
      },
      options: [
        {
          id: 'distill',
          text: {
            es: 'Entrenar al pequeño con los resúmenes del grande',
            en: 'Training the small model on the large one’s summaries',
          },
          correct: true,
          why: {
            es: 'Es una destilación. La calidad que la empresa quiere ya existe, y con tres millones de solicitudes al mes puede recuperar lo que cuesta preparar al pequeño.',
            en: 'That is distillation. The quality the company wants already exists, and with three million requests a month it can recover what it costs to prepare the small model.',
          },
        },
        {
          id: 'tune-large',
          text: {
            es: 'Hacer un ajuste fino del modelo grande',
            en: 'Fine-tuning the large model',
          },
          correct: false,
          why: {
            es: 'El grande ya resume bien. Después de ajustarlo, cada solicitud seguiría costando lo que cuesta usar un modelo grande.',
            en: 'The large one already summarizes well. After tuning it, each request would still cost what a large model costs to run.',
          },
        },
        {
          id: 'rag-reviews',
          text: {
            es: 'Conectar el modelo pequeño a las reseñas con RAG',
            en: 'Connecting the small model to the reviews with RAG',
          },
          correct: false,
          why: {
            es: 'Cada solicitud ya lleva la reseña que hay que resumir. Al modelo pequeño no le falta ningún dato.',
            en: 'Each request already carries the review to summarize. The small model isn’t missing any facts.',
          },
        },
        {
          id: 'from-scratch',
          text: {
            es: 'Crear desde cero un modelo que solo lea reseñas',
            en: 'Building a model from scratch that only reads reviews',
          },
          correct: false,
          why: {
            es: 'Cuesta millones de dólares, y la empresa ya tiene un modelo que hace bien el trabajo. Puede partir de él.',
            en: 'That costs millions of dollars, and the company already has a model that does the job well. It can start from there.',
          },
        },
      ],
    },
    {
      id: 'practice-order-four',
      type: 'single',
      objective: 'order-by-cost',
      prompt: {
        es: 'Un club de escalada quiere adaptar un modelo. Kamal ordena cuatro formas, de menos a más, según lo que suele hacer falta reunir y pagar antes de la primera respuesta. ¿Qué orden es el correcto?',
        en: 'A climbing club wants to adapt a model. Kamal puts four ways in order, from least to most, by what you usually have to collect and pay for before the first answer. Which order is right?',
      },
      hint: {
        es: 'Separe primero las que entrenan un modelo de las que no.',
        en: 'First separate the ones that train a model from the ones that don’t.',
      },
      options: [
        {
          id: 'least-to-most',
          text: {
            es: 'Ejemplos en el prompt, RAG, ajuste fino, modelo desde cero',
            en: 'Examples in the prompt, RAG, fine-tuning, model from scratch',
          },
          correct: true,
          why: {
            es: 'Las dos primeras usan el modelo tal como está. El ajuste fino suele pedir cientos de ejemplos revisados, y un modelo desde cero, una enorme cantidad de texto y millones de dólares.',
            en: 'The first two use the model as it is. Fine-tuning usually takes hundreds of reviewed examples, and a model from scratch takes an enormous amount of text and millions of dollars.',
          },
        },
        {
          id: 'rag-last',
          text: {
            es: 'Ejemplos en el prompt, ajuste fino, modelo desde cero, RAG',
            en: 'Examples in the prompt, fine-tuning, model from scratch, RAG',
          },
          correct: false,
          why: {
            es: 'RAG usa documentos que el club ya tiene y no entrena nada. Preparar la búsqueda cuesta mucho menos que crear un modelo.',
            en: 'RAG uses documents the club already has and trains nothing. Setting up the search costs far less than building a model.',
          },
        },
        {
          id: 'tuning-first',
          text: {
            es: 'Ajuste fino, ejemplos en el prompt, RAG, modelo desde cero',
            en: 'Fine-tuning, examples in the prompt, RAG, model from scratch',
          },
          correct: false,
          why: {
            es: 'Para ajustar hay que revisar los ejemplos y pagar un entrenamiento. Unos pocos ejemplos en el prompt se pueden probar el mismo día.',
            en: 'Tuning means reviewing the examples and paying for training. You can put a few in the prompt and try them the same day.',
          },
        },
        {
          id: 'most-to-least',
          text: {
            es: 'Modelo desde cero, ajuste fino, RAG, ejemplos en el prompt',
            en: 'Model from scratch, fine-tuning, RAG, examples in the prompt',
          },
          correct: false,
          why: {
            es: 'Es el mismo orden, pero de más a menos. Si el club empezara por ahí, gastaría lo máximo antes de saber si bastaba un buen prompt.',
            en: 'It is the same order, but from most to least. Starting there, the club would spend the most before knowing whether a good prompt was enough.',
          },
        },
      ],
    },
    {
      id: 'practice-tie-point',
      type: 'single',
      objective: 'weigh-volume',
      prompt: {
        es: 'Laura compara dos opciones para contestar las consultas de una tienda de toldos. Con un prompt largo paga 10 dólares por cada 1,000 solicitudes. Con un modelo ajustado paga 3,000 dólares al principio y luego 4 por cada 1,000 (precios inventados). ¿Después de cuántas solicitudes cuestan lo mismo?',
        en: 'Laura compares two ways to answer questions for a shop that sells awnings. With a long prompt she pays $10 per 1,000 requests. With a tuned model she pays $3,000 at the start and then $4 per 1,000 (invented prices). After how many requests do they cost the same?',
      },
      hint: {
        es: '¿Cuántos dólares ahorra el modelo ajustado cada 1,000 solicitudes?',
        en: 'How many dollars does the tuned model save for every 1,000 requests?',
      },
      options: [
        {
          id: 'r500k',
          text: {
            es: '500,000',
            en: '500,000',
          },
          correct: true,
          why: {
            es: 'Cada 1,000 solicitudes, el modelo ajustado ahorra 6 dólares. 3,000 ÷ 6 = 500, y 500 × 1,000 = 500,000. Ese es el punto de equilibrio.',
            en: 'For every 1,000 requests, the tuned model saves $6. 3,000 ÷ 6 = 500, and 500 × 1,000 = 500,000. That is the break-even point.',
          },
        },
        {
          id: 'r300k',
          text: {
            es: '300,000',
            en: '300,000',
          },
          correct: false,
          why: {
            es: 'Sale de 3,000 ÷ 10, como si usar el modelo ajustado fuera gratis. Con 300,000 solicitudes, el prompt cuesta 3,000 dólares y el modelo ajustado, 4,200.',
            en: 'That comes from 3,000 ÷ 10, as if using the tuned model were free. At 300,000 requests, the prompt costs $3,000 and the tuned model $4,200.',
          },
        },
        {
          id: 'r750k',
          text: {
            es: '750,000',
            en: '750,000',
          },
          correct: false,
          why: {
            es: 'Sale de 3,000 ÷ 4, sin mirar lo que costaba el prompt largo. Hace falta la diferencia entre los dos precios.',
            en: 'That comes from 3,000 ÷ 4, without looking at what the long prompt cost. You need the difference between the two prices.',
          },
        },
        {
          id: 'r3k',
          text: {
            es: '3,000',
            en: '3,000',
          },
          correct: false,
          why: {
            es: 'Eso supone un dólar de ahorro por solicitud. Aquí se ahorran 6 dólares por cada 1,000, menos de un centavo en cada una.',
            en: 'That assumes a saving of one dollar per request. Here the saving is $6 per 1,000, less than a cent on each one.',
          },
        },
      ],
    },
    {
      id: 'practice-athletics-rules',
      type: 'single',
      objective: 'compare-rag-and-fine-tuning',
      prompt: {
        es: 'Manuel dirige una liga de atletismo. Quiere un asistente que conteste dudas sobre el reglamento y diga de qué artículo sacó cada respuesta. El reglamento cambia todas las temporadas. ¿Qué le conviene?',
        en: 'Manuel runs a track and field league. He wants an assistant that answers questions about the rules and says which article each answer came from. The rules change every season. What fits?',
      },
      hint: {
        es: 'Busque la forma que cumple las dos condiciones: datos que cambian y una fuente que mostrar.',
        en: 'Look for the one that meets both conditions: facts that change and a source to show.',
      },
      options: [
        {
          id: 'rag-current-rules',
          text: {
            es: 'RAG, con el reglamento de esta temporada',
            en: 'RAG, with this season’s rules',
          },
          correct: true,
          why: {
            es: 'El asistente busca el artículo en cada pregunta y puede citarlo. Cuando cambie el reglamento, Manuel corrige el documento y sincroniza.',
            en: 'The assistant looks up the article for each question and can cite it. When the rules change, Manuel corrects the document and syncs.',
          },
        },
        {
          id: 'tune-each-season',
          text: {
            es: 'Ajuste fino, una vez por temporada',
            en: 'Fine-tuning, once every season',
          },
          correct: false,
          why: {
            es: 'Un modelo ajustado no dice de qué documento salió su respuesta.[^rag-vs-fine-tuning] Manuel pagaría un entrenamiento cada temporada y seguiría sin el artículo.',
            en: 'A tuned model doesn’t say which document its answer came from.[^rag-vs-fine-tuning] Manuel would pay for training every season and still not have the article.',
          },
        },
        {
          id: 'ten-examples',
          text: {
            es: 'Un prompt con diez respuestas de muestra',
            en: 'A prompt with ten sample answers',
          },
          correct: false,
          why: {
            es: 'Las muestras enseñan la forma de contestar. Si la pregunta es sobre otro artículo, el asistente no lo tiene a la vista.',
            en: 'The samples show how to answer. If the question is about another article, the assistant doesn’t have it in view.',
          },
        },
        {
          id: 'continued',
          text: {
            es: 'Entrenamiento previo continuo con textos de atletismo',
            en: 'Continued pre-training on track and field texts',
          },
          correct: false,
          why: {
            es: 'El modelo conocería mejor las palabras del deporte. Seguiría sin tener el reglamento de esta liga ni forma de citarlo.',
            en: 'The model would know the language of the sport better. It still wouldn’t have this league’s rules or a way to cite them.',
          },
        },
      ],
    },
    {
      id: 'practice-two-new-costs',
      type: 'multiple',
      objective: 'order-by-cost',
      prompt: {
        es: 'Una marca de cosméticos describe sus productos con un modelo de Amazon Bedrock y seis ejemplos en el prompt. Cada semana, una persona compara una muestra de los textos con lo que la marca espera. La marca piensa cambiar esos ejemplos por un ajuste fino. ¿Qué dos gastos tendría que hoy no tiene? Elija dos.',
        en: 'A cosmetics brand describes its products with a model in Amazon Bedrock and six examples in the prompt. Each week, someone compares a sample of the texts with what the brand expects. The brand is thinking of replacing those examples with fine-tuning. Which two costs would it have that it doesn’t have today? Choose two.',
      },
      hint: {
        es: 'Descarte lo que la marca ya hace o paga hoy.',
        en: 'Rule out what the brand already does or pays for today.',
      },
      options: [
        {
          id: 'prepare-examples',
          text: {
            es: 'Preparar cientos de ejemplos revisados',
            en: 'Preparing hundreds of reviewed examples',
          },
          correct: true,
          why: {
            es: 'Seis ejemplos sirven en un prompt. Para entrenar hacen falta muchos más, y alguien tiene que revisarlos antes de empezar.',
            en: 'Six examples work in a prompt. Training takes many more, and someone has to review them before it starts.',
          },
        },
        {
          id: 'store-model',
          text: {
            es: 'Guardar cada mes el modelo personalizado',
            en: 'Storing the custom model every month',
          },
          correct: true,
          why: {
            es: 'Amazon Bedrock cobra por mes y por modelo.[^bedrock-custom-models] El modelo que la marca usa hoy no tiene ese cargo, porque no es suyo.',
            en: 'Amazon Bedrock charges per month and per model.[^bedrock-custom-models] The model the brand uses today doesn’t have that charge, because it isn’t the brand’s own.',
          },
        },
        {
          id: 'input-tokens',
          text: {
            es: 'Enviar los datos de cada producto al modelo',
            en: 'Sending the details of each product to the model',
          },
          correct: false,
          why: {
            es: 'Hoy también los envía y los paga. Cualquier modelo necesita saber qué producto tiene que describir.',
            en: 'It sends and pays for those today too. Any model needs to know which product it has to describe.',
          },
        },
        {
          id: 'output-tokens',
          text: {
            es: 'Recibir el texto que escribe el modelo',
            en: 'Getting the text the model writes',
          },
          correct: false,
          why: {
            es: 'Es un gasto de las dos opciones. El ajuste fino cambia cómo escribe el modelo, pero escribir sigue costando.',
            en: 'Both choices have that cost. Fine-tuning changes how the model writes, but writing still costs money.',
          },
        },
        {
          id: 'check-quality',
          text: {
            es: 'Comparar los textos con lo que la marca espera',
            en: 'Comparing the texts with what the brand expects',
          },
          correct: false,
          why: {
            es: 'Una persona ya lo hace cada semana, y con el ajuste seguiría haciendo falta. Sin medir, la marca no sabe si el cambio mejoró algo.',
            en: 'Someone already does it each week, and it would still be needed after tuning. Without measuring, the brand can’t know whether the change improved anything.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-fish-market',
      type: 'single',
      objective: 'match-approach',
      prompt: {
        es: 'El asistente de un mercado mayorista de pescado cita los precios de la semana pasada. Los precios cambian cada día, y el mercado los publica en una hoja de cálculo. En todo lo demás, el asistente contesta bien. ¿Qué conviene probar primero?',
        en: 'The assistant at a wholesale fish market quotes last week’s prices. Prices change every day, and the market publishes them in a spreadsheet. In everything else, the assistant answers well. What should the market try first?',
      },
      options: [
        {
          id: 'connect-sheet',
          text: {
            es: 'Conectar el asistente a la hoja con RAG',
            en: 'Connect the assistant to the sheet with RAG',
          },
          correct: true,
          why: {
            es: 'Falta un dato que cambia y que ya está escrito. El asistente lo busca en cada pregunta, siempre que alguien sincronice la hoja después de cada cambio.',
            en: 'What is missing is a fact that changes and is already written down. The assistant looks it up for each question, as long as someone syncs the sheet after every change.',
          },
        },
        {
          id: 'tune-today',
          text: {
            es: 'Hacer un ajuste fino con los precios de hoy',
            en: 'Fine-tune the model on today’s prices',
          },
          correct: false,
          why: {
            es: 'Mañana tendría el mismo problema. El ajuste fino sirve para la forma de responder, y esa ya está bien.',
            en: 'Tomorrow it would have the same problem. Fine-tuning is for the way of answering, and that is already fine.',
          },
        },
        {
          id: 'sample-answers',
          text: {
            es: 'Poner en el prompt tres respuestas de muestra',
            en: 'Put three sample answers in the prompt',
          },
          correct: false,
          why: {
            es: 'Las muestras enseñan cómo contestar. El precio que pide el próximo cliente puede no estar en ninguna de las tres.',
            en: 'Samples show how to answer. The price the next customer asks about may not be in any of the three.',
          },
        },
        {
          id: 'small-model',
          text: {
            es: 'Entrenar un modelo pequeño por destilación',
            en: 'Train a small model by distillation',
          },
          correct: false,
          why: {
            es: 'La destilación baja el costo de cada respuesta. El modelo pequeño copiaría los mismos precios viejos.',
            en: 'Distillation lowers the cost of each answer. The small model would copy the same old prices.',
          },
        },
      ],
    },
    {
      id: 'quiz-shopping-center',
      type: 'multiple',
      objective: 'match-approach',
      prompt: {
        es: 'Un centro comercial anota cinco problemas de su asistente. ¿Qué dos conviene resolver con un ajuste fino? Elija dos.',
        en: 'A shopping center lists five problems with its assistant. Which two point to fine-tuning? Choose two.',
      },
      options: [
        {
          id: 'ad-categories',
          text: {
            es: 'Con ejemplos en el prompt, todavía confunde las 60 categorías de incidentes. Hay 5,000 incidentes ya clasificados.',
            en: 'With examples in the prompt, it still mixes up the 60 categories of incident. There are 5,000 incidents already classified.',
          },
          correct: true,
          why: {
            es: 'Falla un criterio que el prompt no logró enseñar, y el centro tiene miles de ejemplos revisados para entrenar.',
            en: 'The prompt couldn’t teach it how to decide, and the center has thousands of reviewed examples to train on.',
          },
        },
        {
          id: 'script-format',
          text: {
            es: 'El prompt explica y muestra el formato de los informes, y la mitad sale mal. Hay 2,000 informes aprobados.',
            en: 'The prompt explains and shows the format for reports, and half of them come out wrong. There are 2,000 approved reports.',
          },
          correct: true,
          why: {
            es: 'El formato es una forma de responder, y el centro ya probó el camino más barato. Los informes aprobados sirven de ejemplos.',
            en: 'A format is a way of answering, and the center has already tried the cheaper route. The approved reports can be the examples.',
          },
        },
        {
          id: 'tonight',
          text: {
            es: 'No sabe qué tiendas abren este domingo. El horario está en una hoja que cambia cada semana.',
            en: 'It doesn’t know which stores are open this Sunday. The hours are in a sheet that changes every week.',
          },
          correct: false,
          why: {
            es: 'Es un dato que cambia y que ya está escrito. Con RAG, el asistente lo busca en la hoja.',
            en: 'That is a fact that changes and is already written down. With RAG, the assistant looks it up in the sheet.',
          },
        },
        {
          id: 'cold-greetings',
          text: {
            es: 'Los saludos suenan fríos. En el prompt, nadie ha descrito todavía el tono que el centro quiere.',
            en: 'The greetings sound cold. In the prompt, nobody has described the tone the center wants yet.',
          },
          correct: false,
          why: {
            es: 'Primero conviene describir el tono y agregar unas muestras. Si con eso basta, el centro se ahorra un entrenamiento.',
            en: 'First the center should describe the tone and add a few samples. If that is enough, it saves the cost of training.',
          },
        },
        {
          id: 'rival-model',
          text: {
            es: 'Otro centro anunció su propio modelo, y la directora quiere uno. Nadie ha dicho qué falla en el actual.',
            en: 'Another center announced its own model, and the director wants one. Nobody has said what is wrong with the current one.',
          },
          correct: false,
          why: {
            es: 'Sin un problema concreto no se puede elegir el arreglo ni saber después si funcionó.',
            en: 'Without a specific problem, there is no way to choose a fix or to know afterward whether it worked.',
          },
        },
      ],
    },
    {
      id: 'quiz-dairy-cooperative',
      type: 'single',
      objective: 'order-by-cost',
      prompt: {
        es: 'Una cooperativa lechera quiere que sus empleados consulten sus 300 procedimientos. Tiene dos meses y poco presupuesto. Un consultor le propone crear un modelo desde cero, «que sepa solo lo de ustedes». ¿Qué conviene contestarle?',
        en: 'A dairy cooperative wants its employees to be able to ask about its 300 procedures. It has two months and a small budget. A consultant suggests building a model from scratch, “one that knows only your business”. What should the cooperative reply?',
      },
      options: [
        {
          id: 'existing-model',
          text: {
            es: 'Que un modelo que ya existe puede buscar en esos documentos',
            en: 'That a model that already exists can search those documents',
          },
          correct: true,
          why: {
            es: 'Con RAG, un modelo que ya sabe leer y escribir usa los 300 documentos sin entrenarse con ellos. Eso sí cabe en dos meses y en un presupuesto pequeño.',
            en: 'With RAG, a model that can already read and write uses the 300 documents without being trained on them. That does fit in two months and a small budget.',
          },
        },
        {
          id: 'enough-documents',
          text: {
            es: 'Que acepta, porque 300 documentos propios bastan para empezar',
            en: 'That it agrees, because 300 documents of its own are enough to start',
          },
          correct: false,
          why: {
            es: 'Un modelo desde cero aprende de una enorme cantidad de texto. Cuesta millones de dólares, y entrenarlo puede tomar meses.[^what-are-foundation-models]',
            en: 'A model from scratch learns from an enormous amount of text. It costs millions of dollars, and training it can take months.[^what-are-foundation-models]',
          },
        },
        {
          id: 'fewer-mistakes',
          text: {
            es: 'Que acepta, porque un modelo propio se equivoca menos',
            en: 'That it agrees, because a model of its own makes fewer mistakes',
          },
          correct: false,
          why: {
            es: 'Con tan poco texto, ni siquiera aprendería a escribir bien. Ayuda más que el asistente tenga a la vista el procedimiento correcto.',
            en: 'With so little text, it wouldn’t even learn to write well. It helps more if the assistant has the right procedure in view.',
          },
        },
        {
          id: 'send-once',
          text: {
            es: 'Que basta con enviar una vez los 300 documentos en un prompt',
            en: 'That sending the 300 documents once in a prompt is enough',
          },
          correct: false,
          why: {
            es: 'El modelo no guarda lo que recibe en una solicitud. Habría que enviar y pagar los 300 documentos en cada pregunta, si es que caben.',
            en: 'The model doesn’t keep what it receives in a request. The 300 documents would have to be sent and paid for with every question, if they even fit.',
          },
        },
      ],
    },
    {
      id: 'quiz-map-app',
      type: 'single',
      objective: 'order-by-cost',
      prompt: {
        es: 'Una aplicación de mapas describe rutas a pie con un modelo grande. Decide entrenar un modelo pequeño con las descripciones que escribe el grande. ¿Qué debería esperar?',
        en: 'A map app describes walking routes with a large model. It decides to train a small model on the descriptions the large one writes. What should it expect?',
      },
      options: [
        {
          id: 'cheaper-later',
          text: {
            es: 'Que cada descripción cueste menos, después de pagar la preparación',
            en: 'Each description to cost less, after paying for the preparation',
          },
          correct: true,
          why: {
            es: 'Es una destilación. Primero se generan los ejemplos y se entrena al pequeño. El ahorro llega con cada solicitud, si la calidad alcanza.',
            en: 'That is distillation. First the examples are generated and the small model is trained. The saving comes with each request, if the quality is good enough.',
          },
        },
        {
          id: 'knows-more',
          text: {
            es: 'Que el modelo pequeño termine sabiendo más que el grande',
            en: 'The small model to end up knowing more than the large one',
          },
          correct: false,
          why: {
            es: 'El pequeño aprende de las respuestas del grande. La meta es acercarse a su calidad en una tarea, con un costo menor.',
            en: 'The small model learns from the large one’s answers. The aim is to come close to its quality on one task, at a lower cost.',
          },
        },
        {
          id: 'large-shrinks',
          text: {
            es: 'Que el modelo grande se vuelva más pequeño y más barato',
            en: 'The large model to become smaller and cheaper',
          },
          correct: false,
          why: {
            es: 'El grande queda igual y sigue costando lo mismo. El que aprende es otro modelo, pequeño desde el principio.',
            en: 'The large model stays the same and costs the same. The one that learns is a different model, small from the start.',
          },
        },
        {
          id: 'any-task',
          text: {
            es: 'Que el modelo pequeño haga cualquier tarea tan bien como el grande',
            en: 'The small model to do any task as well as the large one',
          },
          correct: false,
          why: {
            es: 'Practica con descripciones de rutas. En otras tareas, nadie le enseñó a responder como el grande.',
            en: 'It practices on descriptions of routes. On other tasks, nobody taught it to answer like the large one.',
          },
        },
      ],
    },
    {
      id: 'quiz-mountain-huts',
      type: 'single',
      objective: 'weigh-volume',
      prompt: {
        es: 'Una red de refugios de montaña contesta 3,000 consultas al mes con un prompt largo. Un modelo ajustado respondería igual de bien, costaría 4,000 dólares al principio y ahorraría 1 centavo por consulta (precios inventados). ¿Qué conviene?',
        en: 'A network of mountain huts answers 3,000 questions a month with a long prompt. A tuned model would answer equally well, cost $4,000 at the start and save 1 cent per question (invented prices). What makes sense?',
      },
      options: [
        {
          id: 'keep-prompt',
          text: {
            es: 'Seguir con el prompt largo, porque el ahorro sería de 30 dólares al mes',
            en: 'Keep the long prompt, because the saving would be $30 a month',
          },
          correct: true,
          why: {
            es: '3,000 × 0.01 = 30. A ese ritmo tardaría más de once años en recuperar los 4,000 dólares, y en ese tiempo saldrían muchos modelos mejores.',
            en: '3,000 × 0.01 = 30. At that rate it would take more than eleven years to recover the $4,000, and many better models would come out in that time.',
          },
        },
        {
          id: 'each-cheaper',
          text: {
            es: 'Entrenar el modelo, porque cada consulta costará menos desde el primer día',
            en: 'Train the model, because each question will cost less from the first day',
          },
          correct: false,
          why: {
            es: 'Es verdad, y también hay que recuperar los 4,000 dólares. Con 3,000 consultas al mes, un centavo en cada una no alcanza.',
            en: 'That is true, and the $4,000 has to be recovered as well. With 3,000 questions a month, a cent on each one isn’t enough.',
          },
        },
        {
          id: 'paid-once',
          text: {
            es: 'Entrenar el modelo, porque el costo inicial se paga una sola vez',
            en: 'Train the model, because the upfront cost is paid just once',
          },
          correct: false,
          why: {
            es: 'Aunque se pague una vez, el dinero sale de la caja. Además, se paga de nuevo cada vez que hay que entrenar.',
            en: 'Even if it is paid once, the money is spent. And it is paid again each time the model has to be trained.',
          },
        },
        {
          id: 'never-recovered',
          text: {
            es: 'Seguir con el prompt largo, porque entrenar un modelo nunca se recupera',
            en: 'Keep the long prompt, because training a model never pays for itself',
          },
          correct: false,
          why: {
            es: 'Con más volumen sí se recupera. Con 400,000 consultas al mes, el ahorro sería de 4,000 dólares cada mes.',
            en: 'With more volume it does. At 400,000 questions a month, the saving would be $4,000 every month.',
          },
        },
      ],
    },
    {
      id: 'quiz-parking-meters',
      type: 'multiple',
      objective: 'weigh-volume',
      prompt: {
        es: 'Una empresa de parquímetros compara su prompt largo con un modelo ajustado, que cuesta más al principio y menos por solicitud. ¿Qué dos cambios harían que el costo inicial se recuperara en menos meses? Elija dos.',
        en: 'A parking meter company compares its long prompt with a tuned model, which costs more at the start and less per request. Which two changes would help the company recover the upfront cost in fewer months? Choose two.',
      },
      options: [
        {
          id: 'double-requests',
          text: {
            es: 'Llegan el doble de solicitudes cada mes.',
            en: 'Twice as many requests come in each month.',
          },
          correct: true,
          why: {
            es: 'Cada solicitud ahorra un poco de dinero. Con el doble de solicitudes, el ahorro de cada mes es mayor.',
            en: 'Each request saves a little money. With twice the requests, each month saves more.',
          },
        },
        {
          id: 'examples-ready',
          text: {
            es: 'Los ejemplos para entrenar ya están revisados.',
            en: 'The examples for training are already reviewed.',
          },
          correct: true,
          why: {
            es: 'Revisarlos es parte del costo inicial. Si ese trabajo ya está hecho, hay menos que recuperar.',
            en: 'Reviewing them is part of the upfront cost. If that work is already done, there is less to recover.',
          },
        },
        {
          id: 'shorter-prompt',
          text: {
            es: 'El prompt largo se puede reducir a la mitad.',
            en: 'The long prompt can be cut in half.',
          },
          correct: false,
          why: {
            es: 'Con un prompt más corto, la opción de hoy cuesta menos. Cada solicitud del modelo ajustado ahorraría menos, y tardaría más en recuperarse.',
            en: 'With a shorter prompt, today’s choice costs less. Each request on the tuned model would save less, so it would take longer to recover.',
          },
        },
        {
          id: 'new-base-model',
          text: {
            es: 'En dos meses sale un modelo mejor.',
            en: 'A better model comes out in two months.',
          },
          correct: false,
          why: {
            es: 'Eso da menos tiempo para usar el modelo ajustado. Si el nuevo responde igual de bien solo con el prompt, la empresa puede cambiarlo antes de recuperar lo que costó.',
            en: 'That leaves less time to use the tuned model. If the new one answers just as well with the prompt alone, the company may switch before it recovers the cost.',
          },
        },
        {
          id: 'summer-only',
          text: {
            es: 'La empresa lo usa solo en los meses de verano.',
            en: 'The company uses it only in the summer months.',
          },
          correct: false,
          why: {
            es: 'En los meses sin solicitudes no hay ahorro, y quizá haya que seguir pagando por guardar el modelo. El costo inicial tarda más en recuperarse.',
            en: 'In months with no requests there is no saving, and storing the model may still cost money. Recovering the cost takes longer.',
          },
        },
      ],
    },
    {
      id: 'quiz-water-reports',
      type: 'single',
      objective: 'compare-rag-and-fine-tuning',
      prompt: {
        es: 'Un laboratorio que analiza agua ajustó un modelo con 3,000 informes revisados. Ahora el modelo usa siempre el formato correcto, pero cita límites legales que ya cambiaron. Esos límites cambian varias veces al año. ¿Qué conviene hacer?',
        en: 'A laboratory that tests water tuned a model on 3,000 reviewed reports. Now the model always uses the right format, but it quotes legal limits that have since changed. Those limits change several times a year. What should the laboratory do?',
      },
      options: [
        {
          id: 'keep-and-add',
          text: {
            es: 'Conservar el modelo y agregar RAG con las normas al día',
            en: 'Keep the model and add RAG with the current regulations',
          },
          correct: true,
          why: {
            es: 'El formato lo aprendió con el ajuste fino. RAG le trae en cada informe el límite vigente. Las dos cosas se pueden usar juntas.[^rag-vs-fine-tuning]',
            en: 'It learned the format through fine-tuning. RAG brings the limit in force for each report. The two can be used together.[^rag-vs-fine-tuning]',
          },
        },
        {
          id: 'tune-each-time',
          text: {
            es: 'Ajustar el modelo otra vez cada vez que cambie un límite',
            en: 'Tune the model again each time a limit changes',
          },
          correct: false,
          why: {
            es: 'Pagaría varios entrenamientos al año para enseñar un dato que ya está escrito en la norma. Entre un cambio y el siguiente entrenamiento, los informes saldrían mal.',
            en: 'It would pay for training several times a year to teach a fact that is already written in the regulation. Between a change and the next training, the reports would be wrong.',
          },
        },
        {
          id: 'replace-with-rag',
          text: {
            es: 'Cambiar el modelo por RAG, porque no se pueden combinar',
            en: 'Replace the model with RAG, because they can’t be combined',
          },
          correct: false,
          why: {
            es: 'Sí se pueden combinar. Si el laboratorio abandona el modelo ajustado, puede perder el formato que ya consiguió.',
            en: 'They can be combined. If the laboratory drops the tuned model, it may lose the format it already has.',
          },
        },
        {
          id: 'more-reports',
          text: {
            es: 'Ajustar el modelo con más informes, para que aprenda los límites',
            en: 'Tune the model on more reports, so that it learns the limits',
          },
          correct: false,
          why: {
            es: 'Los informes anteriores traen los límites anteriores. Con más ejemplos así, el modelo repetiría el mismo error.',
            en: 'Earlier reports carry the earlier limits. With more examples like those, the model would repeat the same mistake.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-customization',
      front: {
        es: '¿Qué cinco formas de personalizar un modelo nombra la guía del examen?',
        en: 'Which five ways of customizing a model does the exam guide name?',
      },
      back: {
        es: 'Entrenamiento previo, ajuste fino, aprendizaje en contexto, RAG y destilación.',
        en: 'Pre-training, fine-tuning, in-context learning, RAG and distillation.',
      },
    },
    {
      id: 'card-unchanged',
      front: {
        es: '¿Qué dos formas no cambian el modelo?',
        en: 'Which two ways leave the model unchanged?',
      },
      back: {
        es: 'El aprendizaje en contexto y RAG. Agregan texto al prompt, y ese texto se paga en cada solicitud.',
        en: 'In-context learning and RAG. They add text to the prompt, and you pay for that text in every request.',
      },
    },
    {
      id: 'card-changing-fact',
      front: {
        es: 'Un dato de su empresa cambia cada mes. ¿RAG o ajuste fino?',
        en: 'A fact about your company changes every month. RAG or fine-tuning?',
      },
      back: {
        es: 'RAG. Usted corrige el documento y sincroniza, sin entrenar nada.',
        en: 'RAG. You correct the document and sync, with no training.',
      },
    },
    {
      id: 'card-fine-tuning',
      front: {
        es: '¿Cuándo se justifica un ajuste fino?',
        en: 'When does fine-tuning make sense?',
      },
      back: {
        es: 'Cuando falla la forma de responder, el prompt no bastó y hay cientos de ejemplos revisados.',
        en: 'When the way of answering is wrong, the prompt wasn’t enough and there are hundreds of reviewed examples.',
      },
    },
    {
      id: 'card-distillation',
      front: {
        es: '¿Qué busca la destilación?',
        en: 'What is distillation for?',
      },
      back: {
        es: 'Que un modelo pequeño se acerque a la calidad de uno grande en una tarea y cueste menos por solicitud.',
        en: 'To bring a small model close to a large one’s quality on one task, at a lower cost per request.',
      },
    },
    {
      id: 'card-break-even',
      front: {
        es: '¿Qué es el punto de equilibrio?',
        en: 'What is the break-even point?',
      },
      back: {
        es: 'El volumen en el que dos opciones cuestan lo mismo. Con más solicitudes, gana la que cobra menos por cada una.',
        en: 'The volume at which two choices cost the same. With more requests, the one that charges less per request wins.',
      },
    },
    {
      id: 'card-after-training',
      front: {
        es: '¿Qué se sigue pagando después de entrenar un modelo?',
        en: 'What do you go on paying for after training a model?',
      },
      back: {
        es: 'Guardarlo y usarlo. Y, si un modelo nuevo lo supera, quizá otro entrenamiento.',
        en: 'Storing it and using it. And, if a new model overtakes it, perhaps another round of training.',
      },
    },
    {
      id: 'card-from-scratch',
      front: {
        es: '¿Qué hace falta para crear un modelo desde cero?',
        en: 'What does it take to build a model from scratch?',
      },
      back: {
        es: 'Una enorme cantidad de datos, millones de dólares y un entrenamiento que puede tomar meses.',
        en: 'An enormous amount of data, millions of dollars and training that can take months.',
      },
    },
  ],
}
