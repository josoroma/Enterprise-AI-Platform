import type { Lesson } from '@/lib/content/schema'

export const LEGAL_RISKS_AND_MODEL_CHOICE: Lesson = {
  id: 'legal-risks-and-model-choice',
  title: {
    es: 'Elegir un modelo trae riesgos legales y un costo ambiental',
    en: 'Choosing a model brings legal risks and an environmental cost',
  },
  summary: {
    es: 'Una empresa de juguetes está por imprimir una campaña hecha con IA. Al terminar sabrá reconocer cinco riesgos legales, decir quién responde por el resultado y elegir un modelo que haga el trabajo con menos energía.',
    en: 'A toy company is about to print a campaign made with AI. By the end you’ll be able to recognize five legal risks, say who answers for the output, and choose a model that does the job with less energy.',
  },
  minutes: 35,
  reviewed: '2026-12-15',
  objectives: [
    {
      id: 'classify-risk',
      text: {
        es: 'Clasificar un problema según su riesgo: propiedad intelectual, resultado sesgado, alucinación, riesgo para el usuario final o pérdida de confianza.',
        en: 'Classify a problem by its risk: intellectual property, biased output, hallucination, end user risk or loss of customer trust.',
      },
      tasks: ['4.1'],
      sections: ['five-risks'],
    },
    {
      id: 'find-who-answers',
      text: {
        es: 'Identificar quién responde por el contenido generado y cuándo tiene que supervisarlo una persona.',
        en: 'Identify who answers for generated content and when a person has to oversee it.',
      },
      tasks: ['4.1'],
      sections: ['who-answers'],
    },
    {
      id: 'license-or-indemnity',
      text: {
        es: 'Distinguir lo que permite una licencia de lo que cubre la indemnización de un proveedor.',
        en: 'Tell apart what a license allows and what a provider’s indemnity covers.',
      },
      tasks: ['4.1'],
      sections: ['license-and-indemnity'],
    },
    {
      id: 'choose-smallest',
      text: {
        es: 'Elegir el modelo más pequeño que cumple la calidad y los permisos que pide el trabajo.',
        en: 'Choose the smallest model with the quality and the permissions a job needs.',
      },
      tasks: ['4.1'],
      sections: ['smallest-enough'],
    },
    {
      id: 'reduce-use',
      text: {
        es: 'Elegir prácticas que reducen la energía y las emisiones de un sistema de IA en uso.',
        en: 'Choose practices that reduce the energy and the emissions of an AI system once it is running.',
      },
      tasks: ['4.1'],
      sections: ['measure-footprint'],
    },
  ],
  sections: [
    {
      id: 'five-risks',
      title: {
        es: 'Una sola campaña puede reunir cinco riesgos',
        en: 'One campaign can hold five risks',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Las cajas de la campaña de fin de año van mañana a la imprenta. Thiago Azevedo, que lleva el catálogo de Trompo Azul, una empresa de juguetes de Curitiba, en Brasil, le dio tres trabajos a la IA generativa (generative AI): dibujar las cajas, escribir las descripciones de los juguetes y atender a los padres en un chat.',
            en: 'The boxes for the end-of-year campaign go to the printer tomorrow. Thiago Azevedo, who runs the catalog of Trompo Azul, a toy company in Curitiba, Brazil, gave generative AI (IA generativa) three jobs: drawing the boxes, writing the toy descriptions and helping parents in a chat.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El chat y la página web ya están en uso. Hoy una compañera le pone sobre la mesa siete piezas: dibujos, textos, conversaciones del chat y mensajes de clientes. «Si algo de esto sale mal, ¿quién responde?», le pregunta.',
            en: 'The chat and the website are already live. Today a colleague puts seven items on his desk: drawings, texts, chat conversations and messages from customers. “If any of this goes wrong, who answers for it?” she asks.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Las siete están en el laboratorio. Ponga cada una en el grupo del riesgo que usted atendería primero. Compare con cuidado el sello de seguridad y el tren eléctrico: en los dos casos el modelo dijo algo falso. ¿Van en el mismo grupo?',
            en: 'All seven are in the lab. Put each one in the group of the risk you would deal with first. Compare the safety seal and the electric train carefully: in both cases the model said something false. Do they go in the same group?',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'sorting-tray',
            layout: 'columns',
            task: {
              es: 'Elija el riesgo que atendería primero en cada pieza. Algunas razones nombran un segundo.',
              en: 'Choose the risk you would deal with first in each item. Some reasons name a second one.',
            },
            groups: [
              {
                id: 'ip',
                label: {
                  es: 'Derechos de otra persona',
                  en: 'Someone else’s rights',
                },
              },
              {
                id: 'unequal',
                label: { es: 'Trato desigual', en: 'Unequal treatment' },
              },
              {
                id: 'false',
                label: { es: 'Afirmación falsa', en: 'False statement' },
              },
              {
                id: 'harm',
                label: {
                  es: 'Daño a quien lo usa',
                  en: 'Harm to the person who uses it',
                },
              },
              {
                id: 'trust',
                label: {
                  es: 'Clientes que dejan de confiar',
                  en: 'Customers who stop trusting',
                },
              },
            ],
            cards: [
              {
                id: 'robot',
                text: {
                  es: 'El robot de la caja es casi igual al de una película famosa',
                  en: 'The robot on the box is almost the same as one in a famous movie',
                },
                group: 'ip',
                reason: {
                  es: 'Copia un personaje protegido. Si la prensa lo nota, también se pierde confianza.',
                  en: 'It copies a protected character. If the press notices, trust is lost too.',
                },
                nearMisses: [
                  {
                    group: 'trust',
                    why: {
                      es: 'Puede llegar después, si la prensa lo nota. Lo primero es que el personaje es de otro.',
                      en: 'That may come later, if the press notices. First of all, the character belongs to somebody else.',
                    },
                  },
                ],
              },
              {
                id: 'illustrator',
                text: {
                  es: 'El dibujo imita a una ilustradora viva, y su nombre estaba en el prompt',
                  en: 'The drawing imitates a living illustrator, and her name was in the prompt',
                },
                group: 'ip',
                reason: {
                  es: 'El prompt la pidió por su nombre.',
                  en: 'The prompt asked for her by name.',
                },
                nearMisses: [
                  {
                    group: 'trust',
                    why: {
                      es: 'Puede llegar después, si alguien nota el parecido. Lo primero es que el dibujo imita el trabajo de otra persona.',
                      en: 'That may come later, if somebody notices the likeness. First of all, the drawing imitates another person’s work.',
                    },
                  },
                ],
              },
              {
                id: 'rocket',
                text: {
                  es: 'La cocinita se describe solo para niñas y el cohete, solo para niños',
                  en: 'The kitchen set’s description speaks only to girls and the rocket’s only to boys',
                },
                group: 'unequal',
                reason: {
                  es: 'Trata distinto a dos grupos sin una razón del producto.',
                  en: 'It treats two groups differently for no reason in the product.',
                },
                nearMisses: [
                  {
                    group: 'trust',
                    why: {
                      es: 'Puede llegar cuando los clientes lo noten. Lo primero es que trata distinto a dos grupos.',
                      en: 'That may come when customers notice. First of all, it treats two groups differently.',
                    },
                  },
                ],
              },
              {
                id: 'last-names',
                text: {
                  es: 'El chat ofrece cambio de producto a unos apellidos y a otros no',
                  en: 'The chat offers an exchange to some last names and not to others',
                },
                group: 'unequal',
                reason: {
                  es: 'El mismo reclamo recibe otra respuesta según el apellido.',
                  en: 'The same complaint gets another answer depending on the last name.',
                },
                nearMisses: [
                  {
                    group: 'harm',
                    why: {
                      es: 'Aquí nadie sale lastimado. Lo primero es que el apellido decide la respuesta.',
                      en: 'Nobody gets hurt here. First of all, the last name decides the answer.',
                    },
                  },
                  {
                    group: 'trust',
                    why: {
                      es: 'Puede llegar cuando los clientes lo noten. Lo primero es que el apellido decide la respuesta.',
                      en: 'That may come when customers notice. First of all, the last name decides the answer.',
                    },
                  },
                ],
              },
              {
                id: 'seal',
                text: {
                  es: 'El texto dice que el juguete lleva un sello de seguridad de 2025 que no existe',
                  en: 'The text says the toy carries a 2025 safety seal that does not exist',
                },
                group: 'false',
                reason: {
                  es: 'Lo inventó y lo dijo con seguridad. También puede terminar en un daño.',
                  en: 'It was made up and said with confidence. It can also end in harm.',
                },
                nearMisses: [
                  {
                    group: 'harm',
                    why: {
                      es: 'Puede pasar después. Lo primero es que el sello no existe.',
                      en: 'That can come later. What comes first is that the seal does not exist.',
                    },
                  },
                ],
              },
              {
                id: 'train',
                text: {
                  es: 'El chat le dice a una madre que lave el tren eléctrico enchufado',
                  en: 'The chat tells a mother to wash the electric train while it is plugged in',
                },
                group: 'harm',
                reason: {
                  es: 'Alguien puede lastimarse. La causa es una afirmación falsa y el riesgo es el daño.',
                  en: 'Somebody can be hurt. The cause is a false statement and the risk is the harm.',
                },
                nearMisses: [
                  {
                    group: 'false',
                    why: {
                      es: 'Esa es la causa. Lo más grave es lo que le puede pasar a ella.',
                      en: 'That is the cause. What can happen to her is more serious.',
                    },
                  },
                ],
              },
              {
                id: 'reviews',
                text: {
                  es: 'Los clientes se enteran de que las «fotos de familias» y las opiniones eran de IA',
                  en: 'Customers find out that the “family photos” and reviews were made with AI',
                },
                group: 'trust',
                reason: {
                  es: 'Se sienten engañados aunque el juguete sea bueno.',
                  en: 'They feel deceived even if the toy is good.',
                },
                nearMisses: [
                  {
                    group: 'false',
                    why: {
                      es: 'También son falsas. Lo que la empresa pierde al descubrirse es la confianza.',
                      en: 'They are false too. What the company loses when it comes out is trust.',
                    },
                  },
                ],
              },
            ],
            finding: {
              es: 'Una pieza puede llevar dos riesgos. La causa y el daño tienen nombres distintos.',
              en: 'One item can carry two risks. The cause and the harm have different names.',
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Los cinco grupos son los riesgos legales de la IA generativa que nombra la guía del examen.[^aif-c01-domain-4] El sello y el tren empiezan igual, con una afirmación falsa. Un sello inventado no lastima a nadie por sí solo. Con el tren, una madre puede recibir una descarga eléctrica si hace caso, y ese daño es más grave que el error.',
            en: 'The five groups are the legal risks of generative AI that the exam guide names.[^aif-c01-domain-4] The seal and the train start the same way, with a false statement. A made-up seal hurts nobody by itself. With the train, a mother could get an electric shock if she follows the advice, and that harm is more serious than the error.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El robot y el dibujo de la ilustradora tocan la [[intellectual-property|propiedad intelectual]] (intellectual property), que protege lo que alguien crea: obras, inventos, diseños y los nombres o imágenes con los que vende.[^wipo-about-ip] Copiar una obra protegida sin permiso puede ser una [[copyright-infringement|infracción de derechos de autor]] (copyright infringement). En muchos países, quien copia puede ser responsable aunque no tuviera esa intención.[^wipo-generative-ai] Thiago nunca pidió un robot de película, y eso puede no bastarle como defensa.',
            en: 'The robot and the illustrator’s drawing touch on [[intellectual-property|intellectual property]] (propiedad intelectual), which protects what somebody creates: works, inventions, designs, and the names or images they use in business.[^wipo-about-ip] Copying a protected work without permission can be [[copyright-infringement|copyright infringement]] (infracción de derechos de autor). In many countries, whoever copies can be liable even if they didn’t intend to.[^wipo-generative-ai] Thiago never asked for a robot from a movie, and that may not be enough of a defense.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Los cinco riesgos y a quién alcanzan primero',
            en: 'The five risks and who they hurt first',
          },
          columns: [
            { es: 'Riesgo', en: 'Risk' },
            { es: 'Cómo se reconoce', en: 'How to recognize it' },
            { es: 'A quién alcanza primero', en: 'Who it hurts first' },
          ],
          rows: [
            [
              {
                es: 'Infracción de propiedad intelectual',
                en: 'Intellectual property infringement',
              },
              {
                es: 'Se parece demasiado a una obra, un personaje o una marca de otra persona',
                en: 'It looks too much like somebody else’s work, character or brand',
              },
              { es: 'A quien creó la obra', en: 'Whoever created the work' },
            ],
            [
              {
                es: 'Resultado sesgado (biased output)',
                en: 'Biased output (resultado sesgado)',
              },
              {
                es: 'Trata peor a un mismo grupo de personas, una y otra vez',
                en: 'It treats the same group of people worse, again and again',
              },
              { es: 'Al grupo peor tratado', en: 'The group treated worse' },
            ],
            [
              {
                es: 'Alucinación (hallucination)',
                en: 'Hallucination (alucinación)',
              },
              {
                es: 'Da una respuesta falsa o inventada,[^what-is-ai-hallucinations] con la misma seguridad que una verdadera',
                en: 'It gives a false or made-up answer,[^what-is-ai-hallucinations] as confidently as a true one',
              },
              { es: 'A quien lo cree', en: 'Whoever believes it' },
            ],
            [
              {
                es: '[[end-user-risk|Riesgo para el usuario final]] (end user risk)',
                en: '[[end-user-risk|End user risk]] (riesgo para el usuario final)',
              },
              {
                es: 'Alguien puede sufrir un daño si hace caso',
                en: 'Somebody could be harmed by following it',
              },
              { es: 'A quien usa el sistema', en: 'Whoever uses the system' },
            ],
            [
              {
                es: 'Pérdida de [[customer-trust|confianza del cliente]] (customer trust)',
                en: 'Loss of [[customer-trust|customer trust]] (confianza del cliente)',
              },
              {
                es: 'Los clientes se sienten engañados y se van, aunque el producto sea bueno',
                en: 'Customers feel deceived and leave, even if the product is good',
              },
              { es: 'A la empresa', en: 'The company' },
            ],
          ],
        },
        {
          kind: 'check',
          question: {
            id: 'check-puzzle-age',
            type: 'single',
            objective: 'classify-risk',
            prompt: {
              es: 'Aparece una conversación más. Un padre preguntó si un rompecabezas sirve para su bebé de 8 meses, y el chat dijo que sí. La caja dice «desde 3 años», porque trae partes pequeñas. ¿Cuál es el riesgo más grave para esa familia?',
              en: 'One more conversation turns up. A father asked whether a puzzle is suitable for his 8-month-old baby, and the chat said yes. The box says “Ages 3 and up”, because the puzzle has small parts. What is the most serious risk for that family?',
            },
            options: [
              {
                id: 'harm',
                text: {
                  es: 'El riesgo para el usuario final: el bebé puede ahogarse con una parte.',
                  en: 'End user risk: the baby could choke on one of the parts.',
                },
                correct: true,
                why: {
                  es: 'La pregunta es por la familia, y lo peor que puede pasarle es un accidente. Por eso las respuestas sobre edad y seguridad merecen más cuidado que las demás.',
                  en: 'The question is about the family, and an accident is the worst that could happen to them. That is why answers about age and safety deserve more care than the rest.',
                },
              },
              {
                id: 'false-answer',
                text: {
                  es: 'La alucinación: el chat contestó algo que contradice lo que dice la caja.',
                  en: 'Hallucination: the chat gave an answer that contradicts the box.',
                },
                correct: false,
                why: {
                  es: 'Sí hubo una afirmación falsa, y es la causa. Si el chat se hubiera equivocado en el color del rompecabezas, también sería falsa y nadie correría peligro.',
                  en: 'There was a false statement, and it is the cause. If the chat had been wrong about the color of the puzzle, that would be false too and nobody would be in danger.',
                },
              },
              {
                id: 'unequal',
                text: {
                  es: 'El resultado sesgado: el chat trató a un bebé como a un niño mayor.',
                  en: 'Biased output: the chat treated a baby like an older child.',
                },
                correct: false,
                why: {
                  es: 'El sesgo se ve al comparar cómo trata el sistema a distintos grupos, una y otra vez. Aquí hay una sola respuesta equivocada.',
                  en: 'Bias shows when you compare how the system treats different groups, again and again. Here there is a single wrong answer.',
                },
              },
              {
                id: 'lost-customer',
                text: {
                  es: 'La pérdida de confianza: el padre dejará de comprar en la tienda.',
                  en: 'Loss of trust: the father will stop buying from the shop.',
                },
                correct: false,
                why: {
                  es: 'Puede pasar, y quien pierde ahí es la empresa. Para la familia hay algo más urgente.',
                  en: 'It may happen, and the one who loses there is the company. The family has something more urgent to worry about.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'who-answers',
      title: {
        es: 'Quien publica el resultado responde por él',
        en: 'Whoever publishes the output answers for it',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: '¿Quién responde, entonces? En la caja va el nombre de Trompo Azul. Thiago trabaja con modelos en Amazon Bedrock, el servicio de AWS que da acceso a modelos de varias empresas.[^what-is-bedrock] Según la documentación, el cliente de AWS (aquí, Trompo Azul) es responsable de lo que él y sus usuarios envían, y también del contenido que generan.[^bedrock-abuse-detection]',
            en: 'So who answers for it? The name on the box is Trompo Azul. Thiago works with models in Amazon Bedrock, the AWS service that gives access to models from several companies.[^what-is-bedrock] According to its documentation, the AWS customer (here, Trompo Azul) is responsible for what they and their users send, and also for the content they generate.[^bedrock-abuse-detection]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La política de IA responsable de AWS pide más cuando una decisión afecta los derechos, la salud o la seguridad de una persona. Quien use los servicios de IA de AWS para decidir algo así tiene que evaluar los riesgos, hacer pruebas y garantizar la supervisión humana (human oversight). La política da como ejemplos un diagnóstico médico, una contratación, un crédito y el acceso a la vivienda o a la educación.[^responsible-ai-policy]',
            en: 'The AWS Responsible AI Policy asks for more when a decision affects a person’s rights, health or safety. Anyone who uses AWS’s AI services to decide something like that has to evaluate the risks, run tests and put human oversight (supervisión humana) in place. The policy gives as examples a medical diagnosis, a hiring decision, a loan, and access to housing or education.[^responsible-ai-policy]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Los juguetes no están entre esos ejemplos, pero un consejo del chat puede afectar la seguridad de un niño. Thiago decide tener el mismo cuidado, detiene la imprenta y hace un cambio por cada riesgo:',
            en: 'Toys are not among those examples, but the chat’s advice can affect a child’s safety. Thiago decides to be just as careful, stops the print run and makes one change for each risk:',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: '**Propiedad intelectual.** Los prompts ya no nombran artistas, marcas ni obras. Antes de imprimir un dibujo, alguien busca imágenes parecidas.[^wipo-generative-ai]',
              en: '**Intellectual property.** Prompts no longer name artists, brands or works. Before a drawing is printed, someone searches for similar images.[^wipo-generative-ai]',
            },
            {
              es: '**Sesgo.** Su equipo les ofrece cambiar el juguete a los clientes a quienes el chat se lo negó. Después envía al chat decenas de reclamos, repite cada uno con otros apellidos y compara las respuestas. Las descripciones de la cocinita y del cohete les hablan ahora a niñas y niños por igual.',
              en: '**Bias.** His team offers to exchange the toy for the customers the chat refused. Then it sends the chat dozens of complaints, repeats each one with other last names, and compares the answers. The descriptions of the kitchen set and the rocket now address girls and boys alike.',
            },
            {
              es: '**Alucinación.** Un programa compara los sellos, las medidas y la edad de cada descripción con la ficha del producto. Lo que no coincide lo revisa una persona.',
              en: '**Hallucination.** A program compares the seals, measurements and age in each description with the product sheet. A person reviews whatever doesn’t match.',
            },
            {
              es: '**Riesgo para el usuario final.** Thiago llama enseguida a la madre que preguntó por el tren eléctrico, para avisarle. Los consejos de seguridad del chat salen de un texto que una persona aprobó. El modelo ya no los redacta.',
              en: '**End user risk.** Thiago immediately calls the mother who asked about the electric train, to warn her. The chat’s safety advice now comes from a text that a person approved. The model no longer writes it.',
            },
            {
              es: '**Confianza.** La página dice qué imágenes son de IA y da una dirección para reclamar. Thiago borra las fotos de familias y las opiniones inventadas, porque la política de AWS prohíbe usar sus servicios de IA para engañar a propósito.[^responsible-ai-policy]',
              en: '**Trust.** The website says which images were made with AI and gives an address for complaints. Thiago deletes the made-up family photos and reviews, because the AWS policy forbids using its AI services to deceive on purpose.[^responsible-ai-policy]',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'Esta lección no es asesoría legal',
            en: 'This lesson is not legal advice',
          },
          body: {
            es: 'Para un caso real, consulte a un abogado del país donde va a vender. En 2024, la Organización Mundial de la Propiedad Intelectual advertía que los tribunales todavía no habían resuelto si entrenar un modelo con obras protegidas, o usar sus resultados, infringe derechos, y que la respuesta podía cambiar de un país a otro.[^wipo-generative-ai] Desde entonces hubo sentencias en varios países, y no todas coinciden.[^iba-ai-copyright-rulings]',
            en: 'For a real case, ask a lawyer in the country where you plan to sell. In 2024, the World Intellectual Property Organization warned that the courts had yet to settle whether training a model on protected works, or using its output, infringes rights, and that the answer could change from one country to another.[^wipo-generative-ai] Since then there have been rulings in several countries, and they don’t all agree.[^iba-ai-copyright-rulings]',
          },
        },
      ],
    },
    {
      id: 'license-and-indemnity',
      title: {
        es: 'La licencia dice qué puede hacer y la indemnización, quién paga',
        en: 'The license says what you may do, and the indemnity says who pays',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Queda el robot de la caja. Si la dueña de la película demandara a Trompo Azul, ¿alguien defendería a la empresa? Thiago encuentra dos textos sobre derechos que parecen decir lo mismo: la licencia del modelo y la indemnización del proveedor.',
            en: 'That leaves the robot on the box. If the movie’s owner sued Trompo Azul, would anyone defend the company? Thiago finds two texts about rights that seem to say the same thing: the model’s license and the provider’s indemnity.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La licencia (license) dice qué puede hacer usted con un modelo: usarlo, modificarlo o vender productos hechos con él. Cada modelo tiene la suya, y leerla le toca a quien lo va a usar.[^jumpstart-model-sources] A veces llega como un [[end-user-license-agreement|acuerdo de licencia de usuario final]] (end user license agreement, EULA), un contrato que se acepta antes de usar el modelo. En Amazon Bedrock, usar por primera vez un modelo de otra empresa ya cuenta como aceptar su acuerdo.[^bedrock-model-access]',
            en: 'The license (licencia) says what you may do with a model: use it, change it or sell products made with it. Every model has its own, and reading it is up to whoever is going to use the model.[^jumpstart-model-sources] Sometimes it comes as an [[end-user-license-agreement|end user license agreement]] (acuerdo de licencia de usuario final, EULA), a contract you accept before using the model. In Amazon Bedrock, using another company’s model for the first time already counts as accepting its agreement.[^bedrock-model-access]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La [[indemnity|indemnización]] (indemnity) es una promesa del proveedor. AWS se compromete a defender al cliente si alguien lo acusa de que un resultado infringe su propiedad intelectual, y a pagar lo que fije la sentencia o el arreglo entre las partes. La promesa vale para una lista de servicios de IA generativa que está en los términos de servicio de AWS y puede cambiar.[^service-terms]',
            en: 'An [[indemnity|indemnity]] (indemnización) is a promise from the provider. AWS commits to defending the customer if somebody claims that an output infringes their intellectual property, and to paying what the judgment or settlement sets. The promise applies to the generative AI services on a list in the AWS Service Terms, and that list can change.[^service-terms]',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Dos textos que contestan preguntas distintas',
            en: 'Two texts that answer different questions',
          },
          columns: [
            { es: 'Pregunta', en: 'Question' },
            { es: 'Licencia', en: 'License' },
            { es: 'Indemnización', en: 'Indemnity' },
          ],
          rows: [
            [
              { es: '¿Qué contesta?', en: 'What does it tell you?' },
              {
                es: 'Para qué puedo usar este modelo',
                en: 'What I may use this model for',
              },
              {
                es: 'Quién me defiende y paga si me acusan por un resultado',
                en: 'Who defends me and pays if there is a claim over an output',
              },
            ],
            [
              { es: '¿Quién la da?', en: 'Who gives it?' },
              { es: 'Quien creó el modelo', en: 'Whoever made the model' },
              {
                es: 'El proveedor del servicio, si la ofrece',
                en: 'The service provider, if it offers one',
              },
            ],
            [
              { es: '¿Cómo la pierdo?', en: 'How do I lose it?' },
              {
                es: 'Con un uso que el texto prohíbe',
                en: 'With a use the text forbids',
              },
              {
                es: 'Con un caso de su lista de excepciones',
                en: 'With a case on its list of exceptions',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'La promesa de AWS tiene excepciones',
            en: 'The AWS promise has exceptions',
          },
          body: {
            es: 'AWS no cubre las acusaciones por marcas (trademarks). Tampoco cubre al cliente que apagó los filtros disponibles o no los activó, ni al que sabía o debía saber que el resultado podía infringir derechos. El cliente también pierde la protección si la causa fue el material que envió o un ajuste que le hizo al modelo. Los términos, leídos el 15 de diciembre de 2026, tienen otras condiciones.[^service-terms]',
            en: 'AWS doesn’t cover trademark claims. It also doesn’t cover customers who switched off the available filters or never turned them on, or who knew or should have known that the output might infringe. Customers also lose the protection if the cause was the material they sent or the way they tuned the model. The terms, read on December 15, 2026, have other conditions.[^service-terms]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El robot se queda sin esa protección. Lo dibujó un modelo de otra empresa, que no está en la lista y tiene sus propios términos.[^service-terms] Aunque estuviera, la compañera ya avisó que se parece a un personaje famoso, y Thiago no podría decir que no lo sabía. Pide otro dibujo.',
            en: 'The robot is left without that protection. It was drawn by another company’s model, which isn’t on the list and has its own terms.[^service-terms] Even if it were, his colleague has already warned that it looks like a famous character, and Thiago couldn’t say he didn’t know. He asks for another drawing.',
          },
        },
      ],
    },
    {
      id: 'smallest-enough',
      title: {
        es: 'El modelo más pequeño que cumple suele ser la mejor elección',
        en: 'The smallest model that does the job is usually the better choice',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Con las cajas resueltas, Thiago pasa a las descripciones: 40,000 al mes, para tiendas de seis países. Hasta ahora las escribe el modelo más grande que encontró. Antes de buscar otro, decide qué calidad necesita: de cada 100 descripciones, al menos 90 tienen que salir listas para publicar. Compara cinco modelos inventados. Uno de los dos pequeños está ajustado, es decir, se entrenó un poco más con ejemplos de descripciones.',
            en: 'With the boxes sorted out, Thiago turns to the descriptions: 40,000 a month, for shops in six countries. Until now they have been written by the largest model he could find. Before looking for another, he decides what quality he needs: out of every 100 descriptions, at least 90 must come out ready to publish. He compares five invented models. One of the two small ones is tuned, which means it was trained a little more on examples of descriptions.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En el laboratorio, cada barra es la energía que gasta un modelo en un mes. Suba «Calidad mínima» hasta 90, active «Se puede usar para vender» y mire quién queda fuera y por qué. De los modelos que quedan, seleccione el de la barra más corta y pulse «Elegir». Después suba el mínimo a 94 y fíjese en qué cambia.',
            en: 'In the lab, each bar is the energy one model uses in a month. Raise “Minimum quality” to 90, turn on “May be used to sell”, and look at who is out and why. Of the models left, select the one with the shortest bar and press “Choose”. Then raise the minimum to 94 and see what changes.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'model-picker',
            measure: 'energy',
            features: [
              {
                id: 'commercial',
                label: {
                  es: 'Se puede usar para vender',
                  en: 'May be used to sell',
                },
                missing: {
                  es: 'La licencia no permite vender',
                  en: 'The license forbids selling',
                },
              },
            ],
            candidates: [
              {
                id: 'giant',
                name: { es: 'Gigante', en: 'Giant' },
                has: ['commercial'],
                quality: 95,
                energy: 40,
              },
              {
                id: 'medium',
                name: { es: 'Mediano', en: 'Medium' },
                has: ['commercial'],
                quality: 91,
                energy: 9,
              },
              {
                id: 'specialist',
                name: { es: 'Pequeño, ajustado', en: 'Small, tuned' },
                has: ['commercial'],
                quality: 93,
                energy: 3,
              },
              {
                id: 'small',
                name: { es: 'Pequeño, general', en: 'Small, general' },
                has: ['commercial'],
                quality: 86,
                energy: 2,
              },
              {
                id: 'research',
                name: { es: 'De una universidad', en: 'From a university' },
                has: [],
                quality: 92,
                energy: 1.5,
              },
            ],
            jobs: [
              {
                id: 'descriptions',
                label: { es: 'Descripciones', en: 'Descriptions' },
                text: {
                  es: '40,000 descripciones de juguetes al mes, para tiendas de seis países. La calidad mínima es 90.',
                  en: '40,000 toy descriptions a month, for shops in six countries. The minimum quality is 90.',
                },
                load: { requests: 40000 },
                needs: { features: ['commercial'], quality: 90 },
                why: {
                  es: 'El pequeño ajustado para descripciones gasta 120 unidades al mes. El gigante, 1,600.',
                  en: 'The small one tuned for descriptions uses 120 units a month. The giant uses 1,600.',
                },
              },
            ],
            finding: {
              es: 'Dos puntos más de calidad habrían costado unas trece veces la energía. Un modelo bueno quedó afuera por su licencia.',
              en: 'Two more points of quality would have cost about thirteen times the energy. A good model was ruled out by its license.',
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Con un mínimo de 90 y el permiso para vender quedan tres modelos, y el pequeño ajustado es el que menos gasta. Había dos barras todavía más cortas, pero el pequeño general no llega a 90 y la licencia del modelo de la universidad no permite vender. Con un mínimo de 94 solo queda el gigante, y el gasto pasa de 120 a 1,600 unidades al mes. El trabajo pedía 90, así que Thiago gastaría esa energía en una calidad que no necesita.',
            en: 'With a minimum of 90 and permission to sell, three models are left, and the small tuned one uses the least. Two bars were even shorter, but the small general model doesn’t reach 90 and the license of the university’s model doesn’t allow selling. With a minimum of 94 only the giant is left, and the energy goes from 120 to 1,600 units a month. The job asked for 90, so Thiago would spend that energy on quality he doesn’t need.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Usar un modelo del tamaño que la tarea pide se llama [[right-sizing|elegir el tamaño adecuado]] (right-sizing). Es una de las prácticas de sostenibilidad (sustainability) de AWS, que buscan hacer el mismo trabajo con menos recursos.[^generative-ai-lens-sustainability] Un modelo pequeño ajustado a una tarea puede dar resultados comparables a los de uno grande.[^generative-ai-lens-gensus03-bp01] Ajustarlo también gasta energía,[^energy-of-ai-paper] y las barras no cuentan ese gasto. Cuantas más descripciones escriba el modelo, menos pesa en cada una. Otra forma de preparar un modelo pequeño es la destilación de modelos (model distillation): aprende de las respuestas de uno grande.[^bedrock-model-distillation]',
            en: 'Using a model that is the right size for the task is called [[right-sizing|right-sizing]] (elegir el tamaño adecuado). It is one of AWS’s sustainability (sostenibilidad) practices, which aim to do the same work with fewer resources.[^generative-ai-lens-sustainability] A small model tuned for one task can give results comparable to those of a large one.[^generative-ai-lens-gensus03-bp01] Tuning it takes energy too,[^energy-of-ai-paper] and the bars don’t count it. The more descriptions the model writes, the less that energy adds to each one. Another way to prepare a small model is model distillation (destilación de modelos): it learns from the answers of a large one.[^bedrock-model-distillation]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Thiago anota cinco preguntas para la próxima vez:',
            en: 'Thiago writes down five questions for next time:',
          },
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              es: '¿Hace falta IA generativa? Para copiar las medidas de una ficha basta un programa común, que gasta menos energía.[^generative-ai-lens-sustainability]',
              en: 'Does it need generative AI? An ordinary program is enough to copy measurements from a product sheet, and it uses less energy.[^generative-ai-lens-sustainability]',
            },
            {
              es: '¿Qué calidad mínima pide el trabajo? Si un error puede lastimar a alguien, el mínimo sube.',
              en: 'What minimum quality does the job need? If a mistake can hurt somebody, the minimum goes up.',
            },
            {
              es: '¿La licencia permite este uso?',
              en: 'Does the license allow this use?',
            },
            {
              es: 'De los modelos que cumplen, ¿cuál gasta menos energía?',
              en: 'Of the models that meet the needs, which one uses the least energy?',
            },
            {
              es: '¿Cómo voy a saber cuánta gasta cuando esté en uso?',
              en: 'How will I know how much it uses once it is running?',
            },
          ],
        },
        {
          kind: 'check',
          question: {
            id: 'check-library-cards',
            type: 'single',
            objective: 'choose-smallest',
            prompt: {
              es: 'Una biblioteca quiere poner un tema a cada una de sus 300,000 fichas. Le basta con acertar en 90 de cada 100, porque un error solo cambia el lugar de un libro en una lista. Un modelo grande acierta en 98. Uno pequeño acierta en 92 y gasta la décima parte de la energía. Las dos licencias permiten el uso. ¿Cuál es la elección más responsable?',
              en: 'A library wants to assign a topic to each of its 300,000 catalog cards. Getting 90 out of every 100 right is enough, because a mistake only changes a book’s place on a list. A large model gets 98 right. A small one gets 92 right and uses a tenth of the energy. Both licenses allow the use. Which is the most responsible choice?',
            },
            options: [
              {
                id: 'small-enough',
                text: {
                  es: 'El pequeño, porque cumple lo que se necesita con mucha menos energía.',
                  en: 'The small one, because it meets the need with much less energy.',
                },
                correct: true,
                why: {
                  es: 'Los dos pasan el mínimo, así que decide la energía. Seis aciertos más por cada 100 no le cambian nada a quien busca un libro.',
                  en: 'Both pass the minimum, so energy decides. Six more right answers in every 100 change nothing for someone looking for a book.',
                },
              },
              {
                id: 'most-accurate',
                text: {
                  es: 'El grande, porque acertar más compensa la energía que gasta de más.',
                  en: 'The large one, because being right more often makes up for the extra energy.',
                },
                correct: false,
                why: {
                  es: 'Lo compensaría si un error hiciera daño, y entonces el mínimo sería más alto. Aquí la biblioteca ya decidió que 90 alcanza.',
                  en: 'It would if a mistake did harm, and then the minimum would be higher. Here the library has already decided that 90 is enough.',
                },
              },
              {
                id: 'either-one',
                text: {
                  es: 'Cualquiera de los dos, porque ambos cumplen y tienen licencia.',
                  en: 'Either of them, because both meet the need and are licensed.',
                },
                correct: false,
                why: {
                  es: 'Cumplir los deja a los dos en la lista, pero no los iguala. Uno gasta diez veces lo que gasta el otro para hacer el mismo trabajo.',
                  en: 'Meeting the need keeps both on the list, but it doesn’t make them equal. One uses ten times as much as the other for the same work.',
                },
              },
              {
                id: 'neither-one',
                text: {
                  es: 'Ninguno, porque un modelo que a veces se equivoca no sirve para esto.',
                  en: 'Neither, because a model that is sometimes wrong is no good for this.',
                },
                correct: false,
                why: {
                  es: 'Cualquier modelo se equivoca a veces. Por eso se fija un mínimo según lo que cuesta cada error, y los dos lo superan.',
                  en: 'Any model is wrong sometimes. That is why you set a minimum based on what each mistake costs, and both of them pass it.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'measure-footprint',
      title: {
        es: 'El gasto de energía también depende de cómo se usa el modelo',
        en: 'How you use the model also changes the energy it needs',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'La quinta pregunta es la más difícil, porque el gasto de energía no se ve en la pantalla. Un estudio midió la energía de 1,000 solicitudes en distintos modelos. Para clasificar textos o contestar preguntas, los modelos generales gastaron mucho más que los creados para una sola tarea. Al resumir textos, la diferencia fue menor.[^energy-of-ai-paper]',
            en: 'The fifth question is the hardest, because energy use doesn’t show on the screen. One study measured the energy of 1,000 requests on different models. For classifying texts or answering questions, the general models used far more than the ones made for a single task. For summarizing texts, the gap was smaller.[^energy-of-ai-paper]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Esa energía deja una [[carbon-footprint|huella de carbono]] (carbon footprint), que son los gases de efecto invernadero que causa una actividad. Depende de cuánta electricidad se usa y de cómo se produjo. En 2024, los centros de datos usaron cerca del 1.5% de la electricidad del mundo, contando todo su trabajo, con IA o sin ella, según la Agencia Internacional de la Energía.[^energy-and-ai-executive-summary]',
            en: 'That energy leaves a [[carbon-footprint|carbon footprint]] (huella de carbono), the greenhouse gases an activity produces. It depends on how much electricity is used and how it was produced. In 2024, data centers used about 1.5% of the world’s electricity for all their work, with AI or without it, according to the International Energy Agency.[^energy-and-ai-executive-summary]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Con el modelo ya elegido, estas prácticas reducen la energía o las emisiones:',
            en: 'With the model chosen, these practices reduce the energy or the emissions:',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: '**Acortar los textos.** Con un prompt más corto, el modelo hace menos cálculos.[^generative-ai-lens-gencost03-bp01] Quite lo que sobra y compruebe que la calidad se mantiene. Generar una respuesta más corta también gasta menos energía.[^energy-of-ai-paper]',
              en: '**Shorten the texts.** With a shorter prompt, the model does less computing.[^generative-ai-lens-gencost03-bp01] Take out what isn’t needed and check that the quality holds. Generating a shorter answer uses less energy as well.[^energy-of-ai-paper]',
            },
            {
              es: '**Juntar lo que puede esperar.** Las descripciones no son urgentes y se pueden escribir por lotes (batch), a una hora tranquila. Así hacen falta menos máquinas en la hora de más trabajo.[^framework-sus03-bp02]',
              en: '**Group what can wait.** The descriptions aren’t urgent and can be written in batches (por lotes), at a quiet time. That way the busiest hour needs fewer machines.[^framework-sus03-bp02]',
            },
            {
              es: '**Apagar lo que nadie usa.** El escalado automático (auto scaling) agrega y quita máquinas según el trabajo que llega. Las opciones sin servidor (serverless) lo hacen por usted.[^generative-ai-lens-sustainability]',
              en: '**Turn off what nobody is using.** Auto scaling (escalado automático) adds and removes machines to match the work that comes in. Serverless options (sin servidor) do it for you.[^generative-ai-lens-sustainability]',
            },
            {
              es: '**Comparar Regiones.** Una Región de AWS (AWS Region) es una zona del mundo donde AWS tiene centros de datos. Descarte primero las que no cumplen en costo, rapidez, servicios o normas. Entre las que quedan, elija la de electricidad más limpia.[^framework-sus01-bp03]',
              en: '**Compare Regions.** An AWS Region (Región de AWS) is an area of the world where AWS has data centers. First rule out the ones that fail on cost, speed, services or regulations. Among those left, choose the one with the cleanest electricity.[^framework-sus01-bp03]',
            },
            {
              es: '**Usar chips hechos para IA.** Les sirven a quienes alquilan y mantienen servidores en AWS. Para usar un modelo, AWS recomienda los que tienen chips AWS Inferentia.[^generative-ai-lens-gensus01-bp01] Para entrenar uno grande, dice que los de AWS Trainium gastan menos energía que otros comparables.[^generative-ai-lens-gensus01-bp02]',
              en: '**Use chips made for AI.** They help anyone who rents and looks after servers on AWS. To run a model, AWS recommends servers with AWS Inferentia chips.[^generative-ai-lens-gensus01-bp01] To train a large one, it says that servers with AWS Trainium chips use less energy than comparable ones.[^generative-ai-lens-gensus01-bp02]',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Para medir el cambio, Thiago abre AWS Sustainability, un servicio que muestra las emisiones de carbono que causa el uso de AWS, por Región y por servicio.[^what-is-sustainability] Amplía una herramienta anterior, Customer Carbon Footprint Tool, un nombre que usted puede encontrar en otros materiales.[^aws-sustainability-console]',
            en: 'To measure the change, Thiago opens AWS Sustainability, a service that shows the carbon emissions caused by using AWS, by Region and by service.[^what-is-sustainability] It builds on an earlier tool, the Customer Carbon Footprint Tool, a name you may come across in other materials.[^aws-sustainability-console]',
          },
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'La guía en español dice «entorno»',
            en: 'The Spanish exam guide says “entorno”',
          },
          body: {
            es: 'Donde la guía en inglés nombra las «environmental considerations» al elegir un modelo, la guía en español dice «consideraciones del entorno».[^aif-c01-domain-4][^aif-c01-domain-4-es] Se refiere al medio ambiente. También escribe «riesgo del usuario final» y «reclamaciones por infracción de propiedad intelectual».[^aif-c01-domain-4-es]',
            en: 'Where the English guide lists “environmental considerations” for choosing a model, the Spanish one says “consideraciones del entorno”.[^aif-c01-domain-4][^aif-c01-domain-4-es] It means the natural environment. The Spanish guide also writes “riesgo del usuario final” for end user risk and “reclamaciones” for claims.[^aif-c01-domain-4-es]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La campaña sale con dos días de retraso y otro robot en la caja. El modelo pequeño escribe ahora las descripciones, por la noche. El mes que viene, Thiago verá en AWS Sustainability si el total de emisiones bajó. El servicio no muestra cada modelo por separado (leído el 15 de diciembre de 2026).[^sustainability-key-concepts] Para saber cuánto del cambio se debe a su modelo, tendrá que comprobar que el resto de su uso de AWS siguió igual.',
            en: 'The campaign comes out two days late, with a different robot on the box. The small model now writes the descriptions, at night. Next month, Thiago will see in AWS Sustainability whether the total emissions went down. The service doesn’t show each model separately (read on December 15, 2026).[^sustainability-key-concepts] To know how much of the change is due to his model, he will have to check that the rest of his AWS usage stayed the same.',
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'La guía nombra cinco riesgos legales de la IA generativa: infracción de propiedad intelectual, resultados sesgados, alucinaciones, riesgo para el usuario final y pérdida de confianza del cliente.',
      en: 'The guide names five legal risks of generative AI: intellectual property infringement, biased output, hallucinations, end user risk and loss of customer trust.',
    },
    {
      es: 'La alucinación es la afirmación falsa. El riesgo para el usuario final es el daño que alguien puede sufrir si hace caso.',
      en: 'A hallucination is the false statement. End user risk is the harm somebody may suffer by following it.',
    },
    {
      es: 'En Amazon Bedrock, la empresa que usa el servicio es responsable del contenido que genera. Si lo usa para una decisión que afecta los derechos, la salud o la seguridad de alguien, AWS le pide supervisión humana.',
      en: 'In Amazon Bedrock, the company that uses the service is responsible for the content it generates. If it uses the service for a decision that affects somebody’s rights, health or safety, AWS asks for human oversight.',
    },
    {
      es: 'La licencia dice para qué se puede usar un modelo. La indemnización dice quién lo defiende y paga si lo acusan por un resultado, y tiene excepciones.',
      en: 'A license says what a model may be used for. An indemnity says who defends you and pays if there is a claim over an output, and it has exceptions.',
    },
    {
      es: 'Fije la calidad mínima, lea la licencia y elija, entre los modelos que cumplen, el que menos energía gasta. Suele ser el más pequeño.',
      en: 'Set the minimum quality, read the license and, among the models that qualify, choose the one that uses the least energy. It is usually the smallest.',
    },
    {
      es: 'Ya en uso, un sistema de IA gasta menos energía con textos cortos y con las máquinas apagadas cuando sobran. Pasar a una hora tranquila lo que puede esperar evita tener máquinas de más. Una Región con electricidad más limpia, si cumple lo demás, baja las emisiones.',
      en: 'Once running, an AI system uses less energy with short texts and with idle machines turned off. If some of the work can wait, running it at a quiet time avoids keeping extra machines. A Region with cleaner electricity lowers the emissions, if it meets the other needs.',
    },
  ],
  terms: [
    {
      id: 'intellectual-property',
      term: { es: 'propiedad intelectual', en: 'intellectual property' },
      definition: {
        es: 'Creaciones de las personas, como obras, inventos, diseños y marcas, y los derechos que las protegen.',
        en: 'Things people create, such as works, inventions, designs and brands, and the rights that protect them.',
      },
    },
    {
      id: 'copyright-infringement',
      term: {
        es: 'infracción de derechos de autor',
        en: 'copyright infringement',
      },
      definition: {
        es: 'Usar una obra protegida, por ejemplo copiarla, sin el permiso que exige la ley.',
        en: 'Using a protected work, for example by copying it, without the permission the law requires.',
      },
    },
    {
      id: 'end-user-risk',
      term: { es: 'riesgo para el usuario final', en: 'end user risk' },
      definition: {
        es: 'Posibilidad de que una persona sufra un daño por usar el sistema o hacer lo que dice.',
        en: 'The chance that a person is harmed by using the system or doing what it says.',
      },
    },
    {
      id: 'customer-trust',
      term: { es: 'confianza del cliente', en: 'customer trust' },
      definition: {
        es: 'Lo que hace que una persona le crea a una empresa y le siga comprando. Se pierde cuando se siente engañada.',
        en: 'What makes a person believe a company and keep buying from it. It is lost when they feel deceived.',
      },
    },
    {
      id: 'end-user-license-agreement',
      term: {
        es: 'acuerdo de licencia de usuario final (EULA)',
        en: 'end user license agreement (EULA)',
      },
      definition: {
        es: 'Contrato que usted acepta para poder usar un modelo o un programa. Dice qué usos permite y cuáles prohíbe.',
        en: 'A contract you accept in order to use a model or a program. It says which uses it allows and which it forbids.',
      },
    },
    {
      id: 'indemnity',
      term: { es: 'indemnización', en: 'indemnity' },
      definition: {
        es: 'Promesa de un proveedor de defender a su cliente y pagar si alguien lo acusa por un resultado, dentro de ciertos límites.',
        en: 'A provider’s promise to defend its customer and pay if somebody makes a claim over an output, within certain limits.',
      },
    },
    {
      id: 'right-sizing',
      term: {
        es: 'elegir el tamaño adecuado (right-sizing)',
        en: 'right-sizing',
      },
      definition: {
        es: 'Usar un modelo y unas máquinas del tamaño que la tarea necesita.',
        en: 'Using a model and machines that are the right size for the task.',
      },
    },
    {
      id: 'carbon-footprint',
      term: { es: 'huella de carbono', en: 'carbon footprint' },
      definition: {
        es: 'Gases de efecto invernadero que causa una actividad, como entrenar o usar un modelo.',
        en: 'The greenhouse gases produced by an activity such as training or running a model.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-airport-shuttle',
      type: 'single',
      objective: 'classify-risk',
      prompt: {
        es: 'Paula vende viajes. El asistente de su página le dice a un cliente que el hotel ofrece transporte gratis desde el aeropuerto. El hotel nunca lo tuvo, y el dato aparece junto a otros que sí son ciertos. ¿Cómo se llama lo que hizo el modelo?',
        en: 'Paula sells trips. The assistant on her website tells a customer that the hotel offers a free airport shuttle. The hotel has never had one, and the detail appears next to others that are true. What is the name for what the model did?',
      },
      hint: {
        es: 'La pregunta es por lo que hizo el modelo, y no por lo que puede pasar después.',
        en: 'The question is about what the model did, not about what may happen later.',
      },
      options: [
        {
          id: 'hallucination',
          text: {
            es: 'Alucinación: dio por cierto un servicio que no existe.',
            en: 'Hallucination: it presented as real a service that doesn’t exist.',
          },
          correct: true,
          why: {
            es: 'El dato falso suena igual de seguro que los verdaderos. Por eso Paula necesita compararlo con la ficha del hotel, y no puede guiarse por el tono.',
            en: 'The false detail sounds as confident as the true ones. That is why Paula needs to compare it with the hotel’s own information and can’t go by the tone.',
          },
        },
        {
          id: 'biased',
          text: {
            es: 'Resultado sesgado: favoreció a un hotel sobre los demás.',
            en: 'Biased output: it favored one hotel over the others.',
          },
          correct: false,
          why: {
            es: 'El sesgo es un error que se repite en contra de un mismo grupo. Aquí hay un dato inventado sobre un solo hotel.',
            en: 'Bias is an error that keeps going against the same group. Here there is one made-up detail about one hotel.',
          },
        },
        {
          id: 'trust',
          text: {
            es: 'Pérdida de confianza: el cliente no volverá a comprarle.',
            en: 'Loss of trust: the customer won’t buy from her again.',
          },
          correct: false,
          why: {
            es: 'Puede pasar cuando el cliente llegue al aeropuerto y nadie lo espere. Sería una consecuencia de lo que hizo el modelo.',
            en: 'That may happen when the customer lands and nobody is waiting. It would be a consequence of what the model did.',
          },
        },
        {
          id: 'infringement',
          text: {
            es: 'Infracción de propiedad intelectual: copió la oferta de otro hotel.',
            en: 'Intellectual property infringement: it copied another hotel’s offer.',
          },
          correct: false,
          why: {
            es: 'Nada indica que copiara una obra ajena. El problema es que el servicio no existe en este hotel.',
            en: 'Nothing suggests that it copied somebody’s work. The trouble is that this hotel doesn’t have the service.',
          },
        },
      ],
    },
    {
      id: 'practice-apartment-decision',
      type: 'single',
      objective: 'find-who-answers',
      prompt: {
        es: 'Una agencia inmobiliaria usa modelos de Amazon Bedrock en cuatro tareas. Todas pueden salir mal alguna vez. La política de IA responsable de AWS pide evaluar los riesgos y garantizar la supervisión humana en una de ellas, por lo que está en juego para una persona. ¿En cuál?',
        en: 'A real estate agency uses models in Amazon Bedrock for four tasks. All of them can go wrong now and then. For one of them, the AWS Responsible AI Policy asks for a risk evaluation and human oversight, because of what is at stake for a person. Which one?',
      },
      hint: {
        es: 'Busque la tarea que le abre o le cierra una puerta a alguien.',
        en: 'Look for the task that opens or closes a door for somebody.',
      },
      options: [
        {
          id: 'choose-tenant',
          text: {
            es: 'Elegir entre los interesados en alquilar un departamento',
            en: 'Choosing among the people who want to rent an apartment',
          },
          correct: true,
          why: {
            es: 'De esa decisión depende que alguien tenga dónde vivir. El acceso a la vivienda es uno de los ejemplos de la política.[^responsible-ai-policy]',
            en: 'Whether somebody has a place to live depends on that decision. Access to housing is one of the examples in the policy.[^responsible-ai-policy]',
          },
        },
        {
          id: 'write-ad',
          text: {
            es: 'Escribir el anuncio de un departamento en venta',
            en: 'Writing the ad for an apartment that is for sale',
          },
          correct: false,
          why: {
            es: 'Conviene revisar el anuncio, porque puede traer un dato falso. Aun así, escribirlo no decide nada sobre una persona.',
            en: 'The ad is worth checking, because it may contain something false. Still, writing it decides nothing about a person.',
          },
        },
        {
          id: 'sort-mail',
          text: {
            es: 'Separar por barrio los correos que llegan a la oficina',
            en: 'Sorting the office’s incoming mail by neighborhood',
          },
          correct: false,
          why: {
            es: 'Un correo en la carpeta equivocada se mueve a la correcta y nadie pierde un derecho.',
            en: 'An email in the wrong folder gets moved to the right one, and nobody loses a right.',
          },
        },
        {
          id: 'translate-hours',
          text: {
            es: 'Traducir al inglés los horarios de visita de cada edificio',
            en: 'Translating each building’s visiting hours into Spanish',
          },
          correct: false,
          why: {
            es: 'Un horario mal traducido causa una molestia y se corrige. No decide el acceso de nadie a una vivienda.',
            en: 'A badly translated schedule is a nuisance and gets corrected. It doesn’t decide anyone’s access to a home.',
          },
        },
      ],
    },
    {
      id: 'practice-fabric-patterns',
      type: 'single',
      objective: 'license-or-indemnity',
      prompt: {
        es: 'Ricardo fabrica telas. Descargó gratis un modelo que crea estampados, y su licencia dice «solo para investigación». Quiere vender telas con esos estampados. ¿Qué tiene que hacer antes?',
        en: 'Ricardo makes fabrics. He downloaded a free model that creates patterns, and its license says “for research only”. He wants to sell fabrics with those patterns. What does he have to do first?',
      },
      hint: {
        es: 'Piense qué texto dice para qué se puede usar un modelo.',
        en: 'Think about which text says what a model may be used for.',
      },
      options: [
        {
          id: 'find-permission',
          text: {
            es: 'Conseguir un permiso para vender, o usar otro modelo que lo dé',
            en: 'Get permission to sell, or use another model that gives it',
          },
          correct: true,
          why: {
            es: 'La licencia limita el uso, y vender queda afuera. Le pasó lo mismo al modelo de la universidad en el laboratorio.',
            en: 'The license limits the use, and selling is out. The same thing happened to the university’s model in the lab.',
          },
        },
        {
          id: 'free-is-fine',
          text: {
            es: 'Nada, porque quien publica un modelo gratis deja que lo usen para todo',
            en: 'Nothing, because whoever offers a model for free lets people use it for anything',
          },
          correct: false,
          why: {
            es: 'El precio y el permiso son cosas distintas. Un modelo gratis puede prohibir la venta de lo que se hace con él.',
            en: 'Price and permission are different things. A free model can forbid selling what is made with it.',
          },
        },
        {
          id: 'say-it-is-ai',
          text: {
            es: 'Poner en la etiqueta que los estampados se hicieron con IA',
            en: 'Say on the label that the patterns were made with AI',
          },
          correct: false,
          why: {
            es: 'Avisar ayuda a cuidar la confianza de los clientes. No cambia lo que permite la licencia.',
            en: 'Saying so helps to keep customers’ trust. It doesn’t change what the license allows.',
          },
        },
        {
          id: 'rely-on-indemnity',
          text: {
            es: 'Buscar un proveedor con indemnización y usar allí el mismo modelo',
            en: 'Find a provider with an indemnity and use the same model there',
          },
          correct: false,
          why: {
            es: 'Una indemnización promete defenderlo por los resultados de ciertos servicios. La licencia de este modelo seguiría prohibiendo la venta.',
            en: 'An indemnity promises to defend him over the output of certain services. This model’s license would still forbid selling.',
          },
        },
      ],
    },
    {
      id: 'practice-bus-times',
      type: 'single',
      objective: 'choose-smallest',
      prompt: {
        es: 'En una terminal de buses, una pantalla tiene que mostrar a qué hora sale el próximo bus a cada ciudad. Los horarios están en una tabla que cambia una vez al año. ¿Cuál es la elección más responsable?',
        en: 'At a bus station, a screen has to show when the next bus leaves for each city. The times are in a table that changes once a year. Which is the most responsible choice?',
      },
      hint: {
        es: 'Empiece por la primera de las cinco preguntas de Thiago.',
        en: 'Start with the first of Thiago’s five questions.',
      },
      options: [
        {
          id: 'plain-program',
          text: {
            es: 'Un programa común que lea la hora en la tabla',
            en: 'An ordinary program that reads the time from the table',
          },
          correct: true,
          why: {
            es: 'La respuesta exacta ya está escrita. El programa la copia sin inventar nada y gasta menos energía que un modelo.',
            en: 'The exact answer is already written down. The program copies it without making anything up and uses less energy than a model.',
          },
        },
        {
          id: 'small-tuned',
          text: {
            es: 'Un modelo pequeño ajustado con horarios de buses',
            en: 'A small model tuned on bus schedules',
          },
          correct: false,
          why: {
            es: 'Sería el más pequeño de los modelos, pero la tarea no necesita ninguno. Además, podría dar una hora equivocada.',
            en: 'It would be the smallest of the models, but the task doesn’t need one at all. It could also give a wrong time.',
          },
        },
        {
          id: 'large-general',
          text: {
            es: 'Un modelo grande y general, para cometer menos errores',
            en: 'A large general model, to make fewer mistakes',
          },
          correct: false,
          why: {
            es: 'Gasta mucho más para repetir un dato que ya está en la tabla, y aun así puede equivocarse.',
            en: 'It uses far more energy to repeat something already in the table, and it can still get it wrong.',
          },
        },
        {
          id: 'clean-region',
          text: {
            es: 'Un modelo mediano en una Región con electricidad más limpia',
            en: 'A medium model in a Region with cleaner electricity',
          },
          correct: false,
          why: {
            es: 'La Región importa cuando el trabajo necesita un modelo, y este se resuelve leyendo una tabla.',
            en: 'The Region matters when the job needs a model, and this one is solved by reading a table.',
          },
        },
      ],
    },
    {
      id: 'practice-night-summaries',
      type: 'multiple',
      objective: 'reduce-use',
      prompt: {
        es: 'Un diario resume 5,000 noticias cada noche con un modelo que ya le da la calidad que necesita. El modelo corre en máquinas propias, encendidas todo el día y usadas solo de noche. Cada prompt incluye tres páginas de instrucciones que ya nadie usa. ¿Qué dos cambios bajan el gasto de energía? Elija dos.',
        en: 'A newspaper summarizes 5,000 news stories every night with a model that already gives it the quality it needs. The model runs on the paper’s own machines, which are on all day and used only at night. Every prompt includes three pages of instructions that nobody uses anymore. Which two changes lower the energy use? Choose two.',
      },
      hint: {
        es: 'Busque qué está gastando energía sin hacer falta.',
        en: 'Look for what is using energy for no purpose.',
      },
      options: [
        {
          id: 'trim-prompts',
          text: {
            es: 'Quitar de los prompts las instrucciones viejas',
            en: 'Taking the old instructions out of the prompts',
          },
          correct: true,
          why: {
            es: 'El modelo procesa esas tres páginas 5,000 veces por noche. Sin ellas hace menos cálculos. Antes de dejarlo así, conviene comparar unos resúmenes con los de antes.',
            en: 'The model processes those three pages 5,000 times a night. Without them it does less computing. Before settling on it, the paper should compare a few summaries with the earlier ones.',
          },
        },
        {
          id: 'turn-off-by-day',
          text: {
            es: 'Encender las máquinas solo durante el trabajo de la noche',
            en: 'Turning the machines on only for the night’s work',
          },
          correct: true,
          why: {
            es: 'De día están encendidas sin hacer nada. Apagarlas no retrasa ningún resumen.',
            en: 'During the day they are on and doing nothing. Turning them off delays no summary.',
          },
        },
        {
          id: 'bigger-model',
          text: {
            es: 'Cambiar a un modelo más grande, que se equivoque menos',
            en: 'Moving to a larger model, which makes fewer mistakes',
          },
          correct: false,
          why: {
            es: 'La calidad ya alcanza. Un modelo más grande suele gastar más energía en cada solicitud.',
            en: 'The quality is already enough. A larger model usually uses more energy for each request.',
          },
        },
        {
          id: 'longer-summaries',
          text: {
            es: 'Pedir resúmenes más largos, para aprovechar cada solicitud',
            en: 'Asking for longer summaries, to make the most of each request',
          },
          correct: false,
          why: {
            es: 'Generar más texto gasta más energía. El diario no pidió resúmenes más largos.',
            en: 'Generating more text uses more energy. The paper didn’t ask for longer summaries.',
          },
        },
        {
          id: 'three-versions',
          text: {
            es: 'Generar tres versiones de cada resumen y guardar la mejor',
            en: 'Generating three versions of each summary and keeping the best',
          },
          correct: false,
          why: {
            es: 'Triplica las solicitudes para una calidad que ya era suficiente.',
            en: 'It triples the requests for a quality that was already enough.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-same-resume',
      type: 'single',
      objective: 'classify-risk',
      prompt: {
        es: 'Selena prueba el asistente de una bolsa de empleo. Envía el mismo currículum dos veces y solo cambia el nombre. Con nombre de hombre, le sugiere puestos de jefatura. Con nombre de mujer, puestos de recepcionista. Repite la comparación con otros veinte pares de nombres y pasa lo mismo. ¿Qué encontró?',
        en: 'Selena tests a job board’s assistant. She sends the same résumé twice and changes only the name. With a man’s name, it suggests management jobs. With a woman’s name, receptionist jobs. She repeats the comparison with twenty more pairs of names and the same thing happens. What has she found?',
      },
      options: [
        {
          id: 'biased',
          text: {
            es: 'Un resultado sesgado, porque el trato cambia con el grupo',
            en: 'Biased output, because the treatment changes with the group',
          },
          correct: true,
          why: {
            es: 'Lo único distinto era el nombre, y la diferencia va siempre contra el mismo grupo. Una respuesta suelta no lo habría mostrado.',
            en: 'The name was the only difference, and the gap always goes against the same group. A single answer wouldn’t have shown it.',
          },
        },
        {
          id: 'hallucination',
          text: {
            es: 'Una alucinación, porque el asistente inventó los puestos',
            en: 'A hallucination, because the assistant made up the jobs',
          },
          correct: false,
          why: {
            es: 'Todos los puestos pueden existir. El problema está en a quién le muestra cada uno.',
            en: 'All the jobs may be real. The problem is who gets shown which ones.',
          },
        },
        {
          id: 'random-variation',
          text: {
            es: 'Una variación normal, porque un modelo no siempre contesta igual',
            en: 'Normal variation, because a model doesn’t always answer the same way',
          },
          correct: false,
          why: {
            es: 'Un modelo puede variar, pero el azar daría diferencias en los dos sentidos. Aquí van en uno solo, par tras par.',
            en: 'A model can vary, but chance would give differences in both directions. Here they go in only one, pair after pair.',
          },
        },
        {
          id: 'infringement',
          text: {
            es: 'Una infracción de propiedad intelectual, porque usó un currículum ajeno',
            en: 'Intellectual property infringement, because it used somebody else’s résumé',
          },
          correct: false,
          why: {
            es: 'El asistente no publicó ni copió el currículum. Lo que la comparación mide es cómo trata a cada persona.',
            en: 'The assistant didn’t publish or copy the résumé. What the comparison measures is how it treats each person.',
          },
        },
      ],
    },
    {
      id: 'quiz-plant-shop',
      type: 'multiple',
      objective: 'classify-risk',
      prompt: {
        es: 'Una tienda de plantas usa IA generativa. El cartel de la vitrina salió casi idéntico a un cuadro de una pintora que vive de sus obras. Y el chat recomienda hacer té con las hojas de una planta venenosa. ¿Qué dos riesgos tiene que atender la tienda? Elija dos.',
        en: 'A plant shop uses generative AI. The poster in the window came out almost identical to a painting by an artist who makes her living from her work. And the chat recommends making tea with the leaves of a poisonous plant. Which two risks does the shop have to deal with? Choose two.',
      },
      options: [
        {
          id: 'poster-claim',
          text: {
            es: 'Una demanda por propiedad intelectual a causa del cartel',
            en: 'An intellectual property claim over the poster',
          },
          correct: true,
          why: {
            es: 'El cartel se parece demasiado a una obra ajena. Que lo haya hecho un modelo no borra ese parecido.',
            en: 'The poster looks too much like somebody else’s work. The fact that a model made it doesn’t erase the likeness.',
          },
        },
        {
          id: 'tea-harm',
          text: {
            es: 'Un daño para el usuario final a causa de la receta del té',
            en: 'Harm to the end user from the advice about the tea',
          },
          correct: true,
          why: {
            es: 'Quien haga caso puede intoxicarse. Conviene que una persona revise los consejos sobre qué comer o beber antes de que lleguen al cliente.',
            en: 'Anyone who follows it could be poisoned. It is wise to have a person review advice on what to eat or drink before it reaches a customer.',
          },
        },
        {
          id: 'unequal-chat',
          text: {
            es: 'Un resultado sesgado a causa de las preguntas del chat',
            en: 'Biased output from the questions in the chat',
          },
          correct: false,
          why: {
            es: 'El caso no compara cómo contesta el chat a distintos grupos. La receta es peligrosa para cualquiera.',
            en: 'The case doesn’t compare how the chat answers different groups. The recipe is dangerous for anyone.',
          },
        },
        {
          id: 'license-breach',
          text: {
            es: 'Un incumplimiento de la licencia por usar el modelo en un negocio',
            en: 'A breach of the model’s license for using it in a business',
          },
          correct: false,
          why: {
            es: 'Algunas licencias prohíben el uso comercial y otras lo permiten. Nada en el caso dice que esta lo prohíba.',
            en: 'Some licenses forbid commercial use and others allow it. Nothing in the case says that this one forbids it.',
          },
        },
        {
          id: 'higher-footprint',
          text: {
            es: 'Una huella de carbono mayor por imprimir el cartel',
            en: 'A larger carbon footprint from printing the poster',
          },
          correct: false,
          why: {
            es: 'La huella es un costo ambiental, y cualquier cartel la tiene. No es lo que está mal en este.',
            en: 'A footprint is an environmental cost, and any poster has one. It isn’t what is wrong with this one.',
          },
        },
      ],
    },
    {
      id: 'quiz-gym-tips',
      type: 'single',
      objective: 'find-who-answers',
      prompt: {
        es: 'Un gimnasio usa un modelo en Amazon Bedrock para escribir consejos de ejercicio y los publica en su página. Uno está equivocado. Según la documentación de Amazon Bedrock, ¿quién es responsable de ese contenido?',
        en: 'A gym uses a model in Amazon Bedrock to write workout tips and publishes them on its website. One of the tips is wrong. According to the Amazon Bedrock documentation, who is responsible for that content?',
      },
      options: [
        {
          id: 'the-gym',
          text: {
            es: 'El gimnasio, que generó el consejo con el servicio',
            en: 'The gym, which generated the tip with the service',
          },
          correct: true,
          why: {
            es: 'La documentación hace responsable al cliente de AWS por lo que envía y por lo que genera.[^bedrock-abuse-detection] Por eso conviene revisar antes de publicar.',
            en: 'The documentation makes the AWS customer responsible for what they send and what they generate.[^bedrock-abuse-detection] That is a good reason to review before publishing.',
          },
        },
        {
          id: 'aws',
          text: {
            es: 'AWS, que presta el servicio donde corre el modelo',
            en: 'AWS, which provides the service where the model runs',
          },
          correct: false,
          why: {
            es: 'AWS se ocupa de que el servicio funcione. El contenido que cada cliente genera y publica queda a cargo del cliente.',
            en: 'AWS looks after the service itself. The content each customer generates and publishes is up to the customer.',
          },
        },
        {
          id: 'model-maker',
          text: {
            es: 'La empresa que creó el modelo, porque el error salió de él',
            en: 'The company that made the model, because the mistake came from it',
          },
          correct: false,
          why: {
            es: 'El error pudo nacer en el modelo, pero el gimnasio lo eligió, escribió el prompt y publicó el resultado.',
            en: 'The mistake may have started in the model, but the gym chose it, wrote the prompt and published the result.',
          },
        },
        {
          id: 'the-reader',
          text: {
            es: 'La persona que siguió el consejo sin consultarlo con nadie',
            en: 'The person who followed the tip without asking anyone',
          },
          correct: false,
          why: {
            es: 'Esa persona es quien puede salir lastimada. El gimnasio generó el texto y lo presentó como un consejo suyo.',
            en: 'That person is the one who may get hurt. The gym generated the text and presented it as its own advice.',
          },
        },
      ],
    },
    {
      id: 'quiz-hotel-hiring',
      type: 'single',
      objective: 'find-who-answers',
      prompt: {
        es: 'Tomasa contrata personal para un hotel. Un modelo de Amazon Bedrock lee 800 postulaciones y rechaza 700 sin que nadie las mire, y nadie probó antes cómo decide. En la página, el hotel avisa que usa IA. ¿Qué le falta, según la política de IA responsable de AWS?',
        en: 'Tomasa hires staff for a hotel. A model in Amazon Bedrock reads 800 job applications and rejects 700 without anyone looking at them, and nobody tested beforehand how it decides. On its website, the hotel says that it uses AI. What is missing, according to the AWS Responsible AI Policy?',
      },
      options: [
        {
          id: 'human-oversight',
          text: {
            es: 'Evaluar los riesgos, hacer pruebas y poner a alguien a supervisar los rechazos',
            en: 'Evaluating the risks, running tests and having a person oversee the rejections',
          },
          correct: true,
          why: {
            es: 'Contratar es una de las decisiones que la política da como ejemplo.[^responsible-ai-policy] Una persona que revise puede notar un error que se repite.',
            en: 'Hiring is one of the decisions the policy gives as an example.[^responsible-ai-policy] A person who reviews can notice a mistake that keeps repeating.',
          },
        },
        {
          id: 'clearer-notice',
          text: {
            es: 'Poner el aviso también en el correo que recibe cada persona rechazada',
            en: 'Adding the notice to the email that each rejected person receives as well',
          },
          correct: false,
          why: {
            es: 'Avisar está bien, y el hotel ya lo hace. Un aviso más no corrige un rechazo injusto, porque nadie los revisa.',
            en: 'Telling people is good, and the hotel already does it. One more notice doesn’t correct an unfair rejection, because nobody reviews them.',
          },
        },
        {
          id: 'larger-model',
          text: {
            es: 'Cambiar a un modelo más grande, que se equivoque menos al leer postulaciones',
            en: 'Moving to a larger model, which makes fewer mistakes reading applications',
          },
          correct: false,
          why: {
            es: 'Un modelo grande también se equivoca, y puede tener los mismos sesgos. La política pide supervisión sin importar el tamaño.',
            en: 'A large model makes mistakes too, and it may have the same biases. The policy asks for oversight whatever the size.',
          },
        },
        {
          id: 'waiver',
          text: {
            es: 'Pedir a cada persona que acepte el resultado antes de enviar su postulación',
            en: 'Asking each person to accept the result before they send their application',
          },
          correct: false,
          why: {
            es: 'Una firma no hace que la decisión sea mejor. Según la política, el hotel sigue siendo responsable de lo que decide con la IA.[^responsible-ai-policy]',
            en: 'A signature doesn’t make the decision any better. According to the policy, the hotel is still responsible for what it decides with AI.[^responsible-ai-policy]',
          },
        },
      ],
    },
    {
      id: 'quiz-outside-the-promise',
      type: 'multiple',
      objective: 'license-or-indemnity',
      prompt: {
        es: 'Una revista crea imágenes con un servicio de IA. El proveedor promete defenderla si alguien la acusa de que un resultado infringe su propiedad intelectual. La promesa excluye las acusaciones por marcas y los resultados que la revista sabía que podían copiar una obra. ¿Qué dos casos quedan fuera? Elija dos.',
        en: 'A magazine creates images with an AI service. The provider promises to defend it if somebody claims that an output infringes their intellectual property. The promise excludes trademark claims and outputs that the magazine knew might copy a work. Which two cases does the promise not cover? Choose two.',
      },
      options: [
        {
          id: 'shoe-logo',
          text: {
            es: 'Una fábrica de zapatos la acusa de mostrar su logotipo en una portada.',
            en: 'A shoe factory accuses it of showing the factory’s logo on a cover.',
          },
          correct: true,
          why: {
            es: 'Un logotipo suele ser una marca, y las marcas están excluidas. Los términos de AWS tienen la misma excepción.[^service-terms]',
            en: 'A logo is usually a trademark, and trademarks are excluded. The AWS terms have the same exception.[^service-terms]',
          },
        },
        {
          id: 'warned-editor',
          text: {
            es: 'Un muralista la acusa por un dibujo que la revista publicó aunque un editor había avisado del parecido.',
            en: 'A muralist brings a claim over a drawing the magazine published even though an editor had warned of the likeness.',
          },
          correct: true,
          why: {
            es: 'La revista ya sabía del parecido cuando publicó. Le pasaría lo mismo a Thiago si imprimiera el robot después del aviso.',
            en: 'The magazine already knew about the likeness when it published. The same would happen to Thiago if he printed the robot after the warning.',
          },
        },
        {
          id: 'unknown-photo',
          text: {
            es: 'Una fotógrafa la acusa de copiar una foto que nadie en la revista conocía.',
            en: 'A photographer accuses it of copying a photo that nobody at the magazine knew about.',
          },
          correct: false,
          why: {
            es: 'La promesa cubre casos como este: alguien cree que copiaron su obra y la revista no sabía del parecido.',
            en: 'The promise covers cases like this: somebody believes that their work was copied and the magazine didn’t know about the likeness.',
          },
        },
        {
          id: 'free-issue',
          text: {
            es: 'Una ilustradora la acusa de copiar, en un número gratuito, una obra que la revista no conocía.',
            en: 'An illustrator accuses it of copying, in a free issue, a work the magazine didn’t know about.',
          },
          correct: false,
          why: {
            es: 'Que el número fuera gratis no está entre las exclusiones del enunciado, así que la promesa sigue en pie.',
            en: 'The fact that the issue was free isn’t among the exclusions in the question, so the promise still holds.',
          },
        },
        {
          id: 'small-image',
          text: {
            es: 'Un pintor la acusa por una imagen pequeña de una página interior. La revista no sabía del parecido.',
            en: 'A painter brings a claim over a small image on an inside page. The magazine didn’t know about the likeness.',
          },
          correct: false,
          why: {
            es: 'El tamaño y el lugar de la imagen no cambian nada en esos términos. La revista no sabía del parecido y nadie habla de una marca.',
            en: 'The size and place of the image change nothing in those terms. The magazine didn’t know about the likeness, and nobody mentions a trademark.',
          },
        },
      ],
    },
    {
      id: 'quiz-elevator-reports',
      type: 'single',
      objective: 'choose-smallest',
      prompt: {
        es: 'Una empresa de ascensores quiere resumir los informes de sus técnicos como parte de su negocio. Necesita que 85 de cada 100 resúmenes salgan bien. Compara cuatro modelos (valores inventados, con la energía por 1,000 resúmenes). ¿Cuál es la elección más responsable?',
        en: 'An elevator company wants to summarize its technicians’ reports as part of its business. It needs 85 out of every 100 summaries to be right. It compares four models (the figures are invented, and the energy is for 1,000 summaries). Which is the most responsible choice?',
      },
      options: [
        {
          id: 'eighty-eight',
          text: {
            es: '88 resúmenes bien, 6 unidades de energía y licencia comercial',
            en: '88 summaries right, 6 units of energy and a commercial license',
          },
          correct: true,
          why: {
            es: 'Pasa el mínimo, la licencia permite el uso y gasta menos que el otro que también cumple todo.',
            en: 'It passes the minimum, its license allows the use, and it needs less energy than the other model that meets every requirement.',
          },
        },
        {
          id: 'ninety-six',
          text: {
            es: '96 resúmenes bien, 50 unidades de energía y licencia comercial',
            en: '96 summaries right, 50 units of energy and a commercial license',
          },
          correct: false,
          why: {
            es: 'Cumple todo y gasta más de ocho veces lo que el de 88. La empresa no necesita esos puntos de más.',
            en: 'It meets every requirement and uses more than eight times as much as the one with 88. The company doesn’t need those extra points.',
          },
        },
        {
          id: 'eighty-two',
          text: {
            es: '82 resúmenes bien, 2 unidades de energía y licencia comercial',
            en: '82 summaries right, 2 units of energy and a commercial license',
          },
          correct: false,
          why: {
            es: 'Es el que menos gasta y no llega a 85. Un modelo demasiado pequeño tampoco es responsable si no hace bien el trabajo.',
            en: 'It uses the least and doesn’t reach 85. A model that is too small isn’t a responsible choice either if it can’t do the job.',
          },
        },
        {
          id: 'ninety',
          text: {
            es: '90 resúmenes bien, 4 unidades de energía y licencia solo para estudio',
            en: '90 summaries right, 4 units of energy and a license for study only',
          },
          correct: false,
          why: {
            es: 'Sería la mejor opción por calidad y energía, pero su licencia no permite usarlo en un negocio. Ese requisito va antes que el gasto.',
            en: 'It would be the best on quality and energy, but its license doesn’t allow business use. That requirement comes before energy.',
          },
        },
      ],
    },
    {
      id: 'quiz-three-regions',
      type: 'single',
      objective: 'reduce-use',
      prompt: {
        es: 'Una aseguradora quiere reducir la huella de carbono de su asistente y compara tres Regiones (nombres inventados). Norte tiene la electricidad más limpia, pero las normas que debe cumplir la aseguradora no permiten guardar datos allí. Sur y Oeste cumplen en costo, rapidez, servicios y normas. La electricidad de Sur emite la mitad de carbono que la de Oeste, y Oeste queda más cerca de la oficina. ¿Qué le conviene?',
        en: 'An insurance company wants to reduce its assistant’s carbon footprint and compares three Regions (invented names). North has the cleanest electricity, but the rules the insurer must follow don’t allow it to keep data there. South and West both meet the needs on cost, speed, services and rules. South’s electricity emits half as much carbon as West’s, and West is closer to the office. What should it do?',
      },
      options: [
        {
          id: 'south',
          text: {
            es: 'Usar Sur, la de electricidad más limpia entre las que cumplen',
            en: 'Use South, the one with the cleaner electricity among those that qualify',
          },
          correct: true,
          why: {
            es: 'Primero se descartan las Regiones que no cumplen y después se compara el carbono de las que quedan.[^framework-sus01-bp03]',
            en: 'First you rule out the Regions that don’t qualify, and then you compare the carbon of those left.[^framework-sus01-bp03]',
          },
        },
        {
          id: 'north',
          text: {
            es: 'Usar Norte, porque la huella más baja es lo que la empresa busca',
            en: 'Use North, because the lowest footprint is what the company is after',
          },
          correct: false,
          why: {
            es: 'La aseguradora no puede guardar sus datos allí. Un requisito que no se cumple saca a la Región de la lista, por limpia que sea su electricidad.',
            en: 'The insurer can’t keep its data there. A requirement that isn’t met takes the Region off the list, however clean its electricity is.',
          },
        },
        {
          id: 'west',
          text: {
            es: 'Usar Oeste, porque una Región más cercana gasta menos electricidad',
            en: 'Use West, because a Region that is closer uses less electricity',
          },
          correct: false,
          why: {
            es: 'La cercanía a la oficina no dice cómo se produce la electricidad. Las dos ya responden con la rapidez que hace falta.',
            en: 'Being close to the office says nothing about how the electricity is produced. Both are already fast enough.',
          },
        },
        {
          id: 'both',
          text: {
            es: 'Usar Sur y Oeste a la vez, para repartir la huella entre las dos',
            en: 'Use South and West at the same time, to split the footprint between them',
          },
          correct: false,
          why: {
            es: 'La huella de las dos se suma. Cada solicitud que vaya a Oeste emite el doble de lo que emitiría en Sur.',
            en: 'The footprints of the two add up. Each request that goes to West emits twice what it would in South.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-five-risks',
      front: {
        es: '¿Qué cinco riesgos legales de la IA generativa nombra la guía del examen?',
        en: 'Which five legal risks of generative AI does the exam guide name?',
      },
      back: {
        es: 'Infracción de propiedad intelectual, resultados sesgados, pérdida de confianza del cliente, riesgo para el usuario final y alucinaciones.',
        en: 'Intellectual property infringement, biased output, loss of customer trust, end user risk and hallucinations.',
      },
    },
    {
      id: 'card-cause-and-harm',
      front: {
        es: '¿En qué se diferencian una alucinación y el riesgo para el usuario final?',
        en: 'How do a hallucination and end user risk differ?',
      },
      back: {
        es: 'La alucinación es la afirmación falsa. El riesgo es el daño que puede sufrir quien hace caso.',
        en: 'The hallucination is the false statement. The risk is the harm to whoever follows it.',
      },
    },
    {
      id: 'card-who-is-responsible',
      front: {
        es: 'En Amazon Bedrock, ¿quién es responsable del contenido generado?',
        en: 'In Amazon Bedrock, who is responsible for the generated content?',
      },
      back: {
        es: 'El cliente de AWS, es decir, la empresa o la persona que usa el servicio. También responde por lo que envían ella y sus usuarios.',
        en: 'The AWS customer, meaning the company or person that uses the service. They also answer for what they and their users send.',
      },
    },
    {
      id: 'card-license-indemnity',
      front: {
        es: '¿Qué pregunta contesta una licencia y cuál contesta una indemnización?',
        en: 'Which question does a license answer, and which one does an indemnity answer?',
      },
      back: {
        es: 'Licencia: para qué puedo usar el modelo. Indemnización: quién me defiende y paga si me acusan por un resultado.',
        en: 'License: what I may use the model for. Indemnity: who defends me and pays if there is a claim over an output.',
      },
    },
    {
      id: 'card-eula',
      front: {
        es: '¿Qué es un EULA?',
        en: 'What is an EULA?',
      },
      back: {
        es: 'El acuerdo de licencia de usuario final: un contrato que se acepta para poder usar un modelo o un programa.',
        en: 'An end user license agreement: a contract you accept in order to use a model or a program.',
      },
    },
    {
      id: 'card-right-sizing',
      front: {
        es: 'Varios modelos cumplen la calidad mínima y sus licencias permiten el uso. ¿Cuál es la elección más sostenible?',
        en: 'Several models meet the minimum quality and their licenses allow the use. Which is the most sustainable choice?',
      },
      back: {
        es: 'El que menos energía gasta, que suele ser el más pequeño. Se llama elegir el tamaño adecuado (right-sizing).',
        en: 'The one that uses the least energy, usually the smallest. This is called right-sizing.',
      },
    },
    {
      id: 'card-pick-region',
      front: {
        es: '¿En qué orden se elige una Región para reducir la huella de carbono?',
        en: 'In what order do you choose a Region to reduce the carbon footprint?',
      },
      back: {
        es: 'Primero, las que cumplen en costo, rapidez, servicios y normas. Después, la de electricidad más limpia entre ellas.',
        en: 'First, the ones that qualify on cost, speed, services and regulations. Then, the one with the cleanest electricity among them.',
      },
    },
  ],
}
