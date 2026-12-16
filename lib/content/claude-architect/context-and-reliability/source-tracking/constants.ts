import type { Lesson } from '@/lib/content/schema'

export const SOURCE_TRACKING: Lesson = {
  id: 'source-tracking',
  title: {
    es: 'Cada dato viaja con su fuente y su fecha',
    en: 'Every fact travels with its source and its date',
  },
  summary: {
    es: 'Revise un informe que nadie puede defender y siga sus datos hasta el paso en que perdieron la fuente. Al terminar sabrá qué pedir a cada agente para conservarla, cómo leer dos cifras distintas sobre lo mismo y cómo mostrarlas en el informe.',
    en: 'Check a report nobody can defend, and follow its facts back to the step where they lost their source. By the end you’ll know what to ask of each agent so the source is kept, how to read two different figures for the same thing, and how to show them in the report.',
  },
  minutes: 30,
  reviewed: '2026-12-16',
  objectives: [
    {
      id: 'keep-claim-source',
      text: {
        es: 'Encontrar el paso en que un sistema de agentes pierde las fuentes y decir qué debe entregar cada agente para conservarlas.',
        en: 'Find the step where a system of agents loses its sources, and say what each agent has to hand over to keep them.',
      },
      tasks: ['5.6'],
      sections: ['lost-in-the-summary', 'a-record-for-every-claim'],
    },
    {
      id: 'read-dates',
      text: {
        es: 'Distinguir un cambio en el tiempo de una contradicción, con la fecha de publicación y la de recolección.',
        en: 'Tell a change over time from a contradiction, using the publication date and the collection date.',
      },
      tasks: ['5.6'],
      sections: ['dates-come-first'],
    },
    {
      id: 'annotate-conflicts',
      text: {
        es: 'Elegir qué hace cada agente cuando dos fuentes creíbles no coinciden.',
        en: 'Choose what each agent does when two credible sources disagree.',
      },
      tasks: ['5.6'],
      sections: ['show-both-figures'],
    },
    {
      id: 'structure-report',
      text: {
        es: 'Organizar un informe que separe lo establecido de lo que está en discusión y use el formato que pide cada contenido.',
        en: 'Organize a report that keeps established findings apart from contested ones and gives each kind of content the format it needs.',
      },
      tasks: ['5.6'],
      sections: ['settled-and-contested'],
    },
  ],
  sections: [
    {
      id: 'lost-in-the-summary',
      title: {
        es: 'La fuente se pierde al resumir',
        en: 'The source gets lost in the summary',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Matías prepara informes para una cámara de hoteles. En la reunión de junio presentó este dato: «En 2025 llegaron 3.1 millones de turistas extranjeros». Una funcionaria del Ministerio de Economía levantó la mano. Su ministerio había publicado 2.4 millones. «¿De dónde sale su cifra?», preguntó. Matías buscó en el informe y no encontró ninguna fuente.',
            en: 'Matías writes reports for a hotel association. At the June meeting he presented this figure: “3.1 million foreign tourists arrived in 2025.” An official from the Ministry of Economy raised her hand. Her ministry had published 2.4 million. “Where does your number come from?” she asked. Matías searched the report and couldn’t find a single source.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El informe lo había escrito un sistema de agentes. Un [[coordinator|coordinador]] (coordinator) reparte el trabajo entre varios subagentes (subagents). Uno busca en la web y otro lee documentos. El tercero, el [[synthesis-agent|agente de síntesis]] (synthesis agent), junta los hallazgos y redacta.',
            en: 'A system of agents had written the report. A [[coordinator|coordinator]] (coordinador) divides the work among several subagents (subagentes). One searches the web and another reads documents. The third, the [[synthesis-agent|synthesis agent]] (agente de síntesis), combines the findings and writes.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El laboratorio trae cinco afirmaciones (claims) de ese informe y cuatro notas con lo que decían las fuentes. Lea primero las afirmaciones y piense cuáles firmaría. Después busque la nota que respalda o contradice cada una. Mire a quién cuenta cada fuente y de qué año son sus datos. Puede que alguna afirmación no esté en ninguna nota.',
            en: 'The lab has five claims (afirmaciones) from that report and four notes with what the sources said. Read the claims first and decide which ones you would sign. Then find the note that supports or contradicts each one. Look at who each source counts and what year its data is from. One of the claims may not be in any note.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'claim-checker',
            question: {
              es: 'Escriba un informe sobre el turismo extranjero con estas cuatro fuentes.',
              en: 'Write a report on foreign tourism from these four sources.',
            },
            passages: [
              {
                id: 'border-2025',
                title: {
                  es: 'Ministerio de Turismo, marzo 2026',
                  en: 'Ministry of Tourism, March 2026',
                },
                text: {
                  es: 'En 2025 entraron por la frontera 3.1 millones de turistas extranjeros, cifra preliminar. Incluye a quienes regresan el mismo día.',
                  en: 'In 2025, 3.1 million foreign tourists crossed the border, a preliminary figure. It includes people who go back the same day.',
                },
              },
              {
                id: 'lodging-2025',
                title: {
                  es: 'Ministerio de Economía, abril 2026',
                  en: 'Ministry of Economy, April 2026',
                },
                text: {
                  es: 'En 2025, los hoteles y las casas de alquiler alojaron al menos una noche a 2.4 millones de turistas extranjeros.',
                  en: 'In 2025, hotels and vacation rentals hosted 2.4 million foreign tourists for at least one night.',
                },
              },
              {
                id: 'spending',
                title: {
                  es: 'Encuesta de gasto, mayo 2026',
                  en: 'Spending survey, May 2026',
                },
                text: {
                  es: 'Cada turista extranjero gastó 640 dólares en promedio. Las entrevistas se hicieron en 2023.',
                  en: 'Each foreign tourist spent $640 on average. The interviews were done in 2023.',
                },
              },
              {
                id: 'border-2024',
                title: {
                  es: 'Ministerio de Turismo, marzo 2025',
                  en: 'Ministry of Tourism, March 2025',
                },
                text: {
                  es: 'En 2024 entraron por la frontera 2.8 millones de turistas extranjeros. Incluye a quienes regresan el mismo día.',
                  en: 'In 2024, 2.8 million foreign tourists crossed the border. It includes people who go back the same day.',
                },
              },
            ],
            claims: [
              {
                id: 'entries',
                text: {
                  es: 'En 2025 entraron por la frontera 3.1 millones de turistas extranjeros.',
                  en: 'In 2025, 3.1 million foreign tourists crossed the border.',
                },
                verdict: 'supported',
                passage: 'border-2025',
                why: {
                  es: 'Es la cifra del ministerio, que la llama preliminar. El informe dejó fuera esa palabra.',
                  en: 'It is the ministry’s figure, and the ministry calls it preliminary. The report left that word out.',
                },
              },
              {
                id: 'guests',
                text: {
                  es: 'Los hoteles y las casas de alquiler alojaron a 3.1 millones de turistas.',
                  en: 'Hotels and vacation rentals hosted 3.1 million tourists.',
                },
                verdict: 'contradicted',
                passage: 'lodging-2025',
                why: {
                  es: 'Alojaron a 2.4 millones. Los 3.1 son entradas por la frontera, y hay quien regresa el mismo día.',
                  en: 'They hosted 2.4 million. The 3.1 million crossed the border, and some of them went back the same day.',
                },
              },
              {
                id: 'year-before',
                text: {
                  es: 'Un año antes, el conteo en la frontera dio 2.8 millones.',
                  en: 'A year earlier, the border count was 2.8 million.',
                },
                verdict: 'supported',
                passage: 'border-2024',
                why: {
                  es: 'El mismo ministerio contó igual en 2024 y en 2025. Las dos cifras valen, cada una para su año.',
                  en: 'The same ministry counted the same way in 2024 and 2025. Both figures hold, each for its own year.',
                },
              },
              {
                id: 'spending-year',
                text: {
                  es: 'El gasto promedio de 640 dólares se midió en 2025.',
                  en: 'The average spending of $640 was measured in 2025.',
                },
                verdict: 'contradicted',
                passage: 'spending',
                why: {
                  es: 'Las entrevistas son de 2023. La encuesta se publicó tres años después.',
                  en: 'The interviews are from 2023. The survey came out three years later.',
                },
              },
              {
                id: 'cruises',
                text: {
                  es: 'Cuatro de cada diez turistas llegaron en crucero.',
                  en: 'Four out of ten tourists arrived on a cruise ship.',
                },
                verdict: 'not-found',
                why: {
                  es: 'Ninguna nota habla de cruceros. La cifra suena precisa y nadie sabe de dónde salió.',
                  en: 'No note mentions cruise ships. The figure sounds precise, and nobody knows where it came from.',
                },
              },
            ],
            finding: {
              es: 'Una cifra cambió de significado, otra cambió de año y una no tiene fuente. El informe las presenta con la misma seguridad que las correctas.',
              en: 'One figure changed its meaning, another changed its year, and one has no source. The report states them as confidently as the right ones.',
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Para revisar cinco afirmaciones, usted tuvo que volver a las fuentes. El subagente que leyó los documentos ya había pasado por ahí. Vio las dos cifras de 2025, quién publicó cada una y a quién contaba. Después le respondió al coordinador con un resumen: «El turismo extranjero creció y llegó a 3.1 millones».',
            en: 'To check five claims, you had to go back to the sources. The subagent that read the documents had already been there. It saw both figures for 2025, who published each one and who each one counted. Then it answered the coordinator with a summary: “Foreign tourism grew and reached 3.1 million.”',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'De todo lo que hace un subagente, el coordinador recibe solo el mensaje final.[^sdk-subagents] Las fuentes, las fechas y los 2.4 millones no estaban en ese mensaje, así que ningún otro agente supo de ellos. El informe perdió la [[provenance|procedencia]] (provenance) de sus datos: de dónde salió cada uno, de cuándo es y cómo se obtuvo.',
            en: 'Out of everything a subagent does, the coordinator receives only the final message.[^sdk-subagents] The sources, the dates and the 2.4 million weren’t in that message, so no other agent knew about them. The report lost the [[provenance|provenance]] (procedencia) of its facts: where each one came from, when it dates from and how it was obtained.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'A esa altura, pedirle al agente de síntesis que «agregue las fuentes» ya no sirve. Nunca las recibió, y puede inventar una que suene bien. El sistema de investigación de Anthropic sí agrega las citas en un último paso, pero el agente que las pone recibe los documentos además del informe.[^eng-multi-agent-research]',
            en: 'By then, asking the synthesis agent to “add the sources” is no help. It never received them, and it may make up one that sounds right. Anthropic’s research system does add citations in a last step, but the agent in charge of them receives the documents as well as the report.[^eng-multi-agent-research]',
          },
        },
      ],
    },
    {
      id: 'a-record-for-every-claim',
      title: {
        es: 'Cada afirmación lleva su ficha',
        en: 'Every claim carries its record',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Matías cambió el encargo de cada subagente, es decir, las instrucciones que recibe. Donde pedía un resumen, ahora pide una [[claim-source-mapping|ficha de afirmación y fuente]] (claim-source mapping) por cada hallazgo: un registro que une la afirmación con su fuente.[^ccar-f-guide] Las líneas marcadas son lo que el resumen había perdido.',
            en: 'Matías changed the brief of each subagent, meaning the instructions it receives. Where he used to ask for a summary, he now asks for a [[claim-source-mapping|claim-source mapping]] (ficha de afirmación y fuente) for each finding: a record that ties the claim to its source.[^ccar-f-guide] The highlighted lines are what the summary had lost.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'Una ficha del subagente que lee documentos',
            en: 'A record from the subagent that reads documents',
          },
          code: {
            es: `{
  "claim": "En 2025 entraron 3.1 millones de turistas extranjeros",
  "value": 3100000,
  "document": "Ministerio de Turismo, Anuario 2025, p. 14",
  "url": "https://turismo.example/anuario-2025.pdf",
  "excerpt": "3.1 millones de turistas, cifra preliminar",
  "published": "2026-03-12",
  "collected": "2025",
  "method": "Entradas por la frontera, también las de un día"
}`,
            en: `{
  "claim": "3.1 million foreign tourists arrived in 2025",
  "value": 3100000,
  "document": "Ministry of Tourism, Yearbook 2025, p. 14",
  "url": "https://tourism.example/yearbook-2025.pdf",
  "excerpt": "3.1 million tourists, a preliminary figure",
  "published": "2026-03-12",
  "collected": "2025",
  "method": "Border crossings, including same-day visits"
}`,
          },
          highlight: [4, 5, 6, 7, 8, 9],
        },
        {
          kind: 'text',
          body: {
            es: 'Los nombres de los campos los eligió Matías, y los de su sistema pueden ser otros. Con `document`, `url` y `excerpt`, una persona abre la fuente y encuentra la frase. `published` dice cuándo salió el documento y `collected`, cuándo se recogieron los datos. `method` dice cómo se contó.',
            en: 'Matías chose the names of the fields, and yours can be different. With `document`, `url` and `excerpt`, a person can open the source and find the sentence. `published` says when the document came out, and `collected` says when the data was gathered. `method` says how the counting was done.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Tres pasos en que la ficha se puede perder',
            en: 'Three steps where the record can get lost',
          },
          columns: [
            { es: 'Paso', en: 'Step' },
            { es: 'Cómo se pierde', en: 'How it gets lost' },
            { es: 'Qué pedir', en: 'What to ask for' },
          ],
          rows: [
            [
              { es: 'El subagente responde', en: 'The subagent answers' },
              {
                es: 'Devuelve un párrafo sin fuentes',
                en: 'It returns a paragraph with no sources',
              },
              {
                es: 'Una ficha por afirmación',
                en: 'One record per claim',
              },
            ],
            [
              {
                es: 'El coordinador le pasa los hallazgos al agente de síntesis',
                en: 'The coordinator passes the findings to the synthesis agent',
              },
              {
                es: 'Los resume en el encargo, que es todo lo que le transmite[^sdk-subagents]',
                en: 'It summarizes them in the brief, which is all it passes on[^sdk-subagents]',
              },
              {
                es: 'Las fichas completas dentro del encargo',
                en: 'The complete records inside the brief',
              },
            ],
            [
              {
                es: 'El agente de síntesis redacta',
                en: 'The synthesis agent writes',
              },
              {
                es: 'Quita las fuentes para que el texto fluya',
                en: 'It drops the sources so the text reads smoothly',
              },
              {
                es: 'Cada dato con su fuente al lado',
                en: 'Every fact with its source beside it',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'El agente de síntesis también une fichas. Si la búsqueda web y los documentos traen la misma afirmación de dos fuentes, la escribe una vez y cita las dos. Si conserva una sola fuente, el lector pierde un respaldo. Y una afirmación sin ficha, como la de los cruceros, no entra en el informe.',
            en: 'The synthesis agent also merges records. If the web search and the documents bring the same claim from two sources, it writes the claim once and cites both. If it keeps only one source, the reader loses a piece of support. And a claim with no record, like the one about cruise ships, stays out of the report.',
          },
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'La ficha y la función de citas de la API',
            en: 'The record and the API’s citations feature',
          },
          body: {
            es: 'La guía del examen pide una ficha con la afirmación, la fuente, el fragmento y la fecha, y que cada agente la conserve.[^ccar-f-guide] La API tiene además una función de citas (citations), que une las afirmaciones de la respuesta con el lugar exacto de los documentos enviados en la solicitud. Una misma solicitud no puede activarla y pedir la ficha con un esquema JSON en `output_config.format`, porque la API la rechaza.[^api-citations]',
            en: 'The exam guide asks for a record with the claim, the source, the excerpt and the date, and for every agent to keep it.[^ccar-f-guide] The API also has a citations feature, which ties the claims in the answer to exact places in the documents sent with the request. One request can’t turn it on and also ask for the record with a JSON schema in `output_config.format`, because the API rejects it.[^api-citations]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-list-at-the-end',
            type: 'single',
            objective: 'keep-claim-source',
            prompt: {
              es: 'Una editorial pide a sus agentes un informe sobre hábitos de lectura. Al final viene una lista correcta de 18 documentos, pero ninguna frase dice de cuál salió. ¿Qué cambio lo resuelve?',
              en: 'A publisher asks its agents for a report on reading habits. It ends with an accurate list of 18 documents, but no sentence says which one it came from. Which change fixes that?',
            },
            options: [
              {
                id: 'tie-from-the-start',
                text: {
                  es: 'Que cada subagente una la afirmación con su fuente y que la síntesis las mantenga juntas.',
                  en: 'Have each subagent tie the claim to its source, and have the synthesis keep them together.',
                },
                correct: true,
                why: {
                  es: 'Falta el vínculo entre cada frase y su documento. Si nace con la afirmación y nadie lo quita, llega al informe.',
                  en: 'What is missing is the link between each sentence and its document. If it starts with the claim and nobody removes it, it reaches the report.',
                },
              },
              {
                id: 'better-list',
                text: {
                  es: 'Que el agente de síntesis ordene la lista por tema y agregue la URL de cada documento.',
                  en: 'Have the synthesis agent sort the list by topic and add the URL of each document.',
                },
                correct: false,
                why: {
                  es: 'El lector seguiría sin saber cuál de los 18 documentos respalda cada frase.',
                  en: 'The reader still wouldn’t know which of the 18 documents supports each sentence.',
                },
              },
              {
                id: 'guess-later',
                text: {
                  es: 'Que otro agente lea el informe final y anote la fuente más probable de cada frase.',
                  en: 'Have another agent read the finished report and note the most likely source beside each sentence.',
                },
                correct: false,
                why: {
                  es: 'Ese agente tendría que adivinar, porque el vínculo ya se perdió. Un paso final de citas necesita también los documentos.',
                  en: 'That agent would have to guess, because the link is already gone. A final citation step needs the documents too.',
                },
              },
              {
                id: 'longer-summaries',
                text: {
                  es: 'Que los subagentes escriban resúmenes más largos, con más contexto para el agente de síntesis.',
                  en: 'Have the subagents write longer summaries, with more context for the synthesis agent.',
                },
                correct: false,
                why: {
                  es: 'Un resumen largo también puede callar de dónde salió cada dato. Hace falta un campo para la fuente.',
                  en: 'A long summary can also leave out where each fact came from. It needs a field for the source.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'dates-come-first',
      title: {
        es: 'Dos cifras pueden diferir porque son de años distintos',
        en: 'Two figures may differ because they are from different years',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Un borrador anterior del informe traía esta advertencia: «El Ministerio de Turismo se contradice, porque informa 2.8 y 3.1 millones». La primera cifra es de 2024 y la segunda, de 2025. El turismo había crecido, pero los resúmenes de los subagentes no decían el año.',
            en: 'An earlier draft of the report carried this warning: “The Ministry of Tourism contradicts itself, because it reports 2.8 and 3.1 million.” The first figure is for 2024 and the second for 2025. Tourism had grown, but the subagents’ summaries didn’t give the year.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Por eso la ficha lleva dos fechas. La fecha de publicación (publication date) dice cuándo salió el documento. La [[collection-date|fecha de recolección]] (collection date), que en la ficha es `collected`, dice cuándo se recogieron los datos. La encuesta de gasto salió en mayo de 2026 con entrevistas de 2023. Quien vea solo la primera fecha creerá que los 640 dólares son un dato nuevo.',
            en: 'That is why the record carries two dates. The publication date (fecha de publicación) says when the document came out. The [[collection-date|collection date]] (fecha de recolección), which is `collected` in the record, says when the data was gathered. The spending survey came out in May 2026 with interviews from 2023. Anyone who reads only the first date will take the $640 for a new figure.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Cómo leer dos cifras distintas',
            en: 'How to read two different figures',
          },
          columns: [
            { es: 'En qué difieren', en: 'How they differ' },
            { es: 'Ejemplo', en: 'Example' },
            { es: 'Cómo se presentan', en: 'How to present them' },
          ],
          rows: [
            [
              { es: 'En el año', en: 'The year' },
              {
                es: '2.8 millones en 2024 y 3.1 en 2025, contados igual',
                en: '2.8 million in 2024 and 3.1 in 2025, counted the same way',
              },
              {
                es: 'Como un cambio en el tiempo, cada una con su año',
                en: 'As a change over time, each with its year',
              },
            ],
            [
              { es: 'En la manera de contar', en: 'The way of counting' },
              {
                es: '3.1 millones en la frontera y 2.4 en alojamientos, las dos de 2025',
                en: '3.1 million at the border and 2.4 in lodgings, both for 2025',
              },
              {
                es: 'Como un conflicto, cada una con su fuente y su método',
                en: 'As a conflict, each with its source and its method',
              },
            ],
            [
              {
                es: 'En algo que las fichas no explican',
                en: 'Something the records don’t explain',
              },
              {
                es: 'Dos encuestas del mismo año, con el mismo método y resultados distintos',
                en: 'Two surveys from the same year, with the same method and different results',
              },
              {
                es: 'Como un conflicto sin explicación, y el informe lo dice',
                en: 'As an unexplained conflict, and the report says so',
              },
            ],
            [
              {
                es: 'No se sabe, porque falta una fecha',
                en: 'Unknown, because a date is missing',
              },
              {
                es: '2.8 y 3.1 millones, sin año',
                en: '2.8 and 3.1 million, with no year',
              },
              {
                es: 'Antes hay que pedirle la fecha al subagente',
                en: 'Ask the subagent for the date first',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'La guía pide que las fechas sean parte de la salida estructurada (structured output) de cada subagente.[^ccar-f-guide] Matías las puso como campos obligatorios. Si un documento no dice cuándo se recogieron sus datos, la ficha lleva `null` en ese campo y el informe lo dice.',
            en: 'The guide asks for dates to be part of each subagent’s structured output (salida estructurada).[^ccar-f-guide] Matías made them required fields. If a document doesn’t say when its data was gathered, the record has `null` in that field and the report says so.',
          },
        },
      ],
    },
    {
      id: 'show-both-figures',
      title: {
        es: 'Si dos fuentes creíbles no coinciden, se muestran las dos',
        en: 'When two credible sources disagree, show both',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Quedan 3.1 y 2.4 millones, del mismo año y de dos ministerios. Sin otra instrucción, un agente puede quedarse con la cifra más reciente, con la más alta o con el promedio. Las dos primeras opciones borran una fuente creíble sin avisar. El promedio es peor: nadie contó 2.75 millones de turistas.',
            en: 'That leaves 3.1 and 2.4 million, for the same year, from two ministries. Without other instructions, an agent may go with the most recent figure, the highest one or the average. The first two erase a credible source without saying so. The average is worse: nobody counted 2.75 million tourists.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El subagente que analiza documentos termina su trabajo con las dos cifras y deja el [[conflict-annotation|conflicto anotado]] (annotated conflict).[^ccar-f-guide] No elige una ni se detiene a esperar una respuesta. Mire la línea que avisa del conflicto, los dos métodos y la nota del final. Para abreviar, aquí faltan `url` y `excerpt`, que en el sistema de Matías acompañan a cada cifra.',
            en: 'The subagent that analyzes documents finishes its work with both figures in it and leaves an [[conflict-annotation|annotated conflict]] (conflicto anotado).[^ccar-f-guide] It doesn’t choose one, and it doesn’t stop to wait for an answer. Look at the line that flags the conflict, the two methods and the note at the end. To keep it short, `url` and `excerpt` are left out here. In Matías’s system they go with each figure.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'Dos cifras de 2025 en una misma ficha',
            en: 'Two figures for 2025 in one record',
          },
          code: {
            es: `{
  "claim": "Turistas extranjeros en 2025",
  "conflict_detected": true,
  "values": [
    {
      "value": 3100000,
      "document": "Ministerio de Turismo, Anuario 2025",
      "published": "2026-03-12",
      "collected": "2025",
      "method": "Entradas por la frontera, también las de un día"
    },
    {
      "value": 2400000,
      "document": "Ministerio de Economía, Encuesta de alojamiento",
      "published": "2026-04-08",
      "collected": "2025",
      "method": "Huéspedes que pasaron al menos una noche"
    }
  ],
  "note": "Mismo año. Cada ministerio cuenta a personas distintas."
}`,
            en: `{
  "claim": "Foreign tourists in 2025",
  "conflict_detected": true,
  "values": [
    {
      "value": 3100000,
      "document": "Ministry of Tourism, Yearbook 2025",
      "published": "2026-03-12",
      "collected": "2025",
      "method": "Border crossings, including same-day visits"
    },
    {
      "value": 2400000,
      "document": "Ministry of Economy, Lodging survey",
      "published": "2026-04-08",
      "collected": "2025",
      "method": "Guests who stayed at least one night"
    }
  ],
  "note": "Same year. Each ministry counts different people."
}`,
          },
          highlight: [3, 10, 17, 20],
        },
        {
          kind: 'text',
          body: {
            es: 'El coordinador decide cómo tratar el conflicto antes de pasar los hallazgos al agente de síntesis.[^ccar-f-guide] Es quien conoce la pregunta completa y puede pedir otra búsqueda. Aquí la pregunta viene de unos hoteles, así que puso primero los 2.4 millones, porque esas personas durmieron en el país. Los 3.1 quedaron al lado, con su fuente y su método.',
            en: 'The coordinator decides how to treat the conflict before it passes the findings to the synthesis agent.[^ccar-f-guide] It is the one that knows the whole question and can ask for another search. Here the question comes from hotels, so it put the 2.4 million first, because those people slept in the country. The 3.1 million stayed beside it, with its source and its method.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-two-salaries',
            type: 'single',
            objective: 'annotate-conflicts',
            prompt: {
              es: 'Un subagente lee documentos sobre el salario de las enfermeras en 2025. Un sindicato informa 1,150 dólares al mes y una asociación de clínicas, 1,420. Las dos encuestas son serias. ¿Qué debe entregarle al coordinador?',
              en: 'A subagent reads documents about nurses’ pay in 2025. A union reports $1,150 a month and an association of clinics reports $1,420. Both surveys are sound. What should it hand to the coordinator?',
            },
            options: [
              {
                id: 'both-annotated',
                text: {
                  es: 'Los dos salarios, cada uno con su fuente y su método, y un aviso de que no coinciden.',
                  en: 'Both salaries, each with its source and its method, and a flag saying they don’t match.',
                },
                correct: true,
                why: {
                  es: 'El análisis queda completo y el desacuerdo, a la vista. Con eso, el coordinador puede decidir cómo tratarlo.',
                  en: 'The analysis is complete and the disagreement is in plain view. With that, the coordinator can decide how to treat it.',
                },
              },
              {
                id: 'larger-survey',
                text: {
                  es: 'El salario de la encuesta con más respuestas, con el motivo de la elección.',
                  en: 'The salary from the survey with more responses, with the reason it was chosen.',
                },
                correct: false,
                why: {
                  es: 'Deja fuera una fuente creíble, y el coordinador no puede sopesar una cifra que no recibe.',
                  en: 'It leaves out a credible source, and the coordinator can’t weigh a figure it never receives.',
                },
              },
              {
                id: 'middle-value',
                text: {
                  es: 'El promedio de los dos, 1,285 dólares, con las dos encuestas citadas como respaldo de la cifra.',
                  en: 'The average of the two, $1,285, with both surveys cited as support for the figure.',
                },
                correct: false,
                why: {
                  es: 'Ninguna encuesta encontró 1,285 dólares. Citarlas haría creer que las dos respaldan ese número.',
                  en: 'Neither survey found $1,285. Citing them would suggest that both support that number.',
                },
              },
              {
                id: 'stop-and-wait',
                text: {
                  es: 'Un aviso de que no puede terminar hasta que alguien confirme cuál de las dos es correcta.',
                  en: 'A message that it can’t finish until someone confirms which of the two is correct.',
                },
                correct: false,
                why: {
                  es: 'Que dos fuentes no coincidan es un hallazgo, y el análisis puede terminar con las dos cifras.',
                  en: 'Two sources that disagree are a finding, and the analysis can finish with both figures in it.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'settled-and-contested',
      title: {
        es: 'El informe separa lo establecido de lo que está en discusión',
        en: 'The report keeps established findings apart from contested ones',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'El informe de julio tiene secciones distintas para los [[established-finding|hallazgos establecidos]] (well-established findings) y los [[contested-finding|hallazgos en discusión]] (contested findings).[^ccar-f-guide] En la primera va lo que las fuentes respaldan y ninguna discute. En la segunda, aquello en que fuentes creíbles no coinciden.',
            en: 'The July report has separate sections for [[established-finding|well-established findings]] (hallazgos establecidos) and [[contested-finding|contested findings]] (hallazgos en discusión).[^ccar-f-guide] The first holds what the sources support and none of them disputes. The second holds what credible sources disagree on.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Después, el informe dice qué buscó el sistema y no encontró. Mire en qué sección quedó cada cifra y qué la acompaña.',
            en: 'Then the report says what the system looked for and didn’t find. Look at which section each figure is in and what goes with it.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'El comienzo del informe de julio',
            en: 'The beginning of the July report',
          },
          code: {
            es: `## Hallazgos establecidos
- En 2024 entraron 2.8 millones por la
  frontera, también los de un día.
  Ministerio de Turismo, marzo 2025
- En 2023 cada turista gastó en
  promedio 640 dólares.
  Encuesta de gasto, mayo 2026

## Hallazgos en discusión
- Turistas extranjeros en 2025:
  - 2.4 millones pasaron al menos una
    noche en hoteles o alquileres.
    Ministerio de Economía, abril 2026
  - 3.1 millones, cifra preliminar.
    Cuenta entradas por la frontera,
    también las de un día.
    Ministerio de Turismo, marzo 2026

## Sin datos
- Cruceros: ninguna fuente los cuenta.`,
            en: `## Well-established findings
- In 2024, 2.8 million crossed the
  border, same-day visitors included.
  Ministry of Tourism, March 2025
- In 2023, each tourist spent $640
  on average.
  Spending survey, May 2026

## Contested findings
- Foreign tourists in 2025:
  - 2.4 million stayed at least one
    night in hotels or rentals.
    Ministry of Economy, April 2026
  - 3.1 million, a preliminary figure.
    It counts border crossings,
    including same-day visits.
    Ministry of Tourism, March 2026

## No data
- Cruises: no source counts them.`,
          },
          highlight: [1, 9, 14, 15, 16],
        },
        {
          kind: 'text',
          body: {
            es: 'El Ministerio de Turismo llama preliminar a su cifra, y el informe conserva la palabra. Si dijera «confirmó 3.1 millones», le daría una seguridad que la fuente no le dio. También conserva cómo contó cada ministerio, es decir, el **contexto del método** (methodological context).',
            en: 'The Ministry of Tourism calls its figure preliminary, and the report keeps the word. If it said “confirmed 3.1 million”, it would make the figure sound more certain than the source did. It also keeps how each ministry counted, which is the **methodological context** (contexto del método).',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El resto del informe no usa un formato único. Los ingresos por turismo van en una tabla, porque los hoteles comparan años. La noticia de una aerolínea que abre una ruta va en prosa. Los requisitos técnicos del nuevo registro de huéspedes van en una lista. La guía da esa misma regla: datos financieros en tablas, noticias en prosa y hallazgos técnicos en listas.[^ccar-f-guide]',
            en: 'The rest of the report doesn’t use a single format. Tourism income goes in a table, because hotels compare years. The news about an airline opening a route goes in prose. The technical requirements of the new guest registration system go in a list. The guide gives the same rule: financial data in tables, news in prose and technical findings in lists.[^ccar-f-guide]',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Del síntoma al diseño',
            en: 'From the symptom to the design',
          },
          columns: [
            { es: 'Lo que se ve', en: 'What you see' },
            { es: 'La causa', en: 'The cause' },
            { es: 'Qué diseñar', en: 'What to design' },
          ],
          rows: [
            [
              {
                es: 'Hay cifras sin fuente',
                en: 'Some figures have no source',
              },
              {
                es: 'Un paso resumió los hallazgos sin sus fichas',
                en: 'A step summarized the findings without their records',
              },
              {
                es: 'Fichas desde el primer subagente, sin que nadie las resuma',
                en: 'Records from the first subagent on, and nobody summarizes them',
              },
            ],
            [
              {
                es: 'Dos años aparecen como una contradicción',
                en: 'Two years look like a contradiction',
              },
              {
                es: 'Las fichas no traen fechas',
                en: 'The records have no dates',
              },
              {
                es: 'Fecha de publicación y de recolección, obligatorias',
                en: 'Publication and collection dates, both required',
              },
            ],
            [
              {
                es: 'Una fuente creíble desaparece',
                en: 'A credible source disappears',
              },
              {
                es: 'Un agente eligió una cifra o sacó el promedio',
                en: 'An agent picked one figure or took the average',
              },
              {
                es: 'Las dos cifras anotadas, y el coordinador decide',
                en: 'Both figures annotated, and the coordinator decides',
              },
            ],
            [
              {
                es: 'El lector no sabe qué es firme',
                en: 'The reader can’t tell what is settled',
              },
              {
                es: 'Todo va en la misma lista y con el mismo tono',
                en: 'Everything is in one list, in one tone',
              },
              {
                es: 'Secciones separadas, con las palabras de cada fuente',
                en: 'Separate sections, with each source’s own words',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'En la reunión de julio, la misma funcionaria volvió a preguntar por la cifra. Matías abrió los hallazgos en discusión, leyó las dos con su fuente y explicó a quién contaba cada ministerio. Los hoteles hicieron sus planes con los 2.4 millones.',
            en: 'At the July meeting, the same official asked about the figure again. Matías opened the contested findings, read both numbers with their sources and explained who each ministry counted. The hotels based their plans on the 2.4 million.',
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'Cada subagente entrega fichas: la afirmación con su documento, su URL, el fragmento, las fechas y el método.',
      en: 'Each subagent hands over records: the claim with its document, its URL, the excerpt, the dates and the method.',
    },
    {
      es: 'El coordinador pasa las fichas completas. El agente de síntesis conserva las fuentes y, si dos fichas dicen lo mismo, las une y cita las dos.',
      en: 'The coordinator passes on the complete records. The synthesis agent keeps the sources and, if two records say the same thing, merges them and cites both.',
    },
    {
      es: 'Dos cifras de años distintos pueden mostrar un cambio. Sin la fecha de recolección, ese cambio parece una contradicción.',
      en: 'Two figures from different years may show a change. Without the collection date, that change looks like a contradiction.',
    },
    {
      es: 'Cuando dos fuentes creíbles no coinciden, el subagente entrega las dos cifras anotadas. El coordinador decide cómo tratarlas antes de la síntesis.',
      en: 'When two credible sources disagree, the subagent hands over both figures, annotated. The coordinator decides how to treat them before the synthesis.',
    },
    {
      es: 'El informe separa lo establecido de lo que está en discusión y conserva las palabras y el método de cada fuente.',
      en: 'The report keeps established findings apart from contested ones, and preserves each source’s own words and method.',
    },
    {
      es: 'Datos financieros en tablas, noticias en prosa y hallazgos técnicos en listas.',
      en: 'Financial data in tables, news in prose and technical findings in lists.',
    },
  ],
  terms: [
    {
      id: 'coordinator',
      term: { es: 'coordinador', en: 'coordinator' },
      definition: {
        es: 'Agente que reparte el trabajo entre subagentes, recibe sus resultados y decide el siguiente paso.',
        en: 'The agent that divides the work among subagents, receives their results and decides the next step.',
      },
    },
    {
      id: 'synthesis-agent',
      term: { es: 'agente de síntesis', en: 'synthesis agent' },
      definition: {
        es: 'Subagente que junta los hallazgos de los demás y redacta un solo texto.',
        en: 'The subagent that combines what the others found and writes a single text.',
      },
    },
    {
      id: 'provenance',
      term: { es: 'procedencia', en: 'provenance' },
      definition: {
        es: 'El origen de un dato: qué fuente lo da, de cuándo es y cómo se obtuvo.',
        en: 'The origin of a fact: which source gives it, when it dates from and how it was obtained.',
      },
    },
    {
      id: 'claim-source-mapping',
      term: {
        es: 'ficha de afirmación y fuente',
        en: 'claim-source mapping',
      },
      definition: {
        es: 'Registro con campos que une una afirmación con su documento, su URL, el fragmento que la respalda y sus fechas.',
        en: 'A record with fields that ties a claim to its document, its URL, the excerpt that supports it and its dates.',
      },
    },
    {
      id: 'collection-date',
      term: { es: 'fecha de recolección', en: 'collection date' },
      definition: {
        es: 'Cuándo se recogieron los datos de una fuente. El documento puede publicarse años después.',
        en: 'When the data in a source was gathered. The document may be published years later.',
      },
    },
    {
      id: 'conflict-annotation',
      term: { es: 'conflicto anotado', en: 'annotated conflict' },
      definition: {
        es: 'Dos valores que no coinciden, guardados juntos, cada uno con su fuente, su fecha y su método, y con un aviso del desacuerdo.',
        en: 'Two values that don’t match, kept together, each with its source, its date and its method, and with the disagreement flagged.',
      },
    },
    {
      id: 'established-finding',
      term: { es: 'hallazgo establecido', en: 'well-established finding' },
      definition: {
        es: 'Hallazgo que las fuentes respaldan y ninguna discute.',
        en: 'A finding that the sources support and none of them disputes.',
      },
    },
    {
      id: 'contested-finding',
      term: { es: 'hallazgo en discusión', en: 'contested finding' },
      definition: {
        es: 'Hallazgo sobre el que las fuentes creíbles no coinciden. El informe da lo que dice cada una.',
        en: 'A finding on which credible sources disagree. The report gives what each one says.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-first-loss',
      type: 'single',
      objective: 'keep-claim-source',
      prompt: {
        es: 'Una consultora estudia los alquileres de una ciudad. El subagente que busca en la web responde con dos párrafos bien escritos, que no nombran ninguna fuente. El informe final afirma que los alquileres subieron un 9% y no dice quién lo midió. ¿Qué se cambia primero?',
        en: 'A consulting firm studies rents in a city. The subagent that searches the web answers with two well-written paragraphs that name no source. The final report says rents went up 9% and doesn’t say who measured it. What should change first?',
      },
      hint: {
        es: 'Busque el primer paso en que el dato viaja sin su fuente.',
        en: 'Look for the first step where the fact travels without its source.',
      },
      options: [
        {
          id: 'subagent-brief',
          text: {
            es: 'El encargo de ese subagente, para que devuelva fichas con fuente, fragmento y fechas',
            en: 'That subagent’s brief, so it returns records with source, excerpt and dates',
          },
          correct: true,
          why: {
            es: 'La fuente se pierde ahí, en los dos párrafos. Los agentes que siguen pueden conservar lo que reciben, y esto no lo reciben.',
            en: 'The source is lost right there, in the two paragraphs. The agents that follow can keep what they receive, and they never receive this.',
          },
        },
        {
          id: 'synthesis-brief',
          text: {
            es: 'El encargo del agente de síntesis, para que escriba una fuente al lado de cada cifra del informe',
            en: 'The synthesis agent’s brief, so it writes a source beside every figure in the report',
          },
          correct: false,
          why: {
            es: 'Los párrafos le llegan sin fuentes, así que no tiene ninguna que escribir. La regla servirá cuando reciba fichas.',
            en: 'The paragraphs reach it with no sources, so it has none to write. The rule will help once it receives records.',
          },
        },
        {
          id: 'bigger-window',
          text: {
            es: 'El modelo del agente de síntesis, por uno con una ventana de contexto más grande',
            en: 'The synthesis agent’s model, to one with a bigger context window',
          },
          correct: false,
          why: {
            es: 'Dos párrafos caben en cualquier ventana. Más espacio no recupera un dato que nadie escribió.',
            en: 'Two paragraphs fit in any window. More room doesn’t bring back something nobody wrote down.',
          },
        },
        {
          id: 'more-searchers',
          text: {
            es: 'El número de subagentes que buscan en la web, para que varios encuentren la misma cifra',
            en: 'The number of subagents that search the web, so that several find the same figure',
          },
          correct: false,
          why: {
            es: 'Llegarían más párrafos sin fuente. Que tres agentes repitan un 9% no dice quién lo midió.',
            en: 'More paragraphs with no source would arrive. Three agents repeating 9% doesn’t say who measured it.',
          },
        },
      ],
    },
    {
      id: 'practice-merge-sources',
      type: 'single',
      objective: 'keep-claim-source',
      prompt: {
        es: 'Dos subagentes encuentran que el 64% de los hogares recicla vidrio. Uno lo leyó en un estudio universitario y el otro, en una encuesta municipal. El agente de síntesis borra la ficha repetida y cita solamente el estudio. ¿Qué regla conviene darle?',
        en: 'Two subagents find that 64% of homes recycle glass. One read it in a university study and the other in a city survey. The synthesis agent deletes the repeated record and cites only the study. Which rule should it get?',
      },
      hint: {
        es: 'Piense qué gana el lector cuando dos trabajos distintos llegan al mismo número.',
        en: 'Think about what the reader gains when two separate studies reach the same number.',
      },
      options: [
        {
          id: 'one-claim-two-sources',
          text: {
            es: 'Unir las dos fichas en una sola afirmación que cite el estudio y la encuesta',
            en: 'Merge the two records into one claim that cites the study and the survey',
          },
          correct: true,
          why: {
            es: 'El lector ve un hallazgo con dos respaldos. Unir fichas quita la frase repetida y conserva cada fuente.',
            en: 'The reader sees one finding with two sources behind it. Merging removes the repeated sentence and keeps every source.',
          },
        },
        {
          id: 'two-paragraphs',
          text: {
            es: 'Escribir la afirmación dos veces, en párrafos separados, cada una con su fuente',
            en: 'Write the claim twice, in separate paragraphs, each with its own source',
          },
          correct: false,
          why: {
            es: 'Parecerían dos hallazgos cuando es uno. Conserva las fuentes, pero el agente de síntesis no hizo su trabajo de juntar.',
            en: 'It would look like two findings when there is one. The sources are kept, but the synthesis agent didn’t do its job of combining.',
          },
        },
        {
          id: 'most-known-source',
          text: {
            es: 'Citar la fuente más conocida y guardar la otra en el registro interno',
            en: 'Cite the better-known source and keep the other in the internal log',
          },
          correct: false,
          why: {
            es: 'El lector no ve ese registro y pierde uno de los dos respaldos.',
            en: 'The reader never sees that log and loses one of the two sources.',
          },
        },
        {
          id: 'confirmed-no-source',
          text: {
            es: 'Quitar las citas de lo que aparece repetido, porque ya quedó confirmado',
            en: 'Remove the citations from anything repeated, because it is now confirmed',
          },
          correct: false,
          why: {
            es: 'Sin las citas, nadie puede saber que hubo dos fuentes. El dato mejor respaldado sería el más difícil de comprobar.',
            en: 'Without the citations, nobody can tell there were two sources. The best-supported fact would be the hardest to check.',
          },
        },
      ],
    },
    {
      id: 'practice-missing-dates',
      type: 'single',
      objective: 'read-dates',
      prompt: {
        es: 'Un informe sobre internet en zonas rurales marca una contradicción: una fuente dice que el 48% de los hogares tiene conexión y otra, que el 63%. Las fichas traen documento, URL y fragmento. ¿Qué conviene cambiar antes de decidir si hay un conflicto?',
        en: 'A report on internet access in rural areas flags a contradiction: one source says 48% of homes are connected and another says 63%. The records have the document, the URL and the excerpt. What should change before deciding whether there is a conflict?',
      },
      hint: {
        es: 'Revise qué campo de la ficha no se menciona.',
        en: 'Check which field of the record isn’t mentioned.',
      },
      options: [
        {
          id: 'ask-for-dates',
          text: {
            es: 'Pedir en cada ficha la fecha de publicación y la de recolección de los datos',
            en: 'Ask for the publication date and the collection date in every record',
          },
          correct: true,
          why: {
            es: 'Sin fechas no se sabe si las cifras miden el mismo momento. Si una es de 2019 y la otra de 2025, pueden mostrar un avance.',
            en: 'Without dates, nobody knows whether the figures measure the same moment. If one is from 2019 and the other from 2025, they may show progress.',
          },
        },
        {
          id: 'announce-conflict',
          text: {
            es: 'Pedir al agente de síntesis que muestre las dos cifras y explique que las fuentes se contradicen',
            en: 'Ask the synthesis agent to show both figures and explain that the sources contradict each other',
          },
          correct: false,
          why: {
            es: 'Daría por hecho un conflicto que quizá no existe. Mostrar las dos es correcto cuando ya se sabe que hablan del mismo período.',
            en: 'It would take for granted a conflict that may not exist. Showing both is right once you know they cover the same period.',
          },
        },
        {
          id: 'trusted-source',
          text: {
            es: 'Pedir al coordinador que se quede con la cifra de la institución de más prestigio',
            en: 'Ask the coordinator to keep the figure from the more prestigious institution',
          },
          correct: false,
          why: {
            es: 'El prestigio no dice de qué año son los datos. Las dos cifras pueden ser correctas, cada una para su momento.',
            en: 'Prestige doesn’t say what year the data is from. Both figures can be right, each for its own moment.',
          },
        },
        {
          id: 'third-source',
          text: {
            es: 'Buscar una tercera fuente y publicar la cifra que repitan dos de las tres',
            en: 'Find a third source and publish the figure two of the three agree on',
          },
          correct: false,
          why: {
            es: 'Una tercera cifra sin fecha tiene el mismo problema. Además, dos fuentes viejas le ganarían a una reciente.',
            en: 'A third figure with no date has the same problem. Two old sources would also outvote a recent one.',
          },
        },
      ],
    },
    {
      id: 'practice-average-rule',
      type: 'single',
      objective: 'annotate-conflicts',
      prompt: {
        es: 'Una federación de pesca lee en un informe que en 2025 se capturaron 52,000 toneladas. Un instituto publicó 47,000 y los puertos, 57,000. El encargo del agente de síntesis dice: «Si dos fuentes difieren, use un valor intermedio». ¿Cuál es el problema de esa regla?',
        en: 'A fishing federation reads in a report that 52,000 tons were caught in 2025. An institute published 47,000 and the ports published 57,000. The synthesis agent’s brief says: “If two sources differ, use a value in between.” What is the problem with that rule?',
      },
      hint: {
        es: 'Pregúntese quién podría defender las 52,000 toneladas.',
        en: 'Ask yourself who could defend the 52,000 tons.',
      },
      options: [
        {
          id: 'nobody-measured',
          text: {
            es: 'Produce una cifra que nadie midió y esconde que las dos fuentes no coinciden.',
            en: 'It produces a figure nobody measured and hides that the two sources disagree.',
          },
          correct: true,
          why: {
            es: 'Ni el instituto ni los puertos reconocerían las 52,000 toneladas. El lector necesita las dos cifras, con su fuente y su método.',
            en: 'Neither the institute nor the ports would recognize 52,000 tons. The reader needs both figures, with their sources and methods.',
          },
        },
        {
          id: 'too-few-sources',
          text: {
            es: 'Promedia dos fuentes, y un valor intermedio es confiable a partir de tres.',
            en: 'It averages two sources, and a value in between is reliable from three sources up.',
          },
          correct: false,
          why: {
            es: 'Con tres fuentes el desacuerdo seguiría escondido. Si cada una cuenta de otra manera, el promedio mezcla cosas distintas.',
            en: 'With three sources the disagreement would still be hidden. If each one counts differently, the average mixes different things.',
          },
        },
        {
          id: 'should-be-highest',
          text: {
            es: 'Descarta la cifra más alta, que suele incluir capturas que las demás no vieron.',
            en: 'It discards the highest figure, which tends to include catches the others missed.',
          },
          correct: false,
          why: {
            es: 'La cifra alta también puede contar dos veces la misma carga. Elegirla sin mostrar la otra repite el error.',
            en: 'The high figure may also count the same load twice. Choosing it without showing the other repeats the mistake.',
          },
        },
        {
          id: 'model-arithmetic',
          text: {
            es: 'Deja el cálculo en manos de un modelo, que puede equivocarse al sumar y dividir.',
            en: 'It leaves the arithmetic to a model, which can slip when it adds and divides.',
          },
          correct: false,
          why: {
            es: 'La cuenta está bien hecha: 52,000 es la mitad del camino entre las dos. Calcularla con código daría el mismo número sin fuente.',
            en: 'The arithmetic is right: 52,000 is halfway between the two. Doing it in code would give the same number with no source.',
          },
        },
      ],
    },
    {
      id: 'practice-one-format',
      type: 'single',
      objective: 'structure-report',
      prompt: {
        es: 'El informe mensual de una fábrica de helados trae los ingresos de doce meses, dos noticias del sector y los hallazgos técnicos sobre una máquina. Todo sale en viñetas, y la gerencia no logra comparar los meses. ¿Qué instrucción lo mejora más?',
        en: 'The monthly report of an ice cream factory has twelve months of income, two pieces of industry news and the technical findings about a machine. It all comes out as bullet points, and the managers can’t compare the months. Which instruction improves it most?',
      },
      hint: {
        es: 'Hay tres tipos de contenido. Piense cómo se lee cada uno.',
        en: 'There are three kinds of content. Think about how each one is read.',
      },
      options: [
        {
          id: 'format-by-content',
          text: {
            es: 'Los ingresos en una tabla, las noticias en prosa y los hallazgos técnicos en una lista',
            en: 'Income in a table, news in prose and technical findings in a list',
          },
          correct: true,
          why: {
            es: 'Cada contenido toma la forma en que se usa. Una tabla deja comparar meses, la prosa cuenta un hecho y la lista separa puntos técnicos.',
            en: 'Each kind of content takes the form people use it in. A table lets you compare months, prose tells an event and a list separates technical points.',
          },
        },
        {
          id: 'one-big-table',
          text: {
            es: 'Todo en una tabla, con una columna que indique el tipo de contenido de cada fila',
            en: 'Everything in one table, with a column that gives the type of content of each row',
          },
          correct: false,
          why: {
            es: 'Los meses se compararían mejor, pero una noticia partida en celdas pierde el hilo.',
            en: 'The months would be easier to compare, but a news item cut into cells loses its thread.',
          },
        },
        {
          id: 'all-prose',
          text: {
            es: 'Todo en prosa, con cada cifra dentro de una frase que explique su significado',
            en: 'Everything in prose, with each figure inside a sentence that explains what it means',
          },
          correct: false,
          why: {
            es: 'Doce cifras repartidas en párrafos son más difíciles de comparar que en viñetas. La prosa le sirve a las noticias.',
            en: 'Twelve figures spread over paragraphs are harder to compare than bullet points. Prose suits the news.',
          },
        },
        {
          id: 'shorter-bullets',
          text: {
            es: 'Viñetas más cortas, con un dato en cada una y los ingresos al principio del informe',
            en: 'Shorter bullet points, with one fact in each and the income at the top of the report',
          },
          correct: false,
          why: {
            es: 'Los ingresos se verían antes, y los meses seguirían uno debajo del otro sin columnas. El problema es el formato.',
            en: 'The income would be seen sooner, and the months would still be stacked with no columns. The format is the problem.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-lost-while-writing',
      type: 'single',
      objective: 'keep-claim-source',
      prompt: {
        es: 'En una red de jardines botánicos, los subagentes entregan cada afirmación con documento, fragmento y fechas, y el coordinador pasa esas fichas completas. El informe sale sin fuentes. El encargo del agente de síntesis pide «un texto fluido, sin detalles técnicos». ¿Qué explica el fallo?',
        en: 'In a network of botanical gardens, the subagents hand over each claim with its document, excerpt and dates, and the coordinator passes on those records complete. The report comes out with no sources. The synthesis agent’s brief asks for “smooth text, without technical details”. What explains the failure?',
      },
      options: [
        {
          id: 'dropped-while-writing',
          text: {
            es: 'El agente de síntesis descarta las fuentes al redactar, porque su encargo no le pide conservarlas.',
            en: 'The synthesis agent drops the sources as it writes, because its brief doesn’t ask it to keep them.',
          },
          correct: true,
          why: {
            es: 'Las fichas llegan enteras hasta él, así que la pérdida ocurre en su paso. Su encargo debe pedir que cada dato conserve su fuente.',
            en: 'The records reach it complete, so the loss happens in its step. Its brief has to ask for every fact to keep its source.',
          },
        },
        {
          id: 'too-many-fields',
          text: {
            es: 'Los subagentes entregan demasiados campos, y las fuentes se pierden antes de llegar al coordinador.',
            en: 'The subagents hand over too many fields, and the sources are lost before they reach the coordinator.',
          },
          correct: false,
          why: {
            es: 'El coordinador recibió y pasó las fichas completas. Quitar campos adelantaría la pérdida al primer paso.',
            en: 'The coordinator received and passed on complete records. Removing fields would move the loss to the first step.',
          },
        },
        {
          id: 'needs-paragraphs',
          text: {
            es: 'Las fichas llegan como datos con campos, y un agente que redacta necesita recibir párrafos ya escritos.',
            en: 'The records arrive as data with fields, and an agent that writes needs to receive finished paragraphs.',
          },
          correct: false,
          why: {
            es: 'Un modelo puede redactar a partir de datos con campos. Convertirlos en párrafos es lo que suele borrar las fuentes.',
            en: 'A model can write from data with fields. Turning them into paragraphs is what tends to erase the sources.',
          },
        },
        {
          id: 'no-search-tool',
          text: {
            es: 'El agente de síntesis no tiene una herramienta de búsqueda para encontrar otra vez cada fuente.',
            en: 'The synthesis agent has no search tool to find each source again.',
          },
          correct: false,
          why: {
            es: 'No necesita buscarlas, porque ya las recibió en las fichas.',
            en: 'It doesn’t need to look for them, because it already received them in the records.',
          },
        },
      ],
    },
    {
      id: 'quiz-hard-to-check',
      type: 'single',
      objective: 'keep-claim-source',
      prompt: {
        es: 'Una auditora quiere comprobar una frase de un informe sobre exportaciones de café. La fuente citada dice «Banco Central, 2026», y el banco publicó cientos de documentos ese año. ¿Qué debió pedir el encargo del subagente para que ella pudiera hacerlo?',
        en: 'An auditor wants to check a sentence in a report on coffee exports. The cited source says “Central Bank, 2026”, and the bank published hundreds of documents that year. What should the subagent’s brief have asked for so that she could?',
      },
      options: [
        {
          id: 'document-and-excerpt',
          text: {
            es: 'El nombre y la URL del documento, y el fragmento que respalda la frase',
            en: 'The name and URL of the document, and the excerpt that supports the sentence',
          },
          correct: true,
          why: {
            es: 'Con eso, la auditora abre el documento y encuentra el pasaje. El nombre de una institución no alcanza para comprobar nada.',
            en: 'With those, the auditor opens the document and finds the passage. The name of an institution isn’t enough to check anything.',
          },
        },
        {
          id: 'confidence-number',
          text: {
            es: 'Un número del 1 al 10 que indique cuánta confianza tiene el subagente en la frase',
            en: 'A number from 1 to 10 that shows how confident the subagent is in the sentence',
          },
          correct: false,
          why: {
            es: 'Ese número dice qué cree el agente. La auditora seguiría sin saber dónde leyó el dato ni qué documento abrir.',
            en: 'That number says what the agent believes. The auditor still wouldn’t know where it read the fact or which document to open.',
          },
        },
        {
          id: 'long-summary',
          text: {
            es: 'Un resumen de todo lo que el banco publicó sobre el café durante ese año',
            en: 'A summary of everything the bank published about coffee during that year',
          },
          correct: false,
          why: {
            es: 'Un resumen de muchos documentos aleja más la frase de su origen. Para comprobarla hace falta uno, el que la respalda.',
            en: 'A summary of many documents takes the sentence even further from its origin. Checking it takes one document, the one that supports it.',
          },
        },
        {
          id: 'exact-day',
          text: {
            es: 'El día exacto en que el banco publicó el documento, además del año',
            en: 'The exact day when the bank published the document, as well as the year',
          },
          correct: false,
          why: {
            es: 'El día acorta la búsqueda, pero el banco pudo publicar varios documentos ese día. Tampoco dice en qué parte está la frase.',
            en: 'The day narrows the search, but the bank may have published several documents that day. It doesn’t say where the sentence is either.',
          },
        },
      ],
    },
    {
      id: 'quiz-recent-document',
      type: 'single',
      objective: 'read-dates',
      prompt: {
        es: 'Un informe de noviembre de 2026 dice que hoy hay 900 estaciones de carga para autos eléctricos. Las fichas tienen fecha de publicación, y el subagente eligió el documento más reciente, de octubre. En una nota al pie, ese documento aclara que el conteo se hizo en 2022. ¿Qué cambio evita el error?',
        en: 'A report from November 2026 says there are 900 charging stations for electric cars today. The records have a publication date, and the subagent chose the most recent document, from October. A footnote in that document says the count was done in 2022. Which change prevents the mistake?',
      },
      options: [
        {
          id: 'require-collection-date',
          text: {
            es: 'Exigir también la fecha en que se recogieron los datos',
            en: 'Also require the date when the data was gathered',
          },
          correct: true,
          why: {
            es: 'Un documento nuevo puede traer datos viejos. Con las dos fechas, el informe diría «900 en 2022» o buscaría un conteo posterior.',
            en: 'A new document can carry old data. With both dates, the report would say “900 in 2022” or look for a later count.',
          },
        },
        {
          id: 'limit-publication',
          text: {
            es: 'Aceptar documentos de los últimos seis meses',
            en: 'Accept documents from the last six months',
          },
          correct: false,
          why: {
            es: 'Este documento pasaría el filtro, porque salió un mes antes que el informe. El límite mira cuándo se publicó, y lo viejo son los datos.',
            en: 'This document would pass the filter, because it came out a month before the report. The limit looks at when it was published, and the old part is the data.',
          },
        },
        {
          id: 'date-of-visit',
          text: {
            es: 'Anotar en la ficha el día en que el subagente abrió la página',
            en: 'Note in the record the day the subagent opened the page',
          },
          correct: false,
          why: {
            es: 'Ese día es posterior a la publicación y haría parecer el dato aún más nuevo. No dice cuándo se contaron las estaciones.',
            en: 'That day is later than the publication and would make the figure look even newer. It doesn’t say when the stations were counted.',
          },
        },
        {
          id: 'two-recent-sources',
          text: {
            es: 'Pedir que otra página reciente dé el mismo número de estaciones',
            en: 'Ask for another recent page that gives the same number of stations',
          },
          correct: false,
          why: {
            es: 'La otra página puede haber copiado el mismo conteo de 2022. Dos documentos nuevos no hacen nuevo el dato.',
            en: 'The other page may have copied the same 2022 count. Two new documents don’t make the figure new.',
          },
        },
      ],
    },
    {
      id: 'quiz-counted-twice',
      type: 'single',
      objective: 'read-dates',
      prompt: {
        es: 'Una ciudad contó 118,000 árboles en 2019 y 131,000 en 2025, con el mismo método. Las fichas traen los dos años, y el informe dice: «Las fuentes se contradicen sobre el número de árboles». ¿Cómo deberían aparecer las cifras?',
        en: 'A city counted 118,000 trees in 2019 and 131,000 in 2025, with the same method. The records have both years, and the report says: “The sources contradict each other on the number of trees.” How should the figures appear?',
      },
      options: [
        {
          id: 'growth-with-years',
          text: {
            es: 'Como un aumento entre 2019 y 2025, cada cifra con su año y su fuente',
            en: 'As an increase between 2019 and 2025, each figure with its year and its source',
          },
          correct: true,
          why: {
            es: 'Mismo método y años distintos: las dos cifras son ciertas, cada una para su momento. Juntas cuentan que hay más árboles.',
            en: 'Same method, different years: both figures are true, each for its own moment. Together they say there are more trees.',
          },
        },
        {
          id: 'contested-section',
          text: {
            es: 'Como un hallazgo en discusión, con las dos cifras y una nota sobre el conflicto',
            en: 'As a contested finding, with both figures and a note about the conflict',
          },
          correct: false,
          why: {
            es: 'No hay conflicto, porque cada cifra habla de otro año. Esa sección es para fuentes que no coinciden sobre lo mismo.',
            en: 'There is no conflict, because each figure is about a different year. That section is for sources that disagree about the same thing.',
          },
        },
        {
          id: 'latest-only',
          text: {
            es: 'Como un dato único, el de 2025, porque el de 2019 ya no es válido',
            en: 'As a single figure, the one for 2025, because the 2019 count is no longer valid',
          },
          correct: false,
          why: {
            es: 'El conteo de 2019 sigue siendo válido para 2019. Si se borra, el informe pierde el aumento.',
            en: 'The 2019 count is still valid for 2019. If it is deleted, the report loses the increase.',
          },
        },
        {
          id: 'as-a-range',
          text: {
            es: 'Como un rango, «entre 118,000 y 131,000 árboles», con las dos fuentes citadas',
            en: 'As a range, “between 118,000 and 131,000 trees”, with both sources cited',
          },
          correct: false,
          why: {
            es: 'Un rango sugiere que nadie sabe cuántos hay. La ciudad sí los contó, en dos momentos.',
            en: 'A range suggests that nobody knows how many there are. The city did count them, at two moments.',
          },
        },
      ],
    },
    {
      id: 'quiz-cinema-audience',
      type: 'single',
      objective: 'annotate-conflicts',
      prompt: {
        es: 'Una revista de cine encarga un informe. Para 2025, un instituto cuenta 8.2 millones de espectadores, con funciones gratuitas incluidas. La asociación de salas cuenta 7.1 millones, con boleto pagado. Las dos fuentes son creíbles. ¿Cómo debe presentarlo el informe?',
        en: 'A film magazine commissions a report. For 2025, an institute counts 8.2 million viewers, free screenings included. The movie theater association counts 7.1 million, all with a paid ticket. Both sources are credible. How should the report present this?',
      },
      options: [
        {
          id: 'both-with-method',
          text: {
            es: 'Con las dos cifras, cada una con su fuente y con el tipo de espectador que cuenta',
            en: 'With both figures, each with its source and the kind of viewer it counts',
          },
          correct: true,
          why: {
            es: 'El método explica la diferencia, y el lector puede usar la cifra que responde a su pregunta. Ninguna fuente desaparece.',
            en: 'The method explains the difference, and readers can use the figure that answers their question. Neither source disappears.',
          },
        },
        {
          id: 'stricter-source',
          text: {
            es: 'Con la cifra de la asociación, porque el boleto pagado es un criterio más estricto',
            en: 'With the association’s figure, because a paid ticket is a stricter test',
          },
          correct: false,
          why: {
            es: 'Más estricto no quiere decir más correcto: la asociación cuenta otra cosa. El lector no sabría que existe un conteo de 8.2 millones.',
            en: 'Stricter doesn’t mean more correct: the association counts something else. Readers wouldn’t know that a count of 8.2 million exists.',
          },
        },
        {
          id: 'vague-words',
          text: {
            es: 'Con la frase «entre siete y ocho millones de espectadores» y las dos fuentes al final',
            en: 'With the phrase “between seven and eight million viewers” and both sources at the end',
          },
          correct: false,
          why: {
            es: 'La frase borra las dos cifras exactas y el motivo de la diferencia. Además, 8.2 millones queda fuera de ese rango.',
            en: 'The phrase erases both exact figures and the reason they differ. And 8.2 million falls outside that range.',
          },
        },
        {
          id: 'leave-it-out',
          text: {
            es: 'Sin ninguna cifra y con una nota de que no hay datos confiables sobre 2025',
            en: 'With no figure, and a note that there is no reliable data for 2025',
          },
          correct: false,
          why: {
            es: 'Hay dos datos confiables, y la nota diría algo falso. El lector necesita ver que no coinciden.',
            en: 'There are two reliable figures, so the note would be false. The reader needs to see that they disagree.',
          },
        },
      ],
    },
    {
      id: 'quiz-forwarded-conflict',
      type: 'single',
      objective: 'annotate-conflicts',
      prompt: {
        es: 'En un estudio sobre el consumo de miel, el subagente de documentos entrega dos cifras en conflicto, bien anotadas. El coordinador las reenvía sin ninguna indicación. El agente de síntesis usa una en el resumen y la otra en las conclusiones, como si fueran el mismo dato. ¿Qué faltó?',
        en: 'In a study of honey consumption, the document subagent hands over two conflicting figures, well annotated. The coordinator forwards them with no instructions. The synthesis agent uses one in the summary and the other in the conclusions, as if they were the same fact. What was missing?',
      },
      options: [
        {
          id: 'coordinator-decides',
          text: {
            es: 'Que el coordinador decidiera cómo tratar el conflicto antes de encargar la síntesis',
            en: 'The coordinator deciding how to treat the conflict before it asked for the synthesis',
          },
          correct: true,
          why: {
            es: 'El coordinador conoce la pregunta completa y puede pedir otra búsqueda o decir cuál va primero. Aquí dejó esa decisión a quien redacta.',
            en: 'The coordinator knows the whole question and can ask for another search or say which figure goes first. Here it left that decision to the writer.',
          },
        },
        {
          id: 'subagent-chooses',
          text: {
            es: 'Que el subagente de documentos eligiera una de las dos cifras antes de entregar su trabajo',
            en: 'The document subagent choosing one of the two figures before it handed over its work',
          },
          correct: false,
          why: {
            es: 'Así el conflicto se esconde antes de que alguien lo vea. El subagente hizo lo correcto al entregar las dos, anotadas.',
            en: 'That hides the conflict before anyone sees it. The subagent did the right thing by handing over both, annotated.',
          },
        },
        {
          id: 'synthesis-rereads',
          text: {
            es: 'Que el agente de síntesis releyera los documentos para saber cuál cifra es cierta',
            en: 'The synthesis agent reading the documents again to find out which figure is true',
          },
          correct: false,
          why: {
            es: 'Repite un trabajo hecho, y las dos cifras seguirían ahí. Las anotaciones ya recogen lo que dicen los documentos.',
            en: 'It repeats finished work, and both figures would still be there. The annotations already record what the documents say.',
          },
        },
        {
          id: 'strip-annotations',
          text: {
            es: 'Que el coordinador quitara las anotaciones y enviara las cifras como dos hallazgos separados',
            en: 'The coordinator removing the annotations and sending the figures as two separate findings',
          },
          correct: false,
          why: {
            es: 'Sin anotaciones, el agente de síntesis tendría todavía menos señales de que las cifras chocan.',
            en: 'Without annotations, the synthesis agent would have even fewer signs that the figures clash.',
          },
        },
      ],
    },
    {
      id: 'quiz-lost-caveat',
      type: 'single',
      objective: 'structure-report',
      prompt: {
        es: 'Un instituto publica que el empleo creció un 3.4% y lo llama «estimación preliminar, sin datos de dos provincias». El informe de los agentes dice: «El empleo creció un 3.4%», con el documento y las fechas correctas. ¿Qué instrucción le faltó al agente de síntesis?',
        en: 'An institute reports that employment grew 3.4% and calls it “a preliminary estimate, with no data from two provinces”. The agents’ report says: “Employment grew 3.4%,” with the right document and dates. Which instruction was the synthesis agent missing?',
      },
      options: [
        {
          id: 'source-own-words',
          text: {
            es: 'Conservar junto a cada cifra cómo la califica su fuente y qué dejó sin medir',
            en: 'Keep beside each figure how its source describes it and what it left unmeasured',
          },
          correct: true,
          why: {
            es: 'La cifra aparece más segura de lo que dijo su fuente. El informe debe decir que es preliminar y que faltan dos provincias.',
            en: 'The figure looks more certain than its source said. The report should say that it is preliminary and that two provinces are missing.',
          },
        },
        {
          id: 'second-source',
          text: {
            es: 'Publicar solamente las cifras que haya obtenido también una segunda institución',
            en: 'Publish only the figures that a second institution has also arrived at',
          },
          correct: false,
          why: {
            es: 'Dejaría fuera una cifra útil en vez de explicar sus límites. Un dato con una sola fuente se puede publicar si se dice cuál es y qué le falta.',
            en: 'It would leave out a useful figure instead of explaining its limits. A fact with one source can be published if you say which one it is and what is missing.',
          },
        },
        {
          id: 'model-percentage',
          text: {
            es: 'Agregar a cada cifra un porcentaje que diga cuánta confianza le tiene el agente',
            en: 'Add to each figure a percentage that says how confident the agent is in it',
          },
          correct: false,
          why: {
            es: 'Sería la opinión de un agente sobre un dato que no midió. Las palabras del instituto ya dicen qué tan firme es.',
            en: 'It would be an agent’s opinion about something it didn’t measure. The institute’s own words already say how firm the figure is.',
          },
        },
        {
          id: 'cautious-words',
          text: {
            es: 'Escribir las cifras recientes en condicional, como «el empleo habría crecido»',
            en: 'Put recent figures in cautious words, such as “employment may have grown”',
          },
          correct: false,
          why: {
            es: 'El condicional deja una duda y no dice por qué. El instituto sí dio el motivo: la cifra es preliminar y le faltan dos provincias.',
            en: 'Cautious words raise a doubt and don’t say why. The institute did give the reason: the figure is preliminary and two provinces are missing.',
          },
        },
      ],
    },
    {
      id: 'quiz-mixed-list',
      type: 'single',
      objective: 'structure-report',
      prompt: {
        es: 'Una cooperativa de algodón recibe un informe con 30 hallazgos en una lista, todos con su fuente. En 26 las fuentes están de acuerdo y en 4 no. La junta basó una inversión en uno de esos 4 sin saberlo. ¿Qué cambio en el informe lo habría evitado?',
        en: 'A cotton cooperative gets a report with 30 findings in one list, all with their sources. On 26 the sources agree and on 4 they don’t. The board based an investment on one of those 4 without knowing it. Which change to the report would have prevented that?',
      },
      options: [
        {
          id: 'two-sections',
          text: {
            es: 'Una sección para lo establecido y otra para lo que está en discusión',
            en: 'One section for established findings and another for contested ones',
          },
          correct: true,
          why: {
            es: 'La junta habría visto, antes de leer la cifra, que las fuentes no coincidían, porque el hallazgo estaría en la segunda sección.',
            en: 'The board would have seen, before it read the figure, that the sources disagreed, because the finding would be in the second section.',
          },
        },
        {
          id: 'closing-note',
          text: {
            es: 'Una nota al final que avise que las fuentes no coinciden en algunos hallazgos',
            en: 'A note at the end saying that the sources disagree on some of the findings',
          },
          correct: false,
          why: {
            es: 'La nota no dice cuáles son. La junta tendría que revisar los 30 hallazgos para encontrar los 4.',
            en: 'The note doesn’t say which ones. The board would have to check all 30 findings to spot the 4.',
          },
        },
        {
          id: 'remove-the-four',
          text: {
            es: 'Una lista sin esos 4 hallazgos, para que la junta reciba lo que ya es seguro',
            en: 'A list without those 4 findings, so the board receives what is already certain',
          },
          correct: false,
          why: {
            es: 'La junta no sabría que sobre esos temas hay un desacuerdo. Quitarlos esconde justo lo que podía frenar la inversión.',
            en: 'The board wouldn’t know that there is a disagreement on those topics. Removing them hides the very thing that could have stopped the investment.',
          },
        },
        {
          id: 'newest-first',
          text: {
            es: 'Un orden por fecha, con los hallazgos más nuevos al principio',
            en: 'An order by date, with the newest findings at the top',
          },
          correct: false,
          why: {
            es: 'Un hallazgo reciente también puede estar en discusión. La fecha no dice si las fuentes están de acuerdo.',
            en: 'A recent finding can be contested too. The date doesn’t say whether the sources agree.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-record-fields',
      front: {
        es: '¿Qué lleva una ficha de afirmación y fuente?',
        en: 'What goes in a claim-source mapping?',
      },
      back: {
        es: 'La afirmación, el documento, su URL, el fragmento, las fechas de publicación y de recolección, y el método.',
        en: 'The claim, the document, its URL, the excerpt, the publication and collection dates, and the method.',
      },
    },
    {
      id: 'card-where-lost',
      front: {
        es: '¿En qué tres pasos se puede perder una fuente?',
        en: 'At which three steps can a source get lost?',
      },
      back: {
        es: 'Cuando el subagente responde, cuando el coordinador pasa los hallazgos y cuando el agente de síntesis redacta.',
        en: 'When the subagent answers, when the coordinator passes on the findings, and when the synthesis agent writes.',
      },
    },
    {
      id: 'card-merge',
      front: {
        es: 'Dos fuentes traen la misma afirmación. ¿Qué hace el agente de síntesis?',
        en: 'Two sources bring the same claim. What does the synthesis agent do?',
      },
      back: {
        es: 'La escribe una vez y cita las dos fuentes.',
        en: 'It writes the claim once and cites both sources.',
      },
    },
    {
      id: 'card-two-dates',
      front: {
        es: '¿Por qué la ficha lleva dos fechas?',
        en: 'Why does the record carry two dates?',
      },
      back: {
        es: 'Un documento recién publicado puede traer datos viejos. La fecha de recolección dice de cuándo son.',
        en: 'A document that has just come out can carry old data. The collection date says when the data is from.',
      },
    },
    {
      id: 'card-change-or-conflict',
      front: {
        es: 'Mismo método, años distintos, cifras distintas. ¿Es un conflicto?',
        en: 'Same method, different years, different figures. Is it a conflict?',
      },
      back: {
        es: 'No. Es un cambio en el tiempo, y cada cifra va con su año.',
        en: 'No. It is a change over time, and each figure goes with its year.',
      },
    },
    {
      id: 'card-credible-conflict',
      front: {
        es: 'Dos fuentes creíbles no coinciden. ¿Qué entrega el subagente?',
        en: 'Two credible sources disagree. What does the subagent hand over?',
      },
      back: {
        es: 'Las dos cifras, cada una con su fuente, su fecha y su método, y el conflicto señalado.',
        en: 'Both figures, each with its source, its date and its method, and the conflict flagged.',
      },
    },
    {
      id: 'card-who-decides',
      front: {
        es: '¿Quién decide cómo tratar un conflicto, y cuándo?',
        en: 'Who decides how to treat a conflict, and when?',
      },
      back: {
        es: 'El coordinador, antes de pasar los hallazgos al agente de síntesis.',
        en: 'The coordinator, before it passes the findings to the synthesis agent.',
      },
    },
    {
      id: 'card-formats',
      front: {
        es: '¿Qué formato lleva cada contenido en el informe?',
        en: 'Which format does each kind of content take in the report?',
      },
      back: {
        es: 'Datos financieros en tablas, noticias en prosa y hallazgos técnicos en listas.',
        en: 'Financial data in tables, news in prose and technical findings in lists.',
      },
    },
  ],
}
