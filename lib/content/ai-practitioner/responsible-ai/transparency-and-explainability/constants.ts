import type { Lesson } from '@/lib/content/schema'

export const TRANSPARENCY_AND_EXPLAINABILITY: Lesson = {
  id: 'transparency-and-explainability',
  title: {
    es: 'Una explicación permite corregir una decisión',
    en: 'An explanation lets people correct a decision',
  },
  summary: {
    es: 'Una aseguradora rechaza el reclamo de una agricultora y no le dice por qué. ¿Cómo se leen las razones de una decisión automática, dónde se averigua para qué se hizo un modelo y qué mensaje le sirve a quien recibe un «no»?',
    en: 'An insurer rejects a farmer’s claim and doesn’t tell her why. How do you read the reasons behind an automatic decision, where do you find out what a model was made for, and what message helps the person who gets a “no”?',
  },
  minutes: 35,
  reviewed: '2026-12-15',
  objectives: [
    {
      id: 'read-contributions',
      text: {
        es: 'Usar la contribución de cada dato para explicar una decisión y encontrar lo que hay que corregir o investigar.',
        en: 'Use the contribution of each piece of data to explain a decision and find what needs to be corrected or investigated.',
      },
      tasks: ['4.2'],
      sections: ['why-rejected'],
    },
    {
      id: 'readable-or-black-box',
      text: {
        es: 'Distinguir un modelo que una persona puede seguir de una caja negra que se explica desde afuera.',
        en: 'Tell a model that a person can follow from a black box that is explained from outside.',
      },
      tasks: ['4.2'],
      sections: ['open-or-closed'],
    },
    {
      id: 'find-information',
      text: {
        es: 'Distinguir transparencia de explicabilidad y elegir dónde buscar información sobre un modelo: tarjeta, evaluación, datos o licencia.',
        en: 'Tell transparency from explainability, and choose where to look for information about a model: card, evaluation, data or license.',
      },
      tasks: ['4.2'],
      sections: ['read-the-card'],
    },
    {
      id: 'weigh-tradeoffs',
      text: {
        es: 'Elegir entre interpretabilidad y rendimiento según el daño que puede hacer un error, y decidir qué información darle a cada persona.',
        en: 'Choose between interpretability and performance by the harm a mistake can do, and decide what information to give each person.',
      },
      tasks: ['4.2'],
      sections: ['what-you-give-up'],
    },
    {
      id: 'design-explanation',
      text: {
        es: 'Reconocer los principios del diseño centrado en las personas en el mensaje que comunica una decisión.',
        en: 'Recognize the principles of human-centered design in the message that communicates a decision.',
      },
      tasks: ['4.2'],
      sections: ['design-for-people'],
    },
  ],
  sections: [
    {
      id: 'why-rejected',
      title: {
        es: 'Una explicación permite encontrar el dato equivocado',
        en: 'An explanation lets you find the wrong piece of data',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Matilde Ramos siembra maíz en cuatro hectáreas de Chiquimula, Guatemala. Este año pasaron 22 días sin llover justo cuando el maíz estaba en flor, y perdió casi toda la cosecha. Tiene un seguro contra la sequía con Milpa Viva. La aseguradora y todas sus cifras son inventadas.',
            en: 'Matilde Ramos grows corn on four hectares in Chiquimula, Guatemala. This year it didn’t rain for 22 days, just when the corn was in flower, and she lost almost the whole harvest. She has drought insurance with Milpa Viva. The insurer and all its figures are invented.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Matilde llena el reclamo en el teléfono, agrega dos fotos y lo envía. Un minuto después lee: «Reclamo rechazado». El mensaje no dice por qué, ni quién lo decidió, ni qué puede hacer ella.',
            en: 'Matilde fills in the claim on her phone, adds two photos and sends it. A minute later she reads: “Claim rejected”. The message doesn’t say why, or who decided it, or what she can do.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En el laboratorio, póngase en su lugar. Deje las razones en «Ninguna» y cambie los cuatro datos que lo permiten, uno a la vez, hasta que el reclamo se pague. Es un ejercicio: en un reclamo de verdad solo se corrige lo que está mal. Después pulse «Volver al caso», elija las razones «Exactas», busque el dato equivocado y corrija solo ese.',
            en: 'In the lab, put yourself in her place. Leave the reasons on “None” and change the four facts you can edit, one at a time, until the claim is paid. This is an exercise: in a real claim, you only correct what is wrong. Then press “Back to the case”, choose the “Exact” reasons, look for the wrong entry and correct only that one.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'decision-explainer',
            subject: {
              es: 'Reclamo de seguro por sequía',
              en: 'Drought insurance claim',
            },
            outcomes: {
              yes: {
                es: 'Se paga',
                en: 'Paid',
              },
              no: {
                es: 'Rechazado',
                en: 'Rejected',
              },
            },
            threshold: 45,
            inputs: [
              {
                id: 'dry-days',
                label: {
                  es: 'Días sin lluvia en la floración',
                  en: 'Days without rain while flowering',
                },
                note: {
                  es: 'Los midió un satélite.',
                  en: 'A satellite measured them.',
                },
                kind: 'number',
                value: 22,
                min: 0,
                max: 40,
                weight: 1.5,
              },
              {
                id: 'photos',
                label: {
                  es: 'Fotos enviadas',
                  en: 'Photos sent',
                },
                note: {
                  es: 'Puede enviar hasta cuatro.',
                  en: 'She can send up to four.',
                },
                canChange: true,
                kind: 'number',
                value: 2,
                min: 0,
                max: 4,
                weight: 5,
              },
              {
                id: 'delay',
                label: {
                  es: 'Días que tardó en avisar',
                  en: 'Days until she reported it',
                },
                note: {
                  es: 'El aviso ya está registrado.',
                  en: 'The report is already on file.',
                },
                kind: 'number',
                value: 9,
                min: 0,
                max: 30,
                weight: -1,
              },
              {
                id: 'certificate',
                label: {
                  es: 'Adjuntó el certificado de la parcela',
                  en: 'Attached the land certificate',
                },
                note: {
                  es: 'No lo adjuntó. Puede pedirlo en la municipalidad.',
                  en: 'She did not. She can ask for it at the town hall.',
                },
                canChange: true,
                kind: 'yes-no',
                value: false,
                points: 6,
              },
              {
                id: 'season',
                label: {
                  es: 'Sembró dentro de la temporada',
                  en: 'Planted within the season',
                },
                note: {
                  es: 'El formulario dice 14 de junio, y la temporada cierra el 31 de mayo. Ella sembró el 14 de mayo y escribió mal el mes.',
                  en: 'The form says June 14, and the season closes on May 31. She planted on May 14 and wrote the wrong month.',
                },
                canChange: true,
                kind: 'yes-no',
                value: false,
                points: 20,
              },
              {
                id: 'plot',
                label: {
                  es: 'Hectáreas sembradas',
                  en: 'Hectares planted',
                },
                note: {
                  es: 'Sembró cuatro. El dato está bien.',
                  en: 'She planted four. The figure is right.',
                },
                canChange: true,
                kind: 'number',
                value: 4,
                min: 0,
                max: 10,
                weight: 1,
              },
              {
                id: 'town',
                label: {
                  es: 'Municipio',
                  en: 'Municipality',
                },
                note: {
                  es: 'Resta puntos haga lo que haga la agricultora.',
                  en: 'It takes points away whatever the farmer does.',
                },
                kind: 'fixed',
                shows: {
                  es: 'Chiquimula',
                  en: 'Chiquimula',
                },
                points: -6,
              },
            ],
            finding: {
              es: 'Sin las razones, cualquier dato podía ser el equivocado. Con ellas, una línea señaló la fecha mal escrita.',
              en: 'Without the reasons, any of the facts could have been the wrong one. With them, one line pointed to the mistyped date.',
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La decisión la tomó un modelo que suma y resta puntos por siete datos y paga desde 45. El reclamo de Matilde tenía 32. Con dos fotos más llegaba a 42, y con el certificado de la parcela, a 38. Sin las razones, Matilde lee lo mismo las dos veces, «Rechazado», y nada le indica que con las fotos le faltaban tres puntos. Con las dos cosas juntas llega a 48 y le pagan, pero nadie se entera de que un dato está mal.',
            en: 'The decision came from a model that adds and subtracts points for seven facts and approves claims with 45 points or more. Matilde’s claim had 32. Two more photos took it to 42, and the land certificate to 38. Without the reasons, Matilde reads the same word both times, “Rejected”, and nothing tells her that with the photos she was three points short. With both together she reaches 48 and gets paid, but nobody finds out that one entry is wrong.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Cada dato que usa el modelo es una característica (feature). La parte del resultado que viene de él es su [[feature-attribution|contribución]] (feature attribution). En una suma como esta, multiplique el dato por lo que vale:[^ml-model-interpretability-overview] 22 días sin lluvia, a 1.5 puntos cada uno, aportan 33. Los 9 días que Matilde tardó en avisar restan 9. Dos líneas están en cero: adjuntar el certificado, que vale 6 puntos, y sembrar dentro de la temporada, que vale 20. En la segunda está el error: Matilde sembró en mayo y escribió junio.',
            en: 'Each fact the model uses is a feature (característica). The part of the result that comes from it is its contribution, or [[feature-attribution|feature attribution]] (contribución de cada dato). In a sum like this one, multiply the fact by what it is worth:[^ml-model-interpretability-overview] 22 days without rain, at 1.5 points each, bring 33. The 9 days Matilde took to report it subtract 9. Two lines are at zero: attaching the certificate, worth 6 points, and planting within the season, worth 20. The mistake is in the second one: Matilde planted in May and wrote June.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Matilde no tiene el control «Razones» del laboratorio. Llama a Milpa Viva, y una empleada que sí ve las razones le lee esa línea. Con la fecha corregida, el reclamo sube a 52 puntos y se paga. Si nadie explica un rechazo, la persona no puede corregir el dato equivocado y sale perjudicada. AWS recomienda pensar en ese daño desde que se diseña el sistema.[^responsible-ai-lens-raibr02-bp07]',
            en: 'Matilde doesn’t have the lab’s “Reasons” control. She calls Milpa Viva, and an employee who can see the reasons reads her that line. With the date corrected, the claim goes up to 52 points and is paid. If nobody explains a rejection, the person can’t correct the wrong entry and is harmed by it. AWS recommends thinking about that harm while the system is still being designed.[^responsible-ai-lens-raibr02-bp07]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Otra línea llama la atención. El municipio donde vive le cuesta 6 puntos a Matilde. Puede ser un atributo sustituto (proxy attribute), un dato que delata otro que se quitó, como el barrio en lugar del ingreso. Ella no puede corregirla, así que le toca a Milpa Viva investigarla.',
            en: 'Another line stands out. The municipality where she lives costs Matilde 6 points. It may be a proxy attribute (atributo sustituto), a piece of data that gives away another one that was removed, such as the neighborhood in place of income. She can’t correct it, so it is up to Milpa Viva to investigate it.',
          },
        },
      ],
    },
    {
      id: 'open-or-closed',
      title: {
        es: 'Algunos modelos se leen y otros solo se pueden interrogar',
        en: 'Some models can be read and others can only be questioned',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'La empleada pudo dar la razón exacta porque el modelo es una suma, y cualquiera puede rehacerla con lápiz y papel. Poder seguir cómo llegó el modelo a su resultado se llama interpretabilidad (interpretability). También se puede seguir un árbol de decisión (decision tree) pequeño, que hace una pregunta tras otra hasta llegar a la respuesta.[^ml-model-interpretability-local]',
            en: 'The employee could give the exact reason because the model is a sum, and anyone can redo it with pencil and paper. Being able to follow how the model reached its result is called interpretability (interpretabilidad). You can also follow a small decision tree (árbol de decisión), which asks one question after another until it reaches the answer.[^ml-model-interpretability-local]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En una red neuronal (neural network) grande, los datos pasan por una enorme cantidad de cálculos, y es muy difícil leer en ellos un motivo. Un modelo así es una [[black-box|caja negra]] (black box): entran los datos, sale la respuesta y una persona no logra seguir el camino. A cambio, puede acertar más.[^ml-lens-explainability]',
            en: 'In a large neural network (red neuronal), the data goes through an enormous number of calculations, and it is very hard to read a reason in them. A model like that is a [[black-box|black box]] (caja negra): the data goes in, the answer comes out and a person can’t follow the path in between. In exchange, it may be right more often.[^ml-lens-explainability]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Una caja negra se puede explicar desde afuera. Métodos como SHAP y LIME calculan cuánto influyó cada dato en un resultado.[^responsible-ai-lens-raisp02-bp07] Con una red neuronal grande, ese cálculo suele ser aproximado.[^ml-model-interpretability-local] Vuelva al laboratorio y elija «Aproximadas». La línea de los días que tardó en avisar, que resta 9 puntos, aparece ahora como un rango: de −13 a −5.',
            en: 'A black box can be explained from outside. Methods such as SHAP and LIME work out how much each piece of data influenced a result.[^responsible-ai-lens-raisp02-bp07] For a large neural network, that figure is usually an approximation.[^ml-model-interpretability-local] Go back to the lab and choose “Approximate”. The line for the days until she reported it, which takes away 9 points, now shows up as a range: −13 to −5.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Un modelo que se lee y una caja negra',
            en: 'A model you can read and a black box',
          },
          columns: [
            { es: 'Pregunta', en: 'Question' },
            { es: 'Se puede leer', en: 'Can be read' },
            { es: 'Caja negra', en: 'Black box' },
          ],
          rows: [
            [
              { es: '¿Cuál es un ejemplo?', en: 'What is an example?' },
              {
                es: 'Una suma de puntos, un árbol de decisión pequeño',
                en: 'A sum of points, a small decision tree',
              },
              {
                es: 'Una red neuronal grande, un modelo de lenguaje',
                en: 'A large neural network, a language model',
              },
            ],
            [
              {
                es: '¿De dónde sale la razón?',
                en: 'Where does the reason come from?',
              },
              { es: 'Del propio modelo', en: 'From the model itself' },
              {
                es: 'De otro método, que lo observa desde afuera',
                en: 'From another method, which watches it from outside',
              },
            ],
            [
              {
                es: '¿Cuánto se puede confiar en ella?',
                en: 'How far can you trust it?',
              },
              {
                es: 'Es el mismo cálculo que decidió',
                en: 'It is the same calculation that decided',
              },
              {
                es: 'Orienta, pero puede engañar. Revísela con alguien que conozca el tema[^ml-model-interpretability-overview]',
                en: 'It is a guide, but it can mislead. Check it with someone who knows the subject[^ml-model-interpretability-overview]',
              },
            ],
            [
              { es: '¿Cuándo conviene?', en: 'When is it the better choice?' },
              {
                es: 'Cuando hay que darle a una persona el motivo exacto',
                en: 'When you have to give a person the exact reason',
              },
              {
                es: 'Cuando acierta bastante más, y un error hace poco daño o alguien lo detecta',
                en: 'When it is right far more often, and a mistake does little harm or someone catches it',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Una explicación puede ser local, si habla de un solo caso, o global, si dice qué datos influyen más en todo el modelo.[^ml-model-interpretability-overview] A Matilde le sirve la local. La global le muestra a Milpa Viva que el lugar donde vive la gente resta puntos en miles de reclamos. El equipo no encuentra ningún motivo para esa resta, así que la elimina y después compara los rechazos de cada municipio.',
            en: 'An explanation can be local, if it is about a single case, or global, if it says which data has the most influence across the whole model.[^ml-model-interpretability-overview] Matilde needs the local one. The global one shows Milpa Viva that where people live costs them points in thousands of claims. The team finds no reason for it, so it removes that line and then compares the rejections in each municipality.',
          },
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'Pedirle la razón al modelo no abre la caja',
            en: 'Asking the model for its reason doesn’t open the box',
          },
          body: {
            es: 'Un modelo de lenguaje puede escribir una razón convincente de su respuesta. Un estudio de 2023 con dos de ellos encontró que esas razones podían dejar afuera lo que de verdad había influido.[^unfaithful-explanations-paper] Léalas como un texto más que hay que comprobar.',
            en: 'A language model can write a convincing reason for its answer. A 2023 study of two of them found that those reasons could leave out what had really influenced it.[^unfaithful-explanations-paper] Read them as one more text to check.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-courier-contract',
            type: 'single',
            objective: 'readable-or-black-box',
            prompt: {
              es: 'Una empresa de mensajería usa un modelo que propone a qué repartidores suspender. El contrato la obliga a decirle a cada uno qué dato influyó y exactamente cuánto. Los cuatro modelos que compara aciertan lo suficiente. ¿Cuál le permite cumplir?',
              en: 'A courier company uses a model that suggests which drivers to suspend. The contract says it must tell each driver which fact counted and exactly how much. All four models it is comparing are accurate enough. Which one lets it meet the contract?',
            },
            options: [
              {
                id: 'six-facts',
                text: {
                  es: 'Una suma de seis datos, con los puntos de cada uno a la vista.',
                  en: 'A sum of six facts, with the points for each one in plain sight.',
                },
                correct: true,
                why: {
                  es: 'Aquí la explicación es el propio cálculo. Cada repartidor puede rehacer su suma y discutir una línea.',
                  en: 'Here the explanation is the calculation itself. Each driver can redo the sum and challenge a line.',
                },
              },
              {
                id: 'network-shap',
                text: {
                  es: 'Una red neuronal grande, con SHAP para saber cuánto influyó cada dato.',
                  en: 'A large neural network, with SHAP to show how much each fact counted.',
                },
                correct: false,
                why: {
                  es: 'SHAP sirve para orientarse. Con una red así suele dar una aproximación, y el contrato pide la cantidad exacta.',
                  en: 'SHAP is useful as a guide. With a network like this it usually gives an approximation, and the contract asks for the exact amount.',
                },
              },
              {
                id: 'written-reason',
                text: {
                  es: 'Un modelo de lenguaje, que escribe el motivo de cada suspensión.',
                  en: 'A language model, which writes the reason for each suspension.',
                },
                correct: false,
                why: {
                  es: 'El motivo puede sonar bien y dejar afuera lo que influyó. No hay un cálculo con el que compararlo.',
                  en: 'The reason may sound right and leave out what really counted. There is no calculation to compare it with.',
                },
              },
              {
                id: 'general-report',
                text: {
                  es: 'Una red neuronal grande, con un informe de los datos que más influyen en general.',
                  en: 'A large neural network, with a report on which facts count most overall.',
                },
                correct: false,
                why: {
                  es: 'Ese informe es una explicación global. El contrato promete la de cada repartidor, que es local.',
                  en: 'That report is a global explanation. The contract promises one for each driver, which is a local one.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'read-the-card',
      title: {
        es: 'La tarjeta de un modelo dice para qué sirve y para qué no',
        en: 'A model’s card says what it is for and what it isn’t for',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Antes de colgar, Matilde hace otra pregunta: «¿Y a mí quién me dijo que no, una persona o una máquina?». Pregunta por la [[transparency|transparencia]] (transparency): saber que se usa IA, de qué está hecha y cuáles son sus límites. La [[explainability|explicabilidad]] (explainability) es poder dar las razones de un resultado a la persona que lo recibe. Un sistema puede tener una sin la otra: saber que decidió un modelo no le habría dicho a Matilde que la fecha estaba mal. AWS también llama transparentes a los modelos que se pueden seguir, como un árbol de decisión.[^ml-lens-explainability] Cuando la guía del examen habla de modelos transparentes y explicables,[^aif-c01-domain-4] piense en los que se pueden leer.',
            en: 'Before she hangs up, Matilde asks one more question: “And who told me no, a person or a machine?” She is asking for [[transparency|transparency]] (transparencia): knowing that AI is used, what it is made of and what its limits are. [[explainability|Explainability]] (explicabilidad) is being able to give the reasons for a result to the person who receives it. A system can have one without the other: knowing that a model decided wouldn’t have told Matilde that the date was wrong. AWS also calls a model transparent when its path can be followed, as with a decision tree.[^ml-lens-explainability] When the exam guide speaks of transparent and explainable models,[^aif-c01-domain-4] think of the ones you can read.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En Milpa Viva, solo dos personas saben cómo se hizo el modelo, y nada está escrito. El equipo lo pone todo en una [[model-card|tarjeta de modelo]] (model card), un documento que dice para qué sirve un modelo, con qué se entrenó y qué límites tiene. Un grupo de investigadores propuso la idea en 2018.[^model-cards-paper] Amazon SageMaker Model Cards guarda esas tarjetas y, cuando alguien edita su información, crea una versión nueva.[^sagemaker-model-cards] También admite modelos que no se entrenaron en Amazon SageMaker AI.[^model-cards-faqs] La tarjeta de Milpa Viva dice:',
            en: 'At Milpa Viva, only two people know how the model was made, and nothing is written down. The team puts it all in a [[model-card|model card]] (tarjeta de modelo), a document that says what a model is for, what it was trained on and what its limits are. A group of researchers proposed the idea in 2018.[^model-cards-paper] Amazon SageMaker Model Cards stores these cards and creates a new version when someone edits the information.[^sagemaker-model-cards] It also takes models that were not trained in Amazon SageMaker AI.[^model-cards-faqs] Milpa Viva’s card says:',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: '**Usos previstos** (intended uses). Reclamos por sequía en maíz, de parcelas de hasta diez hectáreas. No se hizo para ganado ni para inundaciones.',
              en: '**Intended uses** (usos previstos). Drought claims for corn, on plots of up to ten hectares. It was not made for livestock or floods.',
            },
            {
              es: '**Nivel de riesgo** (risk rating). Alto, porque de la respuesta depende el ingreso de una familia. Ese nivel lo decide Milpa Viva, no AWS.[^model-cards-faqs]',
              en: '**Risk rating** (nivel de riesgo). High, because a family’s income depends on the answer. Milpa Viva decides that rating, not AWS.[^model-cards-faqs]',
            },
            {
              es: '**Entrenamiento** (training). 4,000 reclamos de tres años, revisados por técnicos.',
              en: '**Training** (entrenamiento). 4,000 claims from three years, reviewed by field technicians.',
            },
            {
              es: '**Evaluación** (evaluation). 84 aciertos de cada 100 reclamos nuevos.',
              en: '**Evaluation** (evaluación). 84 right out of every 100 new claims.',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Milpa Viva tiene además un asistente de chat, que funciona con un modelo fundacional de Amazon Bedrock. Ese modelo lo hizo otra empresa, y el equipo sabe muy poco de él. Dónde buscar depende de lo que quiera saber.',
            en: 'Milpa Viva also has a chat assistant, which runs on a foundation model in Amazon Bedrock. Another company made that model, and the team knows very little about it. Where to look depends on what it wants to know.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Dónde buscar información sobre un modelo',
            en: 'Where to look for information about a model',
          },
          columns: [
            { es: 'Quiero saber', en: 'I want to know' },
            { es: 'Dónde buscar', en: 'Where to look' },
            { es: 'Qué no me dirá', en: 'What it won’t tell me' },
          ],
          rows: [
            [
              {
                es: 'Para qué se hizo y qué límites tiene',
                en: 'What it was made for and what its limits are',
              },
              {
                es: 'Su tarjeta de modelo. Amazon Bedrock tiene una de cada modelo que ofrece.[^bedrock-model-cards] Para algunos de sus propios servicios de IA, AWS publica las AWS AI Service Cards[^aws-responsible-use-of-ai-guide-final]',
                en: 'Its model card. Amazon Bedrock has one for each model it offers.[^bedrock-model-cards] For some of its own AI services, AWS publishes the AWS AI Service Cards[^aws-responsible-use-of-ai-guide-final]',
              },
              {
                es: 'Por qué dio una respuesta concreta',
                en: 'Why it gave one specific answer',
              },
            ],
            [
              {
                es: 'Cómo le va con mis preguntas',
                en: 'How it does on my questions',
              },
              {
                es: 'Una evaluación de Amazon Bedrock: con métricas automáticas, con un LLM como juez (LLM-as-a-judge) o con personas[^bedrock-evaluation]',
                en: 'An Amazon Bedrock evaluation: with automatic metrics, with an LLM as a judge (LLM como juez) or with people[^bedrock-evaluation]',
              },
              {
                es: 'Cómo llegó a cada respuesta',
                en: 'How it reached each answer',
              },
            ],
            [
              { es: 'De qué aprendió', en: 'What it learned from' },
              {
                es: 'La descripción de sus datos de entrenamiento, si su creador la publicó',
                en: 'The description of its training data, if its maker published one',
              },
              {
                es: 'Si acierta con mis casos',
                en: 'Whether it gets my cases right',
              },
            ],
            [
              {
                es: 'Si puedo modificarlo o vender algo hecho con él',
                en: 'Whether I can change it or sell something made with it',
              },
              {
                es: 'Su licencia (license), que dice qué usos permite',
                en: 'Its license (licencia), which says what uses it allows',
              },
              { es: 'Si responde bien', en: 'Whether its answers are good' },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Un [[open-source-model|modelo de código abierto]] (open source model) deja ver más. Según la definición de la Open Source Initiative, cualquiera puede usarlo, estudiarlo, modificarlo y compartirlo, y viene con su código, sus parámetros e información detallada sobre los datos de los que aprendió.[^open-source-ai-definition] Que un modelo se anuncie como abierto no garantiza todo eso, así que lea su licencia.[^jumpstart-model-sources]',
            en: 'An [[open-source-model|open source model]] (modelo de código abierto) lets you see more. By the Open Source Initiative’s definition, anyone can use it, study it, modify it and share it, and it comes with its code, its parameters and detailed information about the data it learned from.[^open-source-ai-definition] A model advertised as open doesn’t necessarily give you all of that, so read its license.[^jumpstart-model-sources]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'A veces el creador publica solo los parámetros, que suelen llamarse pesos (weights): los números que se ajustaron en el entrenamiento. Ese es un modelo de [[open-weights|pesos abiertos]] (open weights), y no muestra de qué aprendió.[^osi-open-weights] Publicar los pesos tampoco lo vuelve explicable: una red neuronal grande sigue siendo una caja negra aunque usted tenga todos sus números en la computadora.',
            en: 'Sometimes the maker publishes only the parameters, usually called weights (pesos): the numbers that were adjusted during training. That is an [[open-weights|open weights]] (pesos abiertos) model, and it doesn’t show what it learned from.[^osi-open-weights] Publishing the weights doesn’t make it explainable either: a large neural network is still a black box even if you have all its numbers on your computer.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-orange-trees',
            type: 'single',
            objective: 'find-information',
            prompt: {
              es: 'Vicente cultiva naranjas bajo una malla oscura. Va a comprar un modelo que cuenta las frutas de cada árbol en una foto, y quiere saber si acierta con las de su huerto. ¿Qué le conviene mirar?',
              en: 'Vicente grows oranges under dark netting. He is about to buy a model that counts the fruit on each tree from a photo, and he wants to know whether it gets his orchard right. What should he look at?',
            },
            options: [
              {
                id: 'own-evaluation',
                text: {
                  es: 'Una evaluación con fotos de sus árboles y las frutas contadas a mano',
                  en: 'An evaluation with photos of his trees and the fruit counted by hand',
                },
                correct: true,
                why: {
                  es: 'Compara la respuesta del modelo con lo que hay en sus árboles, con esa luz. AWS también recomienda evaluar sus servicios de IA con el contenido propio.[^nova-micro-lite-pro-overview]',
                  en: 'It compares the model’s answer with what is on his trees, in that light. AWS also recommends evaluating its AI services on your own content.[^nova-micro-lite-pro-overview]',
                },
              },
              {
                id: 'model-card',
                text: {
                  es: 'La tarjeta de modelo, con los usos previstos y los aciertos que publicó la empresa',
                  en: 'The model card, with the intended uses and the results the company published',
                },
                correct: false,
                why: {
                  es: 'Le sirve para descartar el modelo si no se hizo para huertos. Los aciertos publicados salen de las fotos de la empresa, quizá con mejor luz.',
                  en: 'It helps him rule the model out if it wasn’t made for orchards. The published results come from the company’s photos, perhaps in better light.',
                },
              },
              {
                id: 'license',
                text: {
                  es: 'La licencia, con lo que la empresa le permite hacer con el modelo y los conteos',
                  en: 'The license, with what the company allows him to do with the model and the counts',
                },
                correct: false,
                why: {
                  es: 'Conviene leerla antes de pagar, porque habla de permisos. De los aciertos no dice nada.',
                  en: 'It is worth reading before he pays, because it covers permissions. It says nothing about how often the model is right.',
                },
              },
              {
                id: 'training-data',
                text: {
                  es: 'La descripción de los datos, con los huertos donde se tomaron las fotos',
                  en: 'The description of the data, with the orchards where the photos were taken',
                },
                correct: false,
                why: {
                  es: 'Si ninguno tenía malla, es una mala señal. Pero es una sospecha, y todavía falta contar cuántas veces acierta en su huerto.',
                  en: 'If none of them had netting, that is a bad sign. But it is only a suspicion, and someone still has to count how often the model is right in his orchard.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'what-you-give-up',
      title: {
        es: 'Abrir un modelo también tiene un costo',
        en: 'Opening up a model also has a cost',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Un proveedor le ofrece a Milpa Viva una red neuronal que, según él, acierta más. Con datos de formulario como los de Milpa Viva, la ventaja de un modelo complejo a menudo es muy pequeña.[^interpretable-models-paper] El equipo la mide antes de cambiar de modelo: compara los dos con 1,000 reclamos que ninguno había visto, ya resueltos por técnicos. Mide el rendimiento (performance) y la interpretabilidad, y fija un mínimo para cada medida antes de mirar los resultados.',
            en: 'A vendor offers Milpa Viva a neural network that, it says, is right more often. With form data like Milpa Viva’s, the advantage of a complex model is often very small.[^interpretable-models-paper] The team measures it before switching models: it compares the two on 1,000 claims that neither had seen, already settled by field technicians. It measures performance (rendimiento) and interpretability, and sets a minimum for each measure before looking at the results.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Lo que midió Milpa Viva',
            en: 'What Milpa Viva measured',
          },
          columns: [
            { es: 'Medida y mínimo', en: 'Measure and minimum' },
            { es: 'Suma de puntos', en: 'Sum of points' },
            { es: 'Red neuronal', en: 'Neural network' },
          ],
          rows: [
            [
              {
                es: 'Aciertos de cada 100 reclamos (mínimo: 80)',
                en: 'Right out of every 100 claims (minimum: 80)',
              },
              { es: '84', en: '84' },
              { es: '90', en: '90' },
            ],
            [
              {
                es: 'Rechazos con una razón exacta (mínimo: todos)',
                en: 'Rejections with an exact reason (minimum: all)',
              },
              { es: 'Todos', en: 'All' },
              { es: 'Ninguno', en: 'None' },
            ],
            [
              {
                es: 'De 20 agricultores, cuántos entendieron la razón (mínimo: 15)',
                en: 'Out of 20 farmers, how many understood the reason (minimum: 15)',
              },
              { es: '18', en: '18' },
              { es: '9', en: '9' },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'La red acierta en 6 reclamos más de cada 100, pero cumple solo uno de los tres mínimos, y Milpa Viva se queda con la suma de puntos. AWS aconseja que todas las medidas pasen su mínimo antes de buscar el mejor resultado en una sola.[^responsible-ai-lens-raisp01-bp02] Alguno de los 16 errores que quedan de cada 100 puede dejar a una familia sin el dinero que le tocaba. Por eso una persona revisará cada rechazo antes de enviarlo, como recomienda AWS cuando un error puede tener consecuencias serias.[^responsible-ai-human-oversight]',
            en: 'The network is right on 6 more claims out of every 100, but it meets only one of the three minimums, and Milpa Viva keeps the sum of points. AWS’s advice is to get every measure past its minimum before trying for the best result on any one of them.[^responsible-ai-lens-raisp01-bp02] Some of the 16 mistakes that remain in every 100 may cost a family the money it is owed. So a person will review each rejection before it goes out, as AWS recommends when a mistake could have serious consequences.[^responsible-ai-human-oversight]',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'En otros trabajos, la elección cambia',
            en: 'In other jobs, the choice changes',
          },
          columns: [
            { es: 'Trabajo', en: 'Job' },
            { es: 'Si el modelo se equivoca', en: 'If the model is wrong' },
            { es: 'Qué conviene', en: 'The better choice' },
          ],
          rows: [
            [
              {
                es: 'Ordenar fotos de hojas por enfermedad, para una técnica que las mira todas',
                en: 'Sorting photos of leaves by disease, for a technician who looks at every one',
              },
              {
                es: 'Ella lo nota y la cambia de grupo',
                en: 'She notices and moves the photo',
              },
              {
                es: 'El que más acierte, aunque sea una caja negra',
                en: 'The one that is right most often, even if it is a black box',
              },
            ],
            [
              {
                es: 'Recomendar semillas en la página web',
                en: 'Recommending seeds on the website',
              },
              {
                es: 'El cliente ve una semilla que no le interesa',
                en: 'A customer sees a seed they don’t want',
              },
              {
                es: 'El que más acierte. Un sistema de poco riesgo puede no necesitar explicación[^aws-responsible-use-of-ai-guide-final]',
                en: 'The one that is right most often. A low-risk system may not need an explanation[^aws-responsible-use-of-ai-guide-final]',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Contarlo todo también tiene riesgos. Si Milpa Viva publicara que cada foto vale 5 puntos y la fecha, 20, alguien podría inventar los datos justos para llegar a 45. Además, las razones de un caso pueden revelar datos personales.',
            en: 'Telling people everything has risks too. If Milpa Viva published that each photo is worth 5 points and the date 20, someone could make up just enough facts to reach 45. The reasons in a case can also reveal personal data.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La transparencia también puede chocar con la seguridad de las personas (safety). Si un asistente publica las frases exactas que bloquea, quien quiere hacer daño las escribe de otra manera. AWS lo trata como un equilibrio: cuente lo que la gente necesita para confiar y compruebe que eso no le sirva a quien quiere atacar el sistema.[^responsible-ai-lens-rairc03-bp10] Milpa Viva decide qué recibe cada quien:',
            en: 'Transparency can also clash with people’s safety (seguridad de las personas). If an assistant publishes the exact phrases it blocks, someone who wants to do harm writes them another way. AWS treats it as a balance: tell people what they need to trust the system, and check that what you tell them doesn’t help an attacker.[^responsible-ai-lens-rairc03-bp10] Milpa Viva decides what each person gets:',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: '**A todo el mundo:** que un modelo califica los reclamos, qué clases de datos usa, cuánto acierta y cómo pedir una revisión.',
              en: '**Everyone:** that a model scores the claims, what kinds of data it uses, how often it is right and how to ask for a review.',
            },
            {
              es: '**A Matilde:** las razones de su caso, con palabras comunes, y qué puede corregir.',
              en: '**Matilde:** the reasons in her case, in everyday words, and what she can correct.',
            },
            {
              es: '**A la auditora:** los puntos de cada dato, la tarjeta de modelo y los resultados de cada municipio.',
              en: '**The auditor:** the points for each fact, the model card and the results for each municipality.',
            },
          ],
        },
        {
          kind: 'check',
          question: {
            id: 'check-hotel-reviews',
            type: 'single',
            objective: 'weigh-tradeoffs',
            prompt: {
              es: 'Un sitio de viajes usa un modelo que retira opiniones falsas. Retiró la de Bernardo, que sí estuvo en el hotel, y él pide una explicación. El equipo teme que, si cuenta todas las reglas, los tramposos aprendan a esquivarlas. ¿Qué conviene hacer?',
              en: 'A travel site uses a model that takes down fake reviews. It took down the one by Bernardo, who did stay at the hotel, and he asks for an explanation. The team is afraid that if it reveals all the rules, cheaters will learn to get around them. What should it do?',
            },
            options: [
              {
                id: 'main-reason',
                text: {
                  es: 'Decirle qué influyó más en su caso y cómo pedir que una persona lo revise.',
                  en: 'Tell him what counted most in his case and how to ask a person to review it.',
                },
                correct: true,
                why: {
                  es: 'Bernardo puede responder a esa razón, por ejemplo con su factura. Y nadie recibe la lista completa de reglas.',
                  en: 'Bernardo can respond to that reason, with his bill for example. And nobody gets the full list of rules.',
                },
              },
              {
                id: 'publish-all',
                text: {
                  es: 'Publicar todas las reglas con sus puntos, para que Bernardo rehaga la suma.',
                  en: 'Publish all the rules with their points, so that Bernardo can redo the sum.',
                },
                correct: false,
                why: {
                  es: 'Bernardo necesita las razones de su caso. La lista entera le sirve más a quien quiere publicar opiniones falsas.',
                  en: 'Bernardo needs the reasons in his own case. The whole list is more useful to someone who wants to post fake reviews.',
                },
              },
              {
                id: 'all-secret',
                text: {
                  es: 'Contestarle que las razones son secretas, para que nadie esquive el modelo.',
                  en: 'Reply that the reasons are secret, so that nobody can get around the model.',
                },
                correct: false,
                why: {
                  es: 'Protege las reglas y deja el error como está. El equipo tampoco se entera de que su modelo retira opiniones verdaderas.',
                  en: 'It protects the rules and leaves the mistake in place. The team doesn’t find out that its model takes down real reviews, either.',
                },
              },
              {
                id: 'black-box',
                text: {
                  es: 'Cambiar a una caja negra, para que no haya reglas que alguien pueda copiar.',
                  en: 'Switch to a black box, so that there are no rules for anyone to copy.',
                },
                correct: false,
                why: {
                  es: 'Bernardo seguiría sin respuesta, y ahora el equipo tampoco podría seguir el resultado. Una caja negra también se puede esquivar probando con muchas opiniones.',
                  en: 'Bernardo would still have no answer, and now the team couldn’t follow the result either. A black box can be gotten around too, by trying out many reviews.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'design-for-people',
      title: {
        es: 'Una buena explicación le sirve a quien recibe la decisión',
        en: 'A good explanation helps the person who receives the decision',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Falta cambiar el mensaje. «Reclamo rechazado» era cierto, y Matilde no pudo hacer nada con él. El [[human-centered-design|diseño centrado en las personas]] (human-centered design) empieza por quien recibe la decisión: qué necesita entender y qué tiene que hacer después. Milpa Viva lo convierte en seis reglas:',
            en: 'The message still has to change. “Claim rejected” was true, and Matilde couldn’t do anything with it. [[human-centered-design|Human-centered design]] (diseño centrado en las personas) starts from the person who receives the decision: what they need to understand and what they have to do next. Milpa Viva turns it into six rules:',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: '**Avisar que participó la IA.** Matilde no tiene que adivinar quién decidió.[^aws-responsible-use-of-ai-guide-final]',
              en: '**Say that AI took part.** Matilde doesn’t have to guess who decided.[^aws-responsible-use-of-ai-guide-final]',
            },
            {
              es: '**Dar la razón verdadera con palabras comunes.**[^four-principles-explainable-artificial-intelligence] «La fecha de siembra está fuera de la temporada» se entiende. «Variable 5 = 0» no.',
              en: '**Give the true reason in everyday words.**[^four-principles-explainable-artificial-intelligence] “The planting date is outside the season” is clear. “Variable 5 = 0” is not.',
            },
            {
              es: '**Decir qué se puede corregir.** Un botón abre el formulario en la fecha.',
              en: '**Say what can be corrected.** A button opens the form at the date.',
            },
            {
              es: '**Mostrar los límites.**[^four-principles-explainable-artificial-intelligence] Un satélite mide los días sin lluvia. Si le faltan datos de alguno, el mensaje lo dice.',
              en: '**Show the limits.**[^four-principles-explainable-artificial-intelligence] A satellite measures the days without rain. If it has no data for some of them, the message says so.',
            },
            {
              es: '**Ofrecer a una persona.** El mensaje trae el teléfono de alguien que puede revisar el caso.',
              en: '**Offer a person.** The message has the phone number of someone who can review the case.',
            },
            {
              es: '**Escuchar.** El botón «Esto está mal» recoge [[user-feedback|comentarios de los usuarios]] (user feedback), y el equipo los lee cada semana.[^aws-responsible-use-of-ai-guide-final]',
              en: '**Listen.** The “This is wrong” button collects [[user-feedback|user feedback]] (comentarios de los usuarios), and the team reads it every week.[^aws-responsible-use-of-ai-guide-final]',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'idea',
          title: {
            es: 'El mensaje que Matilde recibiría hoy',
            en: 'The message Matilde would get today',
          },
          body: {
            es: '«Un sistema de inteligencia artificial calificó su reclamo y una persona revisó el resultado. No se aprobó, sobre todo por la fecha de siembra: usted escribió 14 de junio, y la temporada asegurada cierra el 31 de mayo. Si la fecha está mal, corríjala aquí. Si no está de acuerdo, llámenos y hable con una persona».',
            en: '“An artificial intelligence system scored your claim and a person reviewed the result. It was not approved, mainly because of the planting date: you wrote June 14, and the insured season closes on May 31. If the date is wrong, correct it here. If you disagree, call us and talk to a person.”',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Con ese mensaje, Matilde habría corregido la fecha sin llamar a nadie. Los comentarios también le sirven a Milpa Viva: en dos meses, 60 personas avisan de un dato equivocado, y 41 de ellas habían puesto mal el mes. El equipo cambia el formulario. Ahora el mes aparece con letras, y hay un aviso antes de enviar si la fecha queda fuera de la temporada.',
            en: 'With that message, Matilde would have corrected the date without calling anyone. The feedback helps Milpa Viva too: in two months, 60 people report a mistake in their data, and 41 of them had put the wrong month. The team changes the form. Now the month appears as a word, and there is a warning before sending if the date falls outside the season.',
          },
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'La guía en español dice «compensaciones»',
            en: 'The exam guide says “AI decision transparency”',
          },
          body: {
            es: 'La guía en español escribe «diseño centrado en el ser humano», «mecanismos de retroalimentación de los usuarios» y «compensaciones», que es lo que se gana y se pierde al elegir (tradeoffs).[^aif-c01-domain-4-es] También nombra la «transparencia de las decisiones de la IA» sin explicarla. En esta lección son las tres primeras reglas de la lista. La guía en inglés llama Amazon Bedrock Model Evaluations a las evaluaciones de Amazon Bedrock.[^aif-c01-domain-4]',
            en: 'The guide doesn’t explain that name. In this lesson, it stands for the first three rules of the list. The evaluations in Amazon Bedrock appear as “Amazon Bedrock Model Evaluations”.[^aif-c01-domain-4] The Spanish guide writes “diseño centrado en el ser humano” for human-centered design, “retroalimentación” for feedback and “compensaciones” for tradeoffs.[^aif-c01-domain-4-es]',
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'Con las razones de su caso, una persona puede encontrar un dato equivocado y corregirlo. Si solo recibe un «no», tiene que adivinar.',
      en: 'With the reasons in their own case, a person can find a wrong piece of data and correct it. If all they get is a “no”, they have to guess.',
    },
    {
      es: 'Transparencia es saber que se usa IA, de qué está hecha y cuáles son sus límites. Explicabilidad es poder dar las razones de un resultado a la persona que lo recibe.',
      en: 'Transparency is knowing that AI is used, what it is made of and what its limits are. Explainability is being able to give the reasons for a result to the person who receives it.',
    },
    {
      es: 'Una suma de puntos o un árbol de decisión pequeño se pueden leer. Una red neuronal grande es una caja negra, y una explicación hecha desde afuera suele ser aproximada.',
      en: 'A sum of points or a small decision tree can be read. A large neural network is a black box, and an explanation made from outside is usually an approximation.',
    },
    {
      es: 'La tarjeta de modelo dice para qué se hizo un modelo y qué límites tiene. Una evaluación muestra cómo le va con casos como los suyos, y la licencia dice qué usos permite.',
      en: 'The model card says what a model was made for and what its limits are. An evaluation shows how it does on cases like yours, and the license says what uses it allows.',
    },
    {
      es: 'Mida el rendimiento y la interpretabilidad, fije un mínimo para cada uno y decida según el daño que puede hacer un error. Cuente lo suficiente para que la gente confíe, sin enseñarle a nadie a burlar el sistema.',
      en: 'Measure performance and interpretability, set a minimum for each one, and decide by the harm a mistake can do. Tell people enough to trust the system, without teaching anyone how to get around it.',
    },
    {
      es: 'Un buen mensaje avisa que participó la IA, da la razón principal con palabras comunes, dice qué se puede corregir y ofrece hablar con una persona.',
      en: 'A good message says that AI took part, gives the main reason in everyday words, says what can be corrected and offers a person to talk to.',
    },
  ],
  terms: [
    {
      id: 'feature-attribution',
      term: {
        es: 'contribución de cada dato',
        en: 'feature attribution',
      },
      definition: {
        es: 'Parte de un resultado que viene de cada dato de entrada. Puede sumar o restar.',
        en: 'The part of a result that comes from each piece of input data. It can add or take away.',
      },
    },
    {
      id: 'black-box',
      term: { es: 'caja negra', en: 'black box' },
      definition: {
        es: 'Modelo que da una respuesta sin que una persona pueda seguir cómo llegó a ella.',
        en: 'A model that gives an answer without a person being able to follow how it got there.',
      },
    },
    {
      id: 'transparency',
      term: { es: 'transparencia', en: 'transparency' },
      definition: {
        es: 'Saber que se usa IA, de qué está hecha y cuáles son sus límites.',
        en: 'Knowing that AI is used, what it is made of and what its limits are.',
      },
    },
    {
      id: 'explainability',
      term: { es: 'explicabilidad', en: 'explainability' },
      definition: {
        es: 'Poder dar las razones de un resultado a la persona que lo recibe.',
        en: 'Being able to give the reasons for a result to the person who receives it.',
      },
    },
    {
      id: 'model-card',
      term: { es: 'tarjeta de modelo', en: 'model card' },
      definition: {
        es: 'Documento que dice para qué sirve un modelo, con qué se entrenó y qué límites tiene.',
        en: 'A document that says what a model is for, what it was trained on and what its limits are.',
      },
    },
    {
      id: 'open-source-model',
      term: { es: 'modelo de código abierto', en: 'open source model' },
      definition: {
        es: 'Modelo que cualquiera puede usar, estudiar, modificar y compartir, publicado con su código, sus parámetros e información sobre sus datos.',
        en: 'A model that anyone can use, study, modify and share, published with its code, its parameters and information about its data.',
      },
    },
    {
      id: 'open-weights',
      term: { es: 'pesos abiertos', en: 'open weights' },
      definition: {
        es: 'Se dice de un modelo cuyo creador publica los números que se ajustaron en el entrenamiento, pero no de qué datos aprendió.',
        en: 'Describes a model whose maker publishes the numbers that were adjusted during training, but not the data it learned from.',
      },
    },
    {
      id: 'human-centered-design',
      term: {
        es: 'diseño centrado en las personas',
        en: 'human-centered design',
      },
      definition: {
        es: 'Diseñar a partir de quien va a usar o recibir algo: qué necesita entender y qué tiene que hacer después.',
        en: 'Design that starts from the person who will use or receive something: what they need to understand and what they have to do next.',
      },
    },
    {
      id: 'user-feedback',
      term: { es: 'comentarios de los usuarios', en: 'user feedback' },
      definition: {
        es: 'Lo que las personas dicen sobre un resultado, por ejemplo que está mal. Sirve para corregir el sistema.',
        en: 'What people say about a result, for example that it is wrong. It is used to correct the system.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-jewelry-show',
      type: 'single',
      objective: 'read-contributions',
      prompt: {
        es: 'Clara pidió un puesto en una exposición de joyería. Un modelo acepta desde 50 puntos, y ella tiene 38: años de oficio +18, fotos de su trabajo +14, cartas de clientes +9 (el máximo es 10), distancia −3 y pago de la inscripción 0. Un pago registrado vale 20. ¿Qué mensaje explica mejor el rechazo?',
        en: 'Clara applied for a stall at a jewelry show. A model accepts applications from 50 points up, and she has 38: years in the trade +18, photos of her work +14, letters from customers +9 (the maximum is 10), distance −3 and registration payment 0. A recorded payment is worth 20. Which message explains the rejection best?',
      },
      hint: {
        es: 'Busque el dato que alcanzaría por sí solo para llegar a 50.',
        en: 'Look for the fact that would be enough, by itself, to reach 50.',
      },
      options: [
        {
          id: 'payment-missing',
          text: {
            es: '«No figura el pago de su inscripción. Si ya pagó, envíenos el recibo».',
            en: '“We have no record of your registration payment. If you have paid, send us the receipt.”',
          },
          correct: true,
          why: {
            es: 'Con esos 20 puntos llegaría a 58. El mensaje nombra lo que más faltó y dice qué hacer.',
            en: 'Those 20 points would take her to 58. The message names what was missing most and says what to do.',
          },
        },
        {
          id: 'too-far',
          text: {
            es: '«Su taller queda lejos, y la distancia es lo que le resta puntos».',
            en: '“Your workshop is far away, and distance is what takes points away.”',
          },
          correct: false,
          why: {
            es: 'Es la única línea que resta, pero sin ella tendría 41. Una línea en cero puede influir más que una negativa.',
            en: 'It is the only line that subtracts, but without it she would have 41. A line at zero can matter more than a negative one.',
          },
        },
        {
          id: 'years-count-most',
          text: {
            es: '«Lo que más contó a su favor fueron los años de oficio: 18 puntos».',
            en: '“What counted most in your favor was your years in the trade: 18 points.”',
          },
          correct: false,
          why: {
            es: 'Es cierto, y habla de lo que la ayudó. No le dice por qué la rechazaron.',
            en: 'That is true, and it is about what helped her. It doesn’t tell her why she was rejected.',
          },
        },
        {
          id: 'more-letters',
          text: {
            es: '«Le faltan cartas de clientes. Si agrega una más, vuelva a presentarse».',
            en: '“You need more letters from customers. If you add another one, apply again.”',
          },
          correct: false,
          why: {
            es: 'Las cartas dan como máximo 1 punto más. Clara haría el trabajo, llegaría a 39 y recibiría otro rechazo.',
            en: 'The letters can give her 1 more point at most. Clara would do the work, reach 39 and be rejected again.',
          },
        },
      ],
    },
    {
      id: 'practice-dance-school',
      type: 'single',
      objective: 'readable-or-black-box',
      prompt: {
        es: 'Bernardo dirige una academia de baile. Un modelo señala qué alumnos podrían dejar las clases, y su informe dice: «En general, lo que más influye son las faltas». Una madre pregunta por qué señaló a su hija, que nunca ha faltado. ¿Qué necesita Bernardo para contestarle?',
        en: 'Bernardo runs a dance school. A model flags which students might drop out, and its report says: “In general, absences have the most influence.” A mother asks why it flagged her daughter, who has never missed a class. What does Bernardo need to answer her?',
      },
      hint: {
        es: 'La madre pregunta por una sola alumna. Mire de cuántas habla el informe.',
        en: 'The mother is asking about one student. Look at how many the report talks about.',
      },
      options: [
        {
          id: 'local',
          text: {
            es: 'Una explicación local, con lo que influyó en el resultado de la niña',
            en: 'A local explanation, with what influenced the girl’s result',
          },
          correct: true,
          why: {
            es: 'Puede que en su caso haya influido otro dato, como un cambio de horario. Solo la explicación de ese resultado lo muestra.',
            en: 'In her case something else may have counted, such as a change of schedule. Only an explanation of that result shows it.',
          },
        },
        {
          id: 'longer-global',
          text: {
            es: 'Una explicación global más larga, con todos los datos en orden de influencia',
            en: 'A longer global explanation, with all the data in order of influence',
          },
          correct: false,
          why: {
            es: 'Seguiría hablando de todos los alumnos a la vez. Lo que más influye en general puede no contar nada en un caso.',
            en: 'It would still be about all the students at once. What matters most in general may count for nothing in one case.',
          },
        },
        {
          id: 'card',
          text: {
            es: 'La tarjeta de modelo, con los usos previstos y los datos de entrenamiento',
            en: 'The model card, with the intended uses and the training data',
          },
          correct: false,
          why: {
            es: 'La tarjeta describe el modelo. No guarda las razones de cada resultado.',
            en: 'The card describes the model. It doesn’t keep the reasons for each result.',
          },
        },
        {
          id: 'retrain',
          text: {
            es: 'Un modelo nuevo, porque señalar a alguien que no falta es un error',
            en: 'A new model, because flagging someone who never misses class is a mistake',
          },
          correct: false,
          why: {
            es: 'Todavía no se sabe si es un error. Las faltas son lo que más influye en general, y hay otros datos.',
            en: 'Nobody knows yet whether it is a mistake. Absences have the most influence in general, and there is other data.',
          },
        },
      ],
    },
    {
      id: 'practice-garifuna',
      type: 'single',
      objective: 'find-information',
      prompt: {
        es: 'Vicente descarga un modelo que traduce al garífuna. Su creador publicó los pesos y una licencia que permite modificarlo y vender lo que se haga con él. No publicó nada más. ¿Qué puede saber Vicente con eso?',
        en: 'Vicente downloads a model that translates into Garifuna. Its maker published the weights and a license that allows people to modify it and sell what they make with it. Nothing else was published. What can Vicente tell from that?',
      },
      hint: {
        es: 'Pregúntese qué dice una licencia y qué son los pesos.',
        en: 'Ask yourself what a license says and what the weights are.',
      },
      options: [
        {
          id: 'permissions-only',
          text: {
            es: 'Lo que tiene permitido hacer, pero no de qué textos aprendió',
            en: 'What he is allowed to do, but not which texts it learned from',
          },
          correct: true,
          why: {
            es: 'Es un modelo de pesos abiertos. Para saber de qué aprendió haría falta la información sobre sus datos, que pide la definición de código abierto.',
            en: 'It is an open weights model. To know what it learned from, he would need the information about its data, which the open source definition asks for.',
          },
        },
        {
          id: 'texts-in-weights',
          text: {
            es: 'De qué textos aprendió, porque los pesos traen la lista',
            en: 'Which texts it learned from, because the weights include the list',
          },
          correct: false,
          why: {
            es: 'Los pesos son números que se ajustaron al entrenarlo. No son una lista de textos ni dicen de dónde salieron.',
            en: 'Weights are numbers that were adjusted during training. They are not a list of texts and don’t say where the texts came from.',
          },
        },
        {
          id: 'why-each-word',
          text: {
            es: 'Por qué elige cada palabra, porque tiene todos sus números',
            en: 'Why it picks each word, because he has all its numbers',
          },
          correct: false,
          why: {
            es: 'Tener los números no permite seguir el camino hasta una palabra. El modelo sigue siendo una caja negra.',
            en: 'Having the numbers doesn’t let him follow the path to a word. The model is still a black box.',
          },
        },
        {
          id: 'translates-well',
          text: {
            es: 'Que traduce bien, porque la licencia permite venderlo',
            en: 'That it translates well, because the license allows sales',
          },
          correct: false,
          why: {
            es: 'La licencia da un permiso y no habla de calidad. Para eso tiene que evaluarlo con sus propios textos.',
            en: 'The license gives a permission and says nothing about quality. For that he has to evaluate it on his own texts.',
          },
        },
      ],
    },
    {
      id: 'practice-photo-archive',
      type: 'single',
      objective: 'weigh-tradeoffs',
      prompt: {
        es: 'Una alcaldía tiene 30,000 fotos viejas sin ordenar. Un modelo propondrá el tema de cada una, y una archivista mirará todas antes de guardarlas. Hacen falta 85 aciertos de cada 100. Un árbol de decisión acierta 61 y una red neuronal, 94. ¿Cuál conviene?',
        en: 'A city hall has 30,000 old photos in no order. A model will suggest a topic for each one, and an archivist will look at them all before filing them. It needs 85 right out of every 100. A decision tree gets 61 and a neural network gets 94. Which one should it use?',
      },
      hint: {
        es: 'Piense en quién se entera de un error y cuánto daño hace.',
        en: 'Think about who notices a mistake and how much harm it does.',
      },
      options: [
        {
          id: 'network',
          text: {
            es: 'La red neuronal, porque llega al mínimo y la archivista corrige los errores',
            en: 'The neural network, because it meets the minimum and the archivist fixes the mistakes',
          },
          correct: true,
          why: {
            es: 'La archivista cambia de lugar una foto mal puesta en cuanto la ve, y nadie espera una razón. Aquí pesan más los aciertos.',
            en: 'The archivist moves a misplaced photo as soon as she sees it, and nobody is waiting for a reason. Here being right more often matters more.',
          },
        },
        {
          id: 'tree-always',
          text: {
            es: 'El árbol, porque un modelo que se lee conviene más en cualquier trabajo',
            en: 'The decision tree, because a model you can read is the better choice in any job',
          },
          correct: false,
          why: {
            es: 'Leerlo importa cuando hay que responderle a alguien. Este árbol, además, queda lejos del mínimo y le dejaría 39 fotos mal de cada 100.',
            en: 'Reading it matters when you have to answer to someone. This tree is also far below the minimum and would leave her 39 wrong photos in every 100.',
          },
        },
        {
          id: 'neither-yet',
          text: {
            es: 'Ninguno, porque antes hay que poder explicar los 94 aciertos de la red',
            en: 'Neither, because first someone has to be able to explain the network’s 94',
          },
          correct: false,
          why: {
            es: 'En un trabajo de poco riesgo, con una persona que mira cada resultado, esa explicación no cambia nada.',
            en: 'In a low-risk job, with a person looking at each result, that explanation wouldn’t change anything.',
          },
        },
        {
          id: 'tree-visible-errors',
          text: {
            es: 'El árbol, porque sus errores pesan menos si se ve de dónde salen',
            en: 'The decision tree, because its mistakes matter less if you can see where they come from',
          },
          correct: false,
          why: {
            es: 'Ver el origen de un error ayuda a corregirlo, pero la foto queda igual de mal. Y este árbol se equivoca mucho más.',
            en: 'Seeing where a mistake comes from helps you fix it, but the photo is just as wrong. And this tree makes far more of them.',
          },
        },
      ],
    },
    {
      id: 'practice-scooter-rental',
      type: 'multiple',
      objective: 'design-explanation',
      prompt: {
        es: 'Una empresa que alquila motos rechaza a Bernardo con este mensaje: «Alquiler denegado». Un modelo leyó que su pasaporte está vencido, pero él lo renovó el mes pasado. ¿Qué dos cambios en el mensaje le permitirían resolver el problema? Elija dos.',
        en: 'A scooter rental company turns Bernardo down with this message: “Rental denied”. A model read that his passport has expired, but he renewed it last month. Which two changes to the message would let him solve the problem? Choose two.',
      },
      hint: {
        es: 'Bernardo necesita saber qué salió mal y qué puede hacer.',
        en: 'Bernardo needs to know what went wrong and what he can do.',
      },
      options: [
        {
          id: 'say-expired',
          text: {
            es: 'Decir que el pasaporte aparece como vencido',
            en: 'Saying that the passport shows as expired',
          },
          correct: true,
          why: {
            es: 'Es la razón principal, en palabras comunes. Bernardo ve enseguida cuál es el dato viejo.',
            en: 'It is the main reason, in everyday words. Bernardo sees right away which fact is out of date.',
          },
        },
        {
          id: 'upload-or-person',
          text: {
            es: 'Dar un enlace para enviar el nuevo o hablar con alguien',
            en: 'Giving a link to send the new one or talk to someone',
          },
          correct: true,
          why: {
            es: 'La razón sola no alcanza si no hay dónde corregir el dato. Y una persona sirve cuando el caso se sale de lo previsto.',
            en: 'The reason isn’t enough by itself if there is nowhere to correct the fact. And a person helps when the case is out of the ordinary.',
          },
        },
        {
          id: 'overall-accuracy',
          text: {
            es: 'Agregar cuántos alquileres decide bien el modelo',
            en: 'Adding how many rentals the model decides correctly',
          },
          correct: false,
          why: {
            es: 'Es un buen dato para la página web. A Bernardo no le dice qué pasó con el suyo.',
            en: 'It is useful on the website. It doesn’t tell Bernardo what happened with his.',
          },
        },
        {
          id: 'kinder-tone',
          text: {
            es: 'Escribir la misma respuesta con un tono más amable',
            en: 'Writing the same answer in a friendlier tone',
          },
          correct: false,
          why: {
            es: 'Se lee mejor, y Bernardo sigue sin saber qué corregir.',
            en: 'It reads better, and Bernardo still doesn’t know what to correct.',
          },
        },
        {
          id: 'model-type',
          text: {
            es: 'Explicar qué tipo de modelo leyó sus datos',
            en: 'Explaining what type of model read his data',
          },
          correct: false,
          why: {
            es: 'Avisar que participó la IA es parte de un buen mensaje. El tipo de modelo le interesa a una auditora, pero a Bernardo no le resuelve nada.',
            en: 'Saying that AI took part is part of a good message. The type of model interests an auditor, but it doesn’t help Bernardo.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-held-package',
      type: 'single',
      objective: 'read-contributions',
      prompt: {
        es: 'Una empresa de envíos usa un modelo que retiene todo paquete que suma 50 puntos o más. El de Bernardo tiene 62: valor sin declarar +45, destino +9 y tamaño +8. Si el valor está declarado, esa línea suma 5. Bernardo dejó la casilla en blanco por descuido, y lo demás está bien. ¿Qué le conviene hacer?',
        en: 'A shipping company uses a model that holds back any package that scores 50 points or more. Bernardo’s has 62: value not declared +45, destination +9 and size +8. When the value is declared, that line adds 5. Bernardo left the box blank by mistake, and everything else is right. What should he do?',
      },
      options: [
        {
          id: 'declare-value',
          text: {
            es: 'Declarar el valor, que baja la suma a 22 puntos',
            en: 'Declare the value, which brings the sum down to 22 points',
          },
          correct: true,
          why: {
            es: '5 + 9 + 8 = 22, lejos de 50. Aquí los puntos van en contra de Bernardo, y la línea que más suma es la del dato que falta.',
            en: '5 + 9 + 8 = 22, far from 50. Here points count against Bernardo, and the line that adds the most is the one with the missing fact.',
          },
        },
        {
          id: 'smaller-box',
          text: {
            es: 'Usar una caja más pequeña, que baja la suma a 54 puntos o más',
            en: 'Use a smaller box, which brings the sum down to 54 points or more',
          },
          correct: false,
          why: {
            es: 'Aunque la línea del tamaño quedara en cero, el paquete seguiría retenido. Y el tamaño estaba bien.',
            en: 'Even if the size line went to zero, the package would still be held. And the size was right.',
          },
        },
        {
          id: 'value-and-destination',
          text: {
            es: 'Declarar el valor y cambiar el destino, para bajar a 13 puntos',
            en: 'Declare the value and change the destination, to get down to 13 points',
          },
          correct: false,
          why: {
            es: 'Con el valor alcanza. El destino es correcto, y cambiarlo enviaría el paquete a otro lugar.',
            en: 'The value is enough. The destination is correct, and changing it would send the package somewhere else.',
          },
        },
        {
          id: 'only-review',
          text: {
            es: 'Pedir que alguien lo revise sin llenar la casilla, y seguir en 62 puntos',
            en: 'Ask someone to review it without filling in the box, and stay at 62 points',
          },
          correct: false,
          why: {
            es: 'La revisión encontraría la misma casilla vacía. Hablar con una persona ayuda más cuando los datos están bien y usted no está de acuerdo.',
            en: 'The review would find the same empty box. Talking to a person helps more when the facts are right and you still disagree.',
          },
        },
      ],
    },
    {
      id: 'quiz-welding-course',
      type: 'single',
      objective: 'read-contributions',
      prompt: {
        es: 'Un modelo de puntos ordena a quienes piden entrar a un curso de soldadura. Al leer las razones, Amalia ve que el código postal les resta 12 puntos a todos los que viven en dos zonas. Nadie recuerda por qué. ¿Qué debería hacer primero?',
        en: 'A points model ranks the people who apply for a welding course. Reading the reasons, Amalia sees that the postal code takes 12 points away from everyone who lives in two areas. Nobody remembers why. What should she do first?',
      },
      options: [
        {
          id: 'investigate',
          text: {
            es: 'Averiguar qué hay detrás de esa resta y comparar cuántos entran de cada zona',
            en: 'Find out what is behind those lost points and compare how many get in from each area',
          },
          correct: true,
          why: {
            es: 'El código postal puede delatar otro dato, como el ingreso. La explicación mostró la línea, y ahora hay que medir a quién perjudica.',
            en: 'A postal code can give away another fact, such as income. The explanation showed the line, and now someone has to measure who it hurts.',
          },
        },
        {
          id: 'same-for-all',
          text: {
            es: 'Dejarla como está, porque la cuenta es exacta y vale para todos en esas zonas',
            en: 'Leave it as it is, because the math is exact and applies to everyone in those areas',
          },
          correct: false,
          why: {
            es: 'Una cuenta exacta puede aplicar una regla injusta. Que la resta se repita en un mismo grupo es motivo para mirarla.',
            en: 'An exact calculation can apply an unfair rule. Points being taken from the same group every time is a reason to look into it.',
          },
        },
        {
          id: 'hide-line',
          text: {
            es: 'Quitar esa línea del mensaje, para que nadie discuta el resultado',
            en: 'Take that line out of the message, so that nobody argues with the result',
          },
          correct: false,
          why: {
            es: 'La resta seguiría ahí, y nadie podría reclamar por ella. El mensaje tiene que dar la razón verdadera.',
            en: 'The points would still be taken away, and nobody could object. The message has to give the true reason.',
          },
        },
        {
          id: 'change-address',
          text: {
            es: 'Pedirles a esas personas que revisen su código postal y lo envíen otra vez',
            en: 'Ask those people to check their postal code and send it in again',
          },
          correct: false,
          why: {
            es: 'El dato está bien en todos los casos. Lo que hay que revisar es la regla, y eso le toca a quien dirige el curso.',
            en: 'The data is right in every case. What needs checking is the rule, and that is up to whoever runs the course.',
          },
        },
      ],
    },
    {
      id: 'quiz-telescopes-by-hand',
      type: 'multiple',
      objective: 'readable-or-black-box',
      prompt: {
        es: 'Un club de astronomía usa un sistema para decidir a quién le presta telescopios. La directora quiere poder seguir a mano cualquier resultado, desde los datos hasta la respuesta. ¿Qué dos sistemas se lo permiten? Elija dos.',
        en: 'An astronomy club uses a system to decide who can borrow its telescopes. The director wants to be able to follow any result by hand, from the data to the answer. Which two systems let her do that? Choose two.',
      },
      options: [
        {
          id: 'five-facts',
          text: {
            es: 'Una suma de cinco datos, con los puntos de cada uno en una hoja',
            en: 'A sum of five facts, with the points for each one on a sheet',
          },
          correct: true,
          why: {
            es: 'Multiplica, suma y compara con el mínimo. El cálculo entero cabe en la hoja.',
            en: 'She multiplies, adds and compares with the minimum. The whole calculation fits on the sheet.',
          },
        },
        {
          id: 'seven-questions',
          text: {
            es: 'Un árbol de decisión con siete preguntas de sí o no',
            en: 'A decision tree with seven yes-or-no questions',
          },
          correct: true,
          why: {
            es: 'Contesta cada pregunta y sigue la rama hasta el final. Con miles de preguntas ya no sería tan fácil de leer.',
            en: 'She answers each question and follows the branch to the end. With thousands of questions it would no longer be so readable.',
          },
        },
        {
          id: 'network-lime',
          text: {
            es: 'Una red neuronal grande, con un gráfico de LIME para cada caso',
            en: 'A large neural network, with a LIME chart for each case',
          },
          correct: false,
          why: {
            es: 'El gráfico orienta sobre lo que influyó. El camino dentro de la red sigue sin poder leerse.',
            en: 'The chart is a guide to what influenced the result. The path inside the network still can’t be read.',
          },
        },
        {
          id: 'downloaded-weights',
          text: {
            es: 'Un modelo de lenguaje descargado, con todos sus pesos a la vista',
            en: 'A downloaded language model, with all its weights in plain sight',
          },
          correct: false,
          why: {
            es: 'Son muchísimos números sin un significado que se pueda leer. Publicarlos da acceso al modelo, no a sus motivos.',
            en: 'That is a huge quantity of numbers with no meaning anyone can read. Publishing them gives access to the model, not to its reasons.',
          },
        },
        {
          id: 'written-steps',
          text: {
            es: 'Un modelo de lenguaje que escribe sus motivos en tres pasos',
            en: 'A language model that writes out its reasons in three steps',
          },
          correct: false,
          why: {
            es: 'Los pasos son texto generado, y pueden dejar afuera algo que influyó. No son el cálculo que produjo la respuesta.',
            en: 'The steps are generated text, and they can leave out something that affected the answer. They are not the calculation that produced the answer.',
          },
        },
      ],
    },
    {
      id: 'quiz-birds-and-frogs',
      type: 'single',
      objective: 'find-information',
      prompt: {
        es: 'Un parque usa un modelo que reconoce aves por su canto. Un guardabosques quiere usarlo con ranas. Antes de intentarlo, quiere averiguar si el modelo se hizo para eso. ¿Dónde debería estar escrito?',
        en: 'A park uses a model that recognizes birds by their song. A ranger wants to use it on frogs. Before he tries, he wants to find out whether the model was made for that. Where should it be written?',
      },
      options: [
        {
          id: 'card-uses',
          text: {
            es: 'En la tarjeta de modelo, entre los usos previstos',
            en: 'In the model card, among the intended uses',
          },
          correct: true,
          why: {
            es: 'Ahí se anota para qué se hizo y para qué no. AWS recomienda escribir las dos cosas.[^sagemaker-model-cards]',
            en: 'That is where a team writes what it was made for and what it was not. AWS recommends including both.[^sagemaker-model-cards]',
          },
        },
        {
          id: 'license-permissions',
          text: {
            es: 'En la licencia, entre los permisos para modificarlo',
            en: 'In the license, among the permissions to modify it',
          },
          correct: false,
          why: {
            es: 'La licencia puede permitirle usarlo con ranas sin decir nada de si funcionará. Permiso y utilidad son preguntas distintas.',
            en: 'The license may allow him to use it on frogs without saying whether it will work. Permission and usefulness are different questions.',
          },
        },
        {
          id: 'bird-evaluation',
          text: {
            es: 'En la última evaluación, entre los aciertos por especie de ave',
            en: 'In the latest evaluation, among the results for each bird species',
          },
          correct: false,
          why: {
            es: 'Esos aciertos son con aves. Si después decide intentarlo, necesitará otra evaluación, con grabaciones de ranas.',
            en: 'Those results are for birds. If he then decides to try, he will need another evaluation, with recordings of frogs.',
          },
        },
        {
          id: 'one-song',
          text: {
            es: 'En una explicación local, entre los datos que influyeron en un canto',
            en: 'In a local explanation, among the data that influenced one song',
          },
          correct: false,
          why: {
            es: 'Eso dice por qué reconoció ese canto. No habla de los trabajos para los que se creó el modelo.',
            en: 'That says why it recognized that song. It doesn’t cover the jobs the model was created for.',
          },
        },
      ],
    },
    {
      id: 'quiz-painting-quote',
      type: 'single',
      objective: 'find-information',
      prompt: {
        es: 'Una empresa que pinta casas calcula sus presupuestos con IA. En su página lo avisa, dice con qué datos se entrenó el modelo y advierte que falla con las paredes muy altas. Clara pregunta por qué pintar su casa cuesta 900 dólares, y nadie puede decírselo. ¿Cómo describiría ese sistema?',
        en: 'A house painting company works out its quotes with AI. Its website says so, describes the data the model was trained on and warns that it makes mistakes with very high walls. Clara asks why painting her house costs $900, and nobody can tell her. How would you describe that system?',
      },
      options: [
        {
          id: 'transparent-only',
          text: {
            es: 'Es transparente, y le falta explicabilidad',
            en: 'It is transparent, and it lacks explainability',
          },
          correct: true,
          why: {
            es: 'La página cuenta qué es el sistema y dónde falla. Las razones de los 900 dólares son otra información, y sin ella Clara no puede comprobar el precio.',
            en: 'The website says what the system is and where it fails. The reasons for the $900 are a different piece of information, and Clara can’t check the figure without it.',
          },
        },
        {
          id: 'explainable-only',
          text: {
            es: 'Es explicable, y le falta transparencia',
            en: 'It is explainable, and it lacks transparency',
          },
          correct: false,
          why: {
            es: 'Es al revés. Sería así si Clara recibiera las razones del precio sin saber que lo calculó una IA.',
            en: 'It is the other way around. This would be true if Clara got the reasons for the price without knowing that AI had worked it out.',
          },
        },
        {
          id: 'both',
          text: {
            es: 'Es transparente y explicable, porque publica sus datos y sus límites',
            en: 'It is transparent and explainable, because it publishes its data and its limits',
          },
          correct: false,
          why: {
            es: 'Publicar eso da transparencia. La explicabilidad se nota cuando alguien pregunta por su propio resultado.',
            en: 'Publishing that gives transparency. Explainability shows when someone asks about their own result.',
          },
        },
        {
          id: 'neither',
          text: {
            es: 'No es transparente ni explicable, porque Clara no entiende su precio',
            en: 'It is neither transparent nor explainable, because Clara doesn’t understand her price',
          },
          correct: false,
          why: {
            es: 'Clara sabe que el precio lo calculó una IA, con qué datos se entrenó y cuándo falla. Eso ya es transparencia.',
            en: 'Clara knows that AI worked out the price, what data it was trained on and when it fails. That is transparency already.',
          },
        },
      ],
    },
    {
      id: 'quiz-lost-luggage',
      type: 'single',
      objective: 'weigh-tradeoffs',
      prompt: {
        es: 'Una línea de trenes usa un modelo para decidir a quién le paga una maleta perdida. Antes de elegir fijó dos mínimos: 85 aciertos de cada 100 y una razón exacta para cada «no». ¿Qué modelo cumple los dos?',
        en: 'A railway uses a model to decide who gets paid for a lost suitcase. Before choosing, it set two minimums: 85 right out of every 100, and an exact reason for each “no”. Which model meets both?',
      },
      options: [
        {
          id: 'points-88',
          text: {
            es: 'Una suma de ocho datos que acierta 88 y guarda los puntos de cada caso',
            en: 'A sum of eight facts that gets 88 right and keeps the points for each case',
          },
          correct: true,
          why: {
            es: 'Pasa los dos mínimos. Hay dos que aciertan más, pero ninguno de ellos da una razón exacta.',
            en: 'It passes both minimums. Two others are right more often, but neither gives an exact reason.',
          },
        },
        {
          id: 'network-95',
          text: {
            es: 'Una red neuronal grande que acierta 95 y se explica después con SHAP',
            en: 'A large neural network that gets 95 right and is explained afterward with SHAP',
          },
          correct: false,
          why: {
            es: 'Es la que más acierta. La explicación llega desde afuera y suele ser aproximada, así que no cumple el segundo mínimo.',
            en: 'It is right most often. The explanation comes from outside and is usually an approximation, so it misses the second minimum.',
          },
        },
        {
          id: 'tree-79',
          text: {
            es: 'Un árbol de decisión pequeño que acierta 79 y guarda el camino de cada caso',
            en: 'A small decision tree that gets 79 right and keeps the path for each case',
          },
          correct: false,
          why: {
            es: 'Su razón es exacta, pero no llega a 85. Que un modelo se pueda leer no compensa los pagos que resolvería mal.',
            en: 'Its reason is exact, but it doesn’t reach 85. Being readable doesn’t make up for the payments it would get wrong.',
          },
        },
        {
          id: 'llm-91',
          text: {
            es: 'Un modelo de lenguaje que acierta 91 y escribe el motivo de cada respuesta',
            en: 'A language model that gets 91 right and writes the reason for each answer',
          },
          correct: false,
          why: {
            es: 'El motivo que escribe es texto y puede no ser lo que influyó. No cuenta como una razón exacta.',
            en: 'The reason it writes is text, and may not be what led to the answer. It doesn’t count as an exact reason.',
          },
        },
      ],
    },
    {
      id: 'quiz-stadium-tickets',
      type: 'single',
      objective: 'weigh-tradeoffs',
      prompt: {
        es: 'Un estadio usa un modelo que detecta boletos falsos en la entrada. Quiere ser transparente con el público sin ayudar a quien los falsifica. ¿Qué debería publicar?',
        en: 'A stadium uses a model that spots fake tickets at the gate. It wants to be transparent with the public without helping the people who make them. What should it publish?',
      },
      options: [
        {
          id: 'what-and-how-to-review',
          text: {
            es: 'Que usa un modelo, cuánto acierta y cómo pedir una revisión del boleto',
            en: 'That it uses a model, how often it is right and how to ask for a ticket review',
          },
          correct: true,
          why: {
            es: 'El público sabe qué sistema lo revisa, qué tan bien funciona y qué hacer si se equivoca. Nada de eso enseña a falsificar.',
            en: 'The public knows what system checks them, how well it works and what to do if it is wrong. None of that teaches anyone to make a fake.',
          },
        },
        {
          id: 'signals-and-points',
          text: {
            es: 'Las señales que busca en cada boleto y cuántos puntos suma cada una',
            en: 'The signals it looks for on each ticket and how many points each one adds',
          },
          correct: false,
          why: {
            es: 'Esa lista le sirve a una auditora, en privado. Publicada, dice exactamente qué imitar.',
            en: 'That list is useful to an auditor, in private. Once published, it says exactly what to imitate.',
          },
        },
        {
          id: 'names',
          text: {
            es: 'Los boletos que rechazó este año, con el nombre de cada comprador',
            en: 'The tickets it rejected this year, with the name of each buyer',
          },
          correct: false,
          why: {
            es: 'Revela datos personales, y algunas de esas personas pueden ser víctimas de una estafa o de un error del modelo.',
            en: 'It reveals personal data, and some of those people may be victims of a scam or of a mistake by the model.',
          },
        },
        {
          id: 'only-total',
          text: {
            es: 'Cuántos boletos falsos hubo, sin contar que los detecta un modelo',
            en: 'How many fake tickets there were, without saying that a model spots them',
          },
          correct: false,
          why: {
            es: 'Quien tiene un boleto bueno rechazado no sabría que decidió un modelo ni que puede equivocarse.',
            en: 'Someone with a good ticket that was rejected wouldn’t know that a model decided, or that it can be wrong.',
          },
        },
      ],
    },
    {
      id: 'quiz-volunteer-signup',
      type: 'single',
      objective: 'design-explanation',
      prompt: {
        es: 'Amalia se inscribe como voluntaria y escribe por error que nació en 2021. Un modelo detiene su inscripción. ¿Qué mensaje sigue mejor el diseño centrado en las personas?',
        en: 'Amalia signs up as a volunteer and types by mistake that she was born in 2021. A model stops her application. Which message follows human-centered design best?',
      },
      options: [
        {
          id: 'reason-and-next-step',
          text: {
            es: '«Un sistema de IA detuvo su inscripción: el formulario dice que nació en 2021. Corríjalo aquí o llámenos».',
            en: '“An AI system stopped your application: the form says you were born in 2021. Correct it here or call us.”',
          },
          correct: true,
          why: {
            es: 'Avisa que participó la IA, nombra el dato, permite corregirlo y ofrece a una persona. Amalia lo resuelve en un minuto.',
            en: 'It says that AI took part, names the fact, lets her correct it and offers a person. Amalia solves it in a minute.',
          },
        },
        {
          id: 'accuracy',
          text: {
            es: '«Un sistema de IA detuvo su inscripción. Acierta 97 de cada 100 veces. Gracias por su interés».',
            en: '“An AI system stopped your application. It is right 97 times out of 100. Thank you for your interest.”',
          },
          correct: false,
          why: {
            es: 'Es transparente sobre el sistema. El 97 no le explica su caso, y hasta puede hacerle creer que no vale la pena insistir.',
            en: 'It is transparent about the system. The 97 doesn’t explain her case, and may even make her think there is no point in trying again.',
          },
        },
        {
          id: 'technical',
          text: {
            es: '«Inscripción detenida. La variable edad_calc dio 5 y el mínimo es 18. Consulte la documentación del modelo».',
            en: '“Application stopped. The variable age_calc returned 5 and the minimum is 18. See the model documentation.”',
          },
          correct: false,
          why: {
            es: 'La razón es verdadera y está escrita para quien programó el sistema. Amalia tiene que adivinar que se trata de su año de nacimiento.',
            en: 'The reason is true, and it is written for whoever programmed the system. Amalia has to guess that it is about her year of birth.',
          },
        },
        {
          id: 'polite',
          text: {
            es: '«No podemos completar su inscripción por ahora. Lamentamos la molestia. Intente de nuevo más adelante».',
            en: '“We can’t complete your application at this time. We are sorry for the inconvenience. Please try again later.”',
          },
          correct: false,
          why: {
            es: 'Es amable y no dice qué pasó. Si Amalia intenta más adelante con el mismo año, el sistema la detendrá otra vez.',
            en: 'It is polite and doesn’t say what happened. If Amalia tries later with the same year, the system will stop her again.',
          },
        },
      ],
    },
    {
      id: 'quiz-taxi-button',
      type: 'single',
      objective: 'design-explanation',
      prompt: {
        es: 'Una cooperativa de taxis pone el botón «Esto está mal» junto a cada tarifa que calcula su modelo. En un mes lo pulsan 300 pasajeros, casi todos en viajes al aeropuerto. ¿Qué convierte esos avisos en comentarios útiles?',
        en: 'A taxi cooperative puts a “This is wrong” button next to each fare its model works out. In one month 300 passengers press it, almost all on trips to the airport. What turns those reports into useful feedback?',
      },
      options: [
        {
          id: 'review-and-fix',
          text: {
            es: 'Revisar esos viajes, corregir lo que falla y avisarles a los pasajeros qué cambió',
            en: 'Reviewing those trips, fixing what is wrong and telling passengers what changed',
          },
          correct: true,
          why: {
            es: 'Los avisos muestran dónde mirar. Sirven cuando alguien los lee, encuentra la causa y mejora el sistema.',
            en: 'The reports show where to look. They are useful when someone reads them, finds the cause and improves the system.',
          },
        },
        {
          id: 'automatic-thanks',
          text: {
            es: 'Responder a cada pasajero con un mensaje automático que agradece su tiempo',
            en: 'Replying to each passenger with an automatic message that thanks them for their time',
          },
          correct: false,
          why: {
            es: 'La persona sabe que el aviso llegó. La tarifa al aeropuerto sigue igual de mal para el siguiente.',
            en: 'The person knows the report arrived. The airport fare is just as wrong for the next passenger.',
          },
        },
        {
          id: 'remove-button',
          text: {
            es: 'Quitar el botón en los viajes al aeropuerto, que es donde más se pulsa',
            en: 'Removing the button on trips to the airport, which is where it gets pressed most',
          },
          correct: false,
          why: {
            es: 'Baja el número de avisos, no el de errores. La cooperativa dejaría de enterarse justo donde más falla.',
            en: 'That lowers the number of reports, not the number of mistakes. The cooperative would stop hearing about the place where it fails most.',
          },
        },
        {
          id: 'refund-only',
          text: {
            es: 'Devolver la diferencia a quien lo pulsa y dejar el cálculo como está',
            en: 'Refunding the difference to whoever presses it and leaving the calculation as it is',
          },
          correct: false,
          why: {
            es: 'Es justo con quien avisó. Los que pagaron de más sin pulsar el botón siguen perjudicados, y el mes que viene habrá otros.',
            en: 'It is fair to those who reported it. The ones who overpaid without pressing the button are still worse off, and next month there will be more.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-contribution',
      front: {
        es: '¿Qué es la contribución de un dato?',
        en: 'What is the contribution of a piece of data?',
      },
      back: {
        es: 'La parte del resultado que viene de ese dato. Puede sumar o restar. En inglés, feature attribution.',
        en: 'The part of the result that comes from that piece of data. It can add or take away. It is also called feature attribution.',
      },
    },
    {
      id: 'card-transparency-explainability',
      front: {
        es: '¿En qué se diferencian la transparencia y la explicabilidad?',
        en: 'How do transparency and explainability differ?',
      },
      back: {
        es: 'Transparencia es saber que se usa IA, de qué está hecha y cuáles son sus límites. Explicabilidad es poder dar las razones de un resultado a quien lo recibe.',
        en: 'Transparency is knowing that AI is used, what it is made of and what its limits are. Explainability is being able to give the reasons for a result to the person who receives it.',
      },
    },
    {
      id: 'card-readable-models',
      front: {
        es: '¿Qué modelos puede seguir una persona paso a paso? Dé dos ejemplos.',
        en: 'What models can a person follow step by step? Give two examples.',
      },
      back: {
        es: 'Una suma de puntos y un árbol de decisión pequeño.',
        en: 'A sum of points and a small decision tree.',
      },
    },
    {
      id: 'card-black-box',
      front: {
        es: '¿Qué dan SHAP y LIME sobre una caja negra?',
        en: 'What do SHAP and LIME give you about a black box?',
      },
      back: {
        es: 'Cuánto influyó cada dato, visto desde afuera. Con una red neuronal grande suele ser una aproximación que hay que comprobar.',
        en: 'How much each piece of data counted, seen from outside. For a large neural network it is usually an approximation that has to be checked.',
      },
    },
    {
      id: 'card-local-global',
      front: {
        es: '¿Qué diferencia hay entre una explicación local y una global?',
        en: 'What is the difference between a local and a global explanation?',
      },
      back: {
        es: 'La local explica un solo caso. La global dice qué datos influyen más en todo el modelo.',
        en: 'A local one explains a single case. A global one says which data has the most influence across the whole model.',
      },
    },
    {
      id: 'card-model-card',
      front: {
        es: '¿Para qué sirve Amazon SageMaker Model Cards?',
        en: 'What is Amazon SageMaker Model Cards for?',
      },
      back: {
        es: 'Para documentar un modelo en un solo lugar: usos previstos, nivel de riesgo, entrenamiento y evaluación.',
        en: 'For documenting a model in a single place: intended uses, risk rating, training and evaluation.',
      },
    },
    {
      id: 'card-open-weights',
      front: {
        es: '¿Qué le falta a un modelo de pesos abiertos para ser de código abierto?',
        en: 'What does an open weights model lack to be open source?',
      },
      back: {
        es: 'El código con el que se entrenó y la información sobre los datos de los que aprendió.',
        en: 'The code used to train it and the information about the data it learned from.',
      },
    },
    {
      id: 'card-how-much-to-tell',
      front: {
        es: '¿Por qué no conviene publicar todas las reglas de un modelo que decide?',
        en: 'Why is it a bad idea to publish all the rules of a model that makes decisions?',
      },
      back: {
        es: 'Porque alguien puede usarlas para burlarlo. Al público, cuéntele que decide un modelo, cuánto acierta y cómo pedir una revisión.',
        en: 'Because someone can use them to get around it. Tell the public that a model decides, how often it is right and how to ask for a review.',
      },
    },
    {
      id: 'card-good-message',
      front: {
        es: '¿Qué debe decir el mensaje de un rechazo automático?',
        en: 'What should the message for an automatic rejection say?',
      },
      back: {
        es: 'Que participó la IA, la razón principal, qué se puede corregir y cómo hablar con una persona.',
        en: 'That AI took part, the main reason, what can be corrected and how to talk to a person.',
      },
    },
  ],
}
