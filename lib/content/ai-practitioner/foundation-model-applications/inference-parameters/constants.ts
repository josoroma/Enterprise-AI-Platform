import type { Lesson } from '@/lib/content/schema'

export const INFERENCE_PARAMETERS: Lesson = {
  id: 'inference-parameters',
  title: {
    es: 'La temperatura y la longitud cambian la respuesta',
    en: 'Temperature and length change the answer',
  },
  summary: {
    es: 'Un mismo modelo le pone nombre a un jabón, clasifica mensajes y escribe una tarjeta, y cada trabajo pide su propio ajuste. Mueva la temperatura, Top P, Top K y el límite de longitud para ver qué cambia cada uno y qué no puede arreglar ninguno.',
    en: 'One model names a soap, labels messages and writes a card, and each job needs its own settings. Move temperature, Top P, Top K and the length limit to see what each one changes and what none of them can fix.',
  },
  minutes: 32,
  reviewed: '2026-12-15',
  objectives: [
    {
      id: 'explain-temperature',
      text: {
        es: 'Explicar qué cambia en la respuesta al subir o bajar la temperatura, y qué sigue igual.',
        en: 'Explain what changes in the answer when you raise or lower the temperature, and what stays the same.',
      },
      tasks: ['3.1'],
      sections: [
        'one-question-many-answers',
        'temperature',
        'settings-per-job',
      ],
    },
    {
      id: 'compare-top-p-top-k',
      text: {
        es: 'Distinguir lo que hacen la temperatura, Top P y Top K.',
        en: 'Tell apart what temperature, Top P and Top K do.',
      },
      tasks: ['3.1'],
      sections: ['temperature', 'shortlist-of-words'],
    },
    {
      id: 'control-length',
      text: {
        es: 'Predecir el efecto de un límite de salida y de un prompt más largo, y pedir una respuesta breve.',
        en: 'Predict the effect of an output limit and of a longer prompt, and ask for a short answer.',
      },
      tasks: ['3.1'],
      sections: ['length'],
    },
    {
      id: 'set-for-a-job',
      text: {
        es: 'Elegir la configuración adecuada para una tarea creativa o una tarea exacta.',
        en: 'Choose suitable settings for a creative task or an exact one.',
      },
      tasks: ['3.1'],
      sections: ['settings-per-job'],
    },
  ],
  sections: [
    {
      id: 'one-question-many-answers',
      title: {
        es: 'El modelo tiene varias palabras posibles y elige una',
        en: 'The model has several possible words and picks one',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Fiorella Mora hace jabones a mano en Grecia, Costa Rica. Esta semana estrena uno de avena que todavía no tiene nombre. Le da a un modelo de lenguaje el comienzo «Jabón de avena con», y el modelo sigue con «miel». Envía lo mismo otra vez y lee «romero», que a ella no se le había ocurrido. Para poner nombres, esa variedad le sirve.',
            en: 'Fiorella Mora makes soap by hand in Grecia, Costa Rica. This week she has a new oat soap that doesn’t have a name yet. She gives a language model the start “Oat soap with”, and the model goes on with “honey”. She sends the same thing again and reads “rosemary”, which hadn’t occurred to her. For naming soaps, that variety helps.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Con el mismo modelo le pone una etiqueta a cada mensaje de sus clientes en una hoja de cálculo: consulta, reclamo, compra, saludo u otro. El lunes, «¿Dónde está mi pedido?» quedó como consulta, y el martes un mensaje idéntico quedó como reclamo. Si la etiqueta cambia así, no puede saber cuántos reclamos tuvo en la semana. Aquí necesita la misma respuesta cada vez.',
            en: 'She uses the same model to label each customer message in a spreadsheet: question, complaint, purchase, greeting or other. On Monday, “Where is my order?” was labeled a question, and on Tuesday an identical message was labeled a complaint. If the label changes like that, she can’t tell how many complaints she got that week. Here she needs the same answer every time.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El modelo hace lo mismo en los dos trabajos. Escribe token por token, y un token puede ser una palabra, una parte de una palabra o un signo de puntuación. En cada paso calcula qué tan probable es cada token que podría seguir y sortea uno según esas posibilidades.[^bedrock-inference-parameters]',
            en: 'The model does the same thing in both jobs. It writes token by token, and a token can be a word, part of a word or a punctuation mark. At each step it works out how likely each possible next token is, and draws one according to those odds.[^bedrock-inference-parameters]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Fiorella puede cambiar ese sorteo sin tocar el prompt, que es todo el texto que recibe el modelo en una solicitud. Usar un modelo ya entrenado con un caso nuevo se llama inferencia (inference). Por eso, un valor que usted ajusta en ese momento para influir en la respuesta es un [[inference-parameter|parámetro de inferencia]] (inference parameter).[^bedrock-key-terms]',
            en: 'Fiorella can change that draw without touching the prompt, which is all the text the model receives in one request. Using a trained model on a new case is called inference (inferencia). So a value you adjust at that moment to influence the answer is an [[inference-parameter|inference parameter]] (parámetro de inferencia).[^bedrock-key-terms]',
          },
        },
      ],
    },
    {
      id: 'temperature',
      title: {
        es: 'La temperatura decide cuánto se arriesga el modelo',
        en: 'Temperature decides how much risk the model takes',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'En el laboratorio están los dos trabajos de Fiorella, y cada barra indica las posibilidades de una palabra. Pida 20 respuestas para el nombre del jabón y cuente cuántas palabras distintas salen. Suba y baje la temperatura, y mire las barras. Haga lo mismo con el tipo del mensaje y averigüe si algún valor sirve para los dos trabajos. Deje Top P y Top K como están: los usará en la próxima sección.',
            en: 'The lab has Fiorella’s two jobs, and each bar shows the odds of one word. Ask for 20 answers for the soap name and count how many different words come out. Move the temperature up and down, and watch the bars. Do the same with the message type, and find out whether any value suits both jobs. Leave Top P and Top K as they are: you’ll use them in the next section.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'next-token',
            mode: 'odds',
            texts: [
              {
                id: 'name',
                label: { es: 'Nombre de un jabón', en: 'Name of a soap' },
                prompt: { es: 'Jabón de avena con', en: 'Oat soap with' },
                words: [
                  { text: { es: 'miel', en: 'honey' }, score: 2.2 },
                  { text: { es: 'limón', en: 'lemon' }, score: 1.8 },
                  { text: { es: 'romero', en: 'rosemary' }, score: 1.3 },
                  { text: { es: 'sal', en: 'salt' }, score: 0.7 },
                  { text: { es: 'luna', en: 'moon' }, score: 0.1 },
                ],
                aim: 'varied',
              },
              {
                id: 'message',
                label: { es: 'Tipo de un mensaje', en: 'Type of a message' },
                prompt: {
                  es: 'Mensaje: «¿Dónde está mi pedido?». Tipo:',
                  en: 'Message: “Where is my order?” Type:',
                },
                words: [
                  { text: { es: 'consulta', en: 'question' }, score: 5 },
                  { text: { es: 'reclamo', en: 'complaint' }, score: 4 },
                  { text: { es: 'compra', en: 'purchase' }, score: 1.2 },
                  { text: { es: 'saludo', en: 'greeting' }, score: 0.8 },
                  { text: { es: 'otro', en: 'other' }, score: 0.2 },
                ],
                aim: 'steady',
              },
            ],
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La [[temperature|temperatura]] (temperature) cambia cómo se reparten las posibilidades. Si baja, los tokens más probables salen más a menudo. Si sube, ganan terreno los menos probables.[^bedrock-inference-parameters] En el laboratorio va de 0 a 1, igual que en `Converse`, una operación con la que una aplicación envía solicitudes a los modelos de Amazon Bedrock.[^bedrock-inference-configuration]',
            en: '[[temperature|Temperature]] (temperatura) changes how the odds are spread among the tokens. When it goes down, the likeliest tokens come out more often. When it goes up, the less likely ones gain ground.[^bedrock-inference-parameters] In the lab it runs from 0 to 1, as it does in `Converse`, an operation that applications use to send requests to the models in Amazon Bedrock.[^bedrock-inference-configuration]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En el nombre del jabón, «miel» tiene el 87% de las posibilidades con temperatura 0.2, el 60% con 0.5 y el 41% con 1. Lo que pierde «miel» pasa a las otras palabras. Con 1, hasta «luna» aparece entre las 20 respuestas.',
            en: 'For the soap name, “honey” has 87% of the odds at temperature 0.2, 60% at 0.5 and 41% at 1. What “honey” loses goes to the other words. At 1, even “moon” turns up among the 20 answers.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En el mensaje, «consulta» tiene mucha ventaja y pierde menos: pasa del 99% con 0.2 al 71% con 1. Con 0.3 ya se cuela un «reclamo» entre las 20 respuestas, y con 0.2 salen las 20 iguales.',
            en: 'For the message type, “question” is far ahead and loses less: it goes from 99% at 0.2 to 71% at 1. At 0.3, a “complaint” already slips in among the 20 labels, and at 0.2 all 20 are the same.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Ninguna temperatura sirve para los dos trabajos. El nombre necesita 0.5 o más para dar cuatro palabras distintas, y el mensaje, 0.2 o menos para repetir la misma. Estas cifras son inventadas, y el laboratorio solo tiene cinco palabras. Para un modelo real, busque el valor probando con sus propios casos.',
            en: 'No single temperature suits both jobs. The name needs 0.5 or more to give four different words, and the message needs 0.2 or less to repeat the same one. These figures are invented, and the lab only has five words. For a real model, find the value by testing with your own cases.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-flower-cards',
            type: 'single',
            objective: 'explain-temperature',
            prompt: {
              es: 'Inés tiene una floristería, y un modelo escribe el saludo de cada tarjeta. Como casi todos empiezan igual, sube la temperatura de 0.2 a 0.9 y no cambia nada más. ¿Qué es lo más probable que pase?',
              en: 'Inés has a flower shop, and a model writes the greeting on each card. Almost all of them start the same way, so she raises the temperature from 0.2 to 0.9 and changes nothing else. What is most likely to happen?',
            },
            options: [
              {
                id: 'less-likely-words',
                text: {
                  es: 'Los saludos varían más, porque salen palabras menos probables.',
                  en: 'The greetings vary more, because less likely words come out.',
                },
                correct: true,
                why: {
                  es: 'Las posibilidades quedan mejor repartidas. También puede salir algo raro de vez en cuando, así que Inés debe leer cada saludo antes de enviarlo.',
                  en: 'The odds are spread more evenly. Something strange may also come out now and then, so Inés should read each greeting before she sends it.',
                },
              },
              {
                id: 'knows-more',
                text: {
                  es: 'Los saludos mejoran, porque el modelo usa más de lo que aprendió.',
                  en: 'The greetings improve, because the model uses more of what it learned.',
                },
                correct: false,
                why: {
                  es: 'El modelo sabe lo mismo con cualquier temperatura. Solo cambia el sorteo entre los tokens que ya consideraba posibles.',
                  en: 'The model knows the same at any temperature. All that changes is the draw among tokens it already considered possible.',
                },
              },
              {
                id: 'longer',
                text: {
                  es: 'Los saludos se alargan, porque el modelo tiene más espacio para escribir.',
                  en: 'The greetings get longer, because the model has more room to write.',
                },
                correct: false,
                why: {
                  es: 'El espacio depende de otro parámetro, el máximo de tokens de salida. La temperatura no lo cambia.',
                  en: 'The room depends on another parameter, the maximum number of output tokens. Temperature doesn’t change it.',
                },
              },
              {
                id: 'avoids-repeats',
                text: {
                  es: 'Los saludos no se repiten, porque el modelo compara cada uno con los anteriores.',
                  en: 'The greetings never repeat, because the model compares each one with the earlier ones.',
                },
                correct: false,
                why: {
                  es: 'En cada solicitud, el modelo solo ve lo que trae el prompt. Dos saludos iguales siguen siendo posibles, aunque ahora son menos frecuentes.',
                  en: 'In each request, the model only sees what the prompt contains. Two identical greetings are still possible, though less common now.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'shortlist-of-words',
      title: {
        es: 'Top P y Top K acortan la lista de candidatos',
        en: 'Top P and Top K shorten the list of candidates',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Fiorella quiere variedad, pero «Jabón de avena con luna» no le gusta. Vuelva al laboratorio de la sección anterior, elija el nombre del jabón y ponga la temperatura en 1. Baje Top K a 3 y mire, en el nombre y en el tipo del mensaje, qué palabras ya no pueden salir. Después ponga Top K otra vez en 5, baje Top P a 0.7 y mire otra vez los dos. Cuente cuántas palabras quedan cada vez.',
            en: 'Fiorella wants variety, but she doesn’t like “Oat soap with moon”. Go back to the lab in the previous section, choose the soap name and set the temperature to 1. Lower Top K to 3 and see which words can no longer come out, for the soap name and for the message type. Then put Top K back to 5, lower Top P to 0.7 and look at both again. Count how many words are left each time.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Cada token que puede salir en el sorteo es un candidato, y [[top-k|Top K]] deja un número fijo de ellos.[^bedrock-inference-parameters] Con 3 quedan las tres palabras más probables, tanto en el nombre como en el mensaje. Las demás quedan fuera, y «luna» es una de ellas.',
            en: 'Every token that can come out of the draw is a candidate, and [[top-k|Top K]] keeps a fixed number of them.[^bedrock-inference-parameters] At 3, the three likeliest words stay, for the soap name and the message type alike. The rest are out, and “moon” is one of them.',
          },
        },
        {
          kind: 'text',
          body: {
            es: '[[top-p|Top P]] se fija en cuánto suman las posibilidades. Toma los candidatos desde el más probable hasta juntar la parte que usted pide, que con 0.7 es el 70%.[^bedrock-inference-parameters][^bedrock-claude-messages] En el nombre quedan tres palabras, porque antes del recorte «miel» y «limón» sumaban 69% y todavía hacía falta «romero». En el mensaje queda una sola, porque «consulta» ya tenía el 71%. Cuando el modelo escribe un texto, el número de candidatos puede cambiar de un token al siguiente.[^bedrock-inference-parameters]',
            en: '[[top-p|Top P]] looks at what the odds add up to. It takes candidates from the likeliest down until they reach the share you ask for, which at 0.7 is 70%.[^bedrock-inference-parameters][^bedrock-claude-messages] For the name, three words are left, because before the cut “honey” and “lemon” added up to 69% and “rosemary” was still needed. For the message type, only one is left, because “question” already had 71%. As the model writes a text, the number of candidates can change from one token to the next.[^bedrock-inference-parameters]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Las palabras que quedan se reparten lo que tenían las eliminadas, y por eso en el laboratorio sus barras crecen. Con Top P en 0.7, «miel» sube del 41% al 48%, y «consulta», del 71% al 100%.',
            en: 'The words that are left share what the removed ones had, so their bars grow in the lab. With Top P at 0.7, “honey” rises from 41% to 48%, and “question” from 71% to 100%.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Qué pasa en el sorteo al mover cada parámetro',
            en: 'What moving each parameter does to the draw',
          },
          columns: [
            { es: 'Parámetro', en: 'Parameter' },
            { es: 'Si lo sube', en: 'If you raise it' },
            { es: 'Si lo baja', en: 'If you lower it' },
          ],
          rows: [
            [
              { es: 'Temperatura', en: 'Temperature' },
              {
                es: 'Siguen todos los candidatos, y los menos probables salen más',
                en: 'Every candidate stays, and the less likely come out more',
              },
              {
                es: 'Siguen todos, y los más probables salen más. Con 0, el laboratorio deja solo el primero',
                en: 'Every candidate stays, and the likeliest come out more. At 0, the lab leaves only the first',
              },
            ],
            [
              { es: 'Top K', en: 'Top K' },
              {
                es: 'Entran más candidatos: de 3 a 5, por ejemplo',
                en: 'More candidates get in: from 3 to 5, for example',
              },
              {
                es: 'Quedan menos, siempre los más probables',
                en: 'Fewer are left, always the likeliest',
              },
            ],
            [
              { es: 'Top P', en: 'Top P' },
              {
                es: 'Entran candidatos menos probables, hasta juntar una parte mayor',
                en: 'Less likely candidates get in, to reach a larger share',
              },
              {
                es: 'Bastan unos pocos, o uno solo, para juntar la parte',
                en: 'A few candidates, or just one, are enough to reach the share',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Hay modelos que no tienen los tres. La guía de Amazon Bedrock pone Top K entre los parámetros propios de ciertos modelos.[^bedrock-design-prompt] En los modelos Claude que aceptan estos parámetros, AWS indica cambiar la temperatura o Top P, y no los dos a la vez.[^bedrock-claude-messages] Si lee la documentación de Amazon Bedrock en español, encontrará «K superior» y «P superior».[^bedrock-inference-parameters-es]',
            en: 'Some models don’t have all three. The Amazon Bedrock guide lists Top K among the parameters that belong to certain models.[^bedrock-design-prompt] In the Claude models that accept these parameters, AWS says to change either temperature or Top P, but not both at once.[^bedrock-claude-messages] If you read the Amazon Bedrock documentation in Spanish, you’ll find them as “K superior” and “P superior”.[^bedrock-inference-parameters-es]',
          },
        },
      ],
    },
    {
      id: 'length',
      title: {
        es: 'El límite de longitud corta la respuesta, no la resume',
        en: 'The length limit cuts the answer off instead of summarizing it',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'El jueves, Fiorella imprime 30 tarjetas con los cuidados del jabón. Las escribió el modelo a partir de sus notas, que terminan con una advertencia para pieles sensibles. Al recortar la primera, lee la última línea: «Si le irrita la piel, deje de». Para gastar menos, ella había limitado cada respuesta a 60 tokens.',
            en: 'On Thursday, Fiorella prints 30 cards on how to look after the soap. The model wrote the text from her notes, which end with a warning for sensitive skin. As she cuts out the first card, she reads the last line: “If it irritates your skin, stop using”. To spend less, she had limited each answer to 60 tokens.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El laboratorio usa solo los cuidados y muestra dos respuestas con el mismo límite. La segunda viene de un prompt que pide lo mismo en una línea. Mueva el límite y mire dónde se corta cada una. Encuentre el valor más bajo con el que la primera termina y pulse «Responder con este valor». Después súbalo más para ver si el texto crece.',
            en: 'The lab uses only the care tips, and shows two answers with the same limit. The second comes from a prompt that asks for the same thing in one line. Move the limit and see where each one is cut. Find the lowest value that lets the first one finish and press “Answer with this value”. Then raise it further to see whether the text grows.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'next-token',
            mode: 'length',
            texts: [
              {
                id: 'as-asked',
                label: {
                  es: 'Cuidados, como se pidieron',
                  en: 'Care tips, as asked',
                },
                prompt: {
                  es: 'Explique cómo cuidar el jabón:',
                  en: 'Explain how to look after the soap:',
                },
                words: [
                  { text: { es: 'Guárdelo', en: 'Keep' }, score: 5 },
                  { text: { es: 'Déjelo', en: 'Leave' }, score: 1.5 },
                  { text: { es: 'Use', en: 'Use' }, score: 1 },
                  { text: { es: 'Este', en: 'This' }, score: 0.5 },
                ],
                rest: {
                  es: [
                    ' en',
                    ' una',
                    ' jab',
                    'onera',
                    ' con',
                    ' agujeros',
                    '.',
                    ' Déjelo',
                    ' secar',
                    ' entre',
                    ' un',
                    ' uso',
                    ' y',
                    ' otro',
                    '.',
                    ' Así',
                    ' dura',
                    ' más',
                    '.',
                  ],
                  en: [
                    ' it',
                    ' in',
                    ' a',
                    ' soap',
                    ' dish',
                    ' with',
                    ' holes',
                    '.',
                    ' Let',
                    ' it',
                    ' dry',
                    ' between',
                    ' uses',
                    '.',
                    ' That',
                    ' way',
                    ' it',
                    ' lasts',
                    ' longer',
                    '.',
                  ],
                },
              },
              {
                id: 'one-line',
                label: {
                  es: 'Lo mismo, en una línea',
                  en: 'The same, in one line',
                },
                prompt: {
                  es: 'Explique en una línea cómo cuidar el jabón:',
                  en: 'Explain in one line how to look after the soap:',
                },
                words: [
                  { text: { es: 'Guárdelo', en: 'Keep' }, score: 5 },
                  { text: { es: 'Déjelo', en: 'Leave' }, score: 1.5 },
                  { text: { es: 'Use', en: 'Use' }, score: 1 },
                  { text: { es: 'Este', en: 'This' }, score: 0.5 },
                ],
                rest: {
                  es: [
                    ' seco',
                    ',',
                    ' en',
                    ' una',
                    ' jab',
                    'onera',
                    ' con',
                    ' agujeros',
                    '.',
                  ],
                  en: [
                    ' it',
                    ' dry',
                    ',',
                    ' in',
                    ' a',
                    ' soap',
                    ' dish',
                    ' with',
                    ' holes',
                    '.',
                  ],
                },
              },
            ],
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El [[maximum-output-tokens|máximo de tokens de salida]] (maximum output tokens) es un tope. Cuando el modelo llega a él, deja de escribir aunque la frase esté a medias.[^bedrock-claude-messages] Con un límite de 10, la primera respuesta queda en «Guárdelo en una jabonera con agujeros. Déjelo secar». Con 20 termina, y con más límite dice lo mismo.',
            en: 'The [[maximum-output-tokens|maximum number of output tokens]] (máximo de tokens de salida) is a cap. When the model reaches it, it stops writing even in the middle of a sentence.[^bedrock-claude-messages] With a limit of 11, the first answer stops at “Keep it in a soap dish with holes. Let it”. At 21 it finishes, and with a higher limit it says the same.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Si quiere una respuesta corta y completa, pídala en el prompt: «en una línea», «en tres frases». En el laboratorio, la respuesta en una línea ocupa 10 tokens y sale completa con el mismo límite que cortó la otra. Deje el máximo por encima de lo que espera recibir. Así queda como freno para el gasto, por si un texto se alarga de más.',
            en: 'If you want an answer that is short and complete, ask for it in the prompt: “in one line”, “in three sentences”. In the lab, the one-line answer takes 11 tokens and comes out complete at the same limit that cut the other one. Keep the maximum above what you expect to get. It then acts as a brake on cost, in case a text runs on too long.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Otro parámetro detiene al modelo cuando escribe un texto concreto: la [[stop-sequence|secuencia de parada]] (stop sequence).[^bedrock-inference-parameters] El laboratorio no la muestra. Cuando Fiorella pide una lista numerada de nombres, pone «6.» como secuencia de parada. El modelo escribe cinco y se detiene al empezar el sexto.',
            en: 'Another parameter stops the model when it writes certain characters: the [[stop-sequence|stop sequence]] (secuencia de parada).[^bedrock-inference-parameters] The lab doesn’t show it. When Fiorella asks for a numbered list of names, she sets “6”. as the stop sequence. The model writes five and stops as it starts on the sixth.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La longitud de la entrada también influye. Con las notas en el prompt, el modelo escribe sobre este jabón y no sobre uno cualquiera, pero el texto que no ayuda compite por su atención.[^agentic-ai-lens-agentperf03-bp02] Un prompt más largo cuesta más si el modelo cobra por token,[^bedrock-pricing] y suele retrasar el comienzo de la respuesta.[^bedrock-latency-guide] Además, el prompt y la respuesta comparten la ventana de contexto (context window), la cantidad máxima de tokens que un modelo puede tener en cuenta a la vez.[^context-window-overflow]',
            en: 'The length of the input matters too. With the notes in the prompt, the model writes about this soap and not just any soap, but text that doesn’t help competes for the model’s attention.[^agentic-ai-lens-agentperf03-bp02] A longer prompt costs more if the model charges by the token,[^bedrock-pricing] and it usually delays the start of the answer.[^bedrock-latency-guide] The prompt and the answer also share the context window (ventana de contexto), the most tokens a model can take into account at one time.[^context-window-overflow]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-meeting-summary',
            type: 'single',
            objective: 'control-length',
            prompt: {
              es: 'Javier le pide a un modelo un resumen de una reunión en dos párrafos, que ocuparían unos 200 tokens. En la configuración, el máximo de tokens de salida está en 40. ¿Qué recibe?',
              en: 'Javier asks a model for a two-paragraph summary of a meeting, which would take about 200 tokens. In the settings, the maximum number of output tokens is 40. What does he get?',
            },
            options: [
              {
                id: 'cut-start',
                text: {
                  es: 'El comienzo del resumen, cortado al llegar a 40 tokens.',
                  en: 'The start of the summary, cut off when it reaches 40 tokens.',
                },
                correct: true,
                why: {
                  es: 'El modelo escribe como si hubiera espacio y se detiene en el tope. Faltará el final, que puede traer los acuerdos.',
                  en: 'The model writes as if it had room and stops at the cap. The end will be missing, and that may be where the decisions are.',
                },
              },
              {
                id: 'squeezed',
                text: {
                  es: 'Un resumen completo, que el modelo redujo hasta 40 tokens.',
                  en: 'A complete summary, which the model shortened to 40 tokens.',
                },
                correct: false,
                why: {
                  es: 'El tope no es una instrucción para el modelo. Si Javier quiere algo más corto, tiene que pedirlo en el prompt.',
                  en: 'The cap is not an instruction to the model. If Javier wants something shorter, he has to ask for it in the prompt.',
                },
              },
              {
                id: 'prompt-wins',
                text: {
                  es: 'Los dos párrafos enteros, porque el prompt pesa más que el máximo.',
                  en: 'Both paragraphs in full, because the prompt outweighs the maximum.',
                },
                correct: false,
                why: {
                  es: 'El máximo se cumple aunque el prompt pida más. Para recibir los dos párrafos, Javier debe subirlo por encima de 200.',
                  en: 'The maximum holds even when the prompt asks for more. To get both paragraphs, Javier has to raise it above 200.',
                },
              },
              {
                id: 'most-important',
                text: {
                  es: 'Las ideas principales, que el modelo elige para llenar los 40 tokens.',
                  en: 'The main ideas, which the model picks to fill the 40 tokens.',
                },
                correct: false,
                why: {
                  es: 'El corte cae donde esté el token 40, sin mirar qué es importante. Puede quedar a la mitad de una palabra.',
                  en: 'The cut falls wherever token 40 happens to be, no matter what is important. It can even land in the middle of a word.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'settings-per-job',
      title: {
        es: 'Cada tarea pide su propia configuración',
        en: 'Each job needs its own settings',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'AWS recomienda una temperatura más baja para respuestas más repetibles y una más alta para respuestas más creativas o distintas.[^bedrock-design-prompt] Fiorella agrega un trabajo más, copiar en su hoja la dirección que viene en cada mensaje, y guarda una configuración para cada uno.',
            en: 'AWS recommends a lower temperature for more repeatable answers and a higher one for more creative or varied ones.[^bedrock-design-prompt] Fiorella adds one more job, copying the address in each message into her spreadsheet, and saves separate settings for each.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'La configuración de Fiorella para cada trabajo',
            en: 'Fiorella’s settings for each job',
          },
          columns: [
            { es: 'Trabajo', en: 'Job' },
            { es: 'Temperatura', en: 'Temperature' },
            { es: 'Longitud', en: 'Length' },
          ],
          rows: [
            [
              { es: 'Nombres para un jabón', en: 'Names for a soap' },
              {
                es: 'Alta: quiere opciones distintas para elegir',
                en: 'High: she wants different options to choose from',
              },
              {
                es: 'Máximo bajo, porque un nombre es corto',
                en: 'Low maximum, because a name is short',
              },
            ],
            [
              { es: 'Tipo de un mensaje', en: 'Type of a message' },
              {
                es: 'Baja: dos mensajes iguales deben llevar la misma etiqueta',
                en: 'Low: two identical messages should get the same label',
              },
              {
                es: 'Máximo muy bajo, porque basta una palabra',
                en: 'Very low maximum, because one word is enough',
              },
            ],
            [
              {
                es: 'Dirección que viene en un mensaje',
                en: 'Address in a message',
              },
              {
                es: 'Baja: hay que copiar un dato, y la variedad estorba',
                en: 'Low: it has to copy a fact, and variety gets in the way',
              },
              {
                es: 'Máximo con espacio para una dirección larga',
                en: 'A maximum with room for a long address',
              },
            ],
            [
              { es: 'Tarjeta de cuidados', en: 'Care card' },
              {
                es: 'Baja: aquí la variedad no ayuda',
                en: 'Low: variety doesn’t help here',
              },
              {
                es: '«En cuatro frases» en el prompt, y un máximo con margen para que salga la advertencia',
                en: '“In four sentences” in the prompt, and a maximum with room for the warning',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Para llegar ahí, parta de los valores que trae el modelo, cambie un solo parámetro y compare con los mismos casos. Así sabe a qué cambio se debe cada diferencia. Esos valores iniciales, y los que admite cada parámetro, dependen del modelo.[^bedrock-inference-parameters]',
            en: 'To get there, start from the values the model comes with, change a single parameter and compare on the same cases. That way you know which change made the difference. Those starting values, and the ones you are allowed to set, depend on the model.[^bedrock-inference-parameters]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Con una temperatura baja, las respuestas se parecen más entre sí, pero no son más ciertas. Algunos modelos no aceptan este parámetro, y ni siquiera 0 garantiza dos respuestas idénticas (leído el 15 de diciembre de 2026).[^bedrock-inference-parameters][^claude-opus-4-7-card] Por eso Fiorella copia la lista de ingredientes de su receta y nunca se la pide al modelo.',
            en: 'At a low temperature the answers are more alike, but no more true. Some models do not accept this parameter, and even 0 does not guarantee two identical answers (read on December 15, 2026).[^bedrock-inference-parameters][^claude-opus-4-7-card] That is why Fiorella copies the list of ingredients from her recipe and never asks the model for it.',
          },
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'Tres nombres que se confunden',
            en: 'Three names that get mixed up',
          },
          body: {
            es: 'Los [[model-parameter|parámetros del modelo]] (model parameters) son los números que se ajustan durante el entrenamiento.[^what-is-hyperparameter-tuning] Un [[hyperparameter|hiperparámetro]] (hyperparameter) lo elige una persona antes de entrenar,[^what-is-hyperparameter-tuning] como el número de veces que el modelo repasará todos los ejemplos.[^bedrock-custom-model-hyperparameters] Los parámetros de inferencia los elige usted al usar el modelo ya entrenado.[^bedrock-key-terms] Cambiar la temperatura no le enseña nada al modelo.',
            en: '[[model-parameter|Model parameters]] (parámetros del modelo) are the numbers that are adjusted during training.[^what-is-hyperparameter-tuning] A [[hyperparameter|hyperparameter]] (hiperparámetro) is chosen by a person before training,[^what-is-hyperparameter-tuning] such as how many times the model will go through all the examples.[^bedrock-custom-model-hyperparameters] You choose inference parameters when you use the trained model.[^bedrock-key-terms] Changing the temperature doesn’t teach the model anything.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El jabón ya se llama «Jabón de avena con romero», un nombre que Fiorella escogió entre veinte. En la hoja, los mensajes iguales de la última semana llevan la misma etiqueta. Ella revisa algunos cada viernes, porque una etiqueta equivocada también se repetiría. Las 30 tarjetas nuevas traen la advertencia completa, y esta vez leyó una hasta la última línea antes de imprimir las demás.',
            en: 'The soap is now called “Oat soap with rosemary”, a name Fiorella picked out of twenty. In the spreadsheet, last week’s identical messages have the same label. She checks a few every Friday, because a wrong label would repeat too. The 30 new cards carry the whole warning, and this time she read one down to the last line before printing the rest.',
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'En cada paso, el modelo sortea el siguiente token según lo probable que es cada uno. Los parámetros de inferencia cambian ese sorteo o limitan la respuesta.',
      en: 'At each step, the model draws the next token according to how likely each one is. Inference parameters change that draw or limit the answer.',
    },
    {
      es: 'Con una temperatura baja, las respuestas se parecen más entre sí. Con una alta, varían más. En ninguno de los dos casos son más ciertas.',
      en: 'At a low temperature the answers are more alike. At a high one they vary more. In neither case are they more true.',
    },
    {
      es: 'Top K deja un número fijo de candidatos. Top P deja los más probables hasta juntar una parte de las posibilidades.',
      en: 'Top K keeps a fixed number of candidates. Top P keeps the likeliest ones until they add up to a share of the odds.',
    },
    {
      es: 'El máximo de tokens de salida corta la respuesta, no la resume. Si la quiere breve, pídalo en el prompt.',
      en: 'The maximum number of output tokens cuts the answer off instead of summarizing it. If you want it short, ask in the prompt.',
    },
    {
      es: 'En un prompt más largo caben más datos útiles, pero lo que no ayuda distrae al modelo. Además, un prompt largo gasta más tokens de entrada y suele retrasar el comienzo de la respuesta.',
      en: 'A longer prompt has room for more useful facts, but what doesn’t help distracts the model. A long prompt also uses more input tokens and usually delays the start of the answer.',
    },
    {
      es: 'Los parámetros del modelo se ajustan al entrenar, los hiperparámetros se eligen antes de entrenar y los de inferencia, al usar el modelo.',
      en: 'Model parameters are adjusted during training, hyperparameters are chosen before training, and inference parameters are chosen when you use the model.',
    },
  ],
  terms: [
    {
      id: 'inference-parameter',
      term: { es: 'parámetro de inferencia', en: 'inference parameter' },
      definition: {
        es: 'Valor que usted ajusta al usar un modelo para influir en la respuesta, como la temperatura o el máximo de tokens de salida.',
        en: 'A value you adjust when you use a model to influence the answer, such as temperature or the maximum number of output tokens.',
      },
    },
    {
      id: 'temperature',
      term: { es: 'temperatura', en: 'temperature' },
      definition: {
        es: 'Parámetro que hace las respuestas más parecidas entre sí si baja, y más variadas si sube.',
        en: 'A parameter that makes answers more alike when it goes down and more varied when it goes up.',
      },
    },
    {
      id: 'top-k',
      term: { es: 'Top K (K superior)', en: 'Top K' },
      definition: {
        es: 'Cuántos candidatos entran en el sorteo del siguiente token, contando desde el más probable.',
        en: 'How many candidates, counting from the likeliest down, stay in the draw for the next token.',
      },
    },
    {
      id: 'top-p',
      term: { es: 'Top P (P superior)', en: 'Top P' },
      definition: {
        es: 'Parte de las posibilidades que deben juntar los candidatos del sorteo, contando desde el más probable. Con 0.7 entran los que hagan falta para juntar el 70%.',
        en: 'The share of the odds that the candidates in the draw have to reach, counting from the likeliest down. At 0.7, as many get in as it takes to reach 70%.',
      },
    },
    {
      id: 'maximum-output-tokens',
      term: { es: 'máximo de tokens de salida', en: 'maximum output tokens' },
      definition: {
        es: 'Tope de tokens que puede tener una respuesta. Si el modelo llega a él, la respuesta queda cortada.',
        en: 'A cap on how many tokens an answer can have. If the model reaches it, the answer is cut off.',
      },
    },
    {
      id: 'stop-sequence',
      term: { es: 'secuencia de parada', en: 'stop sequence' },
      definition: {
        es: 'Texto corto que usted elige. El modelo se detiene en cuanto lo escribe.',
        en: 'A word or a few characters that you choose. The model stops as soon as it writes them.',
      },
    },
    {
      id: 'model-parameter',
      term: { es: 'parámetro del modelo', en: 'model parameter' },
      definition: {
        es: 'Cada uno de los números internos de un modelo que se ajustan durante el entrenamiento.',
        en: 'Each of the internal numbers of a model that are adjusted during training.',
      },
    },
    {
      id: 'hyperparameter',
      term: { es: 'hiperparámetro', en: 'hyperparameter' },
      definition: {
        es: 'Valor que una persona elige antes de entrenar un modelo para dirigir el entrenamiento.',
        en: 'A value a person chooses before training a model, to control how the training goes.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-soup-titles',
      type: 'single',
      objective: 'explain-temperature',
      prompt: {
        es: 'Karla publica recetas. Le pide a un modelo un título para una sopa, repite la solicitud diez veces y casi siempre lee el mismo. Quiere títulos distintos para comparar. La temperatura está en 0.1 y el modelo acepta todos los parámetros. ¿Qué cambio le sirve?',
        en: 'Karla publishes recipes. She asks a model for a title for a soup, repeats the request ten times and almost always reads the same one. She wants different titles to compare. The temperature is at 0.1 and the model accepts every parameter. Which change helps her?',
      },
      hint: {
        es: 'Busque el cambio que da más oportunidad a las palabras menos probables.',
        en: 'Look for the change that gives the less likely words a better chance.',
      },
      options: [
        {
          id: 'raise-temperature',
          text: {
            es: 'Subir la temperatura a 0.8, para repartir más las posibilidades',
            en: 'Raising the temperature to 0.8, to spread the odds out more',
          },
          correct: true,
          why: {
            es: 'Las palabras que casi nunca salían entran más a menudo en los títulos. Karla escoge después el que le gusta.',
            en: 'Words that hardly ever came out now make it into the titles more often. Karla then picks the one she likes.',
          },
        },
        {
          id: 'top-k-one',
          text: {
            es: 'Poner Top K en 1, para que cada título sea único',
            en: 'Setting Top K to 1, to make each title one of a kind',
          },
          correct: false,
          why: {
            es: 'Con Top K en 1 queda un solo candidato en cada paso, el más probable. Los títulos se parecerían todavía más.',
            en: 'With Top K at 1, a single candidate is left at each step, the likeliest. The titles would be even more alike.',
          },
        },
        {
          id: 'lower-top-p',
          text: {
            es: 'Bajar Top P a 0.1, para que el modelo revise más opciones',
            en: 'Lowering Top P to 0.1, so the model looks at more options',
          },
          correct: false,
          why: {
            es: 'Al bajar Top P entran menos candidatos. Con 0.1 suele bastar el primero.',
            en: 'Lowering Top P lets fewer candidates in. At 0.1 the first one is usually enough.',
          },
        },
        {
          id: 'raise-maximum',
          text: {
            es: 'Subir el máximo de salida, para que quepan más ideas',
            en: 'Raising the output maximum, so more ideas fit in',
          },
          correct: false,
          why: {
            es: 'El título ya cabe. Más espacio no cambia qué palabras elige el modelo.',
            en: 'The title already fits. More room doesn’t change which words the model picks.',
          },
        },
      ],
    },
    {
      id: 'practice-awning-colors',
      type: 'single',
      objective: 'compare-top-p-top-k',
      prompt: {
        es: 'Un modelo completa «El toldo es de color». Le da el 50% a «azul», el 30% a «verde», el 15% a «rojo» y el 5% a «gris». ¿Qué colores pueden salir con Top P en 0.8?',
        en: 'A model completes “The color of the awning is”. It gives 50% to “blue”, 30% to “green”, 15% to “red” and 5% to “gray”. Which colors can come out with Top P at 0.8?',
      },
      hint: {
        es: 'Sume desde el más probable hasta llegar a la parte que pide Top P.',
        en: 'Add up from the likeliest until you reach the share Top P asks for.',
      },
      options: [
        {
          id: 'blue-green',
          text: {
            es: 'Azul y verde, que juntos llegan al 80%',
            en: 'Blue and green, which together reach 80%',
          },
          correct: true,
          why: {
            es: '50 + 30 = 80, y ahí se detiene la lista. Entre esos dos se reparten después todas las posibilidades.',
            en: '50 + 30 = 80, and the list stops there. Those two then share all the odds.',
          },
        },
        {
          id: 'three-colors',
          text: {
            es: 'Azul, verde y rojo, casi el 80% de la lista',
            en: 'Blue, green and red, nearly 80% of the list',
          },
          correct: false,
          why: {
            es: 'Esa cuenta usa el número de colores, tres de cuatro. Top P suma posibilidades. Para dejar tres colores en cada sorteo está Top K.',
            en: 'That count uses the number of colors, three out of four. Top P adds up odds. To keep three colors in every draw, there is Top K.',
          },
        },
        {
          id: 'all-four',
          text: {
            es: 'Los cuatro, y azul sale ocho de cada diez veces',
            en: 'All four, with blue coming out eight times in ten',
          },
          correct: false,
          why: {
            es: 'Top P saca candidatos del sorteo. Rojo y gris quedan fuera y no pueden salir.',
            en: 'Top P takes candidates out of the draw. Red and gray are out and can’t come up.',
          },
        },
        {
          id: 'only-blue',
          text: {
            es: 'Solo azul, porque es el color más probable',
            en: 'Only blue, because it is the likeliest color',
          },
          correct: false,
          why: {
            es: 'Azul solo junta el 50%, y hacen falta 80. Quedaría solo con Top P en 0.5 o menos.',
            en: 'Blue alone adds up to 50%, and 80 is needed. It would be the only one left with Top P at 0.5 or lower.',
          },
        },
      ],
    },
    {
      id: 'practice-waiter-dialogue',
      type: 'single',
      objective: 'control-length',
      prompt: {
        es: 'En una aplicación para practicar idiomas, el modelo hace de mesero y el alumno, de cliente. El modelo escribe la parte de «Mesero:», pero sigue con una línea que empieza por «Cliente:», que le tocaba al alumno. ¿Qué hace que la respuesta se detenga al llegar a la línea del cliente, sea larga o corta la parte del mesero?',
        en: 'In an app for practicing languages, the model plays the waiter and the student plays the customer. The model writes the “Waiter:” part, but goes on with a line that starts with “Customer:”, which was the student’s turn. What makes the answer stop when it reaches the customer’s line, whether the waiter’s part is long or short?',
      },
      hint: {
        es: 'El punto de corte depende de lo que el modelo escribe, no de cuánto.',
        en: 'Where to cut depends on what the model writes, not on how much.',
      },
      options: [
        {
          id: 'stop-at-customer',
          text: {
            es: 'Una secuencia de parada con el texto «Cliente:»',
            en: 'A stop sequence with the text “Customer:”',
          },
          correct: true,
          why: {
            es: 'El modelo se detiene al escribir ese texto, aunque el mesero haya dicho dos palabras o dos párrafos.',
            en: 'The model stops when it writes that text, whether the waiter has said two words or two paragraphs.',
          },
        },
        {
          id: 'maximum-for-waiter',
          text: {
            es: 'Un máximo de tokens igual a una línea de «Mesero:»',
            en: 'A token maximum equal to one “Waiter:” line',
          },
          correct: false,
          why: {
            es: 'Las líneas no miden lo mismo. Una larga quedaría cortada, y después de una corta todavía cabría la del cliente.',
            en: 'The lines aren’t all the same length. A long one would be cut off, and after a short one there would still be room for the customer’s.',
          },
        },
        {
          id: 'low-temperature',
          text: {
            es: 'Una temperatura baja, para que no escriba «Cliente:»',
            en: 'A low temperature, so it doesn’t write “Customer:”',
          },
          correct: false,
          why: {
            es: 'Si después del mesero lo más probable es que hable el cliente, una temperatura baja hace que eso ocurra más a menudo.',
            en: 'If the customer speaking is the likeliest thing after the waiter, a low temperature makes it happen more often.',
          },
        },
        {
          id: 'top-k-one-voice',
          text: {
            es: 'Top K en 1, para que solo hable «Mesero:»',
            en: 'Top K at 1, so that only “Waiter:” speaks',
          },
          correct: false,
          why: {
            es: 'Top K cuenta candidatos para el siguiente token. No sabe de personajes ni de turnos.',
            en: 'Top K counts candidates for the next token. It knows nothing about characters or turns.',
          },
        },
      ],
    },
    {
      id: 'practice-yes-or-no',
      type: 'single',
      objective: 'control-length',
      prompt: {
        es: 'Lorenzo quiere saber si un comentario menciona el precio. El prompt termina con «Responda solo sí o no», y el modelo sigue la instrucción. El máximo de tokens de salida está en 500. ¿Cuánto ocupa la respuesta?',
        en: 'Lorenzo wants to know whether a comment mentions the price. The prompt ends with “Answer only yes or no”, and the model follows the instruction. The maximum number of output tokens is 500. How long is the answer?',
      },
      hint: {
        es: 'Recuerde qué pasó en el laboratorio cuando subió el límite de más.',
        en: 'Remember what happened in the lab when you raised the limit further than needed.',
      },
      options: [
        {
          id: 'a-few',
          text: {
            es: 'Unos pocos tokens, porque el modelo termina al contestar',
            en: 'A few tokens, because the model finishes once it has answered',
          },
          correct: true,
          why: {
            es: 'El máximo es un tope, y la respuesta puede quedarse muy por debajo. En Amazon Bedrock se cobran los tokens que se usaron de verdad.[^bedrock-token-quotas]',
            en: 'The maximum is a cap, and the answer can stay far below it. Amazon Bedrock bills for the tokens that were really used.[^bedrock-token-quotas]',
          },
        },
        {
          id: 'fills-up',
          text: {
            es: '500 tokens, porque el modelo escribe hasta llenar el máximo',
            en: '500 tokens, because the model writes until it fills the maximum',
          },
          correct: false,
          why: {
            es: 'El modelo puede terminar antes. Subir el tope solo importa cuando la respuesta no cabía.',
            en: 'The model can finish earlier. Raising the cap only matters when the answer didn’t fit.',
          },
        },
        {
          id: 'as-long-as-input',
          text: {
            es: 'Lo mismo que el comentario, porque la salida imita la entrada',
            en: 'As long as the comment, because the output mirrors the input',
          },
          correct: false,
          why: {
            es: 'Un comentario de una página puede recibir una respuesta de una palabra. Lo que se pide en el prompt influye mucho más que lo que mide.',
            en: 'A page-long comment can get a one-word answer. What the prompt asks for counts far more than how long it is.',
          },
        },
        {
          id: 'explanation-added',
          text: {
            es: 'Varias frases, porque un máximo alto pide una explicación',
            en: 'Several sentences, because a high maximum asks for an explanation',
          },
          correct: false,
          why: {
            es: 'El máximo no le pide nada al modelo. Si Lorenzo quiere el motivo, tiene que escribirlo en el prompt.',
            en: 'The maximum doesn’t ask the model for anything. If Lorenzo wants the reason, he has to say so in the prompt.',
          },
        },
      ],
    },
    {
      id: 'practice-appointments',
      type: 'multiple',
      objective: 'set-for-a-job',
      prompt: {
        es: 'Un consultorio de fisioterapia usa un modelo para copiar en una tabla la fecha y la hora que cada paciente escribe en su mensaje. Quiere que todas las filas salgan con el mismo aspecto. El modelo acepta todos los parámetros. ¿Qué dos decisiones ayudan? Elija dos.',
        en: 'A physical therapy office uses a model to copy into a table the date and time each patient writes in their message. It wants every row to look the same. The model accepts every parameter. Which two decisions help? Choose two.',
      },
      hint: {
        es: 'Una decisión reduce la variación. La otra le dice al modelo cómo escribir el dato.',
        en: 'One decision reduces variation. The other tells the model how to write the fact.',
      },
      options: [
        {
          id: 'low-temperature',
          text: {
            es: 'Usar una temperatura baja',
            en: 'Using a low temperature',
          },
          correct: true,
          why: {
            es: 'Copiar un dato es una tarea exacta, y la variedad estorba. Aun así, alguien debe comparar algunas filas con los mensajes.',
            en: 'Copying a fact is an exact task, and variety gets in the way. Even so, someone should compare a few rows with the messages.',
          },
        },
        {
          id: 'format-in-prompt',
          text: {
            es: 'Pedir un formato de fecha en el prompt',
            en: 'Asking for a date format in the prompt',
          },
          correct: true,
          why: {
            es: 'Ningún parámetro sabe si usted quiere «3 de mayo» o «03/05». Eso se escribe en el prompt, mejor con un ejemplo.',
            en: 'No parameter knows whether you want “May 3” or “05/03”. That goes in the prompt, ideally with an example.',
          },
        },
        {
          id: 'high-top-p',
          text: {
            es: 'Subir Top P y la temperatura a 1',
            en: 'Raising Top P and temperature to 1',
          },
          correct: false,
          why: {
            es: 'Así entran más candidatos y los poco probables salen más. La misma fecha aparecería escrita de varias formas.',
            en: 'That lets more candidates in, and the unlikely ones come out more. The same date would turn up written in several ways.',
          },
        },
        {
          id: 'one-token',
          text: {
            es: 'Fijar el máximo de salida en 1 token',
            en: 'Setting the output maximum to 1 token',
          },
          correct: false,
          why: {
            es: 'Una fecha con su hora ocupa varios tokens. La respuesta quedaría cortada al empezar.',
            en: 'A date and time take several tokens. The answer would be cut off as soon as it started.',
          },
        },
        {
          id: 'stop-at-date',
          text: {
            es: 'Poner la fecha de hoy como secuencia de parada',
            en: 'Setting today’s date as the stop sequence',
          },
          correct: false,
          why: {
            es: 'El modelo se detendría al escribir esa fecha, y la fila de un paciente citado para hoy quedaría sin hora.',
            en: 'The model would stop when it wrote that date, and a patient booked for today would have no time in their row.',
          },
        },
      ],
    },
    {
      id: 'practice-theater-scripts',
      type: 'single',
      objective: 'set-for-a-job',
      prompt: {
        es: 'Un teatro entrena un modelo de texto con sus guiones. Antes de empezar, el equipo decide que el modelo los repase tres veces. Durante el entrenamiento se ajustan los números internos del modelo. Un mes después, una actriz le pide un diálogo con temperatura 0.8. ¿Cuál de esos valores es un hiperparámetro?',
        en: 'A theater trains a text model on its scripts. Before starting, the team decides the model will go through them three times. During training, the model’s internal numbers are adjusted. A month later, an actor asks it for a dialogue at temperature 0.8. Which of those values is a hyperparameter?',
      },
      hint: {
        es: 'Pregúntese cuándo se decidió cada valor: antes del entrenamiento, durante o después.',
        en: 'Ask yourself when each value was set: before training, during it or after.',
      },
      options: [
        {
          id: 'three-passes',
          text: {
            es: 'Los tres repasos, porque se decidieron antes de entrenar',
            en: 'The three passes, because they were decided before training',
          },
          correct: true,
          why: {
            es: 'Un hiperparámetro dirige el entrenamiento, y una persona lo fija de antemano.',
            en: 'A hyperparameter controls the training, and a person sets it in advance.',
          },
        },
        {
          id: 'internal-numbers',
          text: {
            es: 'Los números internos, porque se ajustaron al entrenar',
            en: 'The internal numbers, because training adjusted them',
          },
          correct: false,
          why: {
            es: 'Esos son los parámetros del modelo. Nadie los elige uno por uno: salen del entrenamiento.',
            en: 'Those are the model parameters. Nobody picks them one by one: they come out of training.',
          },
        },
        {
          id: 'temperature-value',
          text: {
            es: 'La temperatura de 0.8, porque la eligió una persona',
            en: 'The temperature of 0.8, because a person chose it',
          },
          correct: false,
          why: {
            es: 'La eligió una persona, pero al usar el modelo ya entrenado. Es un parámetro de inferencia, y en la próxima solicitud puede ser otro.',
            en: 'A person chose it, but when using the model after training. It is an inference parameter, and it can be different in the next request.',
          },
        },
        {
          id: 'all-three',
          text: {
            es: 'Los tres, porque todos influyen en lo que escribe el modelo',
            en: 'All three, because they all influence what the model writes',
          },
          correct: false,
          why: {
            es: 'Los tres influyen, pero se fijan en momentos distintos. Solo uno se eligió para dirigir el entrenamiento.',
            en: 'All three have an influence, but they are set at different times. Only one was chosen to control the training.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-poster-color',
      type: 'single',
      objective: 'explain-temperature',
      prompt: {
        es: 'Con temperatura 0.3, un modelo propone «azul» para un cartel en 17 de 20 respuestas, y en las otras tres, «verde». Alguien sube la temperatura a 0.9 y no cambia nada más. ¿Qué es lo más probable en otras 20 respuestas?',
        en: 'At temperature 0.3, a model suggests “blue” for a poster in 17 of 20 answers and “green” in the other three. Someone raises the temperature to 0.9 and changes nothing else. What is most likely in another 20 answers?',
      },
      options: [
        {
          id: 'less-blue',
          text: {
            es: '«Azul» sale menos veces y aparecen otros colores.',
            en: '“Blue” comes out less often, and other colors appear.',
          },
          correct: true,
          why: {
            es: 'Parte de las posibilidades de «azul» pasa a los demás colores. Puede seguir siendo el más frecuente, con menos ventaja.',
            en: 'Some of the odds of “blue” go to the other colors. It may still be the most common, by a smaller margin.',
          },
        },
        {
          id: 'all-blue',
          text: {
            es: '«Azul» sale las 20 veces, porque el primero gana fuerza.',
            en: '“Blue” comes out all 20 times, because the leader gets stronger.',
          },
          correct: false,
          why: {
            es: 'Eso se acerca a lo que pasa al bajar la temperatura, cuando las posibilidades se concentran en el token más probable.',
            en: 'That is closer to what happens when the temperature goes down and the odds gather on the likeliest token.',
          },
        },
        {
          id: 'blue-gone',
          text: {
            es: '«Azul» ya no sale, porque el modelo busca lo menos probable.',
            en: '“Blue” no longer comes out, because the model seeks the unlikely.',
          },
          correct: false,
          why: {
            es: 'Una temperatura más alta acerca las posibilidades entre sí, pero no invierte el orden. Lo más probable conserva la ventaja.',
            en: 'A higher temperature brings the odds closer together, but doesn’t reverse the order. The likeliest keeps its lead.',
          },
        },
        {
          id: 'same-longer',
          text: {
            es: '«Azul» sale las mismas veces, con una explicación más larga.',
            en: '“Blue” comes out just as often, with a longer explanation.',
          },
          correct: false,
          why: {
            es: 'La temperatura actúa sobre qué token sale. Para una explicación, hay que pedirla en el prompt.',
            en: 'Temperature acts on which token comes out. If you want an explanation, ask for it in the prompt.',
          },
        },
      ],
    },
    {
      id: 'quiz-lens-weight',
      type: 'single',
      objective: 'explain-temperature',
      prompt: {
        es: 'Una empleada de una óptica pone la temperatura en 0 y le pregunta diez veces a un modelo cuánto pesan unos lentes, un dato que no está en el prompt. Las diez veces lee «22 gramos». ¿Qué puede concluir?',
        en: 'An employee at an eyeglass store sets the temperature to 0 and asks a model ten times how much a pair of glasses weighs, a fact that isn’t in the prompt. All ten times she reads “22 grams”. What can she conclude?',
      },
      options: [
        {
          id: 'likeliest-only',
          text: {
            es: 'Es lo más probable para el modelo, y hay que confirmarlo con el fabricante.',
            en: 'It is what the model finds likeliest, and the maker has to confirm it.',
          },
          correct: true,
          why: {
            es: 'Una temperatura baja repite lo más probable, sea cierto o falso. El peso lo sabe quien fabrica los lentes.',
            en: 'A low temperature repeats whatever is likeliest, true or false. The company that makes the glasses knows what they weigh.',
          },
        },
        {
          id: 'verified',
          text: {
            es: 'Es un dato cierto, porque con 0 el modelo deja de inventar.',
            en: 'It is a true fact, because at 0 the model stops making things up.',
          },
          correct: false,
          why: {
            es: 'La temperatura no comprueba nada. Un dato inventado puede salir igual diez veces.',
            en: 'Temperature doesn’t check anything. A made-up fact can come out the same ten times.',
          },
        },
        {
          id: 'next-identical',
          text: {
            es: 'La próxima respuesta será idéntica, porque 0 lo garantiza.',
            en: 'The next answer will be identical, because 0 guarantees it.',
          },
          correct: false,
          why: {
            es: 'Es probable que se parezca mucho. Pero AWS advierte, en la página de un modelo Claude, que una temperatura de 0 no garantizaba respuestas idénticas.[^claude-opus-4-7-card]',
            en: 'It will probably be very similar. But AWS warns, on the page of a Claude model, that a temperature of 0 did not guarantee identical answers.[^claude-opus-4-7-card]',
          },
        },
        {
          id: 'learned-it',
          text: {
            es: 'El modelo aprendió la respuesta la primera vez y ahora la repite.',
            en: 'The model learned the answer the first time and now repeats it.',
          },
          correct: false,
          why: {
            es: 'Preguntar no entrena el modelo. Las diez solicitudes dieron lo mismo porque el sorteo casi no tenía variación.',
            en: 'Asking doesn’t train the model. The ten requests gave the same result because the draw had almost no variation.',
          },
        },
      ],
    },
    {
      id: 'quiz-two-sentences',
      type: 'single',
      objective: 'compare-top-p-top-k',
      prompt: {
        es: 'Un modelo completa dos frases, y en cada una hay 20 candidatos. En la primera, uno tiene el 95% de las posibilidades y los otros 19 se reparten el resto. En la segunda, cada candidato tiene el 5%. Con Top P en 0.9, ¿cuántos entran en el sorteo?',
        en: 'A model completes two sentences, and each has 20 candidates. In the first, one has 95% of the odds and the other 19 share the rest. In the second, each candidate has 5%. With Top P at 0.9, how many get into the draw?',
      },
      options: [
        {
          id: 'one-and-eighteen',
          text: {
            es: 'Uno en la primera frase y 18 en la segunda',
            en: 'One in the first sentence and 18 in the second',
          },
          correct: true,
          why: {
            es: 'En la primera, un solo candidato ya pasa del 90%. En la segunda hacen falta 18 de 5% para llegar. Top P se adapta a cada reparto.',
            en: 'In the first, a single candidate is already past 90%. In the second, it takes 18 at 5% to get there. Top P adapts to each set of odds.',
          },
        },
        {
          id: 'eighteen-both',
          text: {
            es: '18 en las dos, que son el 90% de los 20 candidatos',
            en: '18 in both, which is 90% of the 20 candidates',
          },
          correct: false,
          why: {
            es: 'Top P suma posibilidades y no cuenta candidatos. El parámetro que deja el mismo número en las dos frases es Top K.',
            en: 'Top P adds up odds and doesn’t count candidates. The parameter that keeps the same number in both sentences is Top K.',
          },
        },
        {
          id: 'twenty-both',
          text: {
            es: 'Los 20 en las dos, con las posibilidades más parejas',
            en: 'All 20 in both, with the odds evened out',
          },
          correct: false,
          why: {
            es: 'Emparejar las posibilidades sin sacar a nadie es lo que hace una temperatura más alta.',
            en: 'Evening out the odds without removing anyone is what a higher temperature does.',
          },
        },
        {
          id: 'swapped',
          text: {
            es: '18 en la primera frase y uno en la segunda',
            en: '18 in the first sentence and one in the second',
          },
          correct: false,
          why: {
            es: 'Es al revés. Cuanto más concentradas están las posibilidades, menos candidatos hacen falta para juntar el 90%.',
            en: 'It is the other way around. The more concentrated the odds are, the fewer candidates it takes to reach 90%.',
          },
        },
      ],
    },
    {
      id: 'quiz-fair-slogans',
      type: 'multiple',
      objective: 'compare-top-p-top-k',
      prompt: {
        es: 'Una feria gastronómica le pide lemas a un modelo y casi siempre recibe el mismo. La temperatura está en 0.2, Top K en 2, Top P en 1 y el máximo en 60 tokens. Cada lema ocupa unos 12. ¿Qué dos cambios pueden dar lemas más variados? Elija dos.',
        en: 'A food fair asks a model for slogans and almost always gets the same one. The temperature is at 0.2, Top K at 2, Top P at 1 and the maximum at 60 tokens. Each slogan takes about 12. Which two changes can give more varied slogans? Choose two.',
      },
      options: [
        {
          id: 'temperature-up',
          text: {
            es: 'Subir la temperatura a 0.9',
            en: 'Raising the temperature to 0.9',
          },
          correct: true,
          why: {
            es: 'Los dos candidatos que deja Top K quedan más parejos, así que el segundo sale más a menudo.',
            en: 'The two candidates that Top K leaves become more even, so the second one comes out more often.',
          },
        },
        {
          id: 'top-k-up',
          text: {
            es: 'Subir Top K a 40',
            en: 'Raising Top K to 40',
          },
          correct: true,
          why: {
            es: 'En cada paso pueden salir hasta 40 tokens en lugar de 2. El efecto se nota más si también sube la temperatura.',
            en: 'Up to 40 tokens can come out at each step instead of 2. The effect shows more if the temperature goes up as well.',
          },
        },
        {
          id: 'top-p-down',
          text: {
            es: 'Bajar Top P a 0.3',
            en: 'Lowering Top P to 0.3',
          },
          correct: false,
          why: {
            es: 'Top P en 1 no saca a nadie. Al bajarlo, la lista de dos candidatos podría quedar en uno.',
            en: 'Top P at 1 removes nobody. Lowering it could take the list from two candidates to one.',
          },
        },
        {
          id: 'maximum-up',
          text: {
            es: 'Subir el máximo a 200 tokens',
            en: 'Raising the maximum to 200 tokens',
          },
          correct: false,
          why: {
            es: 'Un lema de 12 tokens ya cabe en 60. Más espacio no cambia el sorteo.',
            en: 'A 12-token slogan already fits in 60. More room doesn’t change the draw.',
          },
        },
        {
          id: 'top-k-down',
          text: {
            es: 'Bajar Top K a 1',
            en: 'Lowering Top K to 1',
          },
          correct: false,
          why: {
            es: 'En cada paso quedaría un solo candidato, el más probable. Los lemas se parecerían todavía más.',
            en: 'A single candidate would be left at each step, the likeliest. The slogans would be even more alike.',
          },
        },
      ],
    },
    {
      id: 'quiz-school-bus',
      type: 'single',
      objective: 'control-length',
      prompt: {
        es: 'Un transporte escolar fijó un máximo de 25 tokens de salida para que sus avisos fueran breves. El prompt trae todos los datos del día. Hoy el aviso gastó los 25 tokens y dice: «El bus sale a las 3 y recoge a los niños en la puerta sur, excepto a los». ¿Qué pasó y qué conviene hacer?',
        en: 'A school bus company set a maximum of 25 output tokens to keep its notices short. The prompt has all the facts for the day. Today’s notice used all 25 tokens and reads: “The bus leaves at 3 and picks up the children at the south gate, except for the”. What happened, and what should the company do?',
      },
      options: [
        {
          id: 'hit-the-cap',
          text: {
            es: 'Llegó al tope. Conviene pedir brevedad en el prompt y subir el máximo.',
            en: 'It hit the cap. Ask for a short notice in the prompt and raise the maximum.',
          },
          correct: true,
          why: {
            es: 'La instrucción hace breve el aviso, y el margen deja que termine la frase. Antes de enviarlo, alguien debe leerlo entero.',
            en: 'The instruction makes the notice short, and the extra room lets the sentence finish. Someone should read it in full before it goes out.',
          },
        },
        {
          id: 'lower-the-cap',
          text: {
            es: 'Resumió mal. Conviene bajar el máximo para que escoja lo importante.',
            en: 'It summarized badly. Lower the maximum so it picks out what matters.',
          },
          correct: false,
          why: {
            es: 'El modelo no estaba resumiendo. Con un tope más bajo, la frase se cortaría antes y se perdería hasta la puerta.',
            en: 'The model wasn’t summarizing. With a lower cap the sentence would be cut earlier, and even the gate would be lost.',
          },
        },
        {
          id: 'lower-temperature',
          text: {
            es: 'Le tocó un final raro. Conviene bajar la temperatura y enviarlo otra vez.',
            en: 'It drew an odd ending. Lower the temperature and send it again.',
          },
          correct: false,
          why: {
            es: 'La frase iba bien hasta el corte. Con otra temperatura, el aviso seguiría teniendo solo 25 tokens.',
            en: 'The sentence was fine up to the cut. At another temperature the notice would still have only 25 tokens.',
          },
        },
        {
          id: 'raise-top-p',
          text: {
            es: 'Se quedó sin candidatos. Conviene subir Top P para que encuentre el final.',
            en: 'It ran out of candidates. Raise Top P so it can find the ending.',
          },
          correct: false,
          why: {
            es: 'Top P deja por lo menos un candidato en cada paso, así que no detiene una frase. Aquí se acabaron los tokens.',
            en: 'Top P leaves at least one candidate at each step, so it doesn’t stop a sentence. What ran out here was tokens.',
          },
        },
      ],
    },
    {
      id: 'quiz-whole-manual',
      type: 'single',
      objective: 'control-length',
      prompt: {
        es: 'Una tienda de cámaras contesta dudas con un modelo que cobra por token. Enviaba la página del manual que trata de cada pregunta. Para no tener que buscarla, ahora envía el manual entero, que cabe en la ventana de contexto. Las respuestas miden lo mismo que antes. ¿Qué cambia?',
        en: 'A camera store answers customers’ questions with a model that charges by the token. It used to send the page of the manual that dealt with each question. To save time looking for it, the store now sends the whole manual, which fits in the context window. The answers are as long as before. What changes?',
      },
      options: [
        {
          id: 'costs-and-waits',
          text: {
            es: 'Cada solicitud cuesta más y suele tardar más, porque hay más que leer.',
            en: 'Each request costs more and is usually slower, because there is more to read.',
          },
          correct: true,
          why: {
            es: 'Todo el manual se cobra como entrada en cada solicitud,[^bedrock-pricing] y el modelo tiene que leerlo antes de escribir.[^bedrock-latency-guide]',
            en: 'The whole manual is billed as input in every request,[^bedrock-pricing] and the model has to read it before it writes.[^bedrock-latency-guide]',
          },
        },
        {
          id: 'free-input',
          text: {
            es: 'El costo queda igual, porque la respuesta tiene los mismos tokens.',
            en: 'The cost stays the same, because the answer has the same tokens.',
          },
          correct: false,
          why: {
            es: 'También se pagan los tokens de entrada. Aquí son los que crecieron.',
            en: 'You pay for input tokens as well. Those are the ones that grew here.',
          },
        },
        {
          id: 'more-varied',
          text: {
            es: 'Las respuestas varían más, porque hay más palabras en el sorteo.',
            en: 'The answers vary more, because there are more words in the draw.',
          },
          correct: false,
          why: {
            es: 'El sorteo es entre los tokens que podrían seguir, y lo regulan la temperatura, Top P y Top K. El largo del prompt no es uno de esos controles.',
            en: 'The draw is among the tokens that could come next, and temperature, Top P and Top K control it. The length of the prompt is not one of those controls.',
          },
        },
        {
          id: 'no-need-to-check',
          text: {
            es: 'Las respuestas ya no fallan, porque el manual completo está a la vista.',
            en: 'The answers are never wrong now, because the full manual is in view.',
          },
          correct: false,
          why: {
            es: 'Tener el dato a la vista baja el riesgo, pero el modelo todavía puede equivocarse. Además, la página correcta ya estaba antes.',
            en: 'Having the fact in view lowers the risk, but the model can still get it wrong. And the right page was already there before.',
          },
        },
      ],
    },
    {
      id: 'quiz-zoo-jobs',
      type: 'single',
      objective: 'set-for-a-job',
      prompt: {
        es: 'Un zoológico usa el mismo modelo para dos trabajos: proponer nombres para una cría de mono y etiquetar cada correo con su idioma. Quiere muchos nombres distintos y la misma etiqueta cuando llega el mismo correo. El modelo acepta la temperatura. ¿Qué configuración conviene?',
        en: 'A zoo uses one model for two jobs: suggesting names for a baby monkey and labeling the language each email is written in. It wants many different names, and the same label whenever the same email comes in. The model accepts temperature. Which settings suit it?',
      },
      options: [
        {
          id: 'high-names-low-labels',
          text: {
            es: 'Temperatura alta para los nombres y baja para los correos',
            en: 'A high temperature for the names and a low one for the emails',
          },
          correct: true,
          why: {
            es: 'Los parámetros de inferencia se eligen en cada solicitud, así que un mismo modelo puede tener una configuración por trabajo.',
            en: 'Inference parameters are chosen with each request, so one model can have separate settings for each job.',
          },
        },
        {
          id: 'low-names-high-labels',
          text: {
            es: 'Temperatura baja para los nombres y alta para los correos',
            en: 'A low temperature for the names and a high one for the emails',
          },
          correct: false,
          why: {
            es: 'Así los nombres se repetirían, y un mismo correo podría recibir etiquetas distintas. Es lo contrario de lo que pide el zoológico.',
            en: 'That would make the names repeat, and one email could get different labels. It is the opposite of what the zoo wants.',
          },
        },
        {
          id: 'one-middle-value',
          text: {
            es: 'Una temperatura intermedia, porque es un solo modelo',
            en: 'A middle temperature, because it is a single model',
          },
          correct: false,
          why: {
            es: 'El valor acompaña a la solicitud y no al modelo. En el laboratorio, ningún valor cumplió con los dos trabajos de Fiorella.',
            en: 'The value goes with the request, not with the model. In the lab, no value met both of Fiorella’s jobs.',
          },
        },
        {
          id: 'high-for-both',
          text: {
            es: 'Temperatura alta en los dos, para que el modelo acierte más',
            en: 'A high temperature for both, so the model is right more often',
          },
          correct: false,
          why: {
            es: 'Una temperatura alta da más variedad, y no más aciertos. Con los correos, esa variedad se vuelve un error.',
            en: 'A high temperature gives more variety, not more right answers. With the emails, that variety turns into mistakes.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-temperature',
      front: {
        es: '¿Qué pasa con las respuestas cuando baja la temperatura?',
        en: 'What happens to the answers when the temperature goes down?',
      },
      back: {
        es: 'Se parecen más entre sí, porque los tokens más probables salen más a menudo. No son más ciertas.',
        en: 'They are more alike, because the likeliest tokens come out more often. They are no more true.',
      },
    },
    {
      id: 'card-creative-or-exact',
      front: {
        es: '¿Temperatura alta o baja para copiar datos de un mensaje? ¿Y para pedir ideas?',
        en: 'High or low temperature for copying facts from a message? And for asking for ideas?',
      },
      back: {
        es: 'Baja para copiar datos, donde la variedad estorba. Alta para ideas, donde ayuda.',
        en: 'Low for copying facts, where variety gets in the way. High for ideas, where it helps.',
      },
    },
    {
      id: 'card-top-k',
      front: {
        es: 'Top K está en 3. ¿Cuántos candidatos quedan para el siguiente token?',
        en: 'Top K is at 3. How many candidates are left for the next token?',
      },
      back: {
        es: 'Tres, los más probables, estén parejos o no.',
        en: 'Three, the likeliest ones, whether they are evenly matched or not.',
      },
    },
    {
      id: 'card-top-p',
      front: {
        es: 'Top P está en 0.7. ¿Cuántos candidatos quedan?',
        en: 'Top P is at 0.7. How many candidates are left?',
      },
      back: {
        es: 'Depende: los más probables que hagan falta para juntar el 70% de las posibilidades.',
        en: 'It depends: as many of the likeliest as it takes to reach 70% of the odds.',
      },
    },
    {
      id: 'card-maximum',
      front: {
        es: '¿Cómo se consigue una respuesta breve y completa?',
        en: 'How do you get an answer that is short and complete?',
      },
      back: {
        es: 'Pídala breve en el prompt. El máximo de tokens de salida solo la corta donde esté.',
        en: 'Ask for a short one in the prompt. The maximum number of output tokens only cuts it wherever it happens to be.',
      },
    },
    {
      id: 'card-stop-sequence',
      front: {
        es: '¿Qué hace una secuencia de parada?',
        en: 'What does a stop sequence do?',
      },
      back: {
        es: 'Detiene al modelo cuando escribe un texto que usted eligió, sin importar cuántos tokens lleve.',
        en: 'It stops the model as soon as it writes the characters you chose, however many tokens it has written.',
      },
    },
    {
      id: 'card-three-parameters',
      front: {
        es: 'Parámetro del modelo, hiperparámetro y parámetro de inferencia: ¿cuándo se fija cada uno?',
        en: 'Model parameter, hyperparameter and inference parameter: when is each one set?',
      },
      back: {
        es: 'El hiperparámetro, antes de entrenar. El parámetro del modelo, durante el entrenamiento. El de inferencia, al usar el modelo.',
        en: 'The hyperparameter, before training. The model parameter, during training. The inference parameter, when you use the model.',
      },
    },
  ],
}
