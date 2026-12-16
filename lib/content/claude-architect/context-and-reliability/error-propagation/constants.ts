import type { Lesson } from '@/lib/content/schema'

export const ERROR_PROPAGATION: Lesson = {
  id: 'error-propagation',
  title: {
    es: 'Un fallo bien explicado no detiene todo el trabajo',
    en: 'A failure explained well doesn’t stop the whole job',
  },
  summary: {
    es: 'Arregle un informe que salió con cuatro partes pendientes porque un agente contestó «no disponible» a todo. Al terminar sabrá qué debe contar un subagente cuando algo falla, qué resuelve por su cuenta y cómo avisar al lector de lo que falta.',
    en: 'Fix a report that went out with four parts pending because an agent answered “unavailable” to everything. By the end you’ll know what a subagent should say when something fails, what it solves on its own, and how to tell readers what is missing.',
  },
  minutes: 32,
  reviewed: '2026-12-16',
  objectives: [
    {
      id: 'explain-failure',
      text: {
        es: 'Decir qué datos necesita el coordinador cuando algo falla y por qué «no disponible» no le sirve.',
        en: 'Say what the coordinator needs to know when something fails, and why “unavailable” doesn’t help it.',
      },
      tasks: ['5.3'],
      sections: ['four-parts-pending', 'four-facts'],
    },
    {
      id: 'separate-empty',
      text: {
        es: 'Distinguir un fallo de acceso de un resultado vacío válido y elegir qué hacer con cada uno.',
        en: 'Tell an access failure from a valid empty result, and choose what to do with each.',
      },
      tasks: ['5.3'],
      sections: ['empty-or-failed', 'four-parts-pending'],
    },
    {
      id: 'recover-locally',
      text: {
        es: 'Decidir qué fallos resuelve el subagente y cuáles le pasa al coordinador.',
        en: 'Decide which failures the subagent solves and which it passes to the coordinator.',
      },
      tasks: ['5.3'],
      sections: ['recover-first'],
    },
    {
      id: 'avoid-extremes',
      text: {
        es: 'Reconocer un diseño que esconde un fallo y uno que detiene todo por él, y corregirlos.',
        en: 'Recognize a design that hides a failure and one that stops everything because of it, and fix both.',
      },
      tasks: ['5.3'],
      sections: ['say-what-is-missing', 'empty-or-failed'],
    },
    {
      id: 'note-coverage',
      text: {
        es: 'Hacer que el informe final diga qué está bien respaldado y qué hueco dejó una fuente.',
        en: 'Make the final report say what is well supported and what gap a source left.',
      },
      tasks: ['5.3'],
      sections: ['say-what-is-missing'],
    },
  ],
  sections: [
    {
      id: 'four-parts-pending',
      title: {
        es: '«No disponible» no le dice al coordinador qué hacer',
        en: '“Unavailable” doesn’t tell the coordinator what to do',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Maite trabaja en el instituto del agua de su país. Cada mes publica un informe sobre la sequía en 12 regiones, y los alcaldes lo leen antes de decidir si racionan el agua. El de marzo salió con la misma palabra en cuatro partes. Lluvias: pendiente. Embalses: pendiente. Decretos de racionamiento: pendiente. Cosechas: pendiente.',
            en: 'Maite works at her country’s water institute. Every month she publishes a report on the drought in 12 regions, and mayors read it before deciding whether to ration water. The March report went out with the same word in four places. Rainfall: pending. Reservoirs: pending. Rationing orders: pending. Crops: pending.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El informe lo prepara un sistema de agentes. Un [[coordinator|coordinador]] (coordinator), que es Claude con la tarea completa, reparte el trabajo. Un subagente (subagent) es otro Claude que recibe un encargo, lo hace y devuelve una respuesta. El de Maite se llama `source-finder` y consulta las fuentes.',
            en: 'A system of agents prepares the report. A [[coordinator|coordinator]] (coordinador), which is Claude with the whole task, hands out the work. A subagent (subagente) is another Claude that receives a brief, does the work and returns an answer. Maite’s is called `source-finder`, and it queries the sources.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En el registro de esa noche, Maite encontró cuatro historias distintas. El servicio de lluvias no contestó. El de embalses falló una vez y después lo entregó todo. La búsqueda de decretos funcionó, y no había ninguno. La base de cosechas pidió una cuenta. El subagente respondió siempre lo mismo: `status: error` y `failure_type: unavailable`, es decir, «no disponible». El coordinador le encargó otra vez cada búsqueda y recibió otra vez la misma respuesta.',
            en: 'In that night’s log, Maite found four different stories. The rainfall service didn’t answer. The reservoir service failed once and then delivered everything. The search for rationing orders worked, and there were none. The crop database asked for an account. The subagent gave the same answer every time: `status: error` and `failure_type: unavailable`. The coordinator asked for each search again, and got the same answer again.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Escriba ahora la respuesta del subagente. Empiece por las lluvias y agregue los campos de uno en uno, de arriba abajo. Mire qué camino se le cierra al coordinador con cada uno, y lea lo que acaba diciendo el informe. Pruebe también a poner `ok` en `status`, para ver qué dice el informe cuando el fallo se esconde. En los otros tres casos, pregúntese primero si algo quedó sin resolver.',
            en: 'Now write the subagent’s answer yourself. Start with the rainfall and add the fields one at a time, from top to bottom. Watch which road each one closes for the coordinator, and read what the report ends up saying. Also try setting `status` to `ok`, to see what the report says when the failure is hidden. In the other three cases, first ask yourself whether anything was left unsolved.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'error-report',
            from: 'subagent',
            sender: 'source-finder',
            flag: { name: 'status', on: 'error', off: 'ok', move: 'accept' },
            fields: [
              {
                kind: 'choice',
                id: 'failure',
                name: 'failure_type',
                without: 'unavailable',
                asks: { es: '¿Por qué falló?', en: 'Why did it fail?' },
                options: [
                  {
                    id: 'timeout',
                    code: 'timeout',
                    means: {
                      es: 'La fuente no contestó a tiempo',
                      en: 'The source did not answer in time',
                    },
                    closes: ['rewrite'],
                  },
                  {
                    id: 'denied',
                    code: 'access_denied',
                    means: {
                      es: 'La fuente le negó el acceso',
                      en: 'The source denied access',
                    },
                    closes: ['repeat', 'rewrite'],
                  },
                ],
              },
              {
                kind: 'text',
                id: 'attempted',
                name: 'attempted',
                asks: {
                  es: '¿Qué intentó ya?',
                  en: 'What has it already tried?',
                },
                closes: ['repeat'],
              },
              {
                kind: 'text',
                id: 'partial',
                name: 'partial_results',
                asks: {
                  es: '¿Qué alcanzó a encontrar?',
                  en: 'What did it manage to find?',
                },
                closes: ['stop'],
              },
              {
                kind: 'text',
                id: 'alternatives',
                name: 'alternatives',
                asks: {
                  es: '¿Dónde más se puede buscar?',
                  en: 'Where else could someone look?',
                },
                closes: [],
              },
            ],
            detail: 'alternatives',
            moves: [
              {
                id: 'accept',
                icon: 'accept',
                label: {
                  es: 'Da la parte por completa',
                  en: 'Takes it as complete',
                },
              },
              {
                id: 'repeat',
                icon: 'repeat',
                label: {
                  es: 'Encarga lo mismo otra vez',
                  en: 'Asks for the same again',
                },
                tries: 2,
              },
              {
                id: 'stop',
                icon: 'stop',
                label: {
                  es: 'Cancela todo el informe',
                  en: 'Cancels the whole report',
                },
              },
              {
                id: 'rewrite',
                icon: 'edit',
                label: { es: 'Cambia la pregunta', en: 'Changes the question' },
              },
              {
                id: 'other',
                icon: 'detour',
                label: {
                  es: 'Sigue y anota el hueco',
                  en: 'Goes on and notes the gap',
                },
              },
            ],
            reader: { es: 'El informe dice', en: 'The report says' },
            cases: [
              {
                id: 'rain',
                happened: {
                  es: 'El servicio de lluvias no contestó en tres intentos. El subagente ya tenía 7 de las 12 regiones.',
                  en: 'The rainfall service did not answer in three tries. The subagent already had 7 of the 12 regions.',
                },
                right: 'other',
                truth: { failure: 'timeout' },
                plain: '{"status": "ok", "matches": []}',
                texts: {
                  attempted: {
                    es: 'lluvia por región, 3 intentos',
                    en: 'rainfall by region, 3 tries',
                  },
                  partial: { es: '7 de 12 regiones', en: '7 of 12 regions' },
                  alternatives: {
                    es: 'el boletín mensual en PDF',
                    en: 'the monthly bulletin, a PDF',
                  },
                },
                ends: {
                  accept: {
                    says: {
                      es: 'No hay regiones con falta de lluvia.',
                      en: 'No regions are short of rain.',
                    },
                    why: {
                      es: 'La falla escondida se volvió una conclusión, y nadie sabrá que es falsa.',
                      en: 'The hidden failure became a conclusion, and nobody will know that it is false.',
                    },
                  },
                  repeat: {
                    says: {
                      es: 'Lluvias: pendiente.',
                      en: 'Rainfall: pending.',
                    },
                    why: {
                      es: 'El subagente ya lo intentó tres veces. Sin saberlo, el coordinador gasta otro encargo en lo mismo.',
                      en: 'The subagent already tried three times. Not knowing that, the coordinator spends another round on it.',
                    },
                  },
                  stop: {
                    says: {
                      es: 'Este mes no habrá informe.',
                      en: 'There will be no report this month.',
                    },
                    why: {
                      es: 'Una sola fuente caída borra 7 regiones listas y el trabajo de los demás subagentes.',
                      en: 'One source that is down throws away 7 finished regions and the other subagents’ work.',
                    },
                  },
                  rewrite: {
                    says: {
                      es: 'Lluvia por año: sin datos.',
                      en: 'Rainfall by year: no data.',
                    },
                    why: {
                      es: 'La pregunta estaba bien. Con otra, la fuente tampoco contesta.',
                      en: 'The question was fine. With another one, the source does not answer either.',
                    },
                  },
                  other: {
                    says: {
                      es: 'Lluvias: 7 regiones con datos del servicio. Las otras 5 salen del boletín mensual, porque el servicio no contestó.',
                      en: 'Rainfall: service data for 7 regions. The other 5 come from the monthly bulletin, because the service did not answer.',
                    },
                    why: {
                      es: 'Usa lo que ya había, completa con la otra fuente y dice qué parte tiene menos respaldo.',
                      en: 'It uses what was there, fills in from the other source and says which part has less support.',
                    },
                  },
                },
                vague: {
                  says: {
                    es: 'Lluvias: 7 regiones de 12. Faltan 5, porque el servicio no contestó.',
                    en: 'Rainfall: 7 of 12 regions. Five are missing, because the service did not answer.',
                  },
                  why: {
                    es: 'Avisa del hueco, pero no sabe que el boletín mensual podía llenarlo.',
                    en: 'It reports the gap but does not know that the monthly bulletin could fill it.',
                  },
                },
              },
              {
                id: 'reservoirs',
                happened: {
                  es: 'El servicio de embalses falló una vez. El subagente repitió la consulta y obtuvo los 9 embalses.',
                  en: 'The reservoir service failed once. The subagent repeated the query and got all 9 reservoirs.',
                },
                right: 'accept',
                truth: {},
                plain: '{"status": "ok", "reservoirs": 9}',
                texts: {
                  attempted: {
                    es: 'nivel de los embalses, 2 intentos',
                    en: 'reservoir levels, 2 tries',
                  },
                  partial: { es: '9 de 9 embalses', en: '9 of 9 reservoirs' },
                  alternatives: { es: 'ninguna', en: 'none' },
                },
                ends: {
                  accept: {
                    says: {
                      es: 'Los 9 embalses están, en promedio, al 41% de su capacidad.',
                      en: 'The 9 reservoirs are at 41% of capacity on average.',
                    },
                    why: {
                      es: 'El subagente resolvió la falla por su cuenta, y el coordinador recibe solo el resultado.',
                      en: 'The subagent solved the failure on its own, and the coordinator gets only the result.',
                    },
                  },
                  repeat: {
                    says: {
                      es: 'Embalses: pendiente.',
                      en: 'Reservoirs: pending.',
                    },
                    why: {
                      es: 'Pide otra vez unos datos que el subagente ya tenía completos.',
                      en: 'It asks again for data the subagent already had in full.',
                    },
                  },
                  stop: {
                    says: {
                      es: 'Este mes no habrá informe.',
                      en: 'There will be no report this month.',
                    },
                    why: {
                      es: 'Cancela todo por una falla que duró un segundo y ya estaba resuelta.',
                      en: 'It cancels everything over a failure that lasted a second and was already solved.',
                    },
                  },
                  rewrite: {
                    says: {
                      es: 'Caudal de los ríos: sin datos.',
                      en: 'River flow: no data.',
                    },
                    why: {
                      es: 'Cambia la pregunta, y la respuesta ya estaba.',
                      en: 'It changes the question, and the answer was already there.',
                    },
                  },
                  other: {
                    says: {
                      es: 'Embalses: faltan datos.',
                      en: 'Reservoirs: data missing.',
                    },
                    why: {
                      es: 'Anota un hueco que no existe. Los 9 embalses estaban completos.',
                      en: 'It notes a gap that does not exist. All 9 reservoirs were there.',
                    },
                  },
                },
              },
              {
                id: 'decrees',
                happened: {
                  es: 'La búsqueda de decretos de racionamiento funcionó. Este año no se publicó ninguno.',
                  en: 'The search for water rationing orders worked. None were published this year.',
                },
                right: 'accept',
                truth: {},
                plain: '{"status": "ok", "matches": []}',
                texts: {
                  attempted: {
                    es: 'decretos de racionamiento de este año',
                    en: 'rationing orders from this year',
                  },
                  partial: { es: 'ningún decreto', en: 'no orders' },
                  alternatives: { es: 'ninguna', en: 'none' },
                },
                ends: {
                  accept: {
                    says: {
                      es: 'Este año no hubo decretos de racionamiento.',
                      en: 'There were no rationing orders this year.',
                    },
                    why: {
                      es: 'Buscó bien y no encontró ninguno. Eso también es un dato para el informe.',
                      en: 'It searched properly and found none. That is also a fact for the report.',
                    },
                  },
                  repeat: {
                    says: {
                      es: 'Decretos: pendiente.',
                      en: 'Rationing orders: pending.',
                    },
                    why: {
                      es: 'Repite una búsqueda que funcionó, y vendrá vacía otra vez.',
                      en: 'It repeats a search that worked, and it will come back empty again.',
                    },
                  },
                  stop: {
                    says: {
                      es: 'Este mes no habrá informe.',
                      en: 'There will be no report this month.',
                    },
                    why: {
                      es: 'Cancela todo porque una respuesta correcta vino vacía.',
                      en: 'It cancels everything because a correct answer came back empty.',
                    },
                  },
                  rewrite: {
                    says: {
                      es: 'Hubo tres avisos para ahorrar agua.',
                      en: 'There were three notices to save water.',
                    },
                    why: {
                      es: 'Cambia la pregunta hasta encontrar algo, y el informe responde otra cosa.',
                      en: 'It changes the question until something turns up, and the report answers something else.',
                    },
                  },
                  other: {
                    says: {
                      es: 'Decretos: no se pudo consultar la fuente.',
                      en: 'Rationing orders: the source could not be reached.',
                    },
                    why: {
                      es: 'La fuente contestó. El informe pierde un dato y anota un hueco que no existe.',
                      en: 'The source did answer. The report loses a fact and notes a gap that does not exist.',
                    },
                  },
                },
              },
              {
                id: 'crops',
                happened: {
                  es: 'La base de cosechas perdidas pide una cuenta que el subagente no tiene. Encontró dos resúmenes públicos.',
                  en: 'The crop loss database needs an account the subagent does not have. It found two public summaries.',
                },
                right: 'other',
                truth: { failure: 'denied' },
                plain: '{"status": "ok", "matches": []}',
                texts: {
                  attempted: {
                    es: 'pérdidas por cultivo, 1 intento',
                    en: 'losses by crop, 1 try',
                  },
                  partial: {
                    es: '2 resúmenes públicos',
                    en: '2 public summaries',
                  },
                  alternatives: {
                    es: 'el informe anual del seguro agrícola',
                    en: 'the crop insurer’s annual report',
                  },
                },
                ends: {
                  accept: {
                    says: {
                      es: 'No se perdieron cosechas.',
                      en: 'No crops were lost.',
                    },
                    why: {
                      es: 'La falla escondida se lee como una buena noticia.',
                      en: 'The hidden failure reads like good news.',
                    },
                  },
                  repeat: {
                    says: { es: 'Cosechas: pendiente.', en: 'Crops: pending.' },
                    why: {
                      es: 'Sin una cuenta, la base rechaza la misma consulta cada vez.',
                      en: 'Without an account, the database rejects the same query every time.',
                    },
                  },
                  stop: {
                    says: {
                      es: 'Este mes no habrá informe.',
                      en: 'There will be no report this month.',
                    },
                    why: {
                      es: 'Una sola fuente cerrada deja sin publicar todo lo que sí se encontró.',
                      en: 'One closed source keeps everything that was found from being published.',
                    },
                  },
                  rewrite: {
                    says: {
                      es: 'Precio de los alimentos: subió.',
                      en: 'Food prices went up.',
                    },
                    why: {
                      es: 'La pregunta estaba bien. Faltaba el acceso.',
                      en: 'The question was fine. What was missing was access.',
                    },
                  },
                  other: {
                    says: {
                      es: 'Cosechas: cifras del seguro agrícola y dos resúmenes públicos. No hubo acceso a la base oficial.',
                      en: 'Crops: figures from the crop insurer and two public summaries. The official database was not accessible.',
                    },
                    why: {
                      es: 'Sigue con la otra fuente y avisa cuál quedó sin consultar.',
                      en: 'It goes on with the other source and says which one was left out.',
                    },
                  },
                },
                vague: {
                  says: {
                    es: 'Cosechas: solo dos resúmenes públicos. No hubo acceso a la base oficial.',
                    en: 'Crops: only two public summaries. The official database was not accessible.',
                  },
                  why: {
                    es: 'Avisa del hueco, pero no sabe qué otra fuente consultar.',
                    en: 'It reports the gap but does not know which other source to use.',
                  },
                },
              },
            ],
            finding: {
              es: 'El coordinador siguió adelante cuando supo qué falló, qué se intentó, qué había ya y dónde más buscar. Lo que el subagente resolvió solo y lo que vino vacío llegaron como resultados normales.',
              en: 'The coordinator went on once it knew what failed, what was tried, what was already there and where else to look. What the subagent solved alone and what came back empty arrived as normal results.',
            },
            note: {
              es: 'Los nombres de los campos son nuestros. Cada equipo elige los suyos y se los pide al subagente en su encargo.',
              en: 'The field names are ours. Each team chooses its own and asks for them in the subagent’s brief.',
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El coordinador del laboratorio sigue una regla fija: toma el primer camino abierto, o el que le indica `alternatives`. Claude es menos rígido. Puede acertar con menos datos o equivocarse teniéndolos todos, pero lo que la respuesta calla lo tiene que adivinar.',
            en: 'The coordinator in the lab follows a fixed rule: it takes the first open road, or the one `alternatives` points to. Claude is less rigid. It can get it right with fewer facts, or wrong with all of them, but whatever the answer leaves out it has to guess.',
          },
        },
      ],
    },
    {
      id: 'four-facts',
      title: {
        es: 'Con cuatro datos, el coordinador puede decidir',
        en: 'Four facts let the coordinator decide',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'El subagente sabía mucho más de lo que dijo. Había intentado tres veces, tenía listas 7 regiones y había visto un boletín con datos parecidos. Todo eso se quedó en su propia conversación, porque al coordinador le llega solo el mensaje final.[^sdk-subagents] Con un estado genérico (generic status) como «no disponible», el coordinador no puede elegir bien entre reintentar, buscar por otra vía o seguir con lo que ya hay.[^ccar-f-guide]',
            en: 'The subagent knew much more than it said. It had tried three times, it had 7 regions ready, and it had seen a bulletin with similar data. All of that stayed in its own conversation, because only the final message reaches the coordinator.[^sdk-subagents] With a generic status such as “unavailable”, the coordinator can’t choose well between retrying, trying another route, or going on with what is already there.[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La [[error-propagation|propagación de errores]] (error propagation) es el camino de un fallo desde quien lo encuentra hasta quien puede decidir. Para que sirva de algo, el fallo viaja con cuatro datos: el tipo de fallo (failure type), lo que se intentó (attempted query), los resultados parciales (partial results) y las alternativas (alternative approaches). La guía del examen lo llama [[structured-error-context|contexto de error estructurado]] (structured error context).[^ccar-f-guide]',
            en: '[[error-propagation|Error propagation]] (propagación de errores) is the path of a failure from whoever runs into it to whoever can decide. To be of any use, the failure travels with four facts: the failure type, the query that was attempted, the partial results and the alternative approaches. The exam guide calls this [[structured-error-context|structured error context]] (contexto de error estructurado).[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Esta es la respuesta sobre las lluvias, ya con los cuatro. Las líneas marcadas son lo que «no disponible» escondía.',
            en: 'This is the answer about the rainfall, now with all four. The highlighted lines are what “unavailable” was hiding.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'Lo que source-finder responde sobre las lluvias',
            en: 'What source-finder answers about the rainfall',
          },
          code: {
            es: `{
  "status": "error",
  "failure_type": "timeout",
  "attempted": "lluvia, 3 intentos",
  "partial_results": {
    "regions_done": 7,
    "file": "lluvias-marzo.json",
    "missing": ["Costa", "Delta",
      "Llano", "Sierra", "Valle"]
  },
  "alternatives": ["boletín mensual"]
}`,
            en: `{
  "status": "error",
  "failure_type": "timeout",
  "attempted": "rainfall, 3 tries",
  "partial_results": {
    "regions_done": 7,
    "file": "rainfall-march.json",
    "missing": ["Coast", "Delta",
      "Plains", "Sierra", "Valley"]
  },
  "alternatives": ["monthly bulletin"]
}`,
          },
          highlight: [3, 4, 5, 6, 7, 8, 9, 10, 11],
        },
        {
          kind: 'table',
          caption: {
            es: 'Qué puede decidir el coordinador con cada dato',
            en: 'What the coordinator can decide with each fact',
          },
          columns: [
            { es: 'Dato', en: 'Fact' },
            { es: 'Qué dice', en: 'What it says' },
            { es: 'Qué permite decidir', en: 'What it helps decide' },
          ],
          rows: [
            [
              { es: 'Tipo de fallo', en: 'Failure type' },
              {
                es: 'La fuente no contestó a tiempo (timeout)',
                en: 'The source didn’t answer in time (timeout)',
              },
              {
                es: 'Si más tarde puede funcionar o hace falta otra vía',
                en: 'Whether it may work later or another route is needed',
              },
            ],
            [
              { es: 'Lo que se intentó', en: 'What was attempted' },
              {
                es: 'La misma consulta, tres veces',
                en: 'The same query, three times',
              },
              {
                es: 'Si tiene sentido encargarla otra vez o hay que cambiarla',
                en: 'Whether to ask for it again or change it',
              },
            ],
            [
              { es: 'Resultados parciales', en: 'Partial results' },
              {
                es: '7 regiones listas y cuáles son las 5 que faltan',
                en: '7 regions ready, and which 5 are missing',
              },
              {
                es: 'Qué conservar y qué encargar todavía',
                en: 'What to keep and what still to ask for',
              },
            ],
            [
              { es: 'Alternativas', en: 'Alternatives' },
              {
                es: 'El boletín trae datos parecidos',
                en: 'The bulletin has similar data',
              },
              { es: 'Cómo conseguir lo que falta', en: 'How to get the rest' },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Los nombres de los campos son de Maite, y usted puede elegir otros. Los resultados parciales son los datos o el archivo donde están. Con «llevo 7 de 12» y nada más, alguien tendría que buscar las 7 otra vez.',
            en: 'The field names are Maite’s, and you can choose others. Partial results are the data, or the file that holds it. With “7 of 12 done” and nothing else, somebody would have to look up those 7 again.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La documentación de Claude aconseja algo parecido para las herramientas: en vez de un error genérico como `"failed"`, un mensaje que diga qué salió mal y qué probar después.[^api-handle-tool-calls] Los errores de una herramienta tienen su propia lección.',
            en: 'Claude’s documentation gives similar advice for tools: instead of a generic error such as `"failed"`, a message that says what went wrong and what to try next.[^api-handle-tool-calls] The errors of a tool have a lesson of their own.',
          },
        },
      ],
    },
    {
      id: 'empty-or-failed',
      title: {
        es: 'Una lista vacía puede ser la respuesta',
        en: 'An empty list can be the answer',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'La búsqueda de decretos de racionamiento funcionó y volvió vacía. Este año no se publicó ninguno, y a los alcaldes les interesa saberlo. Es un [[valid-empty-result|resultado vacío válido]] (valid empty result): la consulta terminó y nada coincidía.[^ccar-f-guide]',
            en: 'The search for rationing orders worked and came back empty. None were published this year, and the mayors want to know that. It is a [[valid-empty-result|valid empty result]] (resultado vacío válido): the query finished and nothing matched.[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Tampoco hay datos de lluvia de cinco regiones, pero por otro motivo: el servicio no contestó. Es un [[access-failure|fallo de acceso]] (access failure). Nadie sabe si allí llovió, y el coordinador tiene que decidir si se reintenta o se busca en otra parte.[^ccar-f-guide] Para distinguir los dos casos, pregunte si la consulta llegó a terminar.',
            en: 'There is no rainfall data for five regions either, for another reason: the service didn’t answer. That is an [[access-failure|access failure]] (fallo de acceso). Nobody knows whether it rained there, and the coordinator has to decide whether to retry or look somewhere else.[^ccar-f-guide] To tell the two apart, ask whether the query ever finished.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Compare las tres respuestas. La línea marcada es un fallo disfrazado de lista vacía, y casi no se distingue de la primera.',
            en: 'Compare the three answers. The highlighted line is a failure dressed up as an empty list, and it is hard to tell from the first one.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'Dos listas vacías que significan cosas opuestas',
            en: 'Two empty lists that mean opposite things',
          },
          code: {
            es: `// Decretos: terminó y no había
{
  "status": "ok",
  "matches": [],
  "attempted": "decretos, este año"
}

// Lluvias: el fallo, escondido
{ "status": "ok", "matches": [] }

// Lluvias: el fallo, a la vista
{
  "status": "error",
  "failure_type": "timeout",
  "attempted": "lluvia, 3 intentos"
}`,
            en: `// Orders: it finished, none found
{
  "status": "ok",
  "matches": [],
  "attempted": "orders, this year"
}

// Rainfall: the failure, hidden
{ "status": "ok", "matches": [] }

// Rainfall: the failure, in sight
{
  "status": "error",
  "failure_type": "timeout",
  "attempted": "rainfall, 3 tries"
}`,
          },
          highlight: [9],
        },
        {
          kind: 'text',
          body: {
            es: 'En el laboratorio, la respuesta marcada acabó en «No hay regiones con falta de lluvia». Nadie corrigió la frase, porque nadie supo que algo había fallado. La confusión contraria también cuesta: si los decretos llegan como error, el coordinador repite una búsqueda que volverá vacía, o el informe dice que no se pudo consultar una fuente que sí contestó.',
            en: 'In the lab, the highlighted answer ended up as “No regions are short of rain.” Nobody corrected the sentence, because nobody knew that something had failed. The opposite mistake costs something too: if the orders arrive as an error, the coordinator repeats a search that will come back empty, or the report says that a source couldn’t be reached when it did answer.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Una lista vacía vale solo para lo que se buscó, y por eso la primera respuesta lleva `attempted`. Si el subagente hubiera buscado los decretos del año pasado, el coordinador lo vería ahí.',
            en: 'An empty list holds only for what was searched, which is why the first answer has `attempted`. If the subagent had searched for last year’s orders, the coordinator would see it there.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-no-recalls',
            type: 'single',
            objective: 'separate-empty',
            prompt: {
              es: 'Una cadena de farmacias revisa cada lunes si en la última semana se retiró algún medicamento del mercado. Hoy, 10 de mayo, el subagente responde `status: ok`, una lista vacía y, en `attempted`, «retiros publicados del 3 al 9 de mayo». ¿Qué debe hacer el coordinador?',
              en: 'Every Monday, a chain of pharmacies checks whether any medicine was recalled in the past week. Today, May 10, the subagent answers with `status: ok`, an empty list and, in `attempted`, “recalls published May 3 to 9”. What should the coordinator do?',
            },
            options: [
              {
                id: 'write-none',
                text: {
                  es: 'Escribir que no hubo retiros en esas fechas y seguir con las demás partes.',
                  en: 'Write that there were no recalls on those dates and go on with the other parts.',
                },
                correct: true,
                why: {
                  es: 'La consulta terminó, y `attempted` confirma que buscó la semana correcta. «Ninguno» es el dato que la cadena quería.',
                  en: 'The query finished, and `attempted` confirms that it searched the right week. “None” is the fact the chain was after.',
                },
              },
              {
                id: 'confirm-twice',
                text: {
                  es: 'Encargar la misma búsqueda dos veces más, para confirmar que la lista está vacía.',
                  en: 'Ask for the same search twice more, to confirm that the list is empty.',
                },
                correct: false,
                why: {
                  es: 'Repetir sirve cuando la consulta no terminó, y esta terminó. Volverá vacía otras dos veces.',
                  en: 'Repeating helps when the query didn’t finish, and this one did. It will come back empty twice more.',
                },
              },
              {
                id: 'note-gap',
                text: {
                  es: 'Anotar en el informe que esta semana no se pudo consultar la fuente de los retiros.',
                  en: 'Note in the report that the source for recalls couldn’t be reached this week.',
                },
                correct: false,
                why: {
                  es: 'La fuente contestó. El informe anunciaría un hueco que no existe y callaría una buena noticia.',
                  en: 'The source did answer. The report would announce a gap that doesn’t exist and leave out good news.',
                },
              },
              {
                id: 'widen',
                text: {
                  es: 'Ampliar la búsqueda a todo el año, hasta encontrar algún retiro que se pueda informar.',
                  en: 'Widen the search to the whole year, until it finds some recall that can be reported.',
                },
                correct: false,
                why: {
                  es: 'Eso contesta otra pregunta. Un retiro de enero en el informe de mayo haría creer que es de esta semana.',
                  en: 'That answers a different question. A January recall in a May report would look like it happened this week.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'recover-first',
      title: {
        es: 'El subagente resuelve lo que puede y pasa el resto',
        en: 'The subagent solves what it can and passes on the rest',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'El servicio de embalses falló una vez. El subagente repitió la consulta y obtuvo los datos de los 9 embalses. A eso se le llama [[local-recovery|recuperación local]] (local recovery): lo arregla el mismo agente que encontró el fallo.[^ccar-f-guide] Funciona con los [[transient-failure|fallos pasajeros]] (transient failures), los que se quitan solos en poco tiempo, como una conexión que se corta o un servicio saturado. El coordinador recibe los datos completos y no tiene nada que decidir.',
            en: 'The reservoir service failed once. The subagent repeated the query and got the data for all 9 reservoirs. This is called [[local-recovery|local recovery]] (recuperación local): the agent that ran into the failure fixes it.[^ccar-f-guide] It works for [[transient-failure|transient failures]] (fallos pasajeros), the ones that clear up by themselves in a short time, like a dropped connection or an overloaded service. The coordinator receives the complete data and has nothing to decide.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Los reintentos llevan un límite, porque Claude puede llamar otra vez a una herramienta que acaba de fallar.[^api-handle-tool-calls] El límite va en el encargo o, para que se cumpla en todos los casos, en el código que consulta la fuente. Y hay fallos que no se arreglan repitiendo. La base de cosechas pedía una cuenta, y la pediría también en el cuarto intento.',
            en: 'Retries need a limit, because Claude may call a tool again right after it failed.[^api-handle-tool-calls] The limit goes in the brief or, when it has to hold every time, in the code that queries the source. And some failures don’t go away by repeating. The crop database wanted an account, and it would want one on the fourth try too.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Maite agregó esto al encargo de `source-finder`. Las líneas marcadas son el límite y lo que debe contar cuando no lo logra.',
            en: 'Maite added this to the brief for `source-finder`. The highlighted lines are the limit, and what it has to say when it doesn’t succeed.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'Las instrucciones nuevas del subagente',
            en: 'The subagent’s new instructions',
          },
          code: {
            es: `Si una fuente falla:
- Si no contesta o está saturada,
  repita la consulta.
  Haga tres intentos como máximo.
- Si le niega el acceso, no repita.
- Si no pudo resolverlo, responda
  con status "error" y agregue
  failure_type, attempted,
  partial_results y alternatives.
- Siga con las demás partes.

Si la búsqueda funcionó y no
encontró nada, responda con
status "ok", matches vacío
y lo que buscó en attempted.`,
            en: `If a source fails:
- If it doesn’t answer or is
  overloaded, repeat the query.
  Make three tries at most.
- If it denies access, don’t repeat.
- If you couldn’t solve it, answer
  with status "error" and add
  failure_type, attempted,
  partial_results and alternatives.
- Go on with the other parts.

If the search worked and found
nothing, answer with status "ok",
empty matches, and what you
searched in attempted.`,
          },
          highlight: [4, 6, 7, 8, 9],
        },
        {
          kind: 'table',
          caption: {
            es: 'Los cuatro casos de marzo, con el encargo nuevo',
            en: 'The four cases from March, with the new brief',
          },
          columns: [
            { es: 'Qué pasó', en: 'What happened' },
            { es: 'Qué hace el subagente', en: 'What the subagent does' },
            {
              es: 'Qué recibe el coordinador',
              en: 'What the coordinator gets',
            },
          ],
          rows: [
            [
              {
                es: 'Embalses: una caída de segundos',
                en: 'Reservoirs: down for a few seconds',
              },
              { es: 'Repite, y funciona', en: 'Repeats, and it works' },
              { es: 'Los 9 embalses', en: 'All 9 reservoirs' },
            ],
            [
              {
                es: 'Lluvias: tres intentos sin respuesta',
                en: 'Rainfall: three tries, no answer',
              },
              {
                es: 'Deja de insistir y anota otra fuente',
                en: 'Stops trying and notes another source',
              },
              {
                es: 'El fallo, 7 regiones y el boletín',
                en: 'The failure, 7 regions and the bulletin',
              },
            ],
            [
              {
                es: 'Cosechas: hace falta una cuenta',
                en: 'Crops: an account is needed',
              },
              { es: 'No repite', en: 'Doesn’t repeat' },
              {
                es: 'El fallo, 2 resúmenes públicos y otra fuente',
                en: 'The failure, 2 public summaries and another source',
              },
            ],
            [
              {
                es: 'Decretos: búsqueda sin resultados',
                en: 'Orders: a search with no results',
              },
              {
                es: 'Nada, no hubo fallo',
                en: 'Nothing, there was no failure',
              },
              {
                es: 'La lista vacía y qué se buscó',
                en: 'The empty list and what was searched',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'Reintentar bien y avisar mal',
            en: 'Retrying well and reporting badly',
          },
          body: {
            es: 'Un subagente puede reintentar con un límite, esperar un poco más cada vez (exponential backoff) y terminar con un «no disponible». Los reintentos estaban bien. La respuesta deja al coordinador sin saber qué se probó ni qué hay ya. La guía pide las dos cosas: recuperarse localmente y, si no se puede, pasar el fallo con lo que se intentó y los resultados parciales.[^ccar-f-guide]',
            en: 'A subagent can retry with a limit, wait a little longer each time (exponential backoff), and end with “unavailable”. The retries were fine. The answer leaves the coordinator not knowing what was tried or what is already there. The guide asks for both: recover locally and, when that fails, pass the failure on with what was attempted and the partial results.[^ccar-f-guide]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-flight-claims',
            type: 'single',
            objective: 'recover-locally',
            prompt: {
              es: 'En una aseguradora de viajes, un subagente consulta el registro de vuelos con tres intentos como máximo. Si no lo logra, responde «registro no disponible». El coordinador le encarga entonces la misma consulta otras dos o tres veces, y cada reclamo tarda diez minutos más. ¿Qué explica la demora?',
              en: 'At a travel insurer, a subagent queries the flight registry with three tries at most. If it doesn’t succeed, it answers “registry unavailable”. The coordinator then asks for the same query two or three more times, and each claim takes ten more minutes. What explains the delay?',
            },
            options: [
              {
                id: 'tries-untold',
                text: {
                  es: 'La respuesta no cuenta los tres intentos, y el coordinador los encarga de nuevo.',
                  en: 'The answer doesn’t mention the three tries, and the coordinator asks for them again.',
                },
                correct: true,
                why: {
                  es: 'Para el coordinador, nadie ha insistido todavía. Si supiera qué se intentó, qué datos hay y dónde más buscar, tomaría otro camino.',
                  en: 'As far as the coordinator knows, nobody has tried hard yet. If it knew what was attempted, what data exists and where else to look, it would take another road.',
                },
              },
              {
                id: 'gives-up-early',
                text: {
                  es: 'El subagente se rinde pronto, y con seis intentos obtendría el dato del vuelo.',
                  en: 'The subagent gives up early, and with six tries it would get the flight’s data.',
                },
                correct: false,
                why: {
                  es: 'Con los encargos repetidos, el registro ya dejó sin contestar nueve o doce intentos. Otros más alargarían la espera.',
                  en: 'Counting the repeated requests, the registry has already left nine or twelve tries unanswered. More of them would make the wait longer.',
                },
              },
              {
                id: 'not-own-tool',
                text: {
                  es: 'El coordinador depende de otro agente para un dato que podría consultar él.',
                  en: 'The coordinator depends on another agent for data it could look up itself.',
                },
                correct: false,
                why: {
                  es: 'El registro tampoco le contestaría a él. Además, su conversación se llenaría con los detalles de cada consulta.',
                  en: 'The registry wouldn’t answer the coordinator either. Its conversation would also fill up with the details of every query.',
                },
              },
              {
                id: 'no-ban',
                text: {
                  es: 'Al coordinador nadie le ha prohibido encargar dos veces la misma consulta.',
                  en: 'Nobody has forbidden the coordinator to ask for the same query twice.',
                },
                correct: false,
                why: {
                  es: 'Prohibirlo evitaría la repetición y dejaría el reclamo sin resolver. El coordinador seguiría sin saber qué más puede hacer.',
                  en: 'A ban would stop the repetition and leave the claim unsolved. The coordinator still wouldn’t know what else it can do.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'say-what-is-missing',
      title: {
        es: 'El informe sale y dice qué le falta',
        en: 'The report goes out and says what is missing',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'En abril, el servicio de lluvias volvió a caerse. Esta vez la respuesta traía los cuatro datos, y el coordinador encargó solo las 5 regiones que faltaban, con el boletín mensual como fuente. Para las cosechas usó el informe anual del seguro agrícola. Nadie canceló nada ni empezó de cero.',
            en: 'In April, the rainfall service went down again. This time the answer carried the four facts, and the coordinator asked only for the 5 missing regions, with the monthly bulletin as the source. For the crops it used the crop insurer’s annual report. Nobody canceled anything or started over.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Esas dos partes tienen menos respaldo que las otras, y los alcaldes deben saberlo. El coordinador le pasó los huecos, junto con los hallazgos, al agente de síntesis (synthesis agent), que es el que redacta. También le pidió una [[coverage-annotation|nota de cobertura]] (coverage annotation) para cada parte: en qué se apoya y qué falta porque una fuente no estuvo disponible.[^ccar-f-guide]',
            en: 'Those two parts have less support than the others, and the mayors should know it. The coordinator passed the gaps, along with the findings, to the synthesis agent (agente de síntesis), the one that writes. It also asked for a [[coverage-annotation|coverage annotation]] (nota de cobertura) for each part: what it rests on, and what is missing because a source was unavailable.[^ccar-f-guide]',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'La cobertura, como salió en el informe de abril',
            en: 'The coverage, as it appeared in the April report',
          },
          columns: [
            { es: 'Parte', en: 'Part' },
            { es: 'En qué se apoya', en: 'What it rests on' },
            { es: 'Cobertura', en: 'Coverage' },
          ],
          rows: [
            [
              { es: 'Embalses', en: 'Reservoirs' },
              {
                es: 'Servicio de embalses, 9 de 9',
                en: 'Reservoir service, 9 of 9',
              },
              { es: 'Completa', en: 'Complete' },
            ],
            [
              { es: 'Racionamiento', en: 'Rationing' },
              {
                es: 'Búsqueda de decretos de este año: ninguno',
                en: 'Search for orders from this year: none',
              },
              { es: 'Completa', en: 'Complete' },
            ],
            [
              { es: 'Lluvias', en: 'Rainfall' },
              {
                es: 'Servicio de lluvias en 7 regiones, boletín mensual en 5',
                en: 'Rainfall service for 7 regions, monthly bulletin for 5',
              },
              {
                es: 'Menos detalle en 5 regiones: el servicio no contestó',
                en: 'Less detail in 5 regions: the service didn’t answer',
              },
            ],
            [
              { es: 'Cosechas', en: 'Crops' },
              {
                es: 'Seguro agrícola y 2 resúmenes públicos',
                en: 'Crop insurer and 2 public summaries',
              },
              {
                es: 'Con un hueco: sin acceso a la base oficial',
                en: 'With a gap: no access to the official database',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'La alcaldesa de un municipio en una de esas 5 regiones leyó la nota y llamó a Maite antes de firmar un racionamiento. El servicio ya funcionaba, y esa tarde Maite le envió las mediciones de su zona.',
            en: 'The mayor of a town in one of those 5 regions read the note and called Maite before signing a rationing order. The service was working by then, and that afternoon Maite sent her the measurements for her area.',
          },
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'Dos diseños que la guía rechaza',
            en: 'Two designs the guide rejects',
          },
          body: {
            es: 'La guía llama anti-patrones (anti-patterns) a dos cosas: esconder un fallo detrás de un resultado vacío que pasa por bueno (silently suppressing errors), y detener todo el trabajo por un solo fallo (terminating entire workflows).[^ccar-f-guide] Con el primero nadie puede recuperarse, porque nadie sabe que algo falló. Con el segundo se pierde lo que ya estaba listo. Empezar de cero también sale caro, y por eso el sistema de investigación de Anthropic puede continuar desde donde estaba el agente cuando ocurrió el error.[^eng-multi-agent-research]',
            en: 'The guide calls two things anti-patterns (anti-patrones): hiding a failure behind an empty result that passes for a good one (“silently suppressing errors”), and stopping the whole job because of a single failure (“terminating entire workflows”).[^ccar-f-guide] With the first, nobody can recover, because nobody knows that something failed. With the second, the work that was ready is lost. Starting over is expensive too, so Anthropic’s research system can resume from where the agent was when the error occurred.[^eng-multi-agent-research]',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Del síntoma al cambio de diseño',
            en: 'From the symptom to the design change',
          },
          columns: [
            { es: 'Lo que se ve', en: 'What you see' },
            { es: 'Causa', en: 'Cause' },
            { es: 'Qué cambiar', en: 'What to change' },
          ],
          rows: [
            [
              {
                es: 'El coordinador encarga lo mismo una y otra vez',
                en: 'The coordinator asks for the same thing over and over',
              },
              {
                es: 'Un «no disponible» sin más datos',
                en: 'A bare “unavailable”',
              },
              {
                es: 'Responder con los cuatro datos',
                en: 'Answer with the four facts',
              },
            ],
            [
              {
                es: 'El informe dice que no hay nada, y sí hay',
                en: 'The report says there is nothing, and there is',
              },
              {
                es: 'Un fallo devuelto como lista vacía',
                en: 'A failure returned as an empty list',
              },
              { es: 'Marcarlo como error', en: 'Mark it as an error' },
            ],
            [
              {
                es: 'Se repite una búsqueda que funcionó',
                en: 'A search that worked gets repeated',
              },
              {
                es: 'Un vacío válido marcado como error',
                en: 'A valid empty result marked as an error',
              },
              {
                es: 'Devolver `ok`, la lista vacía y lo buscado',
                en: 'Return `ok`, the empty list and what was searched',
              },
            ],
            [
              {
                es: 'El coordinador atiende cada caída de segundos',
                en: 'The coordinator handles every outage of a few seconds',
              },
              {
                es: 'El subagente no reintenta nada',
                en: 'The subagent retries nothing',
              },
              {
                es: 'Recuperación local, con límite',
                en: 'Local recovery, with a limit',
              },
            ],
            [
              {
                es: 'Falla una fuente y no sale nada',
                en: 'One source fails and nothing goes out',
              },
              {
                es: 'Un fallo detiene a todos los agentes',
                en: 'One failure stops every agent',
              },
              {
                es: 'Seguir con lo que hay y anotar el hueco',
                en: 'Go on with what there is and note the gap',
              },
            ],
            [
              {
                es: 'Todo el informe suena igual de seguro',
                en: 'The whole report sounds equally sure',
              },
              {
                es: 'Los huecos no llegaron a quien redacta',
                en: 'The gaps never reached the agent that writes',
              },
              {
                es: 'Una nota de cobertura en cada parte',
                en: 'A coverage annotation in each part',
              },
            ],
          ],
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'Un fallo le sirve al coordinador cuando trae cuatro datos: el tipo de fallo, lo que se intentó, los resultados parciales y las alternativas.',
      en: 'A failure is useful to the coordinator when it carries four facts: the failure type, what was attempted, the partial results and the alternatives.',
    },
    {
      es: 'Si la consulta terminó y nada coincidía, la lista vacía es la respuesta. Si la consulta no terminó, es un fallo de acceso, y alguien tiene que decidir si se reintenta.',
      en: 'If the query finished and nothing matched, the empty list is the answer. If the query didn’t finish, it is an access failure, and somebody has to decide whether to retry.',
    },
    {
      es: 'El subagente resuelve los fallos pasajeros con un límite de intentos, y le pasa al coordinador solo lo que no pudo resolver.',
      en: 'The subagent solves transient failures with a limit on tries, and passes to the coordinator only what it couldn’t solve.',
    },
    {
      es: 'Cuando algo falla, hay dos anti-patrones: esconder el fallo detrás de un resultado vacío que pasa por bueno, y detener todo el trabajo.',
      en: 'When something fails, there are two anti-patterns: hiding the failure behind an empty result that passes for a good one, and stopping the whole job.',
    },
    {
      es: 'El informe final dice, en cada parte, qué está bien respaldado y qué hueco dejó una fuente que no estuvo disponible.',
      en: 'The final report says, in each part, what is well supported and what gap an unavailable source left.',
    },
  ],
  terms: [
    {
      id: 'coordinator',
      term: { es: 'coordinador', en: 'coordinator' },
      definition: {
        es: 'El agente que tiene la tarea completa. Reparte el trabajo entre subagentes, recibe sus respuestas y decide qué sigue.',
        en: 'The agent that has the whole task. It divides the work among subagents, receives their answers and decides what comes next.',
      },
    },
    {
      id: 'error-propagation',
      term: { es: 'propagación de errores', en: 'error propagation' },
      definition: {
        es: 'El camino de un fallo desde el agente que lo encuentra hasta el que puede decidir qué hacer.',
        en: 'The path of a failure from the agent that runs into it to the one that can decide what to do.',
      },
    },
    {
      id: 'structured-error-context',
      term: {
        es: 'contexto de error estructurado',
        en: 'structured error context',
      },
      definition: {
        es: 'Los datos que acompañan a un fallo: su tipo, lo que se intentó, los resultados parciales y las alternativas.',
        en: 'The facts that travel with a failure: its type, what was attempted, the partial results and the alternatives.',
      },
    },
    {
      id: 'access-failure',
      term: { es: 'fallo de acceso', en: 'access failure' },
      definition: {
        es: 'La consulta no llegó a terminar, por ejemplo porque la fuente no contestó o negó el acceso. No dice nada sobre lo que se buscaba.',
        en: 'The query never finished, for example because the source didn’t answer or denied access. It says nothing about what was being searched for.',
      },
    },
    {
      id: 'valid-empty-result',
      term: { es: 'resultado vacío válido', en: 'valid empty result' },
      definition: {
        es: 'La consulta terminó y nada coincidía. Es una respuesta, y no hace falta repetirla.',
        en: 'The query finished and nothing matched. It is an answer, and there is no need to repeat it.',
      },
    },
    {
      id: 'transient-failure',
      term: { es: 'fallo pasajero', en: 'transient failure' },
      definition: {
        es: 'Un fallo que se quita solo en poco tiempo, como una conexión cortada o un servicio saturado. Repetir puede resolverlo.',
        en: 'A failure that clears up by itself in a short time, such as a dropped connection or an overloaded service. Repeating can solve it.',
      },
    },
    {
      id: 'local-recovery',
      term: { es: 'recuperación local', en: 'local recovery' },
      definition: {
        es: 'El subagente arregla por su cuenta un fallo pasajero, con un límite de intentos, antes de pasarlo al coordinador.',
        en: 'The subagent fixes a transient failure by itself, with a limit on tries, before passing it to the coordinator.',
      },
    },
    {
      id: 'coverage-annotation',
      term: { es: 'nota de cobertura', en: 'coverage annotation' },
      definition: {
        es: 'Una línea del informe que dice en qué se apoya una parte y qué falta porque una fuente no estuvo disponible.',
        en: 'A line in the report that says what a part rests on and what is missing because a source was unavailable.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-coffee-ports',
      type: 'single',
      objective: 'explain-failure',
      prompt: {
        es: 'Un subagente de una importadora de café busca lo que cuesta enviar un contenedor desde ocho puertos. El sitio de la naviera dejó de contestar cuando llevaba cinco. ¿Cuál de estas respuestas le sirve más al coordinador?',
        en: 'A subagent at a coffee importer looks up what it costs to ship a container from eight ports. The shipping line’s site stopped answering after five. Which of these answers helps the coordinator most?',
      },
      hint: {
        es: 'Lea cada respuesta como si fuera el coordinador y pregúntese qué tendría que adivinar.',
        en: 'Read each answer as if you were the coordinator, and ask yourself what you would have to guess.',
      },
      options: [
        {
          id: 'four-facts-told',
          text: {
            es: '«La naviera no contestó en tres intentos. Tengo cinco puertos en la tabla. Faltan Santos, Limón y Veracruz, que están en su tarifario en PDF».',
            en: '“The shipping line didn’t answer in three tries. Five ports are in the table. Santos, Limón and Veracruz are missing, and its PDF rate sheet has them.”',
          },
          correct: true,
          why: {
            es: 'Dice qué falló, qué se intentó, qué hay ya y dónde está el resto. El coordinador puede encargar tres puertos, con el tarifario como fuente.',
            en: 'It says what failed, what was attempted, what is already there and where the rest is. The coordinator can ask for three ports, with the rate sheet as the source.',
          },
        },
        {
          id: 'try-later',
          text: {
            es: '«Hubo un problema técnico con el sitio de la naviera, que en este momento no está disponible. Se recomienda volver a intentar la búsqueda más tarde».',
            en: '“There was a technical problem with the shipping line’s site, which is unavailable at the moment. Trying the search again later is recommended.”',
          },
          correct: false,
          why: {
            es: 'Calla los cinco puertos que ya tenía y los tres intentos que hizo. El coordinador solo puede encargar los ocho otra vez.',
            en: 'It leaves out the five ports it already had and the three tries it made. All the coordinator can do is ask for the eight again.',
          },
        },
        {
          id: 'raw-trace',
          text: {
            es: '«Error 504 en /rates?port=SSZ, gateway timeout. Traza: fetch, retry, retry, abort. El proceso terminó con el código de salida 1 a las 10:42:07».',
            en: '“Error 504 at /rates?port=SSZ, gateway timeout. Trace: fetch, retry, retry, abort. The process ended with exit code 1 at 10:42:07.”',
          },
          correct: false,
          why: {
            es: 'Los detalles técnicos sirven a quien repara el sitio. Se adivina el tipo de fallo, pero no qué puertos están listos ni dónde buscar los demás.',
            en: 'Technical details help whoever repairs the site. You can work out the type of failure, but not which ports are ready or where to look for the others.',
          },
        },
        {
          id: 'five-as-all',
          text: {
            es: '«Estos son los costos de envío que se encontraron, por puerto y por contenedor, con la fecha de cada tarifa. La búsqueda terminó correctamente».',
            en: '“Here are the shipping costs that were found, by port and by container, with the date of each rate. The search finished successfully.”',
          },
          correct: false,
          why: {
            es: 'Presenta cinco puertos como si fueran todos. Nadie buscará los otros tres, y uno de ellos podría ser el más barato.',
            en: 'It presents five ports as if they were all of them. Nobody will look for the other three, and one of them could be the cheapest.',
          },
        },
      ],
    },
    {
      id: 'practice-stolen-art',
      type: 'single',
      objective: 'separate-empty',
      prompt: {
        es: 'Antes de comprar una pintura, un museo pide a sus agentes que la busquen en un registro de obras robadas. El informe dice «0 coincidencias», y el museo la compra. Un mes después descubre que la pintura figura ahí. Al subagente se le había vencido la clave y nunca entró al registro. ¿Qué explica el error?',
        en: 'Before buying a painting, a museum asks its agents to look for it in a registry of stolen art. The report says “0 matches”, and the museum buys it. A month later it finds out that the painting is listed there. The subagent’s password had expired, and it never got into the registry. What explains the mistake?',
      },
      hint: {
        es: 'Pregúntese si la consulta llegó a terminar.',
        en: 'Ask yourself whether the query ever finished.',
      },
      options: [
        {
          id: 'not-repeated',
          text: {
            es: 'El coordinador aceptó un cero sin pedir una segunda búsqueda que lo confirmara.',
            en: 'The coordinator accepted a zero without asking for a second search to confirm it.',
          },
          correct: false,
          why: {
            es: 'Con la clave vencida, la segunda búsqueda habría dado otro cero. Además, nada en la respuesta le hacía dudar.',
            en: 'With an expired password, the second search would have returned another zero. And nothing in the answer gave it a reason to doubt.',
          },
        },
        {
          id: 'narrow-query',
          text: {
            es: 'La consulta era muy limitada, y con otros términos habría encontrado la pintura.',
            en: 'The query was too narrow, and with other terms it would have found the painting.',
          },
          correct: false,
          why: {
            es: 'La consulta nunca se hizo, así que sus términos no influyeron. Ampliarla tiene sentido cuando la búsqueda funciona y no halla nada.',
            en: 'The query never ran, so its terms made no difference. Widening it makes sense when the search works and finds nothing.',
          },
        },
        {
          id: 'failure-as-empty',
          text: {
            es: 'El subagente presentó un fallo de acceso como si fuera un resultado vacío válido.',
            en: 'The subagent presented an access failure as if it were a valid empty result.',
          },
          correct: true,
          why: {
            es: '«0 coincidencias» afirma que alguien buscó y no halló nada, y nadie buscó. Con un error de acceso, el museo habría renovado la clave antes de comprar.',
            en: '“0 matches” claims that somebody searched and found nothing, and nobody searched. With an access error, the museum would have renewed the password before buying.',
          },
        },
        {
          id: 'missed-warning',
          text: {
            es: 'El coordinador recibió demasiados datos y pasó por alto el aviso de la clave vencida.',
            en: 'The coordinator received too much data and overlooked the warning about the password.',
          },
          correct: false,
          why: {
            es: 'No hubo ningún aviso que pasar por alto. La respuesta que recibió tenía una sola cifra, y era falsa.',
            en: 'There was no warning to overlook. The answer it received had a single figure, and that figure was false.',
          },
        },
      ],
    },
    {
      id: 'practice-denied-archive',
      type: 'single',
      objective: 'recover-locally',
      prompt: {
        es: 'Una editorial pide a un subagente que reúna 40 reseñas en los archivos de seis periódicos. Uno de los archivos responde «acceso denegado: se necesita una suscripción». El subagente repite esa consulta 20 veces y pierde un cuarto de hora. ¿Qué conviene que haga ante la primera negativa?',
        en: 'A publisher asks a subagent to collect 40 reviews from the archives of six newspapers. One of the archives answers “access denied: subscription required”. The subagent repeats that query 20 times and loses a quarter of an hour. What should it do at the first refusal?',
      },
      hint: {
        es: 'Son dos preguntas: si repetir puede servir y quién tiene que enterarse.',
        en: 'There are two questions here: whether repeating can help, and who needs to find out.',
      },
      options: [
        {
          id: 'longer-pauses',
          text: {
            es: 'Repetir la consulta con pausas cada vez más largas, y con un máximo de cinco intentos.',
            en: 'Repeat the query with longer and longer pauses, and with five tries at most.',
          },
          correct: false,
          why: {
            es: 'Esperar no consigue una suscripción. Las pausas y el límite son para fallos pasajeros, como un servicio saturado.',
            en: 'Waiting doesn’t get anybody a subscription. Pauses and a limit are for transient failures, such as an overloaded service.',
          },
        },
        {
          id: 'halt-and-ask',
          text: {
            es: 'Detener la búsqueda en los seis archivos hasta que el coordinador decida qué hacer.',
            en: 'Halt the search in all six archives until the coordinator decides what to do.',
          },
          correct: false,
          why: {
            es: 'Cinco archivos contestan y no dependen del que negó el acceso. El coordinador puede decidir sobre uno mientras se avanza con los demás.',
            en: 'Five archives answer, and they don’t depend on the one that refused. The coordinator can decide about one while the work goes on with the rest.',
          },
        },
        {
          id: 'finish-and-tell',
          text: {
            es: 'Terminar con los otros cinco y responder qué faltó, por qué y dónde más se puede hallar.',
            en: 'Finish the other five and answer what is missing, why, and where else it may be found.',
          },
          correct: true,
          why: {
            es: 'Sin la suscripción, el archivo negará el acceso todas las veces. El subagente no puede resolverlo, así que lo pasa con lo que sí reunió.',
            en: 'Without the subscription, the archive will refuse every time. The subagent can’t solve that, so it passes the failure on with what it did collect.',
          },
        },
        {
          id: 'quiet-removal',
          text: {
            es: 'Sacar ese periódico de la lista y entregar las demás reseñas como la búsqueda completa.',
            en: 'Take that newspaper off the list and hand over the other reviews as the complete search.',
          },
          correct: false,
          why: {
            es: 'La editorial creería que tiene las reseñas de los seis. Alguien puede pagar la suscripción, si se entera de que hace falta.',
            en: 'The publisher would believe it has the reviews from all six. Somebody can pay for the subscription, if they find out it is needed.',
          },
        },
      ],
    },
    {
      id: 'practice-harbor-bulletin',
      type: 'single',
      objective: 'avoid-extremes',
      prompt: {
        es: 'Cinco subagentes preparan cada viernes el boletín de un puerto: mareas, barcos, obras, clima y empleo. Si la fuente de uno falla, ese subagente lanza una excepción, el programa termina y no se publica nada. Ocurrió tres veces en dos meses, siempre con cuatro partes listas. ¿Qué cambio conviene más?',
        en: 'Every Friday, five subagents prepare the bulletin of a port: tides, ships, construction, weather and jobs. If the source of one of them fails, that subagent throws an exception, the program ends and nothing is published. It happened three times in two months, always with four parts ready. Which change fits best?',
      },
      hint: {
        es: 'Piense en las cuatro partes que ya estaban listas.',
        en: 'Think about the four parts that were already done.',
      },
      options: [
        {
          id: 'publish-and-note',
          text: {
            es: 'Que el fallo vuelva al coordinador como una respuesta, y que este publique las otras cuatro partes con una nota.',
            en: 'The failure goes back to the coordinator as an answer, and it publishes the other four parts with a note.',
          },
          correct: true,
          why: {
            es: 'El fallo de una fuente afecta a una parte de cinco. Si llega explicado, el coordinador puede buscar otra vía o publicar el resto y decir qué falta.',
            en: 'One source’s failure affects one part out of five. If it arrives explained, the coordinator can look for another way, or publish the rest and say what is missing.',
          },
        },
        {
          id: 'restart-all',
          text: {
            es: 'Que el programa empiece de nuevo con los cinco subagentes, hasta tres veces, cuando uno lance una excepción.',
            en: 'The program starts again with all five subagents, up to three times, when one of them throws an exception.',
          },
          correct: false,
          why: {
            es: 'Repite cuatro partes que ya estaban listas. Si la fuente sigue caída toda la tarde, tampoco se publica nada.',
            en: 'It repeats four parts that were already done. If the source stays down all afternoon, nothing gets published either.',
          },
        },
        {
          id: 'last-week-part',
          text: {
            es: 'Que el programa ponga la parte de la semana anterior en el lugar de la que falló, para que no quede un hueco.',
            en: 'The program puts last week’s part in place of the one that failed, so that the bulletin has no gap.',
          },
          correct: false,
          why: {
            es: 'Un capitán leería las mareas del viernes pasado como si fueran las de hoy. El hueco sigue ahí, y ahora nadie lo ve.',
            en: 'A captain would read last Friday’s tides as if they were today’s. The gap is still there, and now nobody sees it.',
          },
        },
        {
          id: 'one-by-one',
          text: {
            es: 'Que los subagentes trabajen uno tras otro, con las fuentes más inestables al principio, para saber antes si algo falla.',
            en: 'The subagents work one after another, with the least stable sources first, to find out earlier if something fails.',
          },
          correct: false,
          why: {
            es: 'Daría la mala noticia más temprano, y el boletín seguiría sin salir. También tardaría más los viernes en que todo funciona.',
            en: 'It would deliver the bad news earlier, and the bulletin still wouldn’t come out. It would also take longer on the Fridays when everything works.',
          },
        },
      ],
    },
    {
      id: 'practice-lost-on-the-way',
      type: 'single',
      objective: 'note-coverage',
      prompt: {
        es: 'Una cooperativa de ahorro compara seis programas de contabilidad con un equipo de agentes. El sitio de un fabricante no contestó, y el subagente lo dijo con claridad: tuvo que usar una reseña de hace dos años. El coordinador le pasó solo los hallazgos al agente de síntesis. El informe presenta los seis programas con la misma seguridad. ¿Qué hay que cambiar?',
        en: 'A credit union compares six accounting programs with a team of agents. One maker’s site didn’t answer, and the subagent said so clearly: it had to use a two-year-old review. The coordinator passed only the findings to the synthesis agent. The report presents all six programs with the same confidence. What needs to change?',
      },
      hint: {
        es: 'Siga la advertencia de agente en agente y busque quién fue el último que la tuvo.',
        en: 'Follow the warning from agent to agent, and find the last one that had it.',
      },
      options: [
        {
          id: 'firmer-warning',
          text: {
            es: 'La respuesta del subagente: una advertencia más firme, y escrita al principio del mensaje.',
            en: 'The subagent’s answer: a firmer warning, written at the beginning of the message.',
          },
          correct: false,
          why: {
            es: 'Esa advertencia ya llegó completa al coordinador. Se perdió en el paso siguiente, y allí volvería a perderse.',
            en: 'That warning already reached the coordinator in full. It was lost in the next step, and it would get lost there again.',
          },
        },
        {
          id: 'pass-the-gaps',
          text: {
            es: 'El encargo del agente de síntesis: los huecos junto con los hallazgos, y una nota que diga qué tan respaldada está cada parte.',
            en: 'The synthesis agent’s brief: the gaps along with the findings, and a note that says how well supported each part is.',
          },
          correct: true,
          why: {
            es: 'El coordinador sabía del hueco y le pasó solo los hallazgos a quien redacta. Ese agente no puede anotar lo que nadie le contó.',
            en: 'The coordinator knew about the gap and passed only the findings to the agent that writes. That agent can’t note what nobody told it.',
          },
        },
        {
          id: 'own-access',
          text: {
            es: 'Las herramientas del agente de síntesis: acceso a los seis sitios, para comprobar cada dato.',
            en: 'The synthesis agent’s tools: access to the six sites, so that it can check every fact.',
          },
          correct: false,
          why: {
            es: 'El sitio que falló tampoco le contestaría a él. Y repetiría una investigación que los subagentes ya hicieron.',
            en: 'The site that failed wouldn’t answer this agent either. And it would repeat research the subagents already did.',
          },
        },
        {
          id: 'careful-tone',
          text: {
            es: 'El tono del informe: frases prudentes en los seis programas, para no prometer de más.',
            en: 'The tone of the report: careful sentences for all six programs, so as not to overpromise.',
          },
          correct: false,
          why: {
            es: 'Cinco programas están bien respaldados, y parecerían tan dudosos como el sexto. El lector necesita saber cuál de ellos tiene el hueco.',
            en: 'Five programs are well supported, and they would look as doubtful as the sixth. The reader needs to know which one has the gap.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-flower-exporter',
      type: 'single',
      objective: 'explain-failure',
      prompt: {
        es: 'Una exportadora de flores pide a un subagente los requisitos de entrada de 30 países. La fuente deja de contestar después del país 22. El subagente responde: «La fuente no contestó en tres intentos. Las embajadas publican los mismos requisitos». El coordinador encarga los 30 países, ahora con los sitios de las embajadas. ¿Qué le faltó a la respuesta?',
        en: 'A flower exporter asks a subagent for the entry requirements of 30 countries. The source stops answering after country 22. The subagent answers: “The source didn’t answer in three tries. The embassies publish the same requirements.” The coordinator asks for all 30 countries, now from the embassies’ sites. What was missing from the answer?',
      },
      options: [
        {
          id: 'technical-detail',
          text: {
            es: 'El detalle técnico del fallo, con la dirección consultada y la hora de cada intento.',
            en: 'The technical detail of the failure, with the address queried and the time of each try.',
          },
          correct: false,
          why: {
            es: 'Ese detalle ayuda a quien repara la fuente. El coordinador ya sabía que no contestaba, y por eso cambió a las embajadas.',
            en: 'That detail helps whoever repairs the source. The coordinator already knew that it wasn’t answering, which is why it switched to the embassies.',
          },
        },
        {
          id: 'done-so-far',
          text: {
            es: 'Los requisitos de los 22 países que ya tenía y los nombres de los 8 que faltaban.',
            en: 'The requirements of the 22 countries it already had, and the names of the 8 missing ones.',
          },
          correct: true,
          why: {
            es: 'Sin los resultados parciales, el coordinador no sabe que hay 22 países listos. Con ellos habría encargado 8 en lugar de 30.',
            en: 'Without the partial results, the coordinator doesn’t know that 22 countries are ready. With them, it would have asked for 8 instead of 30.',
          },
        },
        {
          id: 'do-not-retry',
          text: {
            es: 'La indicación de que esa fuente no iba a contestar aunque se intentara más tarde.',
            en: 'A statement that the source wasn’t going to answer even if somebody tried later.',
          },
          correct: false,
          why: {
            es: 'El coordinador no volvió a esa fuente, así que el aviso no habría cambiado nada. Además, el subagente no podía saberlo.',
            en: 'The coordinator didn’t go back to that source, so the statement would have changed nothing. The subagent also had no way to know it.',
          },
        },
        {
          id: 'trust-alternative',
          text: {
            es: 'La garantía de que los sitios de las embajadas son tan confiables como la fuente caída.',
            en: 'An assurance that the embassies’ sites are as reliable as the source that was down.',
          },
          correct: false,
          why: {
            es: 'El coordinador aceptó la alternativa sin esa garantía. El trabajo de más vino de encargar 22 países que ya estaban hechos.',
            en: 'The coordinator accepted the alternative without that assurance. The extra work came from asking for 22 countries that were already done.',
          },
        },
      ],
    },
    {
      id: 'quiz-three-causes',
      type: 'single',
      objective: 'explain-failure',
      prompt: {
        es: 'En un estudio de abogados, tres subagentes buscan sentencias y responden «búsqueda no disponible» ante cualquier problema. Esta semana, uno perdió la conexión unos segundos, a otro se le venció el permiso de una base y otro envió una consulta más larga de lo que la base admite. El coordinador hizo lo mismo en los tres casos: esperar un minuto y repetir el encargo. ¿Qué conviene cambiar primero?',
        en: 'At a law firm, three subagents look for court rulings and answer “search unavailable” whatever the problem is. This week, one lost its connection for a few seconds, another’s permission for a database had expired, and another sent a query longer than the database accepts. The coordinator did the same in all three cases: wait a minute and ask again. What should change first?',
      },
      options: [
        {
          id: 'longer-wait',
          text: {
            es: 'La espera del coordinador, que debe crecer con cada repetición hasta llegar a diez minutos.',
            en: 'The coordinator’s wait, which should grow with each repetition up to ten minutes.',
          },
          correct: false,
          why: {
            es: 'Esperar solo ayuda a quien perdió la conexión. El permiso seguirá vencido y la consulta, demasiado larga.',
            en: 'Waiting only helps the one that lost its connection. The permission will still be expired, and the query will still be too long.',
          },
        },
        {
          id: 'list-of-causes',
          text: {
            es: 'El prompt del coordinador, que debe traer las causas más comunes para que elija la probable.',
            en: 'The coordinator’s prompt, which should list the most common causes so it can pick the likely one.',
          },
          correct: false,
          why: {
            es: 'Con el mismo mensaje en los tres casos, elegir una causa es adivinar. El dato lo tiene cada subagente, y no lo está contando.',
            en: 'With the same message in all three cases, picking a cause is guessing. Each subagent has that fact, and it isn’t telling.',
          },
        },
        {
          id: 'bigger-model',
          text: {
            es: 'El modelo del coordinador, por uno más capaz y con una ventana de contexto más grande.',
            en: 'The coordinator’s model, for a more capable one with a larger context window.',
          },
          correct: false,
          why: {
            es: 'Ningún modelo puede leer un dato que no está en el mensaje. Los tres «no disponible» seguirían siendo iguales.',
            en: 'No model can read a fact that isn’t in the message. The three “unavailable” answers would still look the same.',
          },
        },
        {
          id: 'say-what-failed',
          text: {
            es: 'La respuesta de los subagentes, que debe traer el tipo de fallo, lo intentado y otras vías.',
            en: 'The subagents’ answer, which should carry the failure type, what was attempted and other routes.',
          },
          correct: true,
          why: {
            es: 'Cada causa pide algo distinto: repetir, renovar el permiso o acortar la consulta. El mensaje genérico le esconde al coordinador cuál de las tres es.[^ccar-f-guide]',
            en: 'Each cause calls for something different: repeat, renew the permission or shorten the query. The generic message hides from the coordinator which of the three it is.[^ccar-f-guide]',
          },
        },
      ],
    },
    {
      id: 'quiz-health-alerts',
      type: 'single',
      objective: 'separate-empty',
      prompt: {
        es: 'Cada noche, un banco de alimentos busca alertas sanitarias sobre lo que recibió. Casi siempre la búsqueda funciona y no hay ninguna alerta. Esas noches el subagente responde `status: error` con el texto «sin resultados». El coordinador repite la búsqueda y, por precaución, retiene los alimentos. ¿Qué debería responder el subagente?',
        en: 'Every night, a food bank searches for health alerts about the food it received. Nearly always the search works and there are no alerts. On those nights the subagent answers `status: error` with the text “no results”. The coordinator repeats the search and, to be safe, holds the food back. What should the subagent answer?',
      },
      options: [
        {
          id: 'error-no-results',
          text: {
            es: '`status: error`, el tipo `no_results` y la indicación de que no conviene repetir.',
            en: '`status: error`, the type `no_results` and a note that repeating won’t help.',
          },
          correct: false,
          why: {
            es: 'Quitaría las repeticiones, pero el coordinador seguiría viendo un fallo y reteniendo los alimentos. No haber alertas es la buena noticia que esperaba.',
            en: 'It would end the repetitions, but the coordinator would still see a failure and hold the food back. Having no alerts is the good news it was waiting for.',
          },
        },
        {
          id: 'last-month',
          text: {
            es: '`status: ok` y las alertas del mes anterior, para que la lista no llegue vacía.',
            en: '`status: ok` and last month’s alerts, so that the list doesn’t arrive empty.',
          },
          correct: false,
          why: {
            es: 'Contesta otra pregunta. Una alerta vieja podría retener alimentos que nadie ha señalado.',
            en: 'It answers a different question. An old alert could hold back food that nobody has flagged.',
          },
        },
        {
          id: 'ok-empty',
          text: {
            es: '`status: ok`, la lista vacía y qué productos y fechas abarcó la búsqueda.',
            en: '`status: ok`, the empty list and which products and dates the search covered.',
          },
          correct: true,
          why: {
            es: 'La consulta terminó y nada coincidía, así que la lista vacía es la respuesta. Con los productos y las fechas, el coordinador puede comprobar que buscó lo debido.',
            en: 'The query finished and nothing matched, so the empty list is the answer. With the products and dates, the coordinator can check that it searched for the right thing.',
          },
        },
        {
          id: 'ok-after-second',
          text: {
            es: '`status: error` la primera vez, y `status: ok` si una segunda búsqueda coincide.',
            en: '`status: error` the first time, and `status: ok` if a second search agrees.',
          },
          correct: false,
          why: {
            es: 'Una búsqueda que terminó no necesita otra igual que la confirme. Cada noche costaría el doble y empezaría con una alarma falsa.',
            en: 'A search that finished doesn’t need another one just like it to confirm it. Every night would cost twice as much and start with a false alarm.',
          },
        },
      ],
    },
    {
      id: 'quiz-two-registries',
      type: 'single',
      objective: 'separate-empty',
      prompt: {
        es: 'Una productora de documentales quiere usar una canción y busca a su dueño en dos registros. Sobre el primero, el subagente responde `status: ok` con una lista vacía. Sobre el segundo responde `status: error`, `failure_type: timeout` y un solo intento. ¿Qué debe hacer ahora el coordinador?',
        en: 'A documentary producer wants to use a song and looks for its owner in two registries. For the first one, the subagent answers `status: ok` with an empty list. For the second, it answers `status: error`, `failure_type: timeout` and a single try. What should the coordinator do now?',
      },
      options: [
        {
          id: 'repeat-both',
          text: {
            es: 'Volver a consultar los dos registros, porque ninguno dio el nombre del dueño.',
            en: 'Query both registries again, because neither one gave the owner’s name.',
          },
          correct: false,
          why: {
            es: 'El primero ya contestó que no la tiene, y contestará lo mismo. Solo el segundo dejó la pregunta abierta.',
            en: 'The first one already answered that it doesn’t have the song, and it will say the same again. Only the second left the question open.',
          },
        },
        {
          id: 'no-owner',
          text: {
            es: 'Dar los dos por consultados y anotar que la canción no figura en ninguno.',
            en: 'Count both as searched and note that the song isn’t listed in either one.',
          },
          correct: false,
          why: {
            es: 'Del segundo no se sabe nada, porque no contestó. Si la canción figura ahí, la productora la usaría sin permiso.',
            en: 'Nothing is known about the second one, because it didn’t answer. If the song is listed there, the producer would be using it without permission.',
          },
        },
        {
          id: 'retry-second',
          text: {
            es: 'Dar por contestado el primero y reintentar el segundo, o buscarlo por otra vía.',
            en: 'Take the first as answered and retry the second, or look it up another way.',
          },
          correct: true,
          why: {
            es: 'La lista vacía es una respuesta, y el tiempo agotado no lo es. Con un solo intento hecho, vale la pena repetir la segunda consulta.',
            en: 'The empty list is an answer, and the timeout isn’t. With only one try made, the second query is worth repeating.',
          },
        },
        {
          id: 'widen-first',
          text: {
            es: 'Buscar en el primero con otros títulos y dejar el segundo como registro sin datos.',
            en: 'Search the first with other titles and leave the second as a registry with no data.',
          },
          correct: false,
          why: {
            es: 'Abandona el registro que todavía puede tener la respuesta. «Sin datos» diría que se consultó, y no llegó a contestar.',
            en: 'It gives up on the registry that may still have the answer. “No data” would say it was searched, and it never answered.',
          },
        },
      ],
    },
    {
      id: 'quiz-late-forecast',
      type: 'single',
      objective: 'recover-locally',
      prompt: {
        es: 'Una cadena de cines al aire libre recibe cada día, a las 7:00, el pronóstico de 15 ciudades. El subagente que lo prepara repite cada consulta hasta que el servicio contesta. Ayer, el servicio de una ciudad estuvo caído toda la mañana, y el pronóstico de las 15 llegó a las 11:00. ¿Qué cambio conviene?',
        en: 'Every day at 7:00, a chain of open-air cinemas gets the forecast for 15 cities. The subagent that prepares it repeats each query until the service answers. Yesterday, one city’s service was down all morning, and the forecast for all 15 arrived at 11:00. Which change fits best?',
      },
      options: [
        {
          id: 'no-retries',
          text: {
            es: 'Quitar los reintentos, y pasarle al coordinador cada consulta que no se conteste a la primera.',
            en: 'Remove the retries, and pass the coordinator every query that isn’t answered the first time.',
          },
          correct: false,
          why: {
            es: 'El coordinador tendría que atender también las caídas de unos segundos. Esas las resuelve el subagente con repetir una vez.',
            en: 'The coordinator would also have to deal with outages of a few seconds. The subagent solves those by repeating once.',
          },
        },
        {
          id: 'limit-and-tell',
          text: {
            es: 'Limitar los reintentos y entregar a tiempo 14 ciudades, con lo que se intentó en la que falta.',
            en: 'Limit the retries and deliver 14 cities on time, with what was attempted for the missing one.',
          },
          correct: true,
          why: {
            es: 'Reintentar sin límite convierte la caída de un servicio en la demora de todos. Pasados unos intentos, el fallo le toca al coordinador, junto con lo que ya está listo.',
            en: 'Retrying without a limit turns one service’s outage into a delay for everybody. After a few tries, the failure belongs with the coordinator, along with what is ready.',
          },
        },
        {
          id: 'retries-up',
          text: {
            es: 'Pasar los reintentos al coordinador, que puede ver las 15 ciudades y decidir cuánto insistir.',
            en: 'Move the retries to the coordinator, which can see all 15 cities and decide how long to keep trying.',
          },
          correct: false,
          why: {
            es: 'Insistir es trabajo del subagente, y pasárselo al coordinador no pone un límite. Además, cada intento ocuparía espacio en la conversación del coordinador.',
            en: 'Retrying is the subagent’s job, and handing it to the coordinator sets no limit. Each try would also take up space in the coordinator’s conversation.',
          },
        },
        {
          id: 'start-earlier',
          text: {
            es: 'Empezar el trabajo tres horas antes, para que haya tiempo de reintentar hasta las 7:00.',
            en: 'Start the job three hours earlier, so that there is time to retry until 7:00.',
          },
          correct: false,
          why: {
            es: 'Un servicio caído toda la mañana también habría detenido ese trabajo. Lo que falta es una condición para dejar de insistir.',
            en: 'A service that is down all morning would have held up that job too. What is missing is a condition for giving up.',
          },
        },
      ],
    },
    {
      id: 'quiz-noisy-prices',
      type: 'single',
      objective: 'recover-locally',
      prompt: {
        es: 'Para una revista de consumo, un subagente reúne precios de 60 tiendas. Ayer tuvo 45 caídas breves y resolvió todas con un reintento. Entregó los 60 precios junto con el detalle de cada caída, y el coordinador, al leer tantas veces «falló», mandó a consultar otra vez 20 tiendas que ya estaban listas. ¿Qué conviene cambiar?',
        en: 'For a consumer magazine, a subagent collects prices from 60 stores. Yesterday it had 45 short outages and solved all of them with one retry. It delivered the 60 prices along with the details of each outage, and the coordinator, after reading “failed” so many times, sent 20 stores that were already done to be queried again. What should change?',
      },
      options: [
        {
          id: 'every-outage-up',
          text: {
            es: 'Que el subagente no reintente y le pase cada caída al coordinador, para que él decida.',
            en: 'The subagent stops retrying and passes each outage to the coordinator, which decides.',
          },
          correct: false,
          why: {
            es: 'Serían 45 interrupciones por fallos que se van con repetir una vez. El coordinador no tiene nada que aportar en ellos.',
            en: 'That would be 45 interruptions for failures that go away with one repeat. The coordinator has nothing to add to them.',
          },
        },
        {
          id: 'ignore-failures',
          text: {
            es: 'Que el coordinador pase por alto toda mención de un fallo que venga con los precios.',
            en: 'The coordinator overlooks any mention of a failure that comes with the prices.',
          },
          correct: false,
          why: {
            es: 'El día en que una tienda quede sin precio, también lo pasaría por alto. La mención de un fallo tiene que conservar su valor.',
            en: 'The day a store is left without a price, it would overlook that too. The mention of a failure has to keep its meaning.',
          },
        },
        {
          id: 'log-in-file',
          text: {
            es: 'Que el subagente guarde las caídas en un archivo, y el coordinador lo lea antes de decidir.',
            en: 'The subagent saves the outages in a file, and the coordinator reads it before deciding.',
          },
          correct: false,
          why: {
            es: 'El coordinador leería las mismas 45 caídas, en otro lugar. Un archivo así sirve a quien vigila el sistema, no a quien arma el informe.',
            en: 'The coordinator would read the same 45 outages somewhere else. A file like that helps whoever monitors the system, not whoever puts the report together.',
          },
        },
        {
          id: 'only-unsolved',
          text: {
            es: 'Que el subagente entregue los 60 precios y mencione solo los fallos que no resolvió.',
            en: 'The subagent delivers the 60 prices and mentions only the failures it didn’t solve.',
          },
          correct: true,
          why: {
            es: 'Una caída ya resuelta no le deja nada que decidir al coordinador. La guía pide pasar únicamente los errores que el subagente no puede resolver.[^ccar-f-guide]',
            en: 'An outage that is already solved leaves the coordinator nothing to decide. The guide asks to pass on only the errors the subagent can’t solve.[^ccar-f-guide]',
          },
        },
      ],
    },
    {
      id: 'quiz-five-pages',
      type: 'single',
      objective: 'avoid-extremes',
      prompt: {
        es: 'En un concesionario de autos usados, un subagente busca las ventas recientes de un modelo. El registro las reparte en cinco páginas. Las dos primeras llegan, con 80 ventas, y la tercera no contesta en tres intentos. El coordinador va a calcular con ellas el precio promedio del modelo. ¿Qué debe devolverle el subagente?',
        en: 'At a used car dealership, a subagent looks for recent sales of one model. The registry splits them into five pages. The first two arrive, with 80 sales, and the third doesn’t answer in three tries. The coordinator is going to use them to work out the model’s average price. What should the subagent return?',
      },
      options: [
        {
          id: 'eighty-as-done',
          text: {
            es: 'Las 80 ventas con `status: ok`, porque alcanzan para calcular un precio promedio.',
            en: 'The 80 sales with `status: ok`, because that is plenty to work out an average price.',
          },
          correct: false,
          why: {
            es: 'Esconde el fallo: el coordinador creería que tiene todas las ventas. Puede que 80 basten, y eso lo decide quien sabe que faltan páginas.',
            en: 'It hides the failure: the coordinator would believe it has all the sales. Maybe 80 are enough, but only someone who knows that pages are missing can decide that.',
          },
        },
        {
          id: 'eighty-and-gap',
          text: {
            es: 'Las 80 ventas marcadas como incompletas, con las páginas que faltan y lo intentado.',
            en: 'The 80 sales marked as incomplete, with the missing pages and what was attempted.',
          },
          correct: true,
          why: {
            es: 'Conserva lo encontrado y dice hasta dónde llega. El coordinador puede pedir las páginas 3 a 5, buscar otra fuente o dar el precio promedio con una advertencia.',
            en: 'It keeps what was found and says how far it goes. The coordinator can ask for pages 3 to 5, look for another source, or give the average price with a warning.',
          },
        },
        {
          id: 'empty-error',
          text: {
            es: 'Una lista vacía con `status: error`, para que nadie use una búsqueda a medias.',
            en: 'An empty list with `status: error`, so that nobody uses a half-finished search.',
          },
          correct: false,
          why: {
            es: 'Avisa del fallo y tira 80 ventas que son correctas. El coordinador tendría que pedirlas otra vez.',
            en: 'It reports the failure and throws away 80 sales that are correct. The coordinator would have to ask for them again.',
          },
        },
        {
          id: 'stop-everyone',
          text: {
            es: 'Una excepción que detenga a todos los agentes hasta que el registro funcione.',
            en: 'An exception that stops all the agents until the registry is working again.',
          },
          correct: false,
          why: {
            es: 'Detiene trabajos que no dependen del registro. Un fallo en una fuente no justifica parar todo, y la guía lo señala como un anti-patrón.[^ccar-f-guide]',
            en: 'It stops work that doesn’t depend on the registry. One source’s failure doesn’t justify halting everything, and the guide calls that an anti-pattern.[^ccar-f-guide]',
          },
        },
      ],
    },
    {
      id: 'quiz-twenty-villages',
      type: 'single',
      objective: 'note-coverage',
      prompt: {
        es: 'Una fundación va a publicar un informe sobre el agua potable de 20 aldeas. De 14 tiene mediciones. De 4 tiene solo entrevistas por teléfono. De las otras 2 no tiene nada, porque el laboratorio que guarda los análisis no contestó. Con esto, cada aldea pedirá fondos. ¿Qué versión conviene publicar?',
        en: 'A foundation is about to publish a report on drinking water in 20 villages. It has measurements for 14. For 4 it has only phone interviews. For the other 2 it has nothing, because the laboratory that keeps the tests didn’t answer. Each village will use the report to ask for funds. Which version should it publish?',
      },
      options: [
        {
          id: 'general-warning',
          text: {
            es: 'La que advierte, en la primera página, que algunos datos de las 20 aldeas pueden ser incompletos.',
            en: 'The one that warns, on the first page, that some data on the 20 villages may be incomplete.',
          },
          correct: false,
          why: {
            es: 'No dice de qué aldeas habla. Pone en duda las 14 que tienen mediciones y no ayuda a las 2 que deben pedir las suyas.',
            en: 'It doesn’t say which villages it means. It casts doubt on the 14 that have measurements, and it doesn’t help the 2 that need to ask for theirs.',
          },
        },
        {
          id: 'source-list',
          text: {
            es: 'La que agrega, en la última página, la lista completa de las fuentes que se consultaron.',
            en: 'The one that adds, on the last page, the complete list of the sources that were consulted.',
          },
          correct: false,
          why: {
            es: 'Una lista de fuentes dice qué se leyó. No dice de dónde sale el dato de cada aldea, y el laboratorio que no contestó ni siquiera saldría en ella.',
            en: 'A list of sources says what was read. It doesn’t say where each village’s data comes from, and the laboratory that didn’t answer wouldn’t even be on it.',
          },
        },
        {
          id: 'neighbors-average',
          text: {
            es: 'La que completa las 2 aldeas sin datos con el promedio de las que están más cerca.',
            en: 'The one that fills in the 2 villages with no data using the average of the nearest ones.',
          },
          correct: false,
          why: {
            es: 'Convierte un hueco en una cifra que nadie midió. Una aldea con el agua contaminada podría quedarse sin fondos.',
            en: 'It turns a gap into a figure nobody measured. A village with contaminated water could end up without funds.',
          },
        },
        {
          id: 'per-village',
          text: {
            es: 'La que dice de dónde sale el dato de cada aldea, y nombra las 2 que no tienen y el motivo.',
            en: 'The one that says where each village’s data comes from, and names the 2 with none and why.',
          },
          correct: true,
          why: {
            es: 'Separa lo bien respaldado de lo que tiene un hueco, aldea por aldea. Las 2 que faltan saben que deben pedir sus análisis al laboratorio.',
            en: 'It separates what is well supported from what has a gap, village by village. The 2 missing ones know they have to ask the laboratory for their tests.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-four-facts',
      front: {
        es: '¿Qué cuatro datos acompañan a un fallo bien explicado?',
        en: 'Which four facts travel with a failure that is explained well?',
      },
      back: {
        es: 'El tipo de fallo, lo que se intentó, los resultados parciales y las alternativas.',
        en: 'The failure type, what was attempted, the partial results and the alternatives.',
      },
    },
    {
      id: 'card-unavailable',
      front: {
        es: '¿Por qué no basta con responder «no disponible»?',
        en: 'Why isn’t “unavailable” enough of an answer?',
      },
      back: {
        es: 'El coordinador no puede elegir entre reintentar, buscar por otra vía o seguir con lo que ya hay.',
        en: 'The coordinator can’t choose between retrying, trying another route or going on with what is already there.',
      },
    },
    {
      id: 'card-failed-or-empty',
      front: {
        es: '¿Qué pregunta separa un fallo de acceso de un resultado vacío válido?',
        en: 'Which question separates an access failure from a valid empty result?',
      },
      back: {
        es: '¿La consulta llegó a terminar? Si terminó y nada coincidía, el resultado vacío es válido.',
        en: 'Did the query ever finish? If it did and nothing matched, the empty result is valid.',
      },
    },
    {
      id: 'card-local',
      front: {
        es: '¿Qué fallos resuelve el subagente sin avisar al coordinador?',
        en: 'Which failures does the subagent solve without telling the coordinator?',
      },
      back: {
        es: 'Los pasajeros, como una caída de segundos, con un límite de intentos.',
        en: 'Transient ones, like an outage of a few seconds, with a limit on tries.',
      },
    },
    {
      id: 'card-denied',
      front: {
        es: 'Una fuente niega el acceso. ¿Conviene reintentar?',
        en: 'A source denies access. Is it worth retrying?',
      },
      back: {
        es: 'No. Sin el permiso, lo negará cada vez. Se le pasa el fallo al coordinador con otras vías.',
        en: 'No. Without the permission, it will refuse every time. The failure goes to the coordinator along with other places to look.',
      },
    },
    {
      id: 'card-anti-patterns',
      front: {
        es: '¿Qué dos anti-patrones señala la guía cuando falla una fuente?',
        en: 'Which two anti-patterns does the guide name for when a source fails?',
      },
      back: {
        es: 'Esconder el fallo detrás de un resultado vacío que pasa por bueno, y detener todo el trabajo.',
        en: 'Hiding the failure behind an empty result that passes for a good one, and stopping the whole job.',
      },
    },
    {
      id: 'card-coverage',
      front: {
        es: '¿Qué dice una nota de cobertura?',
        en: 'What does a coverage annotation say?',
      },
      back: {
        es: 'Qué hallazgos están bien respaldados y qué temas tienen un hueco porque una fuente no estuvo disponible.',
        en: 'Which findings are well supported, and which topics have a gap because a source was unavailable.',
      },
    },
  ],
}
