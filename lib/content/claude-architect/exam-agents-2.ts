import type { ExamQuestion } from '@/lib/content/schema'

/** The practice exam's questions about coordinators and subagents. */
export const COORDINATION_QUESTIONS: ExamQuestion[] = [
  {
    id: 'exam-buoy-year-four-agents',
    type: 'single',
    task: '1.2',
    lesson: 'coordinator-and-subagents',
    scenario: 'ocean-research',
    prompt: {
      es: 'Una periodista le preguntó al sistema del Observatorio Marea en qué año se instaló una boya, un dato que está en una ficha del archivo. El coordinador lanzó los cuatro subagentes, como en todas las consultas: buscar en la web, leer documentos, sintetizar y redactar. La respuesta tardó seis minutos. Los informes largos, que llegan a 40 búsquedas, salen bien, y hay muchas consultas intermedias que necesitan dos o tres subagentes. ¿Qué conviene cambiar?',
      en: 'A journalist asked Observatorio Marea’s system what year a buoy was installed, a fact that is on a record card in the archive. The coordinator started all four subagents, as it does for every query: web search, document reading, synthesis and writing. The answer took six minutes. Long reports, which can take 40 searches, come out well, and many queries in between need two or three subagents. What should the team change?',
    },
    options: [
      {
        id: 'classifier-up-front',
        correct: false,
        text: {
          es: 'Poner antes un clasificador que mande lo corto a un agente y lo demás a los cuatro',
          en: 'Put a classifier up front that sends short queries to one agent and the rest to all four',
        },
        why: {
          es: 'Dos caminos fijos no alcanzan: las consultas que necesitan dos o tres subagentes seguirían pasando por los cuatro. Además, el equipo mantendría otro componente para una decisión que el coordinador puede tomar al leer la consulta.',
          en: 'Two fixed routes aren’t enough: the queries that need two or three subagents would still go through all four. The team would also maintain another component for a decision the coordinator can make when it reads the query.',
        },
      },
      {
        id: 'choose-per-query',
        correct: true,
        text: {
          es: 'Pedir al coordinador que analice cada consulta y elija a qué subagentes llamar',
          en: 'Have the coordinator analyze each query and choose which subagents to call',
        },
        why: {
          es: 'Elegir a quién llamar según lo que pide la consulta es trabajo del coordinador.[^ccar-f-guide] Para la boya basta el que lee documentos, y un informe largo sigue usando los cuatro. En su propio sistema de investigación, Anthropic vio que los primeros agentes lanzaban 50 subagentes para consultas sencillas, y puso en el prompt reglas para ajustar el esfuerzo a la consulta.[^eng-multi-agent-research]',
          en: 'Choosing whom to call, based on what the query asks, is the coordinator’s job.[^ccar-f-guide] For the buoy, the document reader is enough, and a long report still uses all four. In its own research system, Anthropic saw early agents start 50 subagents for simple queries, and it put rules in the prompt to match the effort to the query.[^eng-multi-agent-research]',
        },
      },
      {
        id: 'search-cap',
        correct: false,
        text: {
          es: 'Fijar un máximo de cinco búsquedas por subagente, para que los cuatro terminen antes',
          en: 'Set a limit of five searches per subagent, so that all four of them finish sooner',
        },
        why: {
          es: 'El límite recorta los informes largos, que llegan a 40 búsquedas y hoy salen bien. Para la boya seguirían arrancando cuatro subagentes cuando hace falta uno.',
          en: 'The limit cuts into the long reports, which can take 40 searches and come out well today. For the buoy, four subagents would still start when one is enough.',
        },
      },
      {
        id: 'each-decides',
        correct: false,
        text: {
          es: 'Enviar la consulta a los cuatro y que conteste el que tenga algo que aportar',
          en: 'Send the query to all four and let the ones with something to add answer',
        },
        why: {
          es: 'Cada subagente tendría que arrancar y leer la consulta para descubrir que sobra, y ese es el gasto que el equipo quiere evitar. Además, el que redacta no sabe si tiene algo que aportar hasta que otro encuentra el dato.',
          en: 'Each subagent would have to start and read the query to find out it isn’t needed, which is the cost the team wants to avoid. Besides, the writer can’t know whether it has something to add until another one finds the fact.',
        },
      },
    ],
  },
  {
    id: 'exam-coral-same-brief',
    type: 'single',
    task: '1.2',
    lesson: 'coordinator-and-subagents',
    scenario: 'ocean-research',
    prompt: {
      es: 'Un informe del Observatorio Marea sobre el blanqueamiento de los corales debe tratar las causas, las especies afectadas y la respuesta de los gobiernos, y se entrega en una hora. El coordinador lanza a la vez tres subagentes de búsqueda con el mismo encargo: «Investigue el blanqueamiento de los corales». Cada uno tarda 25 minutos. Juntos traen 90 fuentes, pero solo 34 son distintas, y casi todas tratan de la temperatura del agua. ¿Qué cambio corrige la causa?',
      en: 'An Observatorio Marea report on coral bleaching has to cover its causes, the species affected and the response of governments, and it is due in one hour. The coordinator starts three search subagents at the same time with the same brief: “Research coral bleaching.” Each one takes 25 minutes. Together they bring back 90 sources, but only 34 are different, and almost all of those are about water temperature. Which change fixes the cause?',
    },
    options: [
      {
        id: 'remove-repeats',
        correct: false,
        text: {
          es: 'Comparar las tres listas al final y quitar las fuentes repetidas antes de la síntesis',
          en: 'Compare the three lists at the end and remove the repeated sources before the synthesis',
        },
        why: {
          es: 'Quitar las repetidas deja las mismas 34 fuentes, casi todas sobre la temperatura, después de pagar tres búsquedas muy parecidas. Las especies y los gobiernos seguirían casi sin cubrir. Ese paso ayuda cuando el reparto es bueno y queda alguna coincidencia.',
          en: 'Removing repeats leaves the same 34 sources, almost all about temperature, after paying for three very similar searches. Species and governments would still be barely covered. That step helps when the work is well divided and a few overlaps remain.',
        },
      },
      {
        id: 'one-after-another',
        correct: false,
        text: {
          es: 'Lanzar los subagentes uno tras otro y pasar a cada uno las fuentes ya encontradas',
          en: 'Start the subagents one after another and pass each one the sources already found',
        },
        why: {
          es: 'Tres búsquedas de 25 minutos seguidas suman 75, y el informe se entrega en una hora. La lista evitaría abrir las mismas páginas, pero el encargo seguiría sin decir a nadie que investigue las especies o los gobiernos.',
          en: 'Three 25-minute searches in a row add up to 75 minutes, and the report is due in one hour. The list would keep them from opening the same pages, but the brief still wouldn’t tell anyone to research species or governments.',
        },
      },
      {
        id: 'avoid-the-others',
        correct: false,
        text: {
          es: 'Pedir a cada subagente que busque fuentes que los otros dos no vayan a encontrar',
          en: 'Ask each subagent to look for sources that the other two aren’t going to find',
        },
        why: {
          es: 'Cada subagente trabaja en su propio contexto y no ve lo que hacen los otros, así que tendría que adivinar qué evitar. El coordinador conoce el informe entero, y por eso le toca a él poner los límites.',
          en: 'Each subagent works in its own context and can’t see what the others are doing, so it would have to guess what to avoid. The coordinator knows the whole report, so setting the limits is its job.',
        },
      },
      {
        id: 'distinct-parts',
        correct: true,
        text: {
          es: 'Asignar a cada subagente un tema del informe y decirle qué queda fuera de su parte',
          en: 'Assign each subagent one topic of the report and tell it what is outside its part',
        },
        why: {
          es: 'El mismo encargo lleva a las mismas búsquedas, y repartir temas o tipos de fuente distintos evita el trabajo doble.[^ccar-f-guide] Así las tres partes cubren lo que pide el informe y siguen corriendo a la vez. A Anthropic le pasó algo parecido: con instrucciones cortas y vagas, varios subagentes hacían las mismas búsquedas.[^eng-multi-agent-research]',
          en: 'The same brief leads to the same searches, and handing out different topics or types of source prevents the double work.[^ccar-f-guide] The three parts then cover what the report needs and still run at the same time. Something similar happened to Anthropic: with short, vague instructions, several subagents ran the same searches.[^eng-multi-agent-research]',
        },
      },
    ],
  },
  {
    id: 'exam-seagrass-thin-topics',
    type: 'single',
    task: '1.2',
    lesson: 'coordinator-and-subagents',
    scenario: 'ocean-research',
    prompt: {
      es: 'Un informe del Observatorio Marea sobre praderas marinas debía cubrir cinco temas, y el coordinador encargó los cinco. En la síntesis, tres están bien respaldados, y los otros dos, restauración y costos, tienen una sola fuente cada uno. Una editora buscó con términos más precisos y en diez minutos encontró varios estudios de ambos. Hoy el sistema busca, sintetiza y publica en una sola pasada. ¿Qué diseño evita mejor que esto se repita?',
      en: 'An Observatorio Marea report on seagrass meadows had to cover five topics, and the coordinator assigned all five. In the synthesis, three are well supported, and the other two, restoration and costs, have one source each. An editor searched with more precise terms and found several studies on both in ten minutes. Today the system searches, synthesizes and publishes in a single pass. Which design best keeps this from happening again?',
    },
    options: [
      {
        id: 'targeted-rounds',
        correct: true,
        text: {
          es: 'El coordinador revisa la síntesis, encarga búsquedas sobre lo que falta y la rehace',
          en: 'The coordinator checks the synthesis, assigns searches on what is missing and redoes it',
        },
        why: {
          es: 'El poco respaldo se nota cuando los hallazgos ya están reunidos, así que la revisión va ahí, antes de publicar. En el refinamiento iterativo (iterative refinement), el coordinador busca huecos en la síntesis, envía consultas precisas sobre ellos y la repite hasta que la cobertura es suficiente.[^ccar-f-guide] Fije también un máximo de vueltas, por si la información no existe.',
          en: 'Thin support shows once the findings are together, so that is where the check belongs, before publishing. In iterative refinement, the coordinator looks for gaps in the synthesis, sends precise queries about them and repeats the synthesis until coverage is good enough.[^ccar-f-guide] Set a maximum number of rounds too, in case the information doesn’t exist.',
        },
      },
      {
        id: 'rerun-everything',
        correct: false,
        text: {
          es: 'El sistema repite los cinco encargos completos cuando algún tema queda con poco respaldo',
          en: 'The system repeats all five assignments in full when any topic ends up with thin support',
        },
        why: {
          es: 'Los mismos encargos darían resultados parecidos, porque a la editora le sirvió cambiar los términos de búsqueda. Además, el equipo volvería a pagar los tres temas que ya estaban bien.',
          en: 'The same assignments would bring similar results, because what worked for the editor was changing the search terms. The team would also pay again for the three topics that were already fine.',
        },
      },
      {
        id: 'double-sources',
        correct: false,
        text: {
          es: 'El coordinador pide desde el primer encargo el doble de fuentes para todos los temas',
          en: 'The coordinator asks for twice as many sources on every topic from the first assignment',
        },
        why: {
          es: 'Pedir más al principio no muestra qué temas volverán con poco respaldo, y después nadie lo comprueba. Todos los informes costarían más, y un tema difícil de buscar podría volver a quedar con una fuente.',
          en: 'Asking for more at the start doesn’t show which topics will come back thin, and nobody checks afterward. Every report would cost more, and a topic that is hard to search could end up with one source again.',
        },
      },
      {
        id: 'publish-with-note',
        correct: false,
        text: {
          es: 'El informe sale con una nota que dice qué temas quedaron con poco respaldo y por qué',
          en: 'The report goes out with a note that says which topics ended up with thin support and why',
        },
        why: {
          es: 'La nota es honesta, y conviene cuando la información no existe o la fuente no responde. Aquí los estudios existían y aparecieron en diez minutos con otra consulta, así que el informe avisaría de un hueco que se podía llenar.',
          en: 'The note is honest, and it is right when the information doesn’t exist or the source doesn’t answer. Here the studies existed and turned up in ten minutes with another query, so the report would announce a gap that could have been filled.',
        },
      },
    ],
  },
  {
    id: 'exam-plastic-figure-trail',
    type: 'single',
    task: '1.2',
    lesson: 'coordinator-and-subagents',
    scenario: 'ocean-research',
    prompt: {
      es: 'Para ahorrar pasos, el equipo del Observatorio Marea dejó que los subagentes se enviaran los resultados entre ellos, sin pasar por el coordinador. Un informe salió con una cifra de microplásticos que no está en ninguna fuente, y nadie logra saber qué subagente la cambió. Ese mismo día, el que lee documentos falló a mitad del trabajo y el que redacta siguió sin enterarse. ¿Qué diseño resuelve los dos problemas?',
      en: 'To save steps, the team at Observatorio Marea let the subagents send results to one another without going through the coordinator. A report came out with a microplastics figure that isn’t in any source, and nobody can tell which subagent changed it. That same day, the document reader failed halfway through and the writer carried on without knowing. Which design solves both problems?',
    },
    options: [
      {
        id: 'own-logs',
        correct: false,
        text: {
          es: 'Cada subagente sigue con los envíos directos y anota en un registro lo que manda y recibe',
          en: 'Each subagent keeps sending its results directly and logs all that it sends and receives',
        },
        why: {
          es: 'Los registros ayudarían a rastrear la cifra, pero un registro no decide nada. Ante un fallo seguiría faltando quien elija entre reintentar, continuar con lo que hay o avisar al que redacta.',
          en: 'The logs would help trace the figure, but a log doesn’t decide anything. When something fails, there would still be nobody to choose between trying again, going on with what there is or telling the writer.',
        },
      },
      {
        id: 'writer-as-center',
        correct: false,
        text: {
          es: 'Todos envían sus resultados al subagente que redacta, y este resuelve las diferencias',
          en: 'All of them send their results to the writing subagent, and it settles the differences',
        },
        why: {
          es: 'El que redacta tendría dos trabajos, y el de repartir le llegaría al final, cuando la lectura ya falló. No hizo el plan ni sabe qué se le encargó a cada uno, así que podría notar que falta algo sin saber qué repetir.',
          en: 'The writer would have two jobs, and the coordinating one would reach it at the end, after the reading had failed. It didn’t make the plan and doesn’t know what each one was assigned, so it might notice a gap without knowing what to repeat.',
        },
      },
      {
        id: 'through-coordinator',
        correct: true,
        text: {
          es: 'Cada resultado y cada fallo vuelve al coordinador, que decide qué recibe el siguiente',
          en: 'Each result and each failure goes back to the coordinator, which decides what is passed on',
        },
        why: {
          es: 'En un diseño en estrella (hub-and-spoke), todo pasa por el coordinador: se ve qué entregó cada subagente, y los fallos se tratan con el mismo criterio.[^ccar-f-guide] Aquí podría repetir la lectura o avisar al que redacta. Tiene un costo: si resume lo que transmite, puede perder detalles, así que conviene que pase los datos completos.[^eng-coordination-patterns]',
          en: 'In a hub-and-spoke design, everything goes through the coordinator: you can see what each subagent delivered, and every failure is handled by the same criteria.[^ccar-f-guide] Here it could repeat the reading or tell the writer. There is a cost: if it summarizes what it passes on, details can get lost, so it should pass the data complete.[^eng-coordination-patterns]',
        },
      },
      {
        id: 'copy-at-the-end',
        correct: false,
        text: {
          es: 'El coordinador recibe una copia de todos los envíos directos cuando termina el informe',
          en: 'The coordinator gets a copy of all the direct messages once the report is finished',
        },
        why: {
          es: 'La copia llegaría cuando la cifra ya está en el informe: ayudaría a investigar el error, pero no a detenerlo. El fallo de la lectura también se sabría tarde, con el informe terminado sin esos documentos.',
          en: 'The copy would arrive when the figure is already in the report: it would help investigate the mistake, but not stop it. The failed reading would also come to light late, with the report finished without those documents.',
        },
      },
    ],
  },
  {
    id: 'exam-gulf-fishing-plan',
    type: 'single',
    task: '1.2',
    lesson: 'coordinator-and-subagents',
    scenario: 'ocean-research',
    prompt: {
      es: 'En el Observatorio Marea, el prompt del coordinador le pide dividir cada pregunta en tareas que no se repitan y que tengan fuentes de sobra. Para «¿Qué amenaza a la pesca artesanal del golfo en los próximos diez años?» propone seis: temperatura en la superficie, temperatura en el fondo, olas de calor marinas, calentamiento en época de desove, y pronósticos de temperatura a cinco y a diez años. El plan cumple las dos condiciones, y ningún subagente ha arrancado todavía. ¿Qué conviene cambiar antes de lanzarlos?',
      en: 'At Observatorio Marea, the coordinator’s prompt asks it to split each question into tasks that don’t repeat one another and that have plenty of sources. For “What threatens small-scale fishing in the gulf over the next ten years?” it proposes six: surface temperature, deep-water temperature, marine heat waves, warming during the spawning season, and temperature forecasts for five and for ten years. The plan meets both conditions, and no subagent has started yet. What should the team change before starting them?',
    },
    options: [
      {
        id: 'list-threats-first',
        correct: true,
        text: {
          es: 'Pedir al coordinador que liste las amenazas posibles y reparta las tareas entre ellas',
          en: 'Ask the coordinator to list the possible threats and spread the tasks across them',
        },
        why: {
          es: 'Las seis tareas dividen una sola amenaza, el calentamiento, y dejan fuera otras, como la pesca excesiva o la contaminación. Es el riesgo de una división demasiado estrecha (overly narrow decomposition): cada subagente hace bien su parte y el informe sale incompleto.[^ccar-f-guide] Ninguna de las dos condiciones del prompt muestra lo que falta. Para verlo, compare el conjunto de tareas con la pregunta entera.',
          en: 'The six tasks divide up a single threat, warming, and leave out others, such as overfishing or pollution. That is the risk of an overly narrow decomposition: each subagent does its part well and the report comes out incomplete.[^ccar-f-guide] Neither condition in the prompt shows what is missing. To see it, compare the whole set of tasks with the whole question.',
        },
      },
      {
        id: 'twelve-tasks',
        correct: false,
        text: {
          es: 'Pedir al coordinador doce tareas en lugar de seis, para que abarque más de la pregunta',
          en: 'Ask the coordinator for twelve tasks instead of six, so that it covers more of the question',
        },
        why: {
          es: 'Doce tareas sobre la temperatura cumplirían las mismas dos condiciones, y nada en el prompt lleva al coordinador hacia otra amenaza. Pedir más tareas ayuda cuando los temas están bien elegidos y cada uno es demasiado grande para un subagente.',
          en: 'Twelve tasks about temperature would meet the same two conditions, and nothing in the prompt leads the coordinator to another threat. Asking for more tasks helps when the topics are well chosen and each one is too big for one subagent.',
        },
      },
      {
        id: 'note-other-threats',
        correct: false,
        text: {
          es: 'Pedir a cada subagente que anote las otras amenazas que encuentre en sus fuentes',
          en: 'Ask each subagent to note down any other threats that it finds in its sources',
        },
        why: {
          es: 'Las fuentes sobre temperatura nombrarían otras amenazas de paso, y el informe tendría menciones sueltas en lugar de una investigación. Ver qué falta exige mirar la pregunta entera, y cada subagente recibe una parte.',
          en: 'Sources about temperature would name other threats in passing, and the report would have scattered mentions instead of research. Seeing what is missing takes a view of the whole question, and each subagent gets one part.',
        },
      },
      {
        id: 'flag-in-synthesis',
        correct: false,
        text: {
          es: 'Pedir al subagente de síntesis que señale qué amenazas quedaron sin investigar',
          en: 'Ask the synthesis subagent to point out which threats were left unresearched',
        },
        why: {
          es: 'El hueco ya se ve en el plan, y la síntesis lo señalaría después de pagar seis búsquedas sobre la misma amenaza. Haría falta otra vuelta para lo que se podía asignar desde el principio. Esa revisión sirve para los huecos que aparecen durante el trabajo.',
          en: 'The gap is already visible in the plan, and the synthesis would point it out after six searches on the same threat had been paid for. It would take another round to cover what could have been assigned from the start. That check is for gaps that show up during the work.',
        },
      },
    ],
  },
  {
    id: 'exam-coordinator-works-alone',
    type: 'single',
    task: '1.3',
    lesson: 'briefing-a-subagent',
    scenario: 'ocean-research',
    prompt: {
      es: 'El equipo del Observatorio Marea definió cuatro subagentes, cada uno con su descripción y sus herramientas. El coordinador arranca con `allowedTools: ["Read", "Write"]`, y el programa que lo lanza le da las herramientas de esa lista y ninguna otra. Sea cual sea el tema, el coordinador escribe el informe entero por su cuenta. En el registro no hay llamadas a subagentes, ni siquiera un intento fallido. ¿Qué hay que corregir primero?',
      en: 'The team at Observatorio Marea defined four subagents, each with its description and its tools. The coordinator starts with `allowedTools: ["Read", "Write"]`, and the program that launches it gives it the tools on that list and no others. Whatever the topic, the coordinator writes the entire report on its own. The log shows no calls to subagents, not even a failed attempt. What has to be fixed first?',
    },
    options: [
      {
        id: 'order-in-prompt',
        correct: false,
        text: {
          es: 'El prompt del coordinador, para ordenarle que encargue cada parte a un subagente',
          en: 'The coordinator’s prompt, to order it to assign each part to a subagent',
        },
        why: {
          es: 'La orden pediría algo que el coordinador no tiene con qué hacer, porque en su lista falta la herramienta que lanza subagentes. Cuando la tenga, una buena instrucción sí le ayudará a decidir qué delegar.',
          en: 'The order would ask for something the coordinator has no means to do, because the tool that starts subagents isn’t on its list. Once it is, a good instruction will help it decide what to delegate.',
        },
      },
      {
        id: 'better-descriptions',
        correct: false,
        text: {
          es: 'La descripción de cada subagente, para explicar con ejemplos cuándo llamarlo',
          en: 'Each subagent’s description, to explain with examples when it should be called',
        },
        why: {
          es: 'Claude lee esas descripciones para elegir a qué subagente llamar,[^sdk-subagents] y este coordinador no puede llamar a ninguno. Sería el arreglo correcto si delegara y eligiera mal.',
          en: 'Claude reads those descriptions to pick which subagent to call,[^sdk-subagents] and this coordinator can’t call any. It would be the right fix if it delegated and picked the wrong one.',
        },
      },
      {
        id: 'task-for-coordinator',
        correct: true,
        text: {
          es: 'La lista de herramientas del coordinador, para agregar `Task` a las dos que ya tiene',
          en: 'The coordinator’s list of tools, to add `Task` to the two that it already has',
        },
        why: {
          es: 'El coordinador lanza subagentes con una llamada a `Task`, y la guía del examen pide que esté en su `allowedTools`.[^ccar-f-guide] Definir los subagentes dice quiénes son, y esa herramienta es la que permite llamarlos. La documentación actual la llama `Agent` y acepta `Task` como alias en la configuración.[^cc-sub-agents]',
          en: 'The coordinator starts subagents with a call to `Task`, and the exam guide requires it in its `allowedTools`.[^ccar-f-guide] Defining the subagents says who they are, and this tool is what makes it possible to call them. The current documentation calls it `Agent` and accepts `Task` as an alias in the configuration.[^cc-sub-agents]',
        },
      },
      {
        id: 'task-for-subagents',
        correct: false,
        text: {
          es: 'La lista de herramientas de cada subagente, para agregar `Task` y que acepte encargos',
          en: 'Each subagent’s list of tools, to add `Task` so that it can accept assignments',
        },
        why: {
          es: '`Task` la necesita quien reparte el trabajo, porque sirve para lanzar subagentes. Para recibir un encargo no hace falta ninguna herramienta, y el coordinador seguiría sin poder enviarlo.',
          en: '`Task` is for whoever hands out the work, because it starts subagents. Receiving an assignment takes no tool at all, and the coordinator still couldn’t send one.',
        },
      },
    ],
  },
  {
    id: 'exam-squid-second-call',
    type: 'single',
    task: '1.3',
    lesson: 'briefing-a-subagent',
    scenario: 'ocean-research',
    prompt: {
      es: 'En el Observatorio Marea, el subagente de síntesis recibió 40 hallazgos sobre el calamar gigante y entregó un buen borrador de seis páginas. Después aparecieron dos estudios más. El coordinador lo lanzó otra vez, con una llamada nueva que decía «Agregue estos dos estudios a su borrador» y traía los dos textos completos. Volvió una sola página, que trata de los dos estudios y no dice nada de los hallazgos anteriores. ¿Qué cambio corrige el problema?',
      en: 'At Observatorio Marea, the synthesis subagent received 40 findings about the giant squid and delivered a good six-page draft. Then two more studies turned up. The coordinator started it again with a new call that said “Add these two studies to your draft” and carried both full texts. A single page came back, which covers the two studies and says nothing about the earlier findings. Which change fixes the problem?',
    },
    options: [
      {
        id: 'titles-of-findings',
        correct: false,
        text: {
          es: 'Incluir en el encargo los títulos de los 40 hallazgos, para que sepa cuáles había usado',
          en: 'Include the titles of the 40 findings in the brief, so that it knows which ones it had used',
        },
        why: {
          es: 'Los títulos le dirían que hubo 40 hallazgos, pero no qué decía cada uno. Tendría que omitir el contenido o inventarlo. El subagente necesita el texto con el que va a trabajar.',
          en: 'The titles would tell it there were 40 findings, but not what each one said. It would have to leave the content out or make it up. The subagent needs the text it is going to work with.',
        },
      },
      {
        id: 'draft-and-findings',
        correct: true,
        text: {
          es: 'Incluir en el encargo el borrador y los 40 hallazgos, además de los dos estudios',
          en: 'Include the draft and the 40 findings in the brief, in addition to the two studies',
        },
        why: {
          es: 'Una llamada nueva empieza de cero: el subagente no recuerda la anterior y trabaja con lo que trae el encargo (prompt).[^ccar-f-guide][^sdk-subagents] «Su borrador» no le decía nada, así que escribió sobre lo único que recibió. Antes de enviar un encargo, léalo como alguien que no ha visto nada de la conversación.',
          en: 'A new call starts from zero: the subagent doesn’t remember the previous one and works with what its prompt carries.[^ccar-f-guide][^sdk-subagents] “Your draft” meant nothing to it, so it wrote about the only thing it had received. Before sending a brief, read it as someone who has seen none of the conversation.',
        },
      },
      {
        id: 'keep-drafts-rule',
        correct: false,
        text: {
          es: 'Escribir en su prompt del sistema que conserve y amplíe los borradores que haya entregado',
          en: 'Write in its system prompt that it must keep and extend the drafts it has delivered',
        },
        why: {
          es: 'La llamada nueva arrancó sin el borrador, y una instrucción no se lo devuelve. El prompt del sistema (system prompt) sirve para lo que vale en todos los encargos, como el formato o el modo de citar.',
          en: 'The new call started without the draft, and an instruction doesn’t bring it back. The system prompt is for what holds in every assignment, such as the format or how to cite.',
        },
      },
      {
        id: 'shorter-studies',
        correct: false,
        text: {
          es: 'Resumir los dos estudios en el encargo, para que el borrador anterior quepa en su contexto',
          en: 'Summarize the two studies in the brief, so that the earlier draft fits in its context',
        },
        why: {
          es: 'El borrador no entró en la segunda llamada, así que acortar los estudios no lo trae de vuelta. El subagente recibiría dos resúmenes y la misma frase sobre un borrador que no tiene. Resumir conviene cuando todo lo necesario va en el encargo y ocupa demasiado.',
          en: 'The draft never entered the second call, so shortening the studies doesn’t bring it back. The subagent would receive two summaries and the same sentence about a draft it doesn’t have. Summarizing makes sense when everything needed is in the brief and takes up too much room.',
        },
      },
    ],
  },
  {
    id: 'exam-currents-wrong-pages',
    type: 'single',
    task: '1.3',
    lesson: 'briefing-a-subagent',
    scenario: 'ocean-research',
    prompt: {
      es: 'Un informe del Observatorio Marea sobre corrientes marinas tiene 23 afirmaciones correctas, pero 9 citan un documento o una página equivocados. Por cada tema, el subagente que lee documentos devuelve un objeto JSON con dos campos: `summary`, un párrafo con varios hallazgos, y `sources`, la lista de los documentos y páginas que usó. El coordinador copia ese JSON completo en el encargo de la síntesis. ¿Qué cambio reduce mejor los errores de cita?',
      en: 'An Observatorio Marea report on ocean currents has 23 correct claims, but 9 cite the wrong document or the wrong page. For each topic, the document reader returns a JSON object with two fields: `summary`, a paragraph with several findings, and `sources`, the list of documents and pages it used. The coordinator copies that JSON in full into the synthesis brief. Which change best reduces the citation errors?',
    },
    options: [
      {
        id: 'check-twice',
        correct: false,
        text: {
          es: 'Pedir a la síntesis que compruebe cada cita con `sources` antes de entregar el texto',
          en: 'Ask the synthesis to check each citation against `sources` before it delivers the text',
        },
        why: {
          es: 'Las citas equivocadas también están en `sources`, porque nombran documentos que sí se usaron para otro hallazgo. La comprobación detectaría una fuente inventada, y aquí el error es de emparejamiento.',
          en: 'The wrong citations are in `sources` too, because they name documents that were used for another finding. The check would catch a made-up source, and here the mistake is in the matching.',
        },
      },
      {
        id: 'richer-sources',
        correct: false,
        text: {
          es: 'Agregar a cada elemento de `sources` el título, el autor y la fecha del documento',
          en: 'Add the title, the author and the date of the document to each item in `sources`',
        },
        why: {
          es: 'Con más datos de cada documento, la síntesis seguiría sin saber qué hallazgo sale de cuál. Esos campos completan una cita que ya apunta al lugar correcto.',
          en: 'With more details about each document, the synthesis still wouldn’t know which finding comes from which. Those fields complete a citation that already points to the right place.',
        },
      },
      {
        id: 'writer-looks-up',
        correct: false,
        text: {
          es: 'Encargar al que redacta que busque el documento y la página de cada afirmación final',
          en: 'Assign the writer to look up the document and the page for each of the final claims',
        },
        why: {
          es: 'Eso obliga a reconstruir un dato que ya tenía el subagente que leyó el documento. El que redacta puede encontrar otro texto que diga algo parecido, y la cita señalaría una página de la que no salió la cifra.',
          en: 'That means rebuilding a fact the document reader already had. The writer may find another text that says something similar, and the citation would point to a page the figure didn’t come from.',
        },
      },
      {
        id: 'object-per-finding',
        correct: true,
        text: {
          es: 'Devolver un objeto por hallazgo, con el documento y la página en sus propios campos',
          en: 'Return one object per finding, with the document and the page in their own fields',
        },
        why: {
          es: 'Con un objeto por hallazgo, la síntesis deja de adivinar qué fuente corresponde a cada dato. Separar el contenido de los metadatos (metadata) sirve para conservar las citas,[^ccar-f-guide] y aquí ya estaban separados, pero por tema. Cuando cada hallazgo lleva los suyos, se puede reordenar o juntar sin perder de dónde salió.',
          en: 'With one object per finding, the synthesis no longer has to guess which source goes with which fact. Keeping content apart from metadata is meant to preserve citations,[^ccar-f-guide] and here they were already apart, but by topic. When each finding carries its own, it can be moved or merged without losing where it came from.',
        },
      },
    ],
  },
  {
    id: 'exam-three-seas-one-call',
    type: 'single',
    task: '1.3',
    lesson: 'briefing-a-subagent',
    scenario: 'ocean-research',
    prompt: {
      es: 'Para comparar la salinidad de tres mares hacen falta tres búsquedas independientes, de cuatro minutos cada una. El equipo del Observatorio Marea escribió en el prompt del coordinador «Investigue los tres mares en paralelo», y la comparación siguió empezando a los doce minutos. Según el registro, la primera respuesta del coordinador dice «Investigaré los tres mares en paralelo» y trae una llamada a `Task`, cuyo encargo nombra los tres. La herramienta de búsqueda atiende una consulta a la vez por subagente. ¿Qué cambio adelanta la comparación?',
      en: 'Comparing the salinity of three seas takes three independent searches of four minutes each. The team at Observatorio Marea wrote “Research the three seas in parallel” in the coordinator’s prompt, and the comparison still began after twelve minutes. According to the log, the coordinator’s first response says “I’ll research the three seas in parallel” and carries one call to `Task`, whose brief names all three. The search tool handles one query at a time for each subagent. Which change makes the comparison start sooner?',
    },
    options: [
      {
        id: 'parallel-in-brief',
        correct: false,
        text: {
          es: 'Que el encargo pida al subagente investigar los tres mares a la vez y no uno tras otro',
          en: 'Have the brief ask the subagent to research the three seas at once, not one after another',
        },
        why: {
          es: 'La herramienta atiende una consulta a la vez por subagente, así que los tres mares harían fila aunque el encargo pida otra cosa. Para buscar al mismo tiempo hacen falta tres subagentes.',
          en: 'The tool handles one query at a time for each subagent, so the three seas would wait in line whatever the brief says. Searching at the same time takes three subagents.',
        },
      },
      {
        id: 'one-call-per-turn',
        correct: false,
        text: {
          es: 'Que cada mar tenga su llamada a `Task`, y que salga al llegar el resultado anterior',
          en: 'Give each sea its own call to `Task`, sent when the result of the one before arrives',
        },
        why: {
          es: 'Cada llamada esperaría a la anterior, y tres esperas de cuatro minutos vuelven a sumar doce. Ese orden conviene cuando una búsqueda necesita el resultado de otra, y estas son independientes.',
          en: 'Each call would wait for the one before, and three waits of four minutes add up to twelve again. That order fits when one search needs the result of another, and these are independent.',
        },
      },
      {
        id: 'three-calls-together',
        correct: true,
        text: {
          es: 'Que la primera respuesta traiga tres llamadas a `Task`, con un mar en cada encargo',
          en: 'Have the first response carry three calls to `Task`, with one sea in each brief',
        },
        why: {
          es: 'Los subagentes corren en paralelo cuando una misma respuesta trae varias llamadas a `Task`,[^ccar-f-guide] y esta traía una sola. Con tres, la espera se acerca a lo que tarda la búsqueda más lenta, unos cuatro minutos.[^sdk-subagents] Para saber si hay trabajo en paralelo, cuente las llamadas del registro, porque el texto puede anunciar algo que no ocurrió.',
          en: 'Subagents run in parallel when one response carries several calls to `Task`,[^ccar-f-guide] and this one carried a single call. With three, the wait gets close to what the slowest search takes, about four minutes.[^sdk-subagents] To find out whether work runs in parallel, count the calls in the log, because the text can announce something that didn’t happen.',
        },
      },
      {
        id: 'firmer-order',
        correct: false,
        text: {
          es: 'Que el prompt del coordinador repita la orden al principio y al final, con más énfasis',
          en: 'Have the coordinator’s prompt repeat the order at the start and the end, more firmly',
        },
        why: {
          es: 'El coordinador ya da la orden por cumplida: la repite en su respuesta y hace una sola llamada. Más énfasis no le aclara qué es trabajar en paralelo. La instrucción útil es concreta: una llamada por mar, todas en la misma respuesta.',
          en: 'The coordinator already believes it is following the order: it repeats it in its response and makes a single call. More emphasis doesn’t tell it what working in parallel means. The useful instruction is concrete: one call per sea, all in the same response.',
        },
      },
    ],
  },
  {
    id: 'exam-trench-nine-steps',
    type: 'single',
    task: '1.3',
    lesson: 'briefing-a-subagent',
    scenario: 'ocean-research',
    prompt: {
      es: 'En el Observatorio Marea, el encargo del subagente que busca en la web tiene nueve pasos fijos: en qué dos portales entrar, qué palabras usar, cuántos resultados abrir. Con los temas conocidos funciona. Con una fosa marina poco estudiada, los portales no tenían nada, y el subagente completó los nueve pasos y entregó una lista vacía. Había datos en los diarios de una expedición, publicados en otro sitio. Los próximos temas serán igual de poco conocidos y muy distintos entre sí. ¿Cómo conviene escribir el encargo?',
      en: 'At Observatorio Marea, the brief for the web search subagent has nine fixed steps: which two portals to visit, which words to use, how many results to open. It works for well-known topics. For a little-studied deep-sea trench, the portals had nothing, and the subagent completed the nine steps and delivered an empty list. There was data in the logs of an expedition, published on another site. The next topics will be just as little known and very different from one another. How should the brief be written?',
    },
    options: [
      {
        id: 'goal-and-criteria',
        correct: true,
        text: {
          es: 'Con la pregunta por responder y los requisitos de una buena fuente, sin fijar la ruta',
          en: 'With the question to answer and the requirements for a good source, leaving the route open',
        },
        why: {
          es: 'Con una meta y criterios de calidad, el subagente puede cambiar de camino cuando el primero no da nada.[^ccar-f-guide] Aquí podría haber visto que una lista vacía no respondía la pregunta y haber buscado en otros sitios. Anthropic llegó a algo parecido en su sistema de investigación: prefiere enseñar buenos criterios de búsqueda a imponer reglas rígidas.[^eng-multi-agent-research]',
          en: 'With a goal and quality criteria, the subagent can change course when the first route gives nothing.[^ccar-f-guide] Here it could have seen that an empty list didn’t answer the question and looked on other sites. Anthropic came to something similar in its research system: it prefers teaching good search heuristics to imposing rigid rules.[^eng-multi-agent-research]',
        },
      },
      {
        id: 'more-steps',
        correct: false,
        text: {
          es: 'Con los nueve pasos, más otros portales y un paso para cuando no aparezca nada en ellos',
          en: 'With the nine steps, plus other portals and a step for when nothing turns up in them',
        },
        why: {
          es: 'La lista ampliada arregla esta fosa y se queda corta con el tema siguiente, porque nadie sabe de antemano dónde estarán los datos. Los pasos fijos convienen cuando el recorrido se conoce y se repite.',
          en: 'The longer list fixes this trench and falls short on the next topic, because nobody knows in advance where the data will be. Fixed steps suit a route that is known and repeated.',
        },
      },
      {
        id: 'procedure-per-type',
        correct: false,
        text: {
          es: 'Con un procedimiento distinto para cada tipo de tema, que el coordinador elige y copia',
          en: 'With a different procedure for each type of topic, which the coordinator picks and copies',
        },
        why: {
          es: 'Los temas que vienen son poco conocidos y muy distintos entre sí, así que no hay tipos para los que escribir un procedimiento. El equipo mantendría varias listas de pasos con el mismo punto débil.',
          en: 'The topics ahead are little known and very different from one another, so there are no types to write a procedure for. The team would maintain several lists of steps with the same weak point.',
        },
      },
      {
        id: 'free-rein',
        correct: false,
        text: {
          es: 'Con el nombre del tema y plena libertad para investigarlo como le parezca mejor',
          en: 'With the name of the topic and full freedom to research it however it sees fit',
        },
        why: {
          es: 'Sin una pregunta ni criterios, el subagente no sabe qué buscar ni cuándo tiene suficiente. Anthropic vio que las instrucciones cortas y vagas llevaban a entender mal la tarea y a repetir búsquedas.[^eng-multi-agent-research]',
          en: 'Without a question or criteria, the subagent doesn’t know what to look for or when it has enough. Anthropic saw that short, vague instructions led agents to misread the task and repeat searches.[^eng-multi-agent-research]',
        },
      },
    ],
  },
]
