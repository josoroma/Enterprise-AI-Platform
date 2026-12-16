import type { Lesson } from '@/lib/content/schema'

export const BATCH_PROCESSING: Lesson = {
  id: 'batch-processing',
  title: {
    es: 'Un lote cuesta la mitad si usted puede esperar',
    en: 'A batch costs half as much if you can wait',
  },
  summary: {
    es: 'Acompañe a Nuria mientras abarata la clasificación de 40,000 cartas al mes sin faltar a sus plazos. Al terminar sabrá qué trabajos pueden ir en un lote, cada cuánto enviarlo y cómo recuperar solo lo que falló.',
    en: 'Follow Nuria as she cuts the cost of sorting 40,000 letters a month and still meets her deadlines. By the end you’ll know which jobs can go in a batch, how often to send one and how to recover only what failed.',
  },
  minutes: 32,
  reviewed: '2026-12-16',
  objectives: [
    {
      id: 'match-api-to-wait',
      text: {
        es: 'Elegir entre un lote y la API sincrónica según quién espera la respuesta.',
        en: 'Choose between a batch and the synchronous API according to who is waiting for the answer.',
      },
      tasks: ['4.5'],
      sections: ['half-price-no-arrival-time', 'two-questions-first'],
    },
    {
      id: 'one-answer-per-request',
      text: {
        es: 'Reconocer los trabajos que no caben en un lote porque la aplicación tiene que ejecutar una herramienta a mitad de camino.',
        en: 'Recognize the jobs that don’t fit in a batch because the application has to run a tool partway through.',
      },
      tasks: ['4.5'],
      sections: ['two-questions-first'],
    },
    {
      id: 'plan-the-interval',
      text: {
        es: 'Calcular cada cuánto enviar un lote para cumplir un plazo en el peor caso.',
        en: 'Work out how often to send a batch so that a deadline is met in the worst case.',
      },
      tasks: ['4.5'],
      sections: ['subtract-24-hours'],
    },
    {
      id: 'resend-what-failed',
      text: {
        es: 'Unir cada resultado con su solicitud por el `custom_id` y reenviar solo lo que falló, con el cambio que pide su causa.',
        en: 'Match each result to its request by `custom_id` and resend only what failed, with the change its cause calls for.',
      },
      tasks: ['4.5'],
      sections: ['results-with-a-label'],
    },
    {
      id: 'refine-on-a-sample',
      text: {
        es: 'Corregir un prompt con una muestra antes de enviar un volumen grande.',
        en: 'Refine a prompt on a sample before sending a large volume.',
      },
      tasks: ['4.5'],
      sections: ['sample-first'],
    },
  ],
  sections: [
    {
      id: 'half-price-no-arrival-time',
      title: {
        es: 'La mitad del precio, sin hora de llegada',
        en: 'Half the price, with no arrival time',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Nuria dirige los sistemas de una empresa de agua que recibe 40,000 cartas al mes. Claude lee cada una y dice de qué trata: un reclamo, una fuga, un cambio de titular. Cada carta era una solicitud a la API, y la cuenta de octubre se pasó del presupuesto.',
            en: 'Nuria runs the systems of a water utility that gets 40,000 letters a month. Claude reads each one and says what it’s about: a complaint, a leak, a change of account holder. Each letter was one API request, and October’s bill went over budget.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En noviembre, Nuria pasó las cartas a la Message Batches API. Un [[batch|lote]] (batch) reúne muchas solicitudes en un solo envío, y cada una cuesta la mitad.[^api-batch-processing] Salía uno al día, a las 9 de la mañana. El primero volvió en cuarenta minutos. El equipo de reclamos, que necesita cada carta clasificada antes de 40 horas, no notó el cambio.',
            en: 'In November, Nuria moved the letters to the Message Batches API. A [[batch|batch]] (lote) puts many requests in one submission, and each of them costs half as much.[^api-batch-processing] One left every day at 9 in the morning. The first came back in forty minutes. The claims team, which needs each letter sorted within 40 hours, didn’t notice the change.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Dos semanas después entró una carta a las 9:05, cuando el lote del día acababa de salir. Esperó hasta las 9 de la mañana siguiente. Ese lote tardó 22 horas. La clasificación volvió casi 46 horas después de que llegó la carta, y ningún programa había fallado.',
            en: 'Two weeks later a letter came in at 9:05, when that day’s batch had just left. It waited until 9 the next morning. That batch took 22 hours. The result came back almost 46 hours after the letter arrived, and no program had failed.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Un lote puede tardar hasta 24 horas, y no hay un [[sla|SLA]] de latencia, es decir, un tiempo de respuesta garantizado.[^ccar-f-guide] La mayoría termina en menos de una hora. Lo que no se procesa en 24 horas expira y vuelve sin respuesta.[^api-batch-processing]',
            en: 'A batch can take up to 24 hours, and there is no latency [[sla|SLA]], meaning no guaranteed response time.[^ccar-f-guide] Most finish in less than an hour. Whatever isn’t processed within 24 hours expires and comes back with no answer.[^api-batch-processing]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En el laboratorio hay cuatro trabajos de la empresa, cada uno con su plazo. Decida si cada trabajo sale en lotes o una solicitud a la vez y, si va en lotes, cada cuánto sale uno. Mire la solicitud de arriba, que llega justo después de una salida. El peor caso es su espera más las 24 horas del lote. Busque el intervalo más largo que cumple el plazo, porque alguien tiene que preparar y recoger cada lote.',
            en: 'The lab has four of the utility’s jobs, each with its deadline. Decide whether each job goes in batches or one request at a time and, if it goes in batches, how often one leaves. Watch the request at the top, which arrives just after a departure. The worst case is its wait plus the 24 hours of the batch. Look for the longest interval that meets the deadline, because somebody has to prepare and collect every batch.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'batch-planner',
            intervals: [4, 8, 12, 24, 48],
            start: 48,
            cases: [
              {
                id: 'letters',
                job: {
                  es: 'Clasificar las cartas que llegan, 40,000 al mes, para el equipo de reclamos. Plazo: 40 horas por carta.',
                  en: 'Sort the letters that come in, 40,000 a month, for the claims team. Deadline: 40 hours per letter.',
                },
                deadline: { value: 40, unit: 'hour' },
                why: {
                  es: 'El equipo recoge las cartas ya clasificadas y nadie las espera en pantalla.',
                  en: 'The team picks up the sorted letters, and nobody waits for them at a screen.',
                },
              },
              {
                id: 'chat',
                job: {
                  es: 'Responder las preguntas del chat. El cliente espera con la pantalla abierta. Plazo: 1 minuto.',
                  en: 'Answer the questions in the chat. The customer waits with the screen open. Deadline: 1 minute.',
                },
                deadline: { value: 1, unit: 'minute' },
                why: {
                  es: 'Hay una persona esperando, y ningún lote promete volver en un minuto.',
                  en: 'A person is waiting, and no batch promises to be back in a minute.',
                },
              },
              {
                id: 'review',
                job: {
                  es: 'Revisar el tono de las respuestas ya enviadas, para el informe de Nuria. Plazo: 60 horas por respuesta.',
                  en: 'Check the tone of the replies already sent, for Nuria’s report. Deadline: 60 hours per reply.',
                },
                deadline: { value: 60, unit: 'hour' },
                why: {
                  es: 'Es un control interno y ningún cliente lo espera.',
                  en: 'It is an internal check, and no customer is waiting for it.',
                },
              },
              {
                id: 'cloudy-water',
                job: {
                  es: 'Analizar los avisos de agua turbia para el equipo de calidad. Plazo: 20 horas por aviso.',
                  en: 'Analyze the reports of cloudy water for the quality team. Deadline: 20 hours per report.',
                },
                deadline: { value: 20, unit: 'hour' },
                why: {
                  es: 'La mayoría de los lotes termina en menos de una hora, pero nadie lo garantiza, y este plazo es firme.',
                  en: 'Most batches finish in less than an hour, but nobody guarantees it, and this deadline is firm.',
                },
              },
            ],
            finding: {
              es: 'La espera más larga es el intervalo más las 24 horas del lote. Si esa suma pasa del plazo con todos los intervalos, o si alguien espera la respuesta, las solicitudes salen una por una y a precio completo.',
              en: 'The longest wait is the interval plus the 24 hours of the batch. If that sum is over the deadline at every interval, or somebody is waiting for the answer, the requests go out one by one, at full price.',
            },
          },
        },
      ],
    },
    {
      id: 'two-questions-first',
      title: {
        es: 'Dos preguntas antes de enviar un lote',
        en: 'Two questions before you send a batch',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'La primera pregunta es quién espera. En el chat hay un cliente con la pantalla abierta, así que cada pregunta va a la [[synchronous-api|API sincrónica]] (synchronous API), que contesta en cuanto Claude termina. El chat es un [[blocking-workflow|trabajo que bloquea]] (blocking workflow): alguien no puede seguir hasta tener la respuesta. Para esos trabajos, un lote no sirve.[^ccar-f-guide]',
            en: 'The first question is who is waiting. In the chat there is a customer with the screen open, so each question goes to the [[synchronous-api|synchronous API]] (API sincrónica), which answers as soon as Claude finishes. The chat is a [[blocking-workflow|blocking workflow]] (trabajo que bloquea): somebody can’t go on until the answer arrives. A batch doesn’t suit that kind of work.[^ccar-f-guide]',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Qué trabajos pueden esperar',
            en: 'Which jobs can wait',
          },
          columns: [
            { es: 'Trabajo', en: 'Job' },
            { es: 'Quién espera', en: 'Who is waiting' },
            { es: 'Cómo enviarlo', en: 'How to send it' },
          ],
          rows: [
            [
              {
                es: 'Informe nocturno (overnight report), auditoría semanal, pruebas de software que se generan de noche',
                en: 'Overnight report (informe nocturno), weekly audit, software tests generated at night',
              },
              { es: 'Nadie en ese momento', en: 'Nobody at that moment' },
              { es: 'En lotes', en: 'In batches' },
            ],
            [
              {
                es: 'Revisión de un cambio de código antes de integrarlo (pre-merge check)',
                en: 'Review of a code change before it is merged (pre-merge check)',
              },
              {
                es: 'Quien escribió el cambio',
                en: 'Whoever wrote the change',
              },
              { es: 'API sincrónica', en: 'Synchronous API' },
            ],
            [
              { es: 'Respuesta en un chat', en: 'Answer in a chat' },
              { es: 'El cliente', en: 'The customer' },
              { es: 'API sincrónica', en: 'Synchronous API' },
            ],
            [
              {
                es: 'Agente que consulta los sistemas de la empresa y con eso decide el paso siguiente',
                en: 'Agent that looks things up in the company’s systems and uses that to decide its next step',
              },
              {
                es: 'Claude, hasta recibir cada dato',
                en: 'Claude, until each piece of data arrives',
              },
              { es: 'API sincrónica', en: 'Synchronous API' },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'En el examen, el informe nocturno va en lotes',
            en: 'On the exam, the overnight report goes in batches',
          },
          body: {
            es: 'Para la guía, el informe nocturno, la auditoría semanal y las pruebas que se generan de noche van en lotes, y la revisión previa a integrar un cambio, no.[^ccar-f-guide] Responda así aunque el informe se lea a la mañana siguiente. Si el enunciado da un plazo en horas, haga la cuenta de la sección siguiente. En un sistema real, hágala siempre. Una pregunta puede llamar «real-time» a la API sincrónica.',
            en: 'For the guide, the overnight report, the weekly audit and nightly test generation go in batches, and the pre-merge check doesn’t.[^ccar-f-guide] Answer that way even if the report is read the next morning. If the question gives a deadline in hours, do the sum in the next section. In a real system, always do it. A question may call the synchronous API “real-time”.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Si el trabajo bloquea a alguien, tres arreglos parecen salvar el descuento y ninguno conviene. Confiar en que un lote suele volver en una hora falla el día que tarda cinco. Consultar el estado cada minuto (polling) avisa antes, pero no acelera el lote. Repetir la solicitud por la API sincrónica cuando el lote se demora (timeout fallback) obliga a mantener dos caminos y, a veces, a pagar dos veces la misma respuesta.',
            en: 'When a job blocks somebody, three fixes seem to save the discount, and none is worth it. Trusting that a batch is usually back within an hour fails on the day it takes five. Checking the status every minute (polling) tells you sooner, but it doesn’t speed up the batch. Repeating the request through the synchronous API when the batch is slow (a timeout fallback) means maintaining two paths and sometimes paying twice for the same answer.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La segunda pregunta es si basta una sola respuesta, porque cada solicitud de un lote termina cuando Claude contesta. Si contesta pidiendo una herramienta que corre en los servidores de la empresa, nadie la ejecuta en ese momento. El resultado vuelve con `stop_reason` en `tool_use` y el trabajo a medias. Las herramientas que ejecuta Anthropic, como la búsqueda web, sí funcionan dentro de un lote.[^api-batch-processing]',
            en: 'The second question is whether a single answer is enough, because each request in a batch ends when Claude replies. If the reply is a call to a tool that runs on the company’s servers, nobody runs it at that moment. The result comes back with `stop_reason` set to `tool_use` and the job half done. Tools that Anthropic runs, such as web search, do work inside a batch.[^api-batch-processing]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La guía lo resume así: un lote no admite varios turnos de herramientas (multi-turn tool calling) dentro de una misma solicitud.[^ccar-f-guide] Puede incluir herramientas e historial, pero cada vuelta necesita otra solicitud.[^api-batch-processing] Si su programa ya sabe qué dato hará falta, puede buscarlo antes y ponerlo en el prompt. Entonces basta una respuesta.',
            en: 'The guide sums it up this way: a batch doesn’t support multi-turn tool calling (varios turnos de herramientas) within a single request.[^ccar-f-guide] It can include tools and history, but each round needs another request.[^api-batch-processing] If your program already knows which data will be needed, it can look it up first and put it in the prompt. Then one answer is enough.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-trucks-at-the-dock',
            type: 'single',
            objective: 'match-api-to-wait',
            prompt: {
              es: 'En la bodega de Textiles Arlequín, Claude compara la foto de cada carga con el pedido, y el camión no sale hasta tener la respuesta. Puede esperar 30 minutos como máximo. Durante dos semanas de prueba, todos los lotes volvieron en menos de 20 minutos. La gerencia quiere pagar la mitad. ¿Qué conviene hacer con esta revisión?',
              en: 'At Textiles Arlequín’s warehouse, Claude compares a photo of each load with the order, and the truck doesn’t leave until the answer arrives. It can wait 30 minutes at most. During a two-week trial, every batch came back in under 20 minutes. Management wants to pay half. What should happen with this check?',
            },
            options: [
              {
                id: 'keep-it-synchronous',
                text: {
                  es: 'Dejarla en la API sincrónica, aunque cada foto cueste el doble.',
                  en: 'Keep it on the synchronous API, even though each photo costs twice as much.',
                },
                correct: true,
                why: {
                  es: 'El camión está detenido hasta que llega la respuesta, y un lote no garantiza ningún tiempo menor que 24 horas. El descuento es para trabajos que pueden esperar.',
                  en: 'The truck is stopped until the answer arrives, and a batch doesn’t guarantee any time shorter than 24 hours. The discount is for jobs that can wait.',
                },
              },
              {
                id: 'trust-the-trial',
                text: {
                  es: 'Pasarla a lotes, porque la prueba dejó 10 minutos de margen.',
                  en: 'Move it to batches, because the trial left 10 minutes to spare.',
                },
                correct: false,
                why: {
                  es: 'Dos semanas muestran lo que suele tardar un lote, y el siguiente puede tardar mucho más. Con uno de tres horas, toda la bodega se queda parada.',
                  en: 'Two weeks show how long a batch usually takes, and the next one can take much longer. With one that takes three hours, the whole warehouse stands still.',
                },
              },
              {
                id: 'one-photo-per-batch',
                text: {
                  es: 'Pasarla a lotes de una sola foto, para que cada uno termine antes.',
                  en: 'Move it to batches of a single photo, so that each one finishes sooner.',
                },
                correct: false,
                why: {
                  es: 'Un lote pequeño tiene el mismo límite de 24 horas y tampoco promete una hora de llegada. El camión seguiría esperando sin saber cuánto.',
                  en: 'A small batch has the same 24-hour limit and promises no arrival time either. The truck would still be waiting without knowing how long.',
                },
              },
              {
                id: 'fall-back-late',
                text: {
                  es: 'Pasarla a lotes y, a los 30 minutos, repetir la foto por la API sincrónica.',
                  en: 'Move it to batches and, after 30 minutes, repeat the photo on the synchronous API.',
                },
                correct: false,
                why: {
                  es: 'A los 30 minutos el camión ya agotó su espera, y la respuesta apenas se estaría pidiendo. Además habría dos caminos que mantener y fotos pagadas dos veces.',
                  en: 'After 30 minutes the truck has used up its wait, and the answer would only just be requested. There would also be two paths to maintain and photos paid for twice.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'subtract-24-hours',
      title: {
        es: 'Reste 24 horas al plazo',
        en: 'Subtract 24 hours from the deadline',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'El plazo corre desde que llega la carta. Con un lote al día, la que llega justo después de la salida espera 24 horas y puede pasar otras 24 dentro del lote. Son 48, y el plazo es de 40.',
            en: 'The clock starts when the letter arrives. With one batch a day, a letter that comes in right after the departure waits 24 hours and can spend another 24 inside the batch. That makes 48, and the deadline is 40.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El peor caso es el intervalo entre lotes más 24 horas. Al revés, el plazo menos 24 horas da el intervalo más largo posible. Para las cartas son 16 horas. Nuria eligió un lote cada 12: la carta con menos suerte vuelve a las 36 horas, y quedan 4 de margen. A ese intervalo también se le llama [[submission-window|ventana de envío]] (submission window).',
            en: 'The worst case is the interval between batches plus 24 hours. Turned around, the deadline minus 24 hours gives the longest possible interval. For the letters that is 16 hours. Nuria chose a batch every 12: the unluckiest letter comes back after 36 hours, with 4 to spare. That interval is also called a [[submission-window|submission window]] (ventana de envío).',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Si después del lote hay otro paso, como validar los datos o una revisión humana, réstelo también. Use siempre las 24 horas completas. Una cuenta hecha con los cuarenta minutos del primer lote falla con el que tarda 22 horas.',
            en: 'If another step follows the batch, such as validating the data or a human review, subtract that too. Always use the full 24 hours. A sum done with the forty minutes of the first batch fails with the one that takes 22 hours.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Los avisos de agua turbia tienen 20 horas de plazo. El lote por sí solo puede tardar 24, de modo que ningún intervalo sirve, aunque nadie los espere frente a una pantalla.',
            en: 'The reports of cloudy water have a 20-hour deadline. A batch alone can take 24, so no interval works, even though nobody is waiting for them at a screen.',
          },
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'El ejemplo de la guía: un plazo de 30 horas',
            en: 'The guide’s example: a 30-hour deadline',
          },
          body: {
            es: 'Para garantizar un SLA de 30 horas con lotes que pueden tardar 24, la guía propone ventanas de 4 horas: 4 + 24 = 28.[^ccar-f-guide] Cada 6 horas sumaría 30 exactas, sin margen. Enviar más seguido no cambia el precio: cada solicitud sigue costando la mitad.',
            en: 'To guarantee a 30-hour SLA with batches that can take 24, the guide suggests 4-hour windows: 4 + 24 = 28.[^ccar-f-guide] Every 6 hours would add up to exactly 30, with nothing to spare. Sending more often doesn’t change the price: each request still costs half.',
          },
        },
      ],
    },
    {
      id: 'results-with-a-label',
      title: {
        es: 'Cada resultado vuelve con su etiqueta',
        en: 'Every result comes back with its label',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'En cada lote de Nuria van unas 670 cartas, y cada carta es una solicitud con dos partes. En `params` va lo mismo que en una solicitud normal. El [[custom-id|custom_id]] es un nombre que usted elige, único dentro del lote.[^api-batch-create] Nuria usó el número de registro de la carta. Mire las líneas marcadas.',
            en: 'Each of Nuria’s batches carries about 670 letters, and each letter is a request with two parts. `params` holds the same things as a normal request. The [[custom-id|custom_id]] is a name you choose, unique within the batch.[^api-batch-create] Nuria used the letter’s registration number. Look at the highlighted lines.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'Las dos primeras solicitudes de un lote',
            en: 'The first two requests in a batch',
          },
          code: {
            es: `{
  "requests": [
    {
      "custom_id": "carta-4417",
      "params": {
        "model": "claude-opus-5-5",
        "max_tokens": 1024,
        "messages": [
          { "role": "user", "content": "Clasifique esta carta: …" }
        ]
      }
    },
    {
      "custom_id": "carta-4418",
      "params": {
        "model": "claude-opus-5-5",
        "max_tokens": 1024,
        "messages": [
          { "role": "user", "content": "Clasifique esta carta: …" }
        ]
      }
    }
  ]
}`,
            en: `{
  "requests": [
    {
      "custom_id": "letter-4417",
      "params": {
        "model": "claude-opus-5-5",
        "max_tokens": 1024,
        "messages": [
          { "role": "user", "content": "Classify this letter: …" }
        ]
      }
    },
    {
      "custom_id": "letter-4418",
      "params": {
        "model": "claude-opus-5-5",
        "max_tokens": 1024,
        "messages": [
          { "role": "user", "content": "Classify this letter: …" }
        ]
      }
    }
  ]
}`,
          },
          highlight: [4, 14],
        },
        {
          kind: 'text',
          body: {
            es: 'Los resultados llegan en un archivo, uno por línea y en cualquier orden.[^api-batch-processing] El programa busca la carta por el `custom_id`, nunca por la posición. Aquí la 4418 aparece antes que la 4417, y la 4417 falló.',
            en: 'The results arrive in a file, one per line and in any order.[^api-batch-processing] The program finds the letter by its `custom_id`, never by its position. Here 4418 is listed before 4417, and 4417 failed.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'Tres resultados del archivo, recortados. Ahí cada uno ocupa una sola línea',
            en: 'Three results from the file, shortened. There, each one takes a single line',
          },
          code: {
            es: `{
  "custom_id": "carta-4418",
  "result": { "type": "succeeded", … }
}
{
  "custom_id": "carta-4417",
  "result": { "type": "errored", … }
}
{
  "custom_id": "carta-4431",
  "result": { "type": "expired" }
}`,
            en: `{
  "custom_id": "letter-4418",
  "result": { "type": "succeeded", … }
}
{
  "custom_id": "letter-4417",
  "result": { "type": "errored", … }
}
{
  "custom_id": "letter-4431",
  "result": { "type": "expired" }
}`,
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La carta 4417 traía adjunto un expediente de 3,000 páginas y no cabía en la ventana de contexto (context window), que es todo el texto que Claude puede tener a la vista en una solicitud. Otras seis expiraron. Nuria reenvía solo esas siete. Enviar todo el lote otra vez sería pagar de nuevo las que ya están bien. Antes mira por qué falló cada una, porque la causa decide el cambio.[^ccar-f-guide]',
            en: 'Letter 4417 came with a case file of 3,000 pages attached and didn’t fit in the context window (ventana de contexto), which is all the text Claude can have in view in one request. Another six expired. Nuria resends only those seven. Sending the whole batch again would mean paying once more for the ones that are already right. First she looks at why each one failed, because the cause decides the change.[^ccar-f-guide]',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Qué hacer con cada resultado',
            en: 'What to do with each result',
          },
          columns: [
            { es: 'Resultado', en: 'Result' },
            { es: 'Qué pasó', en: 'What happened' },
            { es: 'Qué hacer', en: 'What to do' },
          ],
          rows: [
            [
              { es: '`succeeded`', en: '`succeeded`' },
              { es: 'Hay una respuesta', en: 'There is an answer' },
              {
                es: 'Mirar `stop_reason`, por si quedó a medias, y guardarla',
                en: 'Check `stop_reason`, in case it is half done, and save it',
              },
            ],
            [
              {
                es: '`errored`, por una solicitud no válida',
                en: '`errored`, from an invalid request',
              },
              {
                es: 'Algo está mal en ella, como un documento demasiado largo',
                en: 'Something in it is wrong, such as a document that is too long',
              },
              {
                es: 'Corregirla y reenviarla. Un documento largo se divide en partes (chunking)',
                en: 'Fix it and resend it. A long document is split into parts (chunking)',
              },
            ],
            [
              {
                es: '`errored`, por un fallo del servidor',
                en: '`errored`, from a server failure',
              },
              { es: 'La solicitud estaba bien', en: 'The request was fine' },
              { es: 'Reenviarla sin cambios', en: 'Resend it unchanged' },
            ],
            [
              { es: '`expired`', en: '`expired`' },
              {
                es: 'Pasaron las 24 horas y no se procesó',
                en: 'The 24 hours ran out before it was processed',
              },
              { es: 'Reenviarla sin cambios', en: 'Resend it unchanged' },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'La carta 4417 sale en varias solicitudes, `carta-4417-1`, `carta-4417-2` y las que hagan falta, y el programa junta los resultados. Lo que falla o expira no se cobra,[^api-batch-processing] pero el reenvío también gasta plazo. A las cartas que esperaron 36 horas les quedan 4. Esas salen por la API sincrónica, a precio completo.',
            en: 'Letter 4417 goes out in several requests, `letter-4417-1`, `letter-4417-2` and as many as it takes, and the program puts the results together. Whatever fails or expires isn’t charged,[^api-batch-processing] but resending uses up time too. Letters that have already waited 36 hours have 4 left. Those go through the synchronous API, at full price.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-swapped-descriptions',
            type: 'single',
            objective: 'resend-what-failed',
            prompt: {
              es: 'Semillas Taracea pide en un lote la descripción de 2,000 semillas. Cada solicitud lleva el código de su producto en `custom_id`. El programa pone la primera línea de resultados en el primer producto de la lista, la segunda en el segundo, y así. Todas las solicitudes salieron bien, pero la página muestra descripciones cambiadas. ¿Qué hay que corregir?',
              en: 'Semillas Taracea uses a batch to ask for descriptions of 2,000 seeds. Each request carries its product code in `custom_id`. The program puts the first line of results on the first product in the list, the second on the second, and so on. Every request succeeded, but the website shows descriptions on the wrong products. What has to be fixed?',
            },
            options: [
              {
                id: 'match-by-label',
                text: {
                  es: 'El programa: tiene que buscar cada producto por el código que vuelve en la línea.',
                  en: 'The program: it has to find each product by the code that comes back on the line.',
                },
                correct: true,
                why: {
                  es: 'Los resultados de un lote llegan en cualquier orden, y el `custom_id` dice de qué solicitud es cada uno. Las descripciones están bien. Falta ponerlas en su lugar.',
                  en: 'The results of a batch arrive in any order, and the `custom_id` says which request each one belongs to. The descriptions are right. They only need to go in the right place.',
                },
              },
              {
                id: 'read-after-the-end',
                text: {
                  es: 'El momento: tiene que leer el archivo cuando hayan terminado todas las solicitudes.',
                  en: 'The timing: it has to read the file once all the requests have finished.',
                },
                correct: false,
                why: {
                  es: 'Los resultados se publican cuando el lote ya terminó, así que el programa no los leyó antes de tiempo. Completo o no, el archivo no sigue el orden de envío.',
                  en: 'The results are published once the batch has ended, so the program didn’t read them too early. Complete or not, the file doesn’t follow the order of submission.',
                },
              },
              {
                id: 'smaller-batches',
                text: {
                  es: 'El tamaño: tiene que enviar lotes de 50 semillas para que conserven el orden.',
                  en: 'The size: it has to send batches of 50 seeds so that they keep their order.',
                },
                correct: false,
                why: {
                  es: 'El orden tampoco está garantizado en un lote de 50. Habría menos descripciones cambiadas en cada uno, y cuarenta lotes que recoger.',
                  en: 'Order isn’t guaranteed in a batch of 50 either. Each one would have fewer swapped descriptions, and there would be forty batches to collect.',
                },
              },
              {
                id: 'name-in-the-text',
                text: {
                  es: 'El prompt: tiene que pedir que cada descripción empiece con el nombre de la semilla.',
                  en: 'The prompt: it has to ask for each description to start with the name of the seed.',
                },
                correct: false,
                why: {
                  es: 'Claude podría escribir el nombre de otra manera, y el programa tendría que adivinar cuál es. El código exacto ya vuelve en cada línea.',
                  en: 'Claude could write the name in another way, and the program would have to guess which one it is. The exact code already comes back on each line.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'sample-first',
      title: {
        es: 'Corrija el prompt antes de enviarlo 90,000 veces',
        en: 'Fix the prompt before you send it 90,000 times',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Después, Nuria quiso clasificar también el archivo: 90,000 cartas antiguas, con un prompt nuevo que además sacaba el número de contrato. Si ese prompt tiene un defecto, se repite en todas las cartas parecidas.',
            en: 'Then Nuria wanted to sort the archive as well: 90,000 old letters, with a new prompt that also pulled out the contract number. If that prompt has a flaw, it repeats in every letter of the same kind.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Primero apartó una [[sample|muestra]] (sample) de 100 cartas de distintos años: a mano, a máquina, con dos contratos en la misma hoja. Las envió por la API sincrónica para ver los resultados en el momento. En 19, Claude había tomado el número del medidor por el del contrato. Nuria agregó una regla y dos ejemplos, y repitió la prueba. En la tercera ronda quedaban 2 errores.',
            en: 'First she set aside a [[sample|sample]] (muestra) of 100 letters from different years: handwritten, typed, with two contracts on the same page. She sent them through the synchronous API to see the results right away. In 19 of them, Claude had taken the meter number for the contract number. Nuria added a rule and two examples, and ran the test again. By the third round there were 2 errors left.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Si el archivo se parece a la muestra, el primer prompt habría dejado mal unas 17,000 cartas. Una respuesta equivocada cuenta como `succeeded` y se cobra. Corregirla es pagarla otra vez y esperar hasta 24 horas más. Por eso la guía pide ajustar el prompt con una muestra antes de un volumen grande: suben los aciertos al primer intento (first-pass success rate) y bajan los reenvíos.[^ccar-f-guide]',
            en: 'If the archive is like the sample, the first prompt would have gotten some 17,000 letters wrong. A wrong answer counts as `succeeded` and is charged. Correcting it means paying for it again and waiting up to 24 hours more. That is why the guide asks you to refine the prompt on a sample before a large volume: more answers come out right the first time (first-pass success rate) and fewer have to be resent.[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La muestra descubre también los errores de formato. En un lote, un parámetro mal escrito no aparece hasta que termina el lote completo. La documentación aconseja probar antes una solicitud con la API sincrónica.[^api-batch-processing]',
            en: 'The sample also catches formatting mistakes. In a batch, a badly written parameter doesn’t show up until the whole batch has ended. The documentation advises testing one request with the synchronous API first.[^api-batch-processing]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Hoy las cartas nuevas salen a las 9 de la mañana y a las 9 de la noche. El control del tono va en un lote diario. El chat y los avisos de agua turbia siguen en la API sincrónica. Una carta que entra a las 9:05 espera 12 horas, y aunque su lote tarde las 24, vuelve dentro del plazo.',
            en: 'Today the new letters leave at 9 in the morning and 9 at night. The tone check goes in a daily batch. The chat and the reports of cloudy water stay on the synchronous API. A letter that comes in at 9:05 waits 12 hours, and even if its batch takes the full 24, it is back before the deadline.',
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'Un lote cuesta la mitad, puede tardar hasta 24 horas y no tiene un tiempo de respuesta garantizado.',
      en: 'A batch costs half as much, can take up to 24 hours and has no guaranteed response time.',
    },
    {
      es: 'Si una persona o un proceso se detiene hasta tener la respuesta, use la API sincrónica. Si nadie espera y el plazo deja 24 horas, use un lote.',
      en: 'If a person or a process is stopped until the answer arrives, use the synchronous API. If nobody is waiting and the deadline leaves 24 hours, use a batch.',
    },
    {
      es: 'El peor caso es el intervalo entre lotes más 24 horas, más lo que venga después. Esa suma tiene que caber en el plazo.',
      en: 'The worst case is the interval between batches plus 24 hours, plus whatever comes after. That sum has to fit in the deadline.',
    },
    {
      es: 'Una solicitud de un lote no puede detenerse a esperar una herramienta de su aplicación. Cada vuelta necesita otra solicitud.',
      en: 'A request in a batch can’t stop and wait for a tool in your application. Each round needs another request.',
    },
    {
      es: 'El `custom_id` une cada resultado con su solicitud. Reenvíe solo lo que falló, con el cambio que pide la causa.',
      en: 'The `custom_id` ties each result to its request. Resend only what failed, with the change its cause calls for.',
    },
    {
      es: 'Ajuste el prompt con una muestra variada antes de enviar un volumen grande.',
      en: 'Refine the prompt on a varied sample before you send a large volume.',
    },
  ],
  terms: [
    {
      id: 'batch',
      term: { es: 'lote', en: 'batch' },
      definition: {
        es: 'Muchas solicitudes que se envían juntas a la Message Batches API. Cada una se procesa aparte y cuesta la mitad, en un plazo de hasta 24 horas.',
        en: 'Many requests sent together to the Message Batches API. Each one is processed on its own and costs half as much, within a period of up to 24 hours.',
      },
    },
    {
      id: 'synchronous-api',
      term: { es: 'API sincrónica', en: 'synchronous API' },
      definition: {
        es: 'La manera habitual de llamar a Claude: el programa envía una solicitud y espera la respuesta en la misma conexión.',
        en: 'The usual way to call Claude: the program sends a request and waits for the answer on the same connection.',
      },
    },
    {
      id: 'blocking-workflow',
      term: { es: 'trabajo que bloquea', en: 'blocking workflow' },
      definition: {
        es: 'Trabajo en el que una persona u otro proceso no puede seguir hasta que llega la respuesta.',
        en: 'Work in which a person or another process can’t go on until the answer arrives.',
      },
    },
    {
      id: 'sla',
      term: { es: 'SLA', en: 'SLA' },
      definition: {
        es: 'Plazo o nivel de servicio que alguien se compromete a cumplir (service level agreement). La Message Batches API no tiene uno para el tiempo de respuesta.',
        en: 'A deadline or level of service that somebody commits to (service level agreement). The Message Batches API has none for response time.',
      },
    },
    {
      id: 'submission-window',
      term: { es: 'ventana de envío', en: 'submission window' },
      definition: {
        es: 'Tiempo entre la salida de un lote y la del siguiente. Es lo máximo que una solicitud espera antes de salir.',
        en: 'The time between one batch leaving and the next. It is the longest a request waits before it goes out.',
      },
    },
    {
      id: 'custom-id',
      term: { es: 'custom_id', en: 'custom_id' },
      definition: {
        es: 'Nombre que su programa le da a cada solicitud de un lote. Vuelve con el resultado y dice a qué documento corresponde.',
        en: 'The name your program gives each request in a batch. It comes back with the result and says which document it belongs to.',
      },
    },
    {
      id: 'sample',
      term: { es: 'muestra', en: 'sample' },
      definition: {
        es: 'Grupo pequeño de documentos que se parece al conjunto completo. Sirve para corregir el prompt antes de enviarlos todos.',
        en: 'A small group of documents that is like the full set. It is used to fix the prompt before sending them all.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-photo-archive',
      type: 'single',
      objective: 'match-api-to-wait',
      prompt: {
        es: 'La cooperativa agrícola Lindero tiene 12,000 fotos de cultivos y quiere una descripción de cada una para una página web que abre en tres semanas. Cada foto es una solicitud independiente. Nadie usará las descripciones antes de la apertura, y el presupuesto es corto. ¿Cómo conviene enviarlas?',
        en: 'The Lindero farming cooperative has 12,000 photos of crops and wants a description of each one for a website that opens in three weeks. Each photo is an independent request. Nobody will use the descriptions before the opening, and the budget is tight. How should they be sent?',
      },
      hint: {
        es: 'Busque quién se queda esperando si los resultados llegan mañana.',
        en: 'Look for who is left waiting if the results arrive tomorrow.',
      },
      options: [
        {
          id: 'parallel-sync',
          text: {
            es: 'Por la API sincrónica, muchas a la vez, para terminar esta misma semana.',
            en: 'Through the synchronous API, many at a time, to finish this very week.',
          },
          correct: false,
          why: {
            es: 'Funciona, pero paga el doble por una rapidez que nadie necesita. Enviar muchas a la vez acorta la espera y no baja el precio de cada una.',
            en: 'It works, but it pays double for speed nobody needs. Sending many at a time shortens the wait and doesn’t lower the price of each one.',
          },
        },
        {
          id: 'batch-them',
          text: {
            es: 'Con la Message Batches API, y recoger los resultados uno o dos días después.',
            en: 'With the Message Batches API, and collect the results a day or two later.',
          },
          correct: true,
          why: {
            es: 'Nadie espera las descripciones y sobran casi tres semanas, así que las 24 horas de un lote no estorban. Cada foto cuesta la mitad.',
            en: 'Nobody is waiting for the descriptions and there are almost three weeks to spare, so the 24 hours of a batch are no problem. Each photo costs half as much.',
          },
        },
        {
          id: 'all-in-one-message',
          text: {
            es: 'Por la API sincrónica, con las 12,000 fotos juntas en una sola solicitud.',
            en: 'Through the synchronous API, with the 12,000 photos together in a single request.',
          },
          correct: false,
          why: {
            es: 'Tantas fotos no caben en una solicitud, y juntarlas no da descuento. Un lote reúne solicitudes separadas, cada una con su propia respuesta.',
            en: 'That many photos don’t fit in one request, and putting them together earns no discount. A batch gathers separate requests, each with its own answer.',
          },
        },
        {
          id: 'half-and-half',
          text: {
            es: 'La mitad en un lote y la otra mitad por la API sincrónica, por si el lote falla.',
            en: 'Half in a batch and the other half through the synchronous API, in case the batch fails.',
          },
          correct: false,
          why: {
            es: 'Con tres semanas, lo que falle en un lote se puede reenviar varias veces. La cooperativa pagaría completo 6,000 fotos para cubrir un riesgo que el tiempo ya cubre.',
            en: 'With three weeks, anything that fails in a batch can be resent several times. The cooperative would pay full price for 6,000 photos to cover a risk that time already covers.',
          },
        },
      ],
    },
    {
      id: 'practice-claims-in-44-hours',
      type: 'single',
      objective: 'plan-the-interval',
      prompt: {
        es: 'Las clínicas del Grupo Boreal prometen resumir cada expediente en 44 horas desde que lo reciben. Los expedientes llegan a toda hora y, a partir de ahora, irán en lotes que pueden tardar hasta 24 horas. Si alguna solicitud expira, una persona la atiende aparte. En la reunión hay cuatro propuestas sobre cada cuánto enviar un lote. ¿Cuál es la correcta?',
        en: 'The clinics of Grupo Boreal promise to summarize each case file within 44 hours of receiving it. Files arrive at all hours and, from now on, will go in batches that can take up to 24 hours. If a request expires, a person handles it separately. At the meeting there are four proposals for how often to send a batch. Which one is right?',
      },
      hint: {
        es: 'Cuente desde que llega el expediente: primero espera la salida y después espera el lote.',
        en: 'Count from when the file arrives: first it waits for a departure, and then it waits for the batch.',
      },
      options: [
        {
          id: 'every-40',
          text: {
            es: 'Cada 40 horas, porque un lote suele volver en menos de una hora.',
            en: 'Every 40 hours, because a batch is usually back in under an hour.',
          },
          correct: false,
          why: {
            es: 'Un lote suele volver pronto, pero puede tardar 24 horas, y hay que contar con eso. Un expediente que esperara 40 horas para salir podría volver a las 64.',
            en: 'A batch is usually back soon, but it can take 24 hours, and the plan has to count on that. A file that waited 40 hours to leave could come back after 64.',
          },
        },
        {
          id: 'every-24',
          text: {
            es: 'Cada 24 horas, porque ningún lote tarda más que el plazo de 44.',
            en: 'Every 24 hours, because no batch takes longer than the 44-hour deadline.',
          },
          correct: false,
          why: {
            es: 'El plazo corre desde que llega el expediente, y esa cuenta empieza cuando sale el lote. El que llega justo después de una salida espera 24 horas y puede pasar otras 24 en el lote: 48.',
            en: 'The clock starts when the file arrives, and that sum starts when the batch leaves. A file that comes in right after a departure waits 24 hours and can spend another 24 in the batch: 48.',
          },
        },
        {
          id: 'every-18',
          text: {
            es: 'Cada 18 horas, porque 18 de espera y 24 de lote suman 42.',
            en: 'Every 18 hours, because 18 of waiting and 24 of batch add up to 42.',
          },
          correct: true,
          why: {
            es: 'Esta cuenta suma las dos esperas, la de la salida y la del lote, y cabe en el plazo. También se puede hacer al revés: 44 menos 24 deja 20 horas, y 18 es menos.',
            en: 'This sum adds both waits, the one for the departure and the one for the batch, and it fits in the deadline. It also works the other way around: 44 minus 24 leaves 20 hours, and 18 is less.',
          },
        },
        {
          id: 'no-interval',
          text: {
            es: 'Con ningún intervalo, porque un lote no garantiza cuándo vuelve.',
            en: 'No interval works, because a batch doesn’t guarantee when it’s back.',
          },
          correct: false,
          why: {
            es: 'Un lote no promete una hora de llegada, pero tiene un máximo de 24 horas, y el plazo es de 44. Esta sería la respuesta si el plazo fuera de 24 horas o menos.',
            en: 'A batch promises no arrival time, but it has a maximum of 24 hours, and the deadline is 44. This would be the answer if the deadline were 24 hours or less.',
          },
        },
      ],
    },
    {
      id: 'practice-half-done-claims',
      type: 'single',
      objective: 'one-answer-per-request',
      prompt: {
        es: 'En Seguros Cuarzo, Claude revisa cada reclamo con `check_policy`, una herramienta que corre en los servidores de la empresa, y después escribe una decisión. Por la API sincrónica funcionaba bien. El equipo pasó el trabajo a lotes sin cambiar nada más. Todos los resultados dicen `succeeded`, pero ninguno trae una decisión: terminan con `stop_reason` en `tool_use`. ¿Qué lo explica?',
        en: 'At Seguros Cuarzo, Claude reviews each claim with `check_policy`, a tool that runs on the company’s servers, and then writes a decision. It worked well on the synchronous API. The team moved the job to batches and changed nothing else. Every result says `succeeded`, but none has a decision: they end with `stop_reason` set to `tool_use`. What explains it?',
      },
      hint: {
        es: 'Fíjese en quién tendría que actuar justo después de la llamada.',
        en: 'Notice who would have to act right after the call.',
      },
      options: [
        {
          id: 'out-of-time',
          text: {
            es: 'El lote llegó a las 24 horas antes de que `check_policy` pudiera contestar.',
            en: 'The batch reached 24 hours before `check_policy` was able to answer.',
          },
          correct: false,
          why: {
            es: 'Una solicitud que se queda sin tiempo vuelve como `expired`, sin respuesta. Estas tienen una respuesta de Claude, que es la llamada a la herramienta.',
            en: 'A request that runs out of time comes back as `expired`, with no answer. These do have an answer from Claude, which is the call to the tool.',
          },
        },
        {
          id: 'cut-by-max-tokens',
          text: {
            es: 'La respuesta llegó al máximo de tokens justo antes de escribir la decisión.',
            en: 'The answer reached the token limit just before it wrote the decision.',
          },
          correct: false,
          why: {
            es: 'En ese caso `stop_reason` diría `max_tokens`. Aquí dice `tool_use`, así que Claude se detuvo para pedir una herramienta.',
            en: 'In that case `stop_reason` would say `max_tokens`. Here it says `tool_use`, so Claude stopped to ask for a tool.',
          },
        },
        {
          id: 'no-claim-in-prompt',
          text: {
            es: 'El prompt no explica bien que después de consultar hay que decidir.',
            en: 'The prompt doesn’t make clear that a decision has to follow the lookup.',
          },
          correct: false,
          why: {
            es: 'El mismo prompt funcionaba por la API sincrónica, donde el programa de la empresa ejecutaba la herramienta y seguía la conversación. Claude no llegó al paso de decidir.',
            en: 'The same prompt worked on the synchronous API, where the company’s program ran the tool and carried on the conversation. Claude never got to the deciding step.',
          },
        },
        {
          id: 'nobody-runs-it',
          text: {
            es: 'Nadie ejecuta la herramienta de la empresa a mitad de una solicitud del lote.',
            en: 'Nobody runs the company’s tool in the middle of a request in the batch.',
          },
          correct: true,
          why: {
            es: 'Claude pidió la herramienta y la solicitud terminó ahí, porque en un lote no hay quien la ejecute y devuelva el dato. Cada vuelta necesitaría otra solicitud.',
            en: 'Claude asked for the tool and the request ended there, because in a batch there is nobody to run it and return the data. Each round would need another request.',
          },
        },
      ],
    },
    {
      id: 'practice-sixty-server-errors',
      type: 'single',
      objective: 'resend-what-failed',
      prompt: {
        es: 'Envases Trébol clasificó en un lote 9,000 reseñas cortas. De ellas, 8,940 salieron bien, y la empresa ya las revisó. Las otras 60 dicen `errored` por un fallo del servidor. Los resultados se necesitan la semana próxima. ¿Qué conviene hacer?',
        en: 'Envases Trébol classified 9,000 short reviews in a batch. Of those, 8,940 came out well, and the company has already checked them. The other 60 say `errored` because of a server failure. The results are needed next week. What should it do?',
      },
      hint: {
        es: 'Pregúntese qué tenía de malo cada solicitud que falló.',
        en: 'Ask yourself what was wrong with each request that failed.',
      },
      options: [
        {
          id: 'resend-the-sixty',
          text: {
            es: 'Buscar las 60 por su `custom_id` y reenviarlas como estaban en otro lote.',
            en: 'Find the 60 by their `custom_id` and resend them as they were in another batch.',
          },
          correct: true,
          why: {
            es: 'El fallo fue del servidor, así que esas solicitudes no tienen nada que corregir. Hay tiempo para otro lote, y las demás ya están listas y pagadas.',
            en: 'The failure was the server’s, so there is nothing to fix in those requests. There is time for another batch, and the rest are done and paid for.',
          },
        },
        {
          id: 'split-the-sixty',
          text: {
            es: 'Buscar las 60 por su `custom_id`, dividirlas en partes y enviarlas en otro lote.',
            en: 'Find the 60 by their `custom_id`, split them into parts and send them in another batch.',
          },
          correct: false,
          why: {
            es: 'Dividir sirve para un documento que no cabe en la ventana de contexto. Estas reseñas son cortas, y partirlas le quitaría a Claude texto que necesita.',
            en: 'Splitting is for a document that doesn’t fit in the context window. These reviews are short, and cutting them up would take away text Claude needs.',
          },
        },
        {
          id: 'rewrite-the-prompt',
          text: {
            es: 'Corregir el prompt para esas 60 y enviarlas con la nueva versión en otro lote.',
            en: 'Fix the prompt for those 60 and send them with the new version in another batch.',
          },
          correct: false,
          why: {
            es: 'Con el mismo prompt salieron bien 8,940. Otro prompt no evita un fallo del servidor, y 60 reseñas quedarían clasificadas con un criterio distinto.',
            en: 'The same prompt worked for 8,940. Another prompt doesn’t prevent a server failure, and 60 reviews would end up classified by different criteria.',
          },
        },
        {
          id: 'resend-everything',
          text: {
            es: 'Enviar otra vez las 9,000 en un lote nuevo, para que todas vengan del mismo.',
            en: 'Send all 9,000 again in a new batch, so that they all come from the same one.',
          },
          correct: false,
          why: {
            es: 'La empresa pagaría de nuevo 8,940 respuestas que ya revisó, y tendría que volver a revisarlas. Las solicitudes de un lote son independientes.',
            en: 'The company would pay again for 8,940 answers it has already checked, and would have to check them again. The requests in a batch are independent.',
          },
        },
      ],
    },
    {
      id: 'practice-two-language-labels',
      type: 'single',
      objective: 'refine-on-a-sample',
      prompt: {
        es: 'Lácteos Campiña va a extraer datos de 25,000 etiquetas con la Message Batches API. Probó el prompt con 40 etiquetas variadas, y 8 salieron mal. Las 8 están escritas en dos idiomas. En el conjunto completo hay miles así. ¿Cuál es el siguiente paso?',
        en: 'Lácteos Campiña is going to extract data from 25,000 labels with the Message Batches API. It tested the prompt on 40 varied labels, and 8 came out wrong. All 8 are written in two languages. The full set has thousands like them. What is the next step?',
      },
      hint: {
        es: 'Piense en cuántas etiquetas repetirían ese error si el lote saliera hoy.',
        en: 'Think about how many labels would repeat that error if the batch left today.',
      },
      options: [
        {
          id: 'send-and-resend',
          text: {
            es: 'Enviar las 25,000 y reenviar después las que salgan mal, porque el 80% ya funciona.',
            en: 'Send the 25,000 and later resend the ones that come out wrong, because 80% already work.',
          },
          correct: false,
          why: {
            es: 'El defecto ya se conoce y se repetiría en miles de etiquetas. La empresa pagaría esas respuestas, tendría que encontrarlas y las pagaría otra vez.',
            en: 'The flaw is already known and would repeat in thousands of labels. The company would pay for those answers, have to find them, and pay for them again.',
          },
        },
        {
          id: 'bigger-sample',
          text: {
            es: 'Repetir la prueba con 400 etiquetas variadas y el mismo prompt, para medir mejor el error.',
            en: 'Repeat the test on 400 varied labels with the same prompt, to measure the error better.',
          },
          correct: false,
          why: {
            es: 'La causa ya se conoce, y medirla con más etiquetas no la corrige. La empresa pagaría diez veces más para volver a ver que el prompt falla con dos idiomas.',
            en: 'The cause is already known, and measuring it on more labels doesn’t fix it. The company would pay ten times as much to see once more that the prompt fails with two languages.',
          },
        },
        {
          id: 'fix-and-retest',
          text: {
            es: 'Corregir el prompt para las etiquetas en dos idiomas y probarlo otra vez con la muestra.',
            en: 'Fix the prompt for labels in two languages and test it on the sample again.',
          },
          correct: true,
          why: {
            es: 'La muestra encontró un defecto que se repetiría en miles de etiquetas, y corregirlo ahora cuesta 40 solicitudes. La segunda prueba dice si el cambio funcionó y si dañó lo demás.',
            en: 'The sample found a flaw that would repeat in thousands of labels, and fixing it now costs 40 requests. The second test shows whether the change worked and whether it broke anything else.',
          },
        },
        {
          id: 'check-afterwards',
          text: {
            es: 'Enviar las 25,000 y pedir después, en otro lote, que Claude revise cada resultado.',
            en: 'Send the 25,000 and then ask Claude, in another batch, to check every result.',
          },
          correct: false,
          why: {
            es: 'El segundo lote duplica las solicitudes para buscar un error cuya causa ya se conoce. Las etiquetas mal leídas habría que extraerlas de nuevo.',
            en: 'The second batch doubles the requests to look for an error whose cause is already known. The labels that were misread would have to be extracted again.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-friday-mail-audit',
      type: 'single',
      objective: 'match-api-to-wait',
      prompt: {
        es: 'Cada viernes a las 5 de la tarde, el Bufete Samán revisa con Claude los 5,000 correos de la semana, uno por solicitud, para un informe que presenta el martes. Lo hace por la API sincrónica. El responsable descartó los lotes porque «no garantizan cuándo terminan». El bufete quiere gastar menos, siempre que el informe no corra peligro. ¿Qué recomendaría usted?',
        en: 'Every Friday at 5 in the afternoon, the Samán law firm uses Claude to review the week’s 5,000 emails, one per request, for a report it presents on Tuesday. It does this through the synchronous API. The person in charge ruled out batches because “they don’t guarantee when they finish”. The firm wants to spend less, as long as the report isn’t put at risk. What would you recommend?',
      },
      options: [
        {
          id: 'stay-sync-for-time',
          text: {
            es: 'Seguir con la API sincrónica, porque sin un SLA el informe del martes corre peligro.',
            en: 'Stay on the synchronous API, because without an SLA Tuesday’s report is at risk.',
          },
          correct: false,
          why: {
            es: 'Lo que no está garantizado es que el lote termine antes de 24 horas. El sábado por la tarde ya habría resultados, y quedarían dos días para reenviar lo que fallara.',
            en: 'What isn’t guaranteed is that the batch ends before 24 hours are up. The results would be there by Saturday afternoon, with two days left to resend anything that failed.',
          },
        },
        {
          id: 'batch-on-friday',
          text: {
            es: 'Enviar los correos en un lote el viernes, porque el informe puede esperar 24 horas.',
            en: 'Send the emails in a batch on Friday, because the report can wait 24 hours.',
          },
          correct: true,
          why: {
            es: 'Nadie espera los resultados el fin de semana, y el martes queda mucho más allá de las 24 horas. El bufete paga la mitad y le sobra tiempo para un reenvío.',
            en: 'Nobody is waiting for the results over the weekend, and Tuesday is well past the 24 hours. The firm pays half and still has time to resend.',
          },
        },
        {
          id: 'stay-sync-for-order',
          text: {
            es: 'Seguir con la API sincrónica, porque un lote mezcla el orden de los correos.',
            en: 'Stay on the synchronous API, because a batch mixes up the order of the emails.',
          },
          correct: false,
          why: {
            es: 'Los resultados sí pueden llegar en otro orden, pero cada uno trae el `custom_id` de su correo. Eso basta para ponerlos en su lugar.',
            en: 'The results can indeed arrive in another order, but each one carries the `custom_id` of its email. That is enough to put them in place.',
          },
        },
        {
          id: 'both-at-once',
          text: {
            es: 'Enviar los correos en un lote y también por la API sincrónica, como respaldo.',
            en: 'Send the emails in a batch and through the synchronous API too, as a backup.',
          },
          correct: false,
          why: {
            es: 'El bufete pagaría los correos a precio completo y otra vez a la mitad. Hay más de tres días, así que un lote lento no necesita respaldo.',
            en: 'The firm would pay for the emails at full price and again at half. There are more than three days, so a slow batch needs no backup.',
          },
        },
      ],
    },
    {
      id: 'quiz-hotel-reviews',
      type: 'single',
      objective: 'match-api-to-wait',
      prompt: {
        es: 'Hoteles Cormorán contesta con Claude las reseñas de sus huéspedes en un plazo de 48 horas. Escribir la respuesta es la parte larga y cara. Además, si una reseña menciona un peligro, como un cable suelto, el gerente debe saberlo en 10 minutos. La empresa quiere gastar lo menos posible sin faltar a ninguno de los dos plazos. ¿Qué diseño conviene?',
        en: 'Hoteles Cormorán uses Claude to answer its guests’ reviews within 48 hours. Writing the reply is the long, expensive part. Also, if a review mentions a hazard, such as a loose cable, the manager has to know within 10 minutes. The company wants to spend as little as possible without missing either deadline. Which design fits?',
      },
      options: [
        {
          id: 'everything-sync',
          text: {
            es: 'Detectar peligros y escribir la respuesta por la API sincrónica al llegar la reseña.',
            en: 'Look for hazards and write the reply through the synchronous API when the review arrives.',
          },
          correct: false,
          why: {
            es: 'Cumple los dos plazos, pero paga el precio completo por respuestas que pueden esperar 48 horas. Esa es la parte cara del trabajo.',
            en: 'It meets both deadlines, but it pays full price for replies that can wait 48 hours. That is the expensive part of the job.',
          },
        },
        {
          id: 'batch-with-urgent-first',
          text: {
            es: 'Detectar peligros y escribir la respuesta en lotes cada 10 minutos, con lo urgente primero.',
            en: 'Look for hazards and write the reply in batches every 10 minutes, with urgent ones first.',
          },
          correct: false,
          why: {
            es: 'La espera para salir sería de 10 minutos como máximo, pero el lote puede tardar 24 horas. Ponerlas primero tampoco asegura que vuelvan antes.',
            en: 'The wait to leave would be 10 minutes at most, but the batch can take 24 hours. Putting them first doesn’t make sure they come back sooner either.',
          },
        },
        {
          id: 'batch-with-alert',
          text: {
            es: 'Detectar peligros y escribir la respuesta en lotes cada 12 horas, con un aviso al terminar.',
            en: 'Look for hazards and write the reply in batches every 12 hours, with an alert at the end.',
          },
          correct: false,
          why: {
            es: 'Las respuestas llegarían a tiempo, en 36 horas como máximo. El aviso del cable suelto podría llegar ese mismo día y medio tarde.',
            en: 'The replies would be on time, within 36 hours. The alert about the loose cable could arrive that same day and a half late.',
          },
        },
        {
          id: 'split-the-job',
          text: {
            es: 'Detectar peligros por la API sincrónica al llegar la reseña y escribir la respuesta en lotes cada 12 horas.',
            en: 'Look for hazards through the synchronous API when the review arrives and write the reply in batches every 12 hours.',
          },
          correct: true,
          why: {
            es: 'Cada parte tiene su propio plazo. La consulta urgente es corta y contesta en el momento, y la redacción, que es lo caro, cuesta la mitad y vuelve en 36 horas como máximo.',
            en: 'Each part has its own deadline. The urgent check is short and answers right away, and the writing, the expensive part, costs half and is back within 36 hours.',
          },
        },
      ],
    },
    {
      id: 'quiz-late-moving-quotes',
      type: 'single',
      objective: 'plan-the-interval',
      prompt: {
        es: 'Mudanzas Vilanova envía un lote cada día a las 6 de la mañana con las consultas de precio que recibió, y promete contestar en 38 horas. Las consultas llegan a toda hora. El mes pasado, algunas se contestaron a las 45 horas. Ningún lote pasó de 24 horas y nada falló. ¿Qué cambio asegura el plazo?',
        en: 'Mudanzas Vilanova sends a batch every day at 6 in the morning with the quote requests it has received, and promises an answer within 38 hours. Requests arrive at all hours. Last month, some were answered after 45 hours. No batch took more than 24 hours and nothing failed. Which change guarantees the deadline?',
      },
      options: [
        {
          id: 'twice-a-day',
          text: {
            es: 'Enviar un lote cada 12 horas, a las 6 de la mañana y a las 6 de la tarde.',
            en: 'Send a batch every 12 hours, at 6 in the morning and 6 in the evening.',
          },
          correct: true,
          why: {
            es: 'También cuenta lo que la consulta espera antes de salir. La que llega a las 6:05 esperaba casi 24 horas. Con dos salidas espera 12, y 12 + 24 = 36.',
            en: 'The time a request waits before it leaves counts too. One that arrives at 6:05 used to wait almost 24 hours. With two departures it waits 12, and 12 + 24 = 36.',
          },
        },
        {
          id: 'leave-at-midnight',
          text: {
            es: 'Enviar el lote diario a medianoche, cuando llegan menos consultas a la empresa.',
            en: 'Send the daily batch at midnight, when fewer requests reach the company.',
          },
          correct: false,
          why: {
            es: 'Entre una salida y la siguiente seguiría habiendo 24 horas. La consulta que llegara a las 12:05 de la noche tendría el mismo peor caso, 48 horas.',
            en: 'There would still be 24 hours between one departure and the next. A request that arrived at 12:05 at night would have the same worst case, 48 hours.',
          },
        },
        {
          id: 'two-at-once',
          text: {
            es: 'Enviar a las 6 de la mañana dos lotes más pequeños en lugar de uno grande.',
            en: 'Send two smaller batches at 6 in the morning instead of one large one.',
          },
          correct: false,
          why: {
            es: 'Un lote pequeño también puede tardar 24 horas, y las consultas esperarían lo mismo hasta las 6. El peor caso sigue en 48 horas.',
            en: 'A small batch can take 24 hours too, and the requests would wait just as long until 6. The worst case is still 48 hours.',
          },
        },
        {
          id: 'poll-every-minute',
          text: {
            es: 'Consultar el estado del lote cada minuto y contestar en cuanto termine.',
            en: 'Check the status of the batch every minute and answer as soon as it ends.',
          },
          correct: false,
          why: {
            es: 'Eso ahorra el rato entre el final del lote y la respuesta. No quita las horas que la consulta pasó esperando la salida.',
            en: 'That saves the time between the end of the batch and the answer. It doesn’t remove the hours the request spent waiting to leave.',
          },
        },
      ],
    },
    {
      id: 'quiz-shortest-promise',
      type: 'single',
      objective: 'plan-the-interval',
      prompt: {
        es: 'La Imprenta Abedul revisa con Claude los archivos que mandan sus clientes, y su sistema solo puede enviar un lote cada 8 horas. Los archivos llegan a toda hora, y los lotes suelen volver en una hora, con un máximo de 24. La empresa quiere anunciar el plazo más corto que cumpla siempre. Lo que expire se atiende aparte. ¿Qué plazo puede prometer?',
        en: 'Imprenta Abedul uses Claude to check the files its customers send, and its system can only send a batch every 8 hours. Files arrive at all hours, and batches are usually back in an hour, with a maximum of 24. The company wants to announce the shortest deadline it can always meet. Anything that expires is handled separately. What deadline can it promise?',
      },
      options: [
        {
          id: 'nine-hours',
          text: {
            es: '9 horas desde que llega el archivo',
            en: '9 hours from when the file arrives',
          },
          correct: false,
          why: {
            es: 'Esa suma usa la hora que un lote suele tardar. Se cumpliría muchos días y fallaría el día en que el lote tardara diez horas.',
            en: 'That sum uses the hour a batch usually takes. It would hold on many days and fail on the day a batch took ten hours.',
          },
        },
        {
          id: 'twenty-four-hours',
          text: {
            es: '24 horas desde que llega el archivo',
            en: '24 hours from when the file arrives',
          },
          correct: false,
          why: {
            es: 'Las 24 horas son el máximo del lote y empiezan cuando sale. Un archivo puede haber esperado antes hasta 8 horas.',
            en: 'The 24 hours are the maximum for the batch, and they start when it leaves. A file may already have waited up to 8 hours.',
          },
        },
        {
          id: 'thirty-two-hours',
          text: {
            es: '32 horas desde que llega el archivo',
            en: '32 hours from when the file arrives',
          },
          correct: true,
          why: {
            es: 'El peor caso es un archivo que llega justo después de una salida: 8 horas de espera y hasta 24 en el lote. Un plazo menor fallaría algún día.',
            en: 'The worst case is a file that arrives right after a departure: 8 hours of waiting and up to 24 in the batch. A shorter deadline would fail some day.',
          },
        },
        {
          id: 'forty-eight-hours',
          text: {
            es: '48 horas desde que llega el archivo',
            en: '48 hours from when the file arrives',
          },
          correct: false,
          why: {
            es: 'Se cumple siempre, pero no es el más corto. Sería el peor caso si el lote saliera una sola vez al día.',
            en: 'It always holds, but it isn’t the shortest. It would be the worst case if the batch left only once a day.',
          },
        },
      ],
    },
    {
      id: 'quiz-author-biographies',
      type: 'single',
      objective: 'one-answer-per-request',
      prompt: {
        es: 'Editorial Zarzamora quiere que Claude escriba 4,000 biografías, una por cada autor de su catálogo. Los datos están en la base de la editorial, y hoy Claude los pide con `find_author`, una herramienta que corre en los servidores de la editorial. El equipo tiene la lista con el código de cada autor y quiere un solo lote, con una solicitud por biografía. ¿Qué hay que cambiar?',
        en: 'Editorial Zarzamora wants Claude to write 4,000 biographies, one for each author in its catalog. The facts are in the publisher’s database, and today Claude asks for them with `find_author`, a tool that runs on the publisher’s servers. The team has the list with each author’s code and wants a single batch, with one request per biography. What has to change?',
      },
      options: [
        {
          id: 'keep-the-tool',
          text: {
            es: 'Definir `find_author` en cada solicitud, para que el lote la ejecute cuando Claude la pida.',
            en: 'Define `find_author` in each request, so that the batch runs it when Claude asks for it.',
          },
          correct: false,
          why: {
            es: 'El lote no puede ejecutar una herramienta que corre en los servidores de la editorial. Cada solicitud terminaría en la llamada, sin biografía.',
            en: 'The batch can’t run a tool that lives on the publisher’s servers. Each request would end at the call, with no biography.',
          },
        },
        {
          id: 'look-up-first',
          text: {
            es: 'Buscar los datos de cada autor con un programa y ponerlos en su solicitud antes del envío.',
            en: 'Look up each author’s facts with a program and put them in the request before sending it.',
          },
          correct: true,
          why: {
            es: 'El código del autor se conoce de antemano, así que Claude no tiene que pedir nada. Con los datos en el prompt, una respuesta basta y el lote sirve.',
            en: 'The author’s code is known in advance, so Claude doesn’t have to ask for anything. With the facts in the prompt, one answer is enough and the batch works.',
          },
        },
        {
          id: 'write-from-memory',
          text: {
            es: 'Quitar la herramienta y pedir que Claude escriba lo que sepa y marque sus dudas.',
            en: 'Remove the tool and ask Claude to write what it knows and flag its doubts.',
          },
          correct: false,
          why: {
            es: 'La solicitud terminaría con una biografía, pero sin los datos de la editorial. Con autores poco conocidos, Claude podría dar fechas falsas sin marcarlas.',
            en: 'The request would end with a biography, but without the publisher’s facts. For little-known authors, Claude could give false dates without flagging them.',
          },
        },
        {
          id: 'raise-max-tokens',
          text: {
            es: 'Subir `max_tokens` en cada solicitud, para que quepan la consulta y la biografía.',
            en: 'Raise `max_tokens` in each request, so that the lookup and the biography both fit.',
          },
          correct: false,
          why: {
            es: '`max_tokens` limita el largo de la respuesta. Claude se detendría igual al pedir la herramienta, porque nadie le devolvería los datos.',
            en: '`max_tokens` limits the length of the answer. Claude would still stop when it asked for the tool, because nobody would return the facts.',
          },
        },
      ],
    },
    {
      id: 'quiz-long-hearings',
      type: 'single',
      objective: 'resend-what-failed',
      prompt: {
        es: 'Canal Alameda resumió en un lote 300 audiencias públicas, algunas de varias semanas. En 9 el resultado es `errored`, porque la transcripción no cabe en la ventana de contexto del modelo. El resumen tiene que cubrir la audiencia entera. ¿Cómo hay que tratar esas 9?',
        en: 'Canal Alameda used a batch to summarize 300 public hearings, some of them several weeks long. In 9 of them the result is `errored`, because the transcript doesn’t fit in the model’s context window. The summary has to cover the whole hearing. How should those 9 be handled?',
      },
      options: [
        {
          id: 'resend-on-sync',
          text: {
            es: 'Enviarlas como estaban por la API sincrónica, donde no hay límite de 24 horas.',
            en: 'Send them as they were through the synchronous API, where there is no 24-hour limit.',
          },
          correct: false,
          why: {
            es: 'Fallaron por su tamaño, y la ventana de contexto es del modelo. La API sincrónica devolvería el mismo error.',
            en: 'They failed because of their size, and the context window belongs to the model. The synchronous API would return the same error.',
          },
        },
        {
          id: 'raise-the-output',
          text: {
            es: 'Enviarlas en otro lote con un `max_tokens` más alto, para que haya más espacio.',
            en: 'Send them in another batch with a higher `max_tokens`, so that there is more room.',
          },
          correct: false,
          why: {
            es: '`max_tokens` fija el largo máximo de la respuesta. Lo que no cabe aquí es la entrada, y subirlo no la hace más corta.',
            en: '`max_tokens` sets the maximum length of the answer. What doesn’t fit here is the input, and raising it doesn’t make that any shorter.',
          },
        },
        {
          id: 'cut-the-end',
          text: {
            es: 'Recortar cada transcripción hasta donde quepa y enviarlas en otro lote.',
            en: 'Trim each transcript to the length that fits and send them in another batch.',
          },
          correct: false,
          why: {
            es: 'El error desaparecería, y con él la última parte de cada audiencia. El resumen parecería completo sin serlo.',
            en: 'The error would go away, and so would the last part of each hearing. The summary would look complete and wouldn’t be.',
          },
        },
        {
          id: 'split-into-parts',
          text: {
            es: 'Dividir cada transcripción en partes, con un `custom_id` por parte, y unir los resúmenes.',
            en: 'Split each transcript into parts, with a `custom_id` for each one, and combine the summaries.',
          },
          correct: true,
          why: {
            es: 'La causa es el tamaño, y cada parte sí cabe. El `custom_id` dice a qué audiencia pertenece cada resumen, y las otras 291 no se tocan.',
            en: 'The cause is the size, and each part does fit. The `custom_id` says which hearing each summary belongs to, and the other 291 stay as they are.',
          },
        },
      ],
    },
    {
      id: 'quiz-random-labels',
      type: 'single',
      objective: 'resend-what-failed',
      prompt: {
        es: 'Grúas Timbó envió en un lote 20,000 reportes de servicio. Fallaron 400, pero el equipo no sabe cuáles son: puso en cada `custom_id` un número al azar que no guardó en ninguna parte. ¿Qué debe cambiar para poder reenviar solo las que fallen la próxima vez?',
        en: 'Grúas Timbó sent 20,000 service reports in a batch. Of those, 400 failed, but the team can’t tell which ones: it put a random number in each `custom_id` and didn’t save it anywhere. What should it change so that next time it can resend only the ones that fail?',
      },
      options: [
        {
          id: 'use-the-report-number',
          text: {
            es: 'Poner en cada `custom_id` el número del reporte, que ya está en sus registros.',
            en: 'Put the report’s own number, already in its records, in each `custom_id`.',
          },
          correct: true,
          why: {
            es: 'El `custom_id` vuelve también con los resultados que fallaron. Si es el número del reporte, el equipo sabe qué documento buscar y reenviar.',
            en: 'The `custom_id` comes back with failed results too. If it is the number of the report, the team knows which document to find and resend.',
          },
        },
        {
          id: 'ask-for-the-number',
          text: {
            es: 'Pedir en el prompt que Claude escriba el número del reporte al principio de su respuesta.',
            en: 'Ask in the prompt for Claude to write the report’s number at the start of its answer.',
          },
          correct: false,
          why: {
            es: 'Una solicitud que falló no trae ninguna respuesta de Claude. El número faltaría justo en las 400 que el equipo necesita encontrar.',
            en: 'A request that failed has no answer from Claude. The number would be missing from exactly the 400 the team needs to find.',
          },
        },
        {
          id: 'count-the-lines',
          text: {
            es: 'Guardar el orden de envío y contar en qué línea del archivo aparece cada error.',
            en: 'Save the order of submission and count which line of the file each error is on.',
          },
          correct: false,
          why: {
            es: 'Las líneas del archivo pueden venir en cualquier orden. La línea 400 no tiene por qué ser la solicitud 400.',
            en: 'The lines of the file can come in any order. Line 400 doesn’t have to be request 400.',
          },
        },
        {
          id: 'batches-of-a-hundred',
          text: {
            es: 'Enviar lotes de 100 reportes y, si hay un error, reenviar solo el lote donde ocurrió.',
            en: 'Send batches of 100 reports and, if there is an error, resend only the batch it was in.',
          },
          correct: false,
          why: {
            es: 'Cada error haría pagar otra vez hasta 99 reportes que estaban bien. Con 400 fallos repartidos, habría que reenviar la mayoría de los lotes.',
            en: 'Each error would mean paying again for up to 99 reports that were fine. With 400 failures spread around, most of the batches would have to be resent.',
          },
        },
      ],
    },
    {
      id: 'quiz-five-days-of-surveys',
      type: 'single',
      objective: 'refine-on-a-sample',
      prompt: {
        es: 'Encuestas Tilo tiene 5 días para clasificar 30,000 respuestas con un prompt nuevo, al menor costo posible. Por experiencia, el prompt necesitará unas seis rondas de corrección. Un lote puede tardar hasta 24 horas. ¿Qué plan cumple el plazo y gasta menos?',
        en: 'Encuestas Tilo has 5 days to classify 30,000 answers with a new prompt, at the lowest possible cost. From experience, the prompt will need about six rounds of corrections. A batch can take up to 24 hours. Which plan meets the deadline and spends the least?',
      },
      options: [
        {
          id: 'rounds-in-batches',
          text: {
            es: 'Hacer las rondas con 60 respuestas variadas en lotes y enviar después las 30,000 en otro lote.',
            en: 'Run the rounds on 60 varied answers in batches and then send the 30,000 in another batch.',
          },
          correct: false,
          why: {
            es: 'Seis rondas de hasta 24 horas más el lote final pueden sumar 7 días. El descuento sobre 60 respuestas es demasiado pequeño para arriesgar el plazo.',
            en: 'Six rounds of up to 24 hours plus the final batch can add up to 7 days. The discount on 60 answers is too small to risk the deadline.',
          },
        },
        {
          id: 'rounds-on-sync',
          text: {
            es: 'Hacer las rondas con 60 respuestas variadas por la API sincrónica y enviar después las 30,000 en un lote.',
            en: 'Run the rounds on 60 varied answers through the synchronous API and then send the 30,000 in a batch.',
          },
          correct: true,
          why: {
            es: 'Cada ronda da resultados en el momento, así que las seis caben en un día y son pocas solicitudes. El volumen grande sale una vez, con el prompt corregido y a mitad de precio.',
            en: 'Each round gives results right away, so all six fit in a day and take few requests. The large volume goes out once, with the corrected prompt and at half price.',
          },
        },
        {
          id: 'fix-after-the-batch',
          text: {
            es: 'Enviar las 30,000 en un lote y reenviar en otros lotes las que salgan mal en cada ronda.',
            en: 'Send the 30,000 in a batch and resend in further batches the ones that come out wrong each round.',
          },
          correct: false,
          why: {
            es: 'Cada defecto del prompt se repetiría en miles de respuestas pagadas. Seis rondas en lotes tampoco aseguran los 5 días.',
            en: 'Each flaw in the prompt would repeat in thousands of paid answers. Six rounds in batches aren’t sure to fit in 5 days either.',
          },
        },
        {
          id: 'all-on-sync',
          text: {
            es: 'Enviar las 30,000 por la API sincrónica y corregir el prompt a medida que aparezcan errores.',
            en: 'Send the 30,000 through the synchronous API and fix the prompt as errors turn up.',
          },
          correct: false,
          why: {
            es: 'Llegaría a tiempo, pero a precio completo. Además, las primeras respuestas quedarían clasificadas con versiones del prompt que después se corrigieron.',
            en: 'It would be on time, but at full price. The first answers would also be classified with versions of the prompt that were corrected later.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-trade',
      front: {
        es: '¿Qué se gana y qué se pierde con la Message Batches API?',
        en: 'What do you gain and lose with the Message Batches API?',
      },
      back: {
        es: 'Cada solicitud cuesta la mitad. La respuesta puede tardar hasta 24 horas, sin un tiempo garantizado.',
        en: 'Each request costs half. The answer can take up to 24 hours, with no guaranteed time.',
      },
    },
    {
      id: 'card-who-waits',
      front: {
        es: '¿Qué trabajos no deben ir en un lote?',
        en: 'Which jobs shouldn’t go in a batch?',
      },
      back: {
        es: 'Los que detienen a alguien hasta que llega la respuesta, como la revisión de un cambio antes de integrarlo. Van por la API sincrónica.',
        en: 'The ones that stop somebody until the answer arrives, such as a pre-merge check. They go through the synchronous API.',
      },
    },
    {
      id: 'card-good-fits',
      front: {
        es: 'Dé tres ejemplos de trabajos que sí van en lotes.',
        en: 'Give three examples of jobs that do go in batches.',
      },
      back: {
        es: 'Informes nocturnos, auditorías semanales y pruebas de software que se generan de noche.',
        en: 'Overnight reports, weekly audits and nightly test generation.',
      },
    },
    {
      id: 'card-worst-case',
      front: {
        es: '¿Cómo se calcula el peor caso de una solicitud que va en lotes?',
        en: 'How do you work out the worst case for a request that goes in batches?',
      },
      back: {
        es: 'El intervalo entre lotes, más 24 horas, más los pasos que vengan después.',
        en: 'The interval between batches, plus 24 hours, plus any steps that come after.',
      },
    },
    {
      id: 'card-thirty-hours',
      front: {
        es: 'Plazo de 30 horas y lotes de hasta 24. ¿Cada cuánto enviar uno?',
        en: 'A 30-hour deadline and batches of up to 24. How often do you send one?',
      },
      back: {
        es: 'Cada 4 horas: 4 + 24 = 28. Con 6 no queda margen.',
        en: 'Every 4 hours: 4 + 24 = 28. With 6 there is nothing to spare.',
      },
    },
    {
      id: 'card-tools',
      front: {
        es: '¿Qué pasa si una solicitud de un lote necesita una herramienta que corre en los servidores de su empresa?',
        en: 'What happens if a request in a batch needs a tool that runs on your company’s servers?',
      },
      back: {
        es: 'Termina en la llamada, porque nadie la ejecuta en ese momento. Cada vuelta necesita otra solicitud.',
        en: 'It ends at the call, because nobody runs it at that moment. Each round needs another request.',
      },
    },
    {
      id: 'card-custom-id',
      front: {
        es: '¿Para qué sirve el `custom_id`?',
        en: 'What is the `custom_id` for?',
      },
      back: {
        es: 'Para unir cada resultado con su solicitud, porque llegan en cualquier orden, y para encontrar las que fallaron.',
        en: 'To match each result to its request, because they arrive in any order, and to find the ones that failed.',
      },
    },
    {
      id: 'card-resend',
      front: {
        es: 'En un lote fallaron unos documentos por ser demasiado largos. ¿Qué se reenvía?',
        en: 'Some documents in a batch failed because they were too long. What do you resend?',
      },
      back: {
        es: 'Solo esos, divididos en partes. Sin cambios darían el mismo error.',
        en: 'Only those, split into parts. Unchanged, they would give the same error.',
      },
    },
  ],
}
