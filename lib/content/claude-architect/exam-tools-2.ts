import type { ExamQuestion } from '@/lib/content/schema'

/** The practice exam's questions about sharing out tools, MCP servers and built-in tools. */
export const TOOL_SETUP_QUESTIONS: ExamQuestion[] = [
  {
    id: 'exam-report-writer-searches',
    type: 'single',
    task: '2.3',
    lesson: 'sharing-out-tools',
    scenario: 'ocean-research',
    prompt: {
      es: 'En el Observatorio Marea, el subagente que redacta recibe los hallazgos ya reunidos y debe escribir el informe a partir de ellos. En 6 de los últimos 20 informes buscó en la web por su cuenta y añadió cifras que nadie había revisado. Su prompt ya le prohíbe buscar. Los cuatro subagentes comparten la misma lista de 19 herramientas. ¿Qué cambio corrige mejor la causa?',
      en: 'At Observatorio Marea, the subagent that writes receives the findings already gathered and must write the report from them. In 6 of the last 20 reports, it searched the web on its own and added figures nobody had checked. Its prompt already tells it not to search. All four subagents share the same list of 19 tools. Which change best fixes the cause?',
    },
    options: [
      {
        id: 'repeat-ban',
        correct: false,
        text: {
          es: 'Repetir la prohibición al final del prompt, con dos ejemplos de informes correctos',
          en: 'Repeat the ban at the end of the prompt, with two examples of correct reports',
        },
        why: {
          es: 'Una prohibición más visible sigue siendo una instrucción, y la que ya existe falló en 6 de 20 informes. Los ejemplos ayudan cuando el criterio es dudoso. Aquí está claro, y la herramienta de búsqueda sigue a su alcance.',
          en: 'A more visible ban is still an instruction, and the one already there failed in 6 of 20 reports. Examples help when the criterion is unclear. Here it is clear, and the search tool is still within reach.',
        },
      },
      {
        id: 'longer-descriptions',
        correct: false,
        text: {
          es: 'Ampliar las descripciones de las 19 herramientas con los casos en que se usan',
          en: 'Expand the descriptions of the 19 tools with the cases in which each is used',
        },
        why: {
          es: 'Las descripciones ayudan a elegir entre herramientas que el agente debe usar, y al que redacta no le toca buscar con ninguna. Serían el primer cambio si el subagente que busca en la web confundiera dos herramientas parecidas.',
          en: 'Descriptions help an agent choose among tools it is meant to use, and the writer isn’t meant to search with any of them. They would be the first change if the web search subagent mixed up two similar tools.',
        },
      },
      {
        id: 'tools-by-role',
        correct: true,
        text: {
          es: 'Dar a cada subagente una lista propia, con las pocas herramientas de su papel',
          en: 'Give each subagent a list of its own, with the few tools its role requires',
        },
        why: {
          es: 'Sin una herramienta de búsqueda, el subagente que redacta no puede buscar, diga lo que diga su prompt. Un agente con herramientas ajenas a su especialidad tiende a usarlas mal, y una lista larga le hace más difícil elegir bien.[^ccar-f-guide] En el Agent SDK, un subagente al que no se le indica una lista recibe todas las disponibles, así que conviene escribir la suya.[^sdk-subagents]',
          en: 'Without a search tool, the subagent that writes can’t search, whatever its prompt says. An agent with tools outside its specialty tends to misuse them, and a long list makes it harder to choose well.[^ccar-f-guide] In the Agent SDK, a subagent with no list of its own gets every available tool, so write one for it.[^sdk-subagents]',
        },
      },
      {
        id: 'figure-reviewer',
        correct: false,
        text: {
          es: 'Añadir un quinto subagente que revise cada informe y quite las cifras sin respaldo',
          en: 'Add a fifth subagent that reviews each report and removes unsupported figures',
        },
        why: {
          es: 'El revisor actuaría cuando la búsqueda ya se hizo y la cifra ya está escrita. Cada informe costaría un paso más, y el subagente que redacta seguiría saliéndose de su papel.',
          en: 'The reviewer would act once the search is done and the figure is already written. Each report would cost one more step, and the subagent that writes would keep stepping outside its role.',
        },
      },
    ],
  },
  {
    id: 'exam-opens-any-page',
    type: 'single',
    task: '2.3',
    lesson: 'sharing-out-tools',
    scenario: 'ocean-research',
    prompt: {
      es: 'En el Observatorio Marea, el subagente que lee documentos abre direcciones web con `open_url`, que acepta cualquier página. Su papel es leer documentos, es decir, informes y tablas de datos, pero también ha abierto foros y portadas de periódicos, y citó dos como si fueran estudios. Los informes vienen de cientos de institutos, y cada semana aparece un instituto nuevo. ¿Qué diseño evita mejor el problema?',
      en: 'At Observatorio Marea, the subagent that reads documents opens web addresses with `open_url`, which accepts any page. Its role is to read documents, meaning reports and data tables, but it has also opened forums and newspaper front pages, and it cited two of them as if they were studies. The reports come from hundreds of institutes, and a new institute turns up every week. Which design best prevents the problem?',
    },
    options: [
      {
        id: 'constrained-tool',
        correct: true,
        text: {
          es: 'Reemplazar `open_url` por `load_report`, que rechaza lo que no sea un documento',
          en: 'Replace `open_url` with `load_report`, which rejects anything but a document',
        },
        why: {
          es: 'El límite pasa a estar en la herramienta: un foro devuelve un error, y el subagente no tiene otra forma de abrirlo. La guía del examen propone ese cambio, de una herramienta genérica a una acotada (constrained), que valida la dirección que recibe.[^ccar-f-guide] Como comprueba el tipo de contenido, también sirve para un instituto que nadie conocía.',
          en: 'The limit moves into the tool: a forum returns an error, and the subagent has no other way to open it. The exam guide proposes that change, from a generic tool to a constrained one that validates the address it gets.[^ccar-f-guide] Because it checks the type of content, it also works for an institute nobody had heard of.',
        },
      },
      {
        id: 'both-tools',
        correct: false,
        text: {
          es: 'Añadir `load_report` para los documentos y conservar `open_url` para lo demás',
          en: 'Add `load_report` for the documents and keep `open_url` for everything else',
        },
        why: {
          es: 'Mientras `open_url` siga en su lista, el subagente puede abrir otro foro con ella. Además, tendría que elegir entre dos herramientas que abren direcciones. Conservar la genérica tiene sentido en un agente cuyo papel incluye páginas de todo tipo, como el que busca en la web.',
          en: 'While `open_url` stays on its list, the subagent can open another forum with it. It would also have to choose between two tools that open addresses. Keeping the generic one makes sense for an agent whose role includes pages of every kind, such as the one that searches the web.',
        },
      },
      {
        id: 'clearer-description',
        correct: false,
        text: {
          es: 'Aclarar en la descripción de `open_url` que sirve para abrir informes y tablas',
          en: 'State in the description of `open_url` that it is for opening reports and tables',
        },
        why: {
          es: 'Una descripción orienta a Claude, y la herramienta seguiría aceptando cualquier página. Es el primer cambio cuando el agente confunde dos herramientas. Aquí el fallo es que la única que tiene para abrir direcciones permite más de lo que su papel pide.',
          en: 'A description guides Claude, and the tool would still accept any page. It is the first change when an agent mixes up two tools. Here the flaw is that the one tool it has for opening addresses allows more than its role calls for.',
        },
      },
      {
        id: 'fixed-list',
        correct: false,
        text: {
          es: 'Limitar `open_url` a una lista fija con las direcciones de los institutos conocidos',
          en: 'Limit `open_url` to a fixed list with the addresses of the known institutes',
        },
        why: {
          es: 'El informe de un instituto nuevo quedaría fuera hasta que alguien ampliara la lista, y cada semana aparece uno. La lista tampoco separa un informe de la portada de noticias del mismo instituto. Es una buena solución cuando las fuentes son pocas y estables.',
          en: 'A report from a new institute would be left out until somebody extended the list, and one turns up every week. The list also can’t tell a report from the same institute’s news page. It is a good solution when the sources are few and stable.',
        },
      },
    ],
  },
  {
    id: 'exam-one-tool-for-the-reader',
    type: 'single',
    task: '2.3',
    lesson: 'sharing-out-tools',
    scenario: 'ocean-research',
    prompt: {
      es: 'En el Observatorio Marea, el subagente que lee documentos no tiene herramientas de otros papeles. Lo que le falta se lo pide al coordinador, que lo encarga a otro subagente, y la respuesta tarda cerca de un minuto. El equipo revisó las peticiones de los últimos 60 informes y encontró cuatro tipos. Va a dar a ese subagente una sola herramienta nueva, limitada a un tipo de petición, y dejará los demás como están. ¿Qué tipo conviene elegir?',
      en: 'At Observatorio Marea, the subagent that reads documents has no tools from other roles. When it is missing something, it asks the coordinator, which passes the request to another subagent, and the answer takes about a minute. The team went through the requests from the last 60 reports and found four kinds. It will give that subagent one new tool, limited to one kind of request, and leave the rest as they are. Which kind should the team choose?',
    },
    options: [
      {
        id: 'most-requested',
        correct: false,
        text: {
          es: 'Cuál de dos estudios que no coinciden es más confiable: 240 peticiones, con varias búsquedas cada una',
          en: 'Which of two studies that disagree is more reliable: 240 requests, with several searches each',
        },
        why: {
          es: 'Es la petición más frecuente, pero una herramienta limitada no la resuelve: hay que buscar varias veces y comparar. Con las herramientas para hacerlo, este subagente terminaría investigando en lugar de leer. Ese trabajo sigue mejor en manos del coordinador, que lo encarga a quien busca en la web.',
          en: 'It is the most frequent request, but a limited tool can’t settle it: it takes several searches and a comparison. With the tools to do that, this subagent would end up researching instead of reading. That work is better left to the coordinator, which gives it to the subagent that searches the web.',
        },
      },
      {
        id: 'founding-year',
        correct: false,
        text: {
          es: 'El año en que se fundó un instituto: 2 peticiones, resueltas con una consulta cada una',
          en: 'The year an institute was founded: 2 requests, settled with one lookup each',
        },
        why: {
          es: 'Una herramienta la resolvería, pero hizo falta dos veces en 60 informes. En todos los demás sería una opción más entre las que el subagente tiene que elegir. Para ahorrar dos esperas de un minuto no vale la pena: el recorrido por el coordinador ya funciona.',
          en: 'A tool would settle it, but it was needed twice in 60 reports. In all the others, it would be one more option for the subagent to choose from. Saving two waits of one minute isn’t worth that: the route through the coordinator already works.',
        },
      },
      {
        id: 'two-stations',
        correct: false,
        text: {
          es: 'Por qué dos estaciones miden valores distintos: 4 peticiones, con varias búsquedas cada una',
          en: 'Why two stations measure different values: 4 requests, with several searches each',
        },
        why: {
          es: 'Aparece poco y exige varias búsquedas, así que falla por los dos lados: ahorraría cuatro esperas, y una herramienta limitada no bastaría. Un caso así le corresponde al coordinador, que puede encargar las búsquedas y revisar lo que vuelve.',
          en: 'It is rare and takes several searches, so it fails on both counts: it would save four waits, and a limited tool wouldn’t be enough. A case like this belongs with the coordinator, which can assign the searches and check what comes back.',
        },
      },
      {
        id: 'species-name',
        correct: true,
        text: {
          es: 'El nombre científico de una especie: 190 peticiones, resueltas con una consulta cada una',
          en: 'The scientific name of a species: 190 requests, settled with one lookup each',
        },
        why: {
          es: 'Es frecuente y se resuelve con una consulta, así que una herramienta pequeña ahorra 190 esperas sin sacar al subagente de su papel. La guía del examen reserva las herramientas de otro papel para necesidades concretas y muy frecuentes, y deja los casos complejos en manos del coordinador.[^ccar-f-guide] Antes de añadir una, mire las dos cosas: cada cuánto hace falta y si una consulta corta basta.',
          en: 'It is frequent and one lookup settles it, so a small tool saves 190 waits without taking the subagent out of its role. The exam guide keeps tools from another role for specific needs that come up often, and leaves complex cases to the coordinator.[^ccar-f-guide] Before adding one, check both things: how often it is needed, and whether a short lookup is enough.',
        },
      },
    ],
  },
  {
    id: 'exam-returned-lamp-record',
    type: 'single',
    task: '2.3',
    lesson: 'sharing-out-tools',
    scenario: 'lamp-shop-support',
    prompt: {
      es: 'Cuando una lámpara devuelta llega al almacén de Casa Lumbre, un programa le pide a Claude que prepare su ficha con tres herramientas. El primer paso es siempre el mismo: `scan_serial` saca el número de serie de la foto de la etiqueta. Lo que sigue depende de ese número y del daño: `check_warranty`, `find_spare_part`, las dos o ninguna. Cuando no queda nada por consultar, Claude debe terminar con dos frases para el almacén. El modelo admite todos los valores de `tool_choice`. ¿Cómo conviene configurarlo?',
      en: 'When a returned lamp reaches Casa Lumbre’s warehouse, a program asks Claude to prepare its record with three tools. The first step is always the same: `scan_serial` gets the serial number from the photo of the label. What comes next depends on that number and on the damage: `check_warranty`, `find_spare_part`, both or neither. When there is nothing left to look up, Claude has to finish with two sentences for the warehouse. The model accepts every `tool_choice` value. How should it be set?',
    },
    options: [
      {
        id: 'forced-every-time',
        correct: false,
        text: {
          es: 'Forzar `scan_serial` en todas las solicitudes, hasta que Claude termine la ficha',
          en: 'Force `scan_serial` in every request, until Claude has finished the whole record',
        },
        why: {
          es: 'Claude solo podría leer la etiqueta una y otra vez, porque una herramienta forzada se llama en cada solicitud que la lleva.[^api-define-tools] Nunca llegaría a la garantía ni a las dos frases. Conviene forzar el paso que no puede faltar, y solo en la solicitud que le toca.',
          en: 'Claude could only read the label over and over, because a forced tool is called in every request that carries it.[^api-define-tools] It would never get to the warranty or to the two sentences. Force the step that can’t be missing, and only in the request where it belongs.',
        },
      },
      {
        id: 'forced-then-auto',
        correct: true,
        text: {
          es: 'Forzar `scan_serial` en la primera solicitud y usar `auto` en las siguientes',
          en: 'Force `scan_serial` in the first request, and use `auto` in the ones after it',
        },
        why: {
          es: 'El primer paso se conoce de antemano y los demás no, así que cada parte pide un valor distinto. Forzar la herramienta por su nombre asegura que `scan_serial` sea la primera llamada.[^ccar-f-guide] Después, con `auto`, Claude consulta lo que haga falta o termina con sus dos frases. Algunos modelos recientes no dejan forzar una herramienta,[^api-define-tools] y por eso la pregunta aclara que este admite todos los valores.',
          en: 'The first step is known in advance and the rest are not, so each part calls for a different value. Forcing the tool by name makes sure that `scan_serial` is the first call.[^ccar-f-guide] After that, with `auto`, Claude looks up whatever is needed or finishes with its two sentences. Some recent models don’t let you force a tool,[^api-define-tools] which is why the question says that this one accepts every value.',
        },
      },
      {
        id: 'any-then-auto',
        correct: false,
        text: {
          es: 'Usar `any` en la primera solicitud y `auto` en todas las que vengan después',
          en: 'Use `any` in the first request, and `auto` in all the ones that come after it',
        },
        why: {
          es: 'Con `any`, Claude tiene que llamar a una herramienta, pero elige cuál,[^api-define-tools] y podría empezar por el repuesto sin tener el número de serie. Ese valor conviene cuando hace falta una llamada y la elección depende del caso. Aquí la primera es siempre la misma.',
          en: 'With `any`, Claude has to call a tool but chooses which one,[^api-define-tools] and it could start with the spare part without having the serial number. That value fits when a call is required and the choice depends on the case. Here the first one is always the same.',
        },
      },
      {
        id: 'any-every-time',
        correct: false,
        text: {
          es: 'Usar `any` en todas las solicitudes, hasta que Claude termine la ficha',
          en: 'Use `any` in every request, until Claude has finished the whole record',
        },
        why: {
          es: 'Con `any`, cada respuesta tiene que llevar una llamada,[^api-define-tools] de modo que Claude no podría terminar con las dos frases. Si la lámpara no necesita más consultas, tendría que hacer alguna de sobra. Además, la primera podría no ser `scan_serial`.',
          en: 'With `any`, every response has to carry a call,[^api-define-tools] so Claude couldn’t finish with the two sentences. If the lamp needs no more lookups, it would have to make one for nothing. Besides, the first one might not be `scan_serial`.',
        },
      },
    ],
  },
  {
    id: 'exam-shared-and-experimental',
    type: 'single',
    task: '2.4',
    lesson: 'mcp-servers',
    scenario: 'bus-company-code',
    prompt: {
      es: 'En Ruta Norte, ocho personas necesitan en Claude Code el servidor MCP de su gestor de incidencias (issue tracker), cada una con su propio token, y quieren que la configuración llegue con el repositorio. Una de ellas prueba además un servidor experimental en varios proyectos suyos, y los demás no deben recibirlo. La empresa prohíbe guardar credenciales en Git, aunque sean de solo lectura. ¿Dónde conviene configurar cada servidor?',
      en: 'At Ruta Norte, eight people need the MCP server of their issue tracker in Claude Code, each with their own token, and they want the configuration to arrive with the repository. One of them is also trying out an experimental server in several projects of her own, and the others shouldn’t get it. The company forbids storing credentials in Git, even read-only ones. Where should each server be configured?',
    },
    options: [
      {
        id: 'shared-token',
        correct: false,
        text: {
          es: 'El del gestor, en `.mcp.json` con un token común de solo lectura; el experimental, en el `~/.claude.json` de ella',
          en: 'The tracker’s in `.mcp.json` with one shared read-only token; the experimental one in her `~/.claude.json`',
        },
        why: {
          es: 'El token quedaría escrito en un archivo que se sube a Git, y la empresa lo prohíbe aunque sea de solo lectura. Además, cada persona debía usar el suyo. El lugar del servidor experimental sí es el correcto.',
          en: 'The token would be written in a file that goes into Git, and the company forbids that even if it is read-only. Each person was also supposed to use their own. The place for the experimental server is right.',
        },
      },
      {
        id: 'both-in-project',
        correct: false,
        text: {
          es: 'Los dos, en `.mcp.json` con una variable de entorno para cada token y un nombre que indique que el experimental es de ella',
          en: 'Both in `.mcp.json`, with an environment variable for each token and a server name that marks the experimental one as hers',
        },
        why: {
          es: 'Lo que está en `.mcp.json` llega a todo el que clone el repositorio,[^cc-mcp] así que los ocho recibirían el servidor experimental. El nombre avisa, pero no cambia quién lo recibe, y ella tampoco lo tendría en sus otros proyectos. Las variables sí resuelven lo de los tokens.',
          en: 'What is in `.mcp.json` reaches everyone who clones the repository,[^cc-mcp] so all eight would get the experimental server. The name warns them but doesn’t change who gets it, and she still wouldn’t have it in her other projects. The variables do take care of the tokens.',
        },
      },
      {
        id: 'both-in-home',
        correct: false,
        text: {
          es: 'Los dos, en el `~/.claude.json` de cada persona que los use, con los pasos y las variables explicados en el README',
          en: 'Both in the `~/.claude.json` of each person who uses them, with the steps and variables explained in the README',
        },
        why: {
          es: '`~/.claude.json` no se comparte,[^cc-mcp] de modo que cada persona configuraría el gestor a mano y repetiría el trabajo cuando algo cambie. El README explica los pasos, pero el equipo pidió que la configuración llegara con el repositorio.',
          en: '`~/.claude.json` isn’t shared,[^cc-mcp] so each person would set up the tracker by hand and repeat the work when something changes. The README explains the steps, but the team asked for the configuration to arrive with the repository.',
        },
      },
      {
        id: 'split-by-audience',
        correct: true,
        text: {
          es: 'El del gestor, en `.mcp.json` con una variable de entorno para el token; el experimental, en el `~/.claude.json` de ella',
          en: 'The tracker’s in `.mcp.json` with an environment variable for the token; the experimental one in her `~/.claude.json`',
        },
        why: {
          es: '`.mcp.json` viaja con el repositorio, y en él la variable de entorno (environment variable) `${TRACKER_TOKEN}` toma el valor que cada persona tiene en su computadora, así que el token no entra en Git.[^cc-mcp] `~/.claude.json` es personal y puede servir para todos los proyectos de ella.[^cc-mcp] Pregunte primero quién debe recibir el servidor, porque eso decide el archivo.',
          en: '`.mcp.json` travels with the repository, and in it the environment variable `${TRACKER_TOKEN}` takes the value each person has on their computer, so the token stays out of Git.[^cc-mcp] `~/.claude.json` is personal and can cover all of her projects.[^cc-mcp] Ask first who should get the server, because that decides the file.',
        },
      },
    ],
  },
  {
    id: 'exam-second-trip-search',
    type: 'single',
    task: '2.4',
    lesson: 'mcp-servers',
    scenario: 'bus-company-code',
    prompt: {
      es: 'En Ruta Norte, Claude Code encontraba sin problemas los viajes de los datos de prueba con `find_trips`, del servidor MCP de pasajes. El lunes el equipo conectó un segundo servidor, el del taller mecánico, que tiene una herramienta `search_trips` descrita como «Busca viajes». Desde entonces, en 3 de cada 10 sesiones Claude busca en el taller un viaje que está en pasajes. Nadie tocó el servidor de pasajes, y en esas mismas sesiones Claude usa correctamente las otras herramientas de ese servidor. ¿Qué explica el fallo?',
      en: 'At Ruta Norte, Claude Code had no trouble finding trips in the test data with `find_trips`, from the ticketing MCP server. On Monday the team connected a second server, the repair shop’s, which has a tool called `search_trips` described as “Searches trips”. Since then, in 3 of every 10 sessions, Claude looks in the repair shop for a trip that is in ticketing. Nobody touched the ticketing server, and in those same sessions Claude uses its other tools correctly. What explains the failure?',
    },
    options: [
      {
        id: 'one-at-a-time',
        correct: false,
        text: {
          es: 'Claude trabaja con un servidor a la vez y se queda en el último que se conectó',
          en: 'Claude works with one server at a time and stays on the last one connected',
        },
        why: {
          es: 'Si trabajara con uno a la vez, en esas sesiones no usaría otras herramientas del servidor de pasajes, y las usa. Claude no cambia de un servidor a otro: las herramientas de todos los configurados están disponibles al mismo tiempo.[^ccar-f-guide]',
          en: 'If it worked with one at a time, it wouldn’t use other tools from the ticketing server in those sessions, and it does. Claude doesn’t switch from one server to another: the tools of all the configured ones are available at the same time.[^ccar-f-guide]',
        },
      },
      {
        id: 'two-alike',
        correct: true,
        text: {
          es: 'Las herramientas de ambos están disponibles a la vez, y dos de ellas se parecen',
          en: 'The tools of both are available at the same time, and two of them look alike',
        },
        why: {
          es: 'Claude dispone a la vez de las herramientas de todos los servidores configurados[^ccar-f-guide] y elige por el nombre y la descripción. Por eso un servidor nuevo puede empeorar la elección aunque nadie toque los anteriores. El arreglo está en las descripciones: qué viajes busca cada herramienta y cuándo usar la otra.',
          en: 'Claude has the tools of all the configured servers at the same time[^ccar-f-guide] and chooses by name and description. That’s why a new server can make the choice worse even if nobody touches the earlier ones. The fix is in the descriptions: which trips each tool searches, and when to use the other one.',
        },
      },
      {
        id: 'order-in-file',
        correct: false,
        text: {
          es: 'El servidor que aparece al final de `.mcp.json` tiene prioridad sobre los otros',
          en: 'The server that appears last in `.mcp.json` takes priority over the others',
        },
        why: {
          es: 'Una prioridad fija daría el mismo resultado en todas las sesiones, y el error aparece en 3 de cada 10. La prioridad existe para otro caso: cuando un mismo servidor está definido en varios alcances (scopes), Claude Code usa una de esas definiciones.[^cc-mcp]',
          en: 'A fixed priority would give the same result in every session, and the error shows up in 3 of every 10. Priority exists for another case: when the same server is defined in several scopes, Claude Code uses one of those definitions.[^cc-mcp]',
        },
      },
      {
        id: 'pushed-out',
        correct: false,
        text: {
          es: 'Las herramientas nuevas llenaron el contexto y desplazaron a las del primero',
          en: 'The new tools filled the context and pushed out the ones from the first server',
        },
        why: {
          es: 'En las sesiones que fallan, Claude sigue usando otras herramientas del servidor de pasajes, así que nada las desplazó. Muchas definiciones sí ocupan contexto y hacen más difícil elegir, pero aquí la confusión es entre las dos que buscan viajes.',
          en: 'In the sessions that fail, Claude still uses other tools from the ticketing server, so nothing pushed them out. Many definitions do take up context and make choosing harder, but here the mix-up is between the two that search trips.',
        },
      },
    ],
  },
  {
    id: 'exam-rule-tracer-ignored',
    type: 'single',
    task: '2.4',
    lesson: 'mcp-servers',
    scenario: 'old-system-tools',
    prompt: {
      es: 'El agente de la Cooperativa Andes tiene una herramienta MCP, `trace_rule`, que muestra dónde se aplica una regla de crédito, incluso cuando la llamada pasa por archivos de configuración. Su descripción dice «Analiza reglas». En 31 de 40 preguntas sobre reglas, el agente usó Grep y omitió lugares que `trace_rule` habría encontrado. Para buscar mensajes de error, en cambio, Grep es la mejor opción. ¿Qué conviene cambiar primero?',
      en: 'Cooperativa Andes’s agent has an MCP tool, `trace_rule`, that shows where a loan rule is applied, even when the call goes through configuration files. Its description says “Analyzes rules”. In 31 of 40 questions about rules, the agent used Grep and missed places that `trace_rule` would have found. For finding error messages, on the other hand, Grep is the best choice. What should be changed first?',
    },
    options: [
      {
        id: 'system-prompt-priority',
        correct: false,
        text: {
          es: 'El prompt del sistema: pedir que use las herramientas MCP antes que las incluidas (built-in)',
          en: 'The system prompt: ask it to use the MCP tools before the built-in ones',
        },
        why: {
          es: 'Esa regla llevaría también la búsqueda de mensajes de error hacia las herramientas MCP, y para eso Grep es mejor. El agente seguiría sin saber qué hace `trace_rule`: una orden general no reemplaza la información que falta en la descripción.',
          en: 'That rule would also send the search for error messages to the MCP tools, and Grep is better for that. The agent still wouldn’t know what `trace_rule` does: a general order doesn’t replace the information missing from the description.',
        },
      },
      {
        id: 'remove-grep',
        correct: false,
        text: {
          es: 'La lista de herramientas: quitar Grep para que el agente recurra a `trace_rule`',
          en: 'The list of tools: remove Grep so that the agent turns to `trace_rule`',
        },
        why: {
          es: 'Sin Grep, el agente perdería la mejor forma de encontrar mensajes de error. Quitar una herramienta conviene cuando no pertenece al papel del agente, y buscar texto en el código sí pertenece al de este.',
          en: 'Without Grep, the agent would lose the best way to find error messages. Removing a tool fits when it doesn’t belong to the agent’s role, and searching for text in the code does belong to this one’s.',
        },
      },
      {
        id: 'tool-description',
        correct: true,
        text: {
          es: 'La descripción de `trace_rule`: decir qué encuentra, qué devuelve y cuándo usarla',
          en: 'The description of `trace_rule`: say what it finds and returns, and when to use it',
        },
        why: {
          es: 'Claude elige por la descripción, y «Analiza reglas» no dice qué ofrece esta herramienta que Grep no tenga. La guía del examen propone detallar lo que una herramienta MCP puede hacer y lo que devuelve, para que el agente no prefiera una incluida menos capaz.[^ccar-f-guide] Cuando el agente ignora una herramienta útil, empiece por leer su descripción como si no la conociera.',
          en: 'Claude chooses by the description, and “Analyzes rules” doesn’t say what this tool offers that Grep lacks. The exam guide proposes detailing what an MCP tool can do and what it returns, so the agent doesn’t prefer a less capable built-in one.[^ccar-f-guide] When an agent ignores a useful tool, start by reading its description as if you had never seen the tool.',
        },
      },
      {
        id: 'stronger-model',
        correct: false,
        text: {
          es: 'El modelo: pasar a uno más capaz, que deduzca mejor para qué sirve cada herramienta',
          en: 'The model: move to a more capable one that can better infer what each tool is for',
        },
        why: {
          es: 'De «Analiza reglas» nadie puede deducir que la herramienta sigue las llamadas hechas desde la configuración. Cada pregunta costaría más, y la información seguiría faltando. Un modelo más capaz ayuda cuando el razonamiento es difícil y los datos están completos.',
          en: 'Nobody can infer from “Analyzes rules” that the tool follows calls made from the configuration. Each question would cost more, and the information would still be missing. A more capable model helps when the reasoning is hard and the data is complete.',
        },
      },
    ],
  },
  {
    id: 'exam-tracker-and-monthly-close',
    type: 'single',
    task: '2.4',
    lesson: 'mcp-servers',
    scenario: 'old-system-tools',
    prompt: {
      es: 'La Cooperativa Andes quiere conectar su agente con dos cosas. La primera es un gestor de incidencias muy conocido. Para él ya hay un servidor MCP de la comunidad (community server): recibe mantenimiento, el equipo de seguridad lo aprobó y tiene todas las operaciones que necesitan. La segunda es el cierre mensual de créditos, un procedimiento propio que consulta tres sistemas internos a los que el agente todavía no tiene acceso. Dos personas harán el trabajo y lo mantendrán después. ¿Qué plan conviene?',
      en: 'Cooperativa Andes wants to connect its agent to two things. The first is a well-known issue tracker. There is already a community MCP server for it: it is well maintained, the security team has approved it, and it has every operation they need. The second is the monthly loan close, a procedure of their own that queries three internal systems the agent has no access to yet. Two people will do the work and maintain it afterward. Which plan fits best?',
    },
    options: [
      {
        id: 'community-and-own',
        correct: true,
        text: {
          es: 'Usar el servidor de la comunidad para las incidencias y crear uno propio para el cierre',
          en: 'Use the community server for the issues and build their own for the monthly close',
        },
        why: {
          es: 'Las dos personas usan lo que ya existe para el gestor y dedican su tiempo al cierre, que nadie más puede construir. La guía del examen lo reparte así: un servidor existente de la comunidad para una integración estándar, y uno propio para los flujos de trabajo del equipo.[^ccar-f-guide] Antes de adoptar un servidor ajeno hay que confiar en su proveedor,[^cc-security] y aquí el equipo de seguridad ya lo aprobó.',
          en: 'The two people use what already exists for the tracker and spend their time on the close, which nobody else can build. The exam guide splits it this way: an existing community server for a standard integration, and one of your own for the workflows specific to the team.[^ccar-f-guide] Before adopting someone else’s server you have to trust its provider,[^cc-security] and here the security team has already approved it.',
        },
      },
      {
        id: 'two-own',
        correct: false,
        text: {
          es: 'Crear dos servidores propios, para que ambos sigan las convenciones de la cooperativa',
          en: 'Build two servers of their own, so that both follow the cooperative’s conventions',
        },
        why: {
          es: 'Escribir otro servidor para el gestor repetiría operaciones que ya existen, y dos personas tendrían que adaptarlo cada vez que el gestor cambie. Tendría sentido si el de la comunidad no pasara la revisión de seguridad o le faltara una operación necesaria.',
          en: 'Writing another server for the tracker would repeat operations that already exist, and two people would have to adapt it each time the tracker changes. It would make sense if the community one failed the security review or lacked an operation they need.',
        },
      },
      {
        id: 'extended-copy',
        correct: false,
        text: {
          es: 'Copiar el servidor de la comunidad y añadirle las herramientas del cierre mensual',
          en: 'Copy the community server and add the tools for the monthly close to it',
        },
        why: {
          es: 'Al modificar una copia, el equipo tendría que incorporar a mano cada mejora del original y mantener también la parte del gestor. El cierre mensual no tiene relación con las incidencias. En un servidor aparte, puede cambiar sin tocar lo demás.',
          en: 'With a modified copy, the team would have to bring in each improvement of the original by hand and maintain the tracker part too. The monthly close has nothing to do with the issues. In a server of its own it can change without touching the rest.',
        },
      },
      {
        id: 'close-in-prompt',
        correct: false,
        text: {
          es: 'Usar el servidor de la comunidad y describir los pasos del cierre en el prompt del sistema',
          en: 'Use the community server and describe the steps of the close in the system prompt',
        },
        why: {
          es: 'Unas instrucciones dicen qué hacer, pero no dan acceso a los tres sistemas internos: el agente conocería los pasos sin poder consultar los datos. Para una consulta o una acción hace falta una herramienta. La parte del gestor, en este plan, es correcta.',
          en: 'Instructions say what to do but give no access to the three internal systems: the agent would know the steps without being able to query the data. A query or an action needs a tool. The tracker part of this plan is right.',
        },
      },
    ],
  },
  {
    id: 'exam-which-of-640-tables',
    type: 'single',
    task: '2.4',
    lesson: 'mcp-servers',
    scenario: 'old-system-tools',
    prompt: {
      es: 'Un servidor MCP permite al agente de la Cooperativa Andes consultar una base de datos de 640 tablas, cuya estructura cambia cada dos semanas. Antes de cada consulta, el agente hace entre 8 y 15 llamadas a `list_tables` y `describe_table` hasta dar con la tabla que necesita. La consulta que hace después suele ser correcta. La descripción de todas las tablas con sus columnas ocuparía la mitad de la ventana de contexto (context window). ¿Qué cambio conviene para reducir esas llamadas?',
      en: 'An MCP server lets Cooperativa Andes’s agent query a database of 640 tables whose structure changes every two weeks. Before each query, the agent makes 8 to 15 calls to `list_tables` and `describe_table` until it finds the table it needs. The query it runs afterward is usually right. The description of all the tables with their columns would take up half the context window. Which change fits best to reduce those calls?',
    },
    options: [
      {
        id: 'one-big-tool',
        correct: false,
        text: {
          es: 'Crear una herramienta que devuelva en una llamada las 640 tablas con todas sus columnas',
          en: 'Build a tool that returns the 640 tables with all their columns in one call',
        },
        why: {
          es: 'Habría menos llamadas, pero cada pregunta empezaría con la mitad de la ventana de contexto ocupada por tablas que no vienen al caso. El agente necesita un índice para elegir, y después el detalle de una o dos tablas.',
          en: 'There would be fewer calls, but each question would start with half the context window taken up by tables that don’t matter to it. The agent needs an index to choose from, and then the detail of one or two tables.',
        },
      },
      {
        id: 'schema-in-prompt',
        correct: false,
        text: {
          es: 'Copiar en el prompt del sistema la descripción de las 640 tablas con todas sus columnas',
          en: 'Copy the description of the 640 tables with all their columns into the system prompt',
        },
        why: {
          es: 'Ocuparía la mitad de la ventana de contexto en todas las conversaciones, y a las dos semanas estaría desactualizada. Con cinco tablas estables, en cambio, escribirlas ahí sería razonable.',
          en: 'It would take up half the context window in every conversation, and two weeks later it would be out of date. With five stable tables, on the other hand, writing them there would be reasonable.',
        },
      },
      {
        id: 'catalog-resource',
        correct: true,
        text: {
          es: 'Publicar un recurso MCP con una línea por tabla, que el servidor mantenga al día',
          en: 'Publish an MCP resource with one line per table, which the server keeps up to date',
        },
        why: {
          es: 'Un catálogo publicado como recurso (resource) le dice al agente qué tablas hay, sin que tenga que explorarlas una por una.[^ccar-f-guide] Con una línea por tabla ocupa poco, y el agente pide después las columnas de la tabla que eligió. El contenido que orienta al agente, como el esquema de una base, es un recurso;[^mcp-server-concepts] una consulta es una herramienta.',
          en: 'A catalog published as a resource tells the agent which tables there are, so it doesn’t have to explore them one by one.[^ccar-f-guide] At one line per table it takes up little space, and the agent then asks for the columns of the table it chose. Content that helps the agent find its way, such as a database schema, is a resource;[^mcp-server-concepts] a query is a tool.',
        },
      },
      {
        id: 'cap-exploration',
        correct: false,
        text: {
          es: 'Limitar a tres las llamadas de exploración y pedir que elija entre las tablas ya vistas',
          en: 'Limit exploration to three calls and ask it to choose among the tables it has seen',
        },
        why: {
          es: 'El límite corta la búsqueda sin dar la información que falta, así que el agente consultaría a menudo una tabla equivocada. Hace tantas llamadas porque no puede ver qué tablas hay. Un límite sirve contra un agente que repite lo mismo sin avanzar.',
          en: 'The limit cuts the search short without giving the missing information, so the agent would often query the wrong table. It makes so many calls because it can’t see which tables there are. A limit helps against an agent that repeats itself without getting anywhere.',
        },
      },
    ],
  },
  {
    id: 'exam-empty-plan-files',
    type: 'single',
    task: '2.5',
    lesson: 'built-in-tools',
    scenario: 'old-system-tools',
    prompt: {
      es: 'En la Cooperativa Andes, cada plan de crédito tiene un archivo cuyo nombre termina en `.plan.xml`. Son unos cuarenta, repartidos en decenas de carpetas. Al pedirle la lista completa, el agente usó Grep con la palabra `plan`. Obtuvo 212 archivos, la mayoría de código, y en la lista faltaban cuatro planes cuyo archivo todavía está vacío. ¿Qué debió usar?',
      en: 'At Cooperativa Andes, each loan plan has a file whose name ends in `.plan.xml`. There are about forty, spread over dozens of folders. Asked for the complete list, the agent used Grep with the word `plan`. It got 212 files, most of them code, and the list was missing four plans whose files are still empty. What should it have used?',
    },
    options: [
      {
        id: 'grep-regex',
        correct: false,
        text: {
          es: 'Grep, con la expresión `\\.plan\\.xml`',
          en: 'Grep, with the expression `\\.plan\\.xml`',
        },
        why: {
          es: 'Grep busca la expresión dentro de los archivos.[^cc-tools-reference] Devolvería el código que menciona un nombre como `auto.plan.xml`, y los planes vacíos seguirían sin aparecer, porque no contienen nada.',
          en: 'Grep looks for the expression inside the files.[^cc-tools-reference] It would return the code that mentions a name such as `auto.plan.xml`, and the empty plans would still be missing, because they contain nothing.',
        },
      },
      {
        id: 'read-folders',
        correct: false,
        text: {
          es: 'Read, en cada carpeta que tenga planes',
          en: 'Read, on each folder that holds plans',
        },
        why: {
          es: 'Read abre archivos y no muestra la lista de una carpeta.[^cc-tools-reference] Tampoco se sabe todavía en qué carpetas hay planes, que es parte de lo que se busca. Read viene después, cuando haga falta ver el contenido de un plan.',
          en: 'Read opens files and doesn’t list a folder.[^cc-tools-reference] Nobody knows yet which folders hold plans either, and that is part of the question. Read comes later, when the content of a plan is needed.',
        },
      },
      {
        id: 'grep-tag',
        correct: false,
        text: {
          es: 'Grep, con la etiqueta `<plan>` que los abre',
          en: 'Grep, with the `<plan>` tag that opens them',
        },
        why: {
          es: 'Encontraría los planes que ya tienen contenido, y los cuatro vacíos no tienen ninguna etiqueta. Buscar un texto que está dentro sirve para otras preguntas, como qué planes mencionan cierta tasa.',
          en: 'It would find the plans that already have content, and the four empty ones have no tag at all. Searching for text inside files suits other questions, such as which plans mention a certain rate.',
        },
      },
      {
        id: 'glob',
        correct: true,
        text: {
          es: 'Glob, con el patrón `**/*.plan.xml`',
          en: 'Glob, with the pattern `**/*.plan.xml`',
        },
        why: {
          es: 'Glob compara nombres y rutas, así que encuentra los `.plan.xml` de cualquier carpeta, también los vacíos.[^cc-tools-reference] Decida por lo que ya conoce. Si es el nombre o la extensión del archivo, use Glob. Si es un texto que está dentro, use Grep.',
          en: 'Glob compares names and paths, so it finds the `.plan.xml` files in any folder, the empty ones too.[^cc-tools-reference] Decide by what you already know. If it is the file’s name or extension, use Glob. If it is text inside the file, use Grep.',
        },
      },
    ],
  },
  {
    id: 'exam-guarantor-trail',
    type: 'single',
    task: '2.5',
    lesson: 'built-in-tools',
    scenario: 'old-system-tools',
    prompt: {
      es: 'Una analista pregunta al agente de la Cooperativa Andes en qué casos el sistema exige un fiador para dar un crédito. El agente empieza a leer en orden los 2,300 archivos del sistema y agota su ventana de contexto (context window) antes de responder. Los nombres de los archivos son códigos, como `CR0417.src`. Cuando hace falta un fiador, la pantalla de los empleados muestra el texto «Se requiere fiador». ¿Cómo conviene que explore el código?',
      en: 'An analyst asks Cooperativa Andes’s agent when the system requires a guarantor for a loan. The agent starts reading the system’s 2,300 files in order and fills its context window before it answers. The file names are codes, such as `CR0417.src`. When a guarantor is needed, the employees’ screen shows the text “Guarantor required”. How should it explore the code?',
    },
    options: [
      {
        id: 'glob-names',
        correct: false,
        text: {
          es: 'Listar los archivos con Glob y leer con Read los que por su nombre parezcan de fiadores',
          en: 'List the files with Glob and use Read on those whose names suggest guarantors',
        },
        why: {
          es: 'Los nombres son códigos como `CR0417.src`, así que ninguno habla de fiadores. Glob ayuda cuando la ruta dice algo, como una extensión o una carpeta de pruebas. Aquí la pista que hay es un texto que está dentro de un archivo.',
          en: 'The names are codes such as `CR0417.src`, so none of them mentions guarantors. Glob helps when the path says something, such as an extension or a tests folder. Here the clue at hand is text inside a file.',
        },
      },
      {
        id: 'grep-then-follow',
        correct: true,
        text: {
          es: 'Buscar con Grep el texto de la pantalla y seguir con Read las llamadas desde ese archivo',
          en: 'Search for the screen’s text with Grep and follow the calls from that file with Read',
        },
        why: {
          es: 'El texto de la pantalla es un punto de entrada (entry point): Grep lo encuentra sin cargar los demás archivos, y Read sigue desde ahí las llamadas hasta la regla que decide. La guía del examen recomienda entender el código así, paso a paso, en lugar de leerlo todo al principio.[^ccar-f-guide] Empiece por algo que se pueda buscar: un mensaje, una ruta de la API, el nombre de una función.',
          en: 'The screen’s text is an entry point: Grep finds it without loading the other files, and from there Read follows the calls to the rule that decides. The exam guide recommends understanding code this way, step by step, instead of reading it all at the start.[^ccar-f-guide] Begin with something you can search for: a message, an API route, the name of a function.',
        },
      },
      {
        id: 'subagents-read-all',
        correct: false,
        text: {
          es: 'Repartir la lectura de los 2,300 archivos entre subagentes y reunir sus resúmenes',
          en: 'Split the reading of the 2,300 files among subagents and bring their summaries together',
        },
        why: {
          es: 'Se leería todo el sistema para una pregunta que toca unos pocos archivos, y la condición exacta podría perderse en un resumen. Un subagente conviene para una búsqueda que devuelve mucho texto,[^cc-sub-agents] cuando ya se sabe qué buscar.',
          en: 'The whole system would be read for a question that touches a few files, and the exact condition could get lost in a summary. A subagent suits a search that returns a lot of text,[^cc-sub-agents] once you know what to look for.',
        },
      },
      {
        id: 'larger-window',
        correct: false,
        text: {
          es: 'Repetir la lectura en orden con un modelo que tenga una ventana de contexto más grande',
          en: 'Repeat the reading in order with a model that has a larger context window',
        },
        why: {
          es: 'Cabrían más archivos, y casi todos seguirían sin relación con la pregunta. El fallo está en el método, que lee antes de saber qué busca. Aun si cupieran los 2,300, la regla quedaría entre miles de líneas ajenas.',
          en: 'More files would fit, and nearly all of them would still have nothing to do with the question. The flaw is in the method, which reads before knowing what it is looking for. Even if all 2,300 fit, the rule would sit among thousands of unrelated lines.',
        },
      },
    ],
  },
  {
    id: 'exam-six-equal-blocks',
    type: 'single',
    task: '2.5',
    lesson: 'built-in-tools',
    scenario: 'old-system-tools',
    prompt: {
      es: 'El agente de la Cooperativa Andes debe cambiar la tasa de una sucursal en `rates.cfg`, un archivo de 90 líneas. El archivo tiene seis bloques, uno por sucursal, idénticos línea por línea. Los distingue su orden, y el que hay que cambiar es el tercero. Edit devuelve un error, porque el texto que debe reemplazar aparece seis veces. ¿Qué debe hacer el agente?',
      en: 'Cooperativa Andes’s agent has to change one branch’s rate in `rates.cfg`, a 90-line file. The file has six blocks, one per branch, identical line by line. Their order is what sets them apart, and the one to change is the third. Edit returns an error, because the text it has to replace appears six times. What should the agent do?',
    },
    options: [
      {
        id: 'read-and-write',
        correct: true,
        text: {
          es: 'Leer el archivo entero con Read y escribirlo con Write, con el tercer bloque cambiado',
          en: 'Load the whole file with Read and save it with Write, with the third block changed',
        },
        why: {
          es: 'Edit necesita un texto que aparezca una sola vez, y aquí ninguno distingue el tercer bloque. La guía del examen da esta alternativa: ver el archivo entero con Read y reemplazarlo con Write, con el cambio en su lugar.[^ccar-f-guide] Cuando sí hay un texto único, Edit es mejor, porque deja intacto lo demás.',
          en: 'Edit needs text that appears once in the file, and here nothing marks the third block. The exam guide gives this fallback: load the whole file with Read and replace it with Write, with the change in place.[^ccar-f-guide] When the text is unique, Edit is better, because it leaves the rest alone.',
        },
      },
      {
        id: 'two-more-lines',
        correct: false,
        text: {
          es: 'Repetir Edit con las dos líneas anteriores y las dos siguientes, para dar más contexto',
          en: 'Repeat Edit with the two lines before and the two lines after, to give more context',
        },
        why: {
          es: 'Los bloques son idénticos, así que las líneas vecinas también se repiten y Edit fallaría otra vez. Añadir contexto es lo primero que conviene probar cuando lo que rodea al texto cambia de un lugar a otro.[^cc-tools-reference]',
          en: 'The blocks are identical, so the neighboring lines repeat too and Edit would fail again. Adding context is the first thing to try when what surrounds the text changes from one place to another.[^cc-tools-reference]',
        },
      },
      {
        id: 'replace-all',
        correct: false,
        text: {
          es: 'Repetir Edit con `replace_all`, para que el cambio llegue también al tercer bloque',
          en: 'Repeat Edit with `replace_all`, so that the change reaches the third block too',
        },
        why: {
          es: 'Con `replace_all` cambian todas las apariciones,[^cc-tools-reference] y las seis sucursales quedarían con la tasa nueva. El error desaparecería y el archivo estaría mal. Es la opción adecuada para cambiar un nombre en todo el archivo.',
          en: 'With `replace_all` every occurrence changes,[^cc-tools-reference] and all six branches would end up with the new rate. The error would go away and the file would be wrong. It is the right choice for changing a name throughout a file.',
        },
      },
      {
        id: 'line-number',
        correct: false,
        text: {
          es: 'Buscar con Grep el número de línea del tercer bloque y añadirlo al texto que busca Edit',
          en: 'Find the third block’s line number with Grep and add it to the text that Edit looks for',
        },
        why: {
          es: 'Edit busca el texto exacto del archivo,[^cc-tools-reference] y el número de línea no está escrito en él. Con ese número añadido, Edit pasaría de encontrar seis coincidencias a no encontrar ninguna.',
          en: 'Edit looks for the exact text of the file,[^cc-tools-reference] and the line number isn’t written in it. With that number added, Edit would go from finding six matches to finding none.',
        },
      },
    ],
  },
  {
    id: 'exam-function-renamed-twice',
    type: 'single',
    task: '2.5',
    lesson: 'built-in-tools',
    scenario: 'old-system-tools',
    prompt: {
      es: 'La Cooperativa Andes pidió a su agente retirar la función `calcArrears`. El agente buscó ese nombre con Grep, quitó su uso de los tres archivos que aparecieron y la borró. Dos de los tres eran módulos envoltorio (wrapper modules), que exportan funciones de otros archivos con nombres distintos. Al día siguiente fallaron dos pantallas que no estaban en la lista: una llama a `lateFee` y la otra, a `overdueCharge`. El sistema casi no tiene pruebas automáticas. ¿Qué debió hacer el agente antes de borrarla?',
      en: 'Cooperativa Andes asked its agent to retire the function `calcArrears`. The agent searched for that name with Grep, removed its use from the three files that came up, and deleted it. Two of the three were wrapper modules, which export functions from other files under different names. The next day, two screens that weren’t on the list failed: one calls `lateFee` and the other calls `overdueCharge`. The system has almost no automated tests. What should the agent have done before deleting it?',
    },
    options: [
      {
        id: 'wider-regex',
        correct: false,
        text: {
          es: 'Repetir Grep sin distinguir mayúsculas y con partes del nombre, como `arrears`',
          en: 'Repeat Grep ignoring upper and lower case and with parts of the name, such as `arrears`',
        },
        why: {
          es: '`lateFee` y `overdueCharge` no comparten ninguna palabra con `calcArrears`, así que ninguna variante del nombre lleva a las pantallas. Ampliar la búsqueda ayuda cuando el mismo nombre se escribe de varias formas, como `calc_arrears`.',
          en: '`lateFee` and `overdueCharge` share no word with `calcArrears`, so no variation of the name leads to the screens. Widening the search helps when the same name is spelled in several ways, such as `calc_arrears`.',
        },
      },
      {
        id: 'run-tests',
        correct: false,
        text: {
          es: 'Borrarla en una rama aparte, ejecutar las pruebas y corregir las llamadas que fallen',
          en: 'Delete it on a separate branch, run the tests and fix the calls that fail',
        },
        why: {
          es: 'El sistema casi no tiene pruebas, así que podían pasar todas con las dos pantallas rotas. Con buena cobertura sería un control útil, después de haber buscado los usos.',
          en: 'The system has almost no tests, so they could all pass with both screens broken. With good coverage it would be a useful check, after searching for the uses.',
        },
      },
      {
        id: 'exported-names',
        correct: true,
        text: {
          es: 'Anotar los nombres con que se exporta en esos archivos y buscar cada uno con Grep',
          en: 'Note the names it is exported under in those files and search for each with Grep',
        },
        why: {
          es: 'Una función que se exporta con otro nombre tiene usos que no aparecen al buscar el original. La guía del examen propone dos pasos: identificar primero todos los nombres exportados y luego buscar cada uno en todo el código.[^ccar-f-guide] Si uno de los resultados la vuelve a exportar con otro nombre, busque también ese.',
          en: 'A function exported under another name has uses that don’t turn up when you search for the original. The exam guide proposes two steps: identify all the exported names first, then search for each one across the code.[^ccar-f-guide] If one of the results exports it again under yet another name, search for that one too.',
        },
      },
      {
        id: 'glob-similar',
        correct: false,
        text: {
          es: 'Buscar con Glob los archivos que se llamen parecido a esos tres y leerlos',
          en: 'Use Glob to find files with names similar to those three and read them',
        },
        why: {
          es: 'Glob compara nombres de archivo,[^cc-tools-reference] y el uso de una función está en el contenido. Las dos pantallas podían llamarse de cualquier modo: lo que las une a la función es el nombre exportado que escriben en su código.',
          en: 'Glob compares file names,[^cc-tools-reference] and the use of a function is in the content. The two screens could be called anything: what ties them to the function is the exported name they write in their code.',
        },
      },
    ],
  },
]
