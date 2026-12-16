import type { Lesson } from '@/lib/content/schema'

export const COORDINATOR_AND_SUBAGENTS: Lesson = {
  id: 'coordinator-and-subagents',
  title: {
    es: 'Un coordinador reparte el trabajo y une los resultados',
    en: 'A coordinator splits the work and joins the results',
  },
  summary: {
    es: 'Arregle un informe que dejó fuera seis de las nueve partes de su tema. Al terminar sabrá dividir un tema entre varios agentes, mandar a buscar solo lo que falta y decidir a cuántos llamar.',
    en: 'Fix a report that left out six of the nine parts of its topic. By the end you’ll know how to split a topic among several agents, send out only for what is missing, and decide how many to call.',
  },
  minutes: 32,
  reviewed: '2026-12-16',
  objectives: [
    {
      id: 'divide-a-topic',
      text: {
        es: 'Dividir un tema entre subagentes sin dejar partes fuera ni repetir búsquedas, y reconocer un informe cuya división falló.',
        en: 'Split a topic among subagents without leaving parts out or repeating searches, and recognize a report whose split went wrong.',
      },
      tasks: ['1.2'],
      sections: ['nobody-had-failed', 'split-the-whole-topic'],
    },
    {
      id: 'close-the-gaps',
      text: {
        es: 'Diseñar una segunda vuelta que busque solo lo que falta, repita la síntesis y sepa cuándo parar.',
        en: 'Design a second round that searches only for what is missing, repeats the synthesis and knows when to stop.',
      },
      tasks: ['1.2'],
      sections: ['only-what-is-missing'],
    },
    {
      id: 'route-through-the-center',
      text: {
        es: 'Explicar qué se gana y qué se arriesga cuando toda la comunicación pasa por el coordinador.',
        en: 'Explain what you gain and what you risk when all communication goes through the coordinator.',
      },
      tasks: ['1.2'],
      sections: ['through-the-coordinator'],
    },
    {
      id: 'choose-whom-to-call',
      text: {
        es: 'Elegir a qué subagentes llama el coordinador según la pregunta, y reconocer el trabajo que hace mejor un solo agente.',
        en: 'Choose which subagents the coordinator calls for each question, and recognize work that a single agent does better.',
      },
      tasks: ['1.2'],
      sections: ['question-decides'],
    },
  ],
  sections: [
    {
      id: 'nobody-had-failed',
      title: {
        es: 'El informe salió incompleto y nadie había fallado',
        en: 'The report came out incomplete and nobody had failed',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Ignacio trabaja en la oficina de su ciudad que estudia el ruido de la noche. Pidió a un sistema de varios agentes un informe sobre cómo bajarlo, y esa misma tarde tenía 30 páginas claras y bien citadas sobre bares, músicos de la calle y fiestas. En la reunión, una concejala hizo la primera pregunta: «¿Y el camión de la basura?». Es la queja que más recibe la oficina. El informe no lo nombraba.',
            en: 'Ignacio works in the city office that studies noise at night. He asked a system of several agents for a report on how to lower it, and that same afternoon he had 30 clear, well-sourced pages on bars, street musicians and parties. At the meeting, a council member asked the first question: “What about the garbage truck?” It is the complaint the office gets most. The report didn’t mention it.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Un agente es Claude con herramientas y una tarea por terminar. En el sistema de Ignacio hay uno que recibe la tarea completa, el [[coordinator|coordinador]] (coordinator). La divide (task decomposition), le da cada parte a otro agente (delegation) y une lo que devuelven (result aggregation).[^ccar-f-guide] Cada uno de esos otros es un [[subagent|subagente]] (subagent). Esa tarde, tres buscaron información y un cuarto escribió la [[synthesis|síntesis]] (synthesis), el texto que junta lo que trajeron los demás.',
            en: 'An agent is Claude with tools and a task to finish. In Ignacio’s system, one of them gets the whole task: the [[coordinator|coordinator]] (coordinador). It splits the task, hands each part to another agent and joins what they return. The exam calls those steps task decomposition, delegation and result aggregation.[^ccar-f-guide] Each of those others is a [[subagent|subagent]] (subagente). That afternoon, three searched for information and a fourth wrote the [[synthesis|synthesis]] (síntesis), the text that brings together what the others found.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El coordinador le escribe a cada subagente un [[brief|encargo]] (brief), el prompt con su parte del trabajo. El subagente tiene un [[isolated-context|contexto aislado]] (isolated context): no ve la conversación del coordinador ni lo que encuentran los demás.[^sdk-subagents] Trabaja con lo que dice su encargo.',
            en: 'The coordinator writes each subagent a [[brief|brief]] (encargo), the prompt with its part of the work. The subagent has an [[isolated-context|isolated context]] (contexto aislado): it doesn’t see the coordinator’s conversation or what the others find.[^sdk-subagents] It works from what its brief says.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En el laboratorio, usted es el coordinador. El tema de Ignacio es un mapa de nueve partes, y seis quedaron vacías. Primero decida por qué. Después reparta el tema entre los tres subagentes que buscan, mande una segunda vuelta y atienda una pregunta corta. Fíjese en dos números, las partes completas y las búsquedas gastadas. Pruebe también un mal reparto: dos subagentes en la misma parte, o cinco partes para uno solo.',
            en: 'In the lab, you are the coordinator. Ignacio’s topic is a map of nine parts, and six were left empty. First decide why. Then split the topic among the three subagents that search, send a second round and handle a short question. Watch two numbers, the complete parts and the searches spent. Try a bad split too: two subagents on the same part, or five parts for one of them.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'research-team',
            topic: {
              es: 'Menos ruido de noche en la ciudad',
              en: 'Less noise at night in the city',
            },
            parts: [
              {
                id: 'bars',
                name: { es: 'Bares y terrazas', en: 'Bars and patios' },
              },
              {
                id: 'music',
                name: { es: 'Música en la calle', en: 'Street music' },
              },
              {
                id: 'parties',
                name: { es: 'Fiestas en casas', en: 'House parties' },
              },
              {
                id: 'traffic',
                name: { es: 'Tráfico y motos', en: 'Traffic and motorbikes' },
              },
              {
                id: 'garbage',
                name: { es: 'Basura y reparto', en: 'Garbage and deliveries' },
              },
              {
                id: 'roadworks',
                name: { es: 'Obras de noche', en: 'Night road works' },
              },
              {
                id: 'sleep',
                name: { es: 'Sueño y salud', en: 'Sleep and health' },
              },
              {
                id: 'rules',
                name: { es: 'Normas y multas', en: 'Rules and fines' },
              },
              {
                id: 'windows',
                name: { es: 'Ventanas y muros', en: 'Windows and walls' },
              },
            ],
            first: [['bars'], ['bars', 'music'], ['parties']],
            narrow: {
              es: 'El coordinador leyó «ruido de noche» como «vida nocturna» y solo repartió eso.',
              en: 'The coordinator read “noise at night” as “nightlife” and split up only that.',
            },
            weak: [
              {
                part: 'garbage',
                found: {
                  es: 'solo hay datos de otra ciudad',
                  en: 'the only data is from another city',
                },
              },
              {
                part: 'windows',
                found: {
                  es: 'la única fuente es una tienda de ventanas',
                  en: 'the only source is a window store',
                },
              },
            ],
            short: {
              part: 'rules',
              answer: {
                es: 'El horario de silencio empieza a las 10 de la noche.',
                en: 'Quiet hours start at 10 at night.',
              },
            },
            story: {
              report: {
                es: 'Ignacio pidió un informe sobre cómo bajar el ruido de la noche. Los tres subagentes terminaron bien su encargo, pero faltan 6 de las 9 partes del tema.',
                en: 'Ignacio asked for a report on how to lower noise at night. All three subagents did their job well, but 6 of the topic’s 9 parts are missing.',
              },
              question: {
                es: 'Al día siguiente, Ignacio solo pregunta a qué hora empieza el horario de silencio. Eso está en las normas.',
                en: 'The next day, Ignacio asks only what time quiet hours start. That is in the rules.',
              },
            },
            finding: {
              es: 'El informe cubre lo que alguien recibió como encargo. El coordinador divide el tema entero sin repetir partes, revisa la síntesis, manda a buscar solo lo que falta y llama a un subagente cuando basta con uno.',
              en: 'The report covers what somebody was asked to search. The coordinator splits the whole topic without repeating parts, checks the synthesis, sends out only what is missing, and calls one subagent when one is enough.',
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Los tres subagentes habían hecho bien su encargo. El coordinador leyó «ruido de la noche» como «vida nocturna» y repartió solo eso. El camión de la basura no estaba en ningún encargo, así que nadie lo buscó ni pudo avisar que faltaba.',
            en: 'All three subagents had done their brief well. The coordinator read “noise at night” as “nightlife” and handed out only that. The garbage truck was in nobody’s brief, so nobody searched for it or could warn that it was missing.',
          },
        },
      ],
    },
    {
      id: 'split-the-whole-topic',
      title: {
        es: 'El informe cubre lo que el coordinador repartió',
        en: 'The report covers what the coordinator handed out',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'El programa de Ignacio guarda en un registro (log) lo que hace el coordinador. Lea juntos los tres encargos y compárelos con la pregunta de arriba.',
            en: 'Ignacio’s program keeps a log (registro) of what the coordinator does. Read the three briefs together and compare them with the question at the top.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'El primer reparto, en el registro del programa',
            en: 'The first split, in the program’s log',
          },
          code: {
            es: `Pregunta: cómo bajar el ruido
          de la noche en la ciudad

Encargo A: bares y terrazas
Encargo B: zona de bares, terrazas
           y música en la calle
Encargo C: fiestas en casas

A: terminado, 3 fuentes
B: terminado, 6 fuentes
   (3 son las mismas de A)
C: terminado, 3 fuentes`,
            en: `Question: how to lower noise
          at night in the city

Brief A: bars and patios
Brief B: bar district, patios
         and street music
Brief C: house parties

A: finished, 3 sources
B: finished, 6 sources
   (3 are the same as A’s)
C: finished, 3 sources`,
          },
          highlight: [1, 2, 4, 5, 6, 7, 10, 11],
        },
        {
          kind: 'text',
          body: {
            es: 'Hay dos fallos, y los dos son del reparto. A y B tienen los bares en común, y por eso volvieron con fuentes repetidas. Además, los tres encargos hablan de vida nocturna. La guía del examen llama a esto una [[narrow-decomposition|división demasiado estrecha]] (overly narrow decomposition), que deja sin cubrir parte de un tema amplio.[^ccar-f-guide] Se corrige en el coordinador, el único que ve la pregunta completa.',
            en: 'Two things went wrong, and both are in the split. A and B share the bars, which is why they came back with repeated sources. And all three briefs are about nightlife. The exam guide calls this an [[narrow-decomposition|overly narrow decomposition]] (división demasiado estrecha), which leaves part of a broad topic uncovered.[^ccar-f-guide] The place to fix it is the coordinator, the only one that sees the whole question.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Para que no vuelva a pasar, el coordinador enumera primero las partes del tema y las compara con la pregunta. Después le da a cada subagente algo que nadie más tenga:',
            en: 'To keep it from happening again, the coordinator first lists the parts of the topic and compares them with the question. Then it gives each subagent something nobody else has:',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: '**Un subtema** (subtopic).[^ccar-f-guide] Uno busca sobre tráfico y motos, y otro, sobre basura y reparto de mercancías.',
              en: '**A subtopic** (subtema).[^ccar-f-guide] One searches traffic and motorbikes, and another, garbage and deliveries.',
            },
            {
              es: '**Un tipo de fuente** (source type).[^ccar-f-guide] Uno lee ordenanzas; otro, estudios de salud; otro, prensa local. Sirve cuando los mismos documentos hablan de varios subtemas, porque cada documento se lee una sola vez.',
              en: '**A type of source** (tipo de fuente).[^ccar-f-guide] One reads city ordinances; another, health studies; another, local press. This helps when the same documents cover several subtopics, because each document is read only once.',
            },
            {
              es: '**Un límite escrito en el encargo**: «Solo basura y reparto. Otro subagente busca sobre tráfico». En el sistema de investigación de Anthropic, los encargos cortos y vagos hicieron que varios subagentes repitieran las mismas búsquedas.[^eng-multi-agent-research]',
              en: '**A limit written in the brief**: “Only garbage and deliveries. Another subagent is searching traffic.” In Anthropic’s research system, short, vague briefs led several subagents to repeat the same searches.[^eng-multi-agent-research]',
            },
          ],
        },
        {
          kind: 'check',
          question: {
            id: 'check-school-canteens',
            type: 'single',
            objective: 'divide-a-topic',
            prompt: {
              es: 'Un ministerio tiene 40 informes sobre comedores escolares, escritos por el mismo sistema de agentes, y sospecha que en algunos el reparto dejó fuera temas enteros. No hay tiempo de releerlos. De cada informe, el registro guarda la pregunta, los encargos, los hallazgos, las fuentes y la síntesis. ¿Qué comparación muestra si el reparto dejó algo fuera?',
              en: 'A ministry has 40 reports on school cafeterias, written by the same system of agents, and suspects that in some of them the split left out whole topics. There is no time to reread them. For each report, the log keeps the question, the briefs, the findings, the sources and the synthesis. Which comparison shows whether the split left something out?',
            },
            options: [
              {
                id: 'question-and-briefs',
                text: {
                  es: 'La pregunta del informe con los encargos que escribió el coordinador.',
                  en: 'The report’s question with the briefs that the coordinator wrote.',
                },
                correct: true,
                why: {
                  es: 'Un tema que está en la pregunta y en ningún encargo se quedó sin subagente. Nadie pudo buscarlo, aunque todos hayan trabajado bien.',
                  en: 'A topic that is in the question and in no brief was left without a subagent. Nobody could search for it, even if they all did their job well.',
                },
              },
              {
                id: 'briefs-and-findings',
                text: {
                  es: 'Cada encargo con los hallazgos que devolvió el subagente que lo recibió.',
                  en: 'Each brief with the findings returned by the subagent that received it.',
                },
                correct: false,
                why: {
                  es: 'Eso muestra si cada subagente hizo lo que le pidieron. Todos pueden haber cumplido, y un tema que nadie pidió no aparece en ninguno de los dos lados.',
                  en: 'That shows whether each subagent did what it was asked. All of them may have, and a topic nobody asked for appears on neither side.',
                },
              },
              {
                id: 'findings-and-synthesis',
                text: {
                  es: 'Los hallazgos de todos los subagentes con lo que dice la síntesis.',
                  en: 'The findings of all the subagents with what the synthesis says.',
                },
                correct: false,
                why: {
                  es: 'Eso muestra si la síntesis perdió algo que ya se había encontrado. Un tema que nadie buscó falta en los hallazgos y también en la síntesis.',
                  en: 'That shows whether the synthesis lost something that had been found. A topic nobody searched for is missing from the findings and from the synthesis too.',
                },
              },
              {
                id: 'sources-side-by-side',
                text: {
                  es: 'Las fuentes que trajo cada subagente con las que trajeron los demás.',
                  en: 'The sources each subagent brought back with those of the others.',
                },
                correct: false,
                why: {
                  es: 'Eso muestra si dos subagentes buscaron lo mismo, que es el otro fallo de un reparto. Puede no haber ninguna fuente repetida y faltar la mitad del tema.',
                  en: 'That shows whether two subagents searched for the same thing, which is the other way a split goes wrong. There can be no repeated source at all and half the topic missing.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'only-what-is-missing',
      title: {
        es: 'La segunda vuelta va solo a lo que falta',
        en: 'The second round goes only to what is missing',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Con el tema bien repartido, dos partes volvieron flojas. Sobre la basura solo había datos de otra ciudad, y la única fuente sobre ventanas era una tienda que las vende. Un subagente conoce su parte y nada más. Los huecos se ven cuando todo está junto, y por eso el coordinador compara la síntesis con la pregunta original.',
            en: 'With the topic well split, two parts came back thin. On garbage, the only data was from another city, and the only source on windows was a store that sells them. A subagent knows its own part and nothing else. The gaps show once everything is together, so the coordinator compares the synthesis with the original question.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Lo que sigue es un [[refinement-loop|bucle de refinamiento]] (iterative refinement loop):[^ccar-f-guide]',
            en: 'What follows is an [[refinement-loop|iterative refinement loop]] (bucle de refinamiento):[^ccar-f-guide]',
          },
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              es: 'El coordinador busca en la síntesis partes sin respuesta o con poco apoyo.',
              en: 'The coordinator looks in the synthesis for parts with no answer or little support.',
            },
            {
              es: 'Envía a los subagentes que buscan o leen documentos una consulta precisa (targeted query) sobre cada hueco.',
              en: 'It sends the subagents that search or read documents a targeted query (consulta precisa) about each gap.',
            },
            {
              es: 'Pide otra síntesis, con los hallazgos de antes y los nuevos.',
              en: 'It asks for another synthesis, with the earlier findings and the new ones.',
            },
            {
              es: 'Vuelve a revisarla, y repite hasta que la pregunta quede bien cubierta.',
              en: 'It checks that one too, and repeats until the question is well covered.',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'El encargo de la segunda vuelta es más preciso que el primero. El primero decía «medidas contra el ruido de la basura y el reparto». El nuevo dice: «Averigüe a qué horas pasa el camión de la basura en nuestra ciudad y cuánto ruido hace. Ya tenemos el estudio de otra ciudad». Cada llamada empieza de cero, y el subagente no recuerda la primera vuelta.[^ccar-f-guide] Sin esa última frase, podría traer el mismo estudio.',
            en: 'The brief for the second round is more precise than the first. The first one said “measures against noise from garbage and deliveries.” The new one says: “Find out what time the garbage truck comes by in our city and how loud it is. We already have the study from another city.” Each call starts from zero, and the subagent doesn’t remember the first round.[^ccar-f-guide] Without that last sentence, it could bring back the same study.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El bucle necesita dos formas de parar. La primera es llegar a una cobertura (coverage) suficiente, que se define antes de empezar: Ignacio pidió tres fuentes por parte. La segunda es un máximo de vueltas, porque hay datos que nadie publicó. Los primeros agentes de investigación de Anthropic buscaban sin fin fuentes que no existían.[^eng-multi-agent-research] Si se acaban las vueltas, el informe sale y dice qué quedó sin cubrir.',
            en: 'The loop needs two ways to stop. The first is reaching enough coverage, which you define before you start: Ignacio asked for three sources per part. The second is a maximum number of rounds, because some facts were never published. Anthropic’s early research agents searched endlessly for sources that didn’t exist.[^eng-multi-agent-research] If the rounds run out, the report goes out and says what was left uncovered.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-beach-guide',
            type: 'single',
            objective: 'close-the-gaps',
            prompt: {
              es: 'Una editorial prepara una guía de playas. El coordinador lee la síntesis, ve que faltan las corrientes de la playa norte y manda a buscarlas. El subagente vuelve con tres fuentes buenas. La guía se publica igual que estaba, sin las corrientes. ¿Qué paso faltó?',
              en: 'A publisher is preparing a guide to beaches. The coordinator reads the synthesis, sees that the currents at the north beach are missing and sends a subagent to look them up. It comes back with three good sources. The guide is published just as it was, without the currents. Which step was missing?',
            },
            options: [
              {
                id: 'synthesize-again',
                text: {
                  es: 'Pedir otra síntesis con los hallazgos de antes y los nuevos.',
                  en: 'Asking for another synthesis with the earlier findings and the new ones.',
                },
                correct: true,
                why: {
                  es: 'El texto se escribió antes de que llegaran los datos nuevos, y nadie lo volvió a escribir. La vuelta termina cuando otra síntesis los incluye y el coordinador la revisa.',
                  en: 'The text was written before the new data arrived, and nobody wrote it again. The round ends when another synthesis includes them and the coordinator checks it.',
                },
              },
              {
                id: 'search-again',
                text: {
                  es: 'Repetir la búsqueda sobre la playa norte con un encargo más preciso.',
                  en: 'Repeating the search on the north beach with a more precise brief.',
                },
                correct: false,
                why: {
                  es: 'Las tres fuentes ya eran buenas. Otra búsqueda traería más datos, que tampoco llegarían a la guía.',
                  en: 'The three sources were already good. Another search would bring more data, and that wouldn’t reach the guide either.',
                },
              },
              {
                id: 'split-again',
                text: {
                  es: 'Repartir otra vez todas las playas, ahora con las corrientes incluidas.',
                  en: 'Splitting up all the beaches again, this time with the currents included.',
                },
                correct: false,
                why: {
                  es: 'Pagaría de nuevo por todo lo que ya estaba bien. Faltaba una sola parte, y sus fuentes ya habían llegado.',
                  en: 'It would pay again for everything that was already fine. Only one part was missing, and its sources had already arrived.',
                },
              },
              {
                id: 'check-the-sources',
                text: {
                  es: 'Pedir a un segundo subagente que confirme las tres fuentes halladas.',
                  en: 'Asking a second subagent to confirm the three sources that were found.',
                },
                correct: false,
                why: {
                  es: 'Confirmarlas daría más seguridad, y la guía seguiría sin las corrientes. Los datos estaban en manos del coordinador y fuera del texto.',
                  en: 'Confirming them would add certainty, and the guide would still lack the currents. The coordinator had the data, and the text didn’t.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'through-the-coordinator',
      title: {
        es: 'Todo pasa por el coordinador',
        en: 'Everything goes through the coordinator',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'En la segunda vuelta, el subagente de la basura encontró también una ordenanza nueva: ningún camión puede descargar de noche en calles con viviendas. Ese dato cambiaba la parte de normas y multas, que otro subagente había terminado en la primera vuelta. El hallazgo volvió al coordinador, que vio las dos partes y lo puso en el encargo de la síntesis para corregir ambas.',
            en: 'In the second round, the garbage subagent also found a new ordinance: no truck may unload at night on residential streets. That fact changed the part on rules and fines, which another subagent had finished in the first round. The finding went back to the coordinator, which saw both parts and put it in the brief for the synthesis so that both were corrected.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Este diseño se llama [[hub-and-spoke|en estrella]] (hub and spoke). El coordinador está en el centro y los subagentes no se escriben entre ellos. Todo resultado, todo fallo y todo dato que le sirva a otro vuelve al centro. La guía del examen da tres razones:[^ccar-f-guide]',
            en: 'This design is called [[hub-and-spoke|hub and spoke]] (en estrella). The coordinator is at the center and the subagents don’t write to each other. Every result, every failure and every fact that another one could use goes back to the center. The exam guide gives three reasons:[^ccar-f-guide]',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: '**Se puede ver qué pasó** (observability). Un solo registro tiene cada encargo, quién lo recibió y qué devolvió.',
              en: '**You can see what happened** (observability, observabilidad). A single log has every brief, who got it and what came back.',
            },
            {
              es: '**Los fallos se tratan con un mismo criterio** (consistent error handling). Si una página no responde, el coordinador decide si buscar en otra, seguir sin ella o decirlo en el informe.',
              en: '**Failures are handled by the same criteria** (consistent error handling, manejo uniforme de errores). If a site doesn’t respond, the coordinator decides whether to look elsewhere, go on without it or say so in the report.',
            },
            {
              es: '**Cada uno recibe lo que necesita** (controlled information flow). El coordinador elige qué dato pasa a quién, y qué dato no sale.',
              en: '**Each one gets what it needs** (controlled information flow, flujo de información controlado). The coordinator chooses which fact goes to whom, and which one goes nowhere.',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'El centro también puede volverse un cuello de botella (bottleneck). Si el coordinador resume cada vez lo que pasa de uno a otro, los detalles importantes se van perdiendo.[^eng-coordination-patterns] Por eso conviene que pase los hallazgos completos, con sus cifras y su fuente.',
            en: 'The center can also become a bottleneck. If the coordinator summarizes what it passes along each time, important details get lost.[^eng-coordination-patterns] So it should pass findings on complete, with their figures and their source.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Cada viaje al centro también toma tiempo. Si quien escribe la síntesis tiene que comprobar datos sueltos a cada rato, la guía admite darle una herramienta limitada para eso. Las comprobaciones difíciles siguen pasando por el coordinador.[^ccar-f-guide]',
            en: 'Each trip to the center takes time too. If the subagent that writes the synthesis keeps having to check single facts, the guide accepts giving it a limited tool for that. Hard checks still go through the coordinator.[^ccar-f-guide]',
          },
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'En el examen, los subagentes solo hablan con el coordinador',
            en: 'On the exam, subagents talk only to the coordinator',
          },
          body: {
            es: 'La guía pide que toda la comunicación pase por él.[^ccar-f-guide] Las versiones actuales de Claude Code admiten además mensajes directos entre agentes, con la herramienta `SendMessage`, y subagentes que lanzan a otros.[^cc-sub-agents]',
            en: 'The guide asks for all communication to go through it.[^ccar-f-guide] Current versions of Claude Code also allow direct messages between agents, with the `SendMessage` tool, and subagents that launch others.[^cc-sub-agents]',
          },
        },
      ],
    },
    {
      id: 'question-decides',
      title: {
        es: 'La pregunta decide a quién llamar',
        en: 'The question decides whom to call',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'El informe nuevo trajo las nueve partes, y la concejala empezó por la de la basura. Al día siguiente, Ignacio solo quería saber a qué hora empieza el horario de silencio. El coordinador llamó a un solo subagente, que abrió las normas y respondió: a las 10 de la noche. En el laboratorio, esa respuesta costó 5 búsquedas. Con el equipo entero habría costado 33.',
            en: 'The new report had all nine parts, and the council member started with the one on garbage. The next day, Ignacio wanted to know only what time quiet hours start. The coordinator called only one subagent, which opened the rules and answered: at 10 at night. In the lab, that answer cost 5 searches. With the whole team it would have cost 33.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Para la guía, esa decisión es parte del trabajo del coordinador: analiza la pregunta y elige a quién llamar, en lugar de poner siempre en marcha el equipo completo (full pipeline).[^ccar-f-guide] Anthropic puso proporciones en el prompt de su coordinador: un agente para un dato, de dos a cuatro para una comparación y más de diez para una investigación compleja. Las primeras versiones llegaban a lanzar 50 para una pregunta sencilla.[^eng-multi-agent-research]',
            en: 'For the guide, that decision is part of the coordinator’s job: it analyzes the question and chooses whom to call, instead of always running the full pipeline (equipo completo).[^ccar-f-guide] Anthropic put proportions in its coordinator’s prompt: one agent for a fact, two to four for a comparison and more than ten for complex research. Early versions sometimes launched 50 for a simple question.[^eng-multi-agent-research]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Estas son las instrucciones que Ignacio le escribió al coordinador después de aquella reunión. Las líneas marcadas son las que deciden a quién llamar. Las tres fuentes y las tres vueltas son números suyos, para este trabajo.',
            en: 'These are the instructions Ignacio wrote for the coordinator after that first meeting. The highlighted lines are the ones that decide whom to call. The three sources and the three rounds are his own numbers, for this job.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'Las instrucciones nuevas del coordinador',
            en: 'The coordinator’s new instructions',
          },
          code: {
            es: `Usted coordina investigaciones con
web-searcher, ordinance-reader y
synthesizer.

Enumere las partes del tema antes
de repartir y compárelas con la
pregunta. Dé cada parte a un solo
subagente y dígale qué queda fuera.

Llame solo a quien haga falta.
Un dato suelto: un subagente.
Una comparación: uno por cada cosa.
Un tema amplio: los que lo cubran.

Compare la síntesis con la pregunta.
Mande a buscar solo las partes con
menos de tres fuentes y pida otra
síntesis. Pare cuando no falte nada
o después de tres vueltas, y diga
qué quedó sin cubrir.

Todo hallazgo y todo fallo vuelve a
usted. Pase cada dato completo, con
su fuente, a quien lo necesite.`,
            en: `You coordinate research with
web-searcher, ordinance-reader and
synthesizer.

List the parts of the topic before
you split it, and compare them with
the question. Give each part to one
subagent and say what is outside it.

Call only the ones you need.
A single fact: one subagent.
A comparison: one for each item.
A broad topic: enough to cover it.

Compare the synthesis with the
question. Search only for parts
with fewer than three sources, then
ask for another synthesis. Stop when
nothing is missing or after three
rounds, and say what isn’t covered.

Every finding and failure returns to
you. Pass each fact on in full, with
its source, to whoever needs it.`,
          },
          highlight: [10, 11, 12, 13],
        },
        {
          kind: 'text',
          body: {
            es: 'También hay trabajo que no necesita un equipo. En las pruebas de Anthropic, varios agentes suelen gastar entre 3 y 10 veces los tokens de uno solo en tareas equivalentes. Su artículo da tres razones para pagarlo:[^eng-when-multi-agent]',
            en: 'Some work doesn’t need a team at all. In Anthropic’s tests, several agents typically use 3 to 10 times the tokens of a single one for equivalent tasks. Its article gives three reasons to pay for that:[^eng-when-multi-agent]',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: 'Lo que se lee para una parte estorba en las demás, y conviene que cada una tenga su propio contexto.',
              en: 'What is read for one part gets in the way of the others, so each needs its own context.',
            },
            {
              es: 'Hay partes independientes que pueden hacerse a la vez, como las de Ignacio.',
              en: 'There are independent parts that can be done at the same time, like Ignacio’s.',
            },
            {
              es: 'Las herramientas o las instrucciones de una parte chocan con las de otra.',
              en: 'The tools or the instructions of one part clash with those of another.',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Planear, programar y probar un mismo cambio no cumple ninguna. Los tres pasos necesitan saber lo mismo, y en cada traspaso se pierde algo.[^eng-when-multi-agent] Ese trabajo suele hacerlo mejor un solo agente, de principio a fin.',
            en: 'Planning, coding and testing the same change meets none of them. All three steps need to know the same things, and something is lost at each handoff.[^eng-when-multi-agent] A single agent usually does that work better, from start to finish.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Del síntoma al cambio',
            en: 'From the symptom to the change',
          },
          columns: [
            { es: 'Lo que se ve', en: 'What you see' },
            { es: 'Causa más probable', en: 'Most likely cause' },
            { es: 'Qué cambiar', en: 'What to change' },
          ],
          rows: [
            [
              {
                es: 'Faltan temas enteros y cada subagente trabajó bien',
                en: 'Whole topics are missing and every subagent did well',
              },
              {
                es: 'El coordinador dividió solo una parte del tema',
                en: 'The coordinator split only part of the topic',
              },
              {
                es: 'Que enumere todas las partes antes de repartir',
                en: 'Have it list every part before splitting',
              },
            ],
            [
              {
                es: 'Dos subagentes traen las mismas fuentes',
                en: 'Two subagents bring back the same sources',
              },
              {
                es: 'Sus encargos se parecen demasiado',
                en: 'Their briefs are too alike',
              },
              {
                es: 'Un subtema o un tipo de fuente distinto para cada uno',
                en: 'A different subtopic or type of source for each one',
              },
            ],
            [
              {
                es: 'Una parte repartida volvió floja',
                en: 'A part that was handed out came back thin',
              },
              {
                es: 'Hubo una sola vuelta de búsqueda',
                en: 'There was only one round of searching',
              },
              {
                es: 'Una consulta precisa sobre ese hueco y otra síntesis',
                en: 'A targeted query about that gap, and another synthesis',
              },
            ],
            [
              {
                es: 'Nadie sabe de dónde salió un dato o dónde hubo un fallo',
                en: 'Nobody knows where a fact came from or where something failed',
              },
              {
                es: 'Los subagentes se escriben entre ellos',
                en: 'The subagents write to each other',
              },
              {
                es: 'Que todo pase por el coordinador',
                en: 'Send everything through the coordinator',
              },
            ],
            [
              {
                es: 'Una pregunta corta tarda y cuesta como un informe',
                en: 'A short question takes as long and costs as much as a report',
              },
              {
                es: 'Siempre trabaja el equipo completo',
                en: 'The whole team works every time',
              },
              {
                es: 'Que el coordinador elija según la pregunta',
                en: 'Let the coordinator choose based on the question',
              },
            ],
          ],
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'El coordinador divide la tarea, elige a quién llamar, une los resultados y revisa qué falta.',
      en: 'The coordinator splits the task, chooses whom to call, joins the results and checks what is missing.',
    },
    {
      es: 'Si faltan temas enteros y cada subagente hizo bien su encargo, el fallo está en cómo el coordinador dividió el tema.',
      en: 'If whole topics are missing and every subagent did its brief well, the fault is in how the coordinator split the topic.',
    },
    {
      es: 'Cada subagente recibe un subtema o un tipo de fuente distinto, y su encargo dice qué queda fuera.',
      en: 'Each subagent gets a different subtopic or type of source, and its brief says what is outside it.',
    },
    {
      es: 'La segunda vuelta busca solo lo que falta, con consultas precisas, y termina con otra síntesis. Se repite hasta cubrir lo suficiente o llegar al máximo de vueltas.',
      en: 'The second round searches only for what is missing, with targeted queries, and ends with another synthesis. It repeats until coverage is enough or the maximum number of rounds is reached.',
    },
    {
      es: 'Los resultados y los fallos pasan por el coordinador: se puede ver qué pasó, los fallos se tratan con un mismo criterio y cada uno recibe lo que necesita.',
      en: 'Results and failures go through the coordinator: you can see what happened, failures are handled by the same criteria and each one gets what it needs.',
    },
    {
      es: 'El coordinador elige a los subagentes según la pregunta. Los pasos que necesitan saber lo mismo se quedan en un solo agente.',
      en: 'The coordinator chooses subagents based on the question. Steps that need to know the same things stay in a single agent.',
    },
  ],
  terms: [
    {
      id: 'coordinator',
      term: { es: 'coordinador', en: 'coordinator' },
      definition: {
        es: 'Agente que recibe la tarea completa, la reparte entre subagentes, une lo que devuelven y revisa qué falta.',
        en: 'The agent that gets the whole task, hands parts of it to subagents, joins what they return and checks what is missing.',
      },
    },
    {
      id: 'subagent',
      term: { es: 'subagente', en: 'subagent' },
      definition: {
        es: 'Agente que otro agente lanza para hacer una parte del trabajo. Al terminar, devuelve el resultado a quien lo llamó.',
        en: 'An agent that another agent launches to do one part of the work. When it finishes, it returns the result to the one that called it.',
      },
    },
    {
      id: 'brief',
      term: { es: 'encargo', en: 'brief' },
      definition: {
        es: 'El texto que el coordinador escribe en la llamada que lanza a un subagente. El examen y la documentación lo llaman prompt del subagente (subagent’s prompt).',
        en: 'The text the coordinator writes in the call that launches a subagent. The exam and the documentation call it the subagent’s prompt.',
      },
    },
    {
      id: 'synthesis',
      term: { es: 'síntesis', en: 'synthesis' },
      definition: {
        es: 'Texto que une los hallazgos de varios subagentes en una sola respuesta. Puede escribirlo el coordinador u otro subagente.',
        en: 'A text that joins the findings of several subagents into one answer. The coordinator or another subagent can write it.',
      },
    },
    {
      id: 'isolated-context',
      term: { es: 'contexto aislado', en: 'isolated context' },
      definition: {
        es: 'Cada subagente trabaja con su propia conversación. No ve la del coordinador ni la de los demás.',
        en: 'Each subagent works with its own conversation. It doesn’t see the coordinator’s or the others’.',
      },
    },
    {
      id: 'narrow-decomposition',
      term: {
        es: 'división demasiado estrecha',
        en: 'overly narrow decomposition',
      },
      definition: {
        es: 'Reparto que deja fuera partes de un tema amplio. Cada subagente cumple su encargo y el resultado sale incompleto.',
        en: 'A split that leaves out parts of a broad topic. Every subagent completes its brief and the result is still incomplete.',
      },
    },
    {
      id: 'refinement-loop',
      term: {
        es: 'bucle de refinamiento',
        en: 'iterative refinement loop',
      },
      definition: {
        es: 'El coordinador busca huecos en la síntesis, manda a buscar lo que falta y pide otra síntesis, hasta cubrir la pregunta.',
        en: 'The coordinator looks for gaps in the synthesis, sends out for what is missing and asks for another synthesis, until the question is covered.',
      },
    },
    {
      id: 'hub-and-spoke',
      term: { es: 'en estrella', en: 'hub and spoke' },
      definition: {
        es: 'Diseño con el coordinador en el centro. Los subagentes se comunican con él y no entre ellos.',
        en: 'A design with the coordinator at the center. Subagents communicate with it and not with each other.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-swallows',
      type: 'single',
      objective: 'divide-a-topic',
      prompt: {
        es: 'Una fundación investiga por qué hay menos golondrinas en su ciudad. Sus tres subagentes se reparten las causas: obras, insecticidas y clima. Los mismos cuatro estudios hablan de las tres, así que cada subagente los leyó enteros. Nadie abrió los permisos de obra ni los conteos de aves, que la fundación también entregó. ¿Qué reparto conviene?',
        en: 'A foundation is researching why its city has fewer swallows. Its three subagents divide up the causes: building work, insecticides and climate. The same four studies cover all three, so each subagent read them from start to finish. Nobody opened the building permits or the bird counts, which the foundation had also supplied. Which split fits best?',
      },
      options: [
        {
          id: 'by-source',
          text: {
            es: 'Un tipo de fuente para cada uno: estudios, permisos de obra y conteos de aves.',
            en: 'One type of source for each: studies, building permits and bird counts.',
          },
          correct: true,
          why: {
            es: 'Las causas están mezcladas en los mismos estudios, y los tipos de fuente están separados. Cada estudio se lee una vez, y alguien abre los permisos y los conteos. La guía da las dos maneras de repartir, por subtema y por tipo de fuente.[^ccar-f-guide]',
            en: 'The causes are mixed together in the same studies, and the types of source are separate. Each study is read once, and somebody opens the permits and the counts. The guide gives both ways to split, by subtopic and by type of source.[^ccar-f-guide]',
          },
        },
        {
          id: 'by-neighborhood',
          text: {
            es: 'Un barrio de la ciudad para cada uno, con las tres causas y todas las fuentes.',
            en: 'One neighborhood of the city for each, with all three causes and all the sources.',
          },
          correct: false,
          why: {
            es: 'Los tres volverían a leer los cuatro estudios, ahora por barrios. Repartir por subtema evita repeticiones cuando cada subtema tiene sus propias fuentes.',
            en: 'All three would read the four studies again, now by neighborhood. Splitting by subtopic avoids repetition when each subtopic has its own sources.',
          },
        },
        {
          id: 'avoid-the-others',
          text: {
            es: 'Una causa para cada uno, con la orden de no leer lo que ya leyó otro subagente.',
            en: 'One cause for each, with the order not to read what another subagent has read.',
          },
          correct: false,
          why: {
            es: 'Ningún subagente ve lo que leen los otros, así que no sabe qué evitar. El límite tiene que ponerlo el coordinador en cada encargo.',
            en: 'No subagent sees what the others read, so it can’t know what to avoid. The coordinator has to set the limit in each brief.',
          },
        },
        {
          id: 'only-one',
          text: {
            es: 'Un solo subagente para las tres causas, que lea los cuatro estudios una sola vez.',
            en: 'A single subagent for all three causes, which reads the four studies only once.',
          },
          correct: false,
          why: {
            es: 'Los permisos y los conteos seguirían sin abrirse. Se ahorrarían dos lecturas de los estudios, y el informe tendría las mismas fuentes que ahora.',
            en: 'The permits and the counts would still be unopened. It would save two readings of the studies, and the report would have the same sources as now.',
          },
        },
      ],
      hint: {
        es: '¿Qué se repitió: las causas o los documentos?',
        en: 'What was repeated: the causes or the documents?',
      },
    },
    {
      id: 'practice-backpack-brand',
      type: 'single',
      objective: 'choose-whom-to-call',
      prompt: {
        es: 'Una marca de mochilas gastaba demasiado, porque su coordinador lanzaba cinco subagentes para todo. Ahora una regla fija le permite uno por pregunta. Los datos sueltos salen bien y baratos. El estudio de seis países donde podría vender, que hacía falta esa misma tarde, llegó con un párrafo por país y muchos huecos. ¿Qué regla conviene?',
        en: 'A backpack brand was spending too much, because its coordinator launched five subagents for everything. Now a fixed rule allows it one per question. Single facts come out right and cheap. The study of six countries where it could sell, needed that same afternoon, arrived with one paragraph per country and many gaps. Which rule fits best?',
      },
      options: [
        {
          id: 'by-question',
          text: {
            es: 'Que el coordinador mire qué pide cada pregunta y decida a cuántos llamar.',
            en: 'Have the coordinator look at each question and decide how many to call.',
          },
          correct: true,
          why: {
            es: 'Un dato suelto y un estudio de seis países no piden el mismo equipo. Al decidirlo con cada pregunta, el dato sigue costando poco y el estudio puede tener un subagente por país.',
            en: 'A single fact and a study of six countries don’t need the same team. When it decides for each question, the fact still costs little and the study can have one subagent per country.',
          },
        },
        {
          id: 'one-with-detail',
          text: {
            es: 'Mantener uno por pregunta y pedirle en el encargo más detalle de cada país.',
            en: 'Keep one per question and ask in its brief for more detail on each country.',
          },
          correct: false,
          why: {
            es: 'Tendría que leer las fuentes de los seis países en un mismo contexto. Son estudios independientes, y cada uno puede ir en su propio subagente.',
            en: 'It would have to read the sources for all six countries in one context. They are independent studies, and each can go to its own subagent.',
          },
        },
        {
          id: 'three-fixed',
          text: {
            es: 'Fijar tres por pregunta, a medio camino entre el gasto y los huecos.',
            en: 'Set three per question, halfway between the spending and the gaps.',
          },
          correct: false,
          why: {
            es: 'Con tres, un dato suelto vuelve a costar de más, y a cada subagente le tocan dos países. Un número fijo no sirve igual para las dos preguntas.',
            en: 'With three, a single fact costs too much again, and each subagent gets two countries. A fixed number doesn’t suit both questions equally well.',
          },
        },
        {
          id: 'one-more-each-round',
          text: {
            es: 'Empezar siempre con uno y sumar otro en cada vuelta mientras haya huecos.',
            en: 'Always start with one and add another in each round while there are gaps.',
          },
          correct: false,
          why: {
            es: 'Los seis países llegarían uno detrás de otro, y el estudio hacía falta esa misma tarde. La pregunta ya dice que son seis, y el coordinador puede repartirlos desde el principio.',
            en: 'The six countries would arrive one after another, and the study was needed that same afternoon. The question already says there are six, and the coordinator can split them up from the start.',
          },
        },
      ],
      hint: {
        es: 'Compare lo que necesita un dato suelto con lo que necesitan seis países.',
        en: 'Compare what a single fact needs with what six countries need.',
      },
    },
    {
      id: 'practice-lost-attendance',
      type: 'single',
      objective: 'close-the-gaps',
      prompt: {
        es: 'Un club de fútbol prepara el libro de sus cien años. El coordinador quiere saber cuánta gente fue a un partido de 1931. La prensa de ese día no lo dice y el archivo del club se quemó. El sistema lleva 14 vueltas con consultas distintas, y el resto del libro ya está bien cubierto. ¿Qué cambio en el diseño ayuda más?',
        en: 'A soccer club is preparing the book of its first hundred years. The coordinator wants to know how many people went to a match in 1931. That day’s press doesn’t say, and the club’s archive burned down. The system has done 14 rounds with different queries, and the rest of the book is already well covered. Which change to the design helps most?',
      },
      options: [
        {
          id: 'maximum-rounds',
          text: {
            es: 'Fijar un máximo de vueltas y decir en el libro qué dato no apareció.',
            en: 'Set a maximum number of rounds and say in the book which fact wasn’t found.',
          },
          correct: true,
          why: {
            es: 'Un dato que nadie guardó no aparece con otra consulta. El máximo detiene el bucle, y el aviso le cuenta al lector qué falta.',
            en: 'A fact nobody kept won’t turn up with another query. The maximum stops the loop, and the note tells readers what is missing.',
          },
        },
        {
          id: 'no-review',
          text: {
            es: 'Quitar la revisión de la síntesis y publicar después de la primera vuelta.',
            en: 'Remove the check on the synthesis and publish after the first round.',
          },
          correct: false,
          why: {
            es: 'El bucle pararía, y también se publicarían los huecos que sí tienen arreglo. La revisión es útil; le falta un límite.',
            en: 'The loop would stop, and gaps that can be fixed would be published too. The check is useful, and what it lacks is a limit.',
          },
        },
        {
          id: 'estimate',
          text: {
            es: 'Pedir que la síntesis calcule la cifra a partir de otros partidos de ese año.',
            en: 'Have the synthesis work out the figure from other matches played that year.',
          },
          correct: false,
          why: {
            es: 'El hueco parecería lleno con una cifra que nadie contó, y quien lea el libro la tomaría por un dato.',
            en: 'The gap would look filled with a figure nobody counted, and readers would take it as a fact.',
          },
        },
        {
          id: 'more-at-once',
          text: {
            es: 'Lanzar cinco subagentes a la vez sobre ese partido para agotar las fuentes.',
            en: 'Launch five subagents at once on that match to exhaust the sources.',
          },
          correct: false,
          why: {
            es: 'Los cinco llegarían a la misma prensa y al mismo archivo quemado, con cinco veces el gasto. Más subagentes ayudan cuando hay más lugares donde buscar.',
            en: 'All five would reach the same press and the same burned archive, at five times the cost. More subagents help when there are more places to look.',
          },
        },
      ],
      hint: {
        es: '¿Qué pasará en la vuelta 15 si el dato no existe?',
        en: 'What will happen in round 15 if the fact doesn’t exist?',
      },
    },
    {
      id: 'practice-mountain-race',
      type: 'single',
      objective: 'route-through-the-center',
      prompt: {
        es: 'Una empresa organiza una carrera de montaña con varios subagentes y quiere poder revisar después cómo se tomó cada decisión. `permit-checker` descubre que el parque cierra a las 4 de la tarde. `route-planner` ya entregó un recorrido que termina a las 6. ¿Cómo conviene que ese dato llegue a `route-planner`?',
        en: 'A company is organizing a mountain race with several subagents, and it wants to be able to review later how each decision was made. `permit-checker` finds out that the park closes at 4 in the afternoon. `route-planner` has already delivered a route that ends at 6. What is the best way for that fact to reach `route-planner`?',
      },
      options: [
        {
          id: 'back-to-coordinator',
          text: {
            es: 'Vuelve al coordinador, que llama otra vez a `route-planner` con el horario y el recorrido.',
            en: 'It goes back to the coordinator, which calls `route-planner` again with the hours and the route.',
          },
          correct: true,
          why: {
            es: 'El coordinador conoce todo el plan y ve que los dos resultados chocan. El cambio queda en su registro, y el encargo nuevo lleva el recorrido porque `route-planner` no lo recuerda.',
            en: 'The coordinator knows the whole plan and sees that the two results clash. The change stays in its log, and the new brief carries the route because `route-planner` doesn’t remember it.',
          },
        },
        {
          id: 'direct-message',
          text: {
            es: '`permit-checker` se lo escribe a `route-planner`, que corrige el recorrido enseguida.',
            en: '`permit-checker` writes it to `route-planner`, which corrects the route right away.',
          },
          correct: false,
          why: {
            es: 'Ahorra un paso, y el coordinador seguiría trabajando con el recorrido viejo. Tampoco quedaría en un solo lugar quién cambió el plan ni por qué.',
            en: 'It saves a step, and the coordinator would go on working with the old route. There would also be no single place that shows who changed the plan and why.',
          },
        },
        {
          id: 'fixes-it-itself',
          text: {
            es: '`permit-checker` acorta el recorrido, porque es quien conoce el horario del parque.',
            en: '`permit-checker` shortens the route, since it is the one that knows the park’s hours.',
          },
          correct: false,
          why: {
            es: 'Conoce el horario y no sabe nada del terreno ni de por qué se eligió ese camino. El plan cambiaría sin que el coordinador lo decidiera.',
            en: 'It knows the hours and nothing about the terrain or why that path was chosen. The plan would change without the coordinator deciding it.',
          },
        },
        {
          id: 'note-at-the-end',
          text: {
            es: 'Lo recoge quien escribe el plan final, en una nota sobre los datos que no coinciden.',
            en: 'The one that writes the final plan picks it up, in a note about facts that don’t match.',
          },
          correct: false,
          why: {
            es: 'El plan saldría con un recorrido que no se puede usar. El choque se conocía antes, y el coordinador podía pedir la corrección a tiempo.',
            en: 'The plan would go out with a route that can’t be used. The clash was known earlier, and the coordinator could have asked for the correction in time.',
          },
        },
      ],
      hint: {
        es: '¿Quién conoce a la vez el horario del parque y el recorrido entregado?',
        en: 'Who knows both the park’s hours and the route that was delivered?',
      },
    },
    {
      id: 'practice-laundry-app',
      type: 'single',
      objective: 'choose-whom-to-call',
      prompt: {
        es: 'Una cadena de lavanderías divide cada cambio pequeño de su aplicación entre tres subagentes: uno planea, otro programa y otro escribe las pruebas. El que programa no sabe qué opciones descartó el plan. El que prueba no sabe qué se cambió a última hora. ¿Qué diseño conviene para esos cambios?',
        en: 'A chain of laundromats splits every small change to its app among three subagents: one plans, another codes and another writes the tests. The one that codes doesn’t know which options the plan ruled out. The one that tests doesn’t know what was changed at the last minute. Which design fits those changes?',
      },
      options: [
        {
          id: 'single-agent',
          text: {
            es: 'Un solo agente que planee, programe y pruebe cada cambio de principio a fin.',
            en: 'A single agent that plans, codes and tests each change from start to finish.',
          },
          correct: true,
          why: {
            es: 'Los tres pasos necesitan saber lo mismo, y cada traspaso pierde una parte. Conviene dividir cuando cada parte puede trabajar con su propio contexto.[^eng-when-multi-agent]',
            en: 'The three steps need to know the same things, and each handoff loses some of it. Splitting makes sense when each part can work with its own context.[^eng-when-multi-agent]',
          },
        },
        {
          id: 'fourth-summarizes',
          text: {
            es: 'Los mismos tres y un cuarto que resuma cada etapa antes de pasarla a la siguiente.',
            en: 'The same three and a fourth that summarizes each stage before passing it to the next.',
          },
          correct: false,
          why: {
            es: 'Agrega un traspaso más, y los resúmenes son donde se pierden detalles como la opción descartada. El gasto sube para un cambio pequeño.',
            en: 'It adds one more handoff, and summaries are where details such as the rejected option get lost. The cost goes up for a small change.',
          },
        },
        {
          id: 'all-at-once',
          text: {
            es: 'Los mismos tres trabajando a la vez, para que ninguno tenga que esperar al anterior.',
            en: 'The same three working at the same time, so that none has to wait for the one before.',
          },
          correct: false,
          why: {
            es: 'Para programar hace falta el plan, y para probar, el código. Trabajar a la vez sirve con partes que no dependen unas de otras.',
            en: 'Coding needs the plan, and testing needs the code. Working at the same time helps with parts that don’t depend on each other.',
          },
        },
        {
          id: 'write-each-other',
          text: {
            es: 'Los mismos tres con permiso para escribirse preguntas mientras dura el trabajo.',
            en: 'The same three, allowed to write each other questions while the work goes on.',
          },
          correct: false,
          why: {
            es: 'Tendrían que adivinar qué preguntar sobre algo que no saben que existe. Cuando tres agentes necesitan consultarse todo el tiempo, conviene que el trabajo lo haga uno.',
            en: 'They would have to guess what to ask about things they don’t know exist. When three agents need to consult each other all the time, one should do the work.',
          },
        },
      ],
      hint: {
        es: '¿Cuánto de lo que sabe el primero necesitan los otros dos?',
        en: 'How much of what the first one knows do the other two need?',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-railway-split',
      type: 'single',
      objective: 'divide-a-topic',
      prompt: {
        es: 'Una región quiere saber si conviene reabrir una línea de tren cerrada hace 30 años. El coordinador puede lanzar cuatro subagentes a la vez. ¿Qué reparto sirve mejor?',
        en: 'A region wants to know whether to reopen a railway line that closed 30 years ago. The coordinator can launch four subagents at once. Which split works best?',
      },
      options: [
        {
          id: 'four-sides',
          text: {
            es: 'El estado de la vía, los pasajeros posibles, los fondos y los permisos.',
            en: 'The state of the track, the likely passengers, the funding and the permits.',
          },
          correct: true,
          why: {
            es: 'Son cuatro partes distintas, y juntas responden la pregunta. Ninguna necesita el resultado de otra, así que los cuatro subagentes pueden trabajar a la vez.',
            en: 'They are four different parts, and together they answer the question. None needs the result of another, so the four subagents can work at the same time.',
          },
        },
        {
          id: 'all-works',
          text: {
            es: 'Los rieles, los puentes, los túneles y las estaciones de toda la línea.',
            en: 'The rails, the bridges, the tunnels and the stations along the whole line.',
          },
          correct: false,
          why: {
            es: 'Los cuatro hablan de la obra, y nadie averigua si habrá pasajeros, fondos o permisos. El reparto no repite nada y aun así es demasiado estrecho.',
            en: 'All four are about construction, and nobody finds out whether there will be passengers, funding or permits. The split repeats nothing and is still too narrow.',
          },
        },
        {
          id: 'four-stages',
          text: {
            es: 'Buscar, resumir, redactar y corregir, con una etapa para cada subagente.',
            en: 'Searching, summarizing, writing and editing, with one stage for each subagent.',
          },
          correct: false,
          why: {
            es: 'Solo uno investigaría, con el tema entero encima, mientras los otros tres esperan. Cada traspaso perdería además parte de lo que el primero encontró.',
            en: 'Only one would do research, with the whole topic on its hands, while the other three wait. Each handoff would also lose part of what the first one found.',
          },
        },
        {
          id: 'same-question',
          text: {
            es: 'La pregunta completa para los cuatro, y quedarse con la mejor respuesta.',
            en: 'The whole question for all four, then keeping the best of the answers.',
          },
          correct: false,
          why: {
            es: 'Los cuatro abrirían casi las mismas fuentes y cubrirían el tema por encima. La región pagaría cuatro investigaciones y usaría una.',
            en: 'All four would open almost the same sources and skim the topic. The region would pay for four pieces of research and use one.',
          },
        },
      ],
    },
    {
      id: 'quiz-school-supplies',
      type: 'single',
      objective: 'route-through-the-center',
      prompt: {
        es: 'Una revista compara los precios de los útiles escolares con tres subagentes. Esta semana no respondió la página de un mayorista. Uno dejó vacíos esos precios, otro puso los del año pasado y el tercero usó los de otra tienda. Los tres lo dijeron en su resultado. La revista quiere un mismo criterio en toda la tabla, elegido según la tienda que falle. ¿Qué diseño conviene?',
        en: 'A magazine compares the prices of school supplies with three subagents. This week, a wholesaler’s site didn’t respond. One left those prices blank, another put in last year’s and the third used another store’s. All three said so in their results. The magazine wants one rule for the whole table, chosen according to which store fails. Which design fits best?',
      },
      options: [
        {
          id: 'always-blank',
          text: {
            es: 'Que las instrucciones de los tres digan que dejen vacío todo precio que falte.',
            en: 'Have the instructions of all three say to leave blank any price that is missing.',
          },
          correct: false,
          why: {
            es: 'La tabla tendría un mismo criterio, pero sería igual para cualquier tienda. La revista quiere elegirlo según la que falle, y para eso alguien tiene que ver el fallo y decidir.',
            en: 'The table would have one rule, but it would be the same for any store. The magazine wants to choose it according to which one fails, so somebody has to see the failure and decide.',
          },
        },
        {
          id: 'tell-the-coordinator',
          text: {
            es: 'Que cada uno informe del fallo al coordinador, y que este decida qué hacer.',
            en: 'Have each one report the failure to the coordinator, which decides what to do.',
          },
          correct: true,
          why: {
            es: 'El coordinador recibe los tres avisos y puede darles la misma respuesta: buscar en otra tienda, seguir sin ese precio o decirlo en la tabla. Si mañana falla otra tienda, puede decidir otra cosa.',
            en: 'The coordinator gets all three reports and can give them the same answer: try another store, go on without that price or say so in the table. If another store fails tomorrow, it can decide something else.',
          },
        },
        {
          id: 'first-decides',
          text: {
            es: 'Que el primero que encuentre el fallo les diga a los otros dos cómo resolverlo.',
            en: 'Have the first one that meets the failure tell the other two how to handle it.',
          },
          correct: false,
          why: {
            es: 'Decidiría el que llegó primero, que solo conoce su parte. Los otros dos podrían haber terminado ya, y el coordinador no sabría de dónde salió el criterio.',
            en: 'The first one there would decide, and it knows only its own part. The other two might have finished already, and the coordinator wouldn’t know where the rule came from.',
          },
        },
        {
          id: 'note-in-the-table',
          text: {
            es: 'Que la síntesis ponga junto a cada precio una nota con lo que hizo cada uno.',
            en: 'Have the synthesis put a note next to each price saying what each one did.',
          },
          correct: false,
          why: {
            es: 'La tabla seguiría mezclando tres criterios, ahora con notas. El lector sabría de dónde sale cada precio y no podría comparar uno con otro.',
            en: 'The table would still mix three rules, now with notes. Readers would know where each price comes from and couldn’t compare one with another.',
          },
        },
      ],
    },
    {
      id: 'quiz-hammock-export',
      type: 'single',
      objective: 'close-the-gaps',
      prompt: {
        es: 'Un gremio de artesanos estudia cómo exportar hamacas a tres países. Antes de entregar, el coordinador revisa la síntesis con esta pregunta: «¿El texto es claro y coherente?». La respuesta siempre es sí, y el último informe salió sin las reglas de etiquetado de uno de los países. ¿Qué cambio corrige la causa?',
        en: 'A craft guild is studying how to export hammocks to three countries. Before delivering, the coordinator checks the synthesis with this question: “Is the text clear and coherent?” The answer is always yes, and the last report went out without the labeling rules for one of the countries. Which change fixes the cause?',
      },
      options: [
        {
          id: 'more-rounds',
          text: {
            es: 'Subir el máximo de dos a cinco vueltas, para que haya tiempo de completar el informe.',
            en: 'Raise the maximum from two to five rounds, so that there is time to complete the report.',
          },
          correct: false,
          why: {
            es: 'La revisión aprueba el texto en la primera vuelta, así que las demás nunca empiezan. Un máximo más alto ayuda cuando algo detecta que falta información.',
            en: 'The check approves the text in the first round, so the others never start. A higher maximum helps when something detects that information is missing.',
          },
        },
        {
          id: 'check-own-part',
          text: {
            es: 'Pedir a cada subagente que revise si su parte es clara y completa antes de entregarla.',
            en: 'Ask each subagent to check whether its part is clear and complete before handing it in.',
          },
          correct: false,
          why: {
            es: 'Cada uno vería completo lo que le encargaron. Que falten las reglas de un país se nota al comparar todo con la pregunta.',
            en: 'Each one would see its own brief as complete. That one country’s rules are missing shows when everything is compared with the question.',
          },
        },
        {
          id: 'check-coverage',
          text: {
            es: 'Revisar si cada punto que se pidió de cada país tiene respuesta y fuentes suficientes.',
            en: 'Check whether each point requested for each country has an answer and enough sources.',
          },
          correct: true,
          why: {
            es: 'Un texto puede ser claro y estar incompleto. Al compararlo con lo que se pidió, la revisión encuentra el hueco y el coordinador sabe qué mandar a buscar.',
            en: 'A text can be clear and still be incomplete. When it is compared with what was requested, the check finds the gap and the coordinator knows what to send out for.',
          },
        },
        {
          id: 'two-drafts',
          text: {
            es: 'Pedir dos síntesis de los mismos hallazgos y entregar la que esté mejor escrita.',
            en: 'Ask for two syntheses of the same findings and deliver the better written of the two.',
          },
          correct: false,
          why: {
            es: 'Las dos partirían de hallazgos sin las reglas de ese país. Se elegiría otra vez por la redacción, que nunca fue el problema.',
            en: 'Both would start from findings without that country’s rules. The choice would again be about the writing, which was never the problem.',
          },
        },
      ],
    },
    {
      id: 'quiz-floor-plans',
      type: 'single',
      objective: 'choose-whom-to-call',
      prompt: {
        es: 'Un estudio de arquitectura tiene cuatro subagentes: `web-searcher`, `plan-reader`, `synthesizer` y `report-writer`. Una arquitecta adjunta las dos versiones de un proyecto, de 200 páginas cada una, y pregunta en el chat qué salidas de emergencia cambiaron. ¿A quién conviene que llame el coordinador?',
        en: 'An architecture firm has four subagents: `web-searcher`, `plan-reader`, `synthesizer` and `report-writer`. An architect attaches the two versions of a project, 200 pages each, and asks in the chat which emergency exits changed. Whom should the coordinator call?',
      },
      options: [
        {
          id: 'web-too',
          text: {
            es: 'A `plan-reader` y a `web-searcher`, por si las normas sobre salidas cambiaron.',
            en: '`plan-reader` and `web-searcher`, in case the regulations on exits have changed.',
          },
          correct: false,
          why: {
            es: 'La pregunta es qué cambió entre las dos versiones, y eso no está en la web. Si ella quisiera saber si las salidas cumplen la norma, entonces sí harían falta los dos.',
            en: 'The question is what changed between the two versions, and that isn’t on the web. If she wanted to know whether the exits meet the regulations, then both would be needed.',
          },
        },
        {
          id: 'all-four',
          text: {
            es: 'A los cuatro en su orden de siempre, porque ese recorrido ya está probado.',
            en: 'All four in their usual order, because that route has already been tested.',
          },
          correct: false,
          why: {
            es: 'Una pregunta de chat tardaría y costaría lo mismo que un informe. Aquí la web y la redacción no tienen nada que aportar.',
            en: 'A chat question would take as long and cost as much as a report. Here the web and the report writing have nothing to add.',
          },
        },
        {
          id: 'reader-and-writer',
          text: {
            es: 'A `plan-reader` y a `report-writer`, para que la respuesta salga con formato.',
            en: '`plan-reader` and `report-writer`, so that the answer comes out formatted.',
          },
          correct: false,
          why: {
            es: 'La arquitecta preguntó en el chat y espera una lista corta, que el coordinador puede escribir. Un informe con formato llegaría más tarde sin decir nada más.',
            en: 'The architect asked in the chat and expects a short list, which the coordinator can write. A formatted report would arrive later and say nothing more.',
          },
        },
        {
          id: 'reader-only',
          text: {
            es: 'A `plan-reader`, con un encargo para cada una de las dos versiones.',
            en: '`plan-reader`, with one brief for each of the two versions.',
          },
          correct: true,
          why: {
            es: 'La respuesta está completa en esos dos documentos. Cada subagente lee 200 páginas en su propio contexto y devuelve una lista de salidas. El coordinador compara las dos y responde.',
            en: 'The whole answer is in those two documents. Each subagent reads 200 pages in its own context and returns a list of exits. The coordinator compares the two and answers.',
          },
        },
      ],
    },
    {
      id: 'quiz-dance-tour',
      type: 'single',
      objective: 'divide-a-topic',
      prompt: {
        es: 'Una compañía de danza prepara el presupuesto de una gira. Un subagente calcula lo que cuestan los teatros y otro, lo que cuestan los viajes. Ninguno ve el trabajo del otro, y el coordinador suma las dos partes. Los dos terminan con la misma nota: «El seguro del vestuario no está en mi encargo; supongo que lo ve otro». El presupuesto sale sin el seguro. ¿Qué cambio evita que se repita?',
        en: 'A dance company is preparing the budget for a tour. One subagent works out what the theaters cost and another, what the travel costs. Neither sees the other’s work, and the coordinator adds up the two parts. Both finish with the same note: “Insurance for the costumes isn’t in my brief; I assume someone else is covering it.” The budget goes out without the insurance. Which change keeps this from happening again?',
      },
      options: [
        {
          id: 'no-limits',
          text: {
            es: 'Que los encargos no digan qué queda fuera, para que nadie descarte un gasto.',
            en: 'Have the briefs leave out their limits, so that nobody rules out an expense.',
          },
          correct: false,
          why: {
            es: 'Sin límites, los dos podrían contar el mismo gasto, y el seguro podría faltar igual. Los límites estaban claros. Nadie había comprobado que juntos cubrieran todo.',
            en: 'Without limits, both could count the same expense, and the insurance could still be missing. The limits were clear. Nobody had checked that together they covered everything.',
          },
        },
        {
          id: 'compare-briefs',
          text: {
            es: 'Que el coordinador compare todos los encargos con la pregunta antes de enviarlos.',
            en: 'Have the coordinator compare all the briefs with the question before sending them.',
          },
          correct: true,
          why: {
            es: 'El seguro quedó entre dos encargos que, por separado, estaban claros. Ese hueco se ve al ponerlos juntos frente a la pregunta, y solo el coordinador tiene las dos cosas.',
            en: 'The insurance fell between two briefs that were each clear. That gap shows when they are put side by side against the question, and only the coordinator has both.',
          },
        },
        {
          id: 'everyone-adds',
          text: {
            es: 'Que cada subagente investigue además cualquier gasto que le parezca que falta.',
            en: 'Have each subagent also research any expense that it thinks might be missing.',
          },
          correct: false,
          why: {
            es: 'Los dos investigarían el seguro, porque ninguno ve el trabajo del otro, y el presupuesto podría sumarlo dos veces. Cada parte necesita un solo responsable.',
            en: 'Both would research the insurance, because neither sees the other’s work, and the budget could add it twice. Each part needs one owner.',
          },
        },
        {
          id: 'add-a-margin',
          text: {
            es: 'Que la síntesis sume un 10% al total para cubrir los gastos que falten.',
            en: 'Have the synthesis add 10% to the total to cover any missing expenses.',
          },
          correct: false,
          why: {
            es: 'El total subiría sin que nadie supiera qué gasto falta ni cuánto cuesta. El margen escondería el hueco, y el seguro seguiría sin contratarse.',
            en: 'The total would go up without anyone knowing which expense is missing or what it costs. The margin would hide the gap, and the insurance still wouldn’t be bought.',
          },
        },
      ],
    },
    {
      id: 'quiz-which-agent',
      type: 'single',
      objective: 'choose-whom-to-call',
      prompt: {
        es: 'Una empresa de comercio exterior tiene cuatro agentes y quiere convertir uno de ellos en un coordinador con subagentes. ¿Cuál gana más con el cambio?',
        en: 'A foreign trade company has four agents and wants to turn one of them into a coordinator with subagents. Which one gains the most from the change?',
      },
      options: [
        {
          id: 'twelve-countries',
          text: {
            es: 'El que compara los permisos de 12 países y lee cientos de páginas de cada uno.',
            en: 'The one that compares the permits of 12 countries and reads hundreds of pages on each.',
          },
          correct: true,
          why: {
            es: 'Cada país se puede investigar sin esperar a los demás, y lo que se lee de uno estorba para estudiar otro. Son dos de las tres razones para pagar un equipo.[^eng-when-multi-agent]',
            en: 'Each country can be researched without waiting for the others, and what is read about one gets in the way of studying another. Those are two of the three reasons to pay for a team.[^eng-when-multi-agent]',
          },
        },
        {
          id: 'letter-with-client',
          text: {
            es: 'El que corrige una carta con el cliente, frase por frase, hasta que le gusta.',
            en: 'The one that edits a letter with the customer, line by line, until they like it.',
          },
          correct: false,
          why: {
            es: 'Cada cambio depende de lo que el cliente acaba de decir, y un subagente no ve esa conversación. Las idas y vueltas van mejor en un solo agente.[^cc-sub-agents]',
            en: 'Each change depends on what the customer has just said, and a subagent doesn’t see that conversation. Work with a lot of back and forth goes better in a single agent.[^cc-sub-agents]',
          },
        },
        {
          id: 'shipment-status',
          text: {
            es: 'El que dice dónde está un envío, miles de veces al día y con una sola consulta.',
            en: 'The one that says where a shipment is, thousands of times a day and with one query.',
          },
          correct: false,
          why: {
            es: 'Cada respuesta necesita una consulta, así que no hay nada que repartir. Con subagentes, el mismo dato gastaría más tokens miles de veces al día.',
            en: 'Each answer takes one query, so there is nothing to split. With subagents, the same fact would use more tokens thousands of times a day.',
          },
        },
        {
          id: 'one-function',
          text: {
            es: 'El que cambia una función del programa, escribe su prueba y corrige su ayuda.',
            en: 'The one that changes a function in the program, writes its test and updates its help page.',
          },
          correct: false,
          why: {
            es: 'La prueba y la ayuda necesitan saber qué cambió y por qué. Repartirlas obligaría a explicar lo mismo tres veces, y algo se perdería en cada traspaso.',
            en: 'The test and the help page need to know what changed and why. Splitting them would mean explaining the same thing three times, and something would be lost at each handoff.',
          },
        },
      ],
    },
    {
      id: 'quiz-frog-breeding',
      type: 'single',
      objective: 'close-the-gaps',
      prompt: {
        es: 'Un zoológico investiga cómo criar una especie de rana. La síntesis explica bien la comida y dice muy poco de la temperatura del agua. El coordinador envía otra vez el primer encargo, «Investigue la cría de esta rana», y recibe las mismas seis fuentes. ¿Cómo debería ser la segunda vuelta?',
        en: 'A zoo is researching how to breed a species of frog. The synthesis explains the food well and says very little about the water temperature. The coordinator sends the first brief again, “Research how to breed this frog,” and gets the same six sources. What should the second round be like?',
      },
      options: [
        {
          id: 'another-subagent',
          text: {
            es: 'El mismo encargo para otro subagente, que quizá elija fuentes distintas.',
            en: 'The same brief for another subagent, which may choose different sources.',
          },
          correct: false,
          why: {
            es: 'La pregunta seguiría siendo igual de amplia, y otro subagente puede llegar a las mismas seis fuentes. Cambiaría quién busca, pero no lo que busca.',
            en: 'The question would still be just as broad, and another subagent can end up with the same six sources. It would change who searches, but not what they search for.',
          },
        },
        {
          id: 'work-harder',
          text: {
            es: 'El mismo encargo, con la orden de buscar más a fondo que la vez anterior.',
            en: 'The same brief, with the order to search more deeply than the time before.',
          },
          correct: false,
          why: {
            es: 'El subagente empieza de cero y no sabe qué pasó la vez anterior. La orden tampoco le dice que lo que falta es la temperatura.',
            en: 'The subagent starts from zero and doesn’t know what happened the time before. Nor does the order tell it that the missing part is the temperature.',
          },
        },
        {
          id: 'all-topics-double',
          text: {
            es: 'Un encargo para cada tema del informe, con el doble de fuentes en todos.',
            en: 'A brief for each topic in the report, with twice as many sources for all.',
          },
          correct: false,
          why: {
            es: 'Algo llegaría sobre la temperatura, y el zoológico pagaría otra vez por la comida, que ya estaba bien explicada. La segunda vuelta va solo a lo que falta.',
            en: 'Something would arrive on the temperature, and the zoo would pay again for the food, which was already well explained. The second round goes only to what is missing.',
          },
        },
        {
          id: 'precise-query',
          text: {
            es: 'Un encargo sobre la temperatura del agua, con la lista de lo que ya se tiene.',
            en: 'A brief about the water temperature, with the list of what is already there.',
          },
          correct: true,
          why: {
            es: 'Una consulta precisa apunta al hueco que mostró la síntesis. La lista hace falta porque el subagente no recuerda la primera vuelta y podría traer las mismas fuentes.',
            en: 'A targeted query goes straight to the gap that the synthesis showed. The list is needed because the subagent doesn’t remember the first round and could bring back the same sources.',
          },
        },
      ],
    },
    {
      id: 'quiz-scholarship-names',
      type: 'single',
      objective: 'route-through-the-center',
      prompt: {
        es: 'Una fundación que da becas publica un boletín cada mes. `file-reader` lee las solicitudes de los estudiantes y envía todo lo que encuentra a `newsletter-writer`. En un borrador aparecieron el nombre de una estudiante y los ingresos de su familia. ¿Qué cambio en el diseño ataca la causa?',
        en: 'A foundation that gives scholarships publishes a newsletter every month. `file-reader` reads the students’ applications and sends everything it finds to `newsletter-writer`. One draft had a student’s name and her family’s income. Which change to the design goes to the cause?',
      },
      options: [
        {
          id: 'order-the-writer',
          text: {
            es: 'Que las instrucciones de `newsletter-writer` le prohíban publicar nombres e ingresos.',
            en: 'Have the instructions of `newsletter-writer` forbid it to publish names and incomes.',
          },
          correct: false,
          why: {
            es: 'Ayuda, pero los datos privados seguirían llegando a quien escribe un texto público. Una instrucción del prompt puede no cumplirse, y lo que nunca llega no se puede publicar.',
            en: 'It helps, but private data would still reach the one that writes a public text. An instruction in a prompt may not be followed, and what never arrives can’t be published.',
          },
        },
        {
          id: 'review-at-the-end',
          text: {
            es: 'Que un tercer subagente lea cada borrador y borre los datos privados que encuentre.',
            en: 'Have a third subagent read each draft and delete any private data that it finds.',
          },
          correct: false,
          why: {
            es: 'Es una buena segunda barrera, y actúa cuando los datos ya están en el borrador. La causa sigue ahí: `newsletter-writer` recibe más de lo que necesita.',
            en: 'It is a good second barrier, and it acts once the data is already in the draft. The cause is still there: `newsletter-writer` gets more than it needs.',
          },
        },
        {
          id: 'through-the-center',
          text: {
            es: 'Que `file-reader` responda al coordinador, y este pase solo lo que pide el boletín.',
            en: 'Have `file-reader` answer the coordinator, which passes on only what the newsletter needs.',
          },
          correct: true,
          why: {
            es: 'El coordinador sabe que el texto es público. `newsletter-writer` recibe cuántas becas hubo y para qué estudios, y los datos privados no le llegan.',
            en: 'The coordinator knows the text is public. `newsletter-writer` gets how many scholarships there were and for which studies, and the private data never reaches it.',
          },
        },
        {
          id: 'merge-both',
          text: {
            es: 'Que un solo subagente lea las solicitudes y escriba el boletín, sin traspasos.',
            en: 'Have a single subagent read the applications and write the newsletter, with no handoffs.',
          },
          correct: false,
          why: {
            es: 'Quien escribe tendría a la vista las solicitudes completas, con todos los datos privados. Aquí la separación protege, siempre que alguien decida qué pasa de un lado al otro.',
            en: 'The writer would have the complete applications in view, with all the private data. Here the separation protects people, as long as something decides what crosses from one side to the other.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-coordinator-job',
      front: {
        es: '¿Qué cuatro cosas hace un coordinador?',
        en: 'Which four things does a coordinator do?',
      },
      back: {
        es: 'Divide la tarea, elige a quién llamar, une los resultados y revisa qué falta.',
        en: 'It splits the task, chooses whom to call, joins the results and checks what is missing.',
      },
    },
    {
      id: 'card-missing-topics',
      front: {
        es: 'Faltan temas enteros en el informe y cada subagente trabajó bien. ¿Dónde está el fallo?',
        en: 'Whole topics are missing from the report and every subagent did well. Where is the fault?',
      },
      back: {
        es: 'En la división que hizo el coordinador. Fue demasiado estrecha.',
        en: 'In the coordinator’s split. It was too narrow.',
      },
    },
    {
      id: 'card-no-overlap',
      front: {
        es: '¿Cómo se evita que dos subagentes busquen lo mismo?',
        en: 'How do you keep two subagents from searching for the same thing?',
      },
      back: {
        es: 'Cada uno recibe un subtema o un tipo de fuente distinto, y su encargo dice qué queda fuera.',
        en: 'Each one gets a different subtopic or type of source, and its brief says what is outside it.',
      },
    },
    {
      id: 'card-refinement',
      front: {
        es: '¿Qué pasos tiene una vuelta del bucle de refinamiento?',
        en: 'What are the steps in one round of the iterative refinement loop?',
      },
      back: {
        es: 'Buscar huecos en la síntesis, enviar consultas precisas sobre ellos y pedir otra síntesis.',
        en: 'Look for gaps in the synthesis, send targeted queries about them and ask for another synthesis.',
      },
    },
    {
      id: 'card-when-to-stop',
      front: {
        es: '¿Cuándo para el bucle de refinamiento?',
        en: 'When does the iterative refinement loop stop?',
      },
      back: {
        es: 'Cuando la cobertura es suficiente o al llegar al máximo de vueltas. En ese caso, el informe dice qué falta.',
        en: 'When coverage is enough, or at the maximum number of rounds. In that case, the report says what is missing.',
      },
    },
    {
      id: 'card-hub-reasons',
      front: {
        es: '¿Por qué todo pasa por el coordinador en un diseño en estrella?',
        en: 'Why does everything go through the coordinator in a hub-and-spoke design?',
      },
      back: {
        es: 'Para ver qué pasó, tratar los fallos con un mismo criterio y controlar qué información recibe cada uno.',
        en: 'To see what happened, handle failures by the same criteria and control what information each one gets.',
      },
    },
    {
      id: 'card-team-reasons',
      front: {
        es: '¿Qué tres razones justifican usar varios agentes en lugar de uno?',
        en: 'Which three reasons justify using several agents instead of one?',
      },
      back: {
        es: 'Lo que se lee para una parte estorba en otra, hay partes independientes, o las herramientas e instrucciones chocan.',
        en: 'What is read for one part gets in the way of another, there are independent parts, or the tools and instructions clash.',
      },
    },
  ],
}
