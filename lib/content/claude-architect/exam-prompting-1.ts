import type { ExamQuestion } from '@/lib/content/schema'

/** The practice exam's questions about criteria, examples and reviews. */
export const REVIEW_QUESTIONS: ExamQuestion[] = [
  {
    id: 'exam-muted-reviewer',
    type: 'single',
    task: '4.1',
    lesson: 'explicit-criteria',
    scenario: 'studio-pipeline',
    prompt: {
      es: 'En Taller Nube, Claude Code comenta la seguridad y la accesibilidad de cada pull request. En noviembre, el equipo corrigió lo que señalaban 44 de los 50 comentarios de seguridad y 8 de los 90 de accesibilidad. Los otros 82 de accesibilidad eran falsas alarmas (false positives). Casi todos los programadores han silenciado al revisor, y la semana pasada nadie leyó un aviso correcto sobre una clave expuesta. Reescribir las instrucciones de accesibilidad llevará tres semanas. ¿Qué conviene hacer primero?',
      en: 'At Taller Nube, Claude Code comments on the security and the accessibility of every pull request. In November, the team fixed what 44 of the 50 security comments pointed out, and 8 of the 90 about accessibility. The other 82 about accessibility were false positives. Almost every developer has muted the reviewer, and last week nobody read a correct warning about an exposed key. Rewriting the accessibility instructions will take three weeks. What should the team do first?',
    },
    options: [
      {
        id: 'security-first',
        correct: false,
        text: {
          es: 'Poner los comentarios de seguridad al principio de la lista y los de accesibilidad al final',
          en: 'Put the security comments at the top of the list and the accessibility ones at the bottom',
        },
        why: {
          es: 'Quien silenció al revisor no abre la lista, así que no verá el nuevo orden. Las 82 falsas alarmas seguirían ahí, y por ellas la gente dejó de leer. Ordenar por gravedad ayuda mientras el equipo todavía confía en los comentarios.',
          en: 'Someone who muted the reviewer doesn’t open the list, so they won’t see the new order. The 82 false positives would still be there, and they are why people stopped reading. Sorting by severity helps while the team still trusts the comments.',
        },
      },
      {
        id: 'more-certainty',
        correct: false,
        text: {
          es: 'Pedirle a Claude más certeza antes de comentar en cualquiera de las dos categorías',
          en: 'Ask Claude for more certainty before it comments in either of the two categories',
        },
        why: {
          es: 'La revisión de seguridad ya funciona bien, y este cambio podría callar avisos correctos. La de accesibilidad necesita criterios: pedir más certeza no le dice a Claude qué es un problema y qué no lo es.[^ccar-f-guide]',
          en: 'The security review already works well, and this change could silence correct warnings. The accessibility review needs criteria: asking for more certainty doesn’t tell Claude what is a problem and what isn’t.[^ccar-f-guide]',
        },
      },
      {
        id: 'turn-off',
        correct: true,
        text: {
          es: 'Suspender los comentarios de accesibilidad mientras se reescriben sus instrucciones',
          en: 'Turn off the accessibility comments while their instructions are being rewritten',
        },
        why: {
          es: 'Una categoría llena de falsas alarmas hace que la gente deje de confiar también en la que acierta, y por eso nadie leyó el aviso de la clave.[^ccar-f-guide] Al suspenderla se pierden unos pocos avisos útiles durante tres semanas, y casi todo lo que llega al equipo vuelve a ser correcto. La categoría vuelve cuando sus instrucciones nuevas funcionen.',
          en: 'A category full of false positives makes people stop trusting the accurate one too, which is why nobody read the warning about the key.[^ccar-f-guide] Turning it off loses a few useful warnings for three weeks, and almost everything that reaches the team is correct again. The category comes back when its new instructions work.',
        },
      },
      {
        id: 'must-answer',
        correct: false,
        text: {
          es: 'Exigir una respuesta a cada comentario antes de integrar (merge) la pull request',
          en: 'Require a reply to every comment before the pull request can be merged',
        },
        why: {
          es: 'Obligaría a contestar unas 80 falsas alarmas al mes, y la gente acabaría respondiendo sin leer. Una regla así tiene sentido cuando casi todos los comentarios merecen una respuesta.',
          en: 'It would force people to answer some 80 false positives a month, and they would end up replying without reading. A rule like this makes sense when almost every comment deserves a reply.',
        },
      },
    ],
  },
  {
    id: 'exam-payment-severity',
    type: 'single',
    task: '4.1',
    lesson: 'explicit-criteria',
    scenario: 'studio-pipeline',
    prompt: {
      es: 'La revisión automática de Taller Nube le pone una gravedad a cada hallazgo (finding): crítica, media o baja. Una crítica impide integrar (merge) la pull request. El mismo error, la falta de un `await` al guardar un pago, apareció en dos pull requests el mismo día. Claude lo marcó como crítico en una y como bajo en la otra. Las instrucciones dicen: «crítica: muy grave; media: grave; baja: poco importante». ¿Qué cambio haría más consistente la gravedad?',
      en: 'Taller Nube’s automated review gives each finding a severity: critical, medium or low. A critical one blocks the merge. The same mistake, a missing `await` when a payment is saved, turned up in two pull requests on the same day. Claude marked it critical in one and low in the other. The instructions say: “critical: very serious; medium: serious; low: not very important”. Which change would make the severity most consistent?',
    },
    options: [
      {
        id: 'define-levels',
        correct: true,
        text: {
          es: 'Definir cada nivel por sus consecuencias, con un fragmento de código de ejemplo',
          en: 'Define each level by its consequences, with a snippet of code as an example',
        },
        why: {
          es: '«Muy grave» no se puede comprobar, y cada revisión lo interpreta a su manera. Con «crítica: un pago se pierde o se cobra mal» y un `await` olvidado como ejemplo, Claude compara el código con algo concreto. La guía del examen pide niveles explícitos, cada uno con ejemplos de código.[^ccar-f-guide]',
          en: '“Very serious” can’t be checked, and each review reads it in its own way. With “critical: a payment is lost or charged wrong” and a forgotten `await` as an example, Claude compares the code with something concrete. The exam guide asks for explicit levels, each with code examples.[^ccar-f-guide]',
        },
      },
      {
        id: 'most-repeated',
        correct: false,
        text: {
          es: 'Revisar cada pull request tres veces y usar la gravedad que más se repita',
          en: 'Review each pull request three times and use the severity that comes up most',
        },
        why: {
          es: 'Las tres revisiones leerían las mismas palabras vagas, así que el resultado más repetido tampoco tendría una razón detrás. Costaría el triple, y el mismo error podría salir distinto en la siguiente pull request.',
          en: 'All three reviews would read the same vague words, so the most common result wouldn’t have a reason behind it either. It would cost three times as much, and the same mistake could still come out differently in the next pull request.',
        },
      },
      {
        id: 'score-to-level',
        correct: false,
        text: {
          es: 'Pedir una nota del 1 al 10 y convertirla en un nivel con una regla del script',
          en: 'Ask for a score from 1 to 10 and have a rule in the script turn it into a level',
        },
        why: {
          es: 'El script convertiría cada 7 en el mismo nivel, pero nadie ha dicho qué error merece un 7. La duda pasa de la palabra al número. Una nota sirve cuando cada valor tiene su propia definición.',
          en: 'The script would turn every 7 into the same level, but nobody has said which mistake deserves a 7. The doubt moves from the word to the number. A score works when each value has its own definition.',
        },
      },
      {
        id: 'justify-first',
        correct: false,
        text: {
          es: 'Pedir que Claude justifique el nivel en un párrafo antes de asignarlo',
          en: 'Ask Claude to justify the level in a paragraph before it assigns one',
        },
        why: {
          es: 'Claude podría justificar bien los dos niveles, porque «grave» admite las dos lecturas. El párrafo ayuda a una persona a entender la decisión. Sin una definición común, el mismo error puede volver a recibir otro nivel.',
          en: 'Claude could make a good case for both levels, because “serious” can be read either way. The paragraph helps a person understand the decision. Without a shared definition, the same mistake can get a different level again.',
        },
      },
    ],
  },
  {
    id: 'exam-tests-that-cannot-fail',
    type: 'single',
    task: '4.1',
    lesson: 'explicit-criteria',
    scenario: 'studio-pipeline',
    prompt: {
      es: 'En la integración continua (CI) de Taller Nube, Claude Code revisa las pruebas de cada pull request con esta instrucción: «Compruebe que las pruebas sean buenas». Publica unos 25 comentarios por pull request, casi todos sobre nombres, orden y estilo. El equipo corrige dos o tres, y son siempre del mismo tipo: pruebas que seguirían pasando aunque la función estuviera rota. ¿Con qué instrucción conviene reemplazarla?',
      en: 'In Taller Nube’s continuous integration (CI), Claude Code reviews the tests in every pull request with this instruction: “Check that the tests are good.” It posts about 25 comments per pull request, nearly all about names, order and style. The team fixes two or three, and they are always the same kind: tests that would still pass if the function were broken. Which instruction should replace it?',
    },
    options: [
      {
        id: 'skip-list-only',
        correct: false,
        text: {
          es: '«Comente los problemas que de verdad importan en las pruebas, y omita nombres, orden y estilo»',
          en: '“Comment on the problems that really matter in the tests, and skip names, order and style”',
        },
        why: {
          es: 'Quitaría casi todo el ruido, pero deja sin definir «los problemas que de verdad importan». El equipo sabe cuáles son: las pruebas que no pueden fallar. Si la instrucción no lo dice, Claude tiene que adivinarlo y puede pasar una por alto.',
          en: 'It would remove nearly all the noise, but it leaves “the problems that really matter” undefined. The team knows which ones they are: tests that can’t fail. If the instruction doesn’t say so, Claude has to guess and may miss one.',
        },
      },
      {
        id: 'cap-at-three',
        correct: false,
        text: {
          es: '«Comente como máximo tres problemas por pull request, empezando por los más importantes»',
          en: '“Comment on three problems per pull request at most, starting with the most important”',
        },
        why: {
          es: 'Un tope reduce la cantidad sin decir qué vale la pena, así que los tres comentarios podrían ser sobre nombres y orden. Si una pull request trae cinco pruebas que no detectan nada, dos quedarían sin comentar. El tope sirve para los detalles menores, cuando lo grave ya está definido.[^cc-code-review-customize]',
          en: 'A cap cuts the number without saying what is worthwhile, so all three comments could be about names and order. If a pull request has five tests that detect nothing, two would get no comment. A cap suits minor details, once what is serious has been defined.[^cc-code-review-customize]',
        },
      },
      {
        id: 'good-practice',
        correct: false,
        text: {
          es: '«Compruebe que las pruebas sean completas, claras y acordes con las buenas prácticas»',
          en: '“Check that the tests are complete, clear and in line with good practice”',
        },
        why: {
          es: 'Parece más detallada que la actual, pero cambia una palabra sin definir por tres. «Claras» y «buenas prácticas» incluyen los nombres y el estilo, así que seguirían los comentarios que el equipo descarta.',
          en: 'It looks more detailed than the current one, but it swaps one undefined word for three. “Clear” and “good practice” include names and style, so the comments the team dismisses would keep coming.',
        },
      },
      {
        id: 'passes-when-broken',
        correct: true,
        text: {
          es: '«Comente las pruebas que pasarían con la función rota, y omita nombres, orden y estilo»',
          en: '“Comment on tests that would pass with the function broken, and skip names, order and style”',
        },
        why: {
          es: 'Define el problema de una forma que se puede comprobar en el código, y dice qué pasar por alto.[^ccar-f-guide] Para escribir un criterio así, mire qué comentarios corrige el equipo y cuáles descarta.',
          en: 'It defines the problem in a way that can be checked in the code, and says what to leave alone.[^ccar-f-guide] To write a criterion like this, look at which comments the team fixes and which it dismisses.',
        },
      },
    ],
  },
  {
    id: 'exam-true-but-unwanted',
    type: 'single',
    task: '4.1',
    lesson: 'explicit-criteria',
    scenario: 'studio-pipeline',
    prompt: {
      es: 'En Taller Nube, los programadores descartan el 60% de los comentarios de la revisión automática. El equipo añadió a las instrucciones: «Sea conservador y comente solo los hallazgos en los que tenga mucha confianza». Una semana después hay menos comentarios, pero el porcentaje descartado es el mismo. Casi todos los descartados señalan dos cosas que son ciertas y que el equipo acepta: consultas SQL escritas a mano en los informes y funciones largas en los scripts de migración. ¿Por qué no bajó ese porcentaje?',
      en: 'At Taller Nube, developers dismiss 60% of the automated review’s comments. The team added to the instructions: “Be conservative and comment only on findings you are highly confident about.” A week later there are fewer comments, but the percentage dismissed is the same. Nearly all the dismissed ones point out two things that are true and that the team accepts: SQL queries written by hand in the reports, and long functions in the migration scripts. Why didn’t that percentage fall?',
    },
    options: [
      {
        id: 'no-number',
        correct: false,
        text: {
          es: 'La instrucción no fija un número, como 95%, y Claude se conforma con menos confianza',
          en: 'The instruction sets no number, such as 95%, and Claude settles for less confidence',
        },
        why: {
          es: 'Claude puede estar seguro al 99% de que una función es larga, y tener razón. Un límite más alto quita los comentarios dudosos, y los que el equipo descarta son ciertos.',
          en: 'Claude can be 99% sure that a function is long, and be right. A higher bar removes doubtful comments, and the ones the team dismisses are true.',
        },
      },
      {
        id: 'accepted-unsaid',
        correct: true,
        text: {
          es: 'La instrucción habla de confianza y no dice qué prácticas acepta el equipo',
          en: 'The instruction talks about confidence and doesn’t say which practices the team accepts',
        },
        why: {
          es: 'Estar seguro de que algo ocurre no dice si le importa al equipo. Por eso la guía del examen prefiere categorías concretas, con lo que se comenta y lo que se omite, a un «sea conservador».[^ccar-f-guide] Una petición general de prudencia puede además callar errores reales que Claude sí encontró.[^api-prompting-opus-4-8]',
          en: 'Being sure that something is there doesn’t say whether the team cares about it. That is why the exam guide prefers concrete categories, with what to report and what to skip, to “be conservative”.[^ccar-f-guide] A general call for caution can also hide real bugs that Claude did find.[^api-prompting-opus-4-8]',
        },
      },
      {
        id: 'too-little-reasoning',
        correct: false,
        text: {
          es: 'Claude calcula mal su confianza, porque dedica poco razonamiento a cada hallazgo',
          en: 'Claude misjudges its confidence, because it puts little reasoning into each finding',
        },
        why: {
          es: 'Su confianza estaba justificada: las consultas y las funciones son como las describe. Con más razonamiento confirmaría lo mismo. Esta sería la explicación si los comentarios descartados hablaran de errores que no existen.',
          en: 'Its confidence was justified: the queries and the functions are as it describes them. With more reasoning it would confirm the same thing. This would be the explanation if the dismissed comments were about bugs that don’t exist.',
        },
      },
      {
        id: 'lost-instruction',
        correct: false,
        text: {
          es: 'La instrucción se pierde entre los archivos, y habría que repetirla al final del prompt',
          en: 'The instruction gets lost among the files, and should be repeated at the end of the prompt',
        },
        why: {
          es: 'Claude sí la tuvo en cuenta, porque ahora hay menos comentarios. Repetirla podría reducirlos más, y los que quedaran se elegirían igual. La posición sería una buena sospecha si la cantidad no hubiera cambiado.',
          en: 'Claude did take it into account, because there are fewer comments now. Repeating it might cut them further, and the ones left would be chosen in the same way. Position would be a good suspect if the number hadn’t changed.',
        },
      },
    ],
  },
  {
    id: 'exam-caught-errors',
    type: 'single',
    task: '4.2',
    lesson: 'few-shot-examples',
    scenario: 'studio-pipeline',
    prompt: {
      es: 'En Taller Nube, la revisión automática avisa cuando el código atrapa un error y sigue adelante. A veces acierta: en marzo encontró dos cobros que fallaban sin que nadie lo supiera. Otras veces el código lo hace a propósito, por ejemplo cuando no se puede enviar una estadística de uso. El equipo mantiene una lista de 30 funciones que Claude debe pasar por alto, y cada semana hay una falsa alarma (false positive) en una función nueva. ¿Qué cambio resuelve mejor el problema?',
      en: 'At Taller Nube, the automated review warns when the code catches an error and carries on. Sometimes it’s right: in March it found two charges that were failing without anyone knowing. Other times the code does it on purpose, for example when a usage statistic can’t be sent. The team keeps a list of 30 functions that Claude must skip, and every week there is a false positive in a new function. Which change solves the problem best?',
    },
    options: [
      {
        id: 'both-kinds',
        correct: true,
        text: {
          es: 'Mostrar unos fragmentos aceptables y otros con errores, y explicar la diferencia',
          en: 'Show a few snippets, some acceptable and some faulty, and explain the difference',
        },
        why: {
          es: 'Con los dos casos lado a lado y la razón de cada uno, Claude aprende en qué fijarse: si alguien sale perjudicado cuando ese error se calla. Ese juicio también le sirve en funciones que nadie ha puesto en una lista.[^ccar-f-guide]',
          en: 'With both cases side by side and the reason for each, Claude learns what to look at: whether anyone is harmed when that error stays silent. That judgment also works in functions nobody has put on a list.[^ccar-f-guide]',
        },
      },
      {
        id: 'grow-the-list',
        correct: false,
        text: {
          es: 'Añadir cada semana a la lista las funciones en que hubo falsas alarmas',
          en: 'Add to the list, every week, the functions where there were false positives',
        },
        why: {
          es: 'La lista llega tarde: cada función necesita una falsa alarma para entrar en ella. También calla a Claude en esas funciones, aunque después aparezca allí un error de verdad. Anthropic aconseja unos pocos ejemplos representativos en vez de una larga lista de casos.[^eng-context-engineering]',
          en: 'The list arrives late: each function needs a false positive to get onto it. It also silences Claude in those functions, even if a real bug appears there later. Anthropic advises a few representative examples instead of a long list of cases.[^eng-context-engineering]',
        },
      },
      {
        id: 'leave-it-to-people',
        correct: false,
        text: {
          es: 'Dejar de avisar de los errores atrapados y confiar en quien aprueba el cambio',
          en: 'Stop warning about caught errors and rely on the person who approves the change',
        },
        why: {
          es: 'Se perderían avisos como los de marzo, que ninguna persona había visto. Suspender una categoría conviene cuando casi todo lo que señala es falso, y aquí hay una falsa alarma nueva por semana.',
          en: 'It would lose warnings like the ones in March, which no person had noticed. Turning off a category makes sense when almost everything it flags is false, and here there is one new false positive a week.',
        },
      },
      {
        id: 'acceptable-only',
        correct: false,
        text: {
          es: 'Mostrar quince fragmentos aceptables, para que Claude sepa cuándo no avisar',
          en: 'Show fifteen acceptable snippets, so that Claude knows when not to warn',
        },
        why: {
          es: 'Con ejemplos de un solo tipo, Claude puede aprender que atrapar un error está bien, y dejaría pasar los cobros que fallan. Los modelos se fijan mucho en los detalles de los ejemplos.[^eng-prompting-2026] Falta el caso que sí merece un aviso.',
          en: 'With examples of one kind, Claude may learn that catching an error is fine, and let the failing charges through. Models pay close attention to the details of examples.[^eng-prompting-2026] The case that does deserve a warning is missing.',
        },
      },
    ],
  },
  {
    id: 'exam-net-weight-in-prose',
    type: 'single',
    task: '4.2',
    lesson: 'few-shot-examples',
    scenario: 'customs-documents',
    prompt: {
      es: 'Puerto Sereno usa Claude para extraer el peso neto de certificados de una página. En 3 de cada 10, el campo `net_weight` sale vacío o con el peso bruto copiado. El dato estaba en todos: a veces en una tabla, a veces en un párrafo («tonelada y cuarto, sin embalaje») y a veces por bulto («48 cajas de 25 kg netos»). Las instrucciones ya explican con detalle qué es el peso neto. ¿Qué conviene hacer primero?',
      en: 'Puerto Sereno uses Claude to extract the net weight from one-page certificates. In 3 out of 10, the `net_weight` field comes back empty or with the gross weight copied into it. The value was in all of them: sometimes in a table, sometimes in a paragraph (“a ton and a quarter, without packaging”) and sometimes per package (“48 boxes of 25 kg net”). The instructions already explain in detail what net weight is. What should the team do first?',
    },
    options: [
      {
        id: 'forbid-null',
        correct: false,
        text: {
          es: 'Quitar `null` de los valores que admite el campo, para obtener un peso cada vez',
          en: 'Remove `null` from the values the field accepts, to get a weight every time',
        },
        why: {
          es: 'El esquema exigiría un número, y Claude tendría que escribir alguno aunque no encontrara el peso. Habría más datos inventados, que se notan menos que un campo vacío.[^ccar-f-guide]',
          en: 'The schema would demand a number, and Claude would have to write one even when it couldn’t find the weight. There would be more made-up values, which are harder to notice than an empty field.[^ccar-f-guide]',
        },
      },
      {
        id: 'retry-when-empty',
        correct: false,
        text: {
          es: 'Repetir la extracción cuando el campo salga vacío, con un mensaje que lo indique',
          en: 'Repeat the extraction when the field comes back empty, with a message saying so',
        },
        why: {
          es: 'El reintento no vería los pesos brutos copiados, porque en ellos el campo está lleno. Con los vacíos podría ayudar, ya que el dato está en el documento, pero cada uno costaría otra llamada. Conviene después, para los pocos que queden.',
          en: 'The retry would miss the copied gross weights, because there the field is filled in. It could help with the empty ones, since the value is in the document, but each would cost another call. It’s worth adding later, for the few that remain.',
        },
      },
      {
        id: 'subtract-packaging',
        correct: false,
        text: {
          es: 'Calcular el peso en el programa: el bruto menos el embalaje habitual del producto',
          en: 'Work out the weight in code: the gross weight minus the product’s usual packaging',
        },
        why: {
          es: 'Daría una cifra aproximada que parece leída del certificado, cuando el certificado ya trae la verdadera. Esa diferencia puede detener un envío en la aduana. El programa sí puede comprobar que el peso neto no supere al bruto.',
          en: 'It would give a rough figure that looks as if it had been read from the certificate, when the certificate already has the real one. That difference can hold up a shipment at customs. What code can do is check that the net weight isn’t above the gross.',
        },
      },
      {
        id: 'varied-examples',
        correct: true,
        text: {
          es: 'Añadir ejemplos de certificados con el peso escrito de esas formas y su resultado',
          en: 'Add examples of certificates with the weight written in those ways and the result',
        },
        why: {
          es: 'Claude ya sabe qué es el peso neto, y le falta ver dónde y cómo puede aparecer. Unos pocos ejemplos con documentos de estructura distinta reducen los campos vacíos y los datos inventados.[^ccar-f-guide] Incluya también uno sin el peso, con `null` como resultado.',
          en: 'Claude already knows what net weight is, and needs to see where and how it can appear. A few examples from documents with different structures reduce empty fields and made-up values.[^ccar-f-guide] Include one without the weight too, with `null` as the result.',
        },
      },
    ],
  },
  {
    id: 'exam-missing-document-message',
    type: 'single',
    task: '4.2',
    lesson: 'few-shot-examples',
    scenario: 'customs-documents',
    prompt: {
      es: 'Cuando a un envío le falta un documento, Claude redacta el mensaje para el cliente, y una persona de Puerto Sereno lo lee y lo manda. Las instrucciones ocupan 25 líneas y piden cuatro cosas: qué documento falta, para qué envío, la fecha límite y cómo entregarlo. Claude recibe los cuatro datos. Aun así, de 200 mensajes, 70 esconden la fecha en un párrafo largo u omiten algo. ¿Qué cambio conviene probar primero?',
      en: 'When a shipment is missing a document, Claude writes the message to the client, and a person at Puerto Sereno reads it and sends it. The instructions take 25 lines and ask for four things: which document is missing, for which shipment, the deadline and how to deliver it. Claude gets all four facts. Even so, out of 200 messages, 70 bury the date in a long paragraph or leave something out. Which change should the team try first?',
    },
    options: [
      {
        id: 'more-rules',
        correct: false,
        text: {
          es: 'Ampliar las instrucciones con una regla para cada defecto de esos 70 mensajes',
          en: 'Extend the instructions with a rule for each defect found in those 70 messages',
        },
        why: {
          es: 'Las 25 líneas ya piden las cuatro cosas, y el resultado cambia de un mensaje a otro. Con más reglas, Claude seguiría sin ver cómo es un mensaje terminado. Una regla nueva sirve cuando a las instrucciones les falta un requisito.',
          en: 'The 25 lines already ask for all four things, and the result changes from one message to the next. With more rules, Claude still wouldn’t see what a finished message looks like. A new rule helps when the instructions are missing a requirement.',
        },
      },
      {
        id: 'three-messages',
        correct: true,
        text: {
          es: 'Poner en el prompt tres mensajes completos, escritos como el equipo los quiere',
          en: 'Put three complete messages in the prompt, written the way the team wants them',
        },
        why: {
          es: 'Un mensaje terminado muestra a la vez el orden, la extensión y el lugar de cada dato. Cuando unas instrucciones detalladas dan resultados desiguales, la guía del examen considera que los ejemplos (few-shot) son la técnica más eficaz para un formato constante.[^ccar-f-guide]',
          en: 'A finished message shows the order, the length and the place of each item all at once. When detailed instructions give uneven results, the exam guide considers examples (few-shot) the most effective technique for a consistent format.[^ccar-f-guide]',
        },
      },
      {
        id: 'second-call',
        correct: false,
        text: {
          es: 'Pasar cada mensaje por otra llamada que lo corrija con esas mismas 25 líneas',
          en: 'Send each message to another call that corrects it with those same 25 lines',
        },
        why: {
          es: 'La segunda llamada leería las mismas instrucciones que hoy dan resultados desiguales, y cada mensaje costaría dos llamadas. Corregir aparte conviene cuando el primer intento ya sale bien casi siempre y quedan fallos sueltos.',
          en: 'The second call would read the same instructions that give uneven results today, and each message would cost two calls. A separate correction makes sense when the first attempt is nearly always right and a few slips remain.',
        },
      },
      {
        id: 'one-text-field',
        correct: false,
        text: {
          es: 'Pedir el mensaje dentro de un esquema JSON que tenga un campo de texto obligatorio',
          en: 'Ask for the message inside a JSON schema that has one required text field',
        },
        why: {
          es: 'El esquema asegura que el campo exista y sea texto,[^api-structured-outputs] y los 70 mensajes defectuosos también lo cumplirían. Con un campo para cada dato sí ayudaría, porque ninguno podría faltar.',
          en: 'The schema guarantees that the field exists and is text,[^api-structured-outputs] and the 70 faulty messages would meet it too. With one field per fact it would help, because none could be missing.',
        },
      },
    ],
  },
  {
    id: 'exam-sold-to-deliver-to',
    type: 'single',
    task: '4.2',
    lesson: 'few-shot-examples',
    scenario: 'customs-documents',
    prompt: {
      es: 'En Puerto Sereno, casi todas las facturas nombran a una sola empresa compradora, y Claude identifica bien al importador. Se equivoca cuando hay dos empresas: «vendido a» una y «entregar en» otra, que puede ser un almacén o una filial. El equipo va a añadir ejemplos (few-shot) al prompt y quiere que ocupen poco. ¿Qué conjunto de ejemplos ayuda más?',
      en: 'At Puerto Sereno, almost every invoice names a single buyer, and Claude identifies the importer correctly. It gets it wrong when there are two companies: “sold to” one and “deliver to” another, which may be a warehouse or a branch. The team is going to add examples (few-shot) to the prompt and wants them to take up little space. Which set of examples helps most?',
    },
    options: [
      {
        id: 'clear-cases',
        correct: false,
        text: {
          es: 'Tres facturas claras, con una empresa compradora y el formato exacto de la respuesta',
          en: 'Three clear invoices, with one buyer and the exact format of the answer',
        },
        why: {
          es: 'Enseñarían lo que Claude ya hace bien. Unos ejemplos así convienen cuando el formato cambia de una respuesta a otra. Aquí falla la decisión entre dos empresas, y ninguna de las tres facturas la muestra.',
          en: 'They would teach what Claude already does well. Examples like these are useful when the format changes from one answer to the next. Here the choice between two companies is what fails, and none of the three invoices shows it.',
        },
      },
      {
        id: 'random-twenty',
        correct: false,
        text: {
          es: 'Veinte facturas elegidas al azar, para que Claude vea las que llegan cada día',
          en: 'Twenty invoices picked at random, so that Claude sees what arrives every day',
        },
        why: {
          es: 'Al azar saldrían casi todas con una empresa, que es el caso resuelto. Ocuparían mucho espacio para mostrar quizá una factura dudosa. Es mejor elegir unos pocos ejemplos variados que representen lo que se espera.[^eng-context-engineering]',
          en: 'Picked at random, almost all would have one company, which is the case already solved. They would take up a lot of space to show perhaps one doubtful invoice. It’s better to choose a few varied examples that represent what is expected.[^eng-context-engineering]',
        },
      },
      {
        id: 'doubtful-with-reason',
        correct: true,
        text: {
          es: 'Tres facturas con dos empresas, la respuesta correcta y por qué no es la otra',
          en: 'Three invoices with two companies, the right answer and why it isn’t the other',
        },
        why: {
          es: 'Los ejemplos ayudan más en el caso dudoso, y la razón es lo que Claude puede aplicar a una factura que no ha visto. La guía del examen pide unos pocos, de dos a cuatro, que expliquen por qué se eligió una opción frente a otra que también parecía posible.[^ccar-f-guide]',
          en: 'Examples help most in the doubtful case, and the reason is what Claude can apply to an invoice it hasn’t seen. The exam guide asks for a few, two to four, that explain why one option was chosen over another that also seemed possible.[^ccar-f-guide]',
        },
      },
      {
        id: 'marked-wrong',
        correct: false,
        text: {
          es: 'Tres facturas con dos empresas, la respuesta de Claude y la nota «incorrecto»',
          en: 'Three invoices with two companies, Claude’s answer and a note saying “wrong”',
        },
        why: {
          es: 'Por descarte se deduce cuál era la empresa correcta, pero falta el motivo. Sin él, Claude no sabe qué hacer cuando el lugar de entrega sea un almacén en una factura y una filial en la siguiente. También conviene evitar que los ejemplos repitan lo que no se quiere.[^eng-prompting-2026]',
          en: 'The right company can be worked out by elimination, but the reason is missing. Without it, Claude doesn’t know what to do when the delivery address is a warehouse on one invoice and a branch on the next. It’s also best to keep what you don’t want out of the examples.[^eng-prompting-2026]',
        },
      },
    ],
  },
  {
    id: 'exam-pesos-not-cents',
    type: 'single',
    task: '4.6',
    lesson: 'independent-review',
    scenario: 'studio-pipeline',
    prompt: {
      es: 'En Taller Nube, Claude Code modifica el código de los cobros y supone que los montos llegan en centavos. Llegan en pesos, como decía la descripción de la tarea. Antes de terminar, el proceso le pide en la misma sesión: «Revise su trabajo con ojo crítico». Claude responde que todo está bien, porque «los montos ya vienen en centavos». ¿Qué cambio tiene más probabilidades de detectar errores así antes de integrar (merge) el código?',
      en: 'At Taller Nube, Claude Code changes the payment code and assumes that the amounts arrive in cents. They arrive in pesos, as the task description said. Before it finishes, the pipeline asks in the same session: “Review your work with a critical eye.” Claude answers that all is well, because “the amounts already come in cents”. Which change is most likely to catch mistakes like this before the code is merged?',
    },
    options: [
      {
        id: 'think-longer',
        correct: false,
        text: {
          es: 'Repetir la petición en la misma sesión, con más razonamiento (extended thinking)',
          en: 'Repeat the request in the same session, with more reasoning (extended thinking)',
        },
        why: {
          es: 'Claude razonaría más tiempo a partir del mismo supuesto, que en esa sesión ya pasa por un hecho. La guía del examen considera más eficaz a un revisor independiente que la autocrítica o el razonamiento extendido.[^ccar-f-guide]',
          en: 'Claude would reason for longer from the same assumption, which in that session already passes for a fact. The exam guide considers an independent reviewer more effective than self-review or extended thinking.[^ccar-f-guide]',
        },
      },
      {
        id: 'tests-same-session',
        correct: false,
        text: {
          es: 'Pedir en la misma sesión que Claude escriba pruebas de los cobros y las ejecute',
          en: 'Have Claude write tests for the payments in the same session and run them',
        },
        why: {
          es: 'Claude escribiría las pruebas con montos en centavos, y el código las pasaría. Unas pruebas detectarían este error si alguien las hubiera escrito antes, a partir de la descripción de la tarea.',
          en: 'Claude would write the tests with amounts in cents, and the code would pass them. Tests would catch this mistake if somebody had written them beforehand, from the task description.',
        },
      },
      {
        id: 'fork',
        correct: false,
        text: {
          es: 'Bifurcar la sesión (fork) y pedir la revisión en la copia, sin tocar la original',
          en: 'Fork the session and ask for the review in the copy, leaving the original alone',
        },
        why: {
          es: 'La copia empieza con la conversación completa,[^cc-sessions] así que también trae el supuesto de los centavos. Bifurcar sirve para probar otro camino desde el mismo punto.',
          en: 'The copy starts with the whole conversation,[^cc-sessions] so it brings along the assumption about cents too. Forking is for trying another path from the same point.',
        },
      },
      {
        id: 'new-session',
        correct: true,
        text: {
          es: 'Pedir la revisión en una sesión nueva, con los cambios, la tarea y los criterios',
          en: 'Ask for the review in a new session, with the changes, the task and the criteria',
        },
        why: {
          es: 'La sesión que escribió el código conserva las razones con que lo hizo, y por eso es menos probable que las ponga en duda.[^ccar-f-guide] Una sesión nueva no las ha visto,[^cc-best-practices] así que compara los cambios con la tarea, que habla de pesos. Para juzgar un trabajo terminado, use una instancia que no lo hizo.',
          en: 'The session that wrote the code keeps the reasoning behind it, so it is less likely to question it.[^ccar-f-guide] A new session hasn’t seen that reasoning,[^cc-best-practices] so it compares the changes with the task, which says pesos. To judge finished work, use an instance that didn’t do it.',
        },
      },
    ],
  },
  {
    id: 'exam-author-summary',
    type: 'single',
    task: '4.6',
    lesson: 'independent-review',
    scenario: 'studio-pipeline',
    prompt: {
      es: 'En Taller Nube, una instancia de Claude escribe el código y otra lo revisa. El script le pasa a la segunda los cambios, la tarea y un resumen en el que la primera explica qué hizo y por qué. En un mes, la revisora aprobó 58 de 60 cambios, y sus comentarios repiten frases del resumen. Después, las personas del equipo encontraron errores en 14 de esos 58. ¿Qué conviene cambiar primero?',
      en: 'At Taller Nube, one Claude instance writes the code and another reviews it. The script gives the second one the changes, the task and a summary in which the first explains what it did and why. In a month, the reviewer approved 58 of 60 changes, and its comments repeat phrases from the summary. Later, people on the team found bugs in 14 of those 58. What should the team change first?',
    },
    options: [
      {
        id: 'tell-it-to-doubt',
        correct: false,
        text: {
          es: 'Conservar el resumen y pedirle a la revisora que desconfíe de lo que afirma',
          en: 'Keep the summary and tell the reviewer to distrust what it claims',
        },
        why: {
          es: 'La revisora seguiría leyendo las razones de quien escribió el código, ahora con una advertencia. Para juzgar los cambios le basta con saber qué pedía la tarea, así que es más seguro no enviarle el resumen.',
          en: 'The reviewer would still read the reasons of whoever wrote the code, now with a warning attached. Knowing what the task asked for is enough to judge the changes, so it’s safer not to send the summary.',
        },
      },
      {
        id: 'drop-summary',
        correct: true,
        text: {
          es: 'Dejar de enviarle el resumen y que juzgue los cambios según la tarea',
          en: 'Stop sending it the summary and have it judge the changes against the task',
        },
        why: {
          es: 'El resumen le entrega a la revisora las razones de quien escribió el código, y una segunda instancia es útil porque empieza sin ellas.[^ccar-f-guide] Un revisor necesita el trabajo, los criterios que debe cumplir y con qué comprobarlos, sin la historia de cómo se hizo.[^eng-when-multi-agent]',
          en: 'The summary gives the reviewer the author’s reasoning, and a second instance is useful because it starts without it.[^ccar-f-guide] A reviewer needs the work, the criteria it has to meet and the means to check them, without the story of how it was made.[^eng-when-multi-agent]',
        },
      },
      {
        id: 'another-reviewer',
        correct: false,
        text: {
          es: 'Añadir otra revisora con el mismo material y exigir que las dos aprueben',
          en: 'Add another reviewer with the same material and require both to approve',
        },
        why: {
          es: 'Las dos leerían la misma justificación y tenderían a aceptar los mismos errores. Una revisión más ayuda cuando busca otra cosa o parte de otra información.',
          en: 'Both would read the same justification and tend to accept the same bugs. One more review helps when it looks for something else or starts from different information.',
        },
      },
      {
        id: 'stronger-model',
        correct: false,
        text: {
          es: 'Usar un modelo más capaz para la revisión y darle el mismo material que ahora',
          en: 'Use a more capable model for the review and give it the same material as now',
        },
        why: {
          es: 'Quizá encontraría algún error más, pero seguiría empezando por la explicación de quien escribió el código. Las frases repetidas apuntan al material que recibe. Conviene corregirlo, medir otra vez y después decidir sobre el modelo.',
          en: 'It might find a few more bugs, but it would still start from the explanation of whoever wrote the code. The repeated phrases point to the material it receives. Fix that, measure again, and then decide about the model.',
        },
      },
    ],
  },
  {
    id: 'exam-final-pass-repeats',
    type: 'single',
    task: '4.6',
    lesson: 'independent-review',
    scenario: 'studio-pipeline',
    prompt: {
      es: 'En Taller Nube, Claude revisa las pull requests grandes en dos partes: una llamada por archivo y una pasada final que lee juntos todos los archivos cambiados. Esos archivos ocupan la mitad de la ventana de contexto (context window). La pasada final lleva las mismas instrucciones que las llamadas: buscar errores de lógica y de seguridad en cada archivo. Casi todos sus comentarios repiten uno de las llamadas, y algunos lo contradicen. La semana pasada no vio que `getPlan()` había dejado de devolver el descuento, que otro archivo todavía lee. ¿Qué conviene cambiar en la pasada final?',
      en: 'At Taller Nube, Claude reviews large pull requests in two parts: one call per file, and a final pass that reads all the changed files together. Those files fill half of the context window. The final pass has the same instructions as the calls: look for logic and security bugs in each file. Almost all its comments repeat one from the calls, and a few contradict it. Last week it missed that `getPlan()` no longer returned the discount, which another file still reads. What should the team change in the final pass?',
    },
    options: [
      {
        id: 'two-topics',
        correct: false,
        text: {
          es: 'Dividirla en dos pasadas sobre todos los archivos: una de lógica y otra de seguridad',
          en: 'Split it into two passes over all the files, one for logic and one for security',
        },
        why: {
          es: 'Las dos pasadas volverían a revisar cada archivo por dentro, que es lo que ya hacen las llamadas. Ninguna tendría el encargo de comparar lo que un archivo entrega con lo que otro espera. Dividir por temas conviene cuando una llamada tiene que aplicar demasiados criterios a la vez.',
          en: 'Both passes would review the inside of each file again, which the calls already do. Neither would have the job of comparing what one file hands over with what another expects. Splitting by topic makes sense when one call has too many criteria to apply at once.',
        },
      },
      {
        id: 'give-it-the-comments',
        correct: false,
        text: {
          es: 'Darle los comentarios de las llamadas y pedirle que no los repita ni los contradiga',
          en: 'Give it the comments from the calls, and ask it not to repeat or contradict them',
        },
        why: {
          es: 'Habría menos comentarios repetidos, pero la pasada seguiría buscando errores dentro de cada archivo, y el de `getPlan()` está entre dos. Enviar los comentarios anteriores conviene cuando la misma revisión se ejecuta otra vez después de un cambio.[^ccar-f-guide]',
          en: 'There would be fewer repeated comments, but the pass would still look for bugs inside each file, and the `getPlan()` one sits between two. Sending earlier comments is the right move when the same review runs again after a change.[^ccar-f-guide]',
        },
      },
      {
        id: 'data-between-files',
        correct: true,
        text: {
          es: 'Pedirle que siga los datos de un archivo a otro y deje lo demás a las llamadas',
          en: 'Ask it to follow the data from file to file, and leave the rest to the calls',
        },
        why: {
          es: 'Las llamadas ya revisan cada archivo por dentro, y nada en el proceso busca lo que se rompe entre dos archivos. La guía del examen separa las dos tareas: pasadas por archivo para los problemas locales y una pasada de integración (integration pass) para los datos que van de uno a otro.[^ccar-f-guide] Con encargos distintos, las dos partes tienen menos ocasiones de repetirse o contradecirse.',
          en: 'The calls already review the inside of each file, and nothing in the process looks for what breaks between two files. The exam guide separates the two jobs: per-file passes for local problems, and an integration pass for the data that goes from one to another.[^ccar-f-guide] With different jobs, the two parts have less room to repeat or contradict each other.',
        },
      },
      {
        id: 'larger-window',
        correct: false,
        text: {
          es: 'Usar un modelo con una ventana de contexto mayor y conservar las instrucciones',
          en: 'Use a model with a larger context window, and keep the instructions as they are',
        },
        why: {
          es: 'Los archivos ya caben en la mitad de la ventana, así que no falta espacio. Con las mismas instrucciones, la pasada repetiría el trabajo de las llamadas en otro modelo. Una ventana mayor sirve cuando los archivos no caben juntos.',
          en: 'The files already fit in half of the window, so space isn’t what’s missing. With the same instructions, the pass would repeat the work of the calls on another model. A larger window helps when the files don’t fit together.',
        },
      },
    ],
  },
  {
    id: 'exam-confidence-above-85',
    type: 'single',
    task: '4.6',
    lesson: 'independent-review',
    scenario: 'studio-pipeline',
    prompt: {
      es: 'La revisión automática de Taller Nube produce unos 90 hallazgos (findings) al día, y una pasada de verificación le pone a cada uno una confianza de 0 a 100. El equipo comparó ese número con 400 hallazgos que ya habían juzgado varias personas. De los que pasaban de 85, el 96% eran reales. De los demás, el 40%, entre ellos un error grave en un cobro. Dos personas pueden mirar 35 hallazgos al día, y unos 30 no pasan de 85. ¿Cómo conviene usar la confianza?',
      en: 'Taller Nube’s automated review produces about 90 findings a day, and a verification pass gives each one a confidence from 0 to 100. The team compared that number with 400 findings that people had already judged. Of those above 85, 96% were real. Of the rest, 40% were, including a serious bug in a payment. Two people can look at 35 findings a day, and about 30 score 85 or less. How should the team use the confidence?',
    },
    options: [
      {
        id: 'route-the-rest',
        correct: true,
        text: {
          es: 'Publicar los que pasan de 85 y enviar los demás a las dos personas',
          en: 'Post the ones above 85 and send the rest to the two people',
        },
        why: {
          es: 'Los 400 casos ya juzgados muestran qué significa el número: por encima de 85 casi todo es real, y por debajo hace falta una persona. Los 30 dudosos caben en las 35 revisiones diarias. La confianza sirve para decidir quién mira cada hallazgo, una vez comparada con casos conocidos.[^ccar-f-guide]',
          en: 'The 400 findings already judged show what the number means: above 85 almost everything is real, and below that a person is needed. The 30 doubtful ones fit in the 35 daily reviews. Confidence is for deciding who looks at each finding, once it has been compared with known cases.[^ccar-f-guide]',
        },
      },
      {
        id: 'discard-the-rest',
        correct: false,
        text: {
          es: 'Publicar los que pasan de 85 y descartar los demás, para ahorrar tiempo',
          en: 'Post the ones above 85 and discard the rest, to save time',
        },
        why: {
          es: 'Unos 12 de los 30 descartados cada día serían errores reales, y nadie sabría que existieron. Uno de ellos podría ser tan grave como el del cobro. Hay dos personas con tiempo para mirarlos.',
          en: 'Some 12 of the 30 discarded each day would be real bugs, and nobody would know they existed. One of them could be as serious as the one in the payment. Two people have the time to look at them.',
        },
      },
      {
        id: 'above-fifty',
        correct: false,
        text: {
          es: 'Publicar los que pasan de 50, que serían más a menudo reales que falsos',
          en: 'Post the ones above 50, which would be real more often than false',
        },
        why: {
          es: 'Un 50 puesto por el modelo no significa que acierte la mitad de las veces. De los que no pasan de 85, el 60% eran falsas alarmas, y este límite publicaría muchos de ellos sin que nadie los mirara antes.',
          en: 'A 50 given by the model doesn’t mean it’s right half of the time. Of those at 85 or less, 60% were false positives, and this limit would post many of them before anyone had looked.',
        },
      },
      {
        id: 'verify-again',
        correct: false,
        text: {
          es: 'Verificar otra vez los demás y publicar los que esta vez pasen de 85',
          en: 'Verify the rest again and post the ones that score above 85 this time',
        },
        why: {
          es: 'Nadie ha comprobado qué vale un 85 en el segundo intento, porque los 400 casos se compararon con el número del primero. Algunas falsas alarmas pasarían de 85 esta vez, y los errores reales que siguieran por debajo se perderían. Las dos personas tienen tiempo para mirar los 30.',
          en: 'Nobody has checked what an 85 is worth on the second try, because the 400 findings were compared with the number from the first. Some false positives would get past 85 this time, and the real bugs that stayed below would be lost. The two people have time to look at all 30.',
        },
      },
    ],
  },
]
