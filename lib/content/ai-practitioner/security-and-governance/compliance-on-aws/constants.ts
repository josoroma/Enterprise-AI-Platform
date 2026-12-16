import type { Lesson } from '@/lib/content/schema'

export const COMPLIANCE_ON_AWS: Lesson = {
  id: 'compliance-on-aws',
  title: {
    es: 'El informe de AWS no demuestra que usted cumple',
    en: 'An AWS report doesn’t prove you’re compliant',
  },
  summary: {
    es: 'Un comprador pide pruebas antes de firmar, y el informe de AWS contesta solo una parte. Para el resto hace falta saber qué servicio de AWS responde a cada pregunta de una auditoría, qué le toca proteger según cómo usa la IA y qué necesita una regla para seguir vigente.',
    en: 'A buyer wants proof before signing, and the AWS report answers only part of it. For the rest, you need to know which AWS service answers each question in an audit, what is yours to protect depending on how you use AI, and what keeps a rule working after it is written.',
  },
  minutes: 34,
  reviewed: '2026-12-15',
  objectives: [
    {
      id: 'separate-proof',
      text: {
        es: 'Distinguir la prueba que AWS da sobre su nube de la que tiene que reunir usted.',
        en: 'Distinguish the proof AWS gives about its cloud from the proof you have to gather yourself.',
      },
      tasks: ['5.2'],
      sections: ['two-kinds-of-proof'],
    },
    {
      id: 'choose-service',
      text: {
        es: 'Elegir entre AWS Artifact, AWS Config, AWS CloudTrail, Amazon Inspector y AWS Trusted Advisor según la pregunta de un auditor.',
        en: 'Choose among AWS Artifact, AWS Config, AWS CloudTrail, Amazon Inspector and AWS Trusted Advisor, based on an auditor’s question.',
      },
      tasks: ['5.2'],
      sections: ['one-question-each'],
    },
    {
      id: 'place-scope',
      text: {
        es: 'Ubicar un uso de la IA en uno de los cinco ámbitos de la Matriz de ámbito de seguridad de la IA generativa y decir qué tarea agrega.',
        en: 'Place a use of AI in one of the five scopes of the Generative AI Security Scoping Matrix and say which duty it adds.',
      },
      tasks: ['5.2'],
      sections: ['how-much-is-yours'],
    },
    {
      id: 'keep-protocol',
      text: {
        es: 'Describir lo que mantiene vigente un protocolo de gobernanza: políticas, revisiones con fecha, transparencia y capacitación.',
        en: 'Describe what keeps a governance protocol working: policies, scheduled reviews, transparency and team training.',
      },
      tasks: ['5.2'],
      sections: ['rules-with-a-date'],
    },
  ],
  sections: [
    {
      id: 'two-kinds-of-proof',
      title: {
        es: 'Un informe de AWS prueba la parte de AWS',
        en: 'An AWS report proves AWS’s part',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Narcisa Moreira lleva las exportaciones de una fábrica de zapatos de seguridad en Barquisimeto, Venezuela. Un asistente hecho con Amazon Bedrock lee los certificados de calidad de cada lote y prepara el borrador de los papeles de aduana. En abril, un comprador de Bélgica le manda una lista antes de firmar: diez puntos sobre la seguridad del asistente, y quiere una prueba de cada uno.',
            en: 'Narcisa Moreira handles exports for a maker of safety shoes in Barquisimeto, Venezuela. An assistant built on Amazon Bedrock reads the quality certificates of each batch and drafts the customs papers. In April, a buyer in Belgium sends her a list before signing: ten points on the security of the assistant, and he wants proof of each one.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Narcisa sabe que auditores externos revisan AWS. Descarga los documentos de esas revisiones, menos los marcados como confidenciales, que AWS no permite entregar a un cliente.[^artifact-downloading-documents] Con eso contesta los diez puntos. El comprador acepta algunos y devuelve los demás con la misma nota: «Esto habla de AWS. ¿Y ustedes?».',
            en: 'Narcisa knows that outside auditors examine AWS. She downloads the documents from those audits, except the ones marked confidential, which AWS doesn’t allow her to give to a customer.[^artifact-downloading-documents] She sends them as her answer to all ten points. The buyer accepts some and sends the rest back with the same note: “This is about AWS. What about you?”',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Lo que pide el comprador se llama [[compliance|cumplimiento]] (compliance): que la fábrica respete las leyes, las normas y los contratos que le corresponden, y que pueda demostrarlo. La guía del examen en español también lo llama «cumplimiento de la normativa».[^aif-c01-domain-5-es]',
            en: 'What the buyer is asking for is called [[compliance|compliance]] (cumplimiento): that the company follows the laws, standards and contracts that apply to it, and can show it. The Spanish exam guide also calls it “cumplimiento de la normativa”.[^aif-c01-domain-5-es]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Un [[audit-report|informe de auditoría]] (audit report) es el documento en el que un auditor dice qué revisó y qué encontró. Los que tratan de AWS, como los informes SOC (System and Organization Controls), se descargan gratis en **AWS Artifact**.[^what-is-aws-artifact] Ahí está también el certificado ISO/IEC 42001 de AWS. Esa norma internacional dice qué debe cumplir una organización al administrar sus sistemas de IA.[^iso-42001-faqs]',
            en: 'An [[audit-report|audit report]] (informe de auditoría) is the document in which an auditor says what was examined and what was found. The ones about AWS, such as the SOC reports (System and Organization Controls), are free to download in **AWS Artifact**.[^what-is-aws-artifact] AWS’s ISO/IEC 42001 certificate is there too. That international standard sets requirements for how an organization manages its AI systems.[^iso-42001-faqs]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El modelo de responsabilidad compartida (shared responsibility model) explica la nota del comprador. AWS protege la infraestructura que opera. A usted le tocan sus datos, sus permisos y el uso que hace del servicio.[^aws-shared-responsibility] Los auditores revisaron la parte de AWS. Nadie miró quién puede abrir los certificados de la fábrica ni qué escribe su asistente. La prueba de esa otra parte la tiene que reunir la fábrica.[^what-is-aws-artifact]',
            en: 'The shared responsibility model (modelo de responsabilidad compartida) explains the buyer’s note. AWS protects the infrastructure it runs. Your data, your permissions and how you use the service are up to you.[^aws-shared-responsibility] The auditors examined AWS’s part. Nobody looked at who can open the company’s certificates or at what its assistant writes. Proof of that other part has to come from the company.[^what-is-aws-artifact]',
          },
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'Usar un proveedor certificado no lo certifica a usted',
            en: 'Using a certified provider doesn’t certify you',
          },
          body: {
            es: 'AWS tiene el certificado ISO/IEC 42001, y aclara que usar sus servicios no certifica de manera automática a una organización.[^iso-42001-faqs] Lo que usted construye con ellos necesita su propia prueba.',
            en: 'AWS holds the ISO/IEC 42001 certificate, and says that using its services doesn’t automatically certify an organization.[^iso-42001-faqs] What you build with them needs proof of its own.',
          },
        },
      ],
    },
    {
      id: 'one-question-each',
      title: {
        es: 'Un servicio dice quién lo hizo y otro, cómo estaba',
        en: 'One service says who did it, and another how things were set up',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Además de AWS Artifact, Narcisa encuentra cuatro servicios que miran la cuenta de la fábrica en AWS. Cada uno contesta una clase de pregunta. En la tabla, un recurso (resource) es algo que se crea en la cuenta, como un servidor.',
            en: 'Besides AWS Artifact, Narcisa finds four services that look at the company’s own AWS account. Each one answers one kind of question. In the table, a resource (recurso) is something created in the account, such as a server.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Cinco servicios, cinco preguntas',
            en: 'Five services, five questions',
          },
          columns: [
            { es: 'Servicio', en: 'Service' },
            { es: 'Qué hace', en: 'What it does' },
            { es: 'Qué contesta', en: 'What it answers' },
          ],
          rows: [
            [
              { es: 'AWS Artifact', en: 'AWS Artifact' },
              {
                es: 'Entrega los informes y certificados de AWS, y guarda los acuerdos que usted acepta con AWS[^what-is-aws-artifact]',
                en: 'Gives you AWS’s reports and certificates, and keeps the agreements you accept with AWS[^what-is-aws-artifact]',
              },
              {
                es: '¿Qué revisaron los auditores en AWS?',
                en: 'What did the auditors examine at AWS?',
              },
            ],
            [
              { es: 'AWS Config', en: 'AWS Config' },
              {
                es: 'Guarda cómo está y cómo estuvo cada recurso que usted elige,[^what-is-aws-config] y lo compara con sus reglas[^aws-config-rules]',
                en: 'Keeps the settings of each resource you choose, now and in the past,[^what-is-aws-config] and checks them against your rules[^aws-config-rules]',
              },
              {
                es: '¿Cómo estaba esto? ¿Cumple mi regla?',
                en: 'How was this set up? Does it meet my rule?',
              },
            ],
            [
              { es: 'AWS CloudTrail', en: 'AWS CloudTrail' },
              {
                es: 'Registra las acciones de personas, roles y servicios[^cloudtrail-user-guide]',
                en: 'Records the actions of people, roles and services[^cloudtrail-user-guide]',
              },
              {
                es: '¿Quién hizo qué, y cuándo?',
                en: 'Who did what, and when?',
              },
            ],
            [
              { es: 'Amazon Inspector', en: 'Amazon Inspector' },
              {
                es: 'Busca fallas de seguridad conocidas en su software, y servidores de Amazon EC2 expuestos a la red sin querer[^what-is-inspector]',
                en: 'Looks for known security flaws in your software, and for Amazon EC2 servers exposed to the network by mistake[^what-is-inspector]',
              },
              {
                es: '¿Tiene mi software una falla conocida?',
                en: 'Does my software have a known flaw?',
              },
            ],
            [
              { es: 'AWS Trusted Advisor', en: 'AWS Trusted Advisor' },
              {
                es: 'Da consejos sobre la cuenta según las buenas prácticas de AWS y avisa si se acerca al límite de un servicio, lo máximo que AWS le deja usar[^aws-trusted-advisor]',
                en: 'Gives advice on the account based on AWS best practices, and warns you when you get close to a service limit, the most AWS lets you use[^aws-trusted-advisor]',
              },
              {
                es: '¿Qué conviene mejorar en la cuenta?',
                en: 'What should we improve in the account?',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'El laboratorio tiene diez tarjetas, una por cada punto del comprador. En ellas, el bucket es el lugar de Amazon S3 donde la fábrica guarda los certificados, y la clave propia es la que creó para cifrarlos. El rol es la identidad con permisos que usa el asistente, y una biblioteca (library) es código ya hecho que un programa usa por dentro. Antes de empezar, adivine cuántos de los diez puntos se contestan con documentos de AWS. Luego elija el lugar de cada tarjeta y lea, al colocarla, de quién es la parte que prueba.',
            en: 'The lab has ten cards, one for each of the buyer’s points. On them, the bucket is the place in Amazon S3 where the company keeps its certificates, and the company’s own key is the one it created to encrypt them. The role is the identity with permissions that the assistant uses, and a library (biblioteca) is ready-made code that a program includes. Before you start, guess how many of the ten points can be answered with AWS documents. Then choose the place of each card and, once it is there, read whose part it proves.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'sorting-tray',
            layout: 'columns',
            task: {
              es: 'Fíjese en lo que pide cada tarjeta: quién hizo algo, cómo estaba algo o qué conviene mejorar.',
              en: 'Look at what each card asks for: who did something, how something was, or what could be better.',
            },
            groups: [
              {
                id: 'artifact',
                label: { es: 'AWS Artifact', en: 'AWS Artifact' },
              },
              { id: 'config', label: { es: 'AWS Config', en: 'AWS Config' } },
              {
                id: 'cloudtrail',
                label: { es: 'AWS CloudTrail', en: 'AWS CloudTrail' },
              },
              {
                id: 'inspector',
                label: { es: 'Amazon Inspector', en: 'Amazon Inspector' },
              },
              {
                id: 'advisor',
                label: { es: 'AWS Trusted Advisor', en: 'AWS Trusted Advisor' },
              },
            ],
            cards: [
              {
                id: 'auditor',
                text: {
                  es: 'El informe de un auditor externo sobre los centros de datos de AWS',
                  en: 'An outside auditor’s report on AWS’s data centers',
                },
                group: 'artifact',
                reason: {
                  es: 'Es una prueba sobre AWS, y AWS la publica ahí.',
                  en: 'It is proof about AWS, and AWS publishes it there.',
                },
                back: { es: 'La parte de AWS', en: 'AWS’s part' },
              },
              {
                id: 'iso',
                text: {
                  es: 'El certificado ISO/IEC 42001 de AWS',
                  en: 'AWS’s ISO/IEC 42001 certificate',
                },
                group: 'artifact',
                reason: {
                  es: 'Cubre a AWS. La empresa no queda certificada por usarlo.',
                  en: 'It covers AWS. Using it does not certify the company.',
                },
                nearMisses: [
                  {
                    group: 'config',
                    why: {
                      es: 'Config mira los recursos de su cuenta. Este certificado habla de AWS.',
                      en: 'Config looks at the resources in your account. This certificate is about AWS.',
                    },
                  },
                ],
                back: { es: 'La parte de AWS', en: 'AWS’s part' },
              },
              {
                id: 'changed',
                text: {
                  es: '¿Quién cambió los permisos del bucket de certificados el 3 de marzo?',
                  en: 'Who changed the permissions of the certificates bucket on March 3?',
                },
                group: 'cloudtrail',
                reason: {
                  es: 'Pregunta quién y cuándo.',
                  en: 'It asks who and when.',
                },
                nearMisses: [
                  {
                    group: 'config',
                    why: {
                      es: 'Config muestra cómo quedó el bucket. La persona está en CloudTrail.',
                      en: 'Config shows how the bucket ended up. The person is in CloudTrail.',
                    },
                  },
                ],
                back: { es: 'La parte de usted', en: 'Your part' },
              },
              {
                id: 'encrypted',
                text: {
                  es: '¿Estuvo ese bucket cifrado con nuestra propia clave durante todo el trimestre?',
                  en: 'Was that bucket encrypted with our own key during the whole quarter?',
                },
                group: 'config',
                reason: {
                  es: 'Pregunta en qué estado estuvo un recurso a lo largo del tiempo.',
                  en: 'It asks what state a resource was in over time.',
                },
                nearMisses: [
                  {
                    group: 'cloudtrail',
                    why: {
                      es: 'CloudTrail guarda acciones. El estado a lo largo del tiempo está en Config.',
                      en: 'CloudTrail keeps actions. The state over time is in Config.',
                    },
                  },
                ],
                back: { es: 'La parte de usted', en: 'Your part' },
              },
              {
                id: 'public',
                text: {
                  es: '¿Qué recursos incumplen hoy nuestra regla «ningún bucket público»?',
                  en: 'Which resources break our rule “no public buckets” today?',
                },
                group: 'config',
                reason: {
                  es: 'Compara recursos con una regla que usted eligió.',
                  en: 'It checks resources against a rule you chose.',
                },
                nearMisses: [
                  {
                    group: 'advisor',
                    why: {
                      es: 'Trusted Advisor trae consejos generales. La regla que usted escribió la comprueba Config.',
                      en: 'Trusted Advisor gives general advice. Config checks the rule you wrote.',
                    },
                  },
                ],
                back: { es: 'La parte de usted', en: 'Your part' },
              },
              {
                id: 'calls',
                text: {
                  es: '¿Qué llamadas hizo anoche el rol del asistente?',
                  en: 'Which calls did the assistant’s role make last night?',
                },
                group: 'cloudtrail',
                reason: {
                  es: 'Son acciones de una identidad.',
                  en: 'They are actions by an identity.',
                },
                nearMisses: [
                  {
                    group: 'config',
                    why: {
                      es: 'Config guarda cómo estaban los recursos. Las llamadas están en CloudTrail.',
                      en: 'Config keeps the state of the resources. The calls are in CloudTrail.',
                    },
                  },
                ],
                back: { es: 'La parte de usted', en: 'Your part' },
              },
              {
                id: 'library',
                text: {
                  es: '¿El programa que lee certificados usa una biblioteca con una falla conocida?',
                  en: 'Does the program that reads certificates use a library with a known flaw?',
                },
                group: 'inspector',
                reason: {
                  es: 'Revisa el software en busca de fallas de seguridad conocidas.',
                  en: 'It scans software for known security flaws.',
                },
                nearMisses: [
                  {
                    group: 'advisor',
                    why: {
                      es: 'Trusted Advisor mira la cuenta. Las bibliotecas de un programa las revisa Inspector.',
                      en: 'Trusted Advisor looks at the account. The libraries of a program are checked by Inspector.',
                    },
                  },
                ],
                back: { es: 'La parte de usted', en: 'Your part' },
              },
              {
                id: 'exposed',
                text: {
                  es: '¿Se puede llegar por error a un servidor nuestro desde internet?',
                  en: 'Can one of our servers be reached from the internet by mistake?',
                },
                group: 'inspector',
                reason: {
                  es: 'También informa la exposición de red no buscada en EC2.',
                  en: 'It also reports unintended network exposure on EC2.',
                },
                back: { es: 'La parte de usted', en: 'Your part' },
              },
              {
                id: 'limits',
                text: {
                  es: '¿Estamos cerca del límite de algún servicio?',
                  en: 'Are we close to the limit of some service?',
                },
                group: 'advisor',
                reason: {
                  es: 'Los límites de servicio son una de sus categorías.',
                  en: 'Service limits are one of its categories.',
                },
                back: { es: 'La parte de usted', en: 'Your part' },
              },
              {
                id: 'advice',
                text: {
                  es: '¿Qué consejos generales de costo y seguridad hay para nuestra cuenta?',
                  en: 'What general advice on cost and security is there for our account?',
                },
                group: 'advisor',
                reason: {
                  es: 'Recomienda sobre toda la cuenta, según las buenas prácticas de AWS.',
                  en: 'It gives advice on the whole account, based on AWS best practices.',
                },
                back: { es: 'La parte de usted', en: 'Your part' },
              },
            ],
            backLabel: {
              es: 'De quién es la parte que prueba',
              en: 'Whose part it proves',
            },
            finding: {
              es: 'Dos respuestas prueban la parte de AWS. Las otras ocho hablan de su cuenta, y probarlas le toca a usted.',
              en: 'Two answers prove AWS’s part. The other eight are about your account, and they are yours to prove.',
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Eran dos de los diez puntos, y los otros ocho son los que el comprador devolvió. Dos de esos ocho se parecen, porque preguntan por el mismo bucket, pero van a servicios distintos. «¿Estuvo ese bucket cifrado con nuestra propia clave durante todo el trimestre?» pregunta por un estado, y eso está en Config. «¿Quién cambió los permisos del bucket de certificados el 3 de marzo?» pregunta por una acción, y eso está en CloudTrail. Lo que CloudTrail guarda sirve de seguimiento de auditoría (audit trail): registros que permiten saber quién hizo qué y cuándo.',
            en: 'It was two of the ten points, and the other eight are the ones the buyer sent back. Two of those eight look alike, because they ask about the same bucket, but they go to different services. “Was that bucket encrypted with our own key during the whole quarter?” asks about a state, and that is in Config. “Who changed the permissions of the certificates bucket on March 3?” asks about an action, and that is in CloudTrail. What CloudTrail keeps works as an audit trail (seguimiento de auditoría): records that let you know who did what and when.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Ningún servicio muestra lo que no registró. Config guarda el estado de un recurso desde el día en que usted empieza a registrarlo.[^what-is-aws-config] En la fábrica lo encendieron el 10 de febrero, así que Narcisa puede demostrar el uso de la clave desde ese día. Para las primeras semanas del trimestre escribe «sin registro». CloudTrail viene encendido y muestra los últimos 90 días de acciones de administración, como cambiar un permiso. Para conservarlas más tiempo hay que configurarlo, según su guía, leída el 15 de diciembre de 2026.[^cloudtrail-user-guide]',
            en: 'No service can show what it didn’t record. Config keeps the state of a resource from the time you set it to record.[^what-is-aws-config] The company has been using it since February 10, so Narcisa can prove the key was in use from that day on. For the first weeks of the quarter she writes “no record”. CloudTrail is on from the start and shows the last 90 days of management actions, such as changing a permission. To keep them longer, you have to set that up, according to its guide as read on December 15, 2026.[^cloudtrail-user-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Inspector examina el software de sus servidores, contenedores y funciones de AWS Lambda.[^what-is-inspector] Ayuda con la gestión de vulnerabilidades (vulnerability management): buscar fallas conocidas, ordenarlas por riesgo, corregirlas y volver a revisar.[^vulnerability-management-practice] Trusted Advisor da consejos de costo, rendimiento y seguridad para toda la cuenta. Cuáles ve usted depende de su plan de soporte: con algunos planes faltan los de costo.[^aws-trusted-advisor]',
            en: 'Inspector examines the software in your servers, containers and AWS Lambda functions.[^what-is-inspector] It helps with vulnerability management (gestión de vulnerabilidades): finding known flaws, ordering them by risk, fixing them and checking again.[^vulnerability-management-practice] Trusted Advisor gives advice on cost, performance and security for the whole account. Which advice you see depends on your support plan: with some plans, the cost advice is missing.[^aws-trusted-advisor]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-past-permissions',
            type: 'single',
            objective: 'choose-service',
            prompt: {
              es: 'Una empresa de paseos en globo tiene Config, CloudTrail y Trusted Advisor encendidos desde hace un año para toda su cuenta. Penélope, la auditora, pregunta: «¿Qué permisos tenía el rol del asistente el 12 de mayo?». ¿Dónde está la respuesta?',
              en: 'A hot-air balloon company has had Config, CloudTrail and Trusted Advisor on for a year, covering its whole account. Penélope, the auditor, asks: “What permissions did the assistant’s role have on May 12?” Where is the answer?',
            },
            options: [
              {
                id: 'config',
                text: {
                  es: 'En AWS Config, que guarda cómo estaba configurado el rol ese día.',
                  en: 'In AWS Config, which keeps the role’s settings from that day.',
                },
                correct: true,
                why: {
                  es: 'Los permisos de un rol son parte de su configuración. Config los muestra para cualquier día en que estuvo registrando ese recurso.[^what-is-aws-config]',
                  en: 'A role’s permissions are part of its settings. Config shows them for any day on which it was recording that resource.[^what-is-aws-config]',
                },
              },
              {
                id: 'cloudtrail',
                text: {
                  es: 'En AWS CloudTrail, que guarda lo que hizo el rol ese día.',
                  en: 'In AWS CloudTrail, which keeps what the role did that day.',
                },
                correct: false,
                why: {
                  es: 'Ahí están las acciones del rol. Un rol puede tener permisos que no usó ese día, y la lista de acciones no los muestra.',
                  en: 'It has the role’s actions. A role may have permissions it didn’t use that day, and the list of actions doesn’t show them.',
                },
              },
              {
                id: 'advisor',
                text: {
                  es: 'En AWS Trusted Advisor, que revisa los permisos de toda la cuenta.',
                  en: 'In AWS Trusted Advisor, which inspects the permissions of the whole account.',
                },
                correct: false,
                why: {
                  es: 'Trusted Advisor recomienda qué mejorar en la cuenta. No guarda cómo estaba cada rol en una fecha.',
                  en: 'Trusted Advisor recommends what to improve in the account. It has no record of what each role was like on a given date.',
                },
              },
              {
                id: 'artifact',
                text: {
                  es: 'En AWS Artifact, que guarda los documentos de seguridad de la cuenta.',
                  en: 'In AWS Artifact, which keeps the security documents of the account.',
                },
                correct: false,
                why: {
                  es: 'Artifact tiene informes sobre AWS y otros proveedores. Ninguno dice qué permisos dio esta empresa a su asistente.',
                  en: 'Artifact has reports on AWS and other providers. None of them says which permissions this company gave its assistant.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'how-much-is-yours',
      title: {
        es: 'Cuanto más construye, más le toca responder',
        en: 'The more you build, the more you answer for',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'El comprador agrega una pregunta: «¿Para qué usan IA en la empresa, y cómo protegen cada uso?». Narcisa encuentra cinco casos. En uno, un empleado pega correos en un chat gratuito.',
            en: 'The buyer adds a question: “What do you use AI for in the company, and how do you protect each use?” Narcisa finds five cases. In one, an employee pastes emails into a free chat.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Para ordenarlos usa la [[scoping-matrix|Matriz de ámbito de seguridad de la IA generativa]] (Generative AI Security Scoping Matrix), de AWS. Separa los usos en cinco ámbitos (scopes), del 1, donde la empresa controla menos el modelo y sus datos, al 5, donde los controla más. La página de AWS, leída el 15 de diciembre de 2026, también la llama AI Security Scoping Matrix.[^generative-ai-scoping-matrix] En los ámbitos 1 y 2, la empresa usa una aplicación hecha por otra. La del 1 es para el público (consumer application) y puede ser gratuita o de pago. La del 2 es para empresas (enterprise application), con un contrato firmado con el proveedor. Del 3 al 5 construye la suya.[^scoping-matrix-blog]',
            en: 'To sort them she uses the [[scoping-matrix|Generative AI Security Scoping Matrix]] (Matriz de ámbito de seguridad de la IA generativa), from AWS. It separates uses into five scopes (ámbitos), from 1, where the company has the least control over the model and its data, to 5, where it has the most. AWS’s page, as read on December 15, 2026, also calls it the AI Security Scoping Matrix.[^generative-ai-scoping-matrix] In scopes 1 and 2 the company uses an application somebody else made. In scope 1 it is a consumer application, open to the general public, free or paid. In scope 2 it is an enterprise application, under a contract signed with the provider. From 3 to 5 the company builds its own.[^scoping-matrix-blog]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En el laboratorio, lleve los cinco casos hasta su final. Al terminar cada uno, lea la lista «Tareas acumuladas» y busque la nueva. El lector de certificados aparece dos veces. En la segunda, su modelo ya pasó por un ajuste fino (fine-tuning), que es entrenar un poco más un modelo con ejemplos de su tarea.',
            en: 'In the lab, follow each of the five cases to its end. At each end, read the list “Duties so far” and look for the new one. The certificate reader appears twice. The second time, its model has been through fine-tuning (ajuste fino), which is training a model a little more on examples of your task.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'decision-path',
            questions: [
              {
                id: 'ready',
                text: {
                  es: '¿La aplicación es de otra empresa y viene lista para usar?',
                  en: 'Is the application somebody else’s, ready to use?',
                },
                answers: [
                  { id: 'yes', label: { es: 'Sí', en: 'Yes' }, to: 'contract' },
                  { id: 'no', label: { es: 'No', en: 'No' }, to: 'as-is' },
                ],
              },
              {
                id: 'contract',
                text: {
                  es: '¿Hay un contrato de empresa con el proveedor?',
                  en: 'Is there a company contract with the provider?',
                },
                answers: [
                  { id: 'yes', label: { es: 'Sí', en: 'Yes' }, to: 'scope-2' },
                  { id: 'no', label: { es: 'No', en: 'No' }, to: 'scope-1' },
                ],
              },
              {
                id: 'as-is',
                text: {
                  es: '¿Usa el modelo tal como viene?',
                  en: 'Do you use the model without changing it?',
                },
                answers: [
                  { id: 'yes', label: { es: 'Sí', en: 'Yes' }, to: 'scope-3' },
                  { id: 'no', label: { es: 'No', en: 'No' }, to: 'trained' },
                ],
              },
              {
                id: 'trained',
                text: {
                  es: '¿Parte de un modelo que ya estaba entrenado?',
                  en: 'Do you start from a model that was already trained?',
                },
                answers: [
                  { id: 'yes', label: { es: 'Sí', en: 'Yes' }, to: 'scope-4' },
                  { id: 'no', label: { es: 'No', en: 'No' }, to: 'scope-5' },
                ],
              },
            ],
            ends: [
              {
                id: 'scope-1',
                label: {
                  es: 'Ámbito 1: aplicación para el público',
                  en: 'Scope 1: consumer application',
                },
                note: {
                  es: 'Decidir qué datos pueden entrar y avisar a los empleados.',
                  en: 'Decide which data may go in and tell the employees.',
                },
              },
              {
                id: 'scope-2',
                label: {
                  es: 'Ámbito 2: aplicación empresarial',
                  en: 'Scope 2: enterprise application',
                },
                note: {
                  es: 'Leer las condiciones: a dónde van los datos y si entrenan modelos.',
                  en: 'Read the terms: where data goes and whether it trains their models.',
                },
              },
              {
                id: 'scope-3',
                label: {
                  es: 'Ámbito 3: modelo previamente entrenado',
                  en: 'Scope 3: pre-trained model',
                },
                note: {
                  es: 'Cuidar los permisos, filtros y registros de su aplicación, y revisar sus respuestas.',
                  en: 'Look after the permissions, filters and logs of your application, and check its answers.',
                },
              },
              {
                id: 'scope-4',
                label: {
                  es: 'Ámbito 4: modelo ajustado',
                  en: 'Scope 4: fine-tuned model',
                },
                note: {
                  es: 'Cuidar el modelo como el dato más delicado del que aprendió.',
                  en: 'Protect the model like the most sensitive data it learned from.',
                },
              },
              {
                id: 'scope-5',
                label: {
                  es: 'Ámbito 5: modelo entrenado por usted',
                  en: 'Scope 5: self-trained model',
                },
                note: {
                  es: 'Responder por el origen de todos los datos de entrenamiento y por el modelo mismo.',
                  en: 'Answer for the origin of all the training data, and for the model itself.',
                },
              },
            ],
            piles: true,
            cases: [
              {
                id: 'translate',
                text: {
                  es: 'Un empleado traduce correos de compradores en un chat público y gratuito',
                  en: 'An employee translates buyers’ emails in a free public chat',
                },
                path: [
                  {
                    question: 'ready',
                    answer: 'yes',
                    why: {
                      es: 'El chat es de otra empresa.',
                      en: 'The chat belongs to another company.',
                    },
                  },
                  {
                    question: 'contract',
                    answer: 'no',
                    why: {
                      es: 'Cualquiera entra sin firmar nada. Ahí conviene escribir solo datos públicos, y mejor si no son de la empresa.',
                      en: 'Anyone gets in without signing anything. Only public data belongs there, preferably not the company’s own.',
                    },
                  },
                ],
              },
              {
                id: 'accounting',
                text: {
                  es: 'El programa de contabilidad, comprado con contrato, agrega un botón de resumen con IA',
                  en: 'The accounting program, bought under contract, adds an AI summary button',
                },
                path: [
                  {
                    question: 'ready',
                    answer: 'yes',
                    why: {
                      es: 'El programa ya viene hecho.',
                      en: 'The program comes ready-made.',
                    },
                  },
                  {
                    question: 'contract',
                    answer: 'yes',
                    why: {
                      es: 'La empresa firmó con el proveedor.',
                      en: 'The company signed with the provider.',
                    },
                  },
                ],
              },
              {
                id: 'reader',
                text: {
                  es: 'El lector de certificados llama a un modelo de Bedrock con un prompt propio',
                  en: 'The certificate reader calls a Bedrock model with a prompt of its own',
                },
                path: [
                  {
                    question: 'ready',
                    answer: 'no',
                    why: {
                      es: 'La empresa hizo el lector.',
                      en: 'The company made the reader.',
                    },
                  },
                  {
                    question: 'as-is',
                    answer: 'yes',
                    why: {
                      es: 'El prompt es propio y el modelo no cambió.',
                      en: 'The prompt is its own and the model did not change.',
                    },
                  },
                ],
              },
              {
                id: 'tuned',
                text: {
                  es: 'El mismo lector, con un modelo ajustado con 4,000 certificados anteriores',
                  en: 'The same reader, with a model tuned on 4,000 past certificates',
                },
                path: [
                  {
                    question: 'ready',
                    answer: 'no',
                    why: {
                      es: 'La empresa hizo el lector.',
                      en: 'The company made the reader.',
                    },
                  },
                  {
                    question: 'as-is',
                    answer: 'no',
                    why: {
                      es: 'Lo ajustaron con sus certificados.',
                      en: 'It was tuned with their certificates.',
                    },
                  },
                  {
                    question: 'trained',
                    answer: 'yes',
                    why: {
                      es: 'Partieron de un modelo existente.',
                      en: 'They started from an existing model.',
                    },
                  },
                ],
              },
              {
                id: 'soles',
                text: {
                  es: 'Entrenar desde cero un modelo que busca fallas en fotos de suelas',
                  en: 'Train from scratch a model that finds faults in photos of soles',
                },
                path: [
                  {
                    question: 'ready',
                    answer: 'no',
                    why: {
                      es: 'Lo construye la empresa.',
                      en: 'The company builds it.',
                    },
                  },
                  {
                    question: 'as-is',
                    answer: 'no',
                    why: {
                      es: 'Todavía no hay modelo que usar.',
                      en: 'There is no model to use yet.',
                    },
                  },
                  {
                    question: 'trained',
                    answer: 'no',
                    why: {
                      es: 'Empieza desde cero.',
                      en: 'It starts from scratch.',
                    },
                  },
                ],
              },
            ],
            finding: {
              es: 'Las tareas se acumulan de un ámbito al siguiente. El lector cambió de ámbito el día en que se ajustó el modelo, con la misma pantalla para los empleados.',
              en: 'The duties pile up from one scope to the next. The reader changed scope the day its model was tuned, with the same screen for employees.',
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Al pasar del ámbito 3 al 4, el lector de certificados suma una tarea: cuidar un modelo que aprendió de 4,000 de ellos. AWS pide tratarlo como el más delicado de los datos con que se ajustó y dejar que lo usen solo quienes podrían ver ese dato.[^generative-ai-scoping-matrix] Un permiso abre el modelo entero o no lo abre: no puede esconder una parte de lo que aprendió.[^scoping-matrix-blog] En la fábrica, quienes usan el lector ya podían abrir esos certificados, así que pueden seguir usándolo.',
            en: 'On its way from scope 3 to scope 4, the certificate reader adds one duty: protecting a model that has learned from 4,000 of them. AWS says to treat it like the most sensitive data it was tuned on, and to give access only to people who were allowed to see that data.[^generative-ai-scoping-matrix] A permission opens the whole model or none of it: it can’t hide part of what the model learned.[^scoping-matrix-blog] At the company, the people who use the reader could already open those certificates, so they can go on using it.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Usar documentos propios no siempre cambia el ámbito. Con RAG, la aplicación busca fragmentos en sus documentos y los agrega al prompt. El modelo queda como estaba, y el uso sigue en el ámbito 3. AWS aconseja dejar los datos personales fuera del ajuste y sugiere agregarlos al prompt con RAG cuando hagan falta.[^generative-ai-scoping-matrix]',
            en: 'Using your own documents doesn’t always change the scope. With RAG, the application finds chunks in your documents and adds them to the prompt. The model stays as it was, and the use remains in scope 3. AWS advises leaving personal data out of the tuning and suggests adding it to the prompt with RAG when it is needed.[^generative-ai-scoping-matrix]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Narcisa empieza por el ámbito 1. En un chat público, el proveedor puede usar lo que usted escribe para mejorar su servicio. Por eso AWS aconseja escribir ahí, de preferencia, datos públicos y no los internos de la empresa.[^generative-ai-scoping-matrix] Los correos de los compradores no son públicos, así que el empleado deja de pegarlos ahí.',
            en: 'Narcisa starts with scope 1. In a public chat, the provider may use what you type to improve its service. That is why AWS advises favoring public data there over the company’s own.[^generative-ai-scoping-matrix] The buyers’ emails aren’t public, so the employee stops pasting them there.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El programa de contabilidad está en el ámbito 2 porque hay un contrato de empresa. Narcisa lo lee para saber a dónde van los datos y si entrenan modelos. El laboratorio simplifica y pone una sola tarea nueva en cada ámbito. AWS pide leer las condiciones del proveedor desde el ámbito 1.[^generative-ai-scoping-matrix]',
            en: 'The accounting program is in scope 2 because there is a company contract. Narcisa reads it to find out where the data goes and whether it trains models. The lab simplifies and gives each scope a single new duty. AWS asks you to read the provider’s terms from scope 1 on.[^generative-ai-scoping-matrix]',
          },
        },
      ],
    },
    {
      id: 'rules-with-a-date',
      title: {
        es: 'Una regla sirve cuando alguien la revisa en una fecha',
        en: 'A rule works when somebody reviews it on a set date',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Queda la última pregunta del comprador: «¿Quién cuida que esto siga así el año que viene?». Pregunta por la [[governance|gobernanza]] (governance): decidir qué se permite, quién responde por cada cosa y cómo se comprueba. Narcisa y el gerente escriben un protocolo con cinco decisiones y con lo que van a guardar como prueba de cada una.',
            en: 'The buyer’s last question remains: “Who makes sure it stays this way next year?” He is asking about [[governance|governance]] (gobernanza): deciding what is allowed, who is responsible for what and how it is checked. Narcisa and the manager write a protocol with five decisions and what they will keep as proof of each one.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'El protocolo de la fábrica',
            en: 'The shoe company’s protocol',
          },
          columns: [
            { es: 'Elemento', en: 'Element' },
            { es: 'Qué decidieron', en: 'What they decided' },
            { es: 'Qué guardan', en: 'What they keep' },
          ],
          rows: [
            [
              { es: 'Política (policy)', en: 'Policy (política)' },
              {
                es: 'Ningún dato de un comprador entra en un chat público. La responsable es Narcisa',
                en: 'No buyer’s data goes into a public chat. Narcisa is responsible for it',
              },
              {
                es: 'El texto firmado, con fecha',
                en: 'The signed text, with its date',
              },
            ],
            [
              {
                es: 'Frecuencia de revisión (review cadence)',
                en: 'Review cadence (frecuencia de revisión)',
              },
              {
                es: 'Cada tres meses, y antes si cambia el modelo o un contrato',
                en: 'Every three months, and sooner if the model or a contract changes',
              },
              {
                es: 'El acta de cada revisión',
                en: 'The minutes of each review',
              },
            ],
            [
              {
                es: 'Estrategia de revisión (review strategy)',
                en: 'Review strategy (estrategia de revisión)',
              },
              {
                es: 'Reglas de Config todo el tiempo, la jefa de calidad cada trimestre y alguien de afuera una vez al año',
                en: 'Config rules around the clock, the head of quality every quarter and an outside reviewer once a year',
              },
              {
                es: 'Lo que encontró cada una y cómo se corrigió',
                en: 'What each one found and how it was fixed',
              },
            ],
            [
              {
                es: 'Transparencia (transparency)',
                en: 'Transparency (transparencia)',
              },
              {
                es: 'Cada borrador dice que lo escribió una IA y quién lo revisó',
                en: 'Each draft says that an AI wrote it and who checked it',
              },
              {
                es: 'El aviso y la guía de uso',
                en: 'The notice and the user guide',
              },
            ],
            [
              {
                es: 'Capacitación del equipo (team training)',
                en: 'Team training (capacitación del equipo)',
              },
              {
                es: 'Nadie usa el asistente sin tomar antes el curso de su tarea',
                en: 'Nobody uses the assistant without first taking the course for their task',
              },
              {
                es: 'La lista de quienes lo tomaron, con la fecha',
                en: 'The list of who took it, with the date',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'La [[review-cadence|frecuencia de revisión]] (review cadence) dice cada cuánto se vuelve a mirar una regla. La guía en español la llama «cadencia de revisión».[^aif-c01-domain-5-es] Si la política dice «revisaremos el asistente a menudo», nadie puede saber si se cumplió. «La jefa de calidad lo revisa el 15 de julio» se puede comprobar. Un cambio importante adelanta la fecha, como el ajuste que llevó al lector al ámbito 4.',
            en: 'The [[review-cadence|review cadence]] (frecuencia de revisión) says how often a rule is looked at again. The Spanish exam guide calls it “cadencia de revisión”.[^aif-c01-domain-5-es] If the policy says “we will review the assistant often”, nobody can tell whether it was done. “The head of quality reviews it on July 15” can be checked. An important change brings the date forward, like the tuning that moved the reader to scope 4.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Narcisa combina varias estrategias de revisión porque cada una ve algo distinto. Config vuelve a evaluar un recurso cuando cambia,[^what-is-aws-config] y solo ve lo que sus reglas describen. La jefa de calidad puede notar lo que ninguna regla describe, como un borrador con el país equivocado. Alguien de afuera juzga un trabajo que no es suyo. Para el sistema completo, **AWS Well-Architected Tool** hace preguntas basadas en las buenas prácticas de AWS y deja las decisiones por escrito.[^wellarchitected-tool]',
            en: 'Narcisa combines several review strategies because each one sees something different. Config evaluates a resource again when it changes,[^what-is-aws-config] and it sees only what its rules describe. The head of quality can notice what no rule describes, such as a draft with the wrong country. An outside reviewer judges work that isn’t their own. For the whole system, **AWS Well-Architected Tool** asks questions based on AWS best practices and keeps the decisions in writing.[^wellarchitected-tool]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La transparencia (transparency) es saber que se usa IA, de qué está hecha y cuáles son sus límites. AWS aconseja elegir qué contarle a cada grupo y por qué medio, como una guía de uso o una lista de preguntas frecuentes.[^responsible-ai-lens-raigt01-bp01] La capacitación depende del trabajo de cada persona: una aprende a revisar borradores y otra, a elegir los datos del ajuste. La guía en español la llama «formación de equipos».[^aif-c01-domain-5-es]',
            en: 'Transparency (transparencia) is knowing that AI is used, what it is made of and what its limits are. AWS advises choosing what to tell each group and how, for example with a user guide or a list of frequently asked questions.[^responsible-ai-lens-raigt01-bp01] Training depends on each person’s work: one learns to check drafts and another to choose the data for tuning. The Spanish exam guide calls it “formación de equipos”.[^aif-c01-domain-5-es]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La matriz de los ámbitos es un marco de gobernanza (governance framework), una guía ya hecha para tomar estas decisiones. Hay otros. El AI RMF (AI Risk Management Framework, marco de gestión de riesgos de la IA) lo publica NIST, un instituto público de Estados Unidos. Es voluntario y propone políticas, responsables, una frecuencia de revisión y capacitación.[^nist-ai-rmf-core] Con ISO/IEC 42001, una empresa puede certificarse si pasa su propia auditoría.[^iso-42001-faqs] Una ley también puede exigir una parte. La ley de IA de la Unión Europea obliga a las organizaciones que usan sistemas de IA a tomar medidas para que su personal los entienda, según una página de la Comisión Europea leída el 15 de diciembre de 2026.[^ai-literacy-questions-answers]',
            en: 'The scoping matrix is a governance framework (marco de gobernanza), a ready-made guide for making these decisions. There are others. The AI Risk Management Framework (AI RMF) is published by NIST, a US government agency. It is voluntary and proposes policies, people responsible, a review cadence and training.[^nist-ai-rmf-core] With ISO/IEC 42001, a company can be certified through an audit of its own.[^iso-42001-faqs] A law can require part of this too. The European Union’s AI law requires organizations that use AI systems to take measures to help their staff understand them, according to a European Commission page read on December 15, 2026.[^ai-literacy-questions-answers]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-tuned-in-may',
            type: 'single',
            objective: 'keep-protocol',
            prompt: {
              es: 'El asistente de una agencia de intérpretes propone a quién enviar a cada trabajo. La política manda revisarlo cada seis meses, y la última revisión fue en marzo. En mayo, el equipo ajusta el modelo con las notas que los clientes pusieron a cada intérprete. La pantalla queda igual. ¿Qué conviene hacer?',
              en: 'An interpreting agency’s assistant suggests whom to send to each job. The policy says to review it every six months, and the last review was in March. In May, the team tunes the model on the ratings clients gave each interpreter. The screen stays the same. What should the agency do?',
            },
            options: [
              {
                id: 'review-now',
                text: {
                  es: 'Revisarlo en mayo, porque cambió lo que el modelo sabe y quién debería usarlo.',
                  en: 'Review it in May, because what the model knows and who should use it have changed.',
                },
                correct: true,
                why: {
                  es: 'El asistente pasó al ámbito 4. El modelo aprendió de las notas de los intérpretes, y hay que decidir quién puede usarlo.',
                  en: 'The assistant moved to scope 4. The model has learned from the interpreters’ ratings, and someone has to decide who may use it.',
                },
              },
              {
                id: 'wait-september',
                text: {
                  es: 'Esperar a septiembre, porque la política fija una revisión cada seis meses.',
                  en: 'Wait until September, because the policy sets one review every six months.',
                },
                correct: false,
                why: {
                  es: 'Los seis meses sirven mientras nada importante cambie. Aquí pasarían cuatro meses con datos personales en un modelo que nadie revisó.',
                  en: 'Six months works while nothing important changes. Here, four months would go by with personal data in a model nobody has reviewed.',
                },
              },
              {
                id: 'wait-complaint',
                text: {
                  es: 'Esperar a que un intérprete se queje, porque la pantalla es la misma de antes.',
                  en: 'Wait for an interpreter to complain, because the screen is the same as before.',
                },
                correct: false,
                why: {
                  es: 'La pantalla no muestra de qué aprendió el modelo. Los intérpretes quizás ni sepan que sus notas se usaron.',
                  en: 'The screen doesn’t show what the model learned from. The interpreters may not even know their ratings were used.',
                },
              },
              {
                id: 'new-report',
                text: {
                  es: 'Descargar un informe nuevo de AWS Artifact, porque cambió el modelo en uso.',
                  en: 'Download a new report from AWS Artifact, because the model in use has changed.',
                },
                correct: false,
                why: {
                  es: 'Un informe de Artifact habla del proveedor. El ajuste lo hizo la agencia con sus datos, y la revisión le toca a ella.',
                  en: 'A report in Artifact is about the provider. The agency did the tuning with its own data, so the review is up to the agency.',
                },
              },
            ],
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En mayo, el comprador firma. La respuesta sobre la clave sigue incompleta, pero él la acepta porque dice desde qué día hay registro. El 15 de julio, en la primera revisión, Config ya muestra un trimestre entero.',
            en: 'In May, the buyer signs. The answer about the key is still incomplete, but he accepts it because it says when the record begins. On July 15, at the first review, Config already shows a whole quarter.',
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'Los informes sobre AWS, que están en AWS Artifact, prueban la parte de AWS. Su parte la prueba usted, y usar un proveedor certificado no lo certifica.',
      en: 'The reports on AWS, which are in AWS Artifact, prove AWS’s part. You prove yours, and using a certified provider doesn’t certify you.',
    },
    {
      es: 'AWS Config guarda cómo estaba un recurso y si cumple sus reglas. AWS CloudTrail guarda quién hizo qué y cuándo.',
      en: 'AWS Config shows how a resource was set up and whether it meets your rules. AWS CloudTrail shows who did what and when.',
    },
    {
      es: 'Amazon Inspector busca fallas conocidas en su software. AWS Trusted Advisor da recomendaciones sobre toda la cuenta.',
      en: 'Amazon Inspector looks for known flaws in your software. AWS Trusted Advisor gives recommendations on the whole account.',
    },
    {
      es: 'En los ámbitos 1 y 2, usted trabaja con una aplicación de otra empresa: sin contrato de empresa en el 1 y con él en el 2. En el 3 construye sobre un modelo sin cambiarlo, también con RAG. En el 4 ajusta el modelo y en el 5 lo entrena desde cero.',
      en: 'In scopes 1 and 2 you use somebody else’s application: without a company contract in 1, with one in 2. In 3 you build on a model without changing it, RAG included. In 4 you tune the model, and in 5 you train it from scratch.',
    },
    {
      es: 'Proteja un modelo ajustado como el más delicado de los datos con que se ajustó.',
      en: 'Protect a tuned model like the most sensitive data it was tuned on.',
    },
    {
      es: 'Un protocolo de gobernanza tiene políticas con responsable, revisiones con fecha, transparencia y capacitación. Un cambio importante adelanta la revisión.',
      en: 'A governance protocol has policies with someone responsible, scheduled reviews, transparency and team training. An important change brings the review forward.',
    },
  ],
  terms: [
    {
      id: 'compliance',
      term: { es: 'cumplimiento', en: 'compliance' },
      definition: {
        es: 'Respetar las leyes, las normas y los contratos que le corresponden a una organización, y poder demostrarlo.',
        en: 'Following the laws, standards and contracts that apply to an organization, and being able to show it.',
      },
    },
    {
      id: 'audit-report',
      term: { es: 'informe de auditoría', en: 'audit report' },
      definition: {
        es: 'Documento en el que un auditor dice qué revisó y qué encontró. Los que tratan de AWS, en AWS Artifact, prueban la parte de AWS.',
        en: 'A document in which an auditor says what was examined and what was found. The ones about AWS in AWS Artifact prove AWS’s part.',
      },
    },
    {
      id: 'scoping-matrix',
      term: {
        es: 'Matriz de ámbito de seguridad de la IA generativa',
        en: 'Generative AI Security Scoping Matrix',
      },
      definition: {
        es: 'Marco de AWS que separa los usos de la IA generativa en cinco ámbitos, según cuánto controla una organización del modelo y de sus datos.',
        en: 'An AWS framework that separates uses of generative AI into five scopes, by how much control an organization has over the model and its data.',
      },
    },
    {
      id: 'governance',
      term: { es: 'gobernanza', en: 'governance' },
      definition: {
        es: 'Decidir qué se permite, quién responde por cada cosa y cómo se comprueba.',
        en: 'Deciding what is allowed, who is responsible for what and how it is checked.',
      },
    },
    {
      id: 'review-cadence',
      term: { es: 'frecuencia de revisión', en: 'review cadence' },
      definition: {
        es: 'Cada cuánto se vuelve a mirar una regla o un sistema. Un cambio importante adelanta la fecha.',
        en: 'How often a rule or a system is looked at again. An important change brings the date forward.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-court-bookings',
      type: 'single',
      objective: 'separate-proof',
      prompt: {
        es: 'Rodrigo vende un programa para reservar canchas de tenis, y el programa funciona en AWS. Un club le pide una prueba de que alguien externo revisó los centros de datos donde quedan las reservas. ¿Dónde está esa prueba?',
        en: 'Rodrigo sells a program for booking tennis courts, and it runs on AWS. A club asks him for proof that someone from outside has examined the data centers where the bookings are kept. Where is that proof?',
      },
      hint: {
        es: 'Pregúntese quién opera esos edificios.',
        en: 'Ask yourself who runs those buildings.',
      },
      options: [
        {
          id: 'artifact',
          text: {
            es: 'En AWS Artifact, en un informe de auditoría sobre AWS',
            en: 'In AWS Artifact, in an audit report on AWS',
          },
          correct: true,
          why: {
            es: 'Los centros de datos son la parte de AWS, que ya tiene esa prueba. Si el informe es confidencial, Rodrigo no puede pasárselo a un cliente,[^artifact-downloading-documents] pero el club puede abrir su propia cuenta de AWS y descargarlo.[^artifact-faq]',
            en: 'The data centers are AWS’s part, and AWS already has that proof. If the report is confidential, Rodrigo can’t pass it on to a customer,[^artifact-downloading-documents] but the club can open its own AWS account and download it.[^artifact-faq]',
          },
        },
        {
          id: 'config',
          text: {
            es: 'En AWS Config, en el historial de la cuenta de Rodrigo',
            en: 'In AWS Config, in the history of Rodrigo’s account',
          },
          correct: false,
          why: {
            es: 'Config guarda cómo están configurados los recursos de Rodrigo. Los edificios y las máquinas de AWS no aparecen ahí.',
            en: 'Config keeps the settings of Rodrigo’s resources. AWS’s buildings and machines don’t appear there.',
          },
        },
        {
          id: 'inspector',
          text: {
            es: 'En Amazon Inspector, en los hallazgos sobre sus servidores',
            en: 'In Amazon Inspector, in the findings on his servers',
          },
          correct: false,
          why: {
            es: 'Inspector examina el software de Rodrigo. Además, el club pide la revisión de alguien externo, y esta la haría el propio Rodrigo.',
            en: 'Inspector examines Rodrigo’s software. Besides, the club wants an examination by someone from outside, and this one would be Rodrigo’s own.',
          },
        },
        {
          id: 'letter',
          text: {
            es: 'En una carta de Rodrigo, que responde por su programa',
            en: 'In a letter from Rodrigo, who answers for his program',
          },
          correct: false,
          why: {
            es: 'Rodrigo responde por su programa y por sus permisos. De los centros de datos no puede dar fe, porque no los opera.',
            en: 'Rodrigo answers for his program and its permissions. He can’t vouch for the data centers, because he doesn’t run them.',
          },
        },
      ],
    },
    {
      id: 'practice-mushroom-farm',
      type: 'single',
      objective: 'choose-service',
      prompt: {
        es: 'Las noticias hablan de una falla de seguridad en un componente que muchos programas usan para leer archivos PDF. Teodora tiene una granja de hongos con varios servidores en AWS y quiere saber cuáles llevan ese componente. ¿Qué servicio se lo dice?',
        en: 'The news reports a security flaw in a component that many programs use to read PDF files. Teodora has a mushroom farm with several servers on AWS and wants to know which ones contain that component. Which service tells her?',
      },
      hint: {
        es: 'Busque el servicio que mira los programas por dentro.',
        en: 'Look for the service that looks inside programs.',
      },
      options: [
        {
          id: 'inspector',
          text: {
            es: 'Amazon Inspector, que examina el software de los servidores',
            en: 'Amazon Inspector, which examines the software on the servers',
          },
          correct: true,
          why: {
            es: 'Busca fallas publicadas en los programas instalados. Cuando se publica una nueva que afecta a un recurso, lo vuelve a examinar sin que nadie se lo pida.[^what-is-inspector]',
            en: 'It looks for published flaws in the programs installed. When a new one that affects a resource is published, it examines that resource again without being asked.[^what-is-inspector]',
          },
        },
        {
          id: 'advisor',
          text: {
            es: 'AWS Trusted Advisor, que compara la cuenta con buenas prácticas',
            en: 'AWS Trusted Advisor, which compares the account with best practices',
          },
          correct: false,
          why: {
            es: 'Sus consejos son sobre la cuenta, como un gasto que se puede evitar. No abre los programas de cada servidor para ver sus componentes.',
            en: 'Its advice is about the account, such as a cost you could avoid. It doesn’t open the programs on each server to see their components.',
          },
        },
        {
          id: 'config',
          text: {
            es: 'AWS Config, que guarda la configuración de cada servidor',
            en: 'AWS Config, which keeps the configuration of each server',
          },
          correct: false,
          why: {
            es: 'Config sabe, por ejemplo, si el disco de un servidor está cifrado. No compara sus programas con las fallas publicadas.',
            en: 'Config knows, for example, whether a server’s disk is encrypted. It doesn’t compare its programs with the published flaws.',
          },
        },
        {
          id: 'cloudtrail',
          text: {
            es: 'AWS CloudTrail, que registra las acciones sobre los servidores',
            en: 'AWS CloudTrail, which records the actions on the servers',
          },
          correct: false,
          why: {
            es: 'Diría quién creó cada servidor y cuándo. Que un programa tenga una falla no es una acción, así que no queda registrado ahí.',
            en: 'It would say who created each server and when. A flaw in a program isn’t an action, so it isn’t recorded there.',
          },
        },
      ],
    },
    {
      id: 'practice-circus-server',
      type: 'single',
      objective: 'choose-service',
      prompt: {
        es: 'El servidor que vende las entradas de un circo está apagado. Alguien de la empresa lo apagó ayer desde la consola de AWS, y la gerente quiere saber quién fue. ¿Dónde lo busca?',
        en: 'The server that sells a circus’s tickets is off. Someone in the company turned it off yesterday from the AWS console, and the manager wants to know who. Where does she look?',
      },
      hint: {
        es: 'La pregunta es por una persona y una acción.',
        en: 'The question is about a person and an action.',
      },
      options: [
        {
          id: 'cloudtrail',
          text: {
            es: 'En AWS CloudTrail, que guarda quién hizo cada acción',
            en: 'In AWS CloudTrail, which records who took each action',
          },
          correct: true,
          why: {
            es: 'El evento muestra qué identidad apagó el servidor y a qué hora. Si varias personas comparten un usuario, el nombre no dirá cuál de ellas fue.',
            en: 'The event shows which identity turned the server off and at what time. If several people share one user, the name won’t say which of them it was.',
          },
        },
        {
          id: 'config',
          text: {
            es: 'En AWS Config, que guarda cómo estuvo cada servidor',
            en: 'In AWS Config, which keeps each server’s past settings',
          },
          correct: false,
          why: {
            es: 'Config muestra cómo estaba el servidor antes y después. La gerente pregunta por la persona que actuó.',
            en: 'Config shows how the server was before and after. The manager is asking about the person who acted.',
          },
        },
        {
          id: 'advisor',
          text: {
            es: 'En AWS Trusted Advisor, que revisa toda la cuenta',
            en: 'In AWS Trusted Advisor, which inspects the whole account',
          },
          correct: false,
          why: {
            es: 'Puede avisar que ese servidor casi no se usa. No dice quién lo apagó.',
            en: 'It may point out that the server is hardly used. It doesn’t say who turned it off.',
          },
        },
        {
          id: 'inspector',
          text: {
            es: 'En Amazon Inspector, que examina los servidores',
            en: 'In Amazon Inspector, which examines the servers',
          },
          correct: false,
          why: {
            es: 'Busca fallas en el software y servidores expuestos a la red. Apagar un servidor no es ninguna de las dos cosas.',
            en: 'It looks for flaws in software and servers exposed to the network. Turning a server off is neither.',
          },
        },
      ],
    },
    {
      id: 'practice-sign-language-school',
      type: 'single',
      objective: 'place-scope',
      prompt: {
        es: 'Violeta dirige una escuela de lengua de señas. Su equipo creó una aplicación que busca en los reglamentos de la escuela, agrega al prompt los párrafos útiles y llama a un modelo de Amazon Bedrock tal como viene. ¿En qué ámbito está?',
        en: 'Violeta runs a sign language school. Her team made an application that searches the school’s rules, adds the useful paragraphs to the prompt and calls an Amazon Bedrock model without changing it. Which scope is it in?',
      },
      hint: {
        es: 'Fíjese en qué cambió: el prompt o el modelo.',
        en: 'Look at what changed: the prompt or the model.',
      },
      options: [
        {
          id: 'scope-3',
          text: {
            es: 'Ámbito 3: la aplicación es propia y el modelo no cambió',
            en: 'Scope 3: the application is their own and the model didn’t change',
          },
          correct: true,
          why: {
            es: 'Es RAG, y los reglamentos viajan en el prompt. A la escuela le tocan los permisos, los filtros y los registros de su aplicación, y comprobar que responde bien.',
            en: 'This is RAG, and the rules travel in the prompt. The school is responsible for the permissions, filters and logs of its application, and for checking that it answers well.',
          },
        },
        {
          id: 'scope-4',
          text: {
            es: 'Ámbito 4: el modelo trabaja con documentos de la escuela',
            en: 'Scope 4: the model works with the school’s documents',
          },
          correct: false,
          why: {
            es: 'El modelo lee los párrafos en cada solicitud y no aprende de ellos. Sería el ámbito 4 si la escuela lo ajustara con ejemplos suyos.',
            en: 'The model reads the paragraphs in each request and doesn’t learn from them. It would be scope 4 if the school tuned it on its own examples.',
          },
        },
        {
          id: 'scope-2',
          text: {
            es: 'Ámbito 2: el modelo lo hizo otra empresa y se paga por él',
            en: 'Scope 2: another company made the model and they pay for it',
          },
          correct: false,
          why: {
            es: 'En el ámbito 2, la aplicación completa es de otra empresa y viene lista para usar. Aquí la escuela paga por el modelo, y la aplicación la hizo ella.',
            en: 'In scope 2, the whole application belongs to another company and comes ready to use. Here the school pays for the model and made the application itself.',
          },
        },
        {
          id: 'scope-5',
          text: {
            es: 'Ámbito 5: la escuela hizo la aplicación y responde por ella',
            en: 'Scope 5: the school made the application and answers for it',
          },
          correct: false,
          why: {
            es: 'El ámbito 5 es entrenar un modelo desde cero. Hacer la aplicación y responder por ella empieza en el ámbito 3.',
            en: 'Scope 5 is training a model from scratch. Making the application and answering for it starts at scope 3.',
          },
        },
      ],
    },
    {
      id: 'practice-window-cleaners',
      type: 'multiple',
      objective: 'keep-protocol',
      prompt: {
        es: 'Una empresa que limpia ventanas de edificios promete dos cosas: revisar su asistente cada tres meses y capacitar a todo el que lo usa. Un cliente quiere comprobar que las dos se hicieron. ¿Qué dos documentos se lo muestran? Elija dos.',
        en: 'A company that cleans the windows of tall buildings promises two things: to review its assistant every three months and to train everyone who uses it. A customer wants to check that both were done. Which two documents show it? Choose two.',
      },
      hint: {
        es: 'Una regla dice lo que debería pasar. Busque lo que muestra que pasó.',
        en: 'A rule says what should happen. Look for what shows that it did.',
      },
      options: [
        {
          id: 'minutes',
          text: {
            es: 'Las actas de las revisiones de este año, con fecha, nombres y lo que se corrigió',
            en: 'The minutes of this year’s reviews, with the dates, the names and what was fixed',
          },
          correct: true,
          why: {
            es: 'Muestran si hubo una revisión cada tres meses, quién la hizo y qué cambió después.',
            en: 'They show whether there was a review every three months, who did it and what changed afterward.',
          },
        },
        {
          id: 'course-list',
          text: {
            es: 'La lista de quienes tomaron el curso, con la fecha de cada persona',
            en: 'The list of who took the course, with the date for each person',
          },
          correct: true,
          why: {
            es: 'Comparada con la lista de quienes usan el asistente, muestra si falta alguien.',
            en: 'Compared with the list of people who use the assistant, it shows whether anyone is missing.',
          },
        },
        {
          id: 'policy-text',
          text: {
            es: 'La política firmada, donde dice que habrá una revisión cada tres meses',
            en: 'The signed policy, which says there will be a review every three months',
          },
          correct: false,
          why: {
            es: 'Dice lo que la empresa decidió. No muestra que alguien lo haya hecho.',
            en: 'It says what the company decided. It doesn’t show that anybody did it.',
          },
        },
        {
          id: 'course-topics',
          text: {
            es: 'El programa del curso, con los temas y las horas que dura',
            en: 'The outline of the course, with its topics and how many hours it takes',
          },
          correct: false,
          why: {
            es: 'Sirve para juzgar si el curso es bueno. No dice quién lo tomó.',
            en: 'It helps to judge whether the course is good. It doesn’t say who took it.',
          },
        },
        {
          id: 'soc-report',
          text: {
            es: 'Un informe SOC reciente, descargado de AWS Artifact',
            en: 'A recent SOC report, downloaded from AWS Artifact',
          },
          correct: false,
          why: {
            es: 'Trata de los controles de AWS. Quien lo escribió no estuvo en las revisiones ni en los cursos de esta empresa.',
            en: 'It is about AWS’s controls. Whoever wrote it wasn’t at this company’s reviews or courses.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-bell-foundry',
      type: 'single',
      objective: 'separate-proof',
      prompt: {
        es: 'Una fundición de campanas hizo un asistente con Amazon Bedrock. Quiere mencionar en su página web el certificado ISO/IEC 42001 que tiene AWS. ¿Qué frase respalda ese certificado?',
        en: 'A bell foundry built an assistant on Amazon Bedrock. On its website, it wants to mention the ISO/IEC 42001 certificate that AWS holds. Which sentence does that certificate back up?',
      },
      options: [
        {
          id: 'provider',
          text: {
            es: '«Nuestro proveedor, AWS, tiene el certificado ISO/IEC 42001».',
            en: '“Our provider, AWS, holds the ISO/IEC 42001 certificate.”',
          },
          correct: true,
          why: {
            es: 'El certificado cubre cómo AWS administra la IA en los servicios que el propio documento nombra. La fundición tendría que pasar su propia auditoría.[^iso-42001-faqs]',
            en: 'The certificate covers how AWS manages AI in the services the document itself names. The foundry would have to pass an audit of its own.[^iso-42001-faqs]',
          },
        },
        {
          id: 'assistant',
          text: {
            es: '«Nuestro asistente tiene el certificado ISO/IEC 42001 de AWS».',
            en: '“Our assistant holds AWS’s ISO/IEC 42001 certificate.”',
          },
          correct: false,
          why: {
            es: 'El asistente lo construyó la fundición, y quien auditó a AWS no lo revisó. La norma mira cómo trabaja una organización, y no certifica un programa suelto.',
            en: 'The foundry built the assistant, and whoever audited AWS didn’t examine it. The standard looks at how an organization works and doesn’t certify a single program.',
          },
        },
        {
          id: 'downloaded',
          text: {
            es: '«Nos certificamos en ISO/IEC 42001 por medio de AWS Artifact».',
            en: '“We were certified in ISO/IEC 42001 through AWS Artifact.”',
          },
          correct: false,
          why: {
            es: 'AWS Artifact entrega copias de los documentos de AWS. Descargar una no certifica a nadie.',
            en: 'AWS Artifact gives out copies of AWS’s documents. Downloading one doesn’t certify anybody.',
          },
        },
        {
          id: 'inside-aws',
          text: {
            es: '«Cumplimos la norma ISO/IEC 42001 en todo lo que hacemos en AWS».',
            en: '“We comply with ISO/IEC 42001 in everything we do on AWS.”',
          },
          correct: false,
          why: {
            es: 'Lo que la fundición hace en AWS, como dar permisos y elegir datos, es su parte. El certificado de AWS no la cubre.',
            en: 'What the foundry does on AWS, such as granting permissions and choosing data, is its own part. AWS’s certificate doesn’t cover it.',
          },
        },
      ],
    },
    {
      id: 'quiz-seed-bank',
      type: 'multiple',
      objective: 'separate-proof',
      prompt: {
        es: 'Un banco de semillas abre a investigadores un asistente hecho con Amazon Bedrock. Un auditor pide cinco pruebas. ¿Cuáles tiene que preparar el propio banco? Elija tres.',
        en: 'A seed bank opens an assistant built on Amazon Bedrock to researchers. An auditor asks for five pieces of proof. Which ones does the bank have to produce itself? Choose three.',
      },
      options: [
        {
          id: 'who-opens',
          text: {
            es: 'Quién tiene permiso para abrir los datos de los donantes',
            en: 'Who has permission to open the donors’ data',
          },
          correct: true,
          why: {
            es: 'Los permisos los da el banco. Config puede mostrar cómo estaban y CloudTrail, quién los cambió.',
            en: 'The bank grants the permissions. Config can show how they were set, and CloudTrail who changed them.',
          },
        },
        {
          id: 'staff-course',
          text: {
            es: 'Qué aprendió el personal antes de usar el asistente',
            en: 'What the staff learned before using the assistant',
          },
          correct: true,
          why: {
            es: 'AWS capacita a sus empleados, y cada cliente a los suyos.[^aws-shared-responsibility]',
            en: 'AWS trains its own employees, and each customer trains theirs.[^aws-shared-responsibility]',
          },
        },
        {
          id: 'answers-checked',
          text: {
            es: 'Cómo se revisaron las respuestas antes de abrir el asistente',
            en: 'How the answers were checked before the assistant was opened',
          },
          correct: true,
          why: {
            es: 'El banco eligió los documentos y las instrucciones, así que le toca comprobar lo que el asistente contesta.',
            en: 'The bank chose the documents and the instructions, so checking what the assistant answers is up to the bank.',
          },
        },
        {
          id: 'building-entry',
          text: {
            es: 'Quién puede entrar a los edificios donde están las máquinas',
            en: 'Who can enter the buildings where the machines are',
          },
          correct: false,
          why: {
            es: 'La seguridad física de los centros de datos es la parte de AWS. La prueba está en los informes de AWS Artifact.',
            en: 'The physical security of the data centers is AWS’s part. The proof is in the reports in AWS Artifact.',
          },
        },
        {
          id: 'machine-patches',
          text: {
            es: 'Cómo se corrigen las fallas de las máquinas que ejecutan Bedrock',
            en: 'How flaws are fixed in the machines that run Bedrock',
          },
          correct: false,
          why: {
            es: 'Bedrock es un servicio administrado, y AWS mantiene sus máquinas. Si el banco alquilara un servidor de Amazon EC2, corregir su sistema operativo sí le tocaría.[^aws-shared-responsibility]',
            en: 'Bedrock is a managed service, and AWS maintains its machines. If the bank rented an Amazon EC2 server, fixing its operating system would be up to the bank.[^aws-shared-responsibility]',
          },
        },
      ],
    },
    {
      id: 'quiz-tattoo-studio',
      type: 'single',
      objective: 'choose-service',
      prompt: {
        es: 'La dueña de un estudio de tatuajes lleva un año con sus reservas en AWS. Nunca ha escrito reglas para su cuenta. Quiere ideas para gastar menos y cerrar huecos de seguridad en su cuenta. ¿Qué servicio abre?',
        en: 'The owner of a tattoo studio has had her bookings on AWS for a year. She has never written rules for her account. She wants ideas for spending less and closing security gaps in her account. Which service does she open?',
      },
      options: [
        {
          id: 'advisor',
          text: { es: 'AWS Trusted Advisor', en: 'AWS Trusted Advisor' },
          correct: true,
          why: {
            es: 'Revisa la cuenta y recomienda según las buenas prácticas de AWS, también sobre costo y rendimiento. Con algunos planes de soporte faltan los consejos de costo, así que la dueña tiene que mirar cuál tiene.[^aws-trusted-advisor]',
            en: 'It inspects the account and gives advice based on AWS best practices, on cost and performance too. With some support plans the cost advice is missing, so the owner has to check which one she has.[^aws-trusted-advisor]',
          },
        },
        {
          id: 'config',
          text: { es: 'AWS Config', en: 'AWS Config' },
          correct: false,
          why: {
            es: 'Compara recursos con reglas que alguien eligió antes. Le servirá cuando la dueña sepa qué quiere exigir. No da consejos para gastar menos.',
            en: 'It checks resources against rules someone chose beforehand. It will help once she knows what she wants to require. It doesn’t give advice on spending less.',
          },
        },
        {
          id: 'inspector',
          text: { es: 'Amazon Inspector', en: 'Amazon Inspector' },
          correct: false,
          why: {
            es: 'Encuentra fallas conocidas en el software y servidores expuestos. Cubre una parte de la seguridad y nada del gasto.',
            en: 'It finds known flaws in software and exposed servers. It covers part of security and nothing about spending.',
          },
        },
        {
          id: 'artifact',
          text: { es: 'AWS Artifact', en: 'AWS Artifact' },
          correct: false,
          why: {
            es: 'Tiene informes sobre AWS y otros proveedores. No sabe nada de las reservas ni de los gastos del estudio.',
            en: 'It has reports on AWS and other providers. It knows nothing about the studio’s bookings or its spending.',
          },
        },
      ],
    },
    {
      id: 'quiz-scaffolding',
      type: 'single',
      objective: 'choose-service',
      prompt: {
        es: 'Una empresa de andamios hace sus cálculos en un servidor que creó en AWS hace un año. Config y CloudTrail registran toda la cuenta desde hace dos años. Un auditor pregunta si el disco del servidor estaba cifrado el 5 de junio, y quién creó el servidor. ¿Dónde está cada respuesta?',
        en: 'A scaffolding company does its calculations on a server it created on AWS a year ago. Config and CloudTrail have been recording the whole account for two years. An auditor asks whether the server’s disk was encrypted on June 5, and who created the server. Where is each answer?',
      },
      options: [
        {
          id: 'config-then-trail',
          text: {
            es: 'El cifrado, en Config. Quién lo creó, en CloudTrail.',
            en: 'The encryption, in Config. Who created it, in CloudTrail.',
          },
          correct: true,
          why: {
            es: 'La primera pregunta es por un estado en una fecha, y la segunda por el autor de una acción.',
            en: 'The first question is about a state on a date, and the second about who took an action.',
          },
        },
        {
          id: 'trail-then-config',
          text: {
            es: 'El cifrado, en CloudTrail. Quién lo creó, en Config.',
            en: 'The encryption, in CloudTrail. Who created it, in Config.',
          },
          correct: false,
          why: {
            es: 'Están al revés. Config guarda cómo está cada recurso y CloudTrail guarda lo que hizo cada identidad.',
            en: 'That is backwards. Config keeps the state of each resource, and CloudTrail keeps what each identity did.',
          },
        },
        {
          id: 'both-config',
          text: {
            es: 'Las dos, en Config, que guarda la historia del servidor.',
            en: 'Both, in Config, which keeps the server’s history.',
          },
          correct: false,
          why: {
            es: 'Esa historia muestra los cambios de configuración. Para saber quién actuó hay que ir a CloudTrail.',
            en: 'That history shows the changes in configuration. To know who acted, you have to go to CloudTrail.',
          },
        },
        {
          id: 'both-trail',
          text: {
            es: 'Las dos, en CloudTrail, que guarda lo que pasa en la cuenta.',
            en: 'Both, in CloudTrail, which keeps what happens in the account.',
          },
          correct: false,
          why: {
            es: 'CloudTrail tiene la creación y a su autor. Para el 5 de junio habría que deducir el estado a partir de las acciones, y Config ya lo guarda.',
            en: 'CloudTrail has the creation and its author. For June 5 you would have to work out the state from the actions, and Config already keeps it.',
          },
        },
      ],
    },
    {
      id: 'quiz-nanny-agency',
      type: 'single',
      objective: 'place-scope',
      prompt: {
        es: 'Una agencia de niñeras usa, con un contrato de empresa, un programa donde guarda los datos de cada niñera. Esta semana el programa estrena un botón que escribe con IA la presentación que leen las familias. ¿En qué ámbito está ese uso, y qué tarea trae?',
        en: 'A nanny agency uses a program, under a company contract, to keep each nanny’s details. This week the program gets a button that uses AI to write the profile that families read. Which scope is this use in, and which duty comes with it?',
      },
      options: [
        {
          id: 'scope-2',
          text: {
            es: 'Ámbito 2: leer en el contrato a dónde van los datos y si entrenan modelos',
            en: 'Scope 2: read in the contract where the data goes and whether it trains models',
          },
          correct: true,
          why: {
            es: 'La IA viene dentro de una aplicación de otra empresa, y hay un contrato. Un botón nuevo puede cambiar lo que se hace con los datos de las niñeras.',
            en: 'The AI comes inside another company’s application, and there is a contract. A new button may change what is done with the nannies’ data.',
          },
        },
        {
          id: 'scope-1',
          text: {
            es: 'Ámbito 1: escribir solo datos públicos, aunque haya un contrato firmado',
            en: 'Scope 1: type only public data, even though there is a signed contract',
          },
          correct: false,
          why: {
            es: 'El ámbito 1 es el de una aplicación para el público (consumer application), sin contrato de empresa. Aquí lo hay, y puede proteger los datos que la agencia escriba.',
            en: 'Scope 1 is for a consumer application, with no company contract. Here there is one, and it may protect the data the agency types.',
          },
        },
        {
          id: 'scope-3',
          text: {
            es: 'Ámbito 3: proteger la aplicación, porque funciona con un modelo ya entrenado',
            en: 'Scope 3: protect the application, because it runs on an already trained model',
          },
          correct: false,
          why: {
            es: 'El ámbito 3 es para quien construye su aplicación. Esta la construyó y la mantiene el proveedor.',
            en: 'Scope 3 is for whoever builds the application. The provider built this one and maintains it.',
          },
        },
        {
          id: 'no-scope',
          text: {
            es: 'Ninguno: el programa ya se usaba en la agencia antes de que tuviera IA',
            en: 'None: the agency was already using the program before it had AI',
          },
          correct: false,
          why: {
            es: 'Cuenta lo que el programa hace hoy. También hay que revisar las funciones de IA que llegan con una actualización.',
            en: 'What counts is what the program does today. AI features that arrive with an update have to be reviewed too.',
          },
        },
      ],
    },
    {
      id: 'quiz-sailors-letters',
      type: 'single',
      objective: 'place-scope',
      prompt: {
        es: 'Un sindicato de marineros ajusta un modelo con 2,000 cartas de sus afiliados para que ayude a redactar respuestas. Diez de esas cartas traen diagnósticos médicos que solo puede leer el equipo de salud. Las demás las puede leer todo el personal. ¿Quién debería poder usar el modelo ajustado?',
        en: 'A sailors’ union tunes a model on 2,000 letters from its members so that it helps draft replies. Ten of those letters contain medical diagnoses that only the health team may read. All the staff may read the rest. Who should be able to use the tuned model?',
      },
      options: [
        {
          id: 'health-team',
          text: {
            es: 'Solo el equipo de salud, porque el modelo aprendió también de esas diez cartas',
            en: 'Only the health team, because the model learned from those ten letters too',
          },
          correct: true,
          why: {
            es: 'Una respuesta podría repetir algo de ellas, y un permiso no puede esconder esa parte. Para abrirlo a todos, habría que ajustar otro modelo sin esas diez cartas.[^generative-ai-scoping-matrix]',
            en: 'An answer could repeat something from them, and a permission can’t hide that part. To open it to everyone, the union would have to tune another model without those ten letters.[^generative-ai-scoping-matrix]',
          },
        },
        {
          id: 'few-letters',
          text: {
            es: 'Todo el personal, porque las cartas médicas son menos del 1% del total',
            en: 'All the staff, because the medical letters are less than 1% of the total',
          },
          correct: false,
          why: {
            es: 'El modelo se protege por el dato más delicado, aunque sea uno solo. La proporción no cambia quién puede leer un diagnóstico.',
            en: 'You protect the model by its most sensitive data, even if there is only one piece. The share doesn’t change who may read a diagnosis.',
          },
        },
        {
          id: 'not-files',
          text: {
            es: 'Todo el personal, porque un modelo no guarda las cartas como archivos',
            en: 'All the staff, because a model doesn’t store the letters as files',
          },
          correct: false,
          why: {
            es: 'No las guarda como archivos, pero aprendió de ellas, y parte de su contenido puede aparecer en una respuesta.',
            en: 'It doesn’t store them as files, but it learned from them, and part of what they say can turn up in an answer.',
          },
        },
        {
          id: 'tuning-team',
          text: {
            es: 'Solo quienes lo ajustaron, porque son los que conocen el modelo',
            en: 'Only the people who tuned it, because they are the ones who know the model',
          },
          correct: false,
          why: {
            es: 'Conocer el modelo no da derecho a leer diagnósticos. Cuenta quién tenía permiso para ver las cartas.',
            en: 'Knowing the model doesn’t give anyone the right to read diagnoses. What counts is who was allowed to see the letters.',
          },
        },
      ],
    },
    {
      id: 'quiz-volcano-tours',
      type: 'single',
      objective: 'keep-protocol',
      prompt: {
        es: 'Una empresa de excursiones a volcanes revisa su asistente solo con reglas de AWS Config, que llevan meses sin marcar nada. En ese tiempo, el asistente les recomendó a varias familias subir en sandalias, y en la empresa nadie lo supo. ¿Qué le falta al protocolo?',
        en: 'A company that runs volcano hikes reviews its assistant only with AWS Config rules, which haven’t flagged anything for months. In that time, the assistant told several families to climb in sandals, and nobody at the company knew. What is the protocol missing?',
      },
      options: [
        {
          id: 'person-reads',
          text: {
            es: 'Que una persona lea algunas respuestas en fechas fijas',
            en: 'A person who reads some of the answers on fixed dates',
          },
          correct: true,
          why: {
            es: 'Un guía de montaña reconoce ese mal consejo al leerlo. Config mira cómo están configurados los recursos, y esa configuración estaba bien.',
            en: 'A mountain guide would recognize that bad advice on reading it. Config looks at how resources are set up, and the setup was fine.',
          },
        },
        {
          id: 'more-often',
          text: {
            es: 'Que las reglas de Config se evalúen más veces al día',
            en: 'Having the Config rules evaluated more times a day',
          },
          correct: false,
          why: {
            es: 'Ninguna regla describe un mal consejo. Con más evaluaciones, el resultado seguiría siendo el mismo.',
            en: 'No rule describes a piece of bad advice. With more evaluations, the result would still be the same.',
          },
        },
        {
          id: 'aws-report',
          text: {
            es: 'Que la empresa descargue cada mes un informe de AWS Artifact',
            en: 'Downloading a report from AWS Artifact every month',
          },
          correct: false,
          why: {
            es: 'Los auditores que revisan AWS no leen las respuestas de este asistente. El informe hablaría de la infraestructura.',
            en: 'The auditors who examine AWS don’t read this assistant’s answers. The report would be about the infrastructure.',
          },
        },
        {
          id: 'stronger-policy',
          text: {
            es: 'Que la política prohíba al asistente dar malos consejos',
            en: 'A policy that forbids the assistant from giving bad advice',
          },
          correct: false,
          why: {
            es: 'Prohibirlo no muestra cuándo ocurre. Hace falta alguien que lo compruebe y una fecha para hacerlo.',
            en: 'Forbidding it doesn’t show when it happens. Someone has to check, on a set date.',
          },
        },
      ],
    },
    {
      id: 'quiz-costume-workshop',
      type: 'multiple',
      objective: 'keep-protocol',
      prompt: {
        es: 'Un taller de disfraces escribe el protocolo de su asistente, que responde a clientes. Ya tiene una política firmada, una responsable, dos revisiones al año con fecha y las personas que harán cada una. Quiere agregar los dos elementos de gobernanza que le faltan. ¿Cuáles son? Elija dos.',
        en: 'A costume workshop writes the protocol for its assistant, which answers customers. It already has a signed policy, a person responsible, two dated reviews a year and the people who will do each one. It wants to add the two governance elements it is missing. Which are they? Choose two.',
      },
      options: [
        {
          id: 'tell-customers',
          text: {
            es: 'Avisar a los clientes que responde una IA y en qué puede fallar',
            en: 'Telling customers that an AI is answering and where it can go wrong',
          },
          correct: true,
          why: {
            es: 'Es la transparencia. Con ese aviso, un cliente sabe cuándo le conviene confirmar con una persona.',
            en: 'This is transparency. With that notice, a customer knows when to confirm with a person.',
          },
        },
        {
          id: 'train-staff',
          text: {
            es: 'Capacitar a los empleados según lo que cada uno hace con el asistente',
            en: 'Training the employees according to what each one does with the assistant',
          },
          correct: true,
          why: {
            es: 'Quien corrige respuestas y quien cambia el prompt necesitan saber cosas distintas antes de empezar.',
            en: 'The person who corrects answers and the one who changes the prompt need to know different things before they start.',
          },
        },
        {
          id: 'own-model',
          text: {
            es: 'Entrenar un modelo propio desde cero para llegar al ámbito 5',
            en: 'Training a model of their own from scratch to reach scope 5',
          },
          correct: false,
          why: {
            es: 'Los ámbitos describen cuánto construye usted. No son una escala de calidad, y el 5 trae más tareas.',
            en: 'The scopes describe how much you build. They aren’t a scale of quality, and scope 5 brings more duties.',
          },
        },
        {
          id: 'drop-dates',
          text: {
            es: 'Cambiar las dos fechas por una revisión cuando algo salga mal',
            en: 'Replacing the two dates with a review when something goes wrong',
          },
          correct: false,
          why: {
            es: 'Después de un problema también hay que revisar, pero las fechas siguen haciendo falta: hay fallas de las que nadie avisa.',
            en: 'You need a review after a problem too, but the dates still matter: some failures go unreported.',
          },
        },
        {
          id: 'advisor-signs',
          text: {
            es: 'Pedir a AWS Trusted Advisor que apruebe la política del taller',
            en: 'Asking AWS Trusted Advisor to approve the workshop’s policy',
          },
          correct: false,
          why: {
            es: 'Trusted Advisor revisa la cuenta de AWS y recomienda. La política la aprueba quien responde por ella en el taller.',
            en: 'Trusted Advisor inspects the AWS account and gives advice. The policy is approved by whoever answers for it at the workshop.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-artifact',
      front: {
        es: '¿Qué prueba un informe de auditoría sobre AWS, descargado de AWS Artifact?',
        en: 'What does an audit report on AWS, downloaded from AWS Artifact, prove?',
      },
      back: {
        es: 'La parte de AWS. Su aplicación, sus datos y sus permisos necesitan su propia prueba.',
        en: 'AWS’s part. Your application, your data and your permissions need proof of their own.',
      },
    },
    {
      id: 'card-config',
      front: {
        es: '¿Qué pregunta contesta AWS Config?',
        en: 'Which question does AWS Config answer?',
      },
      back: {
        es: '¿Cómo estaba configurado este recurso, y cumple mi regla?',
        en: 'How was this resource set up, and does it meet my rule?',
      },
    },
    {
      id: 'card-cloudtrail',
      front: {
        es: '¿Qué pregunta contesta AWS CloudTrail?',
        en: 'Which question does AWS CloudTrail answer?',
      },
      back: { es: '¿Quién hizo qué, y cuándo?', en: 'Who did what, and when?' },
    },
    {
      id: 'card-inspector-advisor',
      front: {
        es: '¿En qué se diferencian Amazon Inspector y AWS Trusted Advisor?',
        en: 'How do Amazon Inspector and AWS Trusted Advisor differ?',
      },
      back: {
        es: 'Inspector busca fallas conocidas en su software. Trusted Advisor da recomendaciones sobre toda la cuenta.',
        en: 'Inspector looks for known flaws in your software. Trusted Advisor gives recommendations on the whole account.',
      },
    },
    {
      id: 'card-scopes',
      front: {
        es: '¿Cuáles son los cinco ámbitos de la matriz?',
        en: 'What are the five scopes of the matrix?',
      },
      back: {
        es: '1, aplicación para el público, sin contrato de empresa. 2, aplicación de otra empresa, con contrato. 3, aplicación propia con un modelo sin cambios. 4, con un modelo ajustado. 5, con un modelo entrenado desde cero.',
        en: '1, a consumer application, with no company contract. 2, an enterprise application, with a contract. 3, your own application on an unchanged model. 4, on a tuned model. 5, on a model trained from scratch.',
      },
    },
    {
      id: 'card-tuned-model',
      front: {
        es: '¿Cómo se protege un modelo ajustado con sus datos?',
        en: 'How do you protect a model tuned on your data?',
      },
      back: {
        es: 'Como el más delicado de esos datos. Lo usa solo quien podría verlo.',
        en: 'Like the most sensitive of that data. Only people who could see it may use the model.',
      },
    },
    {
      id: 'card-review',
      front: {
        es: '¿Cuándo se adelanta una revisión?',
        en: 'When does a review come forward?',
      },
      back: {
        es: 'Cuando hay un cambio importante, como un modelo ajustado o un contrato nuevo.',
        en: 'When something important changes, such as a tuned model or a new contract.',
      },
    },
  ],
}
