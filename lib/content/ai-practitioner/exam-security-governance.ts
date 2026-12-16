import type { ExamQuestion } from '@/lib/content/schema'

/** The questions of the practice exam about domain 5, security, compliance and governance. */
export const SECURITY_GOVERNANCE_QUESTIONS: ExamQuestion[] = [
  {
    id: 'exam-boxing-school-agent',
    type: 'multiple',
    task: '5.1',
    lesson: 'securing-ai-systems',
    prompt: {
      es: 'Una escuela de boxeo de Tailandia prepara un agente de IA que reservará los hoteles de sus viajes. El agente solo debe poder reservar en los cinco hoteles de una lista, aunque el modelo se equivoque. También leerá los archivos que el personal sube cada semana a Amazon S3, y la escuela quiere saber antes cuáles tienen datos personales. ¿Qué dos opciones le sirven? Elija dos.',
      en: 'A boxing school in Thailand is preparing an AI agent that will book the hotels for its trips. The agent must be able to book only at the five hotels on a list, even if the model makes a mistake. It will also read the files that the staff upload to Amazon S3 every week, and the school wants to know beforehand which ones contain personal data. Which two options does it need? Choose two.',
    },
    options: [
      {
        id: 'agentcore-policy',
        correct: true,
        text: {
          es: 'Policy in AgentCore (política en AgentCore)',
          en: 'Policy in AgentCore',
        },
        why: {
          es: 'Una regla lee para qué hotel es cada reserva antes de que el agente use la herramienta, y no depende de lo que decida el modelo.[^bedrock-agentcore-policy] La herramienta de reservas tiene que estar conectada a AgentCore Gateway, que es donde se revisan las reglas.',
          en: 'A rule reads which hotel each booking is for before the agent uses the tool, and it doesn’t depend on what the model decides.[^bedrock-agentcore-policy] The booking tool has to be connected to AgentCore Gateway, which is where the rules are checked.',
        },
      },
      {
        id: 'macie',
        correct: true,
        text: {
          es: 'Amazon Macie',
          en: 'Amazon Macie',
        },
        why: {
          es: 'Busca datos sensibles en los archivos de S3 y avisa dónde los encontró. La escuela puede programar esa búsqueda para que se repita, y así revisar también los archivos nuevos.[^what-is-macie]',
          en: 'It looks for sensitive data in S3 files and reports where it found it. The school can schedule that search to repeat, so it checks the new files too.[^what-is-macie]',
        },
      },
      {
        id: 'agentcore-identity',
        correct: false,
        text: {
          es: 'Amazon Bedrock AgentCore Identity',
          en: 'Amazon Bedrock AgentCore Identity',
        },
        why: {
          es: 'Le da al agente una identidad y guarda cifradas las credenciales con las que entra al sitio de reservas.[^bedrock-agentcore-identity-features] Con esa misma credencial, podría reservar en un hotel de la lista o en cualquier otro.',
          en: 'It gives the agent an identity and keeps the credentials it uses on the booking site encrypted.[^bedrock-agentcore-identity-features] With that same credential, it could book at a hotel on the list or at any other.',
        },
      },
      {
        id: 'guardrails',
        correct: false,
        text: {
          es: 'Amazon Bedrock Guardrails (barreras de protección)',
          en: 'Amazon Bedrock Guardrails',
        },
        why: {
          es: 'Revisa lo que entra al modelo y lo que sale de él en cada solicitud.[^bedrock-guardrails-how] Puede ocultar un dato personal en una respuesta, pero no recorre los archivos de S3 para decir cuáles lo tienen.',
          en: 'It checks what goes into the model and what comes out of it in each request.[^bedrock-guardrails-how] It can mask a piece of personal data in an answer, but it doesn’t go through the files in S3 to say which ones have it.',
        },
      },
      {
        id: 'privatelink',
        correct: false,
        text: {
          es: 'AWS PrivateLink',
          en: 'AWS PrivateLink',
        },
        why: {
          es: 'Conecta una red privada con Amazon Bedrock sin necesitar una salida a internet.[^vpc-interface-endpoints] Cambia el camino de los mensajes. No mira lo que dice un archivo ni para qué hotel es una reserva.',
          en: 'It connects a private network to Amazon Bedrock without needing a way out to the internet.[^vpc-interface-endpoints] It changes the route the messages take. It doesn’t look at what a file says or at which hotel a booking is for.',
        },
      },
    ],
  },
  {
    id: 'exam-karaoke-email-drafts',
    type: 'single',
    task: '5.1',
    lesson: 'securing-ai-systems',
    prompt: {
      es: 'Un local de karaoke de Japón tiene un programa que lee los correos de los clientes con un modelo, busca cada reserva en la carpeta «Reservas» y guarda una respuesta en «Borradores». Una empleada corrige cada borrador, lo envía y lo borra. Un correo puede traer una orden escondida, y a veces el modelo la obedece. El rol del programa ya puede llamar al modelo. ¿Qué otros permisos conviene darle?',
      en: 'A karaoke bar in Japan has a program that uses a model to read customers’ emails, looks up each booking in the “Bookings” folder and saves a reply in “Drafts”. An employee corrects each draft, sends it and deletes it. An email can carry a hidden instruction, and sometimes the model obeys it. The program’s role can already call the model. Which other permissions should it get?',
    },
    options: [
      {
        id: 'read-both-save-drafts',
        correct: true,
        text: {
          es: 'Leer los correos y «Reservas», y guardar archivos en «Borradores»',
          en: 'Read the emails and “Bookings”, and save files in “Drafts”',
        },
        why: {
          es: 'Es lo que pide su trabajo, y nada más. AWS lo llama privilegios mínimos (least privilege).[^iam-best-practices] Si el modelo obedece una orden escondida, el resultado es un mal borrador, y la empleada lo lee antes de enviarlo.',
          en: 'That is what its job takes, and nothing more. AWS calls this least privilege.[^iam-best-practices] If the model obeys a hidden instruction, the result is a bad draft, and the employee reads it before sending it.',
        },
      },
      {
        id: 'read-both-save-and-delete',
        correct: false,
        text: {
          es: 'Leer los correos y «Reservas», y guardar y borrar archivos en «Borradores»',
          en: 'Read the emails and “Bookings”, and save and delete files in “Drafts”',
        },
        why: {
          es: 'El programa podría hacer su trabajo, pero borrar le toca a la empleada. Con ese permiso de más, una orden escondida podría eliminar respuestas que nadie ha leído todavía.',
          en: 'The program could do its job, but deleting is up to the employee. With that extra permission, a hidden instruction could remove replies that nobody has read yet.',
        },
      },
      {
        id: 'read-emails-save-drafts',
        correct: false,
        text: {
          es: 'Leer los correos, y guardar archivos en «Borradores»',
          en: 'Read the emails, and save files in “Drafts”',
        },
        why: {
          es: 'Tiene menos permisos, pero no le alcanzan. En IAM, lo que ninguna política permite queda negado,[^reference-policies-evaluation-logic-policy-eval-denyallow] así que el programa no podría buscar ninguna reserva.',
          en: 'This has fewer permissions, but they aren’t enough. In IAM, whatever no policy allows is denied,[^reference-policies-evaluation-logic-policy-eval-denyallow] so the program couldn’t look up any booking.',
        },
      },
      {
        id: 'read-emails-save-and-delete',
        correct: false,
        text: {
          es: 'Leer los correos, y guardar y borrar archivos en «Borradores»',
          en: 'Read the emails, and save and delete files in “Drafts”',
        },
        why: {
          es: 'Le falta un permiso y le sobra otro. No podría abrir las reservas que necesita, y sí podría borrar el trabajo que la empleada tiene pendiente.',
          en: 'It is one permission short and has one too many. It couldn’t open the bookings it needs, and it could delete the work waiting for the employee.',
        },
      },
    ],
  },
  {
    id: 'exam-golf-course-remark',
    type: 'single',
    task: '5.1',
    lesson: 'ai-threats-and-grounding',
    prompt: {
      es: 'El asistente de un campo de golf contesta dudas sobre horarios y precios. Una clienta escribe con amabilidad, y la respuesta trae el horario correcto y un comentario despectivo sobre la gente de su país. No contiene datos personales. ¿Qué control detiene una respuesta así antes de que alguien la lea?',
      en: 'The assistant at a golf course answers questions about hours and prices. A customer writes politely, and the answer has the right hours and an insulting remark about people from her country. It contains no personal data. Which control stops an answer like that before anyone reads it?',
    },
    options: [
      {
        id: 'prompt-attack-filter',
        correct: false,
        text: {
          es: 'Un filtro de ataques al prompt en los mensajes',
          en: 'A prompt attack filter on the messages',
        },
        why: {
          es: 'Busca mensajes que intentan saltarse las instrucciones.[^guardrails-prompt-attack] La clienta escribió con amabilidad. El problema está en lo que contestó el modelo.',
          en: 'It looks for messages that try to get around the instructions.[^guardrails-prompt-attack] The customer wrote politely. The problem is in what the model answered.',
        },
      },
      {
        id: 'content-filter',
        correct: true,
        text: {
          es: 'Un filtro de contenido en las respuestas',
          en: 'A content filter on the answers',
        },
        why: {
          es: 'Despreciar a la gente por su origen es lenguaje tóxico, y ese problema se llama toxicidad (toxicity). El filtro de contenido de Amazon Bedrock Guardrails busca odio e insultos en los mensajes y en las respuestas.[^guardrails-content-filters] Puede dejar pasar alguno, así que conviene revisar una muestra.',
          en: 'Insulting people for where they come from is toxic language, and the name for the problem is toxicity. The content filter in Amazon Bedrock Guardrails looks for hate and insults in messages and in answers.[^guardrails-content-filters] It can let one through, so it is worth checking a sample.',
        },
      },
      {
        id: 'sensitive-information-filter',
        correct: false,
        text: {
          es: 'Un filtro de información confidencial en las respuestas',
          en: 'A sensitive information filter on the answers',
        },
        why: {
          es: 'Reconoce datos personales, como un nombre o un teléfono, y puede ocultarlos o bloquearlos.[^guardrails-sensitive-filters] Esta respuesta no trae ninguno.',
          en: 'It recognizes personal data, such as a name or a phone number, and can mask it or block it.[^guardrails-sensitive-filters] This answer has none.',
        },
      },
      {
        id: 'invocation-log',
        correct: false,
        text: {
          es: 'Un registro de cada mensaje y cada respuesta',
          en: 'A log of every message and every answer',
        },
        why: {
          es: 'El registro guarda lo que escribió cada persona y lo que contestó el modelo,[^bedrock-invocation-logging] y sirve para encontrar el comentario después. No impide que la clienta lo lea.',
          en: 'The log keeps what each person wrote and what the model answered,[^bedrock-invocation-logging] and it helps to find the remark afterward. It doesn’t stop the customer from reading it.',
        },
      },
    ],
  },
  {
    id: 'exam-recycling-plant-tasks',
    type: 'single',
    task: '5.1',
    lesson: 'securing-ai-systems',
    prompt: {
      es: 'Una planta de reciclaje prepara un asistente que usa un modelo de Amazon Bedrock y guarda las conversaciones en Amazon S3. Antes de abrirlo al público, reparte cuatro tareas de seguridad. Según el modelo de responsabilidad compartida de AWS, ¿cuál le toca a AWS?',
      en: 'A recycling plant is building an assistant that uses a model in Amazon Bedrock and keeps the conversations in Amazon S3. Before opening it to the public, it divides up four security tasks. Under the AWS shared responsibility model, which one is up to AWS?',
    },
    options: [
      {
        id: 'assistant-code-flaw',
        correct: false,
        text: {
          es: 'Corregir una falla de seguridad en el código que usa el asistente',
          en: 'Fixing a security flaw in the code that the assistant uses',
        },
        why: {
          es: 'AWS corrige las fallas de su infraestructura, y cada cliente, las de sus aplicaciones.[^aws-shared-responsibility] El código del asistente es de la planta, también las partes que tomó de otros programas.',
          en: 'AWS fixes the flaws in its infrastructure, and each customer fixes the ones in its applications.[^aws-shared-responsibility] The assistant’s code is the plant’s, including the parts it took from other programs.',
        },
      },
      {
        id: 'server-flaw',
        correct: true,
        text: {
          es: 'Corregir una falla de seguridad en los servidores que ejecutan el modelo',
          en: 'Fixing a security flaw in the servers that run the model',
        },
        why: {
          es: 'En un servicio administrado, AWS se ocupa de los servidores, de su sistema operativo y de los edificios donde están.[^aws-shared-responsibility] A la planta le queda lo que pone encima: sus datos, sus permisos y su aplicación.',
          en: 'In a managed service, AWS takes care of the servers, their operating system and the buildings they are in.[^aws-shared-responsibility] What the plant puts on top is still its own job: its data, its permissions and its application.',
        },
      },
      {
        id: 'conversation-log',
        correct: false,
        text: {
          es: 'Activar el registro de lo que la gente le pregunta al modelo',
          en: 'Turning on the log of what people ask the model',
        },
        why: {
          es: 'Ese registro viene apagado, y alguien de la cuenta tiene que activarlo.[^bedrock-invocation-logging] AWS lo ofrece, y la planta decide si lo necesita y quién puede leerlo.',
          en: 'That log is off by default, and someone in the account has to turn it on.[^bedrock-invocation-logging] AWS offers it, and the plant decides whether it needs it and who can read it.',
        },
      },
      {
        id: 'keeping-conversations',
        correct: false,
        text: {
          es: 'Decidir cuánto tiempo se guardan las conversaciones en Amazon S3',
          en: 'Deciding how long the conversations are kept in Amazon S3',
        },
        why: {
          es: 'AWS protege los equipos que guardan los archivos. Qué se guarda y hasta cuándo lo decide la planta, porque administrar los datos le toca al cliente.[^aws-shared-responsibility]',
          en: 'AWS protects the equipment that stores the files. What is kept, and for how long, is the plant’s decision, because managing the data is up to the customer.[^aws-shared-responsibility]',
        },
      },
    ],
  },
  {
    id: 'exam-stork-center-questions',
    type: 'single',
    task: '5.1',
    lesson: 'ai-threats-and-grounding',
    prompt: {
      es: 'Un centro que estudia las cigüeñas tiene 300 tablas de datos y un asistente que contesta a partir de sus documentos. Una investigadora nueva busca qué tabla tiene los nidos de 2019 y qué significa su columna «cod_z». El director lee en una respuesta que un mirador cierra en mayo, y quiere ver el párrafo del que salió ese dato. ¿Qué le sirve a cada uno?',
      en: 'A center that studies storks has 300 data tables and an assistant that answers from its documents. A new researcher is looking for the table with the 2019 nests and wants to know what its “cod_z” column means. The director reads in an answer that a lookout point closes in May, and wants to see the paragraph behind it. What does each of them need?',
    },
    options: [
      {
        id: 'catalog-and-citation',
        correct: true,
        text: {
          es: 'El catálogo de datos para la investigadora y la cita de la fuente para el director',
          en: 'The data catalog for the researcher and the source citation for the director',
        },
        why: {
          es: 'Un catálogo dice qué datos hay, dónde están y qué significan.[^catalog-and-crawler] La cita señala el fragmento del documento en el que se apoya esa parte de la respuesta.[^kb-test-retrieve-generate] El director todavía tiene que leerlo y ver si dice eso.',
          en: 'A catalog says what data there is, where it is and what it means.[^catalog-and-crawler] The citation points to the chunk of the document behind that part of the answer.[^kb-test-retrieve-generate] The director still has to read it and see whether it says so.',
        },
      },
      {
        id: 'catalog-and-model-card',
        correct: false,
        text: {
          es: 'El catálogo de datos para la investigadora y la tarjeta de modelo para el director',
          en: 'The data catalog for the researcher and the model card for the director',
        },
        why: {
          es: 'El catálogo sí le sirve a ella. La tarjeta describe el modelo en general: para qué sirve, cómo se entrenó y cómo le fue en su evaluación.[^sagemaker-model-cards] No dice de qué párrafo salió una frase.',
          en: 'The catalog does help the researcher. The card describes the model in general: what it is for, how it was trained and how it did in its evaluation.[^sagemaker-model-cards] It doesn’t say which paragraph a sentence came from.',
        },
      },
      {
        id: 'lineage-and-citation',
        correct: false,
        text: {
          es: 'El linaje de datos para la investigadora y la cita de la fuente para el director',
          en: 'Data lineage for the researcher and the source citation for the director',
        },
        why: {
          es: 'La cita sí le sirve a él. El linaje cuenta de dónde vino un dato y qué procesos lo cambiaron.[^glue-data-lineage] A ella le serviría después, cuando encuentre la tabla, si una cifra le parece rara.',
          en: 'The citation does help the director. Lineage tells where a piece of data came from and which processes changed it.[^glue-data-lineage] It would help the researcher later, once she has found the table, if a figure in it looks odd.',
        },
      },
      {
        id: 'lineage-and-model-card',
        correct: false,
        text: {
          es: 'El linaje de datos para la investigadora y la tarjeta de modelo para el director',
          en: 'Data lineage for the researcher and the model card for the director',
        },
        why: {
          es: 'El linaje sigue la historia de un dato, y la tarjeta describe el modelo. Con los dos a la vista, ella seguiría sin saber qué es «cod_z», y él, sin saber qué leyó el asistente.',
          en: 'Lineage follows the history of a piece of data, and the card describes the model. With both at hand, the researcher still wouldn’t know what “cod_z” is, and the director wouldn’t know what the assistant read.',
        },
      },
    ],
  },
  {
    id: 'exam-savings-cooperatives-training',
    type: 'multiple',
    task: '5.1',
    lesson: 'data-governance',
    prompt: {
      es: 'Tres cooperativas de ahorro quieren entrenar juntas un modelo que avise de préstamos que quizá no se paguen. Ningún expediente puede salir de la cooperativa que dio el préstamo. Además, quieren que sea muy difícil deducir, a partir del modelo terminado, si los datos de una persona concreta sirvieron para entrenarlo. ¿Qué dos medidas responden a esas dos condiciones? Elija dos.',
      en: 'Three savings cooperatives want to train a model together that warns of loans that may not be repaid. No borrower’s record may leave the cooperative that made the loan. They also want it to be very hard to work out, from the finished model, whether a particular person’s data was used to train it. Which two measures meet those two conditions? Choose two.',
    },
    options: [
      {
        id: 'train-in-each-cooperative',
        correct: true,
        text: {
          es: 'Entrenar una copia del modelo en cada cooperativa y juntar los cambios de las tres copias',
          en: 'Train a copy of the model in each cooperative and combine the changes from the three copies',
        },
        why: {
          es: 'Es el aprendizaje federado (federated learning). Los expedientes se quedan donde están, y las cooperativas comparten solo los cambios del modelo.[^responsible-ai-lens-raisp02-bp02] Así se cumple la primera condición.',
          en: 'This is federated learning. The records stay where they are, and the cooperatives share only the changes to the model.[^responsible-ai-lens-raisp02-bp02] That meets the first condition.',
        },
      },
      {
        id: 'add-randomness',
        correct: true,
        text: {
          es: 'Sumar un poco de azar a los cálculos del entrenamiento',
          en: 'Mix a little randomness into the training calculations',
        },
        why: {
          es: 'Es la privacidad diferencial (differential privacy), y ese azar se llama ruido.[^responsible-ai-lens-raisp02-bp02] Disimula lo que aporta cada persona y deja ver el patrón de todas juntas.[^nist-sp-800-226] Responde a la segunda condición.',
          en: 'This is differential privacy, and the randomness is called noise.[^responsible-ai-lens-raisp02-bp02] It blurs what each person contributes and leaves the pattern of all of them visible.[^nist-sp-800-226] It meets the second condition.',
        },
      },
      {
        id: 'codes-in-records',
        correct: false,
        text: {
          es: 'Cambiar los nombres por códigos en los expedientes con que se entrena',
          en: 'Replace the names with codes in the records used for training',
        },
        why: {
          es: 'No decide dónde se entrena el modelo, así que la primera condición queda sin resolver. Y una fecha, un pueblo y un oficio poco común, leídos juntos, todavía pueden señalar a una persona.',
          en: 'It doesn’t settle where the model is trained, so the first condition is still open. And a date, a village and an uncommon trade, read together, can still point to one person.',
        },
      },
      {
        id: 'encrypt-and-one-cooperative',
        correct: false,
        text: {
          es: 'Cifrar los expedientes y reunirlos en una sola cooperativa para el entrenamiento',
          en: 'Encrypt the records and bring them together in one cooperative for the training',
        },
        why: {
          es: 'El cifrado los protege de quien los intercepte o los robe sin la clave, pero saldrían igual de dos cooperativas. Tampoco cambia lo que el modelo aprende de cada persona.',
          en: 'Encryption protects them from anyone who intercepts or steals them without the key, but they would still leave two cooperatives. It doesn’t change what the model learns about each person either.',
        },
      },
      {
        id: 'row-permissions',
        correct: false,
        text: {
          es: 'Dar a cada empleado permiso para ver solo los expedientes de las personas que atiende',
          en: 'Give each employee permission to see only the records of the people they serve',
        },
        why: {
          es: 'Es control de acceso, y conviene tenerlo. AWS Lake Formation, por ejemplo, puede limitar un permiso a ciertas filas de una tabla.[^what-is-lake-formation] Pero ese permiso no decide dónde se entrena el modelo ni lo que el modelo puede revelar.',
          en: 'This is access control, and it’s worth having. AWS Lake Formation, for example, can limit a permission to certain rows of a table.[^what-is-lake-formation] But that permission doesn’t decide where the model is trained or what the model can give away.',
        },
      },
    ],
  },
  {
    id: 'exam-tram-company-checks',
    type: 'single',
    task: '5.2',
    lesson: 'compliance-on-aws',
    prompt: {
      es: 'Una empresa de tranvías tiene 30 servidores en AWS. Su norma interna exige que todos los discos estén cifrados, y la empresa quiere que cada disco se compare con esa norma cuando alguien lo cree o lo cambie. También quiere saber qué servidores tienen programas con fallas de seguridad ya conocidas. ¿Qué par de servicios conviene usar?',
      en: 'A tram company has 30 servers on AWS. Its own rules require every disk to be encrypted, and the company wants each disk compared with that rule whenever someone creates or changes one. It also wants to know which servers have programs with known security flaws. Which pair of services should it use?',
    },
    options: [
      {
        id: 'config-and-inspector',
        correct: true,
        text: {
          es: 'AWS Config y Amazon Inspector',
          en: 'AWS Config and Amazon Inspector',
        },
        why: {
          es: 'Config compara cada recurso con las reglas de la empresa cuando se crea o cambia, y señala el que no cumple.[^what-is-aws-config] Inspector busca fallas conocidas en el software de los servidores, y los examina otra vez cuando se publica una nueva que los afecta.[^what-is-inspector]',
          en: 'Config compares each resource with the company’s rules when it is created or changed, and flags the ones that don’t comply.[^what-is-aws-config] Inspector looks for known flaws in the servers’ software, and scans them again when a new one that affects them is published.[^what-is-inspector]',
        },
      },
      {
        id: 'config-and-trusted-advisor',
        correct: false,
        text: {
          es: 'AWS Config y AWS Trusted Advisor',
          en: 'AWS Config and AWS Trusted Advisor',
        },
        why: {
          es: 'Config sí sirve para la norma de los discos. Trusted Advisor recomienda mejoras para toda la cuenta, como gastar menos o cerrar huecos de seguridad.[^aws-trusted-advisor] Buscar fallas publicadas en los programas de cada servidor es el trabajo de Inspector.',
          en: 'Config is right for the rule about the disks. Trusted Advisor recommends improvements for the whole account, such as spending less or closing security gaps.[^aws-trusted-advisor] Looking for published flaws in the programs on each server is Inspector’s job.',
        },
      },
      {
        id: 'cloudtrail-and-inspector',
        correct: false,
        text: {
          es: 'AWS CloudTrail y Amazon Inspector',
          en: 'AWS CloudTrail and Amazon Inspector',
        },
        why: {
          es: 'Inspector sí sirve para los programas. CloudTrail registra quién creó o cambió un disco, y cuándo.[^cloudtrail-user-guide] Ayuda a saber quién rompió la norma, pero no compara el disco con ella.',
          en: 'Inspector is right for the programs. CloudTrail records who created or changed a disk, and when.[^cloudtrail-user-guide] It helps you find out who broke the rule, but it doesn’t compare the disk with it.',
        },
      },
      {
        id: 'cloudtrail-and-trusted-advisor',
        correct: false,
        text: {
          es: 'AWS CloudTrail y AWS Trusted Advisor',
          en: 'AWS CloudTrail and AWS Trusted Advisor',
        },
        why: {
          es: 'La empresa tendría la lista de quién hizo cada cambio y unos consejos generales. Le faltarían las dos respuestas que busca: qué discos incumplen su norma y qué programas tienen una falla.',
          en: 'The company would have a list of who made each change and some general advice. It would be missing both answers it wants: which disks break its rule and which programs have a flaw.',
        },
      },
    ],
  },
  {
    id: 'exam-quit-smoking-app',
    type: 'single',
    task: '5.2',
    lesson: 'data-governance',
    prompt: {
      es: 'Una aplicación que ayuda a dejar de fumar guarda las conversaciones en Amazon S3, en la Región de Estocolmo, que está en la Unión Europea (UE). Una regla borra cada conversación a los 30 meses. Las solicitudes van a un modelo de Amazon Bedrock con el perfil de inferencia global, y AWS CloudTrail registra cada cambio en la cuenta. ¿Qué norma de la empresa incumple la aplicación?',
      en: 'An app that helps people quit smoking keeps its conversations in Amazon S3, in the Stockholm Region, which is in the European Union (EU). A rule deletes each conversation at 30 months. Requests go to a model in Amazon Bedrock with the global inference profile, and AWS CloudTrail records each change in the account. Which of the company’s rules does the app break?',
    },
    options: [
      {
        id: 'store-in-eu',
        correct: false,
        text: {
          es: 'Guardar las conversaciones dentro de la UE',
          en: 'Store the conversations inside the EU',
        },
        why: {
          es: 'Lo que se guarda en S3 no sale de la Región elegida si nadie lo mueve o lo copia.[^what-is-s3] La empresa eligió Estocolmo, así que esta norma se cumple.',
          en: 'What is stored in S3 doesn’t leave the chosen Region unless someone moves it or copies it.[^what-is-s3] The company chose Stockholm, so this rule is met.',
        },
      },
      {
        id: 'process-in-eu',
        correct: true,
        text: {
          es: 'Procesar las solicitudes dentro de la UE',
          en: 'Process the requests inside the EU',
        },
        why: {
          es: 'El perfil global puede enviar una solicitud a cualquier Región comercial del mundo que admita el modelo.[^cross-region-inference] El perfil geográfico de la UE la mantendría en esa zona.[^geographic-cross-region-inference] Guardar en Estocolmo no decide dónde se procesa.',
          en: 'The global profile can send a request to any commercial Region in the world that supports the model.[^cross-region-inference] The EU geographic profile would keep it in that area.[^geographic-cross-region-inference] Storing in Stockholm doesn’t decide where the processing happens.',
        },
      },
      {
        id: 'keep-24-to-36',
        correct: false,
        text: {
          es: 'Conservar cada conversación entre 24 y 36 meses',
          en: 'Keep each conversation for between 24 and 36 months',
        },
        why: {
          es: 'A los 30 meses ya pasó el mínimo y todavía no llega el máximo. Una regla del ciclo de vida de S3 la borra en esa fecha sin que nadie tenga que acordarse.[^object-lifecycle-mgmt]',
          en: 'At 30 months the minimum has passed and the maximum is still ahead. An S3 lifecycle rule deletes it on that date without anyone having to remember.[^object-lifecycle-mgmt]',
        },
      },
      {
        id: 'record-permissions',
        correct: false,
        text: {
          es: 'Registrar quién cambia los permisos de la cuenta',
          en: 'Record who changes the permissions in the account',
        },
        why: {
          es: 'Cambiar un permiso es una acción en la cuenta, y CloudTrail registra quién la hizo y cuándo.[^cloudtrail-user-guide]',
          en: 'Changing a permission is an action in the account, and CloudTrail records who did it and when.[^cloudtrail-user-guide]',
        },
      },
    ],
  },
  {
    id: 'exam-air-conditioning-scope',
    type: 'single',
    task: '5.2',
    lesson: 'compliance-on-aws',
    prompt: {
      es: 'Una empresa que repara aires acondicionados creó un asistente para sus técnicos. El asistente busca en los manuales y llama a un modelo de Amazon Bedrock tal como viene, así que está en el ámbito 3 de la Matriz de ámbito de seguridad de la IA generativa. La política de la empresa manda adelantar la revisión si un cambio lleva el asistente a otro ámbito. En marzo, la empresa agregará 2,000 notas de reparación a los documentos en los que busca el asistente. En junio hará un ajuste fino (refinamiento) del modelo con esas mismas notas. ¿Con qué cambios hay que adelantar la revisión?',
      en: 'A company that repairs air conditioners built an assistant for its technicians. It searches the manuals and calls an Amazon Bedrock model as is, so it is in scope 3 of the Generative AI Security Scoping Matrix. The company’s policy says to bring the review forward if a change moves the assistant to another scope. In March the company will add 2,000 repair notes to the documents the assistant searches. In June it will fine-tune the model on those same notes. Which changes bring the review forward?',
    },
    options: [
      {
        id: 'only-june',
        correct: true,
        text: {
          es: 'Solo con el de junio',
          en: 'Only the one in June',
        },
        why: {
          es: 'En junio el modelo aprende de las notas, y el asistente pasa al ámbito 4.[^scoping-matrix-blog] AWS aconseja proteger ese modelo igual que el más delicado de los datos con que se ajustó.[^generative-ai-scoping-matrix] La revisión tiene que decidir quién puede usarlo.',
          en: 'In June the model learns from the notes, and the assistant moves to scope 4.[^scoping-matrix-blog] AWS advises protecting that model as you would the most sensitive data it was tuned on.[^generative-ai-scoping-matrix] The review has to decide who may use it.',
        },
      },
      {
        id: 'only-march',
        correct: false,
        text: {
          es: 'Solo con el de marzo',
          en: 'Only the one in March',
        },
        why: {
          es: 'En marzo, la aplicación empieza a agregar al prompt las notas que encuentra. Es generación aumentada por recuperación (RAG), y AWS pone ese uso en el ámbito 3.[^generative-ai-scoping-matrix] El modelo sigue como estaba hasta junio.',
          en: 'In March the application starts adding the notes it finds to the prompt. This is retrieval augmented generation (RAG), and AWS puts that use in scope 3.[^generative-ai-scoping-matrix] The model stays as it was until June.',
        },
      },
      {
        id: 'both',
        correct: false,
        text: {
          es: 'Con los dos',
          en: 'Both of them',
        },
        why: {
          es: 'Las notas son las mismas, pero se usan de dos maneras. En marzo, el modelo las lee dentro del prompt y no aprende de ellas. El ámbito cambia cuando la empresa ajusta el modelo con sus datos.[^scoping-matrix-blog]',
          en: 'The notes are the same, but they are used in two ways. In March the model reads them inside the prompt and doesn’t learn from them. The scope changes when the company tunes the model on its own data.[^scoping-matrix-blog]',
        },
      },
      {
        id: 'neither',
        correct: false,
        text: {
          es: 'Con ninguno de los dos',
          en: 'Neither of them',
        },
        why: {
          es: 'El asistente y los técnicos son los mismos, pero el modelo no. Desde junio, la empresa usa una versión propia, ajustada con sus notas, y ese es el ámbito 4.[^scoping-matrix-blog]',
          en: 'The assistant and the technicians are the same, but the model is not. From June the company uses its own version, tuned on its notes, and that is scope 4.[^scoping-matrix-blog]',
        },
      },
    ],
  },
]
