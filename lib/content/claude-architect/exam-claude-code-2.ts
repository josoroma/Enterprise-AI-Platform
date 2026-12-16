import type { ExamQuestion } from '@/lib/content/schema'

/** The practice exam's questions about planning, refining and continuous integration. */
export const CLAUDE_CODE_WORK_QUESTIONS: ExamQuestion[] = [
  {
    id: 'exam-last-day-of-month',
    type: 'single',
    task: '3.4',
    lesson: 'plan-mode',
    scenario: 'bus-company-code',
    prompt: {
      es: 'El último día de cada mes, la API de Ruta Norte responde con un error 500 cuando alguien compra un pasaje para el día siguiente. La traza (stack trace) termina en una línea de `nextDay`, que suma 1 al día sin pasar al mes siguiente. Ya hay una prueba que reproduce el error. El mes pasado, un cambio apresurado detuvo las ventas dos horas, y una compañera pide que este se planee con calma. ¿Cómo conviene hacer el arreglo con Claude Code?',
      en: 'On the last day of each month, Ruta Norte’s API returns a 500 error when someone buys a ticket for the next day. The stack trace ends at one line of `nextDay`, which adds 1 to the day without moving on to the next month. A test already reproduces the error. Last month, a rushed change stopped sales for two hours, and a colleague asks for this one to be planned carefully. What is the best way to make the fix with Claude Code?',
    },
    options: [
      {
        id: 'plan-date-designs',
        correct: false,
        text: {
          es: 'Entrar en modo plan (plan mode), comparar varias formas de manejar las fechas y aprobar una',
          en: 'Enter plan mode, compare several ways of handling the dates and approve one of them',
        },
        why: {
          es: 'No queda nada que comparar: la línea que falla está a la vista y el resultado correcto se conoce. El modo plan ayuda cuando un cambio admite varios caminos o toca muchos archivos.[^ccar-f-guide] Lo que pasó el mes pasado es motivo para probar bien, y un plan no prueba el código.',
          en: 'There is nothing left to compare: the faulty line is in plain sight and the right result is known. Plan mode helps when a change has several possible approaches or touches many files.[^ccar-f-guide] Last month’s outage is a reason to test well, and a plan doesn’t test the code.',
        },
      },
      {
        id: 'explore-date-code',
        correct: false,
        text: {
          es: 'Pedir antes al subagente Explore un resumen de todo el código que hace cálculos con fechas',
          en: 'First ask the Explore subagent for a summary of all the code that does date calculations',
        },
        why: {
          es: 'El arreglo no necesita esa búsqueda, porque la traza ya dice dónde está el error. Explore conviene cuando encontrar algo exige leer mucho y esa lectura llenaría la conversación principal.[^cc-sub-agents] Si preocupa que otra función tenga el mismo defecto, puede buscarse después.',
          en: 'The fix doesn’t need that search, because the stack trace already says where the error is. Explore is the right choice when finding something takes a lot of reading that would fill the main conversation.[^cc-sub-agents] If another function might have the same flaw, that search can come afterward.',
        },
      },
      {
        id: 'fix-directly',
        correct: true,
        text: {
          es: 'Pedir el arreglo directamente, con la traza y la prueba que falla, y correr todas las pruebas',
          en: 'Ask for the fix directly, with the stack trace and the failing test, and run all the tests',
        },
        why: {
          es: 'El arreglo está bien acotado: se conocen la línea, la causa y el resultado correcto, así que no queda nada por decidir.[^ccar-f-guide] El cuidado que pide la compañera lo dan las pruebas, que muestran si lo demás sigue funcionando. Para elegir entre planear y hacerlo directamente (direct execution), pregunte cuánto falta por decidir.',
          en: 'The fix is well scoped: the line, the cause and the right result are known, so nothing is left to decide.[^ccar-f-guide] The care the colleague asks for comes from the tests, which show whether everything else still works. To choose between planning and direct execution, ask how much is still undecided.',
        },
      },
      {
        id: 'rewrite-date-handling',
        correct: false,
        text: {
          es: 'Pedir el arreglo directamente, junto con una reorganización de todo el manejo de las fechas',
          en: 'Ask for the fix directly, together with a reorganization of all the code that handles dates',
        },
        why: {
          es: 'La reorganización convierte un arreglo de una línea en un cambio grande, con mucho más que revisar en el código que vende los pasajes. Si algo fallara, costaría saber qué parte lo causó. Puede valer la pena como tarea aparte, con su propio plan.',
          en: 'The reorganization turns a one-line fix into a large change, with much more to review in the code that sells the tickets. If something broke, it would be hard to tell which part caused it. It may be worth doing as a separate task, with a plan of its own.',
        },
      },
    ],
  },
  {
    id: 'exam-tickets-without-signal',
    type: 'single',
    task: '3.4',
    lesson: 'plan-mode',
    scenario: 'bus-company-code',
    prompt: {
      es: 'Los inspectores de Ruta Norte necesitan comprobar los pasajes en tramos sin señal. Hay dos formas: firmar cada pasaje para que el teléfono verifique la firma, o descargar en el teléfono la lista de pasajes válidos antes de cada viaje. La primera exige un servicio que administre las claves; la segunda, uno de sincronización. Montar cualquiera de los dos lleva unas tres semanas, y nadie ha comparado qué pasa en cada caso con un pasaje reembolsado. Un programador ya usó firmas en otra empresa y quiere empezar hoy. ¿Cuál es el mejor primer paso con Claude Code?',
      en: 'Ruta Norte’s inspectors need to check tickets on stretches of road with no signal. There are two ways: sign each ticket so that the phone can verify the signature, or download the list of valid tickets to the phone before each trip. The first needs a service to manage the keys, and the second a synchronization service. Setting up either one takes about three weeks, and nobody has compared what happens in each case with a refunded ticket. A developer has used signatures at another company and wants to start today. What is the best first step with Claude Code?',
    },
    options: [
      {
        id: 'compare-in-plan-mode',
        correct: true,
        text: {
          es: 'Estudiar el código en modo plan (plan mode), comparar los dos diseños y aprobar uno',
          en: 'Study the code in plan mode, compare the two designs and approve one of them',
        },
        why: {
          es: 'Falta elegir entre dos diseños con infraestructuras distintas, y compararlos en un plan cuesta mucho menos que montar el equivocado.[^ccar-f-guide] Allí saldría, por ejemplo, que la firma de un pasaje reembolsado sigue siendo válida. Planee cuando haya varios caminos y salga caro pasar de uno a otro, aunque el equipo ya tenga un favorito.',
          en: 'The choice between two designs with different infrastructure is still open, and comparing them in a plan costs far less than setting up the wrong one.[^ccar-f-guide] The plan would bring out, for example, that the signature on a refunded ticket is still valid. Plan when there are several approaches and switching between them is expensive, even if the team already has a favorite.',
        },
      },
      {
        id: 'known-way-first',
        correct: false,
        text: {
          es: 'Pedir directamente las firmas, que el programador ya conoce, y revisar cada edición a mano',
          en: 'Ask directly for the signatures, which the developer already knows, and review each edit by hand',
        },
        why: {
          es: 'Al revisar las ediciones se ve si las firmas están bien programadas, y lo que falta saber es si convienen. Si un pasaje reembolsado pasara el control, el equipo lo descubriría con tres semanas ya gastadas. La experiencia del programador es útil dentro de la comparación.',
          en: 'Reviewing the edits shows whether the signatures are coded correctly, and what nobody knows yet is whether they are the right choice. If a refunded ticket passed the check, the team would find out with three weeks already spent. The developer’s experience is useful as part of the comparison.',
        },
      },
      {
        id: 'both-on-branches',
        correct: false,
        text: {
          es: 'Pedir directamente los dos diseños, cada uno en su rama, para que los inspectores los prueben',
          en: 'Ask directly for both designs, each on its own branch, so that the inspectors can try them out',
        },
        why: {
          es: 'Habría que montar los dos servicios, unas seis semanas de trabajo, para quedarse con uno. Construir dos versiones y probarlas es razonable cuando cada una se hace en una tarde. Aquí las diferencias pueden estudiarse antes de programar.',
          en: 'Both services would have to be set up, about six weeks of work, to end up keeping one. Building two versions and trying them is reasonable when each one takes an afternoon. Here the differences can be studied before any code is written.',
        },
      },
      {
        id: 'claude-picks-and-builds',
        correct: false,
        text: {
          es: 'Pedirle a Claude que elija el diseño que mejor encaje con el código y lo programe enseguida',
          en: 'Ask Claude to choose the design that fits the code best and to build it right away',
        },
        why: {
          es: 'Claude tomaría sin el equipo una decisión que cuesta semanas deshacer. El código no le dice cuánto le importa a la empresa que un pasaje reembolsado pase el control. En modo plan (plan mode) también puede recomendar uno de los dos diseños, y suele esperar la aprobación antes de editar.[^cc-permission-modes]',
          en: 'Claude would make, without the team, a decision that takes weeks to undo. The code doesn’t tell it how much the company minds a refunded ticket passing the check. In plan mode it can also recommend one of the two designs, and it usually waits for approval before it edits.[^cc-permission-modes]',
        },
      },
    ],
  },
  {
    id: 'exam-double-decker-seats',
    type: 'single',
    task: '3.4',
    lesson: 'plan-mode',
    scenario: 'bus-company-code',
    prompt: {
      es: 'En enero, Ruta Norte estrena autobuses de dos pisos, y hay que cambiar dos cosas. La página necesita una frase nueva junto al mapa de asientos: ya está aprobada, va en un solo archivo y debe publicarse hoy. Además, el número de asiento, que aparece en 58 archivos, pasa a ser un identificador como `2-14A`. Hay tres maneras de convertir los pasajes ya vendidos, y nadie ha revisado qué partes del código hacen cálculos con ese número. ¿Cómo conviene organizar el trabajo con Claude Code?',
      en: 'In January, Ruta Norte gets its first double-decker buses, and two things have to change. The website needs a new sentence next to the seat map: it has been approved, it goes in a single file and it has to be published today. Also, the seat number, which appears in 58 files, becomes an identifier such as `2-14A`. There are three ways to convert the tickets already sold, and nobody has checked which parts of the code do calculations with that number. How should the work be organized with Claude Code?',
    },
    options: [
      {
        id: 'one-plan-for-both',
        correct: false,
        text: {
          es: 'Reunir los dos cambios en un solo plan, en modo plan (plan mode), y ejecutarlo una vez aprobado',
          en: 'Put the two changes into a single plan, in plan mode, and carry it out once it is approved',
        },
        why: {
          es: 'La frase tendría que esperar a que se resuelvan las dudas de los asientos, y debe publicarse hoy. En ella no hay nada que planear: el texto está aprobado y se sabe dónde va. Un solo plan conviene cuando un cambio depende del otro.',
          en: 'The sentence would have to wait until the questions about the seats are settled, and it has to be published today. There is nothing in it to plan: the text is approved and its place is known. A single plan makes sense when one change depends on the other.',
        },
      },
      {
        id: 'both-directly',
        correct: false,
        text: {
          es: 'Hacer los dos directamente: hoy la frase y después los asientos, con pruebas tras cada archivo',
          en: 'Do both directly: the sentence today and then the seats, running the tests after each file',
        },
        why: {
          es: 'Con los asientos, Claude tendría que elegir sobre la marcha una de las tres conversiones, y los cálculos con el número aparecerían a mitad de camino. Las pruebas avisarían cuando ya hubiera archivos por rehacer. Avanzar archivo por archivo funciona cuando el diseño está decidido.',
          en: 'With the seats, Claude would have to pick one of the three conversions as it went, and the calculations with the number would turn up halfway. By the time the tests gave a warning, there would be files to redo. Going file by file works once the design is settled.',
        },
      },
      {
        id: 'one-plan-per-file',
        correct: false,
        text: {
          es: 'Agregar hoy la frase directamente y aprobar, para los asientos, un plan por cada archivo',
          en: 'Add the sentence directly today and, for the seats, approve a separate plan for each file',
        },
        why: {
          es: 'Cada plan miraría un solo archivo, y la conversión de los pasajes vendidos hay que decidirla una vez para los 58. Una vez decidida, casi todas las aprobaciones repetirían lo mismo. Vuelva a planear si aparece algo que cambie el diseño.',
          en: 'Each plan would look at a single file, and how to convert the tickets already sold has to be decided once for all 58. After that, nearly every approval would repeat the one before. Plan again if something comes up that changes the design.',
        },
      },
      {
        id: 'plan-what-is-open',
        correct: true,
        text: {
          es: 'Agregar hoy la frase directamente; resolver los asientos en modo plan y ejecutar ese plan',
          en: 'Add the sentence directly today; work out the seats in plan mode, then carry out that plan',
        },
        why: {
          es: 'En la frase no falta decidir nada, así que se hace directamente (direct execution). Los asientos necesitan investigación y una elección antes de tocar 58 archivos, y eso se resuelve en modo plan (plan mode).[^ccar-f-guide] Con el plan aprobado, esos cambios también quedan definidos: planee mientras falten decisiones y ejecute cuando estén tomadas.',
          en: 'The sentence has nothing left to decide, so it suits direct execution. The seats need research and a choice before 58 files are touched, and plan mode is where that gets settled.[^ccar-f-guide] Once the plan is approved, those changes are well defined too: plan while decisions are missing, and execute once they are made.',
        },
      },
    ],
  },
  {
    id: 'exam-loan-insurance-search',
    type: 'single',
    task: '3.4',
    lesson: 'plan-mode',
    scenario: 'old-system-tools',
    prompt: {
      es: 'En la Cooperativa Andes, una ingeniera empieza una sesión acordando con el agente doce reglas detalladas para un cambio en el seguro de los créditos. Esas reglas solo están en la conversación, y el cambio debe cumplirlas todas. El trabajo tiene tres fases: encontrar dónde se calcula el seguro, diseñar el cambio y programarlo. La primera exige buscar en cientos de archivos y leer miles de líneas, de las que servirán muy pocas. ¿Cómo conviene repartir las fases?',
      en: 'At Cooperativa Andes, an engineer starts a session by agreeing with the agent on twelve detailed rules for a change to loan insurance. Those rules exist only in the conversation, and the change has to meet them all. The work has three phases: finding where the insurance is calculated, designing the change and writing it. The first one means searching hundreds of files and reading thousands of lines, very few of which will be useful. How should the phases be divided up?',
    },
    options: [
      {
        id: 'subagent-writes',
        correct: false,
        text: {
          es: 'Buscar y diseñar en la conversación, y encargar a un subagente que programe el cambio',
          en: 'Search and design in the conversation, and have a subagent write the change',
        },
        why: {
          es: 'Las miles de líneas de la búsqueda llenarían la conversación antes de empezar el diseño. El subagente tampoco vería las doce reglas, porque normalmente no recibe la conversación, y habría que repetírselas en el encargo.[^cc-sub-agents] Conviene aislar la fase que lee mucho y devuelve poco.',
          en: 'The thousands of lines from the search would fill the conversation before the design began. The subagent wouldn’t see the twelve rules either, because it doesn’t normally receive the conversation, and they would have to be repeated in its prompt.[^cc-sub-agents] The phase worth isolating is the one that reads a lot and returns little.',
        },
      },
      {
        id: 'explore-searches',
        correct: true,
        text: {
          es: 'Encargar la búsqueda al subagente Explore, y diseñar y programar en la conversación',
          en: 'Give the search to the Explore subagent, and design and write in the conversation',
        },
        why: {
          es: 'Explore busca en su propia ventana de contexto (context window), y a la conversación llega solo un resumen.[^cc-sub-agents] Las doce reglas siguen a la vista en las dos fases que las usan, y queda espacio para trabajar. Cuando una fase lee mucho y conserva poco, sáquela de la conversación que debe durar hasta el final.',
          en: 'Explore searches in its own context window, and only a summary reaches the conversation.[^cc-sub-agents] The twelve rules stay in view for the two phases that use them, and there is room left to work. When a phase reads a lot and keeps little, move it out of the conversation that has to last until the end.',
        },
      },
      {
        id: 'compact-between',
        correct: false,
        text: {
          es: 'Hacer las tres fases en la conversación y ejecutar `/compact` al terminar cada una',
          en: 'Do all three phases in the conversation, and run `/compact` at the end of each one',
        },
        why: {
          es: '`/compact` reemplaza la conversación por un resumen, y las doce reglas se resumirían junto con los resultados.[^cc-context-window] Bastaría perder un detalle para que el cambio incumpliera una. El comando ayuda en sesiones largas cuando lo importante ya está guardado en un archivo.',
          en: '`/compact` replaces the conversation with a summary, so the twelve rules would be summarized along with the results.[^cc-context-window] Losing one detail would be enough for the change to break a rule. The command helps in long sessions when what matters is already saved in a file.',
        },
      },
      {
        id: 'session-per-phase',
        correct: false,
        text: {
          es: 'Abrir una sesión nueva para cada fase y darle el resultado que dejó la fase anterior',
          en: 'Open a new session for each phase, and give it the result that the last phase produced',
        },
        why: {
          es: 'Las doce reglas se quedarían en esta conversación, porque cada sesión recibiría solo el resultado de la fase anterior. Una sesión nueva sirve para continuar un trabajo si recibe por escrito todo lo acordado. Aquí basta con sacar la búsqueda.',
          en: 'The twelve rules would stay behind in this conversation, because each session would receive only the result of the phase before it. A new session works for continuing a job if it gets everything that was agreed in writing. Here, moving the search out is enough.',
        },
      },
    ],
  },
  {
    id: 'exam-timetable-last-departure',
    type: 'single',
    task: '3.5',
    lesson: 'refining-with-examples',
    scenario: 'bus-company-code',
    prompt: {
      es: 'Las terminales le mandan a Ruta Norte sus horarios en texto, como «lunes a viernes, de 6:00 a 9:00, cada 30 min». Claude Code debe escribir la función que los convierte en una lista de salidas. La descripción ocupa veinte líneas, y en cada intento cambia algo: si a las 9:00 sale un autobús, o qué pasa cuando un feriado cae en lunes. El equipo ya la amplió dos veces, y el resultado sigue variando. ¿Qué conviene hacer ahora?',
      en: 'The stations send Ruta Norte their timetables as text, such as “Monday to Friday, 6:00 to 9:00, every 30 min”. Claude Code has to write the function that turns them into a list of departures. The description takes up twenty lines, and something changes on each attempt: whether a bus leaves at 9:00, or what happens when a holiday falls on a Monday. The team has already expanded it twice, and the result still varies. What should they do now?',
    },
    options: [
      {
        id: 'shared-in-claude-md',
        correct: false,
        text: {
          es: 'Pasar la descripción a `CLAUDE.md`, para que cada intento parta del mismo texto',
          en: 'Move the description to `CLAUDE.md`, so that every attempt starts from the same text',
        },
        why: {
          es: 'Los intentos ya partían del mismo texto, y ese texto admite varias lecturas. `CLAUDE.md` sirve para compartir convenciones con todo el equipo. La duda sobre las 9:00 quedaría guardada allí sin resolver.',
          en: 'The attempts already started from the same text, and that text can be read in several ways. `CLAUDE.md` is good for sharing conventions with the whole team. The doubt about 9:00 would be stored there, still unsettled.',
        },
      },
      {
        id: 'to-the-letter',
        correct: false,
        text: {
          es: 'Pedir que siga la descripción al pie de la letra, sin interpretar nada por su cuenta',
          en: 'Ask it to follow the description to the letter, without interpreting anything on its own',
        },
        why: {
          es: 'Un texto que admite dos lecturas no se puede seguir al pie de la letra: Claude tiene que elegir una, aunque se le prohíba interpretar. Una orden más firme ayuda cuando la regla es clara y no se cumple. Aquí falta aclarar la regla.',
          en: 'A text that can be read two ways can’t be followed to the letter: Claude has to pick a reading, even if it is told not to interpret. A firmer order helps when the rule is clear and isn’t followed. Here the rule still has to be made clear.',
        },
      },
      {
        id: 'most-common-result',
        correct: false,
        text: {
          es: 'Pedir la función varias veces más y quedarse con el resultado que más se repita',
          en: 'Ask for the function several more times and keep the result that comes up most often',
        },
        why: {
          es: 'El resultado más repetido sería la lectura más común de un texto ambiguo, y puede no ser la de las terminales. Comparar varias versiones ayuda cuando ya existe un criterio para decir cuál es la correcta.',
          en: 'The most frequent result would be the most common reading of an ambiguous text, and it may not be the one the stations mean. Comparing several versions helps when there is already a way to tell which one is right.',
        },
      },
      {
        id: 'input-output-pairs',
        correct: true,
        text: {
          es: 'Agregar dos o tres horarios con su lista exacta de salidas, entre ellos uno con feriado',
          en: 'Add two or three timetables with their exact list of departures, one of them with a holiday',
        },
        why: {
          es: 'Un par de entrada y salida muestra el resultado exacto donde la descripción admite varias lecturas.[^ccar-f-guide] Si la lista termina en 9:00, la duda queda resuelta sin otro párrafo. Elija para los ejemplos los casos en que los intentos no coinciden, porque ahí es donde Claude está adivinando.',
          en: 'A pair of input and output shows the exact result where the description can be read in several ways.[^ccar-f-guide] If the list ends at 9:00, the doubt is settled without another paragraph. For the examples, choose the cases where the attempts disagree, because that is where Claude is guessing.',
        },
      },
    ],
  },
  {
    id: 'exam-seat-hold-unknowns',
    type: 'single',
    task: '3.5',
    lesson: 'refining-with-examples',
    scenario: 'bus-company-code',
    prompt: {
      es: 'Ruta Norte quiere reservar el asiento durante diez minutos mientras el pasajero paga. Es la primera reserva temporal que programa el equipo. Con su última función sobre un tema nuevo, un programa de puntos, Claude Code hizo lo que le pidieron y todas las pruebas pasaron. Aun así, en producción aparecieron tres casos que nadie había mencionado, y hubo que rehacer la función. ¿Qué conviene hacer primero esta vez?',
      en: 'Ruta Norte wants to hold a seat for ten minutes while the passenger pays. It is the first temporary hold the team has built. With their last feature on an unfamiliar subject, a points program, Claude Code did what it was asked and every test passed. Even so, three cases that nobody had mentioned came up in production, and the feature had to be redone. What should they do first this time?',
    },
    options: [
      {
        id: 'interview-first',
        correct: true,
        text: {
          es: 'Pedirle a Claude que los entreviste sobre la reserva temporal antes de programarla',
          en: 'Ask Claude to interview them about the temporary hold before it writes any code',
        },
        why: {
          es: 'El equipo no sabe qué le falta decir, y en la entrevista (interview pattern) Claude pregunta por ello: qué pasa si el pago llega un minuto tarde o si alguien abre dos pestañas.[^ccar-f-guide] Con las respuestas, Claude escribe la especificación antes que el código.[^cc-best-practices] Use la entrevista cuando el tema sea nuevo para quien pide el trabajo.',
          en: 'The team doesn’t know what it has left unsaid, and in the interview pattern Claude asks about it: what happens if the payment arrives a minute late, or if someone has two tabs open.[^ccar-f-guide] With the answers, Claude writes the specification before the code.[^cc-best-practices] Use an interview when the subject is new to the people asking for the work.',
        },
      },
      {
        id: 'tests-for-known-cases',
        correct: false,
        text: {
          es: 'Escribir pruebas para los casos que conocen y pedir código hasta que todas pasen',
          en: 'Write tests for the cases they know about, and ask for code until all of them pass',
        },
        why: {
          es: 'Las pruebas cubrirían lo que el equipo ya sabe, y la vez anterior falló lo que nadie había pensado. Escribirlas antes del código es buena idea cuando la lista de casos está completa, y la entrevista ayuda a completarla.',
          en: 'The tests would cover what the team already knows, and last time the trouble came from what nobody had thought of. Writing them before the code is a good idea once the list of cases is complete, and an interview helps complete it.',
        },
      },
      {
        id: 'assumptions-afterward',
        correct: false,
        text: {
          es: 'Pedirle a Claude que programe la función y que luego enumere lo que dio por supuesto',
          en: 'Ask Claude to build the feature and then list everything it took for granted',
        },
        why: {
          es: 'Las dudas llegarían con el código ya escrito, y una respuesta distinta de la supuesta obligaría a rehacerlo. La lista de supuestos es útil como revisión final. Las decisiones de diseño salen más baratas antes de empezar.',
          en: 'The doubts would arrive with the code already written, and any answer that differs from what was assumed would mean redoing it. A list of assumptions is useful as a final check. Design decisions are cheaper before the work starts.',
        },
      },
      {
        id: 'response-examples',
        correct: false,
        text: {
          es: 'Darle dos o tres ejemplos de asientos reservados, con la respuesta exacta de la API',
          en: 'Give it two or three examples of held seats, with the exact response from the API',
        },
        why: {
          es: 'Nadie puede dar un ejemplo de un caso que no ha imaginado, y esos son los que fallaron la última vez. Los ejemplos mostrarían la respuesta de la API en los casos que el equipo ya conoce. Sirven cuando una transformación conocida se interpreta de varias maneras.',
          en: 'Nobody can give an example of a case they haven’t imagined, and those are the ones that failed last time. The examples would show the API’s response in the cases the team already knows. Examples help when a known transformation gets read in several ways.',
        },
      },
    ],
  },
  {
    id: 'exam-short-connections-loop',
    type: 'single',
    task: '3.5',
    lesson: 'refining-with-examples',
    scenario: 'bus-company-code',
    prompt: {
      es: 'El buscador de Ruta Norte ofrecía trasbordos de cinco minutos, que los pasajeros pierden. Claude Code lo corrigió y desapareció el último viaje del día. El equipo pidió recuperarlo, y con él volvieron los trasbordos de cinco minutos. Ya van tres vueltas así, con un mensaje para cada error y todas las pruebas después. Esa misma semana, un texto mal traducido y un ícono cortado se arreglaron a la primera, también con un mensaje cada uno. ¿Qué conviene cambiar en la forma de pedir los arreglos?',
      en: 'Ruta Norte’s trip search was offering five-minute connections, which passengers miss. Claude Code fixed that, and the last trip of the day disappeared. The team asked for it back, and the five-minute connections came back with it. They have been through three rounds like this, with one message for each bug and the full set of tests after it. That same week, a bad translation and a cropped icon were fixed on the first try, also with one message each. What should they change about how they ask for fixes?',
    },
    options: [
      {
        id: 'everything-together',
        correct: false,
        text: {
          es: 'Reunir en un solo mensaje todos los errores de cada semana, con el orden para corregirlos',
          en: 'Gather all the bugs found each week in a single message, with the order to fix them in',
        },
        why: {
          es: 'Los errores sueltos ya se arreglan bien de uno en uno, y juntos llegarían en un cambio más difícil de revisar. Si algo fallara, costaría saber cuál de los arreglos lo causó. Un solo mensaje conviene para los errores cuyos arreglos se afectan entre sí.',
          en: 'The unrelated bugs are already being fixed well one at a time, and together they would arrive in a change that is harder to review. If something broke, it would be hard to tell which fix caused it. A single message suits bugs whose fixes affect each other.',
        },
      },
      {
        id: 'fresh-session',
        correct: false,
        text: {
          es: 'Pedir otra vez el arreglo de los trasbordos en una sesión nueva, sin los intentos anteriores',
          en: 'Ask for the connections fix again in a new session, without the earlier attempts in it',
        },
        why: {
          es: 'La sesión nueva recibiría otra vez la mitad del problema y podría volver a quitar el último viaje. Después de tres vueltas, empezar de cero puede ayudar, siempre que el mensaje explique los dos errores.',
          en: 'The new session would again receive half of the problem, and could remove the last trip once more. After three rounds, a fresh start may help, as long as the message explains both bugs.',
        },
      },
      {
        id: 'explain-both-at-once',
        correct: true,
        text: {
          es: 'Explicar juntos los dos errores del buscador y seguir con un mensaje para cada error suelto',
          en: 'Explain the two search bugs together, and keep to one message for each unrelated bug',
        },
        why: {
          es: 'Cada arreglo del buscador deshace el otro, y Claude necesita las dos condiciones a la vez para hallar una regla que cumpla ambas.[^ccar-f-guide] Dé un caso de cada una: un trasbordo que no debe ofrecerse y el último viaje que sí. La traducción y el ícono no dependen de nada más, así que conviene seguir pidiéndolos de uno en uno.',
          en: 'Each search fix undoes the other, and Claude needs both conditions at once to find a rule that meets the two.[^ccar-f-guide] Give one case of each: a connection that shouldn’t be offered, and the last trip, which should. The translation and the icon don’t depend on anything else, so asking for such fixes one at a time still works.',
        },
      },
      {
        id: 'rule-against-breaking',
        correct: false,
        text: {
          es: 'Agregar a `CLAUDE.md` la regla de que ningún arreglo rompa algo que antes funcionaba',
          en: 'Add a rule to `CLAUDE.md` that no fix may break something that was working before',
        },
        why: {
          es: 'La regla no le dice a Claude qué dos condiciones chocan, y sin ese dato no puede cumplirla. Las pruebas ya muestran que algo se rompió, pero llegan después de cada cambio. `CLAUDE.md` es para lo que vale en todas las tareas, como el comando que corre las pruebas.',
          en: 'The rule doesn’t tell Claude which two conditions clash, and without that it can’t comply. The tests already show that something broke, but they come after each change. `CLAUDE.md` is for what holds in every task, such as the command that runs the tests.',
        },
      },
    ],
  },
  {
    id: 'exam-installments-five-rounds',
    type: 'single',
    task: '3.5',
    lesson: 'refining-with-examples',
    scenario: 'old-system-tools',
    prompt: {
      es: 'El agente de la Cooperativa Andes reescribe la rutina que calcula las cuotas de los créditos. Debe dar las mismas cuotas que la antigua, también en créditos con meses de gracia, y terminar en 20 minutos. El equipo revisa a mano unos pocos créditos y responde «todavía hay cuotas que no coinciden». El agente cambia algo, dice que la rutina está lista, y aparecen otras diferencias. Ya van cinco rondas. ¿Qué conviene cambiar?',
      en: 'The agent at Cooperativa Andes is rewriting the routine that calculates loan installments. It must give the same installments as the old one, even for loans with a grace period, and finish in 20 minutes. The team checks a few loans by hand and answers “some installments still don’t match”. The agent changes something, says the routine is ready, and other differences turn up. They have done five rounds so far. What should they change?',
    },
    options: [
      {
        id: 'self-review',
        correct: false,
        text: {
          es: 'Pedirle al agente que revise su código con cuidado antes de dar por lista la rutina',
          en: 'Ask the agent to review its code carefully before it says that the routine is ready',
        },
        why: {
          es: 'El agente revisaría sin un resultado correcto contra el cual comparar, y volvería a decir que está lista. Pedirle cuidado no le muestra qué cuotas fallan. Una segunda lectura suma cuando ya existen pruebas que pasan.',
          en: 'The agent would review with no correct result to compare against, and would again say the routine is ready. Asking for care doesn’t show it which installments fail. A second reading adds something once there are tests that pass.',
        },
      },
      {
        id: 'tests-first',
        correct: true,
        text: {
          es: 'Escribir ya pruebas de cuotas, casos límite y duración, y pasarle las que vayan fallando',
          en: 'Write tests now for installments, edge cases and run time, and share the failures with it',
        },
        why: {
          es: 'Una prueba que falla dice de qué crédito se trata, qué cuota salió y cuál se esperaba, y con eso cada ronda corrige algo concreto.[^ccar-f-guide] La rutina antigua da las cuotas esperadas, también en casos límite (edge cases) como los meses de gracia, y las pruebas avisan si un arreglo rompe otro caso. Conviene tenerlas desde antes de pedir el código, porque le dan al agente una comprobación que puede pasar o fallar.',
          en: 'A failing test says which loan it was, which installment came out and which one was expected, so each round fixes something specific.[^ccar-f-guide] The old routine provides the expected installments, even for edge cases such as grace periods, and the tests warn when one fix breaks another case. It is best to have them before asking for the code, because they give the agent a check it can pass or fail.',
        },
      },
      {
        id: 'tests-from-new-code',
        correct: false,
        text: {
          es: 'Pedirle al agente que escriba pruebas a partir de la rutina nueva al final de cada ronda',
          en: 'Ask the agent to write tests based on the new routine at the end of each round',
        },
        why: {
          es: 'Unas pruebas sacadas del código nuevo confirman lo que ese código hace, con sus errores incluidos. Pasarían todas y las cuotas seguirían sin coincidir. El resultado esperado tiene que venir de fuera, y aquí lo da la rutina antigua.',
          en: 'Tests taken from the new code confirm what that code does, mistakes included. They would all pass and the installments still wouldn’t match. The expected result has to come from outside, and here the old routine provides it.',
        },
      },
      {
        id: 'longer-explanation',
        correct: false,
        text: {
          es: 'Explicarle el cálculo con más detalle y pedirle en cada ronda que busque las diferencias',
          en: 'Explain the calculation in more detail and ask it in each round to look for differences',
        },
        why: {
          es: 'El agente seguiría sin saber qué créditos fallan ni por cuánto. Con «busque las diferencias» tendría que adivinar, como en las cinco rondas anteriores. Una explicación más larga ayuda al empezar, y un caso con su cuota esperada le dice más.',
          en: 'The agent still wouldn’t know which loans fail, or by how much. “Look for differences” would leave it guessing, as in the last five rounds. A longer explanation helps at the start, and one case with its expected installment tells it more.',
        },
      },
    ],
  },
  {
    id: 'exam-five-hour-job',
    type: 'single',
    task: '3.6',
    lesson: 'claude-code-in-ci',
    scenario: 'studio-pipeline',
    prompt: {
      es: 'Un trabajo de la integración continua (CI) de Taller Nube ejecuta `claude -p` para corregir pruebas que fallan. Anoche una prueba dependía de un servidor caído, y Claude Code pasó cinco horas editando y volviendo a probar. El prompt ya decía «deténgase tras unos pocos intentos». El equipo quiere que Claude Code termine por sí mismo una ejecución así, con un tope de gasto y un resultado de error que el script pueda leer. ¿Qué conviene agregar?',
      en: 'A continuous integration (CI) job at Taller Nube runs `claude -p` to fix failing tests. Last night one test depended on a server that was down, and Claude Code spent five hours editing and testing again. The prompt already said “stop after a few attempts”. The team wants Claude Code itself to end a run like that, with a cap on spend and an error result that the script can read. What should they add?',
    },
    options: [
      {
        id: 'job-timeout',
        correct: false,
        text: {
          es: 'Un límite de 30 minutos para el trabajo, puesto en la configuración de la plataforma de CI',
          en: 'A 30-minute limit for the job, set in the configuration of the CI platform',
        },
        why: {
          es: 'La plataforma corta el proceso desde fuera, y Claude Code puede terminar sin registrar un resultado que el script lea.[^cc-headless] Tampoco pone un tope al gasto, que en 30 minutos puede ser alto o bajo. Vale la pena tenerlo como segunda protección, por si el trabajo se queda colgado.',
          en: 'The platform cuts the process off from outside, and Claude Code may end without recording a result for the script to read.[^cc-headless] It doesn’t cap spend either, which in 30 minutes can be high or low. It’s worth having as a second safeguard, in case the job hangs.',
        },
      },
      {
        id: 'rule-in-claude-md',
        correct: false,
        text: {
          es: 'Una regla en `CLAUDE.md` que prohíba más de diez intentos y pida terminar con un error',
          en: 'A rule in `CLAUDE.md` that forbids more than ten attempts and asks it to end with an error',
        },
        why: {
          es: 'Es la misma petición que ya estaba en el prompt, puesta en otro archivo. `CLAUDE.md` orienta a Claude, pero no garantiza que la cumpla.[^cc-memory] Allí conviene explicar, por ejemplo, qué pruebas dependen de un servidor externo.',
          en: 'It is the same request that was already in the prompt, moved to another file. `CLAUDE.md` guides Claude, but it doesn’t guarantee that Claude complies.[^cc-memory] It is a good place to explain, for example, which tests depend on an outside server.',
        },
      },
      {
        id: 'turn-and-budget-flags',
        correct: true,
        text: {
          es: '`--max-turns` y `--max-budget-usd` en el comando, con margen sobre una ejecución normal',
          en: '`--max-turns` and `--max-budget-usd` in the command, with headroom over a normal run',
        },
        why: {
          es: 'Claude Code cuenta los turnos y el gasto estimado, y termina la ejecución al llegar a uno de los dos topes.[^cc-cli-reference] El resultado en JSON lleva un error distinto para cada tope, que el script puede leer.[^sdk-agent-loop] Un límite que debe cumplirse va en el programa, porque una instrucción del prompt puede no seguirse.',
          en: 'Claude Code counts the turns and the estimated spend, and ends the run when it reaches either cap.[^cc-cli-reference] The JSON result carries a different error for each cap, which the script can read.[^sdk-agent-loop] A limit that has to hold belongs in the program, because an instruction in the prompt may not be followed.',
        },
      },
      {
        id: 'turns-and-cost-check',
        correct: false,
        text: {
          es: '`--max-turns` en el comando, y un paso final que marque el trabajo como fallido si costó mucho',
          en: '`--max-turns` in the command, and a final step that marks the job as failed if it cost a lot',
        },
        why: {
          es: 'El gasto quedaría sin tope: un turno puede costar poco o mucho, y el paso final lo mide cuando el dinero ya se gastó. `--max-turns` sí termina la ejecución con un error que el script puede leer.[^sdk-agent-loop] Falta sumarle un tope de dinero que también aplique Claude Code.',
          en: 'Spend would have no cap: a turn can cost a little or a lot, and the final step measures it once the money is gone. `--max-turns` does end the run with an error that the script can read.[^sdk-agent-loop] It still needs a cap on money that Claude Code applies too.',
        },
      },
    ],
  },
  {
    id: 'exam-findings-script-breaks',
    type: 'single',
    task: '3.6',
    lesson: 'claude-code-in-ci',
    scenario: 'studio-pipeline',
    prompt: {
      es: 'Un script de Taller Nube toma la respuesta de `claude -p` y publica cada hallazgo de la revisión como comentario en su línea. El prompt pide «responda solo con JSON: archivo, línea y mensaje». En 11 de las últimas 140 pull requests el script falló: a veces había una frase antes del JSON y a veces a un hallazgo le faltaba la línea. ¿Qué cambio corrige la causa?',
      en: 'A script at Taller Nube takes the response from `claude -p` and posts each review finding as a comment on its line. The prompt says “respond only with JSON: file, line and message”. In 11 of the last 140 pull requests the script failed: sometimes there was a sentence before the JSON, and sometimes a finding had no line. Which change fixes the cause?',
    },
    options: [
      {
        id: 'json-with-schema',
        correct: true,
        text: {
          es: 'Usar `--output-format json` con `--json-schema` y leer los hallazgos en `structured_output`',
          en: 'Use `--output-format json` with `--json-schema` and read the findings in `structured_output`',
        },
        why: {
          es: 'Claude Code comprueba la respuesta contra el esquema y la entrega en un campo propio, aparte del texto.[^cc-headless] Si el esquema marca la línea como obligatoria, un hallazgo sin ella no pasa la validación. Revise que el campo exista antes de publicar, y recuerde que un esquema asegura la forma del hallazgo y no que sea cierto.',
          en: 'Claude Code checks the response against the schema and delivers it in a field of its own, apart from the text.[^cc-headless] If the schema marks the line as required, a finding without one fails validation. Check that the field is present before posting, and remember that a schema guarantees the shape of a finding, not that it is true.',
        },
      },
      {
        id: 'json-output-alone',
        correct: false,
        text: {
          es: 'Usar `--output-format json` y sacar los hallazgos del texto que llega en el campo `result`',
          en: 'Use `--output-format json` and take the findings from the text that comes in the `result` field',
        },
        why: {
          es: 'Con esa opción sola, `result` sigue siendo el texto libre de Claude, y la frase de más o la línea ausente llegarían igual.[^cc-headless] Sirve para leer datos de la ejecución, como el costo o el identificador de la sesión. A los hallazgos les falta un esquema que fije sus campos.',
          en: 'With that flag alone, `result` is still Claude’s free text, and the extra sentence or the missing line would arrive just the same.[^cc-headless] It is useful for reading data about the run, such as its cost or the session id. The findings still need a schema that sets their fields.',
        },
      },
      {
        id: 'examples-of-json',
        correct: false,
        text: {
          es: 'Poner en el prompt tres ejemplos del JSON exacto y prohibir cualquier texto fuera de él',
          en: 'Put three examples of the exact JSON in the prompt and forbid any text outside of it',
        },
        why: {
          es: 'Los ejemplos quizá reduzcan los fallos, pero nada comprobaría la respuesta antes de que llegue al script. Son buenos para enseñar qué merece un hallazgo y cómo redactarlo. Cuando otro programa lee el resultado, la forma se asegura con un esquema.',
          en: 'Examples might reduce the failures, but nothing would check the response before it reaches the script. They are good for teaching what deserves a finding and how to word it. When another program reads the result, a schema is what secures its shape.',
        },
      },
      {
        id: 'regex-and-rerun',
        correct: false,
        text: {
          es: 'Buscar el JSON con una expresión regular y repetir la revisión cuando falte algún campo',
          en: 'Find the JSON with a regular expression and run the review again when a field is missing',
        },
        why: {
          es: 'Cada repetición pagaría otra revisión completa, que puede fallar de la misma manera. El script tendría además que adivinar dónde empieza y termina el JSON. Con un esquema, Claude Code compara la respuesta y le pide al modelo corregirla si no coincide.[^sdk-structured-outputs]',
          en: 'Each repeat would pay for another full review, which can fail in the same way. The script would also have to guess where the JSON starts and ends. With a schema, Claude Code compares the response and asks the model to correct it if it doesn’t match.[^sdk-structured-outputs]',
        },
      },
    ],
  },
  {
    id: 'exam-same-comment-five-times',
    type: 'single',
    task: '3.6',
    lesson: 'claude-code-in-ci',
    scenario: 'studio-pipeline',
    prompt: {
      es: 'En Taller Nube, cada vez que alguien sube cambios (push), Claude Code revisa la pull request completa en una sesión nueva que recibe el código y nada más. Una pull request acumuló cinco veces el mismo aviso, redactado cada vez de otra manera, y su autor dejó de leer los comentarios. Entonces el equipo probó revisar solo el último commit, y la revisión dejó de mencionar un error que seguía sin corregir. ¿Qué conviene cambiar?',
      en: 'At Taller Nube, each time someone pushes changes, Claude Code reviews the whole pull request in a new session that receives the code and nothing else. One pull request collected the same warning five times, worded differently each time, and its author stopped reading the comments. The team then tried reviewing only the last commit, and the review stopped mentioning a bug that was still there. What should they change?',
    },
    options: [
      {
        id: 'delete-matching-text',
        correct: false,
        text: {
          es: 'Borrar con un script los comentarios cuyo texto coincida con el de uno ya publicado',
          en: 'Use a script to delete comments whose text matches one that has already been posted',
        },
        why: {
          es: 'Los avisos repetidos tenían palabras distintas, así que una comparación de textos los dejaría pasar. Saber si dos comentarios señalan el mismo problema exige entender el código. Eso puede hacerlo Claude si recibe los comentarios anteriores.',
          en: 'The repeated warnings used different words, so a comparison of texts would let them through. Knowing whether two comments point to the same problem takes an understanding of the code. Claude can do that if it receives the earlier comments.',
        },
      },
      {
        id: 'review-once',
        correct: false,
        text: {
          es: 'Revisar una vez, al abrir la pull request, y dejar los cambios siguientes a una persona',
          en: 'Review once, when the pull request is opened, and leave the later changes to a person',
        },
        why: {
          es: 'Los errores que entren con los cambios siguientes quedarían sin revisión automática, y Claude no comprobaría si se corrigieron los primeros. Se acabarían las repeticiones a cambio de perder cobertura. Una sola revisión basta cuando la pull request ya no va a cambiar.',
          en: 'Bugs that come in with later changes would get no automated review, and Claude wouldn’t check whether the first ones were fixed. The repeats would stop at the price of coverage. A single review is enough when the pull request is not going to change again.',
        },
      },
      {
        id: 'ask-not-to-repeat',
        correct: false,
        text: {
          es: 'Indicar en el prompt que sea breve y que no publique avisos que puedan estar repetidos',
          en: 'Tell it in the prompt to be brief and not to post warnings that might be repeats',
        },
        why: {
          es: 'Claude no puede saber qué está repetido, porque cada sesión recibe el código sin los comentarios anteriores. La instrucción lo llevaría a adivinar, y podría callar hallazgos nuevos. Pedir que no repita funciona cuando se le muestra lo que ya se dijo.',
          en: 'Claude can’t know what is a repeat, because each session receives the code without the earlier comments. The instruction would make it guess, and it could hold back new findings. Asking it not to repeat works when it is shown what has already been said.',
        },
      },
      {
        id: 'pass-earlier-findings',
        correct: true,
        text: {
          es: 'Incluir los hallazgos anteriores y pedir los nuevos y los que sigan sin corregir',
          en: 'Include the earlier findings, and ask for new ones and those that are still not fixed',
        },
        why: {
          es: 'Con los hallazgos anteriores a la vista, la sesión nueva distingue lo que ya se dijo, lo que se corrigió y lo que sigue pendiente.[^ccar-f-guide] Pida que marque cada uno como nuevo o pendiente, para no abrir otro comentario sobre lo mismo. Una sesión nueva no recuerda la anterior, así que dele lo que necesita saber.',
          en: 'With the earlier findings at hand, the new session can tell what has been said, what was fixed and what is still open.[^ccar-f-guide] Ask it to mark each one as new or still open, to avoid opening another comment about the same thing. A new session doesn’t remember the last one, so give it what it needs to know.',
        },
      },
    ],
  },
  {
    id: 'exam-review-rules-leak',
    type: 'single',
    task: '3.6',
    lesson: 'claude-code-in-ci',
    scenario: 'studio-pipeline',
    prompt: {
      es: 'Taller Nube escribió en el `CLAUDE.md` de la raíz cuarenta líneas sobre cómo revisar: qué es grave, qué carpetas omitir y cuántos comentarios menores admitir. Las revisiones que hace `/code-review` en la integración continua (CI) mejoraron. Pero ahora, cuando alguien programa, Claude también califica la gravedad de cada función que escribe. El equipo quiere esas líneas en el repositorio, aplicadas a las revisiones y sin alterar nada más de cómo trabaja Claude Code. ¿Dónde conviene ponerlas?',
      en: 'In the root `CLAUDE.md`, Taller Nube wrote forty lines about how to review: what is serious, which folders to skip and how many minor comments to allow. The reviews by `/code-review` in continuous integration (CI) got better. But now, when someone is writing code, Claude also rates the severity of each function it writes. The team wants those lines in the repository, applied to reviews, without altering anything else about how Claude Code works. Where should they go?',
    },
    options: [
      {
        id: 'rules-file',
        correct: false,
        text: {
          es: 'En `.claude/rules/review.md`, como una regla del proyecto sin el campo `paths`',
          en: 'In `.claude/rules/review.md`, as a project rule without the `paths` field',
        },
        why: {
          es: 'Una regla sin `paths` se carga en todas las sesiones, igual que `CLAUDE.md`, y las líneas seguirían presentes al programar.[^cc-memory] Con `paths` dependería de qué archivos se tocan, y el equipo quiere separar por tarea. Esos archivos sirven para las convenciones de una parte del código.',
          en: 'A rule without `paths` loads in every session, just like `CLAUDE.md`, so the lines would still be there when someone writes code.[^cc-memory] With `paths` it would depend on which files are touched, and the team wants to separate by task. Those files are for the conventions of one part of the code.',
        },
      },
      {
        id: 'review-md',
        correct: true,
        text: {
          es: 'En un archivo `REVIEW.md` en la raíz del repositorio, integrado en la rama principal',
          en: 'In a `REVIEW.md` file at the root of the repository, merged into the main branch',
        },
        why: {
          es: '`REVIEW.md` guarda las instrucciones que se aplican a las revisiones de código y a ninguna otra tarea.[^cc-code-review-customize] `/code-review` lo lee de la rama principal, por eso hay que integrarlo (merge) antes.[^cc-code-review-local] En `CLAUDE.md` queda lo que hace falta en cualquier tarea, como las convenciones del proyecto.',
          en: '`REVIEW.md` holds the instructions that apply to code reviews and to no other task.[^cc-code-review-customize] `/code-review` reads it from the default branch, which is why it has to be merged first.[^cc-code-review-local] `CLAUDE.md` keeps what any task needs, such as the project’s conventions.',
        },
      },
      {
        id: 'heading-in-claude-md',
        correct: false,
        text: {
          es: 'En el mismo `CLAUDE.md`, bajo un título que diga «Al revisar una pull request»',
          en: 'In the same `CLAUDE.md`, under a heading that says “When reviewing a pull request”',
        },
        why: {
          es: 'El título no impide que las líneas se carguen: seguirían en el contexto de cada sesión, y Claude tendría que decidir cuándo aplicarlas.[^cc-memory] Un título ordena instrucciones que sí valen para todas las tareas.',
          en: 'The heading doesn’t stop the lines from loading: they would still be in the context of every session, and Claude would have to decide when they apply.[^cc-memory] A heading organizes instructions that do hold for every task.',
        },
      },
      {
        id: 'system-prompt-flag',
        correct: false,
        text: {
          es: 'En el archivo de la CI, pasadas al comando con la opción `--system-prompt`',
          en: 'In the CI configuration file, passed to the command with the `--system-prompt` flag',
        },
        why: {
          es: '`--system-prompt` reemplaza todas las instrucciones predeterminadas de Claude Code, entre ellas las que le dicen cómo usar sus herramientas.[^cc-cli-reference] La revisión ganaría cuarenta líneas y perdería esa base. Para agregar instrucciones a una ejecución existe `--append-system-prompt`, que conserva el resto.',
          en: '`--system-prompt` replaces all of Claude Code’s default instructions, including the ones that tell it how to use its tools.[^cc-cli-reference] The review would gain forty lines and lose that base. To add instructions to a run there is `--append-system-prompt`, which keeps the rest.',
        },
      },
    ],
  },
]
