import type { ExamQuestion } from '@/lib/content/schema'

/** The practice exam's questions about the loop, enforced steps and hooks. */
export const AGENT_LOOP_QUESTIONS: ExamQuestion[] = [
  {
    id: 'exam-friendlier-since-monday',
    type: 'single',
    task: '1.1',
    lesson: 'agentic-loop',
    scenario: 'lamp-shop-support',
    prompt: {
      es: 'El lunes, el equipo de Casa Lumbre le pidió a Claude que fuera más cercano y contara a los clientes lo que va a hacer. Desde entonces, en el canal de mensajes de texto, uno de cada cinco chats se queda en «Voy a revisar su pedido». Ese canal tiene un bucle (agentic loop) propio sobre la Messages API, y su código no cambió. En esos chats, el registro muestra una sola respuesta, con `stop_reason: "tool_use"`, esa frase y una llamada completa a `get_order`. Al servidor de pedidos no le llegó ninguna consulta. ¿Qué explica el fallo?',
      en: 'On Monday, Casa Lumbre’s team asked Claude to be friendlier and tell customers what it’s about to do. Since then, in the text message channel, one chat in five stops at “Let me check your order.” That channel has its own agentic loop on the Messages API, and its code hasn’t changed. In those chats, the log shows a single response, with `stop_reason: "tool_use"`, that sentence and a complete call to `get_order`. The order server received no query. What explains the failure?',
    },
    options: [
      {
        id: 'claude-stopped',
        correct: false,
        text: {
          es: 'Claude termina su turno con la frase y deja la consulta para después',
          en: 'Claude ends its turn with the sentence and leaves the lookup for later',
        },
        why: {
          es: 'Un turno terminado llega con `end_turn`, y estas respuestas llegan con `tool_use` y la llamada ya escrita. Claude hizo su parte y quedó a la espera del resultado. Faltó que el programa ejecutara la consulta.',
          en: 'A finished turn comes with `end_turn`, and these responses come with `tool_use` and the call already written. Claude did its part and was waiting for the result. The program never ran the lookup.',
        },
      },
      {
        id: 'text-is-the-end',
        correct: true,
        text: {
          es: 'El programa da el trabajo por terminado si una respuesta trae texto',
          en: 'The program treats the work as finished if a response has text in it',
        },
        why: {
          es: 'Esas respuestas traen una frase y también una llamada pendiente, y el programa se detuvo al ver la frase. Claude suele comentar lo que va a hacer antes de llamar a una herramienta,[^api-define-tools] y la instrucción del lunes lo hizo más frecuente. El programa debe decidir por `stop_reason`: con `tool_use` ejecuta la herramienta y devuelve el resultado, y con `end_turn` termina.[^ccar-f-guide]',
          en: 'Those responses have a sentence and also a pending call, and the program stopped when it saw the sentence. Claude often comments on what it’s about to do before it calls a tool,[^api-define-tools] and Monday’s instruction made that more frequent. The program should decide by `stop_reason`: on `tool_use` it runs the tool and returns the result, and on `end_turn` it finishes.[^ccar-f-guide]',
        },
      },
      {
        id: 'cut-off',
        correct: false,
        text: {
          es: 'La frase agota el límite de `max_tokens` y la llamada queda cortada',
          en: 'The sentence uses up the `max_tokens` limit, and the call is cut off',
        },
        why: {
          es: 'Una respuesta cortada por ese límite llega con `stop_reason: "max_tokens"`,[^api-stop-reasons] y aquí llega `tool_use` con la llamada completa. Cuando sí ocurre, conviene repetir la solicitud con un límite más alto y no ejecutar una llamada a medias.',
          en: 'A response cut off by that limit comes with `stop_reason: "max_tokens"`,[^api-stop-reasons] and here it’s `tool_use`, with a complete call. When it does happen, send the request again with a higher limit, and don’t run half a call.',
        },
      },
      {
        id: 'instruction-competes',
        correct: false,
        text: {
          es: 'La instrucción compite con la herramienta y Claude ya no la elige',
          en: 'The instruction competes with the tool, and Claude no longer picks it',
        },
        why: {
          es: 'La llamada a `get_order` está en todas esas respuestas, así que Claude sí eligió la herramienta. Quitar la instrucción del lunes reduciría los casos, pero el error del programa volvería a aparecer cada vez que Claude escribiera algo antes de una llamada.',
          en: 'The call to `get_order` is in every one of those responses, so Claude did pick the tool. Removing Monday’s instruction would reduce the cases, but the program’s bug would show up again whenever Claude wrote something before a call.',
        },
      },
    ],
  },
  {
    id: 'exam-closing-code',
    type: 'single',
    task: '1.1',
    lesson: 'agentic-loop',
    scenario: 'lamp-shop-support',
    prompt: {
      es: 'En Casa Lumbre, un programa propio ejecuta el bucle del agente (agentic loop) sobre la Messages API. El prompt del sistema le pide a Claude que escriba `CASE_CLOSED` al terminar, y el programa cierra el chat cuando encuentra ese código en el texto. En uno de cada cuarenta chats el código no aparece, y el programa le pide a Claude que siga, aunque ya no queda nada por hacer. En otros aparece en la misma respuesta que una llamada a `refund_order`, y el reembolso nunca se hace. ¿Qué debe cambiar el equipo?',
      en: 'At Casa Lumbre, an in-house program runs the agentic loop on the Messages API. The system prompt asks Claude to write `CASE_CLOSED` when it finishes, and the program closes the chat when it finds that code in the text. In one chat in forty the code doesn’t appear, and the program asks Claude to go on, though there is nothing left to do. In others it appears in the same response as a call to `refund_order`, and the refund is never made. What should the team change?',
    },
    options: [
      {
        id: 'prompt-examples',
        correct: false,
        text: {
          es: 'Explicar en el prompt, con ejemplos, en qué momento se escribe el código',
          en: 'Explain in the prompt, with examples, at what point to write the code',
        },
        why: {
          es: 'Claude se equivocaría menos, pero el cierre seguiría dependiendo de que se acuerde de escribir un texto. Bastaría un chat con el código antes de tiempo para perder otro reembolso. Los ejemplos sirven para el tono o el formato de la respuesta, y el bucle necesita un dato que llegue cada vez.',
          en: 'Claude would get it wrong less often, but closing would still depend on it remembering to write some text. One chat with the code too early would be enough to lose another refund. Examples help with the tone or the format of an answer, and the loop needs a value that arrives every time.',
        },
      },
      {
        id: 'last-line',
        correct: false,
        text: {
          es: 'Buscar el código en la última línea y no en el resto de la respuesta',
          en: 'Look for the code in the last line, and not in the rest of the response',
        },
        why: {
          es: 'Una respuesta puede terminar su texto con el código y traer además una llamada, así que el reembolso se perdería igual. Los chats en los que el código no aparece tampoco cambiarían.',
          en: 'A response can end its text with the code and also have a call, so the refund would be lost all the same. The chats where the code doesn’t appear wouldn’t change either.',
        },
      },
      {
        id: 'small-judge',
        correct: false,
        text: {
          es: 'Pedir a un modelo pequeño que lea cada respuesta y diga si cierra el caso',
          en: 'Ask a small model to read each response and say whether it closes the case',
        },
        why: {
          es: 'Agregaría una solicitud por respuesta, y un juicio que puede fallar, para averiguar algo que la API ya dice. Un modelo que evalúa sirve cuando ningún campo tiene la respuesta, por ejemplo para saber si el tono fue amable.',
          en: 'It would add a request per response, and a judgment that can be wrong, to find out something the API already says. A model as a judge is useful when no field has the answer, such as whether the tone was kind.',
        },
      },
      {
        id: 'stop-reason',
        correct: true,
        text: {
          es: 'Cerrar el chat según `stop_reason`, sin buscar ningún código en el texto',
          en: 'Close the chat by `stop_reason`, without looking for any code in the text',
        },
        why: {
          es: '`stop_reason` llega en cada respuesta, sin importar lo que Claude escriba: `tool_use` pide ejecutar la herramienta y seguir, y `end_turn` indica que terminó.[^ccar-f-guide] El reembolso se habría hecho, y los chats sin el código habrían cerrado a tiempo. Un código exacto parece más seguro que una frase, pero sigue siendo texto que el modelo puede olvidar o adelantar.',
          en: '`stop_reason` comes with every response, whatever Claude writes: `tool_use` asks the program to run the tool and go on, and `end_turn` says Claude has finished.[^ccar-f-guide] The refund would have been made, and the chats without the code would have closed on time. An exact code looks safer than a phrase, but it’s still text that the model can forget or write too early.',
        },
      },
    ],
  },
  {
    id: 'exam-three-files-in-circles',
    type: 'single',
    task: '1.1',
    lesson: 'agentic-loop',
    scenario: 'old-system-tools',
    prompt: {
      es: 'La Cooperativa Andes escribió una versión pequeña de su agente de código, con un bucle propio sobre la Messages API. Para gastar menos tokens, cada solicitud lleva la pregunta del ingeniero y la última llamada a una herramienta con su resultado. Alguien pregunta cómo se calcula el interés por mora, que depende de tres archivos. El agente lee el primero, el segundo, el tercero y otra vez el primero, hasta que el programa lo detiene. Cada lectura devolvió el archivo correcto. ¿Qué debe cambiar primero el equipo?',
      en: 'Cooperativa Andes wrote a small version of its code agent, with its own loop on the Messages API. To spend fewer tokens, each request carries the engineer’s question and the latest tool call with its result. Somebody asks how late-payment interest is calculated, which depends on three files. The agent reads the first, the second, the third and then the first again, until the program stops it. Each read returned the right file. What should the team change first?',
    },
    options: [
      {
        id: 'whole-history',
        correct: true,
        text: {
          es: 'Enviar en cada solicitud todas las llamadas y resultados de esa pregunta',
          en: 'Send all the calls and results for that question in every request',
        },
        why: {
          es: 'Claude decide el paso siguiente con lo que trae la solicitud, y aquí nunca ve los tres archivos juntos. La API no recuerda las solicitudes anteriores,[^api-working-with-messages] así que el programa debe agregar a los mensajes cada llamada con su resultado. Si el historial crece demasiado, conviene recortar lo que no sirve de cada resultado antes que quitar resultados enteros.',
          en: 'Claude decides the next step from what the request contains, and here it never sees the three files together. The API doesn’t remember earlier requests,[^api-working-with-messages] so the program has to add each call and its result to the messages. If the history grows too long, trim what isn’t useful from each result before dropping whole results.',
        },
      },
      {
        id: 'read-cache',
        correct: false,
        text: {
          es: 'Guardar los archivos ya leídos para que repetir una lectura no cueste nada',
          en: 'Keep a copy of the files already read, so that a repeat costs nothing',
        },
        why: {
          es: 'Cada lectura sería más rápida, pero la solicitud seguiría llevando un solo resultado. Claude daría las mismas vueltas entre los tres archivos. Una copia guardada ayuda cuando la lectura es lenta, y aquí falta que Claude vea lo que ya leyó.',
          en: 'Each read would be faster, but the request would still carry a single result. Claude would go around the same three files. A saved copy helps when reading is slow, and the problem here is that Claude can’t see what it has read.',
        },
      },
      {
        id: 'prompt-no-repeat',
        correct: false,
        text: {
          es: 'Indicar en el prompt del sistema que no lea dos veces el mismo archivo',
          en: 'Say in the system prompt that it must not read the same file twice',
        },
        why: {
          es: 'Claude no puede cumplirlo, porque la solicitud no le muestra qué leyó antes. Cuando llega al tercer archivo, el primero ya no está y lo necesita para responder. Una instrucción no repone un dato que falta.',
          en: 'Claude can’t follow it, because the request doesn’t show what it read before. By the time it gets to the third file, the first is gone, and it needs it to answer. An instruction doesn’t bring back missing data.',
        },
      },
      {
        id: 'reject-second-read',
        correct: false,
        text: {
          es: 'Rechazar la segunda lectura de un archivo y pedirle que responda ya',
          en: 'Reject a second read of the same file, and ask for the answer then',
        },
        why: {
          es: 'Respondería con lo que tiene delante, que es uno de los tres archivos. Se acabarían las vueltas, y el ingeniero recibiría un cálculo incompleto o inventado en parte.',
          en: 'It would answer with what it has in front of it, which is one of the three files. The circles would stop, and the engineer would get a calculation that is incomplete or partly made up.',
        },
      },
    ],
  },
  {
    id: 'exam-ten-rounds',
    type: 'single',
    task: '1.1',
    lesson: 'agentic-loop',
    scenario: 'old-system-tools',
    prompt: {
      es: 'Un agente interno de la Cooperativa Andes responde preguntas sobre código antiguo con un bucle que da diez vueltas (iterations), ni una más ni una menos. Si Claude ya respondió en la cuarta, el programa le escribe «siga», y la respuesta se vuelve más larga y peor. Si hay que seguir el rastro por muchos archivos, llega la décima vuelta sin respuesta. En una prueba sin ese número, el rastreo más largo necesitó veintitrés. ¿Qué debe cambiar el equipo?',
      en: 'An internal agent at Cooperativa Andes answers questions about old code with a loop that makes ten iterations, no more and no fewer. If Claude has already answered in the fourth, the program writes “go on”, and the answer gets longer and worse. If the trail runs through many files, the tenth iteration comes with no answer. In a test without that number, the longest trace needed twenty-three. What should the team change?',
    },
    options: [
      {
        id: 'twenty-three',
        correct: false,
        text: {
          es: 'Subir el número a veintitrés vueltas, que alcanzan para el más largo',
          en: 'Raise the number to twenty-three iterations, enough for the longest one',
        },
        why: {
          es: 'La pregunta que se responde en cuatro vueltas daría diecinueve de sobra, y el próximo rastreo que necesite veinticuatro quedaría cortado. Un número fijo no sabe si el trabajo terminó.',
          en: 'A question answered in four iterations would get nineteen it doesn’t need, and the next trace that takes twenty-four would be cut off. A fixed number doesn’t know whether the work is finished.',
        },
      },
      {
        id: 'estimate',
        correct: false,
        text: {
          es: 'Pedir a Claude que calcule antes cuántas vueltas hacen falta y usar esa cifra',
          en: 'Ask Claude to estimate first how many iterations it needs, and use that',
        },
        why: {
          es: 'Claude tendría que adivinar antes de abrir el primer archivo, y lo que encuentra en cada uno decide cuántos faltan. La cifra seguiría cortando unas respuestas y alargando otras.',
          en: 'Claude would have to guess before opening the first file, and what it finds in each one decides how many are left. The figure would still cut some answers off and drag others out.',
        },
      },
      {
        id: 'end-turn-and-brake',
        correct: true,
        text: {
          es: 'Terminar cuando Claude ya no pida herramientas, con un límite alto como freno',
          en: 'End when Claude asks for no more tools, and keep a high limit as a brake',
        },
        why: {
          es: 'El trabajo acaba cuando Claude responde sin pedir otra herramienta, y esa señal llega como `end_turn`. Así cada pregunta usa las vueltas que necesita. La guía del examen trata como un error que el límite sea la forma principal de terminar.[^ccar-f-guide] Como freno sí sirve, porque detiene un bucle que se descontroló.[^eng-building-agents]',
          en: 'The work is over when Claude answers without asking for another tool, and that signal arrives as `end_turn`. Each question then uses the iterations it needs. The exam guide treats a limit as the main way to stop as a mistake.[^ccar-f-guide] As a brake it does help, because it stops a loop that got out of control.[^eng-building-agents]',
        },
      },
      {
        id: 'two-sizes',
        correct: false,
        text: {
          es: 'Dar cinco vueltas a las preguntas cortas y veinticinco a las más largas',
          en: 'Give five iterations to short questions and twenty-five to the longest',
        },
        why: {
          es: 'Dos números fallan igual que uno: una pregunta que parece corta puede llevar a diez archivos. Además, alguien tendría que clasificarla antes de conocer el código, y para conocerlo está el agente.',
          en: 'Two numbers fail the same way as one: a question that looks short can lead to ten files. Somebody would also have to classify it before knowing the code, and finding that out is the agent’s job.',
        },
      },
    ],
  },
  {
    id: 'exam-eleven-fixed-series',
    type: 'single',
    task: '1.1',
    lesson: 'agentic-loop',
    scenario: 'lamp-shop-support',
    prompt: {
      es: 'En el primer asistente de Casa Lumbre, el código decide los pasos: detecta cuál de once tipos de mensaje llegó y hace una serie fija de llamadas a herramientas. Acierta el tipo en el 98% de los chats. Aun así, uno de cada cuatro sale mal, porque el resultado de una llamada muestra algo que la serie no esperaba: el pedido era un regalo, la lámpara ya viene de vuelta, un reembolso quedó a medias. El equipo agrega ramas cada semana, y a la semana siguiente aparecen otras combinaciones. ¿Qué diseño conviene más?',
      en: 'In Casa Lumbre’s first assistant, code decides the steps: it detects which of eleven kinds of message has arrived and makes a fixed series of tool calls. It gets the kind right in 98% of chats. Even so, one in four goes wrong, because the result of a call shows something the series didn’t expect: the order was a gift, the lamp is already on its way back, a refund was left half done. The team adds branches every week, and the week after, other combinations turn up. Which design fits best?',
    },
    options: [
      {
        id: 'claude-classifies',
        correct: false,
        text: {
          es: 'Que Claude detecte el tipo de mensaje y el código haga una de las once series',
          en: 'Have Claude detect the kind of message, and have code run one of eleven series',
        },
        why: {
          es: 'El tipo ya se detecta bien en el 98% de los chats, así que ahí queda poco que ganar. El fallo aparece después, cuando un resultado pide un paso que la serie no tiene.',
          en: 'The kind is already detected well in 98% of chats, so there is little to gain there. The failure comes later, when a result calls for a step the series doesn’t have.',
        },
      },
      {
        id: 'claude-chooses',
        correct: true,
        text: {
          es: 'Que Claude elija cada llamada según los resultados, con los límites en código',
          en: 'Have Claude choose each call from the results so far, with the limits in code',
        },
        why: {
          es: 'Cuando cada resultado cambia lo que conviene hacer después, el modelo puede decidir el paso con esos resultados a la vista,[^ccar-f-guide] y nadie tiene que prever todos los caminos. Una secuencia fija es buena para tareas cuyos pasos se conocen de antemano.[^eng-building-agents] Lo que no puede fallar, como el límite de un reembolso, se queda en el código.',
          en: 'When each result changes what should happen next, the model can decide the step with those results in view,[^ccar-f-guide] and nobody has to foresee every path. A fixed sequence is good for tasks whose steps are known in advance.[^eng-building-agents] What can’t fail, such as a refund limit, stays in code.',
        },
      },
      {
        id: 'order-first',
        correct: false,
        text: {
          es: 'Que el código busque primero el pedido y elija la serie según su estado',
          en: 'Have code look up the order first, and choose the series by its status',
        },
        why: {
          es: 'Resolvería las sorpresas que se ven en el estado del pedido. Las que aparecen en una llamada posterior, o combinan dos cosas, volverían a salirse de la serie, y el equipo seguiría agregando ramas.',
          en: 'It would take care of the surprises that show in the order’s status. Those that turn up in a later call, or combine two things, would still fall outside the series, and the team would go on adding branches.',
        },
      },
      {
        id: 'one-big-tool',
        correct: false,
        text: {
          es: 'Que una sola herramienta reciba el mensaje y haga los pasos de cada caso',
          en: 'Have a single tool take the message and carry out the steps of each case',
        },
        why: {
          es: 'Las mismas ramas quedarían dentro de la herramienta, donde son más difíciles de ver. Juntar pasos en una herramienta ayuda cuando van siempre en el mismo orden, y aquí cambian con cada pedido.',
          en: 'The same branches would end up inside the tool, where they are harder to see. Joining steps in one tool helps when they always go in the same order, and here they change with each order.',
        },
      },
    ],
  },
  {
    id: 'exam-three-early-refunds',
    type: 'single',
    task: '1.4',
    lesson: 'enforced-steps',
    scenario: 'lamp-shop-support',
    prompt: {
      es: 'Casa Lumbre reembolsa una lámpara devuelta cuando ya llegó al almacén, un dato que muestra `get_order`. Algunos clientes insisten, y Claude hace el reembolso antes. Con la regla en mayúsculas y cinco ejemplos en el prompt del sistema, los reembolsos adelantados bajaron de 40 a 3 en 5,000 chats. La empresa que procesa los pagos no acepta ni uno. ¿Qué debe hacer ahora el equipo?',
      en: 'Casa Lumbre refunds a returned lamp once it has reached the warehouse, which `get_order` shows. Some customers insist, and Claude makes the refund early. With the rule in capital letters and five examples in the system prompt, early refunds fell from 40 to 3 in 5,000 chats. The company that processes the payments won’t accept a single one. What should the team do now?',
    },
    options: [
      {
        id: 'more-examples',
        correct: false,
        text: {
          es: 'Agregar esos 3 chats como ejemplos y repetir la prueba hasta que no haya fallos',
          en: 'Add those 3 chats as examples, and repeat the test until it has no failures',
        },
        why: {
          es: 'Una prueba sin fallos dice que son raros, pero el chat siguiente puede traer el que el procesador de pagos no acepta. Los ejemplos convienen donde se tolera alguna variación, como el tono o el formato de una respuesta.',
          en: 'A test with no failures says they are rare, but the next chat can bring the one that the payment company won’t accept. Examples suit things where some variation is fine, such as the tone or the format of an answer.',
        },
      },
      {
        id: 'second-agent',
        correct: false,
        text: {
          es: 'Poner un segundo agente que lea el chat y apruebe cada reembolso antes de que salga',
          en: 'Have a second agent read the chat and approve each refund before it goes out',
        },
        why: {
          es: 'El segundo agente también es un modelo, leería la misma insistencia del cliente y podría aprobar un reembolso adelantado. Agregaría costo y espera a todos, para comprobar un dato que el código puede leer en el pedido.',
          en: 'The second agent is also a model, it would read the same insistent customer, and it could approve an early refund. It would add cost and waiting to all of them, to check a fact that code can read in the order.',
        },
      },
      {
        id: 'daily-report',
        correct: false,
        text: {
          es: 'Dejar las instrucciones y recuperar el dinero si un informe diario encuentra un caso',
          en: 'Keep the instructions, and recover the money if a daily report finds a case',
        },
        why: {
          es: 'El informe llega cuando el dinero ya salió, y la empresa de pagos no acepta ni un caso. Un informe diario sirve para comprobar que el control funciona, una vez que existe.',
          en: 'The report comes when the money has already gone out, and the payment company won’t accept even one case. A daily report is useful for confirming that the control works, once there is one.',
        },
      },
      {
        id: 'gate',
        correct: true,
        text: {
          es: 'Bloquear `refund_order` en el código hasta que `get_order` muestre la llegada',
          en: 'Block `refund_order` in code until `get_order` shows that the lamp arrived',
        },
        why: {
          es: 'Un control en el código, como un hook, actúa en cada llamada, sin depender de cuánto insista el cliente ni de lo que decida Claude.[^cc-hooks-guide] La guía del examen advierte que las instrucciones solas conservan una tasa de fallos mayor que cero, y pide código cuando la regla debe cumplirse cada vez.[^ccar-f-guide] Las instrucciones pueden quedarse: ayudan al agente a explicar la espera y a no chocar con el bloqueo.',
          en: 'A control in code, such as a hook, acts on every call, however much the customer insists and whatever Claude decides.[^cc-hooks-guide] The exam guide warns that instructions alone keep a failure rate above zero, and it asks for code when a rule has to hold every time.[^ccar-f-guide] The instructions can stay: they help the agent explain the wait and avoid running into the block.',
        },
      },
    ],
  },
  {
    id: 'exam-nine-refunds-no-match',
    type: 'single',
    task: '1.4',
    lesson: 'enforced-steps',
    scenario: 'lamp-shop-support',
    prompt: {
      es: 'El código de Casa Lumbre rechaza `refund_order` si en ese chat no se llamó antes a `find_customer`. El mes pasado, nueve reembolsos se pagaron a personas que no habían hecho la compra. En los nueve chats, esa llamada está en el registro y devolvió «sin coincidencias». Claude siguió con el número de pedido que la persona había escrito, y ese pedido existía. ¿Qué debe comprobar el código antes de dejar pasar un reembolso?',
      en: 'Casa Lumbre’s code rejects `refund_order` if `find_customer` hasn’t been called earlier in that chat. Last month, nine refunds were paid to people who hadn’t made the purchase. In all nine chats, that call is in the log, and it returned “no match”. Claude went on with the order number the person had typed, and that order existed. What should the code check before it lets a refund through?',
    },
    options: [
      {
        id: 'verified-owner',
        correct: true,
        text: {
          es: 'Que `find_customer` devolvió un cliente verificado y que el pedido es suyo',
          en: 'That `find_customer` returned a verified customer, and the order is theirs',
        },
        why: {
          es: 'El requisito previo (prerequisite) es el resultado de la consulta, y este código miraba si la consulta se había hecho. La guía del examen lo describe así: el reembolso espera hasta que la herramienta devuelva un ID de cliente verificado.[^ccar-f-guide] Con «sin coincidencias» seguiría bloqueado, y el agente tendría que pedir otro dato, como el correo de la compra.',
          en: 'The prerequisite is the result of the lookup, and this code was checking whether the lookup had been made. The exam guide describes it this way: the refund waits until the tool returns a verified customer ID.[^ccar-f-guide] With “no match” it would stay blocked, and the agent would have to ask for another detail, such as the email used for the purchase.',
        },
      },
      {
        id: 'last-call',
        correct: false,
        text: {
          es: 'Que `find_customer` fue la última llamada que hizo Claude antes del reembolso',
          en: 'That `find_customer` was the last call that Claude made before the refund',
        },
        why: {
          es: 'El orden se respetó en los nueve chats: primero la consulta y después el reembolso. Falló lo que devolvió la consulta, y ponerlas más juntas no lo cambia. Además, detendría a un agente que revisa el pedido entre una y otra, que es lo correcto.',
          en: 'The order was respected in all nine chats: first the lookup, then the refund. What failed was what the lookup returned, and putting them closer together doesn’t change it. It would also stop an agent that checks the order in between, which is the right thing to do.',
        },
      },
      {
        id: 'claude-marks',
        correct: false,
        text: {
          es: 'Que Claude marcó al cliente como verificado en un campo de `refund_order`',
          en: 'That Claude marked the customer as verified in a field of `refund_order`',
        },
        why: {
          es: 'Ese campo lo llenaría Claude, que en los nueve chats siguió adelante sin ningún cliente encontrado. Un control necesita un dato que el modelo no escriba, como lo que devolvió la herramienta.',
          en: 'Claude would fill in that field, and in all nine chats it went on without having found a customer. A control needs data the model doesn’t write, such as what the tool returned.',
        },
      },
      {
        id: 'order-exists',
        correct: false,
        text: {
          es: 'Que el número de pedido existe y que todavía no tiene ningún reembolso',
          en: 'That the order number exists and doesn’t have a refund on it already',
        },
        why: {
          es: 'En los nueve chats el pedido existía, y esta comprobación los habría dejado pasar. El número dice qué se compró, y puede escribirlo cualquiera que haya visto la caja. Evitar un segundo reembolso es buena idea, pero resuelve otro problema.',
          en: 'The order existed in all nine chats, and this check would have let them through. The number says what was bought, and anybody who has seen the box can type it. Preventing a second refund is a good idea, but it solves a different problem.',
        },
      },
    ],
  },
  {
    id: 'exam-three-problems-one-message',
    type: 'single',
    task: '1.4',
    lesson: 'enforced-steps',
    scenario: 'lamp-shop-support',
    prompt: {
      es: 'Algunos clientes de Casa Lumbre cuentan tres problemas en un mismo mensaje: un cobro doble, una lámpara con la base rota y otra que no llega. El agente tiene herramientas para resolver los tres. Los atiende uno tras otro, busca otra vez al cliente en cada uno y envía una respuesta por problema. Tarda cuatro minutos, y a veces dos respuestas se contradicen: una reembolsa todo el pedido y la siguiente ofrece una base nueva para una lámpara de ese pedido. ¿Qué cambio corrige la espera y las contradicciones?',
      en: 'Some of Casa Lumbre’s customers describe three problems in a single message: a double charge, a lamp with a broken base and another that hasn’t arrived. The agent has the tools to solve all three. It takes them one after another, looks up the customer again for each, and sends one answer per problem. It takes four minutes, and sometimes two answers clash: one refunds the whole order and the next offers a new base for a lamp in that order. Which change fixes both the wait and the clashes?',
    },
    options: [
      {
        id: 'separate-agents',
        correct: false,
        text: {
          es: 'Separarlos, dar cada uno a otro agente y enviar cada respuesta cuando esté lista',
          en: 'Split them, give each one to another agent, and send each answer when it’s ready',
        },
        why: {
          es: 'La espera bajaría, pero nadie compararía las tres respuestas antes de enviarlas, y volverían a contradecirse. Repartir entre agentes conviene cuando cada problema exige una investigación larga, si uno de ellos reúne los resultados y responde.',
          en: 'The wait would go down, but nobody would compare the three answers before they went out, and they would clash again. Sharing the work among agents fits when each problem needs a long investigation, if one of them gathers the results and answers.',
        },
      },
      {
        id: 'one-by-one',
        correct: false,
        text: {
          es: 'Seguir uno por uno, guardar los tres resultados y enviar una respuesta al final',
          en: 'Go on one by one, keep the three results, and send one answer at the end',
        },
        why: {
          es: 'La espera seguiría casi igual, porque las tres investigaciones irían en fila aunque ninguna depende de otra. Las contradicciones sí desaparecerían, al escribir con los tres resultados a la vista. Ir en orden conviene cuando un paso necesita el resultado del anterior.',
          en: 'The wait would stay about the same, because the three investigations would queue up though none depends on another. The clashes would go away, since the answer is written with all three results in view. Going in order fits when a step needs the result of the one before.',
        },
      },
      {
        id: 'split-and-join',
        correct: true,
        text: {
          es: 'Separarlos, investigar los tres a la vez con los mismos datos y responder una vez',
          en: 'Split them, look into all three at once with the same data, and answer once',
        },
        why: {
          es: 'Investigarlos en paralelo acorta la espera, y responder una sola vez permite comparar los resultados antes de escribir. La guía del examen describe ese orden: separar los asuntos, investigarlos a la vez con datos compartidos y reunirlos en una solución.[^ccar-f-guide] Así el agente nota que, con el reembolso, la base nueva ya no hace falta.',
          en: 'Looking into them in parallel shortens the wait, and answering once lets the agent compare the results before it writes. The exam guide describes that order: split the items, investigate them at the same time with shared data, and bring them together in one solution.[^ccar-f-guide] That way the agent notices that, with the refund, the new base is no longer needed.',
        },
      },
      {
        id: 'to-a-person',
        correct: false,
        text: {
          es: 'Pasar a una persona todo mensaje que traiga más de un problema, con un resumen',
          en: 'Hand a person every message that has more than one problem, with a summary',
        },
        why: {
          es: 'El agente tiene herramientas para los tres, y el cliente pasaría a esperar a una persona. Que vengan juntos no los hace difíciles. Pasar el caso conviene cuando uno de ellos sale de lo que el agente puede decidir.',
          en: 'The agent has the tools for all three, and the customer would now wait for a person. Coming together doesn’t make them hard. Handing the case over fits when one of them is beyond what the agent may decide.',
        },
      },
    ],
  },
  {
    id: 'exam-handoff-one-in-six',
    type: 'single',
    task: '1.4',
    lesson: 'enforced-steps',
    scenario: 'lamp-shop-support',
    prompt: {
      es: 'Cuando el agente de Casa Lumbre pasa un caso a una persona (handoff), `hand_to_person` recibe un solo campo de texto libre. Las instrucciones ya dicen qué cuatro datos debe llevar cada resumen, y a uno de cada seis le falta alguno. El equipo de atención no ve el chat y tiene un minuto para leer cada caso, así que termina preguntándole otra vez al cliente. ¿Cuál es la forma más confiable de que lleguen los cuatro?',
      en: 'When Casa Lumbre’s agent hands a case to a person, `hand_to_person` takes a single field of free text. The instructions already say which four details each summary has to have, and one summary in six is missing one of them. The support team can’t see the chat and has a minute to read each case, so it ends up asking the customer again. What is the most reliable way to get all four?',
    },
    options: [
      {
        id: 'two-examples',
        correct: false,
        text: {
          es: 'Agregar a las instrucciones dos ejemplos de resúmenes que traigan los cuatro',
          en: 'Add to the instructions two examples of summaries that have all four of them',
        },
        why: {
          es: 'Los ejemplos mejorarían la proporción, pero algún resumen seguiría llegando incompleto. Son un buen complemento para mostrar cómo se redacta una causa clara, algo que un esquema no puede revisar.',
          en: 'Examples would improve the share, but a summary would still arrive incomplete now and then. They go well with required fields, to show how to word a clear cause, which a schema can’t check.',
        },
      },
      {
        id: 'required-fields',
        correct: true,
        text: {
          es: 'Hacer de cada uno un campo obligatorio y rechazar la llamada que no los traiga',
          en: 'Make each one a required field, and reject any call that comes without them',
        },
        why: {
          es: 'Con campos obligatorios, la llamada incompleta no pasa, y el agente recibe un error que le dice qué falta. Para quien no puede leer la conversación, la guía del examen pide el ID del cliente, la causa, el monto y la acción recomendada.[^ccar-f-guide] Si un caso no tiene reembolso, el monto puede admitir `null`, para que el agente no invente una cifra.',
          en: 'With required fields, an incomplete call doesn’t go through, and the agent gets an error that says what is missing. For a person who can’t read the conversation, the exam guide asks for the customer ID, the root cause, the amount and the recommended action.[^ccar-f-guide] If a case has no refund, the amount can accept `null`, so the agent doesn’t make up a figure.',
        },
      },
      {
        id: 'whole-chat',
        correct: false,
        text: {
          es: 'Enviar el chat completo junto al resumen, para que no pueda faltar ningún dato',
          en: 'Send the whole chat along with the summary, so that no detail can be missing',
        },
        why: {
          es: 'En un minuto nadie lee un chat entero para encontrar un dato, y la persona tendría que repetir el trabajo que el agente ya hizo. El chat completo sirve como respaldo para quien tenga tiempo de consultarlo.',
          en: 'Nobody reads a whole chat in a minute to find one detail, and the person would have to repeat work the agent has already done. The full chat is useful as a backup for someone who has time to consult it.',
        },
      },
      {
        id: 'second-model',
        correct: false,
        text: {
          es: 'Pedir a otro modelo que lea cada resumen y complete los datos que falten',
          en: 'Have another model read each summary and fill in the details that are missing',
        },
        why: {
          es: 'El otro modelo leería el resumen, y el dato que falta no está ahí: tendría que inventarlo. El agente que llevó el chat sí lo tiene, y el momento de pedírselo es la llamada.',
          en: 'The other model would read the summary, and the missing detail isn’t there, so it would have to make it up. The agent that handled the chat does have it, and the time to ask for it is during the call.',
        },
      },
    ],
  },
  {
    id: 'exam-handoff-second-charge',
    type: 'single',
    task: '1.4',
    lesson: 'enforced-steps',
    scenario: 'lamp-shop-support',
    prompt: {
      es: 'El agente de Casa Lumbre pasa un caso a una persona con este resumen: «Cliente 4471, pedido 2093, 310 dólares. Dice que le cobraron dos veces y quiere su dinero». Antes de pasarlo, el agente había descubierto que el segundo cobro era de otro pedido igual, hecho desde la misma cuenta diez minutos después. La persona no puede ver el chat y tardó veinte minutos en descubrir lo mismo. ¿Qué le faltó al resumen?',
      en: 'Casa Lumbre’s agent hands a case to a person with this summary: “Customer 4471, order 2093, $310. Says she was charged twice and wants her money back.” Before handing it over, the agent had found that the second charge was for another, identical order, placed from the same account ten minutes later. The person can’t see the chat and took twenty minutes to find the same thing. What was missing from the summary?',
    },
    options: [
      {
        id: 'cause-and-action',
        correct: true,
        text: {
          es: 'De dónde sale el segundo cobro y qué recomienda hacer el agente',
          en: 'Where the second charge comes from, and what the agent recommends',
        },
        why: {
          es: 'El resumen llevó la queja y dejó fuera lo que el agente averiguó. La guía del examen pide los datos del cliente, el análisis de la causa y la acción recomendada.[^ccar-f-guide] Con «hay un segundo pedido igual; conviene confirmar con la clienta y cancelarlo», la persona decide en un minuto.',
          en: 'The summary carried the complaint and left out what the agent had found. The exam guide asks for the customer’s details, the root cause and the recommended action.[^ccar-f-guide] With “there is a second, identical order; check with the customer and cancel it”, the person can decide in a minute.',
        },
      },
      {
        id: 'own-words',
        correct: false,
        text: {
          es: 'Las palabras exactas de la clienta y qué tan molesta estaba en el chat',
          en: 'The customer’s exact words, and how upset she was during the chat',
        },
        why: {
          es: 'Sus palabras repiten la queja, que ya está en el resumen, y ella tampoco sabe de dónde sale el cobro. Su tono le sirve a la persona para elegir cómo hablarle, después de saber qué pasó.',
          en: 'Her words repeat the complaint, which the summary already has, and she doesn’t know where the charge comes from either. Her tone helps the person choose how to speak to her, once they know what happened.',
        },
      },
      {
        id: 'tool-list',
        correct: false,
        text: {
          es: 'Las herramientas que llamó el agente y la hora de cada llamada',
          en: 'The tools that the agent called, and the time of each of the calls',
        },
        why: {
          es: 'Esa lista dice dónde buscó el agente, sin decir qué encontró. La persona tendría que repetir las consultas para llegar al segundo pedido. Es útil en el registro del sistema, para quien mantiene el agente.',
          en: 'That list says where the agent looked, without saying what it found. The person would have to repeat the lookups to get to the second order. It’s useful in the system’s log, for whoever maintains the agent.',
        },
      },
      {
        id: 'certainty',
        correct: false,
        text: {
          es: 'Qué tan seguro estaba el agente, de 1 a 10, de que debía pasar el caso',
          en: 'How sure the agent was, from 1 to 10, that it should hand the case over',
        },
        why: {
          es: 'La persona ya tiene el caso en sus manos, y un número no le explica de dónde sale el cobro. Habría tardado los mismos veinte minutos.',
          en: 'The person already has the case, and a number doesn’t explain where the charge comes from. It would have taken the same twenty minutes.',
        },
      },
    ],
  },
  {
    id: 'exam-courier-status-four',
    type: 'single',
    task: '1.5',
    lesson: 'agent-hooks',
    scenario: 'lamp-shop-support',
    prompt: {
      es: 'El agente de Casa Lumbre consulta los envíos en los servidores MCP de dos empresas de mensajería. En uno, el estado 4 significa «entregado», y en el otro, «de regreso al remitente». Uno da las fechas en segundos desde 1970 (Unix timestamp) y el otro como «03/04/2026». El agente ya dijo a 26 clientes que su lámpara se había entregado cuando venía de vuelta. Los servidores son de las empresas y no dejan elegir el formato. ¿Qué solución es la más confiable?',
      en: 'Casa Lumbre’s agent checks shipments on the MCP servers of two courier companies. In one, status 4 means “delivered”, and in the other, “returning to sender”. One gives dates in seconds since 1970 (a Unix timestamp) and the other as “03/04/2026”. The agent has told 26 customers that their lamp was delivered when it was on its way back. The servers belong to the couriers and offer no choice of format. Which solution is the most reliable?',
    },
    options: [
      {
        id: 'table-in-prompt',
        correct: false,
        text: {
          es: 'Una tabla en el prompt del sistema con los códigos y fechas de cada empresa',
          en: 'A table in the system prompt with the codes and dates of each company',
        },
        why: {
          es: 'Claude tendría que aplicar la tabla correcta a cada resultado, y en un chat con los dos servidores puede confundirlas. La tabla baja los errores sin asegurar que desaparezcan, y cada uno le llega a un cliente.',
          en: 'Claude would have to apply the right table to each result, and in a chat with both servers it can mix them up. The table lowers the errors without making sure they disappear, and each one reaches a customer.',
        },
      },
      {
        id: 'pre-hook',
        correct: false,
        text: {
          es: 'Un hook `PreToolUse` que pida a cada servidor los datos en un formato común',
          en: 'A `PreToolUse` hook that asks each server for the data in a common format',
        },
        why: {
          es: '`PreToolUse` ve la llamada antes de que salga, cuando todavía no hay estado ni fecha que convertir. Podría cambiar los parámetros, pero estos servidores no tienen ninguno para elegir el formato.',
          en: '`PreToolUse` sees the call before it goes out, when there is no status or date to convert yet. It could change the parameters, but these servers have none for choosing the format.',
        },
      },
      {
        id: 'convert-tool',
        correct: false,
        text: {
          es: 'Una herramienta de conversión que Claude llame si un código o fecha es dudoso',
          en: 'A conversion tool that Claude calls when a code or a date is in doubt',
        },
        why: {
          es: 'Claude la llamaría cuando dudara, y en esos 26 chats no dudó: un 4 parece un valor claro. Además, cada consulta necesitaría una llamada más.',
          en: 'Claude would call it when in doubt, and in those 26 chats it had none: a 4 looks like a clear value. Each lookup would also need one more call.',
        },
      },
      {
        id: 'post-hook',
        correct: true,
        text: {
          es: 'Un hook `PostToolUse` que pase cada resultado a los mismos estados y fechas',
          en: 'A `PostToolUse` hook that turns each result into the same statuses and dates',
        },
        why: {
          es: 'Este hook actúa después de la llamada y puede cambiar el resultado antes de que Claude lo lea.[^sdk-hooks] El hook sabe de qué servidor viene cada uno, y Claude recibiría «de regreso» y una fecha clara, sin nada que interpretar. La conversión es una regla exacta que el código aplica igual cada vez, y la guía del examen da este uso como ejemplo.[^ccar-f-guide]',
          en: 'This hook acts after the call and can change the result before Claude reads it.[^sdk-hooks] The hook knows which server each one came from, and Claude would get “returning” and a clear date, with nothing to interpret. The conversion is an exact rule that code applies the same way each time, and the exam guide gives this use as an example.[^ccar-f-guide]',
        },
      },
    ],
  },
  {
    id: 'exam-blocked-and-forgotten',
    type: 'single',
    task: '1.5',
    lesson: 'agent-hooks',
    scenario: 'lamp-shop-support',
    prompt: {
      es: 'En Casa Lumbre, una persona debe aprobar cualquier reembolso de más de 150 dólares. Un hook detiene esas llamadas a `refund_order` y cierra el chat con «No podemos procesar esta solicitud». Desde que existe, no ha salido ningún reembolso grande. Pero el mes pasado quedaron 52 clientes esperando, y el equipo de atención, que resuelve los casos que llegan por `hand_to_person`, nunca se enteró. ¿Qué debe hacer el hook con esos reembolsos?',
      en: 'At Casa Lumbre, a person has to approve any refund over $150. A hook stops those calls to `refund_order` and closes the chat with “We can’t process this request.” Since it was added, no large refund has gone out. But last month 52 customers were left waiting, and the support team, which handles the cases that come through `hand_to_person`, never heard about them. What should the hook do with those refunds?',
    },
    options: [
      {
        id: 'lower-amount',
        correct: false,
        text: {
          es: 'Bajar el monto a 150 dólares y dejar que Claude le explique el motivo al cliente',
          en: 'Lower the amount to $150, and let Claude explain the reason to the customer',
        },
        why: {
          es: 'El cliente recibiría una parte del dinero sin que nadie lo hubiera decidido, y nadie se ocuparía del resto. Un hook puede cambiar los datos de una llamada,[^cc-hooks] y conviene para arreglos que no tocan la decisión, como el formato de un número de pedido.',
          en: 'The customer would get part of the money without anybody having decided it, and nobody would deal with the rest. A hook can change the data in a call,[^cc-hooks] and that suits fixes that don’t touch the decision, such as the format of an order number.',
        },
      },
      {
        id: 'pay-and-review',
        correct: false,
        text: {
          es: 'Dejar pasar la llamada y enviar el caso al equipo para que lo revise ese día',
          en: 'Let the call through, and send the case to the team to review that same day',
        },
        why: {
          es: 'El dinero saldría antes de la aprobación, y la regla la pide primero. El equipo se enteraría, aunque tarde para decir que no. Revisar después conviene para reembolsos pequeños, donde un error se puede aceptar.',
          en: 'The money would go out before the approval, and the rule asks for it first. The team would hear about the case, too late to say no. Reviewing afterwards suits small refunds, where a mistake can be accepted.',
        },
      },
      {
        id: 'reason-and-way',
        correct: true,
        text: {
          es: 'Rechazar la llamada con un motivo que le indique a Claude usar `hand_to_person`',
          en: 'Deny the call, with a reason that tells Claude to use `hand_to_person`',
        },
        why: {
          es: 'El límite se cumple y el caso llega a quien puede aprobarlo. El motivo del rechazo le llega a Claude,[^cc-hooks] así que puede decirle qué hacer en lugar de esa llamada. La guía del examen une las dos partes: el hook bloquea lo que rompe la regla y lo desvía a otro camino, como una persona.[^ccar-f-guide]',
          en: 'The limit holds, and the case reaches somebody who can approve it. The reason for the denial reaches Claude,[^cc-hooks] so it can say what to do in place of that call. The exam guide joins the two parts: the hook blocks what breaks the rule and sends it down another path, such as a person.[^ccar-f-guide]',
        },
      },
      {
        id: 'write-to-us',
        correct: false,
        text: {
          es: 'Rechazar la llamada y dar al cliente una dirección para escribirle al equipo',
          en: 'Deny the call, and give the customer an address to write to the team',
        },
        why: {
          es: 'El límite se cumpliría, pero cada caso dependería de que el cliente escribiera y lo contara todo otra vez. El agente ya tiene al cliente, el pedido y el motivo, y puede pasarlos en ese momento.',
          en: 'The limit would hold, but each case would depend on the customer writing and telling the whole story again. The agent already has the customer, the order and the reason, and it can hand them over right then.',
        },
      },
    ],
  },
  {
    id: 'exam-limit-checked-after',
    type: 'single',
    task: '1.5',
    lesson: 'agent-hooks',
    scenario: 'lamp-shop-support',
    prompt: {
      es: 'En Casa Lumbre, una persona debe aprobar cualquier reembolso de más de 150 dólares antes de que salga. El equipo escribió un hook `PostToolUse` para `refund_order`: lee el monto y, si es mayor, le dice a Claude que se detenga y llame a `hand_to_person`. En una prueba con diez reembolsos grandes, el hook se ejecutó diez veces y Claude obedeció las diez. Los diez reembolsos ya estaban pagados. ¿Qué debe cambiar el equipo?',
      en: 'At Casa Lumbre, a person has to approve any refund over $150 before it goes out. The team wrote a `PostToolUse` hook for `refund_order`: it reads the amount and, if it’s higher, tells Claude to stop and call `hand_to_person`. In a test with ten large refunds, the hook ran ten times and Claude obeyed all ten. The ten refunds had already been paid. What should the team change?',
    },
    options: [
      {
        id: 'replace-result',
        correct: false,
        text: {
          es: 'Hacer que el hook `PostToolUse` cambie el resultado por «reembolso rechazado»',
          en: 'Have the `PostToolUse` hook replace the result with “refund denied”',
        },
        why: {
          es: 'El dinero ya habría salido, y Claude le diría al cliente que no salió. Un hook `PostToolUse` puede cambiar el resultado que Claude lee,[^sdk-hooks] pero no deshace lo que hizo la herramienta. Ese cambio sirve para convertir un formato u ocultar un dato.',
          en: 'The money would already have gone out, and Claude would tell the customer that it hadn’t. A `PostToolUse` hook can change the result that Claude reads,[^sdk-hooks] but it doesn’t undo what the tool did. That change is useful for converting a format or hiding a detail.',
        },
      },
      {
        id: 'pre-tool-use',
        correct: true,
        text: {
          es: 'Comprobar el monto en un hook `PreToolUse` y rechazar ahí la llamada',
          en: 'Check the amount in a `PreToolUse` hook, and deny the call at that point',
        },
        why: {
          es: '`PreToolUse` actúa antes de que la herramienta se ejecute y puede impedir la llamada. `PostToolUse` actúa después, cuando lo que hizo la herramienta ya tuvo efecto.[^cc-hooks] Para impedir algo, el control va antes. Para transformar un resultado, va después.',
          en: '`PreToolUse` acts before the tool runs and can prevent the call. `PostToolUse` acts afterwards, when what the tool did has already taken effect.[^cc-hooks] To prevent something, the control goes before. To transform a result, it goes after.',
        },
      },
      {
        id: 'limit-in-prompt',
        correct: false,
        text: {
          es: 'Poner el límite también en el prompt del sistema, para que Claude lo sepa antes',
          en: 'Put the limit in the system prompt as well, so that Claude knows it sooner',
        },
        why: {
          es: 'Claude intentaría menos reembolsos grandes, sin garantía de que fueran cero. El que se escapara volvería a pagarse antes de que el hook lo viera.',
          en: 'Claude would try fewer large refunds, with no guarantee of zero. Any that slipped through would again be paid before the hook saw it.',
        },
      },
      {
        id: 'undo-tool',
        correct: false,
        text: {
          es: 'Agregar una herramienta que anule el reembolso cuando el hook detecte uno grande',
          en: 'Add a tool that cancels the refund when the hook finds one that is too high',
        },
        why: {
          es: 'La regla pide la aprobación antes de que salga el dinero, y anular ocurre después. Además, la anulación puede fallar o tardar. Anular conviene cuando no había manera de impedir el pago, y aquí un control previo lo impide.',
          en: 'The rule asks for approval before the money goes out, and canceling happens afterwards. The cancellation can also fail or take time. Canceling makes sense when there was no way to stop the payment, and here an earlier check stops it.',
        },
      },
    ],
  },
  {
    id: 'exam-rule-left-in-instructions',
    type: 'single',
    task: '1.5',
    lesson: 'agent-hooks',
    scenario: 'lamp-shop-support',
    prompt: {
      es: 'El equipo de Casa Lumbre pasó su límite de reembolsos de las instrucciones a un hook, y desde entonces no ha fallado. Ahora quiere pasar cuatro reglas más. Cada hook decidiría con código común, que puede leer la llamada, su resultado y la ficha del pedido, sin consultar a ningún modelo. ¿Cuál de estas reglas conviene dejar en las instrucciones?',
      en: 'Casa Lumbre’s team moved its refund limit from the instructions to a hook, and it hasn’t failed since. Now it wants to move four more rules. Each hook would decide with ordinary code, which can read the call, its result and the order’s record, without asking any model. Which of these rules is better left in the instructions?',
    },
    options: [
      {
        id: 'spare-part',
        correct: true,
        text: {
          es: 'Ofrecer un repuesto antes del reembolso si el daño es menor',
          en: 'Offer a spare part before the refund if the damage is minor',
        },
        why: {
          es: 'Saber si un daño es menor, y si el cliente aceptaría un repuesto, depende de lo que cuenta en el chat. Ningún campo lo dice, y Claude puede juzgarlo. Si alguna vez no lo ofrece, se pierde poco. Los hooks convienen para reglas que deben cumplirse sin falta,[^ccar-f-guide] con una condición que el código pueda comprobar.',
          en: 'Whether the damage is minor, and whether the customer would accept a spare part, depends on what they say in the chat. No field has it, and Claude can judge it. If it fails to offer one now and then, little is lost. Hooks suit rules that have to hold without fail,[^ccar-f-guide] with a condition that code can check.',
        },
      },
      {
        id: 'fraud-mark',
        correct: false,
        text: {
          es: 'Rechazar el reembolso si el pedido está marcado por posible fraude',
          en: 'Refuse the refund if the order is marked as possible fraud',
        },
        why: {
          es: 'La marca es un dato del pedido, y el código puede leerla antes de que salga el dinero. Un descuido cuesta un reembolso a quien no correspondía, así que un hook `PreToolUse` es el lugar indicado.',
          en: 'The mark is a field in the order, and code can read it before the money goes out. One slip means a refund to somebody who shouldn’t get it, so a `PreToolUse` hook is the right place.',
        },
      },
      {
        id: 'card-number',
        correct: false,
        text: {
          es: 'Ocultar el número de tarjeta en un resultado antes de que Claude lo lea',
          en: 'Hide the card number in a result before Claude gets to read it',
        },
        why: {
          es: 'Un número de tarjeta tiene una forma fija que el código reconoce. Un hook `PostToolUse` puede cambiar el resultado antes de que llegue a Claude.[^sdk-hooks] Con una instrucción, Claude ya lo habría leído y podría repetirlo.',
          en: 'A card number has a fixed form that code recognizes. A `PostToolUse` hook can change the result before it reaches Claude.[^sdk-hooks] With an instruction, Claude would already have read it and could repeat it.',
        },
      },
      {
        id: 'more-than-paid',
        correct: false,
        text: {
          es: 'Rechazar un reembolso mayor que lo que el cliente pagó por el pedido',
          en: 'Refuse a refund higher than what the customer paid for the order',
        },
        why: {
          es: 'Es una comparación entre dos números que el código tiene a mano, y un error cuesta dinero. Va en un hook `PreToolUse`, junto al límite que el equipo ya puso.',
          en: 'It’s a comparison between two numbers that code has at hand, and a mistake costs money. It goes in a `PreToolUse` hook, next to the limit the team already has.',
        },
      },
    ],
  },
]
