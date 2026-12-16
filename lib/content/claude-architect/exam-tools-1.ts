import type { ExamQuestion } from '@/lib/content/schema'

/** The practice exam's questions about tool descriptions and errors. */
export const TOOL_DESIGN_QUESTIONS: ExamQuestion[] = [
  {
    id: 'exam-refund-in-cents',
    type: 'single',
    task: '2.1',
    lesson: 'describing-tools',
    scenario: 'lamp-shop-support',
    prompt: {
      es: 'En una semana, 31 clientes de Casa Lumbre recibieron devoluciones de 45 o 60 centavos cuando les correspondían 45 o 60 dólares. El registro del agente muestra llamadas a `refund_order` con `amount: 45`, y el sistema de pagos cuenta en centavos. En la definición de la herramienta, `amount` es un número obligatorio y la descripción dice «Devuelve el dinero de un pedido». ¿Qué debe corregir primero el equipo?',
      en: 'In one week, 31 Casa Lumbre customers got refunds of 45 or 60 cents when they were owed 45 or 60 dollars. The agent’s log shows calls to `refund_order` with `amount: 45`, and the payment system counts in cents. In the tool’s definition, `amount` is a required number and the description says “Refunds the money for an order”. What should the team fix first?',
    },
    options: [
      {
        id: 'check-twice',
        correct: false,
        text: {
          es: 'Las instrucciones del agente, para que revise dos veces cada monto antes de devolverlo',
          en: 'The agent’s instructions, so that it checks each amount twice before refunding it',
        },
        why: {
          es: 'El agente no sabe que la unidad es el centavo, así que `45` le parecerá correcto también la segunda vez. Pedirle más cuidado sirve cuando tiene el dato y se lo salta. Aquí el dato falta.',
          en: 'The agent doesn’t know that the unit is the cent, so `45` will look right the second time too. Asking for more care helps when it has the information and skips it. Here the information is missing.',
        },
      },
      {
        id: 'cap-at-total',
        correct: false,
        text: {
          es: 'El código de la herramienta, para que rechace montos mayores que el total del pedido',
          en: 'The tool’s code, so that it rejects amounts larger than the total of the order',
        },
        why: {
          es: 'Una devolución de 45 centavos está por debajo del total, de modo que las 31 habrían pasado ese control. El límite protege contra el error contrario, devolver de más, y vale la pena tenerlo por esa razón.',
          en: 'A refund of 45 cents is below the total, so all 31 would have passed that check. The limit protects against the opposite mistake, refunding too much, and is worth having for that reason.',
        },
      },
      {
        id: 'describe-unit',
        correct: true,
        text: {
          es: 'La descripción, para que diga que el monto va en centavos y dé un ejemplo',
          en: 'The description, so that it says the amount is in cents and gives an example',
        },
        why: {
          es: 'De la herramienta, el modelo sabe lo que dice su definición, y ahí falta la unidad. Una línea como «Monto en centavos: 4500 son 45 dólares» quita la duda. Una buena descripción explica qué significa cada parámetro y en qué formato se escribe.[^api-define-tools][^ccar-f-guide]',
          en: 'What the model knows about the tool is what its definition says, and the unit is missing there. A line such as “Amount in cents: 4500 is 45 dollars” removes the doubt. A good description explains what each parameter means and the format it is written in.[^api-define-tools][^ccar-f-guide]',
        },
      },
      {
        id: 'integer-minimum',
        correct: false,
        text: {
          es: 'El esquema de la herramienta, para que `amount` sea un entero con un mínimo de 1',
          en: 'The tool’s schema, so that `amount` is a whole number with a minimum of 1',
        },
        why: {
          es: '`45` es un entero mayor que 1, así que la misma llamada seguiría siendo válida. Un esquema comprueba el tipo y la forma de un valor. Qué significa ese valor lo explica la descripción.',
          en: '`45` is a whole number greater than 1, so the same call would still be valid. A schema checks the type and the shape of a value. The description explains what the value means.',
        },
      },
    ],
  },
  {
    id: 'exam-charge-word-handoff',
    type: 'single',
    task: '2.1',
    lesson: 'describing-tools',
    scenario: 'lamp-shop-support',
    prompt: {
      es: 'Casa Lumbre tiene dos agentes, uno para el chat y otro para el correo, con el mismo modelo y las mismas definiciones de herramientas. Cada uno tiene su propio prompt del sistema (system prompt). Las descripciones dicen que `get_order` trae la fecha del cobro y que `hand_to_person` es para los cobros que el cliente disputa. Con los mismos 50 mensajes, el del correo elige la herramienta correcta en 48 y el del chat en 31. El del chat pasa a una persona casi todo lo que contiene la palabra «cobro», incluso «¿qué día se hizo el cobro de mi pedido?». ¿Qué debe hacer primero el equipo?',
      en: 'Casa Lumbre has two agents, one for chat and one for email, with the same model and the same tool definitions. Each has its own system prompt. The descriptions say that `get_order` returns the date of the charge and that `hand_to_person` is for charges the customer disputes. Given the same 50 messages, the email agent picks the right tool in 48 and the chat agent in 31. The chat agent hands a person nearly everything that contains the word “charge”, even “What day was the charge for my order made?” What should the team do first?',
    },
    options: [
      {
        id: 'find-instruction',
        correct: true,
        text: {
          es: 'Buscar en el prompt del sistema del chat una instrucción que una esa palabra con `hand_to_person`',
          en: 'Look in the chat agent’s system prompt for an instruction that ties that word to `hand_to_person`',
        },
        why: {
          es: 'El modelo y las definiciones son iguales en los dos agentes, así que la diferencia está en el prompt del sistema. Una línea como «si mencionan un cobro, pase el caso a una persona» puede imponerse a una descripción bien escrita, y la guía del examen pide buscar esas instrucciones atadas a una palabra.[^ccar-f-guide] Comparar dos agentes que difieren en una sola cosa indica dónde buscar.',
          en: 'The model and the definitions are the same in both agents, so the difference is in the system prompt. A line such as “if they mention a charge, hand the case to a person” can override a well-written description, and the exam guide asks you to look for instructions tied to a keyword like that.[^ccar-f-guide] Comparing two agents that differ in one thing tells you where to look.',
        },
      },
      {
        id: 'more-examples',
        correct: false,
        text: {
          es: 'Agregar a la descripción de `hand_to_person` más ejemplos de cobros que el cliente disputa',
          en: 'Add to the description of `hand_to_person` more examples of charges that the customer disputes',
        },
        why: {
          es: 'Esa descripción ya funciona: con ella, el agente del correo acierta en 48 de los mismos 50 mensajes. Los ejemplos nuevos no tocarían lo que es distinto en el chat. Ampliarla sería un buen primer paso si los dos agentes fallaran en lo mismo.',
          en: 'That description already works: with it, the email agent gets 48 of the same 50 messages right. New examples wouldn’t touch what is different in the chat agent. Expanding it would be a good first step if both agents failed in the same way.',
        },
      },
      {
        id: 'examples-in-prompt',
        correct: false,
        text: {
          es: 'Agregar al prompt del sistema del chat ejemplos de preguntas sobre cobros que el agente puede contestar',
          en: 'Add to the chat agent’s system prompt examples of questions about charges that it can answer itself',
        },
        why: {
          es: 'Los ejemplos se sumarían a lo que hoy desvía al agente, sin quitarlo. Si una línea del prompt del sistema manda a una persona todo lo que mencione un cobro, el agente recibiría dos indicaciones contrarias. Los ejemplos ayudan después de corregir esa línea, si quedan casos dudosos.',
          en: 'The examples would sit next to whatever leads the agent astray today, without removing it. If a line in the system prompt sends everything that mentions a charge to a person, the agent would get two opposite instructions. Examples help once that line is fixed, if doubtful cases remain.',
        },
      },
      {
        id: 'classifier',
        correct: false,
        text: {
          es: 'Poner antes del agente un clasificador que separe los mensajes sobre cobros de todos los demás',
          en: 'Put a classifier in front of the agent that separates the messages about charges from all the others',
        },
        why: {
          es: 'Un clasificador que separa por tema junta otra vez dos casos distintos: quien pregunta una fecha y quien disputa un cobro. Además, es otra pieza que mantener, y la causa se quedaría donde está.',
          en: 'A classifier that sorts by topic puts two different cases together again: the person asking for a date and the person disputing a charge. It is also one more piece to maintain, and the cause would stay where it is.',
        },
      },
    ],
  },
  {
    id: 'exam-package-or-order',
    type: 'single',
    task: '2.1',
    lesson: 'describing-tools',
    scenario: 'lamp-shop-support',
    prompt: {
      es: 'Casa Lumbre le da a su agente una herramienta nueva, `track_package`, que dice por dónde va un paquete. Ya tenía `get_order`, que muestra los productos, los precios y la preparación del pedido en el almacén. Las dos reciben el mismo número de pedido. En las pruebas, el agente llama a `track_package` con pedidos que no han salido y a `get_order` con paquetes que van en camino. ¿Qué descripción de `track_package` le ayuda más a elegir?',
      en: 'Casa Lumbre gives its agent a new tool, `track_package`, which says where a package is. It already had `get_order`, which shows the items, the prices and how far along the order is in the warehouse. Both take the same order number. In tests, the agent calls `track_package` for orders that haven’t left and `get_order` for packages on their way. Which description of `track_package` helps it choose best?',
    },
    options: [
      {
        id: 'how-it-works',
        correct: false,
        text: {
          es: '«Consulta los sistemas de las dos empresas de mensajería con el número de pedido (por ejemplo, 5317), une sus respuestas y entrega la empresa, la última parada y la fecha estimada.»',
          en: '“Queries the systems of the two courier companies with the order number (such as 5317), merges their answers and returns the courier, the last stop and the estimated date.”',
        },
        why: {
          es: 'Cuenta cómo trabaja la herramienta por dentro, y lo que el agente no sabe es cuándo usarla. Nada le dice que un pedido que sigue en el almacén corresponde a `get_order`. La entrada y la salida están bien explicadas, y con esa frontera agregada la descripción serviría.',
          en: 'It tells how the tool works inside, and what the agent doesn’t know is when to use it. Nothing says that an order still in the warehouse belongs to `get_order`. The input and the output are well explained, and with that boundary added the description would work.',
        },
      },
      {
        id: 'use-it-first',
        correct: false,
        text: {
          es: '«Es la herramienta principal para las entregas. Úsela antes que `get_order` cuando el cliente mencione un pedido, un paquete o un retraso. Recibe el número de pedido (por ejemplo, 5317).»',
          en: '“The main tool for deliveries. Use it before `get_order` when the customer mentions an order, a package or a delay. It takes the order number (such as 5317).”',
        },
        why: {
          es: 'Quien pregunta por un pedido sin enviar también dice «pedido», así que esta regla aumentaría las llamadas equivocadas. Darle prioridad a una herramienta no explica en qué se diferencia de la otra, que es el dato que falta.',
          en: 'Somebody asking about an order that hasn’t shipped also says “order”, so this rule would add to the wrong calls. Giving one tool priority doesn’t explain how it differs from the other, which is what is missing.',
        },
      },
      {
        id: 'shipping-information',
        correct: false,
        text: {
          es: '«Busca la información de envío de un pedido y complementa a `get_order`. Recibe el número de pedido (por ejemplo, 5317) y entrega los datos disponibles en ese momento.»',
          en: '“Looks up the shipping information for an order and complements `get_order`. It takes the order number (such as 5317) and returns the data available at that moment.”',
        },
        why: {
          es: 'La «información de envío» podría estar en cualquiera de las dos, porque `get_order` muestra la preparación del pedido. Dos personas del equipo leerían este texto y discutirían cuál corresponde. Anthropic propone esa prueba: la elección que confunde a una persona confunde también al agente.[^eng-context-engineering]',
          en: 'The “shipping information” could be in either one, because `get_order` shows how far along the order is. Two people on the team would read this text and argue about which one fits. Anthropic suggests that test: a choice that confuses a person confuses the agent too.[^eng-context-engineering]',
        },
      },
      {
        id: 'boundary',
        correct: true,
        text: {
          es: '«Ubica un paquete que ya salió del almacén: última parada y fecha estimada. Recibe el número de pedido (por ejemplo, 5317). Si el pedido no ha salido, use `get_order`.»',
          en: '“Finds a package that has left the warehouse: last stop and estimated date. It takes the order number (such as 5317). If the order hasn’t left, use `get_order`.”',
        },
        why: {
          es: 'Dice en qué caso sirve y en cuál corresponde la otra, que es lo que el agente confunde. Cuando dos herramientas se parecen, la descripción tiene que decir qué situación pide cada una.[^api-troubleshooting-tool-use] En `get_order` conviene escribir lo inverso: si el paquete ya salió, use `track_package`.',
          en: 'It says when this tool fits and when the other one does, which is what the agent mixes up. When two tools are alike, the description has to say which situation calls for each one.[^api-troubleshooting-tool-use] The description of `get_order` should say the reverse: if the package has left, use `track_package`.',
        },
      },
    ],
  },
  {
    id: 'exam-old-figures-as-new',
    type: 'single',
    task: '2.1',
    lesson: 'describing-tools',
    scenario: 'ocean-research',
    prompt: {
      es: 'En el Observatorio Marea, tres subagentes comparten dos herramientas, y el mes próximo las usará también el cuarto. `get_findings` («Obtiene hallazgos sobre un tema») lee lo que se reunió para el informe en curso. `get_results` («Obtiene resultados sobre un tema») busca en los informes de años anteriores. En 4 de los últimos 10 informes, algún subagente usó la segunda en lugar de la primera, y cifras de 2023 salieron como nuevas. Cada informe debe separar lo nuevo de lo ya publicado. ¿Qué cambio corrige mejor la causa?',
      en: 'At Observatorio Marea, three subagents share two tools, and the fourth will start using them next month. `get_findings` (“Gets findings on a topic”) reads what was gathered for the current report. `get_results` (“Gets results on a topic”) searches the reports of earlier years. In 4 of the last 10 reports, one of the subagents used the second in place of the first, and figures from 2023 came out as new. Each report has to keep new data apart from what was already published. Which change best fixes the cause?',
    },
    options: [
      {
        id: 'merge',
        correct: false,
        text: {
          es: 'Unir las dos en `search_findings`, que busca en ambos lugares y entrega una sola lista ordenada según su relación con el tema',
          en: 'Merge the two into `search_findings`, which searches both places and returns a single list sorted by how closely it matches the topic',
        },
        why: {
          es: 'Una sola lista mezclaría lo nuevo con lo ya publicado, y el informe debe separarlos. Unir herramientas conviene cuando hacen casi el mismo trabajo. Estas leen lugares distintos, y cada una sirve para una parte distinta del informe.',
          en: 'A single list would mix new data with what was already published, and the report has to keep them apart. Merging tools makes sense when they do nearly the same job. These read different places, and each one serves a different part of the report.',
        },
      },
      {
        id: 'rename',
        correct: true,
        text: {
          es: 'Renombrarlas como `read_current_findings` y `search_past_reports`, y decir en cada descripción qué lee y cuándo usarla',
          en: 'Rename them `read_current_findings` and `search_past_reports`, and say in each description what it reads and when to use it',
        },
        why: {
          es: 'El modelo elige por el nombre y la descripción, y los de hoy sirven para cualquiera de las dos. Corregirlos en la definición ayuda a los cuatro subagentes a la vez. La guía del examen propone lo mismo cuando dos herramientas se confunden: un nombre que diga su propósito y una descripción que no valga para la otra.[^ccar-f-guide]',
          en: 'The model chooses by the name and the description, and the current ones would fit either tool. Fixing them in the definition helps all four subagents at once. The exam guide proposes the same when two tools get confused: a name that states the purpose and a description that wouldn’t fit the other one.[^ccar-f-guide]',
        },
      },
      {
        id: 'explain-in-prompts',
        correct: false,
        text: {
          es: 'Dejarlas como están y explicar la diferencia en el prompt de cada uno de los tres subagentes, con ejemplos de uso',
          en: 'Leave them as they are and explain the difference in the prompt of each of the three subagents, with examples of use',
        },
        why: {
          es: 'Las dos definiciones seguirían diciendo casi lo mismo, y la diferencia quedaría en tres copias que alguien tiene que mantener. El subagente que empieza el mes próximo tendría la misma confusión. Lo que distingue a una herramienta va en su definición, donde lo lee cualquiera que la use.',
          en: 'The two definitions would still say nearly the same thing, and the difference would be in three copies that somebody has to maintain. The subagent that starts next month would have the same confusion. What sets a tool apart belongs in its definition, where anyone who uses it reads it.',
        },
      },
      {
        id: 'final-checker',
        correct: false,
        text: {
          es: 'Dejarlas como están y agregar otro subagente, que compruebe la fecha de cada cifra y corrija el informe antes de publicarlo',
          en: 'Leave them as they are and add another subagent, which checks the date of each figure and corrects the report before it is published',
        },
        why: {
          es: 'Los subagentes seguirían eligiendo la herramienta equivocada, y la revisión encontraría el error con el trabajo ya hecho. Cada informe pagaría un paso más y parte de la investigación se repetiría. Como segunda protección sirve, una vez corregida la causa.',
          en: 'The subagents would keep choosing the wrong tool, and the check would find the mistake once the work was done. Each report would pay for one more step, and part of the research would be repeated. It works as a second safeguard, once the cause is fixed.',
        },
      },
    ],
  },
  {
    id: 'exam-study-reader-any-request',
    type: 'single',
    task: '2.1',
    lesson: 'describing-tools',
    scenario: 'ocean-research',
    prompt: {
      es: 'En el Observatorio Marea, un subagente usa `read_study`, que recibe un estudio y una petición libre: sacar las temperaturas, listar las obras citadas o explicar el método. La herramienta contesta con texto libre. El paso siguiente necesita cada temperatura con su unidad y la profundidad a la que se midió, y en 3 de cada 10 informes recibe un párrafo sin esos datos. La descripción ya ocupa una página entera y explica los tres usos. ¿Qué diseño resuelve mejor el problema?',
      en: 'At Observatorio Marea, a subagent uses `read_study`, which takes a study and a free-form request: get the temperatures, list the works cited or explain the method. The tool answers in free text. The next step needs each temperature with its unit and the depth where it was measured, and in 3 of every 10 reports it gets a paragraph without them. The description already fills a whole page and explains the three uses. Which design solves the problem best?',
    },
    options: [
      {
        id: 'longer-description',
        correct: false,
        text: {
          es: 'Dejar una sola herramienta y exigir en su descripción la unidad y la profundidad de cada temperatura',
          en: 'Keep a single tool, and demand in its description the unit and the depth of each temperature',
        },
        why: {
          es: 'La salida seguiría siendo texto libre, y nada aseguraría que trajera la unidad y la profundidad. Mejorar la descripción es el primer paso cuando el agente confunde una herramienta con otra. Esta ya llena una página porque cubre tres trabajos, y eso indica que conviene dividirla.',
          en: 'The output would still be free text, and nothing would guarantee that it has the unit and the depth. A better description is the first step when the agent mixes up one tool with another. This one already fills a page because it covers three jobs, and that is a sign it should be split.',
        },
      },
      {
        id: 'converter',
        correct: false,
        text: {
          es: 'Dejar una sola herramienta y agregar un subagente que pase cada respuesta al formato que hace falta',
          en: 'Keep a single tool, and add a subagent that turns each answer into the format that is needed',
        },
        why: {
          es: 'Ese subagente no puede recuperar una profundidad que el párrafo no trae: tendría que abrir otra vez el estudio o inventarla. Cambiar el formato sirve cuando los datos están completos y vienen en otra forma.',
          en: 'That subagent can’t recover a depth that the paragraph doesn’t have: it would have to open the study again or make it up. Changing the format works when the data is complete and arrives in another shape.',
        },
      },
      {
        id: 'defined-output',
        correct: true,
        text: {
          es: 'Dividirla en tres, una para cada trabajo, cada una con su entrada y su salida definidas',
          en: 'Split it into three, one for each job, each with a defined input and a defined output',
        },
        why: {
          es: 'Cada trabajo tiene un resultado distinto, y una petición libre no puede prometer la forma de ninguno. Una herramienta que saca temperaturas y entrega valor, unidad y profundidad le da al paso siguiente algo que puede comprobar. La guía del examen propone dividir así una herramienta genérica: un propósito para cada una, con su contrato de entrada y salida.[^ccar-f-guide]',
          en: 'Each job has a different result, and a free-form request can’t promise the shape of any of them. A tool that extracts temperatures and returns value, unit and depth gives the next step something it can check. The exam guide proposes splitting a generic tool this way: one purpose for each, with its own input and output contract.[^ccar-f-guide]',
        },
      },
      {
        id: 'split-free-text',
        correct: false,
        text: {
          es: 'Dividirla en tres, una para cada trabajo, cada una con su descripción detallada y su respuesta en texto libre',
          en: 'Split it into three, one for each job, each with a detailed description and an answer in free text',
        },
        why: {
          es: 'La respuesta seguiría siendo un párrafo, y la herramienta de temperaturas podría omitir la profundidad, igual que hoy. Dividir con buenas descripciones ayuda al agente a elegir la herramienta, y aquí el fallo está en lo que recibe el paso siguiente. Con una salida de campos fijos, esta división sí serviría.',
          en: 'The answer would still be a paragraph, and the tool for temperatures could leave out the depth, as happens today. Splitting with good descriptions helps the agent choose the tool, and the failure here is in what the next step receives. With an output of fixed fields, this split would work.',
        },
      },
    ],
  },
  {
    id: 'exam-empty-list-outage',
    type: 'single',
    task: '2.2',
    lesson: 'tool-errors',
    scenario: 'lamp-shop-support',
    prompt: {
      es: 'Una tarde, la base de datos de pedidos de Casa Lumbre dejó de responder durante 20 minutos. En ese tiempo, el agente les dijo a 64 clientes que no tenían ningún pedido. El registro muestra que `get_order` devolvió una lista vacía las 64 veces, igual que cuando alguien nunca ha comprado. ¿Qué cambio evita mejor que se repita?',
      en: 'One afternoon, Casa Lumbre’s order database stopped responding for 20 minutes. During that time, the agent told 64 customers that they had no orders. The log shows that `get_order` returned an empty list all 64 times, the same as when somebody has never bought anything. Which change best prevents it from happening again?',
    },
    options: [
      {
        id: 'ask-twice',
        correct: false,
        text: {
          es: 'Dejar la lista vacía en los dos casos, y pedirle al agente que consulte dos veces más antes de responder',
          en: 'Keep the empty list in both cases, and ask the agent to query two more times before it answers',
        },
        why: {
          es: 'En una caída de 20 minutos, las dos consultas siguientes también darían una lista vacía, y el agente diría lo mismo con más seguridad. Quien nunca ha comprado esperaría tres consultas para oír lo que la primera ya decía.',
          en: 'In a 20-minute outage, the next two queries would also return an empty list, and the agent would say the same thing with more confidence. Somebody who has never bought anything would wait for three queries to hear what the first one already said.',
        },
      },
      {
        id: 'every-empty-is-error',
        correct: false,
        text: {
          es: 'Devolver un error con `isError: true` cuando la lista esté vacía, y dejar que el agente consulte otra vez',
          en: 'Return an error with `isError: true` when the list is empty, and let the agent query again',
        },
        why: {
          es: 'Trata como fallo una consulta que sí funcionó: quien nunca ha comprado provocaría reintentos que no pueden cambiar nada. Los dos casos seguirían viéndose iguales para el agente, ahora con el mismo error.',
          en: 'It treats a query that did work as a failure: somebody who has never bought anything would set off retries that can’t change anything. The two cases would still look the same to the agent, now with the same error.',
        },
      },
      {
        id: 'health-tool',
        correct: false,
        text: {
          es: 'Dejar la lista vacía en los dos casos, y agregar una herramienta que diga si la base de datos responde',
          en: 'Keep the empty list in both cases, and add a tool that says whether the database is responding',
        },
        why: {
          es: 'El agente tendría que acordarse de llamarla con cada lista vacía, y la base de datos puede caer o volver entre una llamada y la otra. `get_order` ya sabe si su consulta llegó a hacerse, así que puede decirlo en su propia respuesta.',
          en: 'The agent would have to remember to call it for each empty list, and the database can go down or come back between one call and the other. `get_order` already knows whether its query ran, so it can say so in its own answer.',
        },
      },
      {
        id: 'separate-both',
        correct: true,
        text: {
          es: 'Devolver un error con `isError: true` si la consulta no se pudo hacer, y la lista vacía si no encontró nada',
          en: 'Return an error with `isError: true` if the query couldn’t run, and the empty list if it found nothing',
        },
        why: {
          es: 'Son dos hechos distintos, y la guía del examen pide separarlos: la búsqueda no se pudo hacer, o se hizo y no encontró nada.[^ccar-f-guide] Con el error, el agente puede reintentar o decirle al cliente que el sistema no responde. Cuando la herramienta no marca `isError`, MCP da la llamada por exitosa, y así la lista vacía pasó por una respuesta verdadera.[^mcp-spec-schema]',
          en: 'These are two different facts, and the exam guide asks you to tell them apart: the search couldn’t run, or it ran and found nothing.[^ccar-f-guide] With the error, the agent can retry or tell the customer that the system isn’t responding. When the tool doesn’t set `isError`, MCP takes the call as successful, and that is how the empty list passed for a true answer.[^mcp-spec-schema]',
        },
      },
    ],
  },
  {
    id: 'exam-same-error-three-causes',
    type: 'single',
    task: '2.2',
    lesson: 'tool-errors',
    scenario: 'lamp-shop-support',
    prompt: {
      es: 'En Casa Lumbre, `refund_order` responde a cualquier problema con `isError: true` y el texto «La operación falló». El mes pasado hubo 300 fallos: 120 eran cortes de pocos segundos en el servicio del banco, 100 eran números de pedido mal escritos y 80 eran montos que el agente no puede autorizar. A veces el agente repite la llamada y a veces pasa el caso a una persona, sin relación con la causa. ¿Qué cambio le ayuda más a resolver los casos que sí puede resolver?',
      en: 'At Casa Lumbre, `refund_order` answers any problem with `isError: true` and the text “Operation failed”. Last month there were 300 failures: 120 were outages of a few seconds at the bank’s service, 100 were mistyped order numbers, and 80 were amounts the agent can’t authorize. Sometimes the agent repeats the call and sometimes it hands the case to a person, with no relation to the cause. Which change helps it most to solve the cases it can solve?',
    },
    options: [
      {
        id: 'explain-causes',
        correct: false,
        text: {
          es: 'Que el prompt del sistema explique las tres causas posibles y qué debe hacer el agente ante cada una',
          en: 'Have the system prompt explain the three possible causes and what the agent should do about each one',
        },
        why: {
          es: 'El agente conocería las tres causas y seguiría sin saber cuál tiene delante, porque el mensaje es idéntico en las tres. Esas instrucciones sirven después, cuando el error ya dice qué ocurrió.',
          en: 'The agent would know the three causes and still not know which one it is facing, because the message is identical for all three. Those instructions are useful later, once the error says what happened.',
        },
      },
      {
        id: 'structured-error',
        correct: true,
        text: {
          es: 'Que el error diga su categoría, si admite un reintento y qué ocurrió, en palabras claras',
          en: 'Have the error state its category, whether a retry can help and what happened, in plain words',
        },
        why: {
          es: 'Cada causa pide otra reacción, y el agente la elige con lo que el error le cuenta. Con `errorCategory`, `isRetryable` y una descripción, repite la llamada tras un corte, le pide al cliente el número correcto y pasa a una persona el monto que no puede autorizar. La guía del examen propone esos datos porque un mensaje uniforme no le deja al agente elegir cómo recuperarse.[^ccar-f-guide]',
          en: 'Each cause calls for a different reaction, and the agent picks it from what the error tells it. With `errorCategory`, `isRetryable` and a description, it repeats the call after an outage, asks the customer for the right number and hands a person the amount it can’t authorize. The exam guide proposes those fields because a uniform message doesn’t let the agent choose how to recover.[^ccar-f-guide]',
        },
      },
      {
        id: 'retry-in-tool',
        correct: false,
        text: {
          es: 'Que la herramienta repita la operación hasta tres veces antes de responder, con el mismo mensaje si aún falla',
          en: 'Have the tool repeat the operation up to three times before it answers, with the same message if it still fails',
        },
        why: {
          es: 'Resolvería muchos de los 120 cortes y dejaría los otros 180 casos como están. Un número mal escrito falla también la tercera vez, y el mensaje no le dice al agente que se lo pida otra vez al cliente. Repetir dentro de la herramienta es un buen complemento para los fallos pasajeros (transient errors).',
          en: 'It would solve many of the 120 outages and leave the other 180 cases as they are. A mistyped number fails the third time too, and the message doesn’t tell the agent to ask the customer for it again. Retrying inside the tool is a good addition for transient errors.',
        },
      },
      {
        id: 'technical-detail',
        correct: false,
        text: {
          es: 'Que el error incluya el código interno y el registro técnico completo que dejó el sistema de pagos',
          en: 'Have the error include the internal code and the full technical log that the payment system left',
        },
        why: {
          es: 'Ese registro le sirve a quien repara el sistema, y el agente tendría que deducir de él qué hacer. Un error le sirve al modelo cuando explica cómo corregir la llamada, y un código sin explicación no lo hace.[^eng-writing-tools] Además, ese registro ocuparía contexto en cada fallo.',
          en: 'That log is useful to whoever repairs the system, and the agent would have to work out from it what to do. An error helps the model when it explains how to correct the call, and a code with no explanation doesn’t.[^eng-writing-tools] That log would also use up context with each failure.',
        },
      },
    ],
  },
  {
    id: 'exam-late-return-code',
    type: 'single',
    task: '2.2',
    lesson: 'tool-errors',
    scenario: 'lamp-shop-support',
    prompt: {
      es: 'Casa Lumbre acepta devoluciones durante 30 días, y nadie en la empresa puede hacer excepciones. Un cliente quiere devolver una lámpara que compró hace 41 días. `refund_order` responde con `isError: true` y el texto «RT-07: 41 > 30». El agente prueba con otros montos, luego con otras fechas, y al final le dice al cliente que hay un problema técnico. ¿Qué debería devolver la herramienta en un caso así?',
      en: 'Casa Lumbre accepts returns for 30 days, and nobody at the company can make exceptions. A customer wants to return a lamp bought 41 days ago. `refund_order` answers with `isError: true` and the text “RT-07: 41 > 30”. The agent tries other amounts, then other dates, and in the end tells the customer that there is a technical problem. What should the tool return in a case like this?',
    },
    options: [
      {
        id: 'explain-rule',
        correct: true,
        text: {
          es: 'Un error con `isRetryable: false` y una explicación del plazo que el agente pueda darle al cliente',
          en: 'An error with `isRetryable: false` and an explanation of the time limit that the agent can give the customer',
        },
        why: {
          es: 'El plazo es una regla del negocio: repetir la llamada no lo cambia, y el cliente necesita saber el motivo. La marca le dice al agente que deje de probar, y una frase como «Este pedido pasó los 30 días para devoluciones» le da una respuesta verdadera. La guía del examen pide las dos cosas cuando se incumple una regla del negocio, y ahí escribe la marca como `retriable: false`.[^ccar-f-guide]',
          en: 'The time limit is a business rule: repeating the call doesn’t change it, and the customer needs to know the reason. The flag tells the agent to stop trying, and a sentence such as “This order is past the 30 days for returns” gives it a true answer. The exam guide asks for both when a business rule is broken, and there it writes the flag as `retriable: false`.[^ccar-f-guide]',
        },
      },
      {
        id: 'send-to-person',
        correct: false,
        text: {
          es: 'Un error con `isRetryable: false` y la indicación de pasarle el caso a una persona del equipo de atención',
          en: 'An error with `isRetryable: false` and the instruction to hand the case to a person on the support team',
        },
        why: {
          es: 'La persona daría la misma respuesta, porque nadie puede hacer excepciones, y el cliente habría esperado para oírla. La marca es correcta. Pasar el caso conviene cuando alguien puede autorizar lo que el agente no puede.',
          en: 'The person would give the same answer, because nobody can make exceptions, and the customer would have waited to hear it. The flag is right. Handing over the case makes sense when somebody can authorize what the agent can’t.',
        },
      },
      {
        id: 'fields-to-correct',
        correct: false,
        text: {
          es: 'Un error con `isRetryable: true` y la lista de los datos que el agente puede corregir antes de intentarlo otra vez',
          en: 'An error with `isRetryable: true` and the list of the fields that the agent can correct before it tries again',
        },
        why: {
          es: 'No hay ningún dato que corregir: la fecha de compra es correcta y el plazo venció. Esa marca invitaría al agente a seguir probando montos y fechas, como hace hoy. Decirle qué corregir ayuda con un error de validación (validation error), como un número de pedido al que le falta una cifra.',
          en: 'There is nothing to correct: the purchase date is right and the time limit has passed. That flag would invite the agent to go on trying amounts and dates, as it does today. Telling it what to correct helps with a validation error, such as an order number with a digit missing.',
        },
      },
      {
        id: 'no-error-policy',
        correct: false,
        text: {
          es: 'Un resultado sin `isError`, con los datos del pedido y el texto completo de la política de devoluciones',
          en: 'A result without `isError`, with the order’s data and the full text of the store’s return policy',
        },
        why: {
          es: 'Sin esa marca, MCP da la llamada por exitosa.[^mcp-spec-schema] El agente podría anunciar una devolución que nunca se hizo. Para evitarlo, tendría que leer la política entera y deducir que el plazo venció.',
          en: 'Without that flag, MCP takes the call as successful.[^mcp-spec-schema] The agent could announce a refund that never happened. To avoid that, it would have to read the whole policy and work out that the time limit has passed.',
        },
      },
    ],
  },
  {
    id: 'exam-slow-and-denied-stations',
    type: 'single',
    task: '2.2',
    lesson: 'tool-errors',
    scenario: 'ocean-research',
    prompt: {
      es: 'Para cada informe de mareas, un subagente del Observatorio Marea consulta por internet los datos de nueve estaciones de la costa. Algunas consultas superan el tiempo de espera (timeout), y casi todas funcionan al segundo intento. Otras tardan un minuto en responder «sin permiso para esta estación», y repetirlas no cambia nada. Hoy el subagente se detiene ante cualquier error y el coordinador lo lanza de nuevo desde cero, de modo que repite las consultas que ya habían salido bien. ¿Qué diseño conviene más?',
      en: 'For each tide report, a subagent at Observatorio Marea queries the data of nine coastal stations online. Some queries time out, and nearly all of them work on the second try. Others take a minute to answer “no permission for this station”, and repeating them changes nothing. Today the subagent stops at any error and the coordinator launches it again from scratch, so it repeats the queries that had already worked. Which design fits best?',
    },
    options: [
      {
        id: 'report-each-error',
        correct: false,
        text: {
          es: 'El subagente le informa al coordinador cada error en cuanto ocurre, con sus detalles, y espera a que este decida si repite la consulta',
          en: 'The subagent reports each error to the coordinator as soon as it happens, with its details, and waits for it to decide whether to repeat the query',
        },
        why: {
          es: 'El coordinador tendría que ocuparse de demoras que el subagente resuelve con otro intento, y el trabajo se detendría en cada una. Los detalles le sirven cuando el error exige una decisión que el subagente no puede tomar.',
          en: 'The coordinator would have to deal with delays that the subagent solves with another try, and the work would stop at each one. The details are useful to the coordinator when the error calls for a decision the subagent can’t make.',
        },
      },
      {
        id: 'retry-everything',
        correct: false,
        text: {
          es: 'El subagente repite hasta tres veces cualquier consulta que falle, y le informa al coordinador lo que no pudo resolver y los datos que ya tiene',
          en: 'The subagent retries any failed query up to three times, and reports to the coordinator what it couldn’t solve and the data it already has',
        },
        why: {
          es: 'Una consulta sin permiso será rechazada las tres veces, y el subagente esperaría un minuto más en cada intento. Antes de repetir hay que saber si el error admite un reintento. El informe al coordinador, con los datos que hay y lo que falta, sí es correcto.',
          en: 'A query without permission will be refused all three times, and the subagent would wait another minute on each try. Before retrying, it has to know whether a retry can help. The report to the coordinator, with the data there is and what is missing, is right.',
        },
      },
      {
        id: 'retry-transient-report-rest',
        correct: true,
        text: {
          es: 'El subagente repite hasta tres veces las consultas que superan la espera, y le informa al coordinador lo que no pudo resolver y los datos que ya tiene',
          en: 'The subagent retries timed-out queries up to three times, and reports to the coordinator what it couldn’t solve and the data it already has',
        },
        why: {
          es: 'Cada error se atiende donde se puede resolver. Otro intento basta para casi todas las demoras, y el coordinador recibe lo que pide otra decisión, como solicitar el permiso o buscar esos datos en otra fuente. La guía del examen pide esa recuperación dentro del subagente, y que al coordinador llegue el resto, con los resultados parciales y lo que se intentó.[^ccar-f-guide]',
          en: 'Each error is handled where it can be solved. Another try is enough for nearly all the delays, and the coordinator gets what needs a different decision, such as requesting the permission or looking for that data in another source. The exam guide asks for that recovery inside the subagent, and for the rest to reach the coordinator with the partial results and what was attempted.[^ccar-f-guide]',
        },
      },
      {
        id: 'denied-as-empty',
        correct: false,
        text: {
          es: 'El subagente repite hasta tres veces las consultas que superan la espera, y anota las estaciones sin permiso como estaciones sin mediciones',
          en: 'The subagent retries timed-out queries up to three times, and records the stations without permission as stations with no measurements',
        },
        why: {
          es: 'La falta de permiso y la falta de mediciones son hechos distintos, y al coordinador le llegarían como si fueran lo mismo. El informe saldría incompleto sin que nadie lo supiera. Repetir las consultas lentas es correcto, y de las estaciones sin permiso hay que informar el motivo.',
          en: 'A missing permission and a lack of measurements are different facts, and they would reach the coordinator as if they were the same. The report would come out incomplete without anyone knowing. Retrying the slow queries is right, and the stations without permission have to be reported with the reason.',
        },
      },
    ],
  },
]
