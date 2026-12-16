import type { Lesson } from '@/lib/content/schema'

export const DATA_GOVERNANCE: Lesson = {
  id: 'data-governance',
  title: {
    es: 'Gobernar los datos es decidir dónde están y cuánto tiempo se guardan',
    en: 'Governing data means deciding where it lives and how long it is kept',
  },
  summary: {
    es: 'Para trabajar con un cliente nuevo, la dueña de una oficina que calcula sueldos tiene que cumplir cinco reglas sobre los datos. Cúmplalas con ella: prepare datos para la IA, póngales fecha de borrado, vea por qué no siempre se procesan donde se guardan y encuentre el registro que contesta cada pregunta.',
    en: 'To work with a new client, the owner of a payroll office has to follow five rules about data. Work through them with her: get data ready for AI, give it a deletion date, see why it isn’t always processed where it is stored, and find the record that answers each question.',
  },
  minutes: 32,
  reviewed: '2026-12-15',
  objectives: [
    {
      id: 'identify-practice-fixes-given',
      text: {
        es: 'Identificar la práctica que corrige un problema de datos: calidad, privacidad, acceso o integridad.',
        en: 'Identify the practice that fixes a given data problem: quality, privacy, access or integrity.',
      },
      tasks: ['5.1'],
      sections: ['safe-to-use'],
    },
    {
      id: 'choose-lifecycle-rule-meets',
      text: {
        es: 'Elegir una regla de ciclo de vida que cumpla un plazo mínimo y uno máximo de retención.',
        en: 'Choose a lifecycle rule that meets a minimum and a maximum retention period.',
      },
      tasks: ['5.2'],
      sections: ['a-date-to-leave', 'all-the-rules'],
    },
    {
      id: 'distinguish-region-where-data',
      text: {
        es: 'Distinguir la Región donde se guardan los datos de las Regiones donde se puede procesar una solicitud.',
        en: 'Distinguish the Region where data is stored from the Regions where a request may be processed.',
      },
      tasks: ['5.2'],
      sections: ['stored-and-processed', 'all-the-rules'],
    },
    {
      id: 'choose-record-answers-question',
      text: {
        es: 'Elegir el registro que responde una pregunta sobre una interacción con la IA.',
        en: 'Choose the record that answers a question about an AI interaction.',
      },
      tasks: ['5.1', '5.2'],
      sections: ['what-each-record-shows', 'all-the-rules'],
    },
  ],
  sections: [
    {
      id: 'safe-to-use',
      title: {
        es: 'Un dato listo para la IA es correcto, necesario y protegido',
        en: 'Data ready for AI is correct, necessary and protected',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Beatriz Nogueira tiene una oficina de nóminas (planillas, en algunos países) en Braga, Portugal: calcula los sueldos de los empleados de otras empresas. Su asistente explica los recibos de sueldo a los empleados de cuarenta tiendas. Cuando alguien pregunta «¿Por qué cobré menos este mes?», la aplicación busca su recibo, lo agrega al prompt y el modelo escribe la explicación.',
            en: 'Beatriz Nogueira runs a payroll office in Braga, Portugal: she works out the pay for other companies’ staff. Her assistant explains pay stubs to the employees of forty stores. When someone asks “Why did I get less this month?”, the application finds their pay stub, adds it to the prompt, and the model writes the explanation.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Una cadena de tiendas de ropa quiere contratarla y le envía un contrato con cinco reglas. Dicen cuánto tiempo se guardan los datos de sus empleados, dónde tienen que estar y qué debe poder mostrar Beatriz. Las reglas son de esta historia y no son la ley de ningún país. Decidir todo eso, y quién responde por cada decisión, es [[data-governance|gobernanza de datos]] (data governance). Beatriz empieza por revisar los datos, con cuatro prácticas:',
            en: 'A chain of clothing stores wants to hire her and sends a contract with five rules. They say how long its employees’ data is kept, where it has to be, and what Beatriz must be able to show. The rules belong to this story and are not the law of any country. Deciding all of that, and who answers for each decision, is [[data-governance|data governance]] (gobernanza de datos). Beatriz starts by checking the data itself, with four practices:',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: '**Calidad.** El dato es correcto. Una regla busca valores vacíos o imposibles, como un mes con 45 días trabajados. AWS Glue Data Quality aplica reglas así a una tabla, le da una puntuación y señala las filas que la bajaron.[^glue-data-quality]',
              en: '**Quality** (calidad). The data is correct. A rule looks for empty or impossible values, such as a month with 45 days worked. AWS Glue Data Quality applies rules like that to a table, gives it a score and points to the rows that lowered it.[^glue-data-quality]',
            },
            {
              es: '**Privacidad.** Las [[privacy-enhancing-technologies|tecnologías que mejoran la privacidad]] (privacy-enhancing technologies) dejan a la vista solo los datos personales que hacen falta. Usted puede borrar una columna, cambiar un nombre por un código u ocultar parte de un número. Con AWS Glue DataBrew, esos cambios se hacen en una tabla[^personal-information-protection] sin escribir código.[^what-is-databrew]',
              en: '**Privacy** (privacidad). [[privacy-enhancing-technologies|Privacy-enhancing technologies]] (tecnologías que mejoran la privacidad) leave only the necessary personal data in view. You can delete a column, swap a name for a code or mask part of a number. With AWS Glue DataBrew, you make those changes in a table[^personal-information-protection] without writing code.[^what-is-databrew]',
            },
            {
              es: '**Acceso.** Cada persona ve solo lo que necesita. AWS Lake Formation da permisos sobre tablas de datos guardados en AWS, y puede limitarlos a una columna, una fila o una celda.[^what-is-lake-formation] Así, quien revisa las horas no ve los sueldos.',
              en: '**Access** (acceso). Each person sees only what they need. AWS Lake Formation grants permissions on tables of data stored in AWS, and can limit them to a column, a row or a cell.[^what-is-lake-formation] That way, the person who checks the hours doesn’t see salaries.',
            },
            {
              es: '**Integridad.** Hay [[data-integrity|integridad de los datos]] (data integrity) cuando nada los ha cambiado por error ni sin permiso. Se comprueba con una suma de verificación (checksum), un valor corto que se calcula a partir del contenido. Si cambia un número del recibo, sale otra suma. Amazon S3 la calcula al recibir un documento y la compara con la que viene en el envío.[^checking-object-integrity]',
              en: '**Integrity** (integridad). [[data-integrity|Data integrity]] (integridad de los datos) means that the data hasn’t been changed by mistake or without permission. You check it with a checksum (suma de verificación), a short value worked out from the content. If one number on the pay stub changes, the checksum comes out different. Amazon S3 works it out when it receives a document and compares it with the one that came with the upload.[^checking-object-integrity]',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Así queda el recibo de una empleada antes de llegar al modelo. La aplicación sabe de quién es el código 0417, y el modelo no necesita saberlo para explicar un descuento.',
            en: 'This is what happens to one employee’s pay stub before it reaches the model. The application knows who code 0417 belongs to, and the model doesn’t need to know that to explain a deduction.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Un recibo antes y después de prepararlo',
            en: 'A pay stub before and after it is prepared',
          },
          columns: [
            { es: 'Dato', en: 'Data' },
            { es: 'En el recibo', en: 'On the pay stub' },
            { es: 'Lo que recibe el modelo', en: 'What the model gets' },
          ],
          rows: [
            [
              { es: 'Nombre', en: 'Name' },
              { es: 'Inês Carvalho', en: 'Inês Carvalho' },
              { es: 'Empleada 0417', en: 'Employee 0417' },
            ],
            [
              { es: 'Cuenta bancaria', en: 'Bank account' },
              { es: 'El número completo', en: 'The full number' },
              { es: 'Nada', en: 'Nothing' },
            ],
            [
              { es: 'Puesto', en: 'Job' },
              {
                es: 'Encargada de la tienda de Guimarães',
                en: 'Manager of the Guimarães store',
              },
              { es: 'Encargada de tienda', en: 'Store manager' },
            ],
            [
              { es: 'Horas y descuentos', en: 'Hours and deductions' },
              {
                es: '152 horas, 96 euros de descuento',
                en: '152 hours, 96 euros deducted',
              },
              { es: 'Lo mismo', en: 'The same' },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'Quitar el nombre no siempre basta',
            en: 'Removing the name is not always enough',
          },
          body: {
            es: 'La tienda de Guimarães tiene una sola encargada. Aunque el nombre ya no esté, «encargada de la tienda de Guimarães» señala a una persona, y por eso la tabla también quita la tienda. Antes de entregar una fila, lea juntos los datos que quedan y piense si alguien podría reconocer a la persona.',
            en: 'The Guimarães store has only one manager. Even with the name gone, “manager of the Guimarães store” points to one person, which is why the table removes the store too. Before you hand over a row, read all the remaining data as a whole and ask whether someone could recognize the person.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Cuando los datos sirven para entrenar un modelo, hay dos técnicas más. La privacidad diferencial (differential privacy) agrega a los datos o al entrenamiento pequeños cambios controlados, llamados ruido. Así cuesta reconocer a una persona, y también deducir, a partir del modelo terminado, si se usaron sus datos.[^nist-sp-800-226] Con el aprendizaje federado (federated learning), cada organización entrena donde están sus datos y comparte solo lo que el modelo aprendió.[^responsible-ai-lens-raisp02-bp02]',
            en: 'When data is used to train a model, there are two more techniques. Differential privacy (privacidad diferencial) adds small controlled changes, called noise, to the data or the training. That makes it hard to recognize one person, and hard to work out from the finished model whether their data was used.[^nist-sp-800-226] With federated learning (aprendizaje federado), each organization trains where its data already is and shares only what the model learned.[^responsible-ai-lens-raisp02-bp02]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-village-pharmacist',
            type: 'single',
            objective: 'identify-practice-fixes-given',
            prompt: {
              es: 'Una cadena de farmacias prepara una tabla de ausencias por enfermedad para que un modelo la resuma. Quitó los nombres y dejó el puesto, el pueblo y el motivo de la ausencia. En uno de los pueblos trabaja un solo farmacéutico. ¿Qué problema queda?',
              en: 'A pharmacy chain prepares a table of sick-leave records for a model to summarize. It removed the names but kept the job, the town and the reason for the leave. In one of the towns there is only one pharmacist. What problem is left?',
            },
            options: [
              {
                id: 'still-points',
                text: {
                  es: 'De privacidad: el puesto y el pueblo, juntos, todavía señalan a esa persona.',
                  en: 'Privacy: the job and the town, together, still point to that person.',
                },
                correct: true,
                why: {
                  es: 'Quien conozca el pueblo sabrá de quién es el motivo de la ausencia. Se arregla quitando el pueblo o poniendo solo la provincia.',
                  en: 'Anyone who knows the town will know whose medical reason it is. Removing the town, or giving only the province, fixes it.',
                },
              },
              {
                id: 'row-incomplete',
                text: {
                  es: 'De calidad: sin el nombre, la fila del farmacéutico quedó incompleta y no sirve.',
                  en: 'Quality: without the name, the pharmacist’s row is incomplete and can’t be used.',
                },
                correct: false,
                why: {
                  es: 'Para resumir los motivos no hace falta el nombre. Un problema de calidad sería un motivo vacío o una fecha imposible.',
                  en: 'The name isn’t needed to summarize the reasons. A quality problem would be an empty reason or an impossible date.',
                },
              },
              {
                id: 'not-the-original',
                text: {
                  es: 'De integridad: al quitar los nombres, la tabla ya no es igual a la original.',
                  en: 'Integrity: with the names removed, the table no longer matches the original.',
                },
                correct: false,
                why: {
                  es: 'La cadena hizo ese cambio a propósito. La integridad se pierde cuando algo cambia por error o sin permiso.',
                  en: 'The chain made that change on purpose. Integrity is lost when something changes by mistake or without permission.',
                },
              },
              {
                id: 'no-problem',
                text: {
                  es: 'Ninguno: una fila sin nombre ya no contiene datos personales de nadie.',
                  en: 'None: a row with no name no longer holds anybody’s personal data.',
                },
                correct: false,
                why: {
                  es: 'Un dato es personal si sirve para saber de quién habla. El nombre es una forma de saberlo, y hay otras.',
                  en: 'Data is personal if it can be used to tell who it is about. The name is one way to tell, and there are others.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'a-date-to-leave',
      title: {
        es: 'Cada dato necesita una fecha de salida',
        en: 'Every piece of data needs a deletion date',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Beatriz todavía tiene recibos de 2009, de una panadería que cerró hace años. Nadie los pide. Si alguien entrara en sus sistemas, se llevaría los sueldos y las cuentas bancarias de personas que ya no tienen nada que ver con ella.',
            en: 'Beatriz still has pay stubs from 2009, from a bakery that closed years ago. Nobody asks for them. If someone broke into her systems, they would walk off with the salaries and bank accounts of people who no longer have anything to do with her.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Los datos tienen un [[data-lifecycle|ciclo de vida]] (data lifecycle): llegan, se usan, se archivan y se borran. El tiempo que se conservan es la [[retention|retención]] (retention). Puede tener un mínimo, para poder mostrarlos si alguien los pide, y un máximo, para no conservar datos personales sin motivo. Una florería le pide guardar las hojas de horas de su personal al menos 2 años y borrarlas antes de 3. Beatriz decidió esto:',
            en: 'Data has a [[data-lifecycle|lifecycle]] (ciclo de vida de los datos): it arrives, it is used, it is archived and it is deleted. The time it is kept is its [[retention|retention]] (retención). Retention can have a minimum, so the data can be shown if someone asks, and a maximum, so personal data isn’t kept for no reason. A flower shop asks her to keep its staff’s timesheets for at least 2 years and delete them before 3. Beatriz decided this:',
          },
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              es: '**Llegan.** Revisa que estén completas y decide quién puede verlas.',
              en: '**They arrive.** She checks that they are complete and decides who can see them.',
            },
            {
              es: '**Se usan.** Quedan a mano durante 6 meses, que es cuando la gente pregunta por sus horas.',
              en: '**They are used.** They stay at hand for 6 months, which is when people ask about their hours.',
            },
            {
              es: '**Se archivan.** A los 6 meses pasan al archivo (archive), un almacenamiento que cuesta menos, donde abrir un documento puede tardar más.',
              en: '**They are archived.** At 6 months they move to the archive (archivo), storage that costs less, where a document can take longer to open.',
            },
            {
              es: '**Se borran.** A los 2 años y medio, cuando ya pasó el mínimo y todavía no llega el máximo.',
              en: '**They are deleted.** At 2 and a half years, after the minimum and before the maximum.',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Beatriz no tiene que recordar esas fechas. Cada mes escanea las hojas en un solo documento y lo pone en Amazon S3, que guarda documentos de cualquier tipo.[^what-is-s3] Una regla de S3 Lifecycle lo archiva y lo borra en las fechas que ella fijó.[^object-lifecycle-mgmt]',
            en: 'Beatriz doesn’t have to remember those dates. Each month she scans the timesheets into one document and puts it in Amazon S3, which stores files of any kind.[^what-is-s3] An S3 Lifecycle rule archives it and deletes it on the dates she set.[^object-lifecycle-mgmt]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Para el archivo usa Amazon S3 Glacier, tres clases de almacenamiento hechas para lo que se abre poco, donde guardar cuesta menos. En una de ellas, los documentos se abren enseguida. En las otras dos hay que pedirlos y esperar minutos u horas, y guardar cuesta menos todavía.[^glacier-storage-classes] Beatriz elige una de esas dos.',
            en: 'For the archive she uses Amazon S3 Glacier, three storage classes made for what is seldom opened, where keeping data costs less. In one of them, documents open right away. With the other two you have to request them and wait minutes or hours, and keeping data costs less still.[^glacier-storage-classes] Beatriz picks one of those two.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Los registros (logs), donde un sistema anota lo que va pasando, también se acumulan. Amazon CloudWatch Logs los conserva sin límite de tiempo mientras nadie fije un plazo.[^working-with-log-groups-and-streams]',
            en: 'Logs (registros), where a system writes down what happens, pile up too. Amazon CloudWatch Logs keeps them with no time limit until someone sets a retention period.[^working-with-log-groups-and-streams]',
          },
        },
        {
          kind: 'callout',
          tone: 'idea',
          title: {
            es: 'Guardar todo también es una decisión',
            en: 'Keeping everything is a decision too',
          },
          body: {
            es: 'Los datos que sobran se pagan cada mes y pueden filtrarse. Si hay un plazo máximo, guardarlos de más es incumplirlo. Y si Beatriz borra antes del mínimo, se queda sin nada que mostrar. Por eso pregunta por los dos plazos antes de escribir la regla.',
            en: 'Data you don’t need costs money every month and can leak. If there is a maximum, keeping the data longer breaks it. And if Beatriz deletes before the minimum, she has nothing to show. So she asks about both limits before she writes the rule.',
          },
        },
      ],
    },
    {
      id: 'stored-and-processed',
      title: {
        es: 'Guardar los datos en una Región no decide dónde se procesan',
        en: 'Storing data in a Region does not decide where it is processed',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Una regla del contrato exige guardar y procesar los datos dentro de la Unión Europea. El lugar del mundo donde están los datos, junto con las reglas que dicen dónde pueden estar, es la [[data-residency|residencia de datos]] (data residency). Beatriz cree que ya cumple, porque sus documentos están en la Región de Fráncfort. Una Región de AWS (AWS Region) es una zona del mundo donde AWS tiene centros de datos.',
            en: 'One rule in the contract says that data must be stored and processed inside the European Union. Where in the world data is, along with the rules that say where it is allowed to be, is [[data-residency|data residency]] (residencia de datos). Beatriz thinks she already complies, because her documents are in the Frankfurt Region. An AWS Region (Región de AWS) is an area of the world where AWS has data centers.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Eso resuelve la mitad. Lo que guarda en S3 no sale de la Región que eligió, salvo que ella lo pase o lo copie a otra.[^what-is-s3] Pero cada pregunta viaja hasta un modelo con los datos del recibo dentro del prompt, y ese modelo puede trabajar en otro lugar.',
            en: 'That takes care of half of it. What she keeps in S3 doesn’t leave the Region she chose unless she moves it or copies it to another.[^what-is-s3] But each question travels to a model with the pay stub’s data inside the prompt, and that model may be working somewhere else.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Con la inferencia entre Regiones (cross-Region inference) de Amazon Bedrock, AWS reparte las solicitudes entre varias Regiones para tener más capacidad. El perfil de inferencia (inference profile) que usted elige dice hasta dónde pueden llegar, y hay dos rutas. Con un perfil geográfico (geographic), pueden procesarse en varias Regiones de un área más amplia, como la Unión Europea. Con uno global, pueden ir a Regiones de todo el mundo donde esté disponible el modelo.[^cross-region-inference] Hay una tercera ruta, sin reparto: todo se procesa en la Región a la que usted llama, siempre que el modelo se ofrezca ahí de esa forma.[^bedrock-regional-availability]',
            en: 'With cross-Region inference (inferencia entre Regiones) in Amazon Bedrock, AWS distributes requests across several Regions to have more capacity. The inference profile (perfil de inferencia) you choose says how far they can go, and there are two routes. With a geographic profile (perfil geográfico), they can be processed in several Regions of a wider area, such as the European Union. With a global one, they can go to Regions all over the world where the model is available.[^cross-region-inference] There is a third route that stays in one place: everything is processed in the Region you call, as long as the model is offered that way there.[^bedrock-regional-availability]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Consulte en la página de cada modelo a qué Regiones puede llegar su perfil.[^inference-profiles-support] El 15 de diciembre de 2026, el perfil europeo de Claude Haiku 4.5 llegaba desde Fráncfort a seis Regiones, todas en países de la Unión Europea. Una solicitud enviada desde Londres podía procesarse también en la propia Londres, que está fuera de la Unión Europea.[^claude-haiku-4-5-card]',
            en: 'Check each model’s page to see which Regions its profile can reach.[^inference-profiles-support] On December 15, 2026, the European profile of Claude Haiku 4.5 reached six Regions from Frankfurt, all in European Union countries. A request sent from London could also be processed in London itself, which is outside the European Union.[^claude-haiku-4-5-card]',
          },
        },
        {
          kind: 'callout',
          tone: 'idea',
          title: {
            es: 'Haga dos preguntas',
            en: 'Ask two questions',
          },
          body: {
            es: '¿Dónde se guardan los datos? Para sus documentos, la respuesta es la Región que eligió en S3. ¿Dónde trabaja el modelo? Eso depende de la ruta de las solicitudes. Un contrato puede limitar lo primero, lo segundo o las dos cosas.',
            en: 'Where is the data stored? For your documents, the answer is the Region you chose in S3. Where does the model work? That depends on the route of the requests. A contract can limit the first, the second or both.',
          },
        },
      ],
    },
    {
      id: 'what-each-record-shows',
      title: {
        es: 'CloudTrail anota quién llamó y otro registro, qué se dijo',
        en: 'CloudTrail records who called, and another log keeps what was said',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Otra regla pide que Beatriz pueda mostrar durante 60 días lo que dijo el asistente, y que a los 90 ya no exista. Para eso necesita un [[audit-trail|seguimiento de auditoría]] (audit trail): registros que permiten saber quién hizo qué y cuándo. En AWS, esa información está repartida en varios registros.',
            en: 'Another rule asks Beatriz to be able to show, for 60 days, what the assistant said, and to have it gone by 90. For that she needs an [[audit-trail|audit trail]] (seguimiento de auditoría): records that let you know who did what and when. In AWS, that information is spread over several records.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Dónde buscar cada respuesta',
            en: 'Where to look for each answer',
          },
          columns: [
            { es: 'Pregunta', en: 'Question' },
            { es: 'Registro', en: 'Record' },
            { es: '¿Viene activado?', en: 'On by default?' },
          ],
          rows: [
            [
              {
                es: '¿Quién llamó al modelo, cuándo y desde qué dirección de internet?',
                en: 'Who called the model, when, and from which internet address?',
              },
              {
                es: 'AWS CloudTrail[^logging-using-cloudtrail]',
                en: 'AWS CloudTrail[^logging-using-cloudtrail]',
              },
              {
                es: 'Sí. Muestra los últimos 90 días[^view-cloudtrail-events]',
                en: 'Yes. It shows the last 90 days[^view-cloudtrail-events]',
              },
            ],
            [
              {
                es: '¿Qué se le pidió al modelo y qué respondió?',
                en: 'What was asked of the model, and what did it answer?',
              },
              {
                es: 'Registro de invocaciones (model invocation logging)[^bedrock-invocation-logging]',
                en: 'Model invocation logging (registro de invocaciones)[^bedrock-invocation-logging]',
              },
              {
                es: 'No. Alguien tiene que activarlo',
                en: 'No. Someone has to turn it on',
              },
            ],
            [
              {
                es: '¿Cuántas solicitudes hubo, cuánto tardaron y cuántas fallaron?',
                en: 'How many requests were there, how long did they take and how many failed?',
              },
              {
                es: 'Mediciones de Amazon CloudWatch, también llamadas métricas (metrics)[^bedrock-runtime-metrics]',
                en: 'Amazon CloudWatch metrics (mediciones o métricas)[^bedrock-runtime-metrics]',
              },
              { es: 'Sí', en: 'Yes' },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'CloudTrail anota acciones hechas en la cuenta de AWS, como llamar a un modelo o apagar un registro. Ahí, «quién» es un usuario o un programa de la cuenta. El empleado que escribió la pregunta no aparece, porque él habla con la aplicación de Beatriz.',
            en: 'CloudTrail records actions taken in the AWS account, such as calling a model or turning a log off. There, “who” is a user or a program in the account. The employee who typed the question doesn’t appear, because they talk to Beatriz’s application.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Qué llamadas anota cada registro depende de cómo se conecta la aplicación con Amazon Bedrock y de lo que alguien haya configurado.[^logging-using-cloudtrail][^logging-cloudtrail-mantle][^bedrock-invocation-logging] Por eso, el día en que activa el registro de invocaciones, Beatriz le hace una pregunta al asistente y comprueba que la conversación haya quedado ahí.',
            en: 'Which calls each log records depends on how the application connects to Amazon Bedrock and on what someone has set up.[^logging-using-cloudtrail][^logging-cloudtrail-mantle][^bedrock-invocation-logging] So the day she turns on model invocation logging, Beatriz asks the assistant a question and checks that the conversation is there.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Las mediciones sirven para la **supervisión** (monitoring): usted ya sabe qué número le importa, y una alarma de CloudWatch avisa cuando ese número pasa de un límite.[^cloudwatch-alarms] La de Beatriz suena si fallan más de 5 de cada 100 solicitudes. La **observación** (observation) es leer los registros para entender algo que nadie había pensado en medir. Un lunes, Beatriz lee veinte conversaciones y descubre que varios empleados no entienden la línea «ajuste» del recibo.',
            en: 'Metrics are for **monitoring** (supervisión): you already know which number matters, and a CloudWatch alarm warns you when that number passes a limit.[^cloudwatch-alarms] Beatriz’s goes off if more than 5 in every 100 requests fail. **Observation** (observación) is reading through the logs to understand something nobody had thought to measure. One Monday, Beatriz reads twenty conversations and finds out that several employees don’t understand the “adjustment” line on their pay stub.',
          },
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'El registro de invocaciones es otro lugar con datos personales',
            en: 'The invocation log is one more place with personal data',
          },
          body: {
            es: 'Las conversaciones pueden traer nombres, sueldos y quejas. El mismo día que active el registro, decida quién puede leerlo y cuándo se borra cada conversación. Aparte de su registro, AWS puede conservar los mensajes por un tiempo, según el modelo y la configuración de retención de Amazon Bedrock.[^bedrock-data-retention] Con un perfil geográfico, esa copia queda en la Región donde se procesó la solicitud.[^geographic-cross-region-inference]',
            en: 'Conversations can contain names, salaries and complaints. The same day you turn the log on, decide who can read it and when each conversation is deleted. Apart from your log, AWS may keep the messages for a time, depending on the model and on the retention setting in Amazon Bedrock.[^bedrock-data-retention] With a geographic profile, that copy stays in the Region where the request was processed.[^geographic-cross-region-inference]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-wrong-record',
            type: 'single',
            objective: 'choose-record-answers-question',
            prompt: {
              es: 'Una auditora quiere leer lo que el asistente de una agencia de viajes le escribió a un cliente el martes. Ese día estaban activados CloudTrail y el registro de invocaciones. El técnico le muestra la línea de CloudTrail de esa llamada. ¿Por qué no le sirve?',
              en: 'An auditor wants to read what a travel agency’s assistant wrote to a customer on Tuesday. That day, CloudTrail and model invocation logging were both on. The technician shows her the CloudTrail line for that call. Why doesn’t that help her?',
            },
            options: [
              {
                id: 'call-not-text',
                text: {
                  es: 'Dice quién llamó al modelo y cuándo. Las palabras están en el otro registro.',
                  en: 'It says who called the model and when. The words are in the other log.',
                },
                correct: true,
                why: {
                  es: 'Los dos registros se complementan. Con la hora que da CloudTrail, el técnico puede encontrar la conversación en el registro de invocaciones.',
                  en: 'The two logs complement each other. With the time CloudTrail gives, the technician can find the conversation in the invocation log.',
                },
              },
              {
                id: 'shown-later',
                text: {
                  es: 'Muestra primero la llamada. Las palabras se agregan a esa línea a los 90 días.',
                  en: 'It shows the call first. The words are added to that line after 90 days.',
                },
                correct: false,
                why: {
                  es: 'Los 90 días son el tiempo hacia atrás que CloudTrail muestra sin configurar nada. La línea no se completa después.',
                  en: 'The 90 days are how far back CloudTrail lets you look by default. The line isn’t filled in later.',
                },
              },
              {
                id: 'people-only',
                text: {
                  es: 'Anota lo que hacen las personas. Las llamadas de una aplicación no quedan ahí.',
                  en: 'It records what people do. Calls made by an application are not kept there.',
                },
                correct: false,
                why: {
                  es: 'También anota lo que hace un programa de la cuenta. Esa línea es justamente la llamada de la aplicación.',
                  en: 'It also records what a program in the account does. That line is the application’s own call.',
                },
              },
              {
                id: 'text-is-gone',
                text: {
                  es: 'Las palabras se pierden al llegar al cliente. Ningún registro las conserva.',
                  en: 'The words are lost once they reach the customer. No log keeps them.',
                },
                correct: false,
                why: {
                  es: 'Se perderían si nadie las guardara. Aquí el registro de invocaciones estaba activado ese día.',
                  en: 'They would be lost if nothing kept them. Here, model invocation logging was on that day.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'all-the-rules',
      title: {
        es: 'Cumplir cinco reglas a la vez obliga a elegir',
        en: 'Meeting five rules at once means choosing',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'El laboratorio trae las cinco reglas del contrato y empieza de cero: las fechas en «nunca», el registro de invocaciones apagado y los datos en Fráncfort, con el perfil global. Así se cumple una sola regla. Mueva las fechas, active el registro y elija el lugar y la ruta hasta cumplirlas todas. Fíjese en qué reglas fallan con «nunca» y en qué hace falta, además de guardar los datos en Fráncfort, para cumplir la regla 5.',
            en: 'The lab has the five rules in the contract and nothing is set up yet: the dates are set to “never”, model invocation logging is off, and the data is in Frankfurt, with the global profile. That meets only one rule. Move the dates, turn logging on and choose the place and the route until all five are met. Notice which rules fail with “never”, and what it takes, besides storing the data in Frankfurt, to meet rule 5.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'retention-timeline',
            tracks: [
              {
                id: 'payslips',
                name: {
                  es: 'Recibos de sueldo en S3',
                  en: 'Pay stubs in S3',
                },
                archive: {
                  stops: [90, 365, 730, 1825, 'never'],
                  start: 'never',
                },
                delete: {
                  stops: [365, 730, 1825, 2190, 'never'],
                  start: 'never',
                },
              },
              {
                id: 'conversations',
                name: {
                  es: 'Conversaciones en CloudWatch Logs',
                  en: 'Conversations in CloudWatch Logs',
                },
                delete: {
                  stops: [30, 60, 90, 365, 'never'],
                  start: 'never',
                },
                needsRecord: true,
              },
            ],
            record: {
              label: {
                es: 'Registro de invocaciones del modelo',
                en: 'Model invocation logging',
              },
            },
            places: [
              {
                id: 'frankfurt',
                name: {
                  es: 'Europa (Fráncfort)',
                  en: 'Europe (Frankfurt)',
                },
                area: 'eu',
              },
              {
                id: 'ireland',
                name: {
                  es: 'Europa (Irlanda)',
                  en: 'Europe (Ireland)',
                },
                area: 'eu',
              },
              {
                id: 'sao-paulo',
                name: {
                  es: 'América del Sur (São Paulo)',
                  en: 'South America (São Paulo)',
                },
                area: 'sa',
              },
            ],
            routes: [
              {
                id: 'global',
                name: {
                  es: 'Perfil global',
                  en: 'Global profile',
                },
                leavesArea: true,
              },
              {
                id: 'geographic',
                name: {
                  es: 'Perfil geográfico de la UE',
                  en: 'Geographic profile (EU)',
                },
                leavesArea: false,
                areas: ['eu'],
              },
              {
                id: 'same',
                name: {
                  es: 'Solo la misma Región',
                  en: 'Same Region only',
                },
                leavesArea: false,
              },
            ],
            area: {
              id: 'eu',
              name: {
                es: 'Unión Europea',
                en: 'European Union',
              },
            },
            rules: [
              {
                id: 'at-hand',
                text: {
                  es: 'Los recibos de los últimos 12 meses se abren enseguida',
                  en: 'Pay stubs from the last 12 months open right away',
                },
                why: {
                  es: 'Estos se piden a menudo, y sacarlos del archivo tarda más.',
                  en: 'These are asked for often, and getting them out of the archive takes longer.',
                },
                test: {
                  kind: 'days',
                  track: 'payslips',
                  event: 'archive',
                  min: 365,
                },
              },
              {
                id: 'cheap',
                text: {
                  es: 'A más tardar a los 2 años ya están en el archivo',
                  en: 'By the time they are 2 years old, they are in the archive',
                },
                why: {
                  es: 'Casi nadie los abre después, y el archivo cuesta menos.',
                  en: 'Almost nobody opens them after that, and the archive costs less.',
                },
                test: {
                  kind: 'days',
                  track: 'payslips',
                  event: 'archive',
                  max: 730,
                },
              },
              {
                id: 'five-years',
                text: {
                  es: 'Existen durante 5 años y desaparecen a más tardar a los 6',
                  en: 'They exist for 5 years and are gone by 6',
                },
                why: {
                  es: 'El contrato pide conservarlos y después borrarlos.',
                  en: 'The contract says to keep them and then to delete them.',
                },
                test: {
                  kind: 'days',
                  track: 'payslips',
                  event: 'delete',
                  min: 1825,
                  max: 2190,
                },
              },
              {
                id: 'proof',
                text: {
                  es: 'Durante 60 días se puede mostrar lo que dijo el asistente, y a los 90 ya no está',
                  en: 'What the assistant said can be shown for 60 days, and is gone by 90',
                },
                why: {
                  es: 'Sin registro no hay nada que mostrar. Sin fecha de borrado, se queda para siempre.',
                  en: 'Without the log there is nothing to show. Without a deletion date, it stays forever.',
                },
                test: {
                  kind: 'days',
                  track: 'conversations',
                  event: 'delete',
                  min: 60,
                  max: 90,
                  needsRecord: true,
                },
              },
              {
                id: 'in-europe',
                text: {
                  es: 'Los datos se guardan y se procesan dentro de la Unión Europea',
                  en: 'Data is stored and processed inside the European Union',
                },
                why: {
                  es: 'La Región dice dónde se guardan. La ruta dice dónde trabaja el modelo.',
                  en: 'The Region says where it is stored. The route says where the model works.',
                },
                test: {
                  kind: 'place',
                  area: 'eu',
                },
              },
            ],
            finding: {
              es: 'Con las fechas en «nunca» fallaban tres reglas, y una de ellas también necesitaba el registro encendido. Fráncfort con el perfil global incumplía otra.',
              en: 'The “never” dates broke three rules, and one of those also needed logging turned on. Frankfurt with the global profile broke another.',
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: '«Nunca» cumple cualquier plazo mínimo e incumple cualquier máximo. Varios planes cumplen las cinco reglas. En el suyo, Beatriz borra los recibos a los 5 años y las conversaciones a los 60 días, apenas se cumple el mínimo, para dejar margen antes del máximo. El laboratorio también acepta los 90 días, pero en CloudWatch Logs el borrado suele tardar hasta 72 horas más.[^working-with-log-groups-and-streams]',
            en: '“Never” meets any minimum period and breaks any maximum. Several plans meet all five rules. In hers, Beatriz deletes pay stubs at 5 years and conversations at 60 days, as soon as the minimum is met, to leave some room before the maximum. The lab accepts 90 days too, but in CloudWatch Logs a deletion typically takes up to 72 hours more.[^working-with-log-groups-and-streams]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El contrato ya lleva cuatro meses cuando un empleado dice que el asistente le prometió un bono hace 40 días. Beatriz abre la conversación, y ahí el asistente hablaba de un descuento. El empleado pide también una de hace tres meses. Esa ya no existe, como manda el contrato. Esa misma semana, Beatriz confirma que ninguna regla la obliga a conservar los recibos de la panadería y los borra.',
            en: 'The contract is four months old when an employee says that the assistant promised him a bonus 40 days ago. Beatriz opens the conversation, and in it the assistant was talking about a deduction. The employee also asks for one from three months ago. That one no longer exists, as the contract requires. That same week, Beatriz confirms that no rule makes her keep the bakery’s pay stubs, and deletes them.',
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'Cuatro prácticas dejan listos los datos: calidad (son correctos), privacidad (solo los necesarios), acceso (solo quien los necesita) e integridad (nada los cambió por error ni sin permiso).',
      en: 'Four practices get data ready: quality (it is correct), privacy (only what is needed), access (only the people who need it) and integrity (it hasn’t been changed by mistake or without permission).',
    },
    {
      es: 'Quitar el nombre no basta si los demás datos, leídos juntos, señalan a una persona.',
      en: 'Removing the name is not enough if the rest of the data, read together, points to one person.',
    },
    {
      es: 'La retención puede tener un mínimo y un máximo. Una regla de S3 Lifecycle archiva y borra en las fechas que usted fija.',
      en: 'Retention can have a minimum and a maximum. An S3 Lifecycle rule archives and deletes on the dates you set.',
    },
    {
      es: 'La Región de S3 decide dónde se guardan sus documentos. La ruta de la solicitud decide dónde puede trabajar el modelo: en una sola Región, dentro de un área como la Unión Europea o en cualquier parte del mundo donde esté disponible.',
      en: 'The S3 Region decides where your documents are stored. The route of the request decides where the model may work: in a single Region, inside an area such as the European Union or anywhere in the world where it is available.',
    },
    {
      es: 'CloudTrail dice quién llamó y cuándo. El registro de invocaciones guarda lo que se pidió y lo que se respondió, si alguien lo activó. Las mediciones de CloudWatch dicen cuántas solicitudes hubo, cuánto tardaron y cuántas fallaron.',
      en: 'CloudTrail says who called and when. Model invocation logging keeps what was asked and answered, if someone turned it on. CloudWatch metrics say how many requests there were, how long they took and how many failed.',
    },
    {
      es: 'Un registro con conversaciones también guarda datos personales. Decida quién lo lee y cuándo se borra el mismo día que lo active.',
      en: 'A log of conversations holds personal data too. Decide who reads it and when it is deleted the same day you turn it on.',
    },
  ],
  terms: [
    {
      id: 'data-governance',
      term: { es: 'gobernanza de datos', en: 'data governance' },
      definition: {
        es: 'Reglas de una organización sobre sus datos: de dónde vienen, dónde están, quién los usa, cuánto tiempo se guardan y quién responde por ellos.',
        en: 'An organization’s rules about its data: where it comes from, where it is, who uses it, how long it is kept and who answers for it.',
      },
    },
    {
      id: 'privacy-enhancing-technologies',
      term: {
        es: 'tecnologías que mejoran la privacidad',
        en: 'privacy-enhancing technologies',
      },
      definition: {
        es: 'Técnicas para usar datos sin exponer a las personas, como ocultar un número, cambiar un nombre por un código o agregar ruido.',
        en: 'Techniques for using data without exposing people, such as masking a number, swapping a name for a code or adding noise.',
      },
    },
    {
      id: 'data-integrity',
      term: { es: 'integridad de los datos', en: 'data integrity' },
      definition: {
        es: 'Que nada haya cambiado los datos por error ni sin permiso. Una suma de verificación ayuda a comprobarlo.',
        en: 'The data hasn’t been changed by mistake or without permission. A checksum helps to check it.',
      },
    },
    {
      id: 'data-lifecycle',
      term: { es: 'ciclo de vida de los datos', en: 'data lifecycle' },
      definition: {
        es: 'Etapas por las que pasan los datos: llegan, se usan, se archivan y se borran.',
        en: 'The stages data goes through: it arrives, it is used, it is archived and it is deleted.',
      },
    },
    {
      id: 'retention',
      term: { es: 'retención', en: 'retention' },
      definition: {
        es: 'Tiempo que se conserva un dato antes de borrarlo. Puede tener un mínimo y un máximo.',
        en: 'How long data is kept before it is deleted. It can have a minimum and a maximum.',
      },
    },
    {
      id: 'data-residency',
      term: { es: 'residencia de datos', en: 'data residency' },
      definition: {
        es: 'Lugar del mundo donde los datos se guardan y se procesan, y las reglas que dicen dónde pueden estar.',
        en: 'Where in the world data is stored and processed, and the rules that say where it is allowed to be.',
      },
    },
    {
      id: 'audit-trail',
      term: { es: 'seguimiento de auditoría', en: 'audit trail' },
      definition: {
        es: 'Registros que permiten saber quién hizo qué y cuándo.',
        en: 'Records that let you know who did what and when.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-negative-meter',
      type: 'single',
      objective: 'identify-practice-fixes-given',
      prompt: {
        es: 'El asistente de una empresa de agua le dijo a un vecino que este mes gastó −40 metros cúbicos. Nelly revisa la tabla: el medidor envió ese número y llegó sin cambios. ¿Qué práctica habría evitado la respuesta?',
        en: 'A water company’s assistant told a resident that he used −40 cubic meters this month. Nelly checks the table: the meter sent that number and it arrived unchanged. Which practice would have prevented the answer?',
      },
      hint: {
        es: 'El número no cambió en el camino. Piense en qué tiene de raro.',
        en: 'The number didn’t change on the way. Think about what is odd about it.',
      },
      options: [
        {
          id: 'flag-negatives',
          text: {
            es: 'Una regla de calidad que aparte los consumos menores que cero',
            en: 'A quality rule that sets aside any usage below zero',
          },
          correct: true,
          why: {
            es: 'Nadie consume agua en negativo. La regla señala esa fila antes de que el modelo la use, y alguien revisa el medidor.',
            en: 'Nobody uses a negative amount of water. The rule points to that row before the model uses it, and someone checks the meter.',
          },
        },
        {
          id: 'compare-checksums',
          text: {
            es: 'Una suma de verificación que compare la tabla con el envío del medidor',
            en: 'A checksum that compares the table with what the meter sent',
          },
          correct: false,
          why: {
            es: 'Las dos coincidirían. La suma confirma que el dato no cambió, y este ya salió mal del medidor.',
            en: 'The two would match. A checksum confirms that the data didn’t change, and this one was already wrong when it left the meter.',
          },
        },
        {
          id: 'row-permission',
          text: {
            es: 'Un permiso por fila para que cada vecino vea solo su consumo',
            en: 'A row permission so that each resident sees only their own usage',
          },
          correct: false,
          why: {
            es: 'Protege los datos de los demás vecinos. El que preguntó habría leído el mismo −40 en su propia fila.',
            en: 'It protects the other residents’ data. The one who asked would have read the same −40 in his own row.',
          },
        },
        {
          id: 'code-for-name',
          text: {
            es: 'Un código en lugar del nombre del vecino en cada fila de la tabla',
            en: 'A code in place of the resident’s name in each row of the table',
          },
          correct: false,
          why: {
            es: 'Cuida la privacidad y deja el consumo como estaba. El número equivocado llegaría igual al modelo.',
            en: 'It looks after privacy and leaves the usage as it was. The wrong number would still reach the model.',
          },
        },
      ],
    },
    {
      id: 'practice-gym-managers',
      type: 'single',
      objective: 'identify-practice-fixes-given',
      prompt: {
        es: 'Moisés tiene una sola tabla con las ventas y los sueldos de doce gimnasios. Cada gerente debe ver las ventas de su gimnasio y ningún sueldo. ¿Qué le conviene?',
        en: 'Moisés has a single table with the sales and the salaries of twelve gyms. Each manager should see the sales of their own gym and nobody’s salary. What should he use?',
      },
      hint: {
        es: 'El gimnasio cambia de fila en fila. El sueldo está en una columna.',
        en: 'The gym changes from row to row. Salaries are in one column.',
      },
      options: [
        {
          id: 'row-and-column',
          text: {
            es: 'Permisos por fila y por columna, con AWS Lake Formation',
            en: 'Row and column permissions, with AWS Lake Formation',
          },
          correct: true,
          why: {
            es: 'La fila limita el gimnasio y la columna esconde el sueldo. Así no hace falta mantener doce copias de la tabla.[^what-is-lake-formation]',
            en: 'The row limits the gym and the column hides the salaries. That way he doesn’t have to keep twelve copies of the table.[^what-is-lake-formation]',
          },
        },
        {
          id: 'quality-score',
          text: {
            es: 'Reglas sobre los sueldos, con AWS Glue Data Quality',
            en: 'Rules about the salaries, with AWS Glue Data Quality',
          },
          correct: false,
          why: {
            es: 'Esas reglas dicen si un sueldo parece equivocado. No deciden quién puede verlo.',
            en: 'Those rules say whether a salary looks wrong. They don’t decide who can see it.',
          },
        },
        {
          id: 'archive-pay',
          text: {
            es: 'Archivar los sueldos cada mes, con Amazon S3 Glacier',
            en: 'Archiving the salaries every month, with Amazon S3 Glacier',
          },
          correct: false,
          why: {
            es: 'Archivar cambia el costo y la espera. Quien tenga permiso para abrir la tabla seguiría viendo los sueldos.',
            en: 'Archiving changes the cost and the wait. Anyone with permission to open the table would still see the salaries.',
          },
        },
        {
          id: 'checksum-each',
          text: {
            es: 'Una suma de verificación por gerente, con Amazon S3',
            en: 'A checksum for each manager, with Amazon S3',
          },
          correct: false,
          why: {
            es: 'Sirve para saber si la tabla cambió. No le esconde nada a quien la abre.',
            en: 'It tells you whether the table changed. It doesn’t hide anything from the person who opens it.',
          },
        },
      ],
    },
    {
      id: 'practice-forgotten-log',
      type: 'single',
      objective: 'choose-lifecycle-rule-meets',
      prompt: {
        es: 'Desde el 1 de enero, Leonor envía las conversaciones de su asistente a CloudWatch Logs. La política de su empresa dice que se borran a los 90 días, pero nadie configuró un plazo. ¿Qué encuentra en noviembre?',
        en: 'Since January 1, Leonor has been sending her assistant’s conversations to CloudWatch Logs. Her company’s policy says they are deleted after 90 days, but nobody set a retention period. What does she find in November?',
      },
      hint: {
        es: 'Pregúntese cómo se enteraría CloudWatch Logs de esa política.',
        en: 'Ask yourself how CloudWatch Logs would find out about that policy.',
      },
      options: [
        {
          id: 'everything',
          text: {
            es: 'Todas las conversaciones desde enero',
            en: 'Every conversation since January',
          },
          correct: true,
          why: {
            es: 'Sin un plazo, CloudWatch Logs las conserva sin límite.[^working-with-log-groups-and-streams] Si Leonor fija 90 días, empezará a borrar las más viejas.',
            en: 'With no retention period set, CloudWatch Logs keeps them with no limit.[^working-with-log-groups-and-streams] If Leonor sets 90 days, it will start deleting the oldest ones.',
          },
        },
        {
          id: 'last-ninety',
          text: {
            es: 'Solo las de los últimos 90 días',
            en: 'Only those from the last 90 days',
          },
          correct: false,
          why: {
            es: 'Eso pide la política, pero CloudWatch Logs no la lee. Alguien tiene que convertirla en un plazo dentro del servicio.',
            en: 'That is what the policy asks for, but CloudWatch Logs doesn’t read it. Someone has to turn it into a retention period inside the service.',
          },
        },
        {
          id: 'archived-ones',
          text: {
            es: 'Las recientes a mano y las viejas en S3 Glacier',
            en: 'Recent ones at hand and old ones in S3 Glacier',
          },
          correct: false,
          why: {
            es: 'Para archivar en S3 Glacier hay que escribir una regla sobre datos guardados en S3. Aquí nadie escribió ninguna.',
            en: 'Archiving to S3 Glacier takes a rule about data kept in S3. Nobody wrote one here.',
          },
        },
        {
          id: 'only-counts',
          text: {
            es: 'Cuántas hubo cada mes, sin el texto',
            en: 'How many there were each month, without the text',
          },
          correct: false,
          why: {
            es: 'Eso dicen las mediciones de CloudWatch. Leonor envió las conversaciones completas a CloudWatch Logs.',
            en: 'That is what CloudWatch metrics show. Leonor sent whole conversations to CloudWatch Logs.',
          },
        },
      ],
    },
    {
      id: 'practice-change-route',
      type: 'single',
      objective: 'distinguish-region-where-data',
      prompt: {
        es: 'Una editorial de Dublín guarda sus manuscritos en Amazon S3, en la Región de Irlanda, y desde ahí llama a un modelo con el perfil global. Oriol cambia ese perfil por el geográfico de la Unión Europea. ¿Qué cambia?',
        en: 'A publisher in Dublin keeps its manuscripts in Amazon S3, in the Ireland Region, and calls a model from there with the global profile. Oriol changes that profile to the geographic one for the European Union. What changes?',
      },
      hint: {
        es: 'Un perfil decide sobre las solicitudes. Pregúntese si también mueve documentos.',
        en: 'A profile decides about requests. Ask yourself whether it moves documents too.',
      },
      options: [
        {
          id: 'where-model-works',
          text: {
            es: 'Dónde puede trabajar el modelo. Los manuscritos siguen en Irlanda.',
            en: 'Where the model may work. The manuscripts stay in Ireland.',
          },
          correct: true,
          why: {
            es: 'Antes una solicitud podía procesarse en otro continente. Ahora se procesa dentro del área europea que cubre el perfil.[^geographic-cross-region-inference]',
            en: 'Before, a request could be processed on another continent. Now it is processed inside the European area that the profile covers.[^geographic-cross-region-inference]',
          },
        },
        {
          id: 'manuscripts-spread',
          text: {
            es: 'Dónde se guardan los manuscritos. Ahora se reparten por el área.',
            en: 'Where the manuscripts are kept. Now they are spread over the area.',
          },
          correct: false,
          why: {
            es: 'El perfil reparte solicitudes. Lo guardado en S3 no sale de su Región si nadie lo pasa a otra.[^what-is-s3]',
            en: 'The profile spreads requests. What is kept in S3 doesn’t leave its Region unless someone moves it.[^what-is-s3]',
          },
        },
        {
          id: 'all-in-ireland',
          text: {
            es: 'Las dos cosas. Desde hoy todo se guarda y se procesa en Irlanda.',
            en: 'Both. From today everything is stored and processed in Ireland.',
          },
          correct: false,
          why: {
            es: 'El perfil geográfico puede usar varias Regiones del área. Para quedarse solo en Irlanda, Oriol tendría que elegir la ruta de una sola Región.',
            en: 'The geographic profile can use several Regions in the area. To stay in Ireland alone, Oriol would have to choose the single-Region route.',
          },
        },
        {
          id: 'nothing-changes',
          text: {
            es: 'Nada. El modelo ya trabajaba en Irlanda, junto a los manuscritos.',
            en: 'Nothing. The model already worked in Ireland, next to the manuscripts.',
          },
          correct: false,
          why: {
            es: 'Con el perfil global, la solicitud salía de Irlanda y podía procesarse en cualquier Región admitida. Estar junto a los documentos no la retenía.',
            en: 'With the global profile, the request left from Ireland and could be processed in any supported Region. Being next to the documents didn’t hold it there.',
          },
        },
      ],
    },
    {
      id: 'practice-taxi-alarm',
      type: 'single',
      objective: 'choose-record-answers-question',
      prompt: {
        es: 'Una empresa de taxis quiere recibir un aviso en cuanto falle más del 3% de las solicitudes de su asistente, sin que nadie esté mirando una pantalla. ¿Qué necesita?',
        en: 'A taxi company wants a warning as soon as more than 3% of its assistant’s requests fail, without anyone watching a screen. What does it need?',
      },
      hint: {
        es: 'La empresa ya sabe qué número le importa y desde qué valor.',
        en: 'The company already knows which number matters and from what value.',
      },
      options: [
        {
          id: 'metric-alarm',
          text: {
            es: 'Una alarma de CloudWatch sobre las solicitudes que fallan',
            en: 'A CloudWatch alarm on the requests that fail',
          },
          correct: true,
          why: {
            es: 'Esto es supervisión: un número conocido, un límite y un aviso automático.[^cloudwatch-alarms]',
            en: 'This is monitoring: a known number, a limit and an automatic warning.[^cloudwatch-alarms]',
          },
        },
        {
          id: 'weekly-reading',
          text: {
            es: 'Una persona que lea cada lunes las conversaciones con fallas',
            en: 'A person who reads the conversations with failures every Monday',
          },
          correct: false,
          why: {
            es: 'Eso es observación. Sirve para descubrir problemas que nadie pensó en medir, y llegaría días después de la falla.',
            en: 'That is observation. It helps you discover problems nobody thought to measure, and it would come days after the failure.',
          },
        },
        {
          id: 'who-called',
          text: {
            es: 'La lista de CloudTrail con quién hizo las llamadas que fallan',
            en: 'The CloudTrail list of who made the calls that fail',
          },
          correct: false,
          why: {
            es: 'La lista queda ahí hasta que alguien la abra. Ayuda después, para saber quién hizo algo y cuándo.',
            en: 'The list sits there until someone opens it. It helps afterward, to find out who did something and when.',
          },
        },
        {
          id: 'keep-text',
          text: {
            es: 'El registro de invocaciones, conservado durante un año',
            en: 'Model invocation logging, kept for a whole year',
          },
          correct: false,
          why: {
            es: 'Guarda lo que se dijo, y activarlo no envía avisos. Un año de conversaciones son, además, muchos datos personales que cuidar.',
            en: 'It keeps what was said, and turning it on doesn’t send warnings. A year of conversations is also a lot of personal data to look after.',
          },
        },
      ],
    },
    {
      id: 'practice-cloudtrail-answers',
      type: 'multiple',
      objective: 'choose-record-answers-question',
      prompt: {
        es: 'En la cuenta de AWS de una imprenta, CloudTrail anota las llamadas de su asistente de chat al modelo, y nadie ha activado ningún otro registro. Nelly abre CloudTrail. ¿Qué dos preguntas sobre la semana pasada puede contestar ahí? Elija dos.',
        en: 'In a print shop’s AWS account, CloudTrail records the calls its chat assistant makes to the model, and nobody has turned on any other log. Nelly opens CloudTrail. Which two questions about last week can she answer there? Choose two.',
      },
      hint: {
        es: 'CloudTrail anota acciones hechas en la cuenta: quién y cuándo.',
        en: 'CloudTrail records actions taken in the account: who and when.',
      },
      options: [
        {
          id: 'which-program',
          text: {
            es: 'Qué programa de la cuenta llamó al modelo el jueves',
            en: 'Which program in the account called the model on Thursday',
          },
          correct: true,
          why: {
            es: 'CloudTrail anota esas llamadas. Cada una dice quién la hizo, a qué hora y desde qué dirección de internet.[^logging-using-cloudtrail]',
            en: 'CloudTrail records those calls. Each one says who made it, at what time and from which internet address.[^logging-using-cloudtrail]',
          },
        },
        {
          id: 'who-deleted',
          text: {
            es: 'Quién borró una base de conocimientos el viernes',
            en: 'Who deleted a knowledge base on Friday',
          },
          correct: true,
          why: {
            es: 'Borrar algo en Amazon Bedrock también es una acción de la cuenta. Como fue hace pocos días, sigue dentro de los 90 que se ven sin configurar nada.[^view-cloudtrail-events]',
            en: 'Deleting something in Amazon Bedrock is an action in the account too. It was only days ago, so it is still within the 90 days you can see by default.[^view-cloudtrail-events]',
          },
        },
        {
          id: 'what-it-said',
          text: {
            es: 'Qué le contestó el asistente a un cliente el martes',
            en: 'What the assistant answered a customer on Tuesday',
          },
          correct: false,
          why: {
            es: 'El texto estaría en el registro de invocaciones, y nadie lo activó. Activarlo hoy no recupera la semana pasada.',
            en: 'The text would be in model invocation logging, and nobody turned it on. Turning it on today doesn’t bring last week back.',
          },
        },
        {
          id: 'average-time',
          text: {
            es: 'Cuántos segundos tardaron las respuestas, en promedio',
            en: 'How many seconds the answers took, on average',
          },
          correct: false,
          why: {
            es: 'Nelly puede saberlo sin configurar nada, pero en las mediciones de CloudWatch.',
            en: 'Nelly can find that out without setting anything up, but in the CloudWatch metrics.',
          },
        },
        {
          id: 'was-it-true',
          text: {
            es: 'Si era cierto lo que el asistente dijo sobre los precios',
            en: 'Whether what the assistant said about prices was true',
          },
          correct: false,
          why: {
            es: 'Ningún registro lo dice. Hay que comparar la respuesta con la lista de precios.',
            en: 'No log says that. Someone has to compare the answer with the price list.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-truck-scale',
      type: 'single',
      objective: 'identify-practice-fixes-given',
      prompt: {
        es: 'Un aserradero pesa sus camiones y cada noche envía la lista de pesos a Amazon S3. Moisés sospecha que algunas listas no llegan como salieron de la báscula. ¿Qué se lo confirmaría?',
        en: 'A sawmill weighs its trucks and sends the list of weights to Amazon S3 every night. Moisés suspects that some lists don’t arrive the way they left the scale. What would confirm it?',
      },
      options: [
        {
          id: 'checksum-both-ends',
          text: {
            es: 'Comparar la suma de verificación de la lista antes y después del envío',
            en: 'Comparing the checksum of the list before and after it is sent',
          },
          correct: true,
          why: {
            es: 'Si un solo peso cambió en el camino, las dos sumas no coinciden. Es una comprobación de integridad.',
            en: 'If a single weight changed on the way, the two checksums don’t match. This is an integrity check.',
          },
        },
        {
          id: 'impossible-weights',
          text: {
            es: 'Aplicar una regla que señale los pesos vacíos, negativos o imposibles',
            en: 'Applying a rule that points out empty, negative or impossible weights',
          },
          correct: false,
          why: {
            es: 'Un camión de 18,200 kilos que llegó como 12,800 tiene un peso posible. La regla de calidad lo dejaría pasar.',
            en: 'A truck of 18,200 kilos that arrived as 12,800 has a possible weight. The quality rule would let it through.',
          },
        },
        {
          id: 'column-access',
          text: {
            es: 'Limitar por columna qué empleados pueden ver los pesos de la lista',
            en: 'Limiting by column which employees can see the weights on the list',
          },
          correct: false,
          why: {
            es: 'Reduce quién los ve. No dice si la lista de anoche llegó distinta.',
            en: 'It reduces who sees them. It doesn’t say whether last night’s list arrived different.',
          },
        },
        {
          id: 'driver-codes',
          text: {
            es: 'Cambiar por códigos los nombres de los conductores antes del envío',
            en: 'Replacing the drivers’ names with codes before the list is sent',
          },
          correct: false,
          why: {
            es: 'Protege a los conductores si alguien ve la lista. Los pesos podrían cambiar igual sin que nadie lo notara.',
            en: 'It protects the drivers if someone sees the list. The weights could still change without anyone noticing.',
          },
        },
      ],
    },
    {
      id: 'quiz-class-reviews',
      type: 'multiple',
      objective: 'identify-practice-fixes-given',
      prompt: {
        es: 'Un centro de idiomas quiere que un modelo resuma 300 opiniones sobre sus clases. Cada fila trae el nombre del alumno, su teléfono, el curso y la opinión. ¿Qué dos cambios reducen los datos personales que recibe el modelo? Elija dos.',
        en: 'A language school wants a model to summarize 300 opinions about its classes. Each row has the student’s name, their phone number, the course and the opinion. Which two changes reduce the personal data the model receives? Choose two.',
      },
      options: [
        {
          id: 'drop-phones',
          text: {
            es: 'Quitar la columna de teléfonos',
            en: 'Removing the phone number column',
          },
          correct: true,
          why: {
            es: 'El teléfono no ayuda a resumir una opinión. Lo que no se envía no se puede filtrar desde ahí.',
            en: 'A phone number doesn’t help to summarize an opinion. What isn’t sent can’t leak from there.',
          },
        },
        {
          id: 'names-to-codes',
          text: {
            es: 'Cambiar cada nombre por un código',
            en: 'Replacing each name with a code',
          },
          correct: true,
          why: {
            es: 'El centro conserva la lista que une códigos y nombres, y el modelo no la ve. Conviene buscar también nombres escritos dentro de las opiniones.',
            en: 'The school keeps the list that matches codes to names, and the model doesn’t see it. It also helps to look for names written inside the opinions.',
          },
        },
        {
          id: 'encrypt-stored',
          text: {
            es: 'Cifrar la tabla en S3, para que sin la clave no se pueda leer',
            en: 'Encrypting the table in S3, so it can’t be read without the key',
          },
          correct: false,
          why: {
            es: 'Protege la copia guardada si alguien la roba. Para hacer el resumen, la tabla se descifra, y el modelo lee los nombres y los teléfonos.',
            en: 'It protects the stored copy if someone steals it. To make the summary, the table is decrypted, and the model reads the names and phone numbers.',
          },
        },
        {
          id: 'ask-the-model',
          text: {
            es: 'Pedirle al modelo que no dé nombres',
            en: 'Asking the model not to give names',
          },
          correct: false,
          why: {
            es: 'Es una instrucción sobre la respuesta, y el modelo puede no cumplirla. Los datos ya le llegaron dentro del prompt.',
            en: 'It is an instruction about the answer, and the model may not follow it. The data has already reached it inside the prompt.',
          },
        },
        {
          id: 'checksum-table',
          text: {
            es: 'Calcular la suma de verificación de la tabla',
            en: 'Working out the checksum of the table',
          },
          correct: false,
          why: {
            es: 'Sirve para saber si la tabla cambió. El modelo recibiría exactamente las mismas columnas.',
            en: 'It tells you whether the table changed. The model would receive exactly the same columns.',
          },
        },
      ],
    },
    {
      id: 'quiz-crane-reports',
      type: 'single',
      objective: 'choose-lifecycle-rule-meets',
      prompt: {
        es: 'Una empresa de grúas tiene que conservar cada informe de inspección al menos 3 años y borrarlo antes de que cumpla 4. Casi nadie abre los que pasan de un año. ¿Qué regla de ciclo de vida respeta los dos plazos?',
        en: 'A crane company has to keep each inspection report for at least 3 years and delete it before it turns 4. Hardly anyone opens the ones over a year old. Which lifecycle rule meets both limits?',
      },
      options: [
        {
          id: 'three-and-a-half',
          text: {
            es: 'Archivar al año y borrar a los 3 años y medio',
            en: 'Archive at 1 year and delete at 3 and a half years',
          },
          correct: true,
          why: {
            es: 'Pasa del mínimo de 3 años y no llega al máximo de 4. Archivar al año además baja el costo de lo que ya casi nadie abre.',
            en: 'It goes past the 3-year minimum and doesn’t reach the 4-year maximum. Archiving at 1 year also lowers the cost of what hardly anyone opens.',
          },
        },
        {
          id: 'never-delete',
          text: {
            es: 'Archivar al año y no borrar ninguno, por prudencia',
            en: 'Archive at 1 year and delete none of them, to be safe',
          },
          correct: false,
          why: {
            es: 'Cumple el mínimo e incumple el máximo. El archivo cuesta menos, pero un informe archivado sigue existiendo.',
            en: 'It meets the minimum and breaks the maximum. The archive costs less, but an archived report still exists.',
          },
        },
        {
          id: 'two-and-a-half',
          text: {
            es: 'Archivar al año y borrar a los 2 años y medio',
            en: 'Archive at 1 year and delete at 2 and a half years',
          },
          correct: false,
          why: {
            es: 'Faltarían seis meses para llegar al mínimo. Si alguien pide un informe de hace casi 3 años, ya no está.',
            en: 'That is six months short of the minimum. If someone asks for a report from almost 3 years ago, it is gone.',
          },
        },
        {
          id: 'four-and-a-half',
          text: {
            es: 'Archivar a los 3 años y borrar a los 4 años y medio',
            en: 'Archive at 3 years and delete at 4 and a half years',
          },
          correct: false,
          why: {
            es: 'Los informes existirían seis meses después del máximo. Archivar a los 3 años no los quita.',
            en: 'The reports would exist for six months past the maximum. Archiving them at 3 years doesn’t remove them.',
          },
        },
      ],
    },
    {
      id: 'quiz-slow-recordings',
      type: 'single',
      objective: 'choose-lifecycle-rule-meets',
      prompt: {
        es: 'Un centro de reservas archiva sus grabaciones a los 30 días, en una clase de S3 Glacier que tarda horas en abrirlas. El equipo de calidad usa a diario las de los últimos 3 meses, y casi nadie abre las más viejas. Oriol quiere quitar esa espera sin pagar de más por las viejas. ¿Qué cambia?',
        en: 'A booking center archives its recordings at 30 days, in an S3 Glacier class that takes hours to open them. The quality team uses those from the last 3 months every day, and hardly anyone opens the older ones. Oriol wants to remove that wait without paying extra for the old ones. What does he change?',
      },
      options: [
        {
          id: 'archive-later',
          text: {
            es: 'La fecha de archivo: pasa de 30 días a 3 meses',
            en: 'The archive date: from 30 days to 3 months',
          },
          correct: true,
          why: {
            es: 'Las que se usan quedan a mano y las viejas siguen en el almacenamiento que cuesta menos. La fecha sale de cuánto tiempo se usan.',
            en: 'The ones in use stay at hand and the old ones stay in the storage that costs less. The date comes from how long they are used.',
          },
        },
        {
          id: 'no-archive',
          text: {
            es: 'La regla completa: deja todas a mano, sin archivar',
            en: 'The whole rule: all of them stay at hand, unarchived',
          },
          correct: false,
          why: {
            es: 'Se acabaría la espera, pero el centro pagaría más por guardar grabaciones que casi nadie abre.',
            en: 'The wait would end, but the center would pay more to keep recordings that hardly anyone opens.',
          },
        },
        {
          id: 'delete-early',
          text: {
            es: 'La acción: a los 30 días las borra en vez de archivarlas',
            en: 'The action: at 30 days it deletes them instead of archiving',
          },
          correct: false,
          why: {
            es: 'El equipo de calidad usa las de hasta 3 meses. Se quedaría sin dos tercios de las que necesita.',
            en: 'The quality team uses recordings up to 3 months old. It would lose two thirds of the ones it needs.',
          },
        },
        {
          id: 'closer-region',
          text: {
            es: 'La Región: guarda las grabaciones más cerca del equipo',
            en: 'The Region: it keeps the recordings closer to the team',
          },
          correct: false,
          why: {
            es: 'La espera viene de sacarlas del archivo, que tarda horas. La distancia suma muy poco a ese tiempo.',
            en: 'The wait comes from getting them out of the archive, which takes hours. Distance adds very little to that time.',
          },
        },
      ],
    },
    {
      id: 'quiz-where-is-it',
      type: 'single',
      objective: 'distinguish-region-where-data',
      prompt: {
        es: 'Leonor tiene una oficina contable en Brasil. Guarda las facturas en Amazon S3, en la Región de São Paulo, y desde ahí llama a un modelo con el perfil global. Un cliente pregunta dónde están sus facturas. ¿Qué respuesta es cierta?',
        en: 'Leonor has an accounting office in Brazil. She keeps the invoices in Amazon S3, in the São Paulo Region, and calls a model from there with the global profile. A client asks where his invoices are. Which answer is true?',
      },
      options: [
        {
          id: 'stored-here-processed-anywhere',
          text: {
            es: 'Se guardan en São Paulo, y el modelo puede procesarlas en otro continente.',
            en: 'They are stored in São Paulo, and the model may process them on another continent.',
          },
          correct: true,
          why: {
            es: 'Son dos decisiones distintas. Leonor eligió la Región de S3, y con el perfil global AWS elige dónde se procesa cada solicitud.[^cross-region-inference]',
            en: 'They are two separate decisions. Leonor chose the S3 Region, and with the global profile AWS picks where each request is processed.[^cross-region-inference]',
          },
        },
        {
          id: 'all-in-sao-paulo',
          text: {
            es: 'Se guardan y se procesan en São Paulo, porque Leonor eligió esa Región en S3.',
            en: 'They are stored and processed in São Paulo, because Leonor chose that Region in S3.',
          },
          correct: false,
          why: {
            es: 'Esa elección vale para lo guardado. Las solicitudes siguen la ruta del perfil, y este es global.',
            en: 'That choice holds for what is stored. Requests follow the route of the profile, and this one is global.',
          },
        },
        {
          id: 'inside-south-america',
          text: {
            es: 'Se guardan en São Paulo, y el modelo las procesa dentro de América del Sur.',
            en: 'They are stored in São Paulo, and the model processes them inside South America.',
          },
          correct: false,
          why: {
            es: 'Repartir dentro de un área con varias Regiones es lo que hace un perfil geográfico. El global no tiene esa frontera.',
            en: 'Spreading requests inside an area with several Regions is what a geographic profile does. The global one has no such border.',
          },
        },
        {
          id: 'stored-where-processed',
          text: {
            es: 'Se guardan en la última Región donde trabajó el modelo, que cambia cada vez.',
            en: 'They are stored in the last Region where the model worked, which changes each time.',
          },
          correct: false,
          why: {
            es: 'Las facturas no se mudan con cada pregunta. Siguen en la Región donde Leonor las guardó.',
            en: 'The invoices don’t move with each question. They stay in the Region where Leonor put them.',
          },
        },
      ],
    },
    {
      id: 'quiz-one-country',
      type: 'single',
      objective: 'distinguish-region-where-data',
      prompt: {
        es: 'Una fábrica de ascensores promete en un contrato que sus planos se guardan y se procesan en Italia. Los tiene en Amazon S3, en la Región de Milán, y su modelo se ofrece ahí por las tres rutas. ¿Cuál cumple el contrato?',
        en: 'An elevator maker promises in a contract that its plans are stored and processed in Italy. It keeps them in Amazon S3, in the Milan Region, and its model is offered there through all three routes. Which one meets the contract?',
      },
      options: [
        {
          id: 'single-region',
          text: {
            es: 'La de una sola Región, porque las solicitudes no salen de Milán',
            en: 'The single-Region one, because requests don’t leave Milan',
          },
          correct: true,
          why: {
            es: 'Guardar y procesar quedan en el mismo país. A cambio, la fábrica depende de la capacidad de esa única Región.[^bedrock-regional-availability]',
            en: 'Storing and processing both stay in the same country. In exchange, the company depends on the capacity of that one Region.[^bedrock-regional-availability]',
          },
        },
        {
          id: 'eu-profile',
          text: {
            es: 'La geográfica de la Unión Europea, porque Italia es parte de ella',
            en: 'The European Union’s geographic one, because Italy is part of it',
          },
          correct: false,
          why: {
            es: 'Cumpliría un contrato que pidiera la Unión Europea. Este pide un solo país, y el perfil puede usar Regiones de otros.',
            en: 'It would meet a contract that asked for the European Union. This one asks for a single country, and the profile can use Regions in others.',
          },
        },
        {
          id: 'global-profile',
          text: {
            es: 'La global, porque los planos siguen guardados en la Región de Milán',
            en: 'The global one, because the plans are still stored in the Milan Region',
          },
          correct: false,
          why: {
            es: 'Eso cumple la mitad de la promesa. La otra mitad habla de dónde se procesan.',
            en: 'That keeps half of the promise. The other half is about where they are processed.',
          },
        },
        {
          id: 'any-route',
          text: {
            es: 'Las tres, porque la fábrica llama al modelo desde la Región de Milán',
            en: 'All three, because the company calls the model from the Milan Region',
          },
          correct: false,
          why: {
            es: 'El lugar desde donde se llama es la salida. La ruta decide hasta dónde puede llegar la solicitud.',
            en: 'The place you call from is the starting point. The route decides how far the request can go.',
          },
        },
      ],
    },
    {
      id: 'quiz-log-turned-off',
      type: 'single',
      objective: 'choose-record-answers-question',
      prompt: {
        es: 'Un lunes, Nelly descubre que el registro de invocaciones de su empresa está apagado desde el jueves. Quiere saber qué usuario de la cuenta lo apagó. ¿Dónde lo busca?',
        en: 'One Monday, Nelly finds out that her company’s model invocation logging has been off since Thursday. She wants to know which user in the account turned it off. Where does she look?',
      },
      options: [
        {
          id: 'cloudtrail',
          text: {
            es: 'En CloudTrail, que anota las acciones hechas en la cuenta',
            en: 'In CloudTrail, which records the actions taken in the account',
          },
          correct: true,
          why: {
            es: 'Apagar un registro de Amazon Bedrock es una acción más, con usuario, fecha y hora.[^logging-using-cloudtrail]',
            en: 'Turning off a log in Amazon Bedrock is one more action, with a user, a date and a time.[^logging-using-cloudtrail]',
          },
        },
        {
          id: 'invocation-log',
          text: {
            es: 'En el mismo registro, que guarda todo hasta el momento de apagarse',
            en: 'In the same log, which keeps everything up to when it was turned off',
          },
          correct: false,
          why: {
            es: 'Ahí están las preguntas y las respuestas hasta el jueves. Los cambios de configuración de la cuenta no se anotan en él.',
            en: 'It has the questions and answers up to Thursday. Changes to the account’s settings are not recorded there.',
          },
        },
        {
          id: 'metrics',
          text: {
            es: 'En las mediciones de CloudWatch, que muestran la hora del cambio',
            en: 'In the CloudWatch metrics, which show the time of the change',
          },
          correct: false,
          why: {
            es: 'Las mediciones cuentan solicitudes, tiempos y errores. Son números y no traen el nombre de un usuario.',
            en: 'Metrics count requests, times and errors. They are numbers and don’t come with the name of a user.',
          },
        },
        {
          id: 'conversations',
          text: {
            es: 'En las conversaciones del jueves, que muestran quién estaba conectado',
            en: 'In Thursday’s conversations, which show who was connected',
          },
          correct: false,
          why: {
            es: 'Quien conversa con el asistente es un cliente o un empleado que pregunta. El registro se apaga en la cuenta de AWS, sin pasar por el asistente.',
            en: 'The person talking to the assistant is a customer or an employee with a question. Turning the log off happens in the AWS account, without going through the assistant.',
          },
        },
      ],
    },
    {
      id: 'quiz-pet-insurance-log',
      type: 'multiple',
      objective: 'choose-record-answers-question',
      prompt: {
        es: 'Una aseguradora de mascotas va a activar el registro de invocaciones y a enviarlo a CloudWatch Logs. Los clientes le escriben al asistente su nombre y su dirección. ¿Qué dos cosas debe decidir antes? Elija dos.',
        en: 'A pet insurance company is about to turn on model invocation logging and send it to CloudWatch Logs. Customers type their name and address to the assistant. Which two things should it decide first? Choose two.',
      },
      options: [
        {
          id: 'who-reads',
          text: {
            es: 'Qué personas podrán leer las conversaciones',
            en: 'Which people will be able to read the conversations',
          },
          correct: true,
          why: {
            es: 'El registro junta los datos de todos los clientes en un solo lugar. Limitar quién entra reduce el riesgo de que se filtren.',
            en: 'The log gathers every customer’s data in one place. Limiting who can get in lowers the risk of a leak.',
          },
        },
        {
          id: 'when-deleted',
          text: {
            es: 'A los cuántos días se borrará cada conversación',
            en: 'After how many days each conversation will be deleted',
          },
          correct: true,
          why: {
            es: 'Si nadie fija un plazo, CloudWatch Logs las conserva sin límite.[^working-with-log-groups-and-streams]',
            en: 'If nobody sets a retention period, CloudWatch Logs keeps them with no limit.[^working-with-log-groups-and-streams]',
          },
        },
        {
          id: 'turn-off-cloudtrail',
          text: {
            es: 'Cómo evitar que CloudTrail guarde otra copia de los mensajes',
            en: 'How to stop CloudTrail from keeping a second copy of the messages',
          },
          correct: false,
          why: {
            es: 'CloudTrail anota quién llamó y cuándo. Los mensajes no están ahí, así que no hay copia que evitar.',
            en: 'CloudTrail records who called and when. The messages aren’t there, so there is no copy to avoid.',
          },
        },
        {
          id: 'retrain',
          text: {
            es: 'Cada cuánto aprenderá el modelo de lo que quede registrado',
            en: 'How often the model will learn from what is logged',
          },
          correct: false,
          why: {
            es: 'El registro guarda texto para que lo lean personas. Activarlo no entrena el modelo.',
            en: 'The log keeps text for people to read. Turning it on doesn’t train the model.',
          },
        },
        {
          id: 'clean-metrics',
          text: {
            es: 'Qué nombres habrá que borrar de las mediciones de CloudWatch',
            en: 'Which names will have to be deleted from the CloudWatch metrics',
          },
          correct: false,
          why: {
            es: 'Las mediciones son números, como solicitudes o segundos. Lo que escriben los clientes no llega a ellas.',
            en: 'Metrics are numbers, such as requests or seconds. What customers type doesn’t reach them.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-quality-integrity',
      front: {
        es: '¿En qué se diferencian la calidad y la integridad de un dato?',
        en: 'How do data quality and data integrity differ?',
      },
      back: {
        es: 'Calidad: el dato es correcto. Integridad: nada lo cambió por error ni sin permiso. Un dato puede llegar intacto y estar mal.',
        en: 'Quality: the data is correct. Integrity: it hasn’t been changed by mistake or without permission. Data can arrive intact and still be wrong.',
      },
    },
    {
      id: 'card-name-removed',
      front: {
        es: 'Ya quitó los nombres de una tabla. ¿Qué falta revisar?',
        en: 'You have removed the names from a table. What is left to check?',
      },
      back: {
        es: 'Si los datos que quedan, leídos juntos, señalan a una persona: un puesto único, un pueblo pequeño.',
        en: 'Whether the data left, read together, points to one person: a job only one person has, a small town.',
      },
    },
    {
      id: 'card-lake-formation',
      front: {
        es: '¿Para qué sirve AWS Lake Formation?',
        en: 'What is AWS Lake Formation for?',
      },
      back: {
        es: 'Para dar permisos sobre una tabla completa o solo sobre una columna, una fila o una celda.',
        en: 'Granting permissions on a whole table, or only on a column, a row or a cell.',
      },
    },
    {
      id: 'card-retention',
      front: {
        es: '¿Por qué la retención puede tener un mínimo y un máximo?',
        en: 'Why can retention have both a minimum and a maximum?',
      },
      back: {
        es: 'El mínimo deja mostrar el dato si alguien lo pide. El máximo evita conservar datos personales sin motivo.',
        en: 'The minimum lets you show the data if someone asks. The maximum avoids keeping personal data for no reason.',
      },
    },
    {
      id: 'card-lifecycle-glacier',
      front: {
        es: '¿Qué hacen S3 Lifecycle y Amazon S3 Glacier?',
        en: 'What do S3 Lifecycle and Amazon S3 Glacier do?',
      },
      back: {
        es: 'S3 Lifecycle archiva y borra en las fechas que usted fija. S3 Glacier guarda por menos dinero lo que se abre poco.',
        en: 'S3 Lifecycle archives and deletes on the dates you set. S3 Glacier is cheaper storage for what is seldom opened.',
      },
    },
    {
      id: 'card-stored-processed',
      front: {
        es: 'Sus documentos están en una Región. ¿Se procesan ahí?',
        en: 'Your documents are in one Region. Are they processed there?',
      },
      back: {
        es: 'Depende de la ruta: una sola Región, un perfil geográfico, que reparte dentro de un área, o uno global.',
        en: 'It depends on the route: a single Region, a geographic profile, which spreads requests inside one area, or a global one.',
      },
    },
    {
      id: 'card-three-records',
      front: {
        es: 'CloudTrail, registro de invocaciones y mediciones de CloudWatch: ¿qué contesta cada uno?',
        en: 'CloudTrail, model invocation logging and CloudWatch metrics: what does each one answer?',
      },
      back: {
        es: 'Quién llamó y cuándo. Qué se pidió y qué se respondió. Cuántas solicitudes hubo, cuánto tardaron y cuántas fallaron.',
        en: 'Who called and when. What was asked and answered. How many requests there were, how long they took and how many failed.',
      },
    },
    {
      id: 'card-monitoring-observation',
      front: {
        es: '¿En qué se diferencian la supervisión y la observación?',
        en: 'How do monitoring and observation differ?',
      },
      back: {
        es: 'La supervisión sigue un número conocido y avisa. La observación lee los registros para entender algo que nadie había pensado en medir.',
        en: 'Monitoring follows a known number and warns you. Observation reads the logs to understand something nobody had thought to measure.',
      },
    },
  ],
}
