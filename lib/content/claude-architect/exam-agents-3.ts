import type { ExamQuestion } from '@/lib/content/schema'

/** The practice exam's questions about dividing work, and sessions. */
export const WORK_AND_SESSION_QUESTIONS: ExamQuestion[] = [
  {
    id: 'exam-monday-buoy-bulletin',
    type: 'single',
    task: '1.6',
    lesson: 'breaking-down-work',
    scenario: 'ocean-research',
    prompt: {
      es: 'Cada lunes, el sistema del Observatorio Marea prepara un boletín con la temperatura que midieron doce boyas. Los cuatro pasos son los mismos todas las semanas: leer las mediciones, compararlas con las de la semana anterior, redactar el texto y cotejar sus cifras con las mediciones. Un agente coordinador decide qué hacer en cada ocasión, y en tres de los últimos diez boletines se saltó la comparación. La editora quiere que nada se redacte si la comparación falta o no incluye las doce boyas. ¿Qué diseño conviene más?',
      en: 'Every Monday, Observatorio Marea’s system prepares a bulletin on the temperature measured by twelve buoys. The four steps are the same every week: read the measurements, compare them with last week’s, write the text, and check its figures against the measurements. A coordinator agent decides what to do each time, and in three of the last ten bulletins it skipped the comparison. The editor wants nothing to be written if the comparison is missing or doesn’t cover all twelve buoys. Which design fits best?',
    },
    options: [
      {
        id: 'adaptive-plan',
        correct: false,
        text: {
          es: 'Un agente que escriba su propio plan cada lunes y lo ajuste con lo que encuentre',
          en: 'An agent that writes its own plan each Monday and adjusts it to what it finds',
        },
        why: {
          es: 'Un plan que se adapta sirve cuando nadie puede prever los pasos, por ejemplo para averiguar por qué una boya dejó de transmitir. Aquí los cuatro se conocen, y por dejar que un agente los elija se perdió la comparación tres veces.',
          en: 'A plan that adapts is for work whose steps nobody can foresee, such as finding out why a buoy stopped transmitting. Here the four steps are known, and letting an agent choose them is how the comparison got lost three times.',
        },
      },
      {
        id: 'chain-with-check',
        correct: true,
        text: {
          es: 'Una cadena fija de cuatro llamadas, con código que compruebe cada resultado',
          en: 'A fixed chain of four calls, with code that checks the result of each one',
        },
        why: {
          es: 'Los pasos se conocen de antemano y no cambian, y para eso sirve encadenar prompts (prompt chaining): cada llamada trabaja con el resultado de la anterior, y el código puede comprobarlo antes de seguir.[^eng-building-agents] La comparación ya no depende de lo que decida un agente, y si falta o está incompleta, la redacción no empieza. Si los pasos dependieran de lo que se va encontrando, convendría que el agente los decidiera.',
          en: 'The steps are known in advance and don’t change, which is what prompt chaining is for: each call works on the previous one’s result, and code can check it before going on.[^eng-building-agents] The comparison no longer depends on what an agent decides, and if it is missing or incomplete, the writing doesn’t start. If the steps depended on what turns up along the way, it would be better to let the agent decide them.',
        },
      },
      {
        id: 'four-in-parallel',
        correct: false,
        text: {
          es: 'Cuatro subagentes en paralelo, uno para cada paso, y un quinto que reúna sus resultados',
          en: 'Four subagents in parallel, one for each step, and a fifth that joins their results',
        },
        why: {
          es: 'El trabajo en paralelo necesita partes que no dependan unas de otras, y aquí cada paso usa el resultado del anterior. Quien redacta empezaría sin la comparación, y quien coteja no tendría ningún texto. Serviría para leer las doce boyas a la vez dentro del primer paso.',
          en: 'Parallel work needs parts that don’t depend on one another, and here each step uses the result of the one before. The writer would start without the comparison, and the checker would have no text. It could work for reading the twelve buoys at once, inside the first step.',
        },
      },
      {
        id: 'firmer-coordinator',
        correct: false,
        text: {
          es: 'El mismo coordinador, con una instrucción más firme de seguir los cuatro pasos en orden',
          en: 'The same coordinator, with a firmer instruction to follow the four steps in order',
        },
        why: {
          es: 'La instrucción podría reducir los olvidos, pero el coordinador seguiría decidiendo en cada boletín y podría saltarse el paso otra vez. Nada fuera del modelo detendría la redacción cuando faltara la comparación, y eso es lo que pide la editora.',
          en: 'The instruction might make it happen less often, but the coordinator would still decide on each bulletin and could skip the step again. Nothing outside the model would stop the writing when the comparison is missing, and that is what the editor asks for.',
        },
      },
    ],
  },
  {
    id: 'exam-sheets-and-balances',
    type: 'single',
    task: '1.6',
    lesson: 'breaking-down-work',
    scenario: 'old-system-tools',
    prompt: {
      es: 'El agente de la Cooperativa Andes tiene dos trabajos. El primero es hacer la ficha de cada pantalla del sistema: en las 60, debe listar sus campos, buscar dónde se guarda cada uno y llenar la misma tabla. El segundo es averiguar por qué el saldo de algunos créditos no cuadra. En los últimos cuatro casos, la causa estuvo cada vez en un lugar distinto, y cada pista llevó a un archivo que nadie esperaba. ¿Cómo conviene decidir los pasos de cada trabajo?',
      en: 'The agent at Cooperativa Andes has two jobs. The first is to make a data sheet for each screen of the system: for all 60, it has to list the fields, find where each one is saved and fill in the same table. The second is to find out why some loan balances don’t add up. In the last four cases, the cause was in a different place each time, and each clue led to a file that nobody expected. How should the steps of each job be decided?',
    },
    options: [
      {
        id: 'route-of-known-places',
        correct: false,
        text: {
          es: 'En los dos, una cadena fija, que en los saldos recorra los cuatro lugares conocidos',
          en: 'For both, a fixed chain, which for the balances visits the four known places',
        },
        why: {
          es: 'La causa estuvo en cuatro lugares distintos en cuatro casos, así que la próxima bien puede estar en un quinto. La cadena revisaría los cuatro y entregaría su informe sin haberla visto. Si se agrega un lugar después de cada caso, el recorrido va siempre un caso atrás.',
          en: 'The cause was in four different places in four cases, so the next one may well be in a fifth. The chain would check the four and deliver its report without having seen it. If a place is added after each case, the route is always one case behind.',
        },
      },
      {
        id: 'both-open',
        correct: false,
        text: {
          es: 'En los dos, pasos según lo que vaya apareciendo, porque exploran el mismo código',
          en: 'For both, steps based on what turns up, because they explore the same code',
        },
        why: {
          es: 'El código es el mismo, pero en las fichas los tres pasos valen para las 60 pantallas y no queda nada por decidir. Un agente que los elige cada vez puede saltarse uno o llenar la tabla de otra manera. Además, gasta tokens en planear lo que ya se sabe.',
          en: 'The code is the same, but for the sheets the three steps hold for all 60 screens, and there is nothing left to decide. An agent that chooses them each time can skip one or fill in the table another way. It also spends tokens on planning what is already known.',
        },
      },
      {
        id: 'chain-and-open',
        correct: true,
        text: {
          es: 'En las fichas, una cadena fija; en los saldos, pasos según lo que vaya apareciendo',
          en: 'For the sheets, a fixed chain; for the balances, steps based on what turns up',
        },
        why: {
          es: 'En las fichas los pasos se conocen antes de empezar, y en los saldos cada hallazgo decide el siguiente. Una cadena fija (prompt chaining) hace las 60 fichas de la misma manera y permite comprobar cada paso. Una investigación abierta se divide sobre la marcha (dynamic decomposition), porque nadie sabe adónde llevan las pistas.[^ccar-f-guide] Para distinguirlas, pregúntese si alguien podría escribir hoy la lista de pasos.',
          en: 'For the sheets, the steps are known before starting, and for the balances each finding decides the next one. A fixed chain (prompt chaining) makes all 60 sheets the same way and lets you check each step. An open-ended investigation is divided along the way (dynamic decomposition), because nobody knows where the clues lead.[^ccar-f-guide] To tell them apart, ask yourself whether somebody could write the list of steps today.',
        },
      },
      {
        id: 'four-at-once',
        correct: false,
        text: {
          es: 'En las fichas, una cadena fija; en los saldos, cuatro agentes a la vez, uno por lugar',
          en: 'For the sheets, a fixed chain; for the balances, four agents at once, one per place',
        },
        why: {
          es: 'Los cuatro agentes saldrían sin ninguna pista y mirarían solo donde ya se encontró algo. En los saldos cada pista señala el archivo siguiente, de modo que un paso depende del anterior. Varios agentes a la vez convienen cuando las partes se conocen de antemano y son independientes.[^eng-building-agents]',
          en: 'The four agents would start without a single clue and look only where something was found before. For the balances, each clue points to the next file, so one step depends on the one before. Several agents at once fit when the parts are known in advance and independent.[^eng-building-agents]',
        },
      },
    ],
  },
  {
    id: 'exam-untested-loan-code',
    type: 'single',
    task: '1.6',
    lesson: 'breaking-down-work',
    scenario: 'old-system-tools',
    prompt: {
      es: 'El equipo de la Cooperativa Andes le pidió a su agente que agregara pruebas a todo el sistema de créditos, que tiene 2,300 archivos y casi ninguna prueba. El agente empezó por la primera carpeta en orden alfabético. Una semana después hay 160 pruebas de formatos de fecha y ninguna del cálculo de intereses, donde ocurrieron los últimos cuatro fallos graves. Quedan tres semanas, que no alcanzan para cubrirlo todo ni con varios agentes a la vez, y nadie sabe con certeza qué módulos dependen de cuáles. ¿Cómo debe seguir el agente?',
      en: 'The team at Cooperativa Andes asked its agent to add tests to the whole loan system, which has 2,300 files and almost no tests. The agent started with the first folder in alphabetical order. A week later there are 160 tests for date formats and none for the interest calculation, where the last four serious failures happened. The three weeks left aren’t enough to cover everything, even with several agents at once, and nobody knows for sure which modules depend on which. How should the agent continue?',
    },
    options: [
      {
        id: 'map-then-rank',
        correct: true,
        text: {
          es: 'Hacer un mapa de los módulos, empezar por los de más riesgo e ir ajustando el orden',
          en: 'Map the modules, start with the riskiest ones and adjust the order as it goes',
        },
        why: {
          es: 'Con un encargo tan abierto, primero hay que saber qué partes hay y cuáles importan más, y de ahí sale un plan con prioridades.[^ccar-f-guide] El plan se ajusta porque, al escribir las pruebas, aparecen dependencias que nadie conocía. Si el tiempo se acaba, lo que queda sin pruebas es lo que menos importa.',
          en: 'With a task this open, the agent first has to know what parts there are and which ones matter most, and a prioritized plan comes out of that.[^ccar-f-guide] The plan gets adjusted because writing the tests uncovers dependencies nobody knew about. If time runs out, what stays untested is what matters least.',
        },
      },
      {
        id: 'full-plan-first',
        correct: false,
        text: {
          es: 'Redactar primero el plan de pruebas de los 2,300 archivos y después seguirlo en orden',
          en: 'Write the full test plan for all 2,300 files first, and then follow it in order',
        },
        why: {
          es: 'Un plan completo hecho hoy supone que ya se sabe qué depende de qué, y aquí nadie lo sabe. Se irían días en planear pruebas que no se van a escribir, y la primera dependencia inesperada obligaría a rehacerlo. Conviene cuando las partes y su orden se conocen desde el principio.',
          en: 'A complete plan made now assumes somebody knows what depends on what, and here nobody does. Days would go into planning tests that won’t get written, and the first unexpected dependency would mean redoing it. It makes sense when the parts and their order are known from the start.',
        },
      },
      {
        id: 'split-the-folders',
        correct: false,
        text: {
          es: 'Repartir las carpetas que faltan entre diez subagentes que trabajen en paralelo',
          en: 'Split the remaining folders among ten subagents that work in parallel',
        },
        why: {
          es: 'Iría más rápido con el mismo problema: los formatos de fecha recibirían tanto esfuerzo como el cálculo de intereses, y el tiempo seguiría sin alcanzar. Los subagentes ayudan después, cuando el mapa dice qué partes importan y cuáles se pueden probar por separado.',
          en: 'It would go faster with the same problem: date formats would get as much effort as the interest calculation, and there still wouldn’t be enough time. Subagents help later, once the map says which parts matter and which ones can be tested separately.',
        },
      },
      {
        id: 'shortest-first',
        correct: false,
        text: {
          es: 'Seguir con los archivos más cortos, para que pronto haya más archivos con pruebas',
          en: 'Continue with the shortest files, so that more of them have tests soon',
        },
        why: {
          es: 'Habría más archivos con pruebas y el mismo riesgo, porque los fallos graves vinieron del cálculo de intereses. El tamaño de un archivo no dice cuántos otros dependen de él ni qué pasa si falla.',
          en: 'More files would have tests and the risk would stay the same, because the serious failures came from the interest calculation. The size of a file doesn’t say how many others depend on it or what happens if it fails.',
        },
      },
    ],
  },
  {
    id: 'exam-verdict-in-one-prompt',
    type: 'single',
    task: '1.6',
    lesson: 'breaking-down-work',
    scenario: 'studio-pipeline',
    prompt: {
      es: 'En cada pull request, la revisión automática de Taller Nube comprueba las mismas tres cosas: la seguridad, el rendimiento y las traducciones. Después escribe un veredicto, que ordena los hallazgos de las tres por gravedad y dice si el cambio se puede integrar (merge). Hoy un solo prompt pide las cuatro partes. En las últimas 40 pull requests, la seguridad quedó bien revisada, las traducciones recibieron una sola línea y nueve veredictos contradijeron un hallazgo del mismo comentario. ¿Cómo conviene dividir el trabajo?',
      en: 'On every pull request, Taller Nube’s automated review checks the same three things: security, performance and translations. Then it writes a verdict, which puts the findings from all three in order of severity and says whether the change can be merged. Today a single prompt asks for all four parts. In the last 40 pull requests, security was reviewed well, translations got a single line, and nine verdicts contradicted a finding in the same comment. How should the work be divided?',
    },
    options: [
      {
        id: 'three-verdicts',
        correct: false,
        text: {
          es: 'Una llamada por comprobación, cada una con su propio veredicto sobre el cambio',
          en: 'One call for each check, each one with its own verdict on the whole change',
        },
        why: {
          es: 'Los tres veredictos pueden no coincidir, y ninguno ordena los hallazgos de las tres comprobaciones. La de seguridad diría que se puede integrar, la de traducciones que no, y una persona tendría que decidir. Cada comprobación saldría mejor, pero faltaría el paso que las reúne.',
          en: 'The three verdicts may not agree, and none of them puts the findings of all three checks in order. Security would say the change can be merged, translations would say it can’t, and a person would have to decide. Each check would come out better, but the step that brings them together would be missing.',
        },
      },
      {
        id: 'all-at-once',
        correct: false,
        text: {
          es: 'Una llamada por comprobación y otra para el veredicto, las cuatro al mismo tiempo',
          en: 'One call for each check and another for the verdict, all four at the same time',
        },
        why: {
          es: 'El veredicto saldría sin haber visto ningún hallazgo, y volvería a contradecirlos. Solo pueden ir a la vez los pasos que no necesitan el resultado de otro, como las tres comprobaciones.',
          en: 'The verdict would come out without having seen a single finding, and it would contradict them again. Only steps that don’t need another step’s result can run at the same time, such as the three checks.',
        },
      },
      {
        id: 'numbered-prompt',
        correct: false,
        text: {
          es: 'Una sola llamada, con las tres comprobaciones numeradas y el veredicto al final',
          en: 'A single call, with the three checks numbered and the verdict at the very end',
        },
        why: {
          es: 'La misma llamada seguiría repartiendo su atención entre cuatro tareas, y los números no le dan más a las traducciones. Numerar ayuda cuando una parte se olvida. Aquí las cuatro aparecen siempre, y lo que falta es trabajo en algunas de ellas.',
          en: 'The same call would still spread its attention over four tasks, and the numbers don’t give translations any more of it. Numbering helps when a part gets forgotten. Here all four always appear, and what is missing is work on some of them.',
        },
      },
      {
        id: 'checks-then-verdict',
        correct: true,
        text: {
          es: 'Una llamada por comprobación y luego otra que las use para escribir el veredicto',
          en: 'One call for each check, and then one that uses them to write the verdict',
        },
        why: {
          es: 'Cada comprobación recibe toda la atención de una llamada, y el veredicto se escribe cuando los hallazgos ya existen. Los pasos son los mismos en cada pull request, y por eso conviene encadenar llamadas (prompt chaining), de modo que cada paso trabaje con lo que entregó el anterior.[^ccar-f-guide] Las tres comprobaciones no dependen entre sí y pueden hacerse a la vez.[^eng-building-agents] El veredicto tiene que esperarlas.',
          en: 'Each check gets the full attention of one call, and the verdict is written once the findings exist. The steps are the same on every pull request, so it makes sense to chain calls (prompt chaining), with each step working on what the one before delivered.[^ccar-f-guide] The three checks don’t depend on one another and can be done at the same time.[^eng-building-agents] The verdict has to wait for them.',
        },
      },
    ],
  },
  {
    id: 'exam-renamed-seat-price',
    type: 'single',
    task: '1.7',
    lesson: 'resuming-and-forking',
    scenario: 'bus-company-code',
    prompt: {
      es: 'El jueves, Claude Code leyó 40 archivos de Ruta Norte y preparó un plan para cobrar un precio distinto por los asientos de ventanilla. El viernes se integró un cambio (merge) en dos de esos archivos: `seatPrice()` pasó a llamarse `quoteSeat()` y ahora pide también la fecha. El lunes, un programador retoma la sesión del jueves, y Claude propone código que llama a `seatPrice()`. Los otros 38 archivos siguen igual, y el plan depende de detalles de muchos de ellos. ¿Qué debe hacer el programador?',
      en: 'On Thursday, Claude Code read 40 of Ruta Norte’s files and prepared a plan to charge a different price for window seats. On Friday a change to two of those files was merged: `seatPrice()` is now called `quoteSeat()` and also asks for the date. On Monday, a developer resumes Thursday’s session, and Claude proposes code that calls `seatPrice()`. The other 38 files are the same, and the plan depends on details from many of them. What should the developer do?',
    },
    options: [
      {
        id: 'name-the-two-files',
        correct: true,
        text: {
          es: 'Decirle a Claude qué archivos cambiaron, para que los relea y corrija el plan',
          en: 'Tell Claude which files changed, so that it rereads them and fixes the plan',
        },
        why: {
          es: 'Al retomar una sesión vuelve lo que Claude había leído, tal como estaba el jueves.[^cc-sessions] Casi todo sigue siendo cierto, así que basta con señalar lo que cambió: Claude relee dos archivos y conserva lo que sabe de los otros 38.[^ccar-f-guide] Si hubieran cambiado casi todos, convendría una sesión nueva con un resumen.',
          en: 'Resuming a session brings back what Claude had read, as it was on Thursday.[^cc-sessions] Almost all of it is still true, so pointing out what changed is enough: Claude rereads two files and keeps what it knows about the other 38.[^ccar-f-guide] If almost all of them had changed, a new session with a summary would be better.',
        },
      },
      {
        id: 'plan-as-summary',
        correct: false,
        text: {
          es: 'Empezar otra sesión y darle como resumen el plan que preparó el jueves',
          en: 'Start another session and give it the plan from Thursday as a summary',
        },
        why: {
          es: 'El plan es anterior al cambio del viernes y cuenta con `seatPrice()`, así que la sesión nueva empezaría con el mismo error. También perdería los detalles de los 38 archivos que siguen igual. Un resumen ayuda cuando lleva lo que todavía es cierto.',
          en: 'The plan is older than Friday’s change and counts on `seatPrice()`, so the new session would start with the same mistake. It would also lose the details of the 38 files that are the same. A summary helps when it carries what is still true.',
        },
      },
      {
        id: 'rename-by-hand',
        correct: false,
        text: {
          es: 'Cambiar `seatPrice()` por `quoteSeat()` en el código propuesto y seguir adelante',
          en: 'Replace `seatPrice()` with `quoteSeat()` in the proposed code and carry on',
        },
        why: {
          es: 'Corrige el nombre, pero la sesión sigue con la versión del jueves de los dos archivos. `quoteSeat()` pide además la fecha, así que la llamada fallaría, y Claude escribiría el resto del código a partir de lo viejo.',
          en: 'It fixes the name, but the session still has Thursday’s version of both files. `quoteSeat()` also needs the date, so the call would fail, and Claude would write the rest of the code from the old version.',
        },
      },
      {
        id: 'read-all-again',
        correct: false,
        text: {
          es: 'Empezar otra sesión y pedirle que lea los 40 archivos y haga el plan de nuevo',
          en: 'Start another session and ask it to read all 40 files and redo the plan',
        },
        why: {
          es: 'Llegaría a un plan correcto después de repetir 38 lecturas que todavía servían. Explorar todo otra vez tiene sentido cuando cambió la mayor parte de lo leído, o cuando nadie sabe qué cambió.',
          en: 'It would reach a correct plan after repeating 38 reads that were still good. Exploring everything again makes sense when most of what was read has changed, or when nobody knows what changed.',
        },
      },
    ],
  },
  {
    id: 'exam-two-open-investigations',
    type: 'single',
    task: '1.7',
    lesson: 'resuming-and-forking',
    scenario: 'bus-company-code',
    prompt: {
      es: 'Una programadora de Ruta Norte tiene dos investigaciones largas en el mismo repositorio: por qué algunos pagos se cobran dos veces y por qué es lenta la búsqueda de horarios. Las alterna durante la semana, cada una en su sesión de Claude Code. Hoy quiso seguir con los pagos y ejecutó `claude --continue`, pero se abrió la conversación de los horarios, que había usado ayer. Quiere volver a cualquiera de las dos con los mensajes y los archivos que Claude ya leyó. ¿Qué le conviene hacer?',
      en: 'A developer at Ruta Norte has two long investigations in the same repository: why some payments are charged twice, and why the timetable search is slow. She switches between them during the week, each in its own Claude Code session. Today she wanted to go on with the payments and ran `claude --continue`, but it opened the timetable conversation, which she had used yesterday. She wants to return to either one with the messages and the files Claude has already read. What should she do?',
    },
    options: [
      {
        id: 'one-shared-session',
        correct: false,
        text: {
          es: 'Llevar las dos investigaciones en una sesión y volver con `claude --continue`',
          en: 'Keep both investigations in one session and return with `claude --continue`',
        },
        why: {
          es: '`--continue` abriría esa sesión, pero con los dos temas mezclados. Cada pregunta sobre los pagos cargaría también los archivos y las pistas de los horarios, que ocupan contexto y pueden terminar en la respuesta.',
          en: '`--continue` would open that session, but with the two topics mixed together. Every question about payments would also carry the files and clues about timetables, which take up context and can end up in the answer.',
        },
      },
      {
        id: 'fork-the-latest',
        correct: false,
        text: {
          es: 'Abrir con `claude --continue` y bifurcar (fork) la sesión antes de preguntar',
          en: 'Open with `claude --continue` and fork the session before asking anything',
        },
        why: {
          es: 'La bifurcación empieza con una copia de la sesión de la que sale, y esa es la de los horarios. Bifurcar sirve para probar dos caminos desde un mismo análisis; aquí hace falta volver a otra conversación.',
          en: 'A fork starts with a copy of the session it comes from, and that one is about timetables. Forking is for trying two paths from the same analysis; here she needs to get back to another conversation.',
        },
      },
      {
        id: 'resume-by-name',
        correct: true,
        text: {
          es: 'Ponerle un nombre a cada sesión y volver con `claude --resume` y ese nombre',
          en: 'Give each session a name and return with `claude --resume` and that name',
        },
        why: {
          es: '`--continue` abre la sesión más reciente de la carpeta, y `--resume` con un nombre abre la que usted pide.[^cc-sessions] Cuando alguien alterna varias investigaciones, la más reciente puede ser la otra. Al retomarla, vuelven los mensajes y lo que Claude había leído.',
          en: '`--continue` opens the most recent session in the folder, and `--resume` with a name opens the one you ask for.[^cc-sessions] When someone switches between investigations, the most recent one may be the other. Resuming brings back the messages and what Claude had read.',
        },
      },
      {
        id: 'notes-for-everyone',
        correct: false,
        text: {
          es: 'Anotar los hallazgos en el `CLAUDE.md` del proyecto y abrir una sesión por día',
          en: 'Write the findings in the project’s `CLAUDE.md` and open one session per day',
        },
        why: {
          es: 'Cada sesión empezaría con esas notas, pero sin los mensajes ni los archivos leídos, que es lo que ella quiere conservar. Además, ese archivo se comparte con el equipo y se carga en todas las sesiones, así que cada persona recibiría dos investigaciones ajenas.[^cc-memory]',
          en: 'Each session would start with those notes, but without the messages or the files already read, which is what she wants to keep. That file is also shared with the team and loads in every session, so everyone would get two investigations that aren’t theirs.[^cc-memory]',
        },
      },
    ],
  },
  {
    id: 'exam-rewritten-collections-module',
    type: 'single',
    task: '1.7',
    lesson: 'resuming-and-forking',
    scenario: 'old-system-tools',
    prompt: {
      es: 'Hace tres semanas, el agente de la Cooperativa Andes leyó 70 archivos del módulo de cobranza. En esa misma sesión, contabilidad confirmó seis reglas que el código no explica y que siguen vigentes. La semana pasada, el equipo reescribió el módulo, y casi ninguno de esos archivos quedó igual. Hoy retomaron aquella sesión, y el agente mezcla funciones viejas y nuevas aunque ya le avisaron que el módulo cambió. ¿Cómo conviene seguir?',
      en: 'Three weeks ago, the agent at Cooperativa Andes read 70 files of the debt collection module. In that same session, accounting confirmed six rules that the code doesn’t explain and that still apply. Last week the team rewrote the module, and almost none of those files stayed the same. Today they resumed that session, and the agent mixes old functions with new ones even though it has been told that the module changed. What is the best way to go on?',
    },
    options: [
      {
        id: 'resume-with-list',
        correct: false,
        text: {
          es: 'Retomar la sesión con la lista de archivos cambiados, para que los lea otra vez',
          en: 'Resume the session with the list of changed files, so that it reads them again',
        },
        why: {
          es: 'Señalar los cambios funciona cuando son pocos. Aquí habría que releer casi los 70 archivos con las versiones viejas todavía en la conversación, y el agente ya está confundiendo unas con otras.',
          en: 'Pointing out the changes works when there are few. Here it would mean rereading nearly all 70 files with the old versions still in the conversation, and the agent is already confusing the two.',
        },
      },
      {
        id: 'start-from-zero',
        correct: false,
        text: {
          es: 'Empezar una sesión sin nada de la anterior, para que se base en el código actual',
          en: 'Start a session with nothing from the old one, so it relies on the current code',
        },
        why: {
          es: 'Desaparecerían las funciones viejas y también las seis reglas. El código no las explica, así que el agente tendría que adivinarlas o contabilidad tendría que confirmarlas otra vez.',
          en: 'The old functions would be gone, and so would the six rules. The code doesn’t explain them, so the agent would have to guess them or accounting would have to confirm them again.',
        },
      },
      {
        id: 'fork-old-session',
        correct: false,
        text: {
          es: 'Bifurcar (fork) aquella sesión y seguir en la copia, sin tocar la original',
          en: 'Fork that session and go on in the copy, leaving the original untouched',
        },
        why: {
          es: 'La copia empieza con el mismo historial.[^sdk-sessions] Traería los 70 archivos viejos, y el agente seguiría mezclando funciones. Bifurcar sirve para comparar dos caminos desde un análisis que todavía es válido.',
          en: 'The copy starts with the same history.[^sdk-sessions] It would bring the 70 old files along, and the agent would go on mixing functions. Forking is for comparing two paths from an analysis that is still valid.',
        },
      },
      {
        id: 'new-with-summary',
        correct: true,
        text: {
          es: 'Empezar una sesión con un resumen de las reglas y pedirle que lea el código actual',
          en: 'Start a session with a summary of the rules, and have it read the current code',
        },
        why: {
          es: 'Casi todo lo que el agente leyó hace tres semanas dejó de ser cierto, y al retomar aquella sesión vuelve tal como estaba.[^sdk-agent-loop] Un resumen estructurado lleva a la sesión nueva lo que sigue vigente, aquí las seis reglas, y deja atrás los resultados desactualizados (stale).[^ccar-f-guide] Retomar conviene cuando la mayor parte del contexto todavía vale.',
          en: 'Almost everything the agent read three weeks ago is no longer true, and resuming that session brings it back as it was.[^sdk-agent-loop] A structured summary carries what still applies, here the six rules, into the new session and leaves the stale results behind.[^ccar-f-guide] Resuming is the better choice when most of the context is still valid.',
        },
      },
    ],
  },
  {
    id: 'exam-two-interest-proposals',
    type: 'single',
    task: '1.7',
    lesson: 'resuming-and-forking',
    scenario: 'old-system-tools',
    prompt: {
      es: 'El agente de la Cooperativa Andes pasó dos horas leyendo 90 archivos para entender cómo se calculan los intereses, y la sesión terminó ahí. El equipo quiere comparar dos propuestas escritas: llevar ese cálculo a un servicio aparte o dejarlo en una biblioteca interna. En una comparación anterior las pidió una tras otra en la misma sesión, y la segunda repitió decisiones de la primera. Ahora quiere que las dos partan del mismo análisis, sin repetirlo, y seguir después con cada una por separado. ¿Qué conviene hacer?',
      en: 'The agent at Cooperativa Andes spent two hours reading 90 files to understand how interest is calculated, and the session ended there. The team wants to compare two written proposals: moving that calculation to a separate service, or keeping it in an internal library. In an earlier comparison it asked for them one after the other in the same session, and the second repeated decisions from the first. Now it wants both to start from the same analysis, without repeating it, and to go on with each one separately afterward. What should it do?',
    },
    options: [
      {
        id: 'two-fresh-sessions',
        correct: false,
        text: {
          es: 'Abrir dos sesiones nuevas y pedir en cada una el análisis y una propuesta',
          en: 'Open two new sessions and ask each one for the analysis and one proposal',
        },
        why: {
          es: 'Las propuestas serían independientes, pero las dos horas de análisis se pagarían dos veces. Además, cada sesión podría fijarse en cosas distintas, y ya no se sabría si las propuestas difieren por el diseño o por lo que entendió cada una.',
          en: 'The proposals would be independent, but the two hours of analysis would be paid for twice. Each session could also notice different things, and then nobody could tell whether the proposals differ because of the design or because of what each one understood.',
        },
      },
      {
        id: 'fork-per-proposal',
        correct: true,
        text: {
          es: 'Bifurcar la sesión del análisis con `fork_session`, una vez por propuesta',
          en: 'Fork the analysis session with `fork_session`, once for each proposal',
        },
        why: {
          es: 'Cada bifurcación (fork) es una sesión nueva que empieza con una copia del historial, y la original no cambia.[^sdk-sessions] Las dos propuestas parten de los mismos 90 archivos ya leídos y ninguna ve la otra. La copia es de la conversación: si las dos ramas editaran código, trabajarían sobre los mismos archivos del disco.',
          en: 'Each fork is a new session that starts with a copy of the history, and the original doesn’t change.[^sdk-sessions] Both proposals start from the same 90 files already read, and neither sees the other. What gets copied is the conversation: if the two branches edited code, they would be working on the same files on disk.',
        },
      },
      {
        id: 'tell-it-to-ignore',
        correct: false,
        text: {
          es: 'Pedir las dos en la sesión del análisis y que la segunda ignore la primera',
          en: 'Ask for both in the analysis session and have the second ignore the first',
        },
        why: {
          es: 'La primera propuesta seguiría en el historial que Claude lee al escribir la segunda. La instrucción puede reducir el parecido, pero no quita ese texto de la vista. Una sola sesión conviene cuando la segunda propuesta debe responder a la primera.',
          en: 'The first proposal would still be in the history that Claude reads while it writes the second. The instruction may reduce the resemblance, but it doesn’t take that text out of view. A single session is the better choice when the second proposal has to respond to the first.',
        },
      },
      {
        id: 'same-session-twice',
        correct: false,
        text: {
          es: 'Abrir el análisis con `resume` en dos procesos a la vez, uno por propuesta',
          en: 'Open the analysis with `resume` in two processes at once, one per proposal',
        },
        why: {
          es: 'Los dos procesos escribirían en el mismo historial, y al volver a esa sesión pueden faltar mensajes de uno de ellos.[^cc-sessions] Reutilizan el análisis, pero no dejan dos conversaciones separadas que el equipo pueda seguir después.',
          en: 'Both processes would write to the same history, and when the team returns to that session, messages from one of them can be missing.[^cc-sessions] They reuse the analysis, but they don’t leave two separate conversations to continue later.',
        },
      },
    ],
  },
]
