import type { Lesson } from '@/lib/content/schema'

export const REFINING_WITH_EXAMPLES: Lesson = {
  id: 'refining-with-examples',
  title: {
    es: 'Un ejemplo aclara lo que una descripción deja abierto',
    en: 'An example settles what a description leaves open',
  },
  summary: {
    es: 'Acompañe a Amalia, que tiene que llevar diez años de donaciones a una base de datos. Al terminar sabrá cuándo dar ejemplos, cuándo pedir las pruebas antes que el código, cuándo dejar que Claude pregunte y qué problemas van juntos en un mensaje.',
    en: 'Follow Amalia as she moves ten years of donations into a database. By the end you’ll know when to give examples, when to ask for tests before the code, when to let Claude ask the questions, and which problems belong in the same message.',
  },
  minutes: 30,
  reviewed: '2026-12-16',
  objectives: [
    {
      id: 'show-with-examples',
      text: {
        es: 'Aclarar con dos o tres ejemplos de entrada y salida una transformación que Claude interpreta de varias maneras.',
        en: 'Use two or three input/output examples to settle a transformation that Claude reads in more than one way.',
      },
      tasks: ['3.5'],
      sections: ['two-readings', 'show-the-output'],
    },
    {
      id: 'fix-edge-cases',
      text: {
        es: 'Corregir un caso límite, como un valor nulo, con un caso que diga qué entra y qué debe salir.',
        en: 'Fix an edge case, such as a null value, with a case that says what goes in and what should come out.',
      },
      tasks: ['3.5'],
      sections: ['two-readings', 'tests-first'],
    },
    {
      id: 'iterate-with-tests',
      text: {
        es: 'Pedir las pruebas antes que el código y mejorar el resultado compartiendo los fallos.',
        en: 'Ask for the tests before the code, and improve the result by sharing the failures.',
      },
      tasks: ['3.5'],
      sections: ['tests-first'],
    },
    {
      id: 'ask-for-interview',
      text: {
        es: 'Reconocer cuándo conviene que Claude haga preguntas antes de escribir código.',
        en: 'Recognize when Claude should ask questions before it writes any code.',
      },
      tasks: ['3.5'],
      sections: ['let-claude-ask'],
    },
    {
      id: 'group-the-fixes',
      text: {
        es: 'Decidir qué problemas van juntos en un mensaje y cuáles se arreglan uno tras otro.',
        en: 'Decide which problems go together in one message and which to fix one after another.',
      },
      tasks: ['3.5'],
      sections: ['together-or-apart'],
    },
  ],
  sections: [
    {
      id: 'two-readings',
      title: {
        es: 'La misma descripción dio dos resultados',
        en: 'The same description gave two results',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Amalia trabaja en una fundación que da becas. Diez años de donaciones están en hojas de cálculo que llenaron muchas personas, cada una a su manera, y ella tiene que pasarlas a una base de datos. Le pide a Claude Code un script que deje las fechas en formato estándar, los montos como números y los nombres ordenados.',
            en: 'Amalia works at a foundation that gives scholarships. Ten years of donations sit in spreadsheets filled in by many people, each in their own way, and she has to move them into a database. She asks Claude Code for a script that puts dates in a standard format, makes amounts numbers and tidies up the names.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El primer script guarda una donación del 3 de abril con fecha 4 de marzo. Amalia lo descarta y pide otro en una sesión nueva, con el mismo texto. Esta vez las fechas salen bien, pero mil quinientos pesos quedan en 1.5. La hoja decía «3/4/2019» y «1.500», y cada dato se puede leer de dos maneras.',
            en: 'The first script saves an April 3 donation as March 4. Amalia throws it away and asks for another in a new session, with the same text. This time the dates are right, but fifteen hundred pesos turn into 1.5. The spreadsheet said “3/4/2019” and “1.500”, and each of those can be read in two ways.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El laboratorio tiene seis celdas de esas hojas, cada una con lo que debe quedar en la base de datos. Cuando usted corre los casos, Claude escribe el script con el prompt que haya en ese momento, y el script convierte las seis. `NULL` es el [[null-value|valor nulo]] (null value): una base de datos lo usa para anotar que un dato falta, y es distinto de cero.',
            en: 'The lab has six cells from those spreadsheets, each with what should end up in the database. When you run the cases, Claude writes the script from the prompt as it stands, and the script converts all six. `NULL` is the [[null-value|null value]] (valor nulo): a database uses it to record that a piece of data is missing, and it is different from zero.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Active «Descripción más larga», corra los casos y mire cuántos pasan. Después quítela y agregue un ejemplo, luego los tres, y al final el caso de la celda vacía. Corra los casos tras cada cambio y abra los que fallan para leer el motivo. El reto es que pasen los seis.',
            en: 'Turn on “Longer description”, run the cases and see how many pass. Then take it out and add one example, then all three, and finally the empty cell case. Run the cases after each change and open the ones that fail to read why. The challenge is to make all six pass.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'prompt-tests',
            base: {
              text: {
                es: 'Escriba un script que pase las donaciones de la hoja de cálculo a la base de datos. Deje las fechas en formato estándar, los montos como números y los nombres ordenados.',
                en: 'Write a script that moves the donations from the spreadsheet to the database. Put dates in a standard format, make amounts numbers and tidy up the names.',
              },
              tokens: 40,
            },
            changes: [
              {
                id: 'description',
                label: {
                  es: 'Descripción más larga',
                  en: 'Longer description',
                },
                options: [
                  {
                    id: 'on',
                    label: { es: 'Incluida', en: 'Included' },
                    text: {
                      es: 'Las fechas deben quedar completas y sin ambigüedad. Los montos deben conservar su valor exacto. Cuide que los nombres queden bien y trate con atención los datos que falten.',
                      en: 'Dates must be complete and unambiguous. Amounts must keep their exact value. Make sure the names come out right, and handle missing data with care.',
                    },
                    tokens: 38,
                  },
                ],
              },
              {
                id: 'examples',
                label: {
                  es: 'Ejemplos de entrada y salida',
                  en: 'Input/output examples',
                },
                options: [
                  {
                    id: 'one',
                    label: { es: 'Uno', en: 'One' },
                    text: {
                      es: 'Fecha «5/2/2018» → 2018-02-05',
                      en: 'Date “5/2/2018” → 2018-02-05',
                    },
                    tokens: 14,
                  },
                  {
                    id: 'three',
                    label: { es: 'Tres', en: 'Three' },
                    text: {
                      es: 'Fecha «5/2/2018» → 2018-02-05; monto «2.300» → 2300; donante «Salas, Jacinto» → Jacinto Salas',
                      en: 'Date “5/2/2018” → 2018-02-05; amount “2.300” → 2300; donor “Salas, Jacinto” → Jacinto Salas',
                    },
                    tokens: 36,
                  },
                ],
              },
              {
                id: 'empty-cell',
                label: {
                  es: 'Caso de la celda vacía',
                  en: 'Empty cell case',
                },
                options: [
                  {
                    id: 'on',
                    label: { es: 'Incluido', en: 'Included' },
                    text: {
                      es: 'Monto vacío → NULL. No escriba 0 ni invente un valor.',
                      en: 'Empty amount → NULL. Don’t write 0 or make up a value.',
                    },
                    tokens: 16,
                  },
                ],
              },
            ],
            cases: [
              {
                id: 'clear-date',
                text: { es: 'Fecha: 20/8/2019', en: 'Date: 20/8/2019' },
                right: { es: '2019-08-20', en: '2019-08-20' },
                wrong: { es: '2019-20-08', en: '2019-20-08' },
                passesWhen: [{}],
                why: {
                  es: 'No existe el mes 20, así que esta fecha se lee de una sola manera. Con ella sola no se habría visto el problema.',
                  en: 'There is no month 20, so this date can be read in only one way. On its own it would not have shown the problem.',
                },
              },
              {
                id: 'double-date',
                text: { es: 'Fecha: 3/4/2019', en: 'Date: 3/4/2019' },
                right: { es: '2019-04-03', en: '2019-04-03' },
                wrong: { es: '2019-03-04', en: '2019-03-04' },
                passesWhen: [{ examples: ['one', 'three'] }],
                why: {
                  es: 'Puede ser 3 de abril o 4 de marzo. El ejemplo de la fecha muestra que el día va primero.',
                  en: 'It can be April 3 or March 4. The date example shows that the day comes first.',
                },
              },
              {
                id: 'dotted-amount',
                text: { es: 'Monto: 1.500', en: 'Amount: 1.500' },
                right: { es: '1500', en: '1500' },
                wrong: { es: '1.5', en: '1.5' },
                passesWhen: [{ examples: ['three'] }],
                why: {
                  es: 'El punto puede separar los miles o los decimales. El segundo de los tres ejemplos muestra que aquí separa los miles.',
                  en: 'The dot can mark thousands or decimals. The second of the three examples shows that here it marks thousands.',
                },
              },
              {
                id: 'surname-first',
                text: {
                  es: 'Donante: Lagos, Ofelia',
                  en: 'Donor: Lagos, Ofelia',
                },
                right: { es: 'Ofelia Lagos', en: 'Ofelia Lagos' },
                wrong: { es: 'Lagos, Ofelia', en: 'Lagos, Ofelia' },
                passesWhen: [{ examples: ['three'] }],
                why: {
                  es: '«Ordenados» no dice si el apellido va antes o después. El tercer ejemplo lo muestra.',
                  en: '“Tidy up” doesn’t say whether the surname goes first or last. The third example shows it.',
                },
              },
              {
                id: 'empty-amount',
                text: { es: 'Monto: (vacío)', en: 'Amount: (empty)' },
                right: { es: 'NULL', en: 'NULL' },
                wrong: { es: '0', en: '0' },
                passesWhen: [{ 'empty-cell': ['on'] }],
                why: {
                  es: 'Un 0 diría que alguien donó cero. Aquí nadie anotó el monto, y el caso de la celda vacía pide NULL.',
                  en: 'A 0 would say that somebody donated zero. Here nobody wrote the amount down, and the empty cell case asks for NULL.',
                },
              },
              {
                id: 'no-date',
                text: { es: 'Fecha: s/f', en: 'Date: n/a' },
                right: { es: 'NULL', en: 'NULL' },
                wrong: { es: '1900-01-01', en: '1900-01-01' },
                passesWhen: [{ 'empty-cell': ['on'] }],
                why: {
                  es: '«s/f» quiere decir sin fecha. Si nadie le dice qué hacer, el script pone una fecha de relleno. El caso de la celda vacía muestra qué hacer cuando un dato falta.',
                  en: '“n/a” means the date isn’t available. If nobody says what to do, the script puts in a filler date. The empty cell case shows what to do when data is missing.',
                },
              },
            ],
            finding: {
              es: 'La descripción más larga no resolvió ninguna duda. Los tres ejemplos mostraron cómo leer fechas, montos y nombres, y el caso de la celda vacía mostró qué hacer cuando un dato falta.',
              en: 'The longer description settled nothing. The three examples showed how to read dates, amounts and names, and the empty cell case showed what to do when a piece of data is missing.',
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La descripción más larga sumó 38 tokens y no arregló ninguna celda. Pide fechas «sin ambigüedad», pero no dice si el día va antes que el mes. Un solo ejemplo lo mostró. Los otros dos resolvieron el monto y el nombre, y las celdas sin dato siguieron mal hasta que hubo un caso para ellas.',
            en: 'The longer description added 38 tokens and fixed no cell. It asks for “unambiguous” dates, but it doesn’t say whether the day comes before the month. A single example showed that. The other two settled the amount and the name, and the cells with no data stayed wrong until there was a case for them.',
          },
        },
      ],
    },
    {
      id: 'show-the-output',
      title: {
        es: 'Un ejemplo obliga a decidir',
        en: 'An example forces a decision',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Un [[input-output-example|ejemplo de entrada y salida]] (input/output example) pone un dato como llega y, al lado, como debe quedar. Al escribir `5/2/2018 → 2018-02-05`, Amalia decide que el día va primero, aunque no se haya dado cuenta de que había una duda. Según la guía del examen, es la manera más eficaz de comunicar una transformación cuando la descripción se interpreta de formas distintas.[^ccar-f-guide] Poner varios en un prompt también se llama dar unos pocos ejemplos (few-shot prompting), y esa técnica tiene su propia lección.',
            en: 'An [[input-output-example|input/output example]] (ejemplo de entrada y salida) shows a piece of data as it arrives and, beside it, as it should end up. When Amalia writes `5/2/2018 → 2018-02-05`, she decides that the day comes first, even if she never noticed there was anything to settle. According to the exam guide, this is the most effective way to communicate a transformation when the description is read in different ways.[^ccar-f-guide] Putting several in a prompt is also called few-shot prompting (unos pocos ejemplos), and that technique has its own lesson.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Conviene que cada ejemplo muestre algo distinto, porque tres fechas parecidas no dicen nada sobre los montos.[^api-prompting-best-practices] En el prompt de Amalia, las líneas marcadas tienen un ejemplo por columna, con su motivo, y un caso para la celda vacía.',
            en: 'It helps if each example shows something different, because three similar dates say nothing about amounts.[^api-prompting-best-practices] In Amalia’s prompt, the marked lines have one example per column, with its reason, and a case for the empty cell.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'El prompt de Amalia, con los ejemplos',
            en: 'Amalia’s prompt, with the examples',
          },
          code: {
            es: `Escriba convert.py: lee donaciones.csv y llena la tabla donations.

Convierta cada columna como en estos ejemplos:
fecha     "5/2/2018"        ->  2018-02-05     (el día va primero)
monto     "2.300"           ->  2300           (el punto separa miles)
donante   "Salas, Jacinto"  ->  Jacinto Salas  (primero el nombre)

Si la celda está vacía:
monto     ""                ->  NULL           (no se sabe cuánto fue)`,
            en: `Write convert.py. It reads donations.csv and fills the donations table.

Convert each column as in these examples:
date      "5/2/2018"        ->  2018-02-05     (the day comes first)
amount    "2.300"           ->  2300           (the dot marks thousands)
donor     "Salas, Jacinto"  ->  Jacinto Salas  (first name first)

If the cell is empty:
amount    ""                ->  NULL           (nobody knows how much)`,
          },
          highlight: [4, 5, 6, 9],
        },
        {
          kind: 'text',
          body: {
            es: 'El motivo entre paréntesis ayuda a Claude a aplicar la misma idea a datos que no están en los ejemplos.[^api-prompting-best-practices] Un prompt así también sirve cuando usted ya corrigió dos veces el mismo problema y sigue mal. La documentación de Claude Code aconseja entonces vaciar la conversación con `/clear` y escribir un solo prompt mejor, porque los intentos fallidos se quedan en la conversación y estorban.[^cc-best-practices]',
            en: 'The reason in parentheses helps Claude apply the same idea to data that isn’t in the examples.[^api-prompting-best-practices] A prompt like this also helps when you have corrected the same problem twice and it is still wrong. At that point the Claude Code documentation advises emptying the conversation with `/clear` and writing one better prompt, because the failed attempts stay in the conversation and get in the way.[^cc-best-practices]',
          },
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'Descripción detallada y resultados distintos: faltan ejemplos',
            en: 'Detailed description, different results: examples are missing',
          },
          body: {
            es: 'Para ese síntoma, la respuesta de la guía es dar dos o tres ejemplos concretos de entrada y salida.[^ccar-f-guide] La documentación de Anthropic sobre prompts sugiere de tres a cinco.[^api-prompting-best-practices] Las dos recomiendan mostrar el resultado. Alargar la descripción deja la duda donde estaba.',
            en: 'For that symptom, the guide’s answer is two or three concrete input/output examples.[^ccar-f-guide] Anthropic’s documentation on prompting suggests three to five.[^api-prompting-best-practices] Both recommend showing the result. A longer description leaves the question where it was.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-two-page-description',
            type: 'single',
            objective: 'show-with-examples',
            prompt: {
              es: 'Una editorial le pide a Claude un programa que pase las fichas de sus autores a un formato nuevo. La descripción ocupa dos páginas. En cada intento cambian el orden del apellido y lo que pasa con los segundos nombres. ¿Qué conviene cambiar primero?',
              en: 'A publisher asks Claude for a program that moves its author records to a new format. The description is two pages long. On each attempt, the position of the surname and the treatment of middle names change. What should the publisher change first?',
            },
            options: [
              {
                id: 'converted-records',
                text: {
                  es: 'Agregar dos o tres fichas reales, cada una junto a la versión convertida',
                  en: 'Add two or three real records, each next to its converted version',
                },
                correct: true,
                why: {
                  es: 'La descripción admite varias lecturas, y una ficha ya convertida muestra cuál es la buena. Dos o tres fichas distintas cubren el apellido y el segundo nombre.',
                  en: 'The description allows several readings, and a converted record shows which one is right. Two or three different records cover the surname and the middle name.',
                },
              },
              {
                id: 'more-paragraphs',
                text: {
                  es: 'Ampliar la descripción con un párrafo sobre cada parte del nombre y sus excepciones',
                  en: 'Extend the description with a paragraph on each part of the name and its exceptions',
                },
                correct: false,
                why: {
                  es: 'Dos páginas no bastaron para fijar el orden, y más prosa puede traer más dudas. Una ficha convertida lo fija en una línea.',
                  en: 'Two pages were not enough to settle the order, and more prose can open more questions. One converted record settles it in a line.',
                },
              },
              {
                id: 'numbered-list',
                text: {
                  es: 'Reordenar la descripción como una lista numerada, con un título para cada campo',
                  en: 'Rearrange the description as a numbered list, with a heading for each field',
                },
                correct: false,
                why: {
                  es: 'La lista sería más cómoda de leer y diría lo mismo, así que seguiría abierto dónde va el apellido. Una ficha convertida sí lo muestra.',
                  en: 'The list would be easier to read and would say the same thing, so where the surname goes would still be open. A converted record does show it.',
                },
              },
              {
                id: 'bigger-window',
                text: {
                  es: 'Pasar a un modelo con una ventana de contexto más grande, donde quepa todo',
                  en: 'Move to a model with a larger context window, where everything fits',
                },
                correct: false,
                why: {
                  es: 'Dos páginas ocupan muy poco de la ventana. Con más espacio, Claude leería la misma descripción con las mismas dudas.',
                  en: 'Two pages take up very little of the window. With more room, Claude would read the same description with the same questions open.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'tests-first',
      title: {
        es: 'Las pruebas escritas antes dicen qué falta',
        en: 'Tests written first say what is missing',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Con el prompt nuevo, las seis celdas salieron bien, pero la fundación tiene 8,400 filas. Antes de pedir el script definitivo, Amalia le encarga a Claude un [[test-suite|conjunto de pruebas]] (test suite): casos con su entrada y su resultado esperado, que un programa corre y marca como aprobados o fallidos. Así sabrá si un arreglo rompe algo que ya funcionaba.',
            en: 'With the new prompt, all six cells came out right, but the foundation has 8,400 rows. Before she asks for the final script, Amalia asks Claude for a [[test-suite|test suite]] (conjunto de pruebas): cases with their input and expected result, which a program runs and marks as passed or failed. That way she will know if a fix breaks something that used to work.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Claude redacta los casos y Amalia los revisa, porque ella conoce el resultado correcto. Si salieran de un código ya escrito, darían por bueno lo que ese código hace, con sus errores. La guía pide que cubran tres cosas.[^ccar-f-guide]',
            en: 'Claude drafts the cases and Amalia reviews them, because she knows the right results. If they were drawn from code already written, they would accept whatever that code does, errors included. The guide asks for them to cover three things.[^ccar-f-guide]',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: '**Comportamiento esperado** (expected behavior): «3/4/2019» queda como `2019-04-03`.',
              en: '**Expected behavior** (comportamiento esperado): “3/4/2019” becomes `2019-04-03`.',
            },
            {
              es: '[[edge-case|Casos límite]] (edge cases): una celda vacía, «s/f» en lugar de la fecha, una donación anotada dos veces.',
              en: '[[edge-case|Edge cases]] (casos límite): an empty cell, “n/a” instead of the date, a donation written down twice.',
            },
            {
              es: '**Requisitos de rendimiento** (performance requirements): las 8,400 filas pasan en menos de un minuto.',
              en: '**Performance requirements** (requisitos de rendimiento): all 8,400 rows go through in under a minute.',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Después Claude escribe el script, alguien corre las pruebas y los fallos vuelven a Claude para la ronda siguiente. Es la [[test-driven-iteration|iteración guiada por pruebas]] (test-driven iteration).[^ccar-f-guide] Si Claude puede correrlas por su cuenta, lee el fallo, corrige y las repite sin que usted copie nada.[^cc-best-practices]',
            en: 'Then Claude writes the script, someone runs the tests, and the failures go back to Claude for the next round. This is [[test-driven-iteration|test-driven iteration]] (iteración guiada por pruebas).[^ccar-f-guide] If Claude can run them itself, it reads the failure, fixes the code and runs them again without you copying anything.[^cc-best-practices]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Amalia las corre en su computadora y envía este mensaje. Cada fallo marcado muestra lo que entró, lo que se esperaba y lo que salió.',
            en: 'Amalia runs them on her computer and sends this message. Each marked failure shows what went in, what was expected and what came out.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'Los fallos, de vuelta a Claude',
            en: 'The failures, back to Claude',
          },
          code: {
            es: `Corrí las pruebas de convert.py: pasan 11 y fallan 2.

caso                 entrada       se esperaba   salió
donante sin nombre   ""            NULL          ""
monto con centavos   "1.250,50"    1250.50       1250

Corrija la causa en convert.py. No cambie las pruebas
ni ponga valores fijos para estos dos casos.`,
            en: `I ran the tests for convert.py: 11 pass and 2 fail.

case                 input         expected      got
donor with no name   ""            NULL          ""
amount with cents    "1.250,50"    1250.50       1250

Fix the cause in convert.py. Don't change the tests
or hard-code values for these two cases.`,
          },
          highlight: [4, 5],
        },
        {
          kind: 'text',
          body: {
            es: 'El primer fallo es típico de una migración (migration), el paso de datos de un sistema a otro: donde faltaba un nombre quedó un texto vacío, y la base de datos ya no sabe que falta. «Maneje mejor los vacíos» no diría qué debe quedar. El caso sí lo dice: entra `""` y debe salir `NULL`. Así propone la guía corregir un caso límite, con una entrada concreta y su salida esperada.[^ccar-f-guide]',
            en: 'The first failure is typical of a migration (migración), which moves data from one system to another: where a name was missing there is now an empty string, and the database no longer knows that it is missing. “Handle empty values better” wouldn’t say what should be stored. The case does: `""` goes in and `NULL` should come out. This is how the guide suggests fixing an edge case, with a specific input and its expected output.[^ccar-f-guide]',
          },
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'Un script puede pasar las pruebas y seguir mal',
            en: 'A script can pass its tests and still be wrong',
          },
          body: {
            es: 'Un script que devuelve 1250.50 cada vez que lee «1.250,50» pasa esa prueba y falla con los demás montos. A veces Claude hace algo así para que las pruebas pasen. Pida una solución que sirva para cualquier entrada válida, sin valores fijos.[^api-prompting-best-practices] Pida también ver el comando que corrió y lo que mostró en pantalla, porque decir que todo pasó no lo demuestra.[^cc-best-practices]',
            en: 'A script that returns 1250.50 every time it reads “1.250,50” passes that test and fails on the other amounts. Claude sometimes does something like this to get the tests to pass. Ask for a solution that works for any valid input, with no hard-coded values.[^api-prompting-best-practices] Ask to see the command it ran and what it printed too, because saying that everything passed doesn’t prove it.[^cc-best-practices]',
          },
        },
      ],
    },
    {
      id: 'let-claude-ask',
      title: {
        es: 'Si no sabe qué hay que decidir, pida preguntas',
        en: 'If you don’t know what to decide, ask for questions',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'La directora pide algo más: una página pública con el total donado en el año. Para que cargue rápido, la página mostraría una copia guardada del total, lo que se llama una caché (cache). Amalia nunca ha hecho una. Los ejemplos y las pruebas sirven cuando ya se conoce el resultado correcto, y ella todavía no sabe qué decisiones hay que tomar.',
            en: 'The director wants something more: a public page with the total donated this year. To load fast, the page would show a saved copy of the total, which is called a cache (caché). Amalia has never built one. Examples and tests work when the right result is known, and she doesn’t know yet what there is to decide.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Entonces usa el [[interview-pattern|patrón de entrevista]] (interview pattern): le pide a Claude que le haga preguntas antes de escribir código. La guía lo propone para los temas que usted no domina (unfamiliar domains), porque saca a la luz lo que no había previsto.[^ccar-f-guide] El modo plan (plan mode) sirve cuando hay que estudiar el código antes de cambiarlo, y la entrevista, cuando faltan decisiones que le tocan a usted. Las líneas marcadas del mensaje de Amalia piden las preguntas.',
            en: 'So she uses the [[interview-pattern|interview pattern]] (patrón de entrevista): she has Claude ask her questions before it writes any code. The guide suggests it for unfamiliar domains, the ones you don’t know well, because it brings up what you had not foreseen.[^ccar-f-guide] Plan mode (modo plan) helps when the code has to be studied before it is changed, and the interview helps when there are decisions only you can make. The marked lines of Amalia’s message ask for the questions.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'Amalia pide la entrevista',
            en: 'Amalia asks for the interview',
          },
          code: {
            es: `Quiero una página pública con el total donado este año.
Debe cargar rápido. Nunca he trabajado con una caché.

Antes de escribir código, hágame preguntas, un tema a la vez,
hasta que no quede nada importante sin decidir. Incluya lo que
puede fallar y lo que yo no haya previsto.

Después escriba la especificación en SPEC.md y deténgase.`,
            en: `I want a public page with the total donated this year.
It has to load fast. I have never worked with a cache.

Before you write any code, ask me questions, one topic at a
time, until nothing important is left undecided. Include what
can fail and anything I haven't thought of.

Then write the specification in SPEC.md and stop.`,
          },
          highlight: [4, 5, 6],
        },
        {
          kind: 'text',
          body: {
            es: 'La primera pregunta la sorprende: si alguien pide que le devuelvan su donación, ¿en qué momento deja de valer el total guardado? Responderla es decidir la [[cache-invalidation|invalidación de la caché]] (cache invalidation). La segunda trata de un modo de fallo (failure mode): qué ve el público si la base de datos no responde.',
            en: 'The first question surprises her: if someone asks for their donation back, when does the saved total stop being valid? Answering it means deciding on [[cache-invalidation|cache invalidation]] (invalidación de la caché). The second is about a failure mode (modo de fallo): what the public sees if the database doesn’t respond.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Claude Code hace esas preguntas con la herramienta `AskUserQuestion`, que ofrece opciones para elegir.[^cc-tools-reference] Cuando ya tiene las respuestas, escribe la especificación en `SPEC.md`. La documentación aconseja abrir una sesión nueva para programar a partir de ese archivo. Así la entrevista no ocupa la ventana de contexto (context window), y el archivo dice qué debe cumplir el resultado.[^cc-best-practices]',
            en: 'Claude Code asks those questions with the `AskUserQuestion` tool, which offers choices to pick from.[^cc-tools-reference] Once it has the answers, it writes the specification in `SPEC.md`. The documentation advises opening a new session to write the code from that file. That way the interview takes up no room in the context window (ventana de contexto), and the file says what the result has to do.[^cc-best-practices]',
          },
        },
      ],
    },
    {
      id: 'together-or-apart',
      title: {
        es: 'Los problemas que se afectan van en un solo mensaje',
        en: 'Problems that affect each other go in one message',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Amalia carga las donaciones de 2016 y anota cinco problemas. Tres están conectados. Las fechas con guiones, como «3-4-16», quedaron sin convertir. El script busca donaciones repetidas comparando fecha, monto y donante, así que dejó pasar algunas. Y como cada fila recibe un número de recibo, hay recibos de más.',
            en: 'Amalia loads the donations from 2016 and writes down five problems. Three are connected. Dates with hyphens, like “3-4-16”, were not converted. The script looks for repeated donations by comparing date, amount and donor, so it missed some. And since every row gets a receipt number, there are too many receipts.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Si solo menciona las repetidas, Claude puede dejar de comparar la fecha, y el script borraría donaciones de quien da lo mismo cada mes. Con los tres en un mensaje detallado, Claude puede ver que todo empieza en la fecha. Esa es la regla de la guía: los [[interacting-problems|problemas que se afectan entre sí]] (interacting problems) van juntos en un mensaje, y los independientes (independent problems) se arreglan uno tras otro (sequentially).[^ccar-f-guide]',
            en: 'If she mentions only the repeated ones, Claude may stop comparing the date, and the script would delete donations from people who give the same amount every month. With all three in one detailed message, Claude can see that everything starts with the date. That is the guide’s rule: [[interacting-problems|interacting problems]] (problemas que se afectan entre sí) go together in one message, and independent problems (problemas independientes) are fixed one after another, or sequentially.[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Los otros dos son independientes: una falta de ortografía en el título del reporte y una columna mal alineada. Amalia pide un arreglo, corre las pruebas y pide el otro. Si algo se rompe, sabe qué cambio lo rompió.',
            en: 'The other two are independent: a spelling mistake in the report’s title and a badly aligned column. Amalia asks for one fix, runs the tests and asks for the other. If something breaks, she knows which change broke it.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-fix-that-undoes',
            type: 'single',
            objective: 'group-the-fixes',
            prompt: {
              es: 'En la aplicación de una lavandería, el descuento sale mal, y el impuesto se calcula sobre el precio ya descontado. Un desarrollador pide el arreglo del descuento y queda bien. Luego pide el del impuesto, y el descuento vuelve a fallar. ¿Qué debería cambiar?',
              en: 'In a laundry’s app, the discount comes out wrong, and the tax is worked out on the discounted price. A developer asks for the discount to be fixed, and it works. Then he asks for the tax to be fixed, and the discount fails again. What should he change?',
            },
            options: [
              {
                id: 'both-in-one',
                text: {
                  es: 'Describir los dos errores en un mismo mensaje y explicar cómo depende uno del otro',
                  en: 'Describe both errors in the same message and explain how one depends on the other',
                },
                correct: true,
                why: {
                  es: 'Los dos arreglos tocan el mismo cálculo. Si Claude ve ambos errores y su relación, puede buscar una solución que sirva para los dos.',
                  en: 'Both fixes touch the same calculation. If Claude sees the two errors and how they relate, it can look for a solution that works for both.',
                },
              },
              {
                id: 'other-order',
                text: {
                  es: 'Pedir los mismos arreglos en el orden contrario, primero el impuesto y después el descuento',
                  en: 'Ask for the same fixes in the opposite order, first the tax and then the discount',
                },
                correct: false,
                why: {
                  es: 'Cambiar el orden no quita la dependencia. El segundo arreglo se haría otra vez sin tener en cuenta el primero, y podría deshacerlo.',
                  en: 'Changing the order doesn’t remove the dependency. The second fix would again ignore the first, and could undo it.',
                },
              },
              {
                id: 'two-sessions',
                text: {
                  es: 'Abrir una sesión nueva para cada error, de modo que un arreglo no influya en el otro',
                  en: 'Open a new session for each error, so that one fix has no influence on the other',
                },
                correct: false,
                why: {
                  es: 'Separar las sesiones esconde la relación que causa el problema. Cada una arreglaría su parte sin saber de la otra.',
                  en: 'Separate sessions hide the relation that causes the problem. Each one would fix its part without knowing about the other.',
                },
              },
              {
                id: 'all-errors',
                text: {
                  es: 'Reunir todos los errores pendientes de la aplicación y enviarlos en un solo mensaje largo',
                  en: 'Gather every open error in the app and send them all in a single long message',
                },
                correct: false,
                why: {
                  es: 'Solo el descuento y el impuesto se afectan. Con los demás errores en el mensaje, cuesta más saber qué cambio rompió algo.',
                  en: 'Only the discount and the tax affect each other. With the other errors in the message, it is harder to know which change broke something.',
                },
              },
            ],
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Del síntoma al remedio',
            en: 'From symptom to remedy',
          },
          columns: [
            { es: 'Lo que usted ve', en: 'What you see' },
            { es: 'Lo que falta', en: 'What is missing' },
            { es: 'Qué hacer primero', en: 'What to do first' },
          ],
          rows: [
            [
              {
                es: 'La descripción es detallada y el resultado cambia cada vez',
                en: 'The description is detailed and the result changes each time',
              },
              {
                es: 'Saber cuál lectura es la buena',
                en: 'Knowing which reading is right',
              },
              {
                es: 'Dar dos o tres ejemplos de entrada y salida',
                en: 'Give two or three input/output examples',
              },
            ],
            [
              {
                es: 'Un dato raro sale mal y el resto, bien',
                en: 'One odd value comes out wrong and the rest are right',
              },
              {
                es: 'El resultado esperado para ese dato',
                en: 'The expected result for that value',
              },
              {
                es: 'Dar ese caso, con su entrada y su salida',
                en: 'Give that case, with its input and output',
              },
            ],
            [
              {
                es: 'Un arreglo rompe algo y nadie lo nota',
                en: 'A fix breaks something and nobody notices',
              },
              {
                es: 'Una señal de qué dejó de funcionar',
                en: 'A sign of what stopped working',
              },
              {
                es: 'Escribir las pruebas antes y compartir los fallos',
                en: 'Write the tests first and share the failures',
              },
            ],
            [
              {
                es: 'El tema es nuevo y aparecen sorpresas tarde',
                en: 'The domain is new and surprises come up late',
              },
              {
                es: 'Decisiones que nadie ha visto',
                en: 'Decisions nobody has noticed',
              },
              {
                es: 'Pedir la entrevista antes del código',
                en: 'Ask for the interview before the code',
              },
            ],
            [
              {
                es: 'Arreglar un problema reabre otro',
                en: 'Fixing one problem reopens another',
              },
              {
                es: 'Ver los dos a la vez',
                en: 'Seeing both at once',
              },
              {
                es: 'Ponerlos en un solo mensaje detallado',
                en: 'Put them in a single detailed message',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Con las fechas de 2016 corregidas, los recibos también cuadran. Amalia carga los diez años, y el total de cada uno coincide con los libros del contador. En 23 filas el nombre quedó en `NULL`, y la fundación va a buscar a esos donantes en los recibos de papel.',
            en: 'With the 2016 dates fixed, the receipts add up too. Amalia loads all ten years, and each year’s total matches the accountant’s books. In 23 rows the name is `NULL`, and the foundation is going to look for those donors in the paper receipts.',
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'Si la descripción es detallada y el resultado cambia cada vez, dé dos o tres ejemplos de entrada y salida, y que cada uno resuelva una duda distinta.[^ccar-f-guide]',
      en: 'If the description is detailed and the result changes each time, give two or three input/output examples, each settling a different question.[^ccar-f-guide]',
    },
    {
      es: 'Un caso límite, como un valor nulo, se corrige con la entrada concreta y la salida esperada. «Maneje mejor los vacíos» no dice cuál es.[^ccar-f-guide]',
      en: 'Fix an edge case, such as a null value, with the specific input and its expected output. “Handle empty values better” doesn’t say what that is.[^ccar-f-guide]',
    },
    {
      es: 'Las pruebas se escriben antes que el código y cubren el comportamiento esperado, los casos límite y el rendimiento. En cada ronda, Claude recibe los fallos.[^ccar-f-guide]',
      en: 'Tests are written before the code and cover expected behavior, edge cases and performance. In each round, Claude gets the failures.[^ccar-f-guide]',
    },
    {
      es: 'En un tema que usted no domina, pida a Claude que le haga preguntas antes de escribir código.[^ccar-f-guide]',
      en: 'In a domain you don’t know well, have Claude ask you questions before it writes any code.[^ccar-f-guide]',
    },
    {
      es: 'Los problemas que se afectan entre sí van juntos en un mensaje detallado. Los independientes se arreglan uno tras otro.[^ccar-f-guide]',
      en: 'Interacting problems go together in one detailed message. Independent ones are fixed one after another.[^ccar-f-guide]',
    },
  ],
  terms: [
    {
      id: 'input-output-example',
      term: {
        es: 'ejemplo de entrada y salida',
        en: 'input/output example',
      },
      definition: {
        es: 'Un dato como llega y, al lado, como debe quedar. Muestra la transformación en vez de describirla.',
        en: 'A piece of data as it arrives and, beside it, as it should end up. It shows the transformation instead of describing it.',
      },
    },
    {
      id: 'null-value',
      term: { es: 'valor nulo', en: 'null value' },
      definition: {
        es: 'Marca con la que una base de datos anota que un dato falta. Es distinto de cero y de un texto vacío.',
        en: 'The mark a database uses to record that a piece of data is missing. It is different from zero and from an empty string.',
      },
    },
    {
      id: 'test-suite',
      term: { es: 'conjunto de pruebas', en: 'test suite' },
      definition: {
        es: 'Casos con su entrada y su resultado esperado, que un programa corre y marca como aprobados o fallidos.',
        en: 'Cases with their input and expected result, which a program runs and marks as passed or failed.',
      },
    },
    {
      id: 'edge-case',
      term: { es: 'caso límite', en: 'edge case' },
      definition: {
        es: 'Una entrada poco común que el programa también debe tratar bien, como una celda vacía o una fecha que no existe.',
        en: 'An uncommon input that the program still has to handle well, such as an empty cell or a date that doesn’t exist.',
      },
    },
    {
      id: 'test-driven-iteration',
      term: {
        es: 'iteración guiada por pruebas',
        en: 'test-driven iteration',
      },
      definition: {
        es: 'Escribir primero las pruebas, después el código, y mejorar en cada ronda con los fallos que aparecen.',
        en: 'Writing the tests first, then the code, and improving it in each round with the failures that come up.',
      },
    },
    {
      id: 'interview-pattern',
      term: { es: 'patrón de entrevista', en: 'interview pattern' },
      definition: {
        es: 'Pedirle a Claude que haga preguntas antes de escribir código, para que aparezcan decisiones que nadie había previsto.',
        en: 'Asking Claude to question you before it writes code, so that decisions nobody had foreseen come up.',
      },
    },
    {
      id: 'cache-invalidation',
      term: {
        es: 'invalidación de la caché',
        en: 'cache invalidation',
      },
      definition: {
        es: 'La regla que dice cuándo una copia guardada deja de valer y hay que calcularla de nuevo.',
        en: 'The rule that says when a saved copy stops being valid and has to be worked out again.',
      },
    },
    {
      id: 'interacting-problems',
      term: {
        es: 'problemas que se afectan entre sí',
        en: 'interacting problems',
      },
      definition: {
        es: 'Problemas en los que el arreglo de uno cambia el otro. Si no se afectan, son independientes (independent problems).',
        en: 'Problems where fixing one changes the other. When they don’t affect each other, they are independent.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-three-listings',
      type: 'single',
      objective: 'show-with-examples',
      prompt: {
        es: 'Una inmobiliaria quiere que un script de Claude convierta sus anuncios viejos en fichas. En los anuncios, a veces las medidas están en pies, falta la moneda del precio o la dirección no tiene número. ¿Qué tres ejemplos conviene dar?',
        en: 'A real estate agency wants a script from Claude that turns its old listings into records. In the listings, sometimes the measurements are in feet, the price has no currency or the address has no number. Which three examples should it give?',
      },
      hint: {
        es: 'Pregúntese qué duda resuelve cada ejemplo que los otros dos dejan abierta.',
        en: 'Ask yourself which question each example settles that the other two leave open.',
      },
      options: [
        {
          id: 'one-doubt-each',
          text: {
            es: 'Uno con las medidas en pies, otro sin moneda y otro sin número, con sus fichas',
            en: 'One in feet, one with no currency and one with no street number, with their records',
          },
          correct: true,
          why: {
            es: 'Cada ejemplo resuelve una duda distinta, y entre los tres cubren todo lo que cambia de un anuncio a otro.',
            en: 'Each example settles a different question, and together they cover everything that changes from one listing to the next.',
          },
        },
        {
          id: 'same-doubt-three-times',
          text: {
            es: 'Tres con las medidas en pies y sus fichas, para que esa conversión quede bien fijada',
            en: 'Three in feet with their records, so that this conversion is settled once and for all',
          },
          correct: false,
          why: {
            es: 'Las medidas quedarían claras, y el precio sin moneda seguiría abierto. Lo que los ejemplos no muestran, Claude lo tiene que suponer.',
            en: 'The measurements would be clear, and the price with no currency would stay open. What the examples don’t show, Claude has to assume.',
          },
        },
        {
          id: 'perfect-listings',
          text: {
            es: 'Tres anuncios completos y sin dudas con sus fichas, para mostrar el caso ideal primero',
            en: 'Three complete, clear listings with their records, to show what the ideal case looks like',
          },
          correct: false,
          why: {
            es: 'Un anuncio que se lee de una sola manera suele convertirse bien sin ayuda. Los ejemplos hacen falta donde hay dos lecturas.',
            en: 'A listing that can be read in only one way usually converts well with no help. Examples are needed where there are two readings.',
          },
        },
        {
          id: 'records-only',
          text: {
            es: 'Tres fichas terminadas, sin el anuncio del que salieron, para fijar el formato final',
            en: 'Three finished records, without the listing they came from, to settle the final format',
          },
          correct: false,
          why: {
            es: 'Sin la entrada no se ve la transformación. Claude sabría cómo es una ficha, pero no qué hacer con los pies o con un precio sin moneda.',
            en: 'Without the input, the transformation can’t be seen. Claude would know what a record looks like, but not what to do with feet or a price with no currency.',
          },
        },
      ],
    },
    {
      id: 'practice-unweighed-animals',
      type: 'single',
      objective: 'fix-edge-cases',
      prompt: {
        es: 'Un refugio de animales pasa sus fichas a otro sistema con un script de Claude. Los animales que nadie pesó quedan con peso 0, y el sistema calcula una dosis con ese número. El refugio quiere conservar la ficha y anotar que el peso se desconoce. ¿Qué caso conviene darle a Claude?',
        en: 'An animal shelter moves its records to another system with a script from Claude. Animals nobody weighed end up with a weight of 0, and the system works out a dose from that number. The shelter wants to keep the record and note that the weight is unknown. Which case should it give Claude?',
      },
      hint: {
        es: 'Piense qué haría con cada resultado el sistema que calcula la dosis.',
        en: 'Think about what the system that works out the dose would do with each result.',
      },
      options: [
        {
          id: 'exact-null-case',
          text: {
            es: 'Entra una ficha con el peso vacío. Sale la misma ficha, con el peso en `NULL`.',
            en: 'A record with an empty weight goes in. The same record comes out, with weight `NULL`.',
          },
          correct: true,
          why: {
            es: 'El caso dice qué entra y qué debe salir, sin dejar nada a la interpretación. También evita un arreglo que borre la ficha.',
            en: 'The case says what goes in and what should come out, and leaves nothing to interpretation. It also prevents a fix that deletes the record.',
          },
        },
        {
          id: 'minus-one',
          text: {
            es: 'Entra una ficha con el peso vacío. Sale la misma ficha, con el peso en `-1`.',
            en: 'A record with an empty weight goes in. The same record comes out, with weight `-1`.',
          },
          correct: false,
          why: {
            es: 'El -1 es otro número, y el sistema calcularía una dosis con él, igual que con el 0. `NULL` anota que el dato falta.',
            en: 'The -1 is another number, and the system would work out a dose from it, as it does with 0. `NULL` records that the value is missing.',
          },
        },
        {
          id: 'species-average',
          text: {
            es: 'Entra una ficha con el peso vacío. Sale la misma ficha, con el promedio de su especie.',
            en: 'A record with an empty weight goes in. The same record comes out, with its species’ average.',
          },
          correct: false,
          why: {
            es: 'El promedio parece un peso medido, y el sistema calcularía una dosis con él. El refugio quiere que se note que nadie pesó al animal.',
            en: 'The average looks like a measured weight, and the system would work out a dose from it. The shelter wants the record to show that nobody weighed the animal.',
          },
        },
        {
          id: 'no-zeros',
          text: {
            es: 'Entran todas las fichas del refugio. No sale ninguna ficha que tenga el peso en `0`.',
            en: 'All the shelter’s records go in. No record comes out with a weight of `0`.',
          },
          correct: false,
          why: {
            es: 'Un script que borre esas fichas, o que les ponga 1, cumpliría la condición. Falta decir qué queda cuando no hay peso.',
            en: 'A script that deletes those records, or gives them a 1, would meet the condition. It doesn’t say what to store when there is no weight.',
          },
        },
      ],
    },
    {
      id: 'practice-six-hours',
      type: 'single',
      objective: 'iterate-with-tests',
      prompt: {
        es: 'Para un programa que ordena los trabajos de la noche, una imprenta pidió las pruebas antes que el código. Cubren trabajos normales, listas vacías y fechas inválidas, y todas pasan. Con 60,000 trabajos reales, el orden sale bien, pero tarda seis horas y solo hay dos. ¿Qué faltó en el conjunto de pruebas?',
        en: 'For a program that sorts the night’s jobs, a print shop asked for the tests before the code. They cover normal jobs, empty lists and invalid dates, and they all pass. With 60,000 real jobs, the order is right, but it takes six hours and there are only two. What was missing from the test suite?',
      },
      hint: {
        es: 'Repase las tres cosas que debe cubrir un conjunto de pruebas.',
        en: 'Go over the three things a test suite should cover.',
      },
      options: [
        {
          id: 'performance-test',
          text: {
            es: 'Una prueba de rendimiento con 60,000 trabajos y un límite de dos horas',
            en: 'A performance test with 60,000 jobs and a limit of two hours',
          },
          correct: true,
          why: {
            es: 'Las dos horas eran un requisito y ninguna prueba lo comprobaba. Esta habría fallado antes de la primera noche, a tiempo para corregir el programa.',
            en: 'The two hours were a requirement and no test checked it. This one would have failed before the first night, in time to fix the program.',
          },
        },
        {
          id: 'more-edge-cases',
          text: {
            es: 'Más casos límite, como trabajos repetidos o nombres con caracteres extraños',
            en: 'More edge cases, such as repeated jobs or names with unusual characters',
          },
          correct: false,
          why: {
            es: 'El orden ya sale bien, y lo que falla es el tiempo. Los casos límite comprueban si el resultado es correcto con entradas poco comunes.',
            en: 'The order already comes out right, and what fails is the time. Edge cases check whether the result is right for uncommon inputs.',
          },
        },
        {
          id: 'sorted-examples',
          text: {
            es: 'Tres ejemplos de listas ya ordenadas, para aclarar qué trabajo va primero',
            en: 'Three examples of lists already sorted, to make clear which job goes first',
          },
          correct: false,
          why: {
            es: 'El orden salió bien, así que no había nada que aclarar. Los ejemplos sirven cuando una instrucción se puede leer de varias maneras.',
            en: 'The order came out right, so there was nothing to settle. Examples help when an instruction can be read in several ways.',
          },
        },
        {
          id: 'run-twice',
          text: {
            es: 'Una segunda corrida de las mismas pruebas, para confirmar que siguen pasando',
            en: 'A second run of the same tests, to confirm that they still pass',
          },
          correct: false,
          why: {
            es: 'Volverían a pasar. Ninguna mide el tiempo ni usa 60,000 trabajos, así que no pueden mostrar este fallo.',
            en: 'They would pass again. None of them measures time or uses 60,000 jobs, so they can’t show this failure.',
          },
        },
      ],
    },
    {
      id: 'practice-elevator-reports',
      type: 'single',
      objective: 'ask-for-interview',
      prompt: {
        es: 'Una empresa de ascensores quiere una aplicación para llenar informes sin conexión. Nadie del equipo ha hecho algo así, y Claude la construye a partir de una descripción corta. Al mes, dos técnicos cambian el mismo informe y uno pierde su trabajo. ¿Qué paso habría mostrado ese riesgo a tiempo?',
        en: 'An elevator company wants an app for filling in reports without a connection. Nobody on the team has built anything like it, and Claude builds it from a short description. A month later, two technicians change the same report and one loses their work. Which step would have shown that risk in time?',
      },
      hint: {
        es: 'El equipo no sabía que tenía que tomar esa decisión.',
        en: 'The team didn’t know there was a decision to make.',
      },
      options: [
        {
          id: 'interview-first',
          text: {
            es: 'Pedir a Claude que les hiciera preguntas sobre el diseño antes de escribir código',
            en: 'Asking Claude to question them about the design before it wrote any code',
          },
          correct: true,
          why: {
            es: 'El equipo no conocía el tema y no podía prever el choque. En una entrevista, Claude puede preguntar qué pasa si dos personas editan lo mismo.',
            en: 'The team didn’t know the domain and couldn’t foresee the clash. In an interview, Claude can ask what happens when two people edit the same thing.',
          },
        },
        {
          id: 'filled-reports',
          text: {
            es: 'Dar a Claude tres informes bien llenados como ejemplo de lo que debe guardarse',
            en: 'Giving Claude three well-written reports as examples of what has to be saved',
          },
          correct: false,
          why: {
            es: 'Un informe bien llenado no dice qué hacer cuando dos versiones chocan. Los ejemplos fijan cómo es un informe, y lo que faltaba era una decisión que nadie había planteado.',
            en: 'A well-written report doesn’t say what to do when two versions clash. Examples settle what a report looks like, and what was missing was a decision nobody had raised.',
          },
        },
        {
          id: 'everything-known',
          text: {
            es: 'Escribir un prompt más largo, con todo lo que el equipo ya tenía decidido',
            en: 'Writing a longer prompt with everything the team had already decided',
          },
          correct: false,
          why: {
            es: 'El equipo habría escrito lo que ya sabía. El choque entre dos cambios quedaría fuera, porque nadie había pensado en él.',
            en: 'The team would have written what it already knew. The clash between two changes would be left out, because nobody had thought of it.',
          },
        },
        {
          id: 'review-after',
          text: {
            es: 'Pedir a Claude que revisara el código terminado y comparara con la descripción',
            en: 'Asking Claude to review the finished code and compare it with the description',
          },
          correct: false,
          why: {
            es: 'El código hacía lo que pedía la descripción, así que esa revisión no tendría qué señalar. El vacío estaba en la descripción.',
            en: 'The code did what the description asked, so that review would have nothing to report. The gap was in the description.',
          },
        },
      ],
    },
    {
      id: 'practice-paint-stock',
      type: 'single',
      objective: 'group-the-fixes',
      prompt: {
        es: 'Una tienda de pinturas anota cuatro problemas de su programa de inventario. El conteo de latas sale mal. La alerta de existencias bajas usa ese conteo y llega tarde. Un botón tiene el color equivocado. El manual tiene un enlace roto. ¿Cómo conviene pedirle los arreglos a Claude?',
        en: 'A paint store writes down four problems in its inventory program. The count of cans is wrong. The low-stock alert uses that count and arrives late. A button has the wrong color. The manual has a broken link. How should the store ask Claude for the fixes?',
      },
      hint: {
        es: 'Busque qué problema usa el resultado de otro.',
        en: 'Look for a problem that uses the result of another.',
      },
      options: [
        {
          id: 'linked-pair-first',
          text: {
            es: 'El conteo y la alerta en un mensaje; después, el botón y el enlace uno por uno',
            en: 'The count and the alert in one message; then the button and the link one by one',
          },
          correct: true,
          why: {
            es: 'La alerta depende del conteo, así que conviene que Claude vea los dos a la vez. El botón y el enlace no afectan a nada más.',
            en: 'The alert depends on the count, so Claude should see both at once. The button and the link affect nothing else.',
          },
        },
        {
          id: 'all-four',
          text: {
            es: 'Los cuatro en un mensaje, para que Claude tenga la imagen completa del programa',
            en: 'All four in one message, so that Claude has the full picture of the program',
          },
          correct: false,
          why: {
            es: 'El botón y el enlace no tienen relación con el conteo. En un cambio con todo mezclado, cuesta más saber qué causó un fallo nuevo.',
            en: 'The button and the link have nothing to do with the count. In a change with everything mixed, it is harder to tell what caused a new failure.',
          },
        },
        {
          id: 'one-by-one',
          text: {
            es: 'Los cuatro uno por uno, para comprobar cada arreglo antes de pedir el siguiente',
            en: 'All four one by one, to check each fix before asking for the next one',
          },
          correct: false,
          why: {
            es: 'La alerta usa el conteo, y por separado el segundo arreglo podría deshacer el primero. Pedirlos uno por uno sirve para el botón y el enlace.',
            en: 'The alert uses the count, and if they are asked for separately, the second fix could undo the first. One by one works for the button and the link.',
          },
        },
        {
          id: 'small-ones-together',
          text: {
            es: 'El botón y el enlace en un mensaje; después, el conteo y la alerta uno por uno',
            en: 'The button and the link in one message; then the count and the alert one by one',
          },
          correct: false,
          why: {
            es: 'Así van juntos los que no se afectan y separados los que sí. Agrupar por tamaño esconde la relación entre el conteo y la alerta.',
            en: 'That puts together the ones that don’t affect each other and separates the ones that do. Grouping by size hides the link between the count and the alert.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-museum-titles',
      type: 'single',
      objective: 'show-with-examples',
      prompt: {
        es: 'Un museo pide a Claude un script que abrevie los títulos de sus obras «de forma clara y sin perder lo esencial». Tres personas envían el mismo prompt y reciben tres estilos de abreviatura, distintos desde el primer título. ¿Qué explica mejor la diferencia?',
        en: 'A museum asks Claude for a script that shortens the titles of its works “clearly and without losing what is essential”. Three people send the same prompt and get three styles of short title, different from the first title on. What best explains the difference?',
      },
      options: [
        {
          id: 'several-valid-results',
          text: {
            es: 'La instrucción admite varios resultados y no muestra cuál espera el museo.',
            en: 'The instruction allows several results and doesn’t show which one the museum expects.',
          },
          correct: true,
          why: {
            es: '«Clara» y «esencial» dejan la decisión a quien lee. Dos o tres títulos con su versión corta la fijarían.',
            en: '“Clearly” and “essential” leave the decision to the reader. Two or three titles with their short versions would settle it.',
          },
        },
        {
          id: 'few-adjectives',
          text: {
            es: 'La instrucción es corta y le faltan adjetivos que describan mejor el estilo.',
            en: 'The instruction is short and needs more adjectives to describe the style better.',
          },
          correct: false,
          why: {
            es: 'Cada adjetivo nuevo sería otra palabra por interpretar. «Breve» o «elegante» tampoco dicen dónde cortar un título.',
            en: 'Each new adjective would be one more word to interpret. “Brief” or “elegant” don’t say where to cut a title either.',
          },
        },
        {
          id: 'full-window',
          text: {
            es: 'Los títulos llenan la ventana de contexto y Claude pierde de vista la instrucción.',
            en: 'The titles fill the context window and Claude loses sight of the instruction.',
          },
          correct: false,
          why: {
            es: 'Los títulos los recorre el script, así que Claude no los tiene todos en la ventana. Además, los estilos difieren desde el primero.',
            en: 'It is the script that goes through the titles, so Claude doesn’t have them all in its window. The styles also differ from the first one on.',
          },
        },
        {
          id: 'no-self-check',
          text: {
            es: 'Nadie pidió a Claude que comprobara su propio resultado antes de entregarlo.',
            en: 'Nobody asked Claude to check its own result before handing it over.',
          },
          correct: false,
          why: {
            es: 'Claude compararía su versión con la misma frase, y las tres la cumplen. Falta un resultado esperado con el que comparar.',
            en: 'Claude would compare its version with the same sentence, and all three fit it. What is missing is an expected result to compare with.',
          },
        },
      ],
    },
    {
      id: 'quiz-moving-boxes',
      type: 'single',
      objective: 'show-with-examples',
      prompt: {
        es: 'Una empresa de mudanzas usa Claude Code para ordenar sus listas de cajas. El resultado junta «caja 1» con «caja 10». El encargado ya lo explicó dos veces en la misma conversación y el error sigue. ¿Cuál es el mejor paso siguiente?',
        en: 'A moving company uses Claude Code to tidy up its lists of boxes. The result merges “box 1” with “box 10”. The person in charge has explained this twice in the same conversation, and the error is still there. What is the best next step?',
      },
      options: [
        {
          id: 'clear-and-show',
          text: {
            es: 'Usar `/clear` y escribir un prompt con esas dos cajas y el resultado esperado',
            en: 'Run `/clear` and write a prompt with those two boxes and the expected result',
          },
          correct: true,
          why: {
            es: 'Dos explicaciones no bastaron, y este prompt muestra el resultado correcto en lugar de describirlo. Además, Claude empieza sin los dos intentos que salieron mal.[^cc-best-practices]',
            en: 'Two explanations were not enough, and this prompt shows the right result instead of describing it. Claude also starts without the two attempts that went wrong.[^cc-best-practices]',
          },
        },
        {
          id: 'third-explanation',
          text: {
            es: 'Corregirlo una tercera vez ahí mismo, con una explicación más larga del error',
            en: 'Correct it a third time right there, with a longer explanation of the error',
          },
          correct: false,
          why: {
            es: 'Sería otra descripción, y las dos anteriores no bastaron. También se suma a una conversación con dos intentos que salieron mal.',
            en: 'It would be one more description, and the earlier two were not enough. It also adds to a conversation with two attempts that went wrong.',
          },
        },
        {
          id: 'same-prompt-again',
          text: {
            es: 'Usar `/clear` y enviar otra vez el primer prompt, tal como estaba al principio',
            en: 'Run `/clear` and send the first prompt again, the way it was at the start',
          },
          correct: false,
          why: {
            es: 'La conversación queda limpia, pero el prompt deja abierta la misma duda. Falta agregarle lo que enseñaron las dos correcciones.',
            en: 'The conversation is clean, but the prompt leaves the same question open. It still needs what the two corrections taught.',
          },
        },
        {
          id: 'ask-for-reasons',
          text: {
            es: 'Pedirle que explique por qué se equivoca y que lo tenga en cuenta en adelante',
            en: 'Ask it to explain why it gets this wrong and to keep that in mind from now on',
          },
          correct: false,
          why: {
            es: 'Una explicación del error no dice cuál es el resultado correcto. También alarga la conversación que ya tiene dos intentos fallidos.',
            en: 'An explanation of the error doesn’t say what the right result is. It also adds to a conversation that already has two failed attempts.',
          },
        },
      ],
    },
    {
      id: 'quiz-missing-phones',
      type: 'single',
      objective: 'fix-edge-cases',
      prompt: {
        es: 'Una escuela de idiomas pasa su lista de alumnos a otro sistema. El script guardaba «0000» cuando faltaba el teléfono. El equipo escribió «maneje mejor los vacíos», y la versión nueva elimina a los alumnos sin teléfono. ¿Qué explica el segundo fallo?',
        en: 'A language school moves its list of students to another system. The script used to store “0000” when the phone number was missing. The team wrote “handle empty values better”, and the new version drops students who have no phone number. What explains the second failure?',
      },
      options: [
        {
          id: 'no-expected-row',
          text: {
            es: 'El mensaje no decía qué debe quedar en la fila cuando falta el teléfono.',
            en: 'The message didn’t say what the row should contain when the phone is missing.',
          },
          correct: true,
          why: {
            es: 'Eliminar la fila también es una manera de «manejar» un vacío. Hacía falta un caso con la fila que entra y la que debe salir, con el teléfono en `NULL`.',
            en: 'Dropping the row is also a way to “handle” an empty value. The message needed a case with the row that goes in and the row that should come out, with the phone as `NULL`.',
          },
        },
        {
          id: 'no-emphasis',
          text: {
            es: 'El mensaje no llevaba énfasis, y Claude lo tomó como una sugerencia menor.',
            en: 'The message had no emphasis, and Claude took it as a minor suggestion.',
          },
          correct: false,
          why: {
            es: 'Claude sí hizo caso, porque cambió lo que hacía con los vacíos. Escribirlo en mayúsculas tampoco diría qué resultado espera la escuela.',
            en: 'Claude did act on it, since it changed what it does with empty values. Capital letters wouldn’t say which result the school expects either.',
          },
        },
        {
          id: 'no-other-errors',
          text: {
            es: 'El mensaje trataba un solo error, y convenía juntarlo con los demás del script.',
            en: 'The message was about one error, and it should have gone with the script’s others.',
          },
          correct: false,
          why: {
            es: 'Aquí hay un solo error, y lo que faltó fue su resultado esperado. Juntar errores ayuda cuando el arreglo de uno cambia otro.',
            en: 'There is only one error here, and what was missing was its expected result. Putting errors together helps when fixing one changes another.',
          },
        },
        {
          id: 'no-history',
          text: {
            es: 'El mensaje no explicaba por qué el sistema viejo permitía teléfonos vacíos.',
            en: 'The message didn’t explain why the old system allowed empty phone numbers.',
          },
          correct: false,
          why: {
            es: 'La historia del sistema viejo no dice qué guardar en el nuevo. Claude necesitaba el resultado de una fila sin teléfono.',
            en: 'The old system’s history doesn’t say what to store in the new one. Claude needed the result for a row with no phone number.',
          },
        },
      ],
    },
    {
      id: 'quiz-three-failures',
      type: 'single',
      objective: 'iterate-with-tests',
      prompt: {
        es: 'Una empresa de alarmas escribió las pruebas antes que el código. Con la primera versión de Claude pasan 18 y fallan 3. Las pruebas corren en una computadora a la que Claude no tiene acceso. ¿Qué conviene enviarle para la ronda siguiente?',
        en: 'An alarm company wrote the tests before the code. With Claude’s first version, 18 pass and 3 fail. The tests run on a machine Claude has no access to. What should the company send it for the next round?',
      },
      options: [
        {
          id: 'failure-details',
          text: {
            es: 'Los 3 fallos, con lo que entró, lo que se esperaba y lo que salió en cada uno',
            en: 'The 3 failures, with what went in, what was expected and what came out of each',
          },
          correct: true,
          why: {
            es: 'Cada fallo muestra en qué se aparta el código de lo esperado. Como Claude no puede correr las pruebas, ese detalle solo le llega si alguien se lo envía.',
            en: 'Each failure shows where the code departs from what was expected. Since Claude can’t run the tests, it only gets that detail if someone sends it.',
          },
        },
        {
          id: 'count-only',
          text: {
            es: 'El aviso de que fallan 3 de 21 pruebas, y que revise el código con más cuidado',
            en: 'A note that 3 of 21 tests fail, and that it should review the code more carefully',
          },
          correct: false,
          why: {
            es: 'Claude sabría que algo falla, pero no qué. Al adivinar, podría cambiar partes que ya funcionan.',
            en: 'Claude would know that something fails, but not what. If it guesses, it could change parts that already work.',
          },
        },
        {
          id: 'change-tests',
          text: {
            es: 'Las 3 pruebas que fallan, para que las ajuste a lo que el código devuelve hoy',
            en: 'The 3 failing tests, for Claude to adjust to what the code returns today',
          },
          correct: false,
          why: {
            es: 'Las pruebas dicen lo que la empresa necesita. Si se ajustan al código, pasan las 21 y los 3 errores siguen ahí.',
            en: 'The tests say what the company needs. If they are adjusted to the code, all 21 pass and the 3 errors are still there.',
          },
        },
        {
          id: 'start-over',
          text: {
            es: 'Una descripción más completa del programa, para que lo escriba desde el principio',
            en: 'A fuller description of the program, for Claude to write it again from the start',
          },
          correct: false,
          why: {
            es: 'Se arriesgan las 18 que ya pasan, y la descripción no señala los 3 errores. Los fallos le dicen a Claude dónde mirar.',
            en: 'That puts the 18 that already pass at risk, and the description doesn’t point to the 3 errors. The failures tell Claude where to look.',
          },
        },
      ],
    },
    {
      id: 'quiz-new-year-bookings',
      type: 'single',
      objective: 'iterate-with-tests',
      prompt: {
        es: 'En una agencia de viajes, Claude escribió un módulo de reservas y después, a partir de ese código, sus pruebas. Todas pasan. En uso real, las reservas que cruzan el fin de año se cobran mal. ¿Qué cambio en la manera de trabajar ataca la causa?',
        en: 'At a travel agency, Claude wrote a booking module and then, from that code, its tests. They all pass. In real use, bookings that run past New Year’s Eve are charged wrongly. Which change in the way of working addresses the cause?',
      },
      options: [
        {
          id: 'tests-from-requirements',
          text: {
            es: 'Escribir las pruebas antes que el código, con los cobros que la agencia espera',
            en: 'Write the tests before the code, with the charges the agency expects',
          },
          correct: true,
          why: {
            es: 'Las pruebas sacadas del código confirman lo que el código ya hace, incluidos sus errores. Escritas antes, parten del cobro correcto.',
            en: 'Tests drawn from the code confirm what the code already does, errors included. Written first, they start from the right charge.',
          },
        },
        {
          id: 'more-of-the-same',
          text: {
            es: 'Pedir el doble de pruebas a partir del mismo código, con más combinaciones',
            en: 'Ask for twice as many tests from the same code, with more combinations',
          },
          correct: false,
          why: {
            es: 'Una prueba sacada de ese código daría por bueno el cobro equivocado. Habría más pruebas aprobadas y el mismo error.',
            en: 'A test drawn from that code would accept the wrong charge as right. There would be more passing tests and the same error.',
          },
        },
        {
          id: 'run-more-often',
          text: {
            es: 'Correr las mismas pruebas con cada cambio, para detectar antes los errores',
            en: 'Run the same tests with every change, to catch errors earlier',
          },
          correct: false,
          why: {
            es: 'El cobro estuvo mal desde el principio y ninguna de esas pruebas lo contradice. Correrlas con cada cambio sirve para notar cuándo algo deja de funcionar.',
            en: 'The charge was wrong from the start, and none of those tests contradicts it. Running them with every change helps you notice when something stops working.',
          },
        },
        {
          id: 'closer-reading',
          text: {
            es: 'Pedir a Claude que lea el módulo con más atención al terminar de escribirlo',
            en: 'Ask Claude to read the module more closely once it has finished writing it',
          },
          correct: false,
          why: {
            es: 'Claude leería el módulo sin saber cuál es el cobro correcto. Ese dato tiene que venir de la agencia.',
            en: 'Claude would read the module without knowing what the right charge is. That has to come from the agency.',
          },
        },
      ],
    },
    {
      id: 'quiz-gym-tasks',
      type: 'single',
      objective: 'ask-for-interview',
      prompt: {
        es: 'El equipo de una cadena de gimnasios tiene cuatro tareas para Claude. ¿En cuál le conviene más pedir que Claude haga preguntas antes de escribir código?',
        en: 'The team at a chain of gyms has four tasks for Claude. In which one does it help most to have Claude ask questions before it writes any code?',
      },
      options: [
        {
          id: 'waiting-list',
          text: {
            es: 'Una lista de espera con avisos automáticos, algo que nadie del equipo ha construido',
            en: 'A waiting list with automatic notices, something nobody on the team has ever built',
          },
          correct: true,
          why: {
            es: 'El tema es nuevo para el equipo y tiene decisiones que quizá no ve, como cuánto tiempo se guarda un lugar o qué pasa si el aviso no llega.',
            en: 'The domain is new to the team and has decisions it may not see, such as how long to hold a place or what happens if the notice never arrives.',
          },
        },
        {
          id: 'button-text',
          text: {
            es: 'Un texto nuevo para el botón de pago, con la frase ya aprobada por la gerencia',
            en: 'A new text for the payment button, with the wording already approved by management',
          },
          correct: false,
          why: {
            es: 'No queda nada por decidir. Las preguntas solo retrasarían un cambio de una línea.',
            en: 'There is nothing left to decide. Questions would only delay a one-line change.',
          },
        },
        {
          id: 'reproduced-bug',
          text: {
            es: 'Un error en las cuotas, con una prueba que lo reproduce y el monto que debe salir',
            en: 'An error in the fees, with a test that reproduces it and the amount that should come out',
          },
          correct: false,
          why: {
            es: 'La prueba ya dice qué está mal y cuándo queda bien. Claude puede corregir y volver a correrla.',
            en: 'The test already says what is wrong and when it is right. Claude can fix the code and run it again.',
          },
        },
        {
          id: 'date-conversion',
          text: {
            es: 'Una conversión de horarios, con tres ejemplos que muestran la entrada y la salida',
            en: 'A conversion of class times, with three examples that show the input and the output',
          },
          correct: false,
          why: {
            es: 'Los ejemplos ya fijan el resultado. La entrevista ayuda cuando todavía no se sabe qué hay que decidir.',
            en: 'The examples already settle the result. An interview helps when nobody knows yet what there is to decide.',
          },
        },
      ],
    },
    {
      id: 'quiz-radio-player',
      type: 'single',
      objective: 'group-the-fixes',
      prompt: {
        es: 'Una emisora de radio envía a Claude un mensaje con seis arreglos de su sitio web que no tienen relación entre sí. Después, el reproductor deja de funcionar y nadie sabe cuál de los seis lo causó. ¿Cómo conviene pedir unos arreglos así la próxima vez?',
        en: 'A radio station sends Claude one message with six fixes for its website that have nothing to do with each other. Afterwards the player stops working, and nobody knows which of the six caused it. How should the station ask for fixes like these next time?',
      },
      options: [
        {
          id: 'one-and-check',
          text: {
            es: 'Uno tras otro, con una comprobación del sitio después de cada cambio',
            en: 'One after another, with a check of the site after each change',
          },
          correct: true,
          why: {
            es: 'Los arreglos son independientes, así que Claude no necesita ver los seis para hacer bien uno. Al comprobar cada cambio, se ve cuál rompe el reproductor.',
            en: 'The fixes are independent, so Claude doesn’t need to see all six to get one right. Checking each change shows which one breaks the player.',
          },
        },
        {
          id: 'warning-about-player',
          text: {
            es: 'Juntos otra vez, con la advertencia de no tocar nada del reproductor',
            en: 'Together again, with a warning not to touch anything in the player',
          },
          correct: false,
          why: {
            es: 'El próximo fallo puede estar en otra parte, y de nuevo habría seis cambios sospechosos. La advertencia solo cuida lo que ya se rompió.',
            en: 'The next failure may be somewhere else, and again there would be six suspects. The warning only protects what has already broken.',
          },
        },
        {
          id: 'longer-descriptions',
          text: {
            es: 'Juntos otra vez, con una descripción más detallada de cada uno de los seis',
            en: 'Together again, with a more detailed description of each of the six',
          },
          correct: false,
          why: {
            es: 'Los seis llegarían otra vez como un solo cambio, y no se sabría cuál causó un fallo. El detalle ayuda a que cada arreglo salga bien, y no separa uno de otro.',
            en: 'All six would arrive as a single change again, and nobody would know which one caused a failure. The detail helps each fix come out right and doesn’t separate one from another.',
          },
        },
        {
          id: 'two-groups',
          text: {
            es: 'En dos mensajes de tres arreglos, para que cada cambio sea más pequeño',
            en: 'In two messages of three fixes, so that each change is smaller',
          },
          correct: false,
          why: {
            es: 'Quedarían tres sospechosos en lugar de seis. Como los arreglos no se afectan, no hay motivo para agruparlos.',
            en: 'That leaves three suspects instead of six. Since the fixes don’t affect each other, there is no reason to group them.',
          },
        },
      ],
    },
    {
      id: 'quiz-flight-times',
      type: 'single',
      objective: 'group-the-fixes',
      prompt: {
        es: 'Una aerolínea regional revisa su programa de vuelos y encuentra varios problemas. ¿Qué par conviene explicarle a Claude en un mismo mensaje detallado?',
        en: 'A regional airline goes over its flight program and finds several problems. Which pair should it explain to Claude in the same detailed message?',
      },
      options: [
        {
          id: 'departure-and-arrival',
          text: {
            es: 'La hora de salida se guarda sin zona horaria, y la de llegada se calcula con ella.',
            en: 'The departure time is stored without a time zone, and the arrival time is worked out from it.',
          },
          correct: true,
          why: {
            es: 'La hora de llegada depende de la de salida, así que arreglar una cambia la otra. Claude necesita ver las dos para que ambas queden bien.',
            en: 'The arrival time depends on the departure time, so fixing one changes the other. Claude needs to see both for both to come out right.',
          },
        },
        {
          id: 'logo-and-link',
          text: {
            es: 'El logotipo se ve borroso en el teléfono, y la página de ayuda tiene un enlace roto.',
            en: 'The logo looks blurry on phones, and the help page has a link that no longer works.',
          },
          correct: false,
          why: {
            es: 'Son dos partes distintas, y arreglar una no cambia la otra. Se piden una tras otra.',
            en: 'They are two separate parts, and fixing one doesn’t change the other. Ask for one after the other.',
          },
        },
        {
          id: 'report-and-button',
          text: {
            es: 'El informe mensual tarda mucho en abrirse, y el botón de imprimir tiene un nombre confuso.',
            en: 'The monthly report takes a long time to open, and the print button has a confusing name.',
          },
          correct: false,
          why: {
            es: 'Que los dos estén en la misma pantalla no los conecta. El nombre del botón no influye en lo que tarda el informe.',
            en: 'Sharing a screen doesn’t connect them. The name of the button has no effect on how long the report takes.',
          },
        },
        {
          id: 'phone-and-search',
          text: {
            es: 'La página de contacto tiene un teléfono viejo, y la búsqueda falla con las tildes.',
            en: 'The contact page has an old phone number, and the search fails on words with accents.',
          },
          correct: false,
          why: {
            es: 'Cada uno tiene su propia causa y se comprueba aparte. En un mismo cambio sería más difícil saber cuál rompió algo.',
            en: 'Each has its own cause and is checked separately. In a single change, it would be harder to know which one broke something.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-varying-results',
      front: {
        es: 'La descripción es detallada y el resultado cambia cada vez. ¿Qué agrega?',
        en: 'The description is detailed and the result changes each time. What do you add?',
      },
      back: {
        es: 'Dos o tres ejemplos concretos de entrada y salida. Cada uno resuelve una duda distinta.',
        en: 'Two or three concrete input/output examples, each settling a different question.',
      },
    },
    {
      id: 'card-null-case',
      front: {
        es: 'Un script de migración convierte los vacíos en 0. ¿Cómo pide el arreglo?',
        en: 'A migration script turns empty values into 0. How do you ask for the fix?',
      },
      back: {
        es: 'Con un caso concreto: entra un vacío, sale `NULL` y la fila se conserva.',
        en: 'With a specific case: an empty value goes in, `NULL` comes out, and the row is kept.',
      },
    },
    {
      id: 'card-suite-covers',
      front: {
        es: '¿Qué tres cosas cubre un conjunto de pruebas (test suite) escrito antes del código?',
        en: 'Which three things does a test suite written before the code cover?',
      },
      back: {
        es: 'El comportamiento esperado, los casos límite y el rendimiento.',
        en: 'Expected behavior, edge cases and performance.',
      },
    },
    {
      id: 'card-share-failure',
      front: {
        es: 'Falla una prueba. ¿Qué tres datos le envía a Claude?',
        en: 'A test fails. Which three pieces of information do you send Claude?',
      },
      back: {
        es: 'Lo que entró, lo que se esperaba y lo que salió.',
        en: 'What went in, what was expected and what came out.',
      },
    },
    {
      id: 'card-interview',
      front: {
        es: '¿Cuándo conviene el patrón de entrevista (interview pattern)?',
        en: 'When does the interview pattern help?',
      },
      back: {
        es: 'Antes de programar en un tema que usted no domina, para que aparezcan decisiones que no había previsto.',
        en: 'Before building in a domain you don’t know well, to bring up decisions you had not foreseen.',
      },
    },
    {
      id: 'card-interacting',
      front: {
        es: 'El arreglo de un problema cambia otro. ¿Un mensaje o dos?',
        en: 'Fixing one problem changes another. One message or two?',
      },
      back: {
        es: 'Uno solo, detallado, con los dos problemas y la relación entre ellos.',
        en: 'One detailed message, with both problems and how they relate.',
      },
    },
    {
      id: 'card-independent',
      front: {
        es: 'Hay cuatro problemas independientes. ¿Cómo los pide?',
        en: 'There are four independent problems. How do you ask for the fixes?',
      },
      back: {
        es: 'Uno tras otro, con una comprobación después de cada cambio.',
        en: 'One after another, with a check after each change.',
      },
    },
  ],
}
