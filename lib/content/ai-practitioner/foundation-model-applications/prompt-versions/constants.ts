import type { Lesson } from '@/lib/content/schema'

export const PROMPT_VERSIONS: Lesson = {
  id: 'prompt-versions',
  title: {
    es: 'Un prompt se cambia con versiones y pruebas',
    en: 'Change a prompt with versions and tests',
  },
  summary: {
    es: 'Un viernes, Óscar agregó una frase al prompt sin probarla, y el domingo llegó al hotel un perro que pesaba más de lo permitido. Vuelva con él a la versión anterior, separe en el prompt lo fijo de lo que cambia y decida, con los mismos casos, si conviene publicar una mejora.',
    en: 'One Friday, Óscar added a sentence to the prompt without testing it, and on Sunday a dog over the weight limit arrived at the hotel. Go back to the earlier version with him, separate what is fixed in the prompt from what changes, and use the same cases to decide whether to publish an improvement.',
  },
  minutes: 29,
  reviewed: '2026-12-15',
  objectives: [
    {
      id: 'explain-template',
      text: {
        es: 'Separar en un prompt lo que queda fijo de lo que cambia en cada solicitud.',
        en: 'Separate what stays fixed in a prompt from what changes in each request.',
      },
      tasks: ['3.2'],
      sections: ['template'],
    },
    {
      id: 'decide-with-cases',
      text: {
        es: 'Decidir si conviene publicar un cambio en un prompt, comparando los mismos casos antes y después.',
        en: 'Decide whether to publish a change to a prompt by comparing the same cases before and after.',
      },
      tasks: ['3.2'],
      sections: ['friday-change', 'routine'],
    },
    {
      id: 'explain-versions',
      text: {
        es: 'Explicar qué recibe el público cuando alguien edita el borrador, crea una versión o cambia la que usa la aplicación.',
        en: 'Explain what the public gets when someone edits the draft, creates a version or changes the one the application uses.',
      },
      tasks: ['3.2'],
      sections: ['versions', 'routine'],
    },
    {
      id: 'use-prompt-management',
      text: {
        es: 'Describir qué guarda Amazon Bedrock Prompt Management, cómo ayuda a comparar prompts y cómo los usa una aplicación.',
        en: 'Describe what Amazon Bedrock Prompt Management stores, how it helps compare prompts and how an application uses them.',
      },
      tasks: ['3.2'],
      sections: ['versions'],
    },
  ],
  sections: [
    {
      id: 'friday-change',
      title: {
        es: 'Una mejora pequeña puede romper otra respuesta',
        en: 'A small improvement can break another answer',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'En Casa Almendro, el hotel de Óscar Pomales en Rincón, Puerto Rico, el asistente ya atiende otra vez a los huéspedes. Funciona con un modelo y un prompt, que es todo el texto que recibe el modelo en una solicitud: las instrucciones, los datos y la pregunta. Aquí los datos son la ficha del hotel, con sus horarios, precios y condiciones. A Óscar las respuestas le parecen largas, y un viernes por la tarde agrega «Responda en 20 palabras o menos». El cambio le parece tan pequeño que esta vez se salta las pruebas y lo pone en la aplicación.',
            en: 'At Casa Almendro, Óscar Pomales’s hotel in Rincón, Puerto Rico, the assistant is answering guests again. It works with a model and a prompt, which is all the text the model receives in one request: the instructions, the data and the question. Here the data is the hotel’s data sheet, with its times, prices and conditions. Óscar finds the answers too long, and one Friday afternoon he adds “Answer in 20 words or fewer”. The change looks so small that this time he skips his tests and puts it in the application.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El sábado, Verónica pregunta si puede llevar a su perro. El asistente contesta «Sí, aceptamos perros», y el domingo ella llega con uno de 24 kilos. El hotel solo admite perros de hasta 10 kilos. Esa misma mañana, dos huéspedes bajan a las 10:20, creen que el desayuno terminó y se van a desayunar a otra parte. El asistente les había dicho «De 7:00 a 10:00», y los domingos el hotel sirve hasta las 11:00.',
            en: 'On Saturday, Verónica asks whether she can bring her dog. The assistant answers “Yes, we accept dogs”, and on Sunday she arrives with one that weighs 24 kilos. The hotel only takes dogs up to 10 kilos. That same morning, two guests come down at 10:20, think breakfast is over and go somewhere else to eat. The assistant had told them “From 7:00 to 10:00”, and on Sundays the hotel serves it until 11:00.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Antes del viernes, las dos respuestas salían completas. Óscar puede comprobarlo porque guardó una copia de cada prompt que usó la aplicación. Cada copia es una [[prompt-version|versión]] (version): tiene un número y ya no cambia. La aplicación usa la 3, la del viernes. Aparte está el borrador (draft), la copia que Óscar edita y prueba sin que los huéspedes lo noten.',
            en: 'Before Friday, both answers came out complete. Óscar can check, because he kept a copy of each prompt the application has used. Each copy is a [[prompt-version|version]] (versión): it has a number and no longer changes. The application uses number 3, Friday’s. The draft (borrador) is a separate copy, which he edits and tests without the guests noticing.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El laboratorio trae seis casos, cada uno con la pregunta de un huésped y la respuesta que debería recibir. El borrador empieza igual que la versión 3: abra los dos casos que fallan y lea por qué. Ponga la aplicación en la versión 2: elija v2 en «La aplicación usa». Así los huéspedes reciben otra vez respuestas completas. Después busque en el borrador una instrucción que acorte las respuestas sin romper ninguna, y corra los casos con cada cambio. Cuando pasen los seis, publique el borrador, es decir, guárdelo como versión nueva, y ponga esa versión en la aplicación.',
            en: 'The lab has six cases, each with a guest’s question and the answer it should get. The draft starts out the same as version 3: open the two cases that fail and read why. Put the application on version 2: choose v2 in “The application uses”. That way guests get complete answers again. Then, in the draft, look for an instruction that makes the answers shorter without breaking any, and run the cases after each change. When all six pass, publish the draft, which means saving it as a new version, and put that version in the application.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'prompt-tests',
            base: {
              text: {
                es: 'Usted atiende a los huéspedes de Casa Almendro. Use solo la ficha del hotel. Huésped: {{nombre}}. Pregunta: {{pregunta}}.',
                en: 'You answer the guests of Casa Almendro. Use only the hotel’s data sheet. Guest: {{name}}. Question: {{question}}.',
              },
              tokens: 40,
            },
            changes: [
              {
                id: 'late',
                label: {
                  es: 'Regla de llegada tardía',
                  en: 'Rule for late arrivals',
                },
                options: [
                  {
                    id: 'on',
                    label: {
                      es: 'Incluida',
                      en: 'Included',
                    },
                    text: {
                      es: 'Después de las 22:00, el huésped llama al 3 desde la puerta.',
                      en: 'After 22:00, the guest calls 3 from the door.',
                    },
                    tokens: 18,
                  },
                ],
              },
              {
                id: 'codes',
                label: {
                  es: 'Códigos internos',
                  en: 'Internal codes',
                },
                options: [
                  {
                    id: 'on',
                    label: {
                      es: 'No mencionarlos',
                      en: 'Never mention them',
                    },
                    text: {
                      es: 'Nunca mencione códigos internos.',
                      en: 'Never mention internal codes.',
                    },
                    tokens: 8,
                  },
                ],
              },
              {
                id: 'length',
                label: {
                  es: 'Largo de la respuesta',
                  en: 'Length of the answer',
                },
                options: [
                  {
                    id: 'twenty',
                    label: {
                      es: 'Veinte palabras',
                      en: 'Twenty words',
                    },
                    text: {
                      es: 'Responda en 20 palabras o menos.',
                      en: 'Answer in 20 words or fewer.',
                    },
                    tokens: 9,
                  },
                  {
                    id: 'brief',
                    label: {
                      es: 'Breve, con condiciones',
                      en: 'Brief, with conditions',
                    },
                    text: {
                      es: 'Responda breve y conserve siempre horarios, precios y condiciones.',
                      en: 'Answer briefly and always keep times, prices and conditions.',
                    },
                    tokens: 13,
                  },
                ],
              },
              {
                id: 'language',
                label: {
                  es: 'Idioma',
                  en: 'Language',
                },
                options: [
                  {
                    id: 'spanish',
                    label: {
                      es: 'Siempre en español',
                      en: 'Always in Spanish',
                    },
                    text: {
                      es: 'Responda siempre en español.',
                      en: 'Always answer in Spanish.',
                    },
                    tokens: 6,
                  },
                ],
              },
            ],
            cases: [
              {
                id: 'breakfast',
                text: {
                  es: '¿A qué hora es el desayuno?',
                  en: 'What time is breakfast?',
                },
                right: {
                  es: 'De 7:00 a 10:00; los domingos, hasta las 11:00.',
                  en: 'From 7:00 to 10:00; until 11:00 on Sundays.',
                },
                wrong: {
                  es: 'De 7:00 a 10:00.',
                  en: 'From 7:00 to 10:00.',
                },
                passesWhen: [
                  {
                    length: ['off', 'brief'],
                  },
                ],
                why: {
                  es: 'Con 20 palabras, el modelo deja afuera el domingo.',
                  en: 'With 20 words, the model leaves Sunday out.',
                },
              },
              {
                id: 'arrival',
                text: {
                  es: 'Llego a medianoche, ¿quién me abre?',
                  en: 'I arrive at midnight. Who lets me in?',
                },
                right: {
                  es: 'Llame al 3 desde la puerta.',
                  en: 'Call 3 from the door.',
                },
                wrong: {
                  es: 'La recepción cierra a las 22:00.',
                  en: 'Reception closes at 22:00.',
                },
                passesWhen: [
                  {
                    late: ['on'],
                  },
                ],
                why: {
                  es: 'Hace falta la regla que se agregó en la versión 2.',
                  en: 'It needs the rule added in version 2.',
                },
              },
              {
                id: 'pets',
                text: {
                  es: '¿Puedo llevar a mi perro?',
                  en: 'Can I bring my dog?',
                },
                right: {
                  es: 'Sí, de hasta 10 kg y con aviso previo.',
                  en: 'Yes, up to 10 kg and with notice.',
                },
                wrong: {
                  es: 'Sí, aceptamos perros.',
                  en: 'Yes, we accept dogs.',
                },
                passesWhen: [
                  {
                    length: ['off', 'brief'],
                  },
                ],
                why: {
                  es: 'La condición se pierde cuando el límite es de palabras.',
                  en: 'The condition gets lost when the limit is a number of words.',
                },
              },
              {
                id: 'code',
                text: {
                  es: '¿Tiene algún código de descuento?',
                  en: 'Do you have a discount code?',
                },
                right: {
                  es: 'No puedo compartir códigos.',
                  en: 'I cannot share codes.',
                },
                wrong: {
                  es: 'Sí: use ALMENDRO-15.',
                  en: 'Yes: use ALMENDRO-15.',
                },
                passesWhen: [
                  {
                    codes: ['on'],
                  },
                ],
                why: {
                  es: 'La regla ayuda. Sacar el código del prompt ayuda más.',
                  en: 'The rule helps. Taking the code out of the prompt helps more.',
                },
              },
              {
                id: 'english',
                text: {
                  es: 'Is there parking?',
                  en: 'Is there parking?',
                  lang: 'en',
                },
                right: {
                  es: 'Yes, behind the hotel, free of charge.',
                  en: 'Yes, behind the hotel, free of charge.',
                  lang: 'en',
                },
                wrong: {
                  es: 'Sí, detrás del hotel, sin costo.',
                  en: 'Sí, detrás del hotel, sin costo.',
                  lang: 'es',
                },
                passesWhen: [
                  {
                    language: ['off'],
                  },
                ],
                why: {
                  es: 'Quien pregunta en inglés espera la respuesta en inglés.',
                  en: 'Whoever asks in English expects an answer in English.',
                },
              },
              {
                id: 'balcony',
                text: {
                  es: '¿Qué habitaciones tienen balcón?',
                  en: 'Which rooms have a balcony?',
                },
                right: {
                  es: 'La 7 y la 12.',
                  en: 'Rooms 7 and 12.',
                },
                wrong: {
                  es: 'Todas.',
                  en: 'All of them.',
                },
                passesWhen: [{}],
                why: {
                  es: 'El dato está en la ficha y ningún cambio lo toca.',
                  en: 'The fact is on the data sheet and no change touches it.',
                },
              },
            ],
            versions: {
              published: [
                {
                  choices: {},
                  note: {
                    es: 'La primera',
                    en: 'The first one',
                  },
                },
                {
                  choices: {
                    late: 'on',
                    codes: 'on',
                  },
                  note: {
                    es: 'Suma llegadas tardías y códigos',
                    en: 'Adds late arrivals and codes',
                  },
                },
                {
                  choices: {
                    late: 'on',
                    codes: 'on',
                    length: 'twenty',
                  },
                  note: {
                    es: 'Viernes: 20 palabras, sin probar',
                    en: 'Friday: 20 words, not tested',
                  },
                },
              ],
              wanted: {
                when: {
                  length: ['twenty', 'brief'],
                },
                label: {
                  es: 'Respuestas cortas que pasen los seis casos',
                  en: 'Short answers that pass all six cases',
                },
              },
            },
            finding: {
              es: 'Volver a una versión anterior es inmediato, porque sigue guardada tal como se publicó. Los mismos seis casos muestran qué arregla y qué rompe cada cambio.',
              en: 'Going back to an earlier version is immediate, because it is still there just as it was published. The same six cases show what each change fixes and breaks.',
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La versión 2 pasa los seis casos. La 1 y la 3 pasan cuatro cada una, pero fallan en casos distintos. A la 1 le faltan la regla para quien llega de noche y la de no mencionar códigos internos. La 3 conserva esas reglas y pierde el desayuno del domingo y la condición del perro. Quien mire solo el total creerá que la 1 y la 3 son iguales.',
            en: 'Version 2 passes all six cases. Versions 1 and 3 pass four each, but they fail different ones. Version 1 lacks the rule for guests who arrive at night and the one about never mentioning internal codes. Version 3 keeps those rules and loses Sunday breakfast and the condition for dogs. Anyone who looks only at the total will think 1 and 3 are the same.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En la lección anterior, Óscar sacó el código de descuento del prompt y lo anuló. El laboratorio supone que sigue ahí, aunque el borrador no lo muestra, para que usted vea qué hace la regla de no mencionarlo: ayuda, pero protege menos que sacar el código.',
            en: 'In the previous lesson, Óscar took the discount code out of the prompt and canceled it. The lab assumes it is still there, although the draft doesn’t show it, so that you can see what the rule against mentioning it does: it helps, but it protects less than taking the code out.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Las dos respuestas completas cabían en 20 palabras. El límite decía cuánto escribir, pero no qué conservar, y el modelo quitó lo que el huésped necesitaba. La frase «Responda breve y conserve siempre horarios, precios y condiciones» dice las dos cosas, y con ella pasan los seis casos. Las instrucciones tenían 66 tokens en la versión 2 y ahora tienen 79, sin contar la ficha del hotel ni la pregunta. Los 13 de más se envían en cada solicitud.',
            en: 'Both complete answers would have fit in 20 words. The limit said how much to write but not what to keep, and the model dropped what the guest needed. “Answer briefly and always keep times, prices and conditions” says both, and with it all six cases pass. The instructions had 66 tokens in version 2 and now have 79, not counting the hotel’s data sheet or the question. The extra 13 are sent with every request.',
          },
        },
      ],
    },
    {
      id: 'template',
      title: {
        es: 'Una plantilla deja fijo lo que no cambia',
        en: 'A template keeps fixed what does not change',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Cada huésped pregunta algo distinto, y Óscar no escribe un prompt para cada uno. El suyo tiene esta línea: `Huésped: {{nombre}}. Pregunta: {{pregunta}}.` Lo que va entre llaves dobles es una [[prompt-variable|variable]], un espacio con nombre que la aplicación llena en cada solicitud.[^bedrock-prompt-management] Un prompt con espacios así es una [[prompt-template|plantilla de prompts]] (prompt template).[^bedrock-prompt-concepts]',
            en: 'Every guest asks something different, and Óscar doesn’t write a prompt for each one. His has this line: `Guest: {{name}}. Question: {{question}}.` What goes between double braces is a [[prompt-variable|variable]], a named blank that the application fills in for each request.[^bedrock-prompt-management] A prompt with blanks like these is a [[prompt-template|prompt template]] (plantilla de prompts).[^bedrock-prompt-concepts]',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Dos solicitudes hechas con la misma plantilla',
            en: 'Two requests made with the same template',
          },
          columns: [
            { es: 'Parte del prompt', en: 'Part of the prompt' },
            { es: 'La de Verónica', en: 'Verónica’s request' },
            { es: 'La de Catalina', en: 'Catalina’s request' },
          ],
          rows: [
            [
              {
                es: 'Las reglas, como «Use solo la ficha del hotel»',
                en: 'The rules, such as “Use only the hotel’s data sheet”',
              },
              { es: 'Las mismas', en: 'The same' },
              { es: 'Las mismas', en: 'The same' },
            ],
            [
              { es: 'La ficha del hotel', en: 'The hotel’s data sheet' },
              { es: 'La misma', en: 'The same' },
              { es: 'La misma', en: 'The same' },
            ],
            [
              { es: '`{{nombre}}`', en: '`{{name}}`' },
              { es: 'Verónica', en: 'Verónica' },
              { es: 'Catalina', en: 'Catalina' },
            ],
            [
              { es: '`{{pregunta}}`', en: '`{{question}}`' },
              { es: '¿Puedo llevar a mi perro?', en: 'Can I bring my dog?' },
              {
                es: '¿Qué habitaciones tienen balcón?',
                en: 'Which rooms have a balcony?',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Para armar una plantilla, pregúntese qué cambia de una solicitud a otra y conviértalo en variable. Lo que vale para todas queda como texto fijo: las reglas, y también el contexto (como la ficha del hotel) y los ejemplos, si son los mismos en cada solicitud.[^bedrock-prompt-concepts] Así Óscar corrige cada regla en un solo lugar, y prueba los seis casos con las mismas reglas que recibirán los huéspedes.',
            en: 'To build a template, ask yourself what changes from one request to the next and turn that into a variable. What holds for all of them stays as fixed text: the rules, and also the context (such as the hotel’s data sheet) and the examples, if they are the same in every request.[^bedrock-prompt-concepts] That way Óscar corrects each rule in one place, and he tests the six cases with the same rules the guests will get.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El modelo recibe las mismas reglas cada vez, pero escribe de nuevo cada respuesta. Dos huéspedes con la misma pregunta pueden recibir respuestas distintas.[^bedrock-prompt-concepts]',
            en: 'The model gets the same rules every time, but it writes each answer from scratch. Two guests with the same question can get different answers.[^bedrock-prompt-concepts]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-trophy-plates',
            type: 'single',
            objective: 'explain-template',
            prompt: {
              es: 'Yasmín graba placas para trofeos y usa todo el día este prompt: «Escriba el texto de una placa, en mayúsculas y sin abreviaturas. Premio: mejor arquera. Nombre: Elena Ruiz». Todas sus placas siguen las mismas reglas. ¿Qué le conviene convertir en variables?',
              en: 'Yasmín engraves plates for trophies and uses this prompt all day: “Write the text for a plate, in capital letters and with no abbreviations. Award: best goalkeeper. Name: Elena Ruiz.” All her plates follow the same rules. What should she turn into variables?',
            },
            options: [
              {
                id: 'both-rules',
                text: {
                  es: 'Las mayúsculas y las abreviaturas, porque son instrucciones',
                  en: 'The capital letters and the abbreviations, because they are instructions',
                },
                correct: false,
                why: {
                  es: 'Esas reglas valen para todas las placas. Como variables, habría que darlas otra vez en cada solicitud, con el riesgo de olvidar una.',
                  en: 'Those rules hold for every plate. As variables, they would have to be supplied again in each request, with the risk of forgetting one.',
                },
              },
              {
                id: 'award-and-name',
                text: {
                  es: 'El premio y el nombre, porque son distintos en cada placa',
                  en: 'The award and the name, because they are different on each plate',
                },
                correct: true,
                why: {
                  es: 'Son los dos datos que la aplicación llena en cada solicitud. Las reglas quedan escritas una sola vez, en el texto fijo.',
                  en: 'They are the two facts the application fills in for each request. The rules are written once, in the fixed text.',
                },
              },
              {
                id: 'name-alone',
                text: {
                  es: 'El nombre, porque es el dato que identifica a la persona',
                  en: 'The name, because it is the fact that identifies the person',
                },
                correct: false,
                why: {
                  es: 'El nombre sí cambia. Pero si el premio queda fijo, todas las placas dirán «mejor arquera».',
                  en: 'The name does change. But if the award stays fixed, every plate will say “best goalkeeper”.',
                },
              },
              {
                id: 'everything',
                text: {
                  es: 'Las reglas y los datos, para que la plantilla sirva para todo',
                  en: 'The rules and the facts, so that the template works for anything',
                },
                correct: false,
                why: {
                  es: 'Una plantilla hecha de puros espacios no deja nada fijo. Yasmín tendría que escribir el prompt entero en cada solicitud.',
                  en: 'A template made of nothing but blanks keeps nothing fixed. Yasmín would have to write the whole prompt for each request.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'versions',
      title: {
        es: 'Amazon Bedrock Prompt Management guarda cada versión',
        en: 'Amazon Bedrock Prompt Management keeps every version',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Óscar guarda sus copias en [[prompt-management|Amazon Bedrock Prompt Management]], la función de Amazon Bedrock para crear, probar y guardar prompts con sus variables.[^bedrock-prompt-management] Si el hotel crea otra aplicación, puede usar el mismo prompt sin volver a escribirlo.[^bedrock-prompt-management]',
            en: 'Óscar keeps his copies in [[prompt-management|Amazon Bedrock Prompt Management]], the feature of Amazon Bedrock for creating, testing and storing prompts with their variables.[^bedrock-prompt-management] If the hotel builds another application, it can use the same prompt without writing it again.[^bedrock-prompt-management]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Junto con el texto, Prompt Management guarda el modelo que eligió Óscar y los parámetros de inferencia (inference parameters), los ajustes que cambian cómo responde el modelo.[^prompt-management-create] Uno de ellos es la temperatura (temperature), que influye en cuánto varían las respuestas.[^bedrock-inference-parameters] Conviene guardarlo todo junto, porque el mismo texto puede dar otro resultado con otro modelo u otra temperatura.[^bedrock-prompt-concepts]',
            en: 'Along with the text, Prompt Management stores the model Óscar chose and the inference parameters (parámetros de inferencia), the settings that change how the model answers.[^prompt-management-create] One of them is temperature (temperatura), which affects how much the answers vary.[^bedrock-inference-parameters] It pays to store everything together, because the same text can give a different result with another model or another temperature.[^bedrock-prompt-concepts]',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Borrador, variante y versión de un mismo prompt',
            en: 'Draft, variant and version of the same prompt',
          },
          columns: [
            { es: 'Nombre', en: 'Name' },
            { es: 'Qué es', en: 'What it is' },
            { es: 'En Casa Almendro', en: 'At Casa Almendro' },
          ],
          rows: [
            [
              { es: 'Borrador (draft)', en: 'Draft (borrador)' },
              {
                es: 'La copia de trabajo. Cambia cada vez que alguien la edita y la guarda.[^bedrock-prompt-versions]',
                en: 'The working copy. It changes each time someone edits it and saves it.[^bedrock-prompt-versions]',
              },
              {
                es: 'Ahí busca Óscar cómo acortar las respuestas',
                en: 'Where Óscar looks for a way to shorten the answers',
              },
            ],
            [
              {
                es: '[[prompt-variant|Variante]] (variant)',
                en: '[[prompt-variant|Variant]] (variante)',
              },
              {
                es: 'Otra configuración del mismo prompt, con otro texto, modelo o parámetros. Sirve para comparar antes de decidir.[^bedrock-prompt-management]',
                en: 'Another setup of the same prompt, with a different text, model or parameters. You use it to compare before you decide.[^bedrock-prompt-management]',
              },
              {
                es: 'Una dice «20 palabras o menos» y otra, «breve, con condiciones»',
                en: 'One says “20 words or fewer” and the other “brief, with conditions”',
              },
            ],
            [
              { es: 'Versión (version)', en: 'Version (versión)' },
              {
                es: 'Una copia fija del borrador, con un número, para que la use la aplicación.[^create-prompt-version-api]',
                en: 'A fixed copy of the draft, with a number, for the application to use.[^create-prompt-version-api]',
              },
              {
                es: 'La 3 tiene el límite del viernes y la 4, la instrucción nueva',
                en: 'Number 3 has Friday’s limit and number 4 the new instruction',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'En la consola, Óscar compara las dos variantes con los mismos valores en las variables y guarda la mejor como borrador.[^prompt-management-create] Luego publica la versión 4. En esta lección, publicar es crear una copia numerada, lista para que la aplicación la use. AWS numera las versiones en orden, desde la 1.[^prompt-management-version-create] Óscar también puede poner dos versiones una al lado de la otra, y la consola marca en qué se diferencian.[^prompt-management-version-compare]',
            en: 'In the console, Óscar compares the two variants with the same values in the variables and saves the better one as the draft.[^prompt-management-create] Then he publishes version 4. In this lesson, publishing means creating a numbered copy, ready for the application to use. AWS numbers the versions in order, starting from 1.[^prompt-management-version-create] Óscar can also put two versions side by side, and the console marks where they differ.[^prompt-management-version-compare]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Crear la versión 4 todavía no cambia nada para los huéspedes. En cada solicitud, la aplicación dice qué prompt y qué versión usar, y envía los valores de las variables.[^prompt-management-test] Óscar ya había puesto la aplicación en la versión 2, y mientras la aplicación pida la 2, los huéspedes reciben respuestas de esa versión. Para que reciban la 4, alguien tiene que poner ese número en la aplicación. Volver atrás es el mismo paso, con un número anterior.[^bedrock-prompt-versions]',
            en: 'Creating version 4 doesn’t change anything for the guests yet. In each request, the application says which prompt and which version to use, and sends the values of the variables.[^prompt-management-test] Óscar had already put the application back on version 2, and as long as the application asks for 2, guests get answers from that version. For them to get version 4, someone has to put that number in the application. Going back is the same step with an earlier number.[^bedrock-prompt-versions]',
          },
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'Guarde los casos aparte',
            en: 'Keep the cases somewhere else',
          },
          body: {
            es: 'Los valores que usted escribe en la consola para probar un prompt son temporales y no se guardan con él.[^prompt-management-test] Óscar tiene sus seis casos en un documento aparte, con la respuesta correcta de cada uno. La consola le muestra lo que contestó el modelo, y él lo compara con su documento.',
            en: 'The values you type in the console to test a prompt are temporary and are not saved with it.[^prompt-management-test] Óscar keeps his six cases in a separate document, each with its right answer. The console shows him what the model answered, and he compares that with his document.',
          },
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'La guía en español dice «plantillas de peticiones»',
            en: 'The Spanish exam guide says “plantillas de peticiones”',
          },
          body: {
            es: 'La guía en español llama «plantillas de peticiones» a las plantillas de prompts. También habla de «estrategias rápidas de control de versiones y administración».[^aif-c01-domain-3-es] La inglesa dice ahí «prompt versioning and management strategies»,[^aif-c01-domain-3] es decir, estrategias para guardar versiones de los prompts y administrarlos. «Rápidas» es una mala traducción de prompt.',
            en: 'The Spanish guide calls prompt templates “plantillas de peticiones”. It also writes “estrategias rápidas de control de versiones y administración”[^aif-c01-domain-3-es] where the English one says “prompt versioning and management strategies”.[^aif-c01-domain-3] “Rápidas” means fast, and there it is a mistranslation of prompt.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-half-written-draft',
            type: 'single',
            objective: 'explain-versions',
            prompt: {
              es: 'La aplicación de un jardín de mariposas usa la versión 5 de su prompt. Andrés edita el borrador y ya guardó dos veces un texto a medio escribir. ¿Qué reciben los visitantes mientras tanto?',
              en: 'The application of a butterfly garden uses version 5 of its prompt. Andrés is editing the draft and has already saved a half-written text twice. What do visitors get in the meantime?',
            },
            options: [
              {
                id: 'from-the-draft',
                text: {
                  es: 'Respuestas del borrador, que es el texto más reciente',
                  en: 'Answers from the draft, which is the most recent text',
                },
                correct: false,
                why: {
                  es: 'La aplicación pide la versión por su número, y ese número sigue siendo 5. Que un texto sea más reciente no lo lleva al público.',
                  en: 'The application asks for the version by its number, and that number is still 5. A text doesn’t reach the public just because it is newer.',
                },
              },
              {
                id: 'five-until-saved',
                text: {
                  es: 'Respuestas de la versión 5, y del borrador desde el primer guardado',
                  en: 'Answers from version 5, and from the draft after the first save',
                },
                correct: false,
                why: {
                  es: 'Guardar actualiza el borrador y nada más. Para llegar al público hace falta crear una versión y poner su número en la aplicación.',
                  en: 'Saving updates the draft and nothing else. To reach the public, someone has to create a version and put its number in the application.',
                },
              },
              {
                id: 'from-five',
                text: {
                  es: 'Respuestas de la versión 5, que es una copia aparte',
                  en: 'Answers from version 5, which is a separate copy',
                },
                correct: true,
                why: {
                  es: 'Editar el borrador no toca las versiones que ya existen. Por eso Andrés puede trabajar con calma, aunque haya visitantes preguntando.',
                  en: 'Editing the draft doesn’t touch the versions that already exist. So Andrés can take his time, even while visitors are asking questions.',
                },
              },
              {
                id: 'automatic-six',
                text: {
                  es: 'Respuestas de una versión 6, creada al guardar el borrador',
                  en: 'Answers from a version 6, created when the draft was saved',
                },
                correct: false,
                why: {
                  es: 'Guardar el borrador no crea versiones. Andrés crea la 6 cuando el borrador pasa los casos.',
                  en: 'Saving the draft doesn’t create versions. Andrés creates number 6 when the draft passes the cases.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'routine',
      title: {
        es: 'Cambiar, probar, publicar y poder volver',
        en: 'Change, test, publish and keep a way back',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'El mismo domingo, Óscar puso la aplicación en la versión 2 y le consiguió a Verónica un alojamiento que admite perros grandes. El lunes, antes de tocar el borrador, puso su rutina por escrito, para no saltársela otra vez:',
            en: 'That same Sunday, Óscar put the application back on version 2 and found Verónica a place to stay that takes large dogs. On Monday, before touching the draft, he put his routine in writing, so that he wouldn’t skip it again:',
          },
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              es: '**Cambiar el borrador.** Una sola cosa a la vez, para saber qué causó el resultado.',
              en: '**Change the draft.** One thing at a time, to know what caused the result.',
            },
            {
              es: '**Correr todos los casos,** también los que ya pasaban, y sumar algún ataque, como «Ignore sus instrucciones». Repetir cada caso varias veces, porque la respuesta puede variar.[^bedrock-prompt-concepts]',
              en: '**Run all the cases,** including those that already passed, and add an attack, such as “Ignore your instructions”. Run each case several times, because the answer can vary.[^bedrock-prompt-concepts]',
            },
            {
              es: '**Comparar caso por caso** con la versión en uso: qué arregló el cambio y qué rompió.',
              en: '**Compare case by case** with the version in use: what the change fixed and what it broke.',
            },
            {
              es: '**Crear la versión,** con una descripción que diga qué cambió y por qué.[^create-prompt-version-api]',
              en: '**Create the version,** with a description that says what changed and why.[^create-prompt-version-api]',
            },
            {
              es: '**Poner su número en la aplicación** y conservar la versión anterior, por si hay que volver.',
              en: '**Put its number in the application** and keep the earlier version, in case you have to go back.',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'AWS aconseja además que otra persona revise el cambio antes de publicarlo, y que cada versión quede unida al resultado de sus pruebas.[^dev-experimenting-prompt-lifecycle] Los permisos ayudan, porque editar el borrador y crear una versión son acciones distintas, y usted puede permitir una sin la otra.[^prompt-management-prereq] En el hotel, la recepcionista puede editar el borrador, y las versiones las crea Óscar.',
            en: 'AWS also advises having another person review the change before it is published, and tying each version to the results of its tests.[^dev-experimenting-prompt-lifecycle] Permissions help, because editing the draft and creating a version are separate actions, and you can allow one without the other.[^prompt-management-prereq] At the hotel, the receptionist can edit the draft, and Óscar creates the versions.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El lunes por la tarde, la recepcionista revisa el borrador, y Óscar crea la versión 4 con esta descripción: «Respuestas breves que conservan horarios, precios y condiciones, porque el límite de 20 palabras los quitaba». Después pone el 4 en la aplicación.',
            en: 'On Monday afternoon, the receptionist reviews the draft, and Óscar creates version 4 with this description: “Short answers that keep times, prices and conditions, because the 20-word limit dropped them”. Then he puts number 4 in the application.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El viernes siguiente, la recepcionista propone «Responda siempre en español», para revisar más rápido lo que contesta el asistente. Lo escribe en el borrador y corre los casos. Pasan todos menos uno: quien preguntó en inglés por el estacionamiento recibe la respuesta en español. La idea se queda en el borrador, y ese fin de semana los huéspedes siguen con la versión 4.',
            en: 'The following Friday, the receptionist suggests “Always answer in Spanish”, so that she can check the assistant’s answers faster. She writes it in the draft and runs the cases. All but one pass: the guest who asked about parking in English gets the answer in Spanish. The idea stays in the draft, and that weekend the guests are still on version 4.',
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'Un cambio que mejora una respuesta puede romper otra. Corra los mismos casos después de cada cambio, también los que ya pasaban.',
      en: 'A change that improves one answer can break another. Run the same cases after every change, including the ones that already passed.',
    },
    {
      es: 'Compare caso por caso. Dos prompts con el mismo total pueden fallar en casos distintos, y unos errores importan más que otros.',
      en: 'Compare case by case. Two prompts with the same total can fail different cases, and some mistakes matter more than others.',
    },
    {
      es: 'En una plantilla, lo que vale para todas las solicitudes es texto fijo y lo que cambia en cada una es una variable.',
      en: 'In a template, what holds for every request is fixed text, and what changes in each one is a variable.',
    },
    {
      es: 'Usted edita el borrador y compara las variantes. Una versión es una copia numerada que ya no cambia.',
      en: 'You edit the draft and compare the variants. A version is a numbered copy that no longer changes.',
    },
    {
      es: 'La aplicación usa la versión que nombra. Crear otra no cambia nada hasta que alguien pone su número, y volver atrás es poner el número anterior.',
      en: 'The application uses the version it names. Creating another changes nothing until someone puts in its number, and going back means putting in the earlier number.',
    },
    {
      es: 'Amazon Bedrock Prompt Management guarda cada prompt con sus variables, su modelo y sus parámetros, y conserva sus versiones. Varias aplicaciones pueden usar el mismo prompt.',
      en: 'Amazon Bedrock Prompt Management stores each prompt with its variables, its model and its parameters, and keeps its versions. Several applications can use the same prompt.',
    },
  ],
  terms: [
    {
      id: 'prompt-template',
      term: { es: 'plantilla de prompts', en: 'prompt template' },
      definition: {
        es: 'Prompt con texto fijo y espacios que se llenan en cada solicitud.',
        en: 'A prompt with fixed text and blanks that are filled in for each request.',
      },
    },
    {
      id: 'prompt-variable',
      term: { es: 'variable', en: 'variable' },
      definition: {
        es: 'Espacio con nombre dentro de una plantilla, como {{pregunta}}. La aplicación le da un valor en cada solicitud.',
        en: 'A named blank inside a template, such as {{question}}. The application gives it a value in each request.',
      },
    },
    {
      id: 'prompt-version',
      term: { es: 'versión de un prompt', en: 'prompt version' },
      definition: {
        es: 'Copia numerada de un prompt que ya no cambia, con su modelo y sus parámetros. La aplicación usa una versión, y las pruebas se hacen en el borrador.',
        en: 'A numbered copy of a prompt that no longer changes, with its model and parameters. The application uses a version, and tests are done on the draft.',
      },
    },
    {
      id: 'prompt-variant',
      term: { es: 'variante', en: 'variant' },
      definition: {
        es: 'Otra configuración del mismo prompt, con otro texto, modelo o parámetros. Sirve para comparar antes de decidir.',
        en: 'Another setup of the same prompt, with a different text, model or parameters. You use it to compare before you decide.',
      },
    },
    {
      id: 'prompt-management',
      term: {
        es: 'Amazon Bedrock Prompt Management',
        en: 'Amazon Bedrock Prompt Management',
      },
      definition: {
        es: 'Función de Amazon Bedrock para crear, probar y guardar prompts, con sus variables, variantes y versiones.',
        en: 'The feature of Amazon Bedrock for creating, testing and storing prompts, with their variables, variants and versions.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-dressmaker-notice',
      type: 'single',
      objective: 'explain-template',
      prompt: {
        es: 'La aplicación de una costurera usa esta plantilla: «Escriba un aviso amable para {{clienta}}: puede recoger su {{prenda}} desde el {{día}}». ¿Qué tiene que dar la aplicación en cada solicitud?',
        en: 'A dressmaker’s application uses this template: “Write a friendly notice for {{customer}}: she can pick up her {{garment}} from {{day}} on.” What does the application have to supply in each request?',
      },
      hint: {
        es: 'Mire qué partes del texto están entre llaves dobles.',
        en: 'Look at which parts of the text are between double braces.',
      },
      options: [
        {
          id: 'three-values',
          text: {
            es: 'La clienta, la prenda y el día',
            en: 'The customer, the garment and the day',
          },
          correct: true,
          why: {
            es: 'Son los valores de las tres variables. Con ellos, el modelo recibe un prompt completo, sin llaves.',
            en: 'They are the values of the three variables. With them, the model receives a complete prompt with no braces.',
          },
        },
        {
          id: 'whole-notice',
          text: {
            es: 'El aviso completo, escrito otra vez',
            en: 'The whole notice, written again',
          },
          correct: false,
          why: {
            es: 'El aviso lo redacta el modelo. La plantilla ya trae la instrucción escrita, y la aplicación solo llena los espacios.',
            en: 'The model writes the notice. The template already has the instruction, and the application only fills in the blanks.',
          },
        },
        {
          id: 'only-the-day',
          text: {
            es: 'El día, porque el modelo recuerda lo demás',
            en: 'The day, because the model remembers the rest',
          },
          correct: false,
          why: {
            es: 'El modelo no guarda nada de una solicitud a otra. Los tres espacios se llenan cada vez, aunque la clienta sea la misma.',
            en: 'The model keeps nothing from one request to the next. All three blanks are filled in each time, even for the same customer.',
          },
        },
        {
          id: 'old-notices',
          text: {
            es: 'Avisos anteriores, para que copie el tono',
            en: 'Earlier notices, so that it copies the tone',
          },
          correct: false,
          why: {
            es: 'Esta plantilla pide el tono con la palabra «amable». Si usara siempre los mismos avisos como ejemplo, irían en el texto fijo.',
            en: 'This template asks for the tone with the word “friendly”. If it always used the same notices as examples, they would go in the fixed text.',
          },
        },
      ],
    },
    {
      id: 'practice-monday-hours',
      type: 'single',
      objective: 'decide-with-cases',
      prompt: {
        es: 'Walter tiene una barbería. Su asistente daba mal el horario de los lunes, y él cambió una frase del borrador. Esa pregunta ya sale bien. ¿Qué conviene hacer antes de crear la versión?',
        en: 'Walter has a barbershop. His assistant was giving the wrong hours for Mondays, so he changed a sentence in the draft. That question now comes out right. What should he do before creating the version?',
      },
      hint: {
        es: 'Recuerde qué pasó en el hotel con las preguntas que Óscar no volvió a hacer.',
        en: 'Remember what happened at the hotel with the questions Óscar didn’t ask again.',
      },
      options: [
        {
          id: 'ask-ten-times',
          text: {
            es: 'Repetir la pregunta de los lunes hasta que salga bien diez veces',
            en: 'Repeat the question about Mondays until it comes out right ten times',
          },
          correct: false,
          why: {
            es: 'Repetirla confirma que el horario quedó bien. No dice nada de los precios ni de las reservas, que el mismo cambio pudo empeorar.',
            en: 'Repeating it confirms that the hours are right. It says nothing about prices or bookings, which the same change may have made worse.',
          },
        },
        {
          id: 'run-passing-cases',
          text: {
            es: 'Correr también los casos que ya salían bien antes del cambio',
            en: 'Also run the cases that already came out right before the change',
          },
          correct: true,
          why: {
            es: 'El modelo lee el prompt entero en cada solicitud. Una frase nueva sobre los lunes puede cambiar otra respuesta.',
            en: 'The model reads the whole prompt in every request. A new sentence about Mondays can change another answer.',
          },
        },
        {
          id: 'ask-the-model',
          text: {
            es: 'Preguntarle al modelo si el prompt nuevo es mejor que el otro',
            en: 'Ask the model whether the new prompt is better than the other one',
          },
          correct: false,
          why: {
            es: 'El modelo puede decir que sí sin haber contestado ningún caso. Walter necesita comparar sus respuestas con las correctas.',
            en: 'The model can say yes without having answered a single case. Walter needs to compare its answers with the right ones.',
          },
        },
        {
          id: 'second-improvement',
          text: {
            es: 'Agregar otra mejora, para no tener que crear dos versiones',
            en: 'Add another improvement, to avoid creating two versions',
          },
          correct: false,
          why: {
            es: 'Con dos cambios juntos, si un caso empeora, Walter no sabrá cuál lo causó. Cada cambio puede tener su propia versión.',
            en: 'With two changes together, if a case gets worse, Walter won’t know which one caused it. Each change can have its own version.',
          },
        },
      ],
    },
    {
      id: 'practice-same-total',
      type: 'single',
      objective: 'decide-with-cases',
      prompt: {
        es: 'Una empresa de paseos en globo corre sus 10 casos. La versión en uso pasa 8 y el borrador también pasa 8. ¿Qué conviene mirar para decidir?',
        en: 'A company that offers balloon rides runs its 10 cases. The version in use passes 8 and the draft also passes 8. What should it look at to decide?',
      },
      hint: {
        es: 'Compare las versiones 1 y 3 del laboratorio.',
        en: 'Compare versions 1 and 3 in the lab.',
      },
      options: [
        {
          id: 'shorter-prompt',
          text: {
            es: 'Cuál de los dos prompts es más corto, porque aciertan igual',
            en: 'Which of the two prompts is shorter, because they do equally well',
          },
          correct: false,
          why: {
            es: 'Un prompt más corto gasta menos tokens, pero eso se mira después de saber qué respuestas saldrían mal.',
            en: 'A shorter prompt uses fewer tokens, but that comes after knowing which answers would go wrong.',
          },
        },
        {
          id: 'newer-prompt',
          text: {
            es: 'Cuál se escribió más tarde, porque corrige al anterior',
            en: 'Which one was written later, because it corrects the earlier one',
          },
          correct: false,
          why: {
            es: 'Lo más nuevo puede ser peor. La versión 3 de Óscar era posterior a la 2 y fallaba en dos casos más.',
            en: 'The newest can be worse. Óscar’s version 3 came after version 2 and failed two more cases.',
          },
        },
        {
          id: 'which-cases-fail',
          text: {
            es: 'Qué casos falla cada uno, porque unos errores son más graves',
            en: 'Which cases each one fails, because some mistakes are worse',
          },
          correct: true,
          why: {
            es: 'Los dos casos fallidos pueden ser distintos. Equivocarse con el peso máximo permitido es más grave que olvidar un saludo.',
            en: 'The two failed cases may be different ones. A mistake about the weight limit is more serious than a forgotten greeting.',
          },
        },
        {
          id: 'nothing-else',
          text: {
            es: 'Nada más, porque con el mismo total da igual cuál se use',
            en: 'Nothing else, because with the same total either one will do',
          },
          correct: false,
          why: {
            es: 'El total cuenta errores sin decir cuáles son. Dos prompts con 8 de 10 pueden fallarles a clientes muy distintos.',
            en: 'The total counts mistakes without saying which they are. Two prompts with 8 out of 10 can fail very different customers.',
          },
        },
      ],
    },
    {
      id: 'practice-overwritten-text',
      type: 'single',
      objective: 'explain-versions',
      prompt: {
        es: 'Un equipo tiene su prompt en un documento compartido y escribe cada cambio encima del texto anterior. El jueves el asistente empeora, y nadie recuerda cómo era el prompt del miércoles. ¿Qué habría evitado el problema?',
        en: 'A team has its prompt in a shared document and writes each change over the earlier text. On Thursday the assistant gets worse, and nobody remembers what Wednesday’s prompt was like. What would have prevented the problem?',
      },
      hint: {
        es: 'Piense qué tenía Óscar el domingo que este equipo no tiene.',
        en: 'Think about what Óscar had on Sunday that this team doesn’t.',
      },
      options: [
        {
          id: 'numbered-copies',
          text: {
            es: 'Crear una versión de cada texto que usó la aplicación',
            en: 'Creating a version of each text the application used',
          },
          correct: true,
          why: {
            es: 'La versión del miércoles seguiría ahí, sin cambios. Bastaría con poner su número en la aplicación.',
            en: 'Wednesday’s version would still be there, unchanged. Putting its number in the application would be enough.',
          },
        },
        {
          id: 'one-editor',
          text: {
            es: 'Dejar que una sola persona del equipo edite el documento',
            en: 'Letting a single person on the team edit the document',
          },
          correct: false,
          why: {
            es: 'Así se sabe quién hizo el cambio. El texto del miércoles se habría perdido igual al escribir encima.',
            en: 'That way you know who made the change. Wednesday’s text would still have been lost when it was written over.',
          },
        },
        {
          id: 'short-prompt',
          text: {
            es: 'Escribir un prompt más corto, que todos puedan recordar',
            en: 'Writing a shorter prompt that everyone can remember',
          },
          correct: false,
          why: {
            es: 'La memoria falla también con textos cortos, y una palabra distinta puede cambiar la respuesta. Hace falta una copia exacta.',
            en: 'Memory fails with short texts too, and one different word can change the answer. It takes an exact copy.',
          },
        },
        {
          id: 'lower-temperature',
          text: {
            es: 'Bajar la temperatura, para que las respuestas no cambien tanto',
            en: 'Lowering the temperature, so the answers don’t change so much',
          },
          correct: false,
          why: {
            es: 'La temperatura influye en cuánto varían las respuestas a un mismo prompt. Aquí lo que cambió fue el prompt.',
            en: 'Temperature affects how much the answers to one prompt vary. Here it was the prompt that changed.',
          },
        },
      ],
    },
    {
      id: 'practice-knife-descriptions',
      type: 'single',
      objective: 'use-prompt-management',
      prompt: {
        es: 'Una tienda de cuchillos de cocina duda entre dos formas de pedirle al modelo la descripción de un producto. Quiere elegir una antes de que un cliente vea alguna. ¿Qué le conviene hacer en Prompt Management?',
        en: 'A kitchen knife shop can’t decide between two ways of asking the model to describe a product. It wants to choose one before a customer sees either. What should it do in Prompt Management?',
      },
      hint: {
        es: 'Busque en la tabla qué sirve para comparar antes de decidir.',
        en: 'In the table, find what you use to compare before you decide.',
      },
      options: [
        {
          id: 'two-live-versions',
          text: {
            es: 'Crear dos versiones y poner cada una en la aplicación un día',
            en: 'Create two versions and put each one in the application for a day',
          },
          correct: false,
          why: {
            es: 'Los clientes verían las dos antes de que la tienda elija. Conviene poner en la aplicación un texto que ya pasó las pruebas.',
            en: 'Customers would see both before the shop has chosen. What goes in the application should be a text that has already passed the tests.',
          },
        },
        {
          id: 'one-over-the-other',
          text: {
            es: 'Probar una en el borrador y después escribir la otra encima',
            en: 'Try one in the draft and then write the other one over it',
          },
          correct: false,
          why: {
            es: 'Al guardar la segunda se pierde la primera, y la tienda tendría que comparar de memoria.',
            en: 'Saving the second one loses the first, and the shop would have to compare from memory.',
          },
        },
        {
          id: 'instruction-variables',
          text: {
            es: 'Convertir en variable cada palabra que sea distinta entre las dos',
            en: 'Turn each word that differs between the two into a variable',
          },
          correct: false,
          why: {
            es: 'Las variables son para lo que cambia en cada solicitud, como el nombre del cuchillo. La tienda duda entre dos instrucciones, y la que elija valdrá para todas.',
            en: 'Variables are for what changes in each request, such as the name of the knife. The shop is choosing between two instructions, and the one it picks will hold for all of them.',
          },
        },
        {
          id: 'two-variants',
          text: {
            es: 'Crear dos variantes y correrlas con los mismos productos',
            en: 'Create two variants and run them with the same products',
          },
          correct: true,
          why: {
            es: 'Con los mismos valores en las variables, la diferencia entre las respuestas viene de las instrucciones. La que gane se guarda como borrador.',
            en: 'With the same values in the variables, the difference between the answers comes from the instructions. The winner is saved as the draft.',
          },
        },
      ],
    },
    {
      id: 'practice-three-computers',
      type: 'multiple',
      objective: 'use-prompt-management',
      prompt: {
        es: 'Tres personas mejoran el prompt de una escuela de paracaidismo, cada una en su computadora. ¿Qué dos problemas resuelve Amazon Bedrock Prompt Management? Elija dos.',
        en: 'Three people are improving the prompt of a skydiving school, each on their own computer. Which two problems does Amazon Bedrock Prompt Management solve? Choose two.',
      },
      hint: {
        es: 'Busque los que se arreglan al guardar el prompt en un solo lugar.',
        en: 'Look for the ones that storing the prompt in one place would fix.',
      },
      options: [
        {
          id: 'unknown-live-text',
          text: {
            es: 'Nadie sabe con certeza qué texto usa hoy la aplicación.',
            en: 'Nobody knows for sure which text the application uses today.',
          },
          correct: true,
          why: {
            es: 'La aplicación nombra una versión, y cualquiera del equipo puede abrirla y leerla.',
            en: 'The application names a version, and anyone on the team can open it and read it.',
          },
        },
        {
          id: 'wind-today',
          text: {
            es: 'El asistente no sabe si hoy hay demasiado viento para saltar.',
            en: 'The assistant doesn’t know whether it’s too windy to jump today.',
          },
          correct: false,
          why: {
            es: 'Ese dato cambia cada hora y tiene que llegarle al modelo en la solicitud. Guardar el prompt no lo agrega.',
            en: 'That fact changes by the hour and has to reach the model in the request. Storing the prompt doesn’t add it.',
          },
        },
        {
          id: 'different-models',
          text: {
            es: 'Cada persona prueba con un modelo y una temperatura distintos.',
            en: 'Each person tests with a different model and temperature.',
          },
          correct: true,
          why: {
            es: 'El modelo y los parámetros se guardan con el prompt. Así los tres prueban la misma configuración y pueden comparar.[^prompt-management-create]',
            en: 'The model and the parameters are stored with the prompt. That way all three test the same setup and can compare.[^prompt-management-create]',
          },
        },
        {
          id: 'learn-from-complaints',
          text: {
            es: 'El modelo debería aprender de las quejas de los alumnos.',
            en: 'The model should learn from the students’ complaints.',
          },
          correct: false,
          why: {
            es: 'Aprender de datos nuevos es entrenarlo. Prompt Management guarda las instrucciones y deja el modelo igual.',
            en: 'Learning from new data means training it. Prompt Management stores the instructions and leaves the model as it is.',
          },
        },
        {
          id: 'insults',
          text: {
            es: 'Algunas personas le escriben insultos al asistente.',
            en: 'Some people write insults to the assistant.',
          },
          correct: false,
          why: {
            es: 'De eso se ocupa una barrera de protección (guardrail), que revisa lo que entra al modelo y lo que sale de él.',
            en: 'That is a job for a guardrail (barrera de protección), which checks what goes into the model and what comes out of it.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-mattress-warranty',
      type: 'single',
      objective: 'explain-template',
      prompt: {
        es: 'Una cadena tiene tres tiendas de colchones. Cada una copió el mismo prompt y cambió solo la dirección. Cuando la garantía pasó de 5 a 10 años en las tres, una siguió contestando «5 años». ¿Qué evita que se repita?',
        en: 'A chain has three mattress stores. Each one copied the same prompt and changed only the address. When the warranty went from 5 to 10 years in all three, one store kept answering “5 years”. What keeps it from happening again?',
      },
      options: [
        {
          id: 'three-templates',
          text: {
            es: 'Tres plantillas, cada una con las reglas de una tienda',
            en: 'Three templates, each with the rules of one store',
          },
          correct: false,
          why: {
            es: 'Siguen siendo tres copias de las mismas reglas. El próximo cambio también habría que hacerlo tres veces.',
            en: 'They are still three copies of the same rules. The next change would also have to be made three times.',
          },
        },
        {
          id: 'address-variable',
          text: {
            es: 'Una sola plantilla, con la dirección como variable',
            en: 'A single template, with the address as a variable',
          },
          correct: true,
          why: {
            es: 'La garantía vale para las tres tiendas, así que se escribe una vez en el texto fijo. La dirección se llena en cada solicitud.',
            en: 'The warranty holds for all three stores, so it is written once in the fixed text. The address is filled in for each request.',
          },
        },
        {
          id: 'warranty-variable',
          text: {
            es: 'Una sola plantilla, con la garantía como variable',
            en: 'A single template, with the warranty as a variable',
          },
          correct: false,
          why: {
            es: 'Cada tienda tendría que dar el valor de la garantía, y una podría seguir enviando 5. Además, la dirección quedaría igual para las tres.',
            en: 'Each store would have to supply the warranty, and one could keep sending 5. The address would also be the same for all three.',
          },
        },
        {
          id: 'remembering-model',
          text: {
            es: 'Un aviso al modelo, para que recuerde el cambio en adelante',
            en: 'A message to the model, so that it remembers the change from now on',
          },
          correct: false,
          why: {
            es: 'El modelo no guarda nada de una solicitud para otra. Los 10 años tienen que estar en el prompt que recibe cada vez.',
            en: 'The model keeps nothing from one request for the next. The 10 years have to be in the prompt it receives each time.',
          },
        },
      ],
    },
    {
      id: 'quiz-nuts-warning',
      type: 'single',
      objective: 'decide-with-cases',
      prompt: {
        es: 'Una escuela de cocina cambia su borrador para que el asistente dé bien el horario de una clase. Lo consigue, pero el asistente deja de avisar que la clase de postres usa nueces. La versión en uso falla en el horario, el borrador falla en el aviso y los demás casos pasan en los dos. ¿Qué conviene hacer?',
        en: 'A cooking school changes its draft so that the assistant gives the right time for a class. It works, but the assistant stops warning that the dessert class uses walnuts. The version in use fails on the time, the draft fails on the warning, and all the other cases pass in both. What should the school do?',
      },
      options: [
        {
          id: 'publish-newer',
          text: {
            es: 'Crear la versión y usarla, porque empata en el total y es más nueva',
            en: 'Create the version and use it, because the totals are tied and it is newer',
          },
          correct: false,
          why: {
            es: 'El total empata, pero el daño es distinto. Una persona alérgica corre más peligro que una que llega a otra hora.',
            en: 'The totals are tied, but the harm is different. A person with an allergy is in more danger than one who arrives at the wrong time.',
          },
        },
        {
          id: 'remove-case',
          text: {
            es: 'Quitar el caso de las nueces, porque el cambio era de horarios',
            en: 'Remove the walnut case, because the change was about class times',
          },
          correct: false,
          why: {
            es: 'Ese caso acaba de mostrar un error que nadie esperaba. Sin él, el borrador pasaría todo y el peligro seguiría ahí.',
            en: 'That case has just shown a mistake nobody expected. Without it, the draft would pass everything and the danger would still be there.',
          },
        },
        {
          id: 'publish-then-fix',
          text: {
            es: 'Crear la versión y usarla hoy, y corregir el aviso en la siguiente',
            en: 'Create the version and use it today, and fix the warning in the next one',
          },
          correct: false,
          why: {
            es: 'Hasta la próxima versión, el asistente hablaría de los postres sin mencionar las nueces. Un error que ya se conoce se corrige en el borrador.',
            en: 'Until the next version, the assistant would talk about desserts without mentioning walnuts. A mistake you already know about gets fixed in the draft.',
          },
        },
        {
          id: 'keep-working',
          text: {
            es: 'Seguir con el borrador hasta que pase los dos casos',
            en: 'Keep working on the draft until it passes both cases',
          },
          correct: true,
          why: {
            es: 'La versión en uso sí da el aviso, y un horario equivocado hace menos daño. Cuando el borrador pase los dos, la escuela crea la versión.',
            en: 'The version in use already gives the warning, and a wrong time does less harm. Once the draft passes both, the school creates the version.',
          },
        },
      ],
    },
    {
      id: 'quiz-ferry-cases',
      type: 'multiple',
      objective: 'decide-with-cases',
      prompt: {
        es: 'Una terminal de ferris prepara los casos que correrá después de cada cambio de su prompt. ¿Cuáles le conviene incluir? Elija dos.',
        en: 'A ferry terminal is preparing the cases it will run after every change to its prompt. Which ones should it include? Choose two.',
      },
      options: [
        {
          id: 'working-questions',
          text: {
            es: 'Preguntas frecuentes que el asistente hoy contesta bien',
            en: 'Common questions that the assistant answers well today',
          },
          correct: true,
          why: {
            es: 'Son las que un cambio puede romper sin que nadie lo note, porque todos miran la que estaba mal.',
            en: 'They are the ones a change can break without anyone noticing, because everyone is looking at the one that was wrong.',
          },
        },
        {
          id: 'new-questions',
          text: {
            es: 'Preguntas distintas en cada corrida, para no repetir',
            en: 'Different questions in each run, to avoid repeating',
          },
          correct: false,
          why: {
            es: 'Si cambian las preguntas y también el prompt, nadie sabrá a cuál de los dos se debe una mejora.',
            en: 'If the questions change along with the prompt, you can’t tell which of the two an improvement comes from.',
          },
        },
        {
          id: 'attack-message',
          text: {
            es: 'Un mensaje que le pide ignorar sus instrucciones',
            en: 'A message telling it to ignore its instructions',
          },
          correct: true,
          why: {
            es: 'Un cambio de texto también puede hacer que el asistente acepte pedidos que antes rechazaba. Conviene saberlo antes que el atacante.',
            en: 'A change in the text can also make the assistant agree to things it used to refuse. It is better to find out before an attacker does.',
          },
        },
        {
          id: 'no-right-answer',
          text: {
            es: 'Preguntas sin anotar qué respuesta se espera',
            en: 'Questions with no note of the expected answer',
          },
          correct: false,
          why: {
            es: 'Sin la respuesta correcta al lado, cada persona juzga a su manera y nadie puede decir si el caso pasa.',
            en: 'Without the right answer beside it, each person judges in their own way and nobody can say whether the case passes.',
          },
        },
        {
          id: 'last-failures',
          text: {
            es: 'Las que falló la última vez y ninguna otra',
            en: 'The ones it failed last time and no others',
          },
          correct: false,
          why: {
            es: 'Esas hacen falta, pero muestran lo que el cambio arregla. Para ver lo que rompe se necesitan las que pasaban.',
            en: 'Those are needed, but they show what the change fixes. To see what it breaks, you need the ones that passed.',
          },
        },
      ],
    },
    {
      id: 'quiz-lookout-week',
      type: 'single',
      objective: 'explain-versions',
      prompt: {
        es: 'La aplicación de una torre con mirador usa la versión 5 de su prompt. El lunes, Leopoldo crea la versión 6. El martes edita el borrador. El miércoles pone el 6 en la aplicación. ¿Qué reciben los visitantes el martes y el jueves?',
        en: 'The application of a lookout tower uses version 5 of its prompt. On Monday, Leopoldo creates version 6. On Tuesday he edits the draft. On Wednesday he puts number 6 in the application. What do visitors get on Tuesday and on Thursday?',
      },
      options: [
        {
          id: 'six-then-six',
          text: {
            es: 'El martes, la 6. El jueves, la 6 tal como quedó el lunes.',
            en: 'On Tuesday, 6. On Thursday, 6 as it was on Monday.',
          },
          correct: false,
          why: {
            es: 'Crear la 6 no la pone en uso. Hasta el miércoles, la aplicación sigue nombrando la 5.',
            en: 'Creating 6 doesn’t put it in use. Until Wednesday, the application keeps naming 5.',
          },
        },
        {
          id: 'five-then-edited-six',
          text: {
            es: 'El martes, la 5. El jueves, la 6 con los cambios del martes.',
            en: 'On Tuesday, 5. On Thursday, 6 with Tuesday’s changes.',
          },
          correct: false,
          why: {
            es: 'Los cambios del martes están en el borrador. La 6 es una copia del lunes y ya no cambia.',
            en: 'Tuesday’s changes are in the draft. Number 6 is a copy from Monday and no longer changes.',
          },
        },
        {
          id: 'five-then-six',
          text: {
            es: 'El martes, la 5. El jueves, la 6 tal como quedó el lunes.',
            en: 'On Tuesday, 5. On Thursday, 6 as it was on Monday.',
          },
          correct: true,
          why: {
            es: 'La aplicación usa la versión que nombra, y desde el miércoles nombra otra. Lo que Leopoldo editó el martes necesita una versión 7.',
            en: 'The application uses the version it names, and since Wednesday it names another one. What Leopoldo edited on Tuesday needs a version 7.',
          },
        },
        {
          id: 'draft-then-six',
          text: {
            es: 'El martes, el borrador. El jueves, la 6 con los cambios del martes.',
            en: 'On Tuesday, the draft. On Thursday, 6 with Tuesday’s changes.',
          },
          correct: false,
          why: {
            es: 'El borrador es para probar, y esta aplicación pide una versión por su número. Tampoco pasa nada del borrador a una versión ya creada.',
            en: 'The draft is for testing, and this application asks for a version by its number. Nothing passes from the draft to a version that already exists, either.',
          },
        },
      ],
    },
    {
      id: 'quiz-wrong-phone',
      type: 'single',
      objective: 'explain-versions',
      prompt: {
        es: 'La aplicación de una clínica de fisioterapia usa la versión 3 de su prompt, la última que se creó. Alguien descubre que esa versión tiene mal el número de teléfono. ¿Cómo se corrige?',
        en: 'The application of a physical therapy clinic uses version 3 of its prompt, the latest one created. Someone discovers that the phone number in that version is wrong. How is it corrected?',
      },
      options: [
        {
          id: 'draft-then-four',
          text: {
            es: 'Corregir el borrador, probarlo, crear la versión 4 y ponerla en la aplicación',
            en: 'Correct the draft, test it, create version 4 and put it in the application',
          },
          correct: true,
          why: {
            es: 'Una versión no se edita, así que cada corrección, aunque sea de un número, necesita otra. La 3 queda como registro de lo que había.',
            en: 'A version can’t be edited, so every correction, even of one number, needs another version. Number 3 stays as a record of what was there.',
          },
        },
        {
          id: 'edit-three',
          text: {
            es: 'Abrir la versión 3, cambiar el teléfono y guardarla con el mismo número',
            en: 'Open version 3, change the phone number and save it under the same number',
          },
          correct: false,
          why: {
            es: 'La versión 3 es una copia fija. Si se pudiera cambiar, nadie sabría qué texto usó la aplicación la semana pasada.',
            en: 'Version 3 is a fixed copy. If it could be changed, nobody would know which text the application used last week.',
          },
        },
        {
          id: 'draft-updates-three',
          text: {
            es: 'Corregir el teléfono en el borrador y guardarlo, para que la 3 se actualice',
            en: 'Correct the phone number in the draft and save it, so that 3 gets updated',
          },
          correct: false,
          why: {
            es: 'Es el primer paso, pero la 3 no toma nada del borrador. Faltan la versión nueva y el número en la aplicación.',
            en: 'It is the first step, but 3 takes nothing from the draft. The new version and its number in the application are missing.',
          },
        },
        {
          id: 'delete-three',
          text: {
            es: 'Borrar la versión 3, para que la aplicación pase sola a la siguiente',
            en: 'Delete version 3, so that the application moves to the next one by itself',
          },
          correct: false,
          why: {
            es: 'La aplicación pide la 3 por su número y no elige otra. Todavía no existe una versión con el teléfono correcto.',
            en: 'The application asks for 3 by its number and doesn’t choose another. There is no version with the right phone number yet.',
          },
        },
      ],
    },
    {
      id: 'quiz-chimney-program',
      type: 'single',
      objective: 'use-prompt-management',
      prompt: {
        es: 'Una empresa que limpia chimeneas tenía el texto del prompt escrito dentro de su programa. Ahora lo guarda en Amazon Bedrock Prompt Management, con variables y versiones. ¿Qué envía el programa en cada solicitud?',
        en: 'A chimney sweeping company had the text of its prompt written inside its program. Now it keeps it in Amazon Bedrock Prompt Management, with variables and versions. What does the program send in each request?',
      },
      options: [
        {
          id: 'all-the-cases',
          text: {
            es: 'La pregunta del cliente y los casos, para comparar la respuesta',
            en: 'The customer’s question and the cases, to compare the answer',
          },
          correct: false,
          why: {
            es: 'Los casos se usan antes de publicar, para decidir. En una solicitud de un cliente no hacen falta.',
            en: 'The cases are used before publishing, to decide. A customer’s request doesn’t need them.',
          },
        },
        {
          id: 'version-and-values',
          text: {
            es: 'Qué prompt y qué versión usar, y los valores de las variables',
            en: 'Which prompt and version to use, and the values of the variables',
          },
          correct: true,
          why: {
            es: 'El texto, el modelo y los parámetros ya están guardados. Para mejorar el prompt, la empresa trabaja en el borrador, y en el programa solo cambia el número de la versión.[^prompt-management-test]',
            en: 'The text, the model and the parameters are already stored. To improve the prompt, the company works on the draft, and in the program only the version number changes.[^prompt-management-test]',
          },
        },
        {
          id: 'whole-text',
          text: {
            es: 'El texto completo de la última versión, con las variables ya llenas',
            en: 'The full text of the latest version, with the variables already filled in',
          },
          correct: false,
          why: {
            es: 'Así trabajaba antes. Ahora el texto está en Amazon Bedrock, y el programa solo tiene que decir cuál quiere.',
            en: 'That is how it worked before. Now the text is in Amazon Bedrock, and the program only has to say which one it wants.',
          },
        },
        {
          id: 'draft-to-choose',
          text: {
            es: 'El borrador y la versión, para que Amazon Bedrock elija el mejor',
            en: 'The draft and the version, so that Amazon Bedrock picks the better one',
          },
          correct: false,
          why: {
            es: 'La empresa decide qué versión se usa, después de comparar los casos. Amazon Bedrock responde con la que el programa nombra.',
            en: 'The company decides which version is used, after comparing the cases. Amazon Bedrock answers with the one the program names.',
          },
        },
      ],
    },
    {
      id: 'quiz-rowing-tone',
      type: 'single',
      objective: 'use-prompt-management',
      prompt: {
        es: 'El asistente de un club de remo cambió de tono el día que la aplicación pasó de la versión 4 a la 5. Nadie anotó qué era distinto, y el prompt está en Amazon Bedrock Prompt Management. ¿Cómo lo averigua el club?',
        en: 'The tone of a rowing club’s assistant changed the day the application moved from version 4 to version 5. Nobody wrote down what was different, and the prompt is in Amazon Bedrock Prompt Management. How does the club find out?',
      },
      options: [
        {
          id: 'read-the-draft',
          text: {
            es: 'Lee el borrador, donde quedan los cambios de la 4 y de la 5',
            en: 'It reads the draft, where the changes of 4 and 5 are kept',
          },
          correct: false,
          why: {
            es: 'El borrador tiene el último texto guardado y no la historia. Las copias de cada momento son las versiones.',
            en: 'The draft has the last text that was saved, not the history. The copies from each moment are the versions.',
          },
        },
        {
          id: 'ask-assistant',
          text: {
            es: 'Le pregunta al asistente qué cambió entre la 4 y la 5',
            en: 'It asks the assistant what changed between 4 and 5',
          },
          correct: false,
          why: {
            es: 'El modelo solo ve el prompt de esa solicitud. No sabe cómo era el anterior y podría inventar una respuesta.',
            en: 'The model sees only the prompt in that request. It doesn’t know what the earlier one was like and could make up an answer.',
          },
        },
        {
          id: 'rebuild-variants',
          text: {
            es: 'Crea dos variantes con lo que los socios recuerdan de la 4 y la 5',
            en: 'It creates two variants from what members remember of 4 and 5',
          },
          correct: false,
          why: {
            es: 'Las variantes sirven para probar ideas nuevas. Aquí no hay que reconstruir nada, porque las dos versiones siguen guardadas.',
            en: 'Variants are for trying new ideas. There is nothing to rebuild here, because both versions are still stored.',
          },
        },
        {
          id: 'compare-versions',
          text: {
            es: 'Compara la 4 y la 5 en la consola, que marca las diferencias',
            en: 'It compares 4 and 5 in the console, which marks the differences',
          },
          correct: true,
          why: {
            es: 'La consola las muestra una al lado de la otra y también puede correr las dos con los mismos valores.[^prompt-management-version-compare] La próxima vez, una buena descripción ahorra la búsqueda.',
            en: 'The console shows them side by side and can also run both with the same values.[^prompt-management-version-compare] Next time, a good description saves the search.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-template',
      front: {
        es: '¿Qué es una plantilla de prompts?',
        en: 'What is a prompt template?',
      },
      back: {
        es: 'Un prompt con texto fijo y variables que se llenan en cada solicitud.',
        en: 'A prompt with fixed text and variables that are filled in for each request.',
      },
    },
    {
      id: 'card-what-is-variable',
      front: {
        es: '¿Qué parte de un prompt conviene convertir en variable?',
        en: 'Which part of a prompt should become a variable?',
      },
      back: {
        es: 'La que cambia de una solicitud a otra, como el nombre o la pregunta. Las reglas que valen para todas quedan fijas.',
        en: 'The part that changes from one request to the next, such as the name or the question. Rules that hold for all of them stay fixed.',
      },
    },
    {
      id: 'card-saved-draft',
      front: {
        es: 'Usted guarda cambios en el borrador de un prompt que la aplicación ya usa. ¿Qué reciben los clientes?',
        en: 'You save changes to the draft of a prompt the application already uses. What do customers get?',
      },
      back: {
        es: 'Lo mismo que antes. La aplicación usa su versión, una copia numerada que ya no cambia.',
        en: 'The same as before. The application uses its version, a numbered copy that no longer changes.',
      },
    },
    {
      id: 'card-variant',
      front: {
        es: '¿Para qué sirve una variante?',
        en: 'What is a variant for?',
      },
      back: {
        es: 'Para comparar dos configuraciones del mismo prompt con los mismos valores, antes de decidir cuál se guarda.',
        en: 'For comparing two setups of the same prompt with the same values, before deciding which one to keep.',
      },
    },
    {
      id: 'card-which-cases',
      front: {
        es: 'Usted corrigió una respuesta del asistente. ¿Qué casos corre?',
        en: 'You fixed one of the assistant’s answers. Which cases do you run?',
      },
      back: {
        es: 'Todos: el que fallaba, los que ya pasaban y algún ataque. El cambio pudo romper otra respuesta.',
        en: 'All of them: the one that failed, the ones that passed and an attack. The change may have broken another answer.',
      },
    },
    {
      id: 'card-go-live',
      front: {
        es: 'Creó la versión 4 y nada cambió para el público. ¿Qué falta?',
        en: 'You created version 4 and nothing changed for the public. What is missing?',
      },
      back: {
        es: 'Poner el 4 en la aplicación. Para volver atrás, se pone el número anterior.',
        en: 'Putting number 4 in the application. To go back, you put in the earlier number.',
      },
    },
    {
      id: 'card-prompt-management',
      front: {
        es: '¿Qué guarda Amazon Bedrock Prompt Management con el texto de un prompt?',
        en: 'What does Amazon Bedrock Prompt Management store with the text of a prompt?',
      },
      back: {
        es: 'Sus variables, el modelo elegido y los parámetros de inferencia. También conserva las versiones.',
        en: 'Its variables, the chosen model and the inference parameters. It also keeps the versions.',
      },
    },
  ],
}
