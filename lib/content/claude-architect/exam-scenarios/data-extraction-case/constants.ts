import type { Lesson } from '@/lib/content/schema'

export const DATA_EXTRACTION_CASE: Lesson = {
  id: 'data-extraction-case',
  title: {
    es: 'Miles de documentos convertidos en datos confiables',
    en: 'Thousands of documents turned into data you can trust',
  },
  summary: {
    es: 'Acompañe a Renato mientras arregla la extracción de datos de una agencia de aduanas. Al terminar sabrá encontrar el campo que falla detrás de un buen promedio y elegir entre cambiar el esquema, dar ejemplos, reintentar, enviar un lote o llamar a una persona.',
    en: 'Follow Renato as he fixes data extraction at a customs agency. By the end you’ll be able to find the field that fails behind a good average, and choose between changing the schema, giving examples, retrying, sending a batch or calling in a person.',
  },
  minutes: 36,
  reviewed: '2026-12-16',
  objectives: [
    {
      id: 'measure-by-segment',
      text: {
        es: 'Medir el acierto por tipo de documento y por campo, y decidir con datos comprobados qué pasa sin revisión.',
        en: 'Measure accuracy by document type and by field, and use checked data to decide what passes with no review.',
      },
      tasks: ['5.5'],
      sections: ['the-average-was-fine', 'what-waits-and-who-looks'],
    },
    {
      id: 'design-the-form',
      text: {
        es: 'Diseñar las herramientas de extracción, sus campos y `tool_choice` para documentos de varios tipos.',
        en: 'Design the extraction tools, their fields and `tool_choice` for documents of several types.',
      },
      tasks: ['4.3'],
      sections: ['two-countries-two-fields'],
    },
    {
      id: 'teach-with-examples',
      text: {
        es: 'Elegir los ejemplos que corrigen un campo vacío o un criterio que cambia de un documento a otro.',
        en: 'Choose the examples that correct an empty field, or a judgment that changes from one document to the next.',
      },
      tasks: ['4.2'],
      sections: ['show-it-solved'],
    },
    {
      id: 'check-and-retry',
      text: {
        es: 'Encontrar con código los errores de significado y distinguir los que un reintento puede corregir.',
        en: 'Find errors of meaning with code, and tell which ones a retry can fix.',
      },
      tasks: ['4.4'],
      sections: ['retry-what-the-paper-answers'],
    },
    {
      id: 'plan-the-batch',
      text: {
        es: 'Decidir qué puede ir en un lote, cada cuánto enviarlo y qué hacer con lo que falló.',
        en: 'Decide what can go in a batch, how often to send one and what to do with what failed.',
      },
      tasks: ['4.5'],
      sections: ['what-waits-and-who-looks'],
    },
  ],
  sections: [
    {
      id: 'the-average-was-fine',
      title: {
        es: 'El 97% escondía un campo que fallaba',
        en: 'The 97% hid a field that was failing',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Renato dirige los sistemas de Tres Muelles, una agencia de aduanas. Cada semana, Claude lee miles de facturas, listas de empaque y certificados de origen, y saca un dato de cada uno: el valor, el peso o el país donde se fabricó la mercancía. Junto al dato escribe su confianza (confidence), un número que dice qué tan seguro está. Si es menor que 85%, una persona revisa el dato. Si no, pasa solo a la declaración.',
            en: 'Renato runs the systems at Tres Muelles, a customs agency. Every week Claude reads thousands of invoices, packing lists and certificates of origin, and takes one value from each: the price, the weight or the country where the goods were made. Next to it, Claude writes its confidence (confianza), a number that says how sure it is. Below 85%, a person reviews the value. Otherwise it goes straight into the declaration.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En octubre, Renato comprobó 150 datos al azar, y su informe dio una sola cifra: el 97% estaba bien. En noviembre, un cliente pagó un arancel que no le correspondía. Sus lámparas se fabricaron en Vietnam y salieron del puerto de Singapur. La declaración decía que eran de Singapur, y la confianza de ese dato era del 96%.',
            en: 'In October, Renato checked 150 values at random, and his report gave a single figure: 97% were right. In November, a client paid a duty that didn’t apply. Its lamps were made in Vietnam and shipped from the port of Singapore. The declaration said they came from Singapore, and the confidence of that value was 96%.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El laboratorio empieza con la comprobación de octubre. Un punto es un dato bien leído y una cruz, uno mal leído. Mire cuántos de los 150 son del origen. Después elija «50 de cada campo» y compare otra vez los tres dibujos. El [[confidence-threshold|umbral]] (threshold) es la confianza desde la que un dato pasa solo. Busque un plan en el que, de cada 100 datos que pasan en cada campo, no más de 3 estén mal, sin pasar de las 24 horas semanales que la agencia tiene para revisar.',
            en: 'The lab starts with October’s check. A dot is a value that was read right and a cross is one that was read wrong. See how many of the 150 belong to the origin. Then choose “50 of each field” and compare the three drawings again. The [[confidence-threshold|threshold]] (umbral) is the confidence from which a value passes with no review. Look for a plan where no more than 3 in every 100 values that pass are wrong, in each field, without going over the 24 hours a week the agency has for review.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'confidence-review',
            by: 'field',
            hours: 24,
            perHour: 60,
            limit: 3,
            start: 85,
            groups: [
              {
                id: 'value',
                name: { es: 'Valor (facturas)', en: 'Value (invoices)' },
                volume: 3800,
                bands: [
                  [0, 0],
                  [1, 0],
                  [2, 0],
                  [3, 0],
                  [6, 0],
                  [8, 0],
                  [13, 0],
                  [17, 0],
                ],
              },
              {
                id: 'weight',
                name: { es: 'Peso (empaque)', en: 'Weight (packing)' },
                volume: 1000,
                bands: [
                  [1, 0],
                  [2, 1],
                  [3, 0],
                  [4, 1],
                  [6, 1],
                  [8, 0],
                  [10, 0],
                  [13, 0],
                ],
                harm: {
                  es: 'Hubo carga detenida en el puerto por un peso que no era.',
                  en: 'Cargo was held at the port over a weight that was wrong.',
                },
              },
              {
                id: 'origin',
                name: {
                  es: 'Origen (certificados)',
                  en: 'Origin (certificates)',
                },
                volume: 200,
                bands: [
                  [1, 1],
                  [1, 2],
                  [2, 2],
                  [3, 3],
                  [4, 3],
                  [5, 3],
                  [6, 3],
                  [8, 3],
                ],
                harm: {
                  es: 'Se cobró mal el arancel: el modelo puso el país de embarque como país de origen.',
                  en: 'Duties were charged wrong: the model gave the country of shipment as the country of origin.',
                },
              },
            ],
            finding: {
              es: 'En el origen ningún umbral sirve: el modelo confunde dos países y está seguro. Todo va a una persona mientras se corrige el prompt. Las horas salen de los campos donde la confianza sí acompaña al acierto.',
              en: 'No threshold works for the origin: the model mixes up two countries and is sure of it. All of it goes to a person while the prompt is fixed. The hours come from the fields where confidence does go with being right.',
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: 'De los 5,000 datos de la semana, solo 200 son países de origen, y en la muestra al azar cayeron 6. Cinco de ellos estaban mal, pero son 5 entre 150, y el informe decía 97%. Con 50 se ve mejor el tamaño del problema: fallan 4 de cada 10. Separar los datos en grupos y sacar una muestra de cada uno es un [[stratified-sample|muestreo estratificado]] (stratified sampling), y sirve para que los grupos pequeños también se vean.[^paper-epa-sampling]',
            en: 'Of the week’s 5,000 values, only 200 are countries of origin, and 6 landed in the random sample. Five of those were wrong, but that is 5 in 150, and the report said 97%. With 50 you get a better idea of the size of the problem: 4 in 10 are wrong. Splitting the values into groups and taking a sample from each one is [[stratified-sample|stratified sampling]] (muestreo estratificado), and it lets you see the small groups too.[^paper-epa-sampling]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La confianza la escribe el modelo. Para saber qué vale, hay que compararla, campo por campo, con un conjunto etiquetado (labeled set): datos que una persona ya comprobó. Eso es [[calibrate|calibrar]] (calibrate) el umbral.[^ccar-f-guide] En el valor de las facturas, la confianza alta coincidió con datos correctos. En el origen, 3 de los 11 datos con 95% o más estaban mal. Ahí no sirve ningún umbral, y los 200 van a una persona mientras Renato arregla la lectura.',
            en: 'The model writes the confidence. To know what it is worth, you compare it, field by field, with a labeled set (conjunto etiquetado): values a person has already checked. That is how you [[calibrate|calibrate]] (calibrar) the threshold.[^ccar-f-guide] For the value on invoices, high confidence went with correct data. For the origin, 3 of the 11 values at 95% or more were wrong. No threshold works there, and all 200 go to a person while Renato fixes the reading.',
          },
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'Un solo porcentaje para todo',
            en: 'One percentage for everything',
          },
          body: {
            es: 'Cuando una pregunta diga «97% en general», busque si alguien midió el acierto (accuracy) por tipo de documento y por campo. La guía pide hacerlo antes de reducir la revisión humana.[^ccar-f-guide]',
            en: 'When a question says “97% overall”, look for whether somebody measured accuracy (acierto) by document type and by field. The guide asks for that before human review is reduced.[^ccar-f-guide]',
          },
        },
      ],
    },
    {
      id: 'two-countries-two-fields',
      title: {
        es: 'Dos países necesitan dos campos',
        en: 'Two countries need two fields',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Renato abrió los 20 certificados mal leídos de la muestra. Casi todos daban dos países: donde se fabricó la mercancía y desde donde se embarcó. El esquema tenía un solo campo, `country`, que era obligatorio y no explicaba cuál de los dos quería. Claude escribía uno, con mucha seguridad.',
            en: 'Renato opened the 20 certificates in the sample that had been read wrong. Almost all of them gave two countries: where the goods were made and where they were shipped from. The schema had a single field, `country`, which was required and didn’t explain which of the two it wanted. Claude wrote one of them, and was very sure of it.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La nueva [[extraction-tool|herramienta de extracción]] (extraction tool) da un lugar a cada país. Fíjese en la descripción del primero y en los campos que aceptan `null`, para el certificado que no trae el dato.',
            en: 'The new [[extraction-tool|extraction tool]] (herramienta de extracción) gives each country a place. Look at the description of the first one, and at the fields that accept `null`, for a certificate that doesn’t have the value.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En `origin_confidence`, Claude escribe su confianza de 0 a 1, y el programa la compara con el umbral. `issued_by` dice quién emitió el papel: `other`, con su detalle, es para quien no está en la lista, y `unclear`, para un sello que no se puede leer.',
            en: 'In `origin_confidence`, Claude writes its confidence from 0 to 1, and the program compares it with the threshold. `issued_by` says who issued the paper: `other`, with its detail, is for an issuer who isn’t on the list, and `unclear` is for a stamp nobody can read.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'La herramienta para los certificados',
            en: 'The tool for certificates',
          },
          code: {
            es: `{
  "name": "record_certificate",
  "description": "Registra los datos de un certificado de origen.",
  "strict": true,
  "input_schema": {
    "type": "object",
    "properties": {
      "country_of_origin": {
        "type": ["string", "null"],
        "description": "País donde se fabricó. No es el de embarque."
      },
      "origin_confidence": { "type": "number" },
      "country_of_shipment": { "type": ["string", "null"] },
      "issued_by": {
        "type": "string",
        "enum": ["chamber", "exporter", "other", "unclear"]
      },
      "issued_by_detail": { "type": ["string", "null"] }
    },
    "required": [
      "country_of_origin", "origin_confidence",
      "country_of_shipment", "issued_by", "issued_by_detail"
    ],
    "additionalProperties": false
  }
}`,
            en: `{
  "name": "record_certificate",
  "description": "Records the data of one certificate of origin.",
  "strict": true,
  "input_schema": {
    "type": "object",
    "properties": {
      "country_of_origin": {
        "type": ["string", "null"],
        "description": "Where it was made. Not where it shipped from."
      },
      "origin_confidence": { "type": "number" },
      "country_of_shipment": { "type": ["string", "null"] },
      "issued_by": {
        "type": "string",
        "enum": ["chamber", "exporter", "other", "unclear"]
      },
      "issued_by_detail": { "type": ["string", "null"] }
    },
    "required": [
      "country_of_origin", "origin_confidence",
      "country_of_shipment", "issued_by", "issued_by_detail"
    ],
    "additionalProperties": false
  }
}`,
          },
          highlight: [8, 9, 10, 12, 13, 16, 18],
        },
        {
          kind: 'text',
          body: {
            es: 'Los tres tipos de documento llegan al mismo buzón y nada dice cuál es cuál. Cada uno tiene su herramienta, y la solicitud lleva `tool_choice` con el valor `any`: Claude tiene que llamar a alguna y elige la que corresponde.[^ccar-f-guide] Con `auto` podría contestar con un comentario. Si la solicitud forzara la de facturas, un certificado acabaría guardado como factura. Forzar una herramienta sirve cuando ya se sabe qué documento llegó y el paso siguiente necesita sus datos.',
            en: 'The three types of document arrive in the same inbox, and nothing says which is which. Each one has its own tool, and the request carries `tool_choice` set to `any`: Claude has to call one, and picks the one that fits.[^ccar-f-guide] With `auto` it could answer with a comment. If the request forced the invoice tool, a certificate would end up saved as an invoice. Forcing one tool is right when you already know which document has arrived and the next step needs its data.',
          },
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'La guía y los modelos de hoy',
            en: 'The guide and today’s models',
          },
          body: {
            es: 'En el examen, `any` asegura que haya una llamada.[^ccar-f-guide] Hoy, Claude Opus 5.5 y otros modelos recientes no aceptan `any` ni una herramienta forzada. Con ellos se deja `auto`, se pide la llamada en el prompt y el programa comprueba que llegó.[^api-define-tools]',
            en: 'On the exam, `any` guarantees that there is a call.[^ccar-f-guide] Today, Claude Opus 5.5 and other recent models don’t accept `any` or a forced tool. With those you keep `auto`, ask for the call in the prompt, and have the program check that it arrived.[^api-define-tools]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Quedaba una diferencia menor. Un certificado decía «Vietnam», otro «Viet Nam» y otro «VN», y el programa de declaraciones los contaba como tres países. Los tres son textos válidos para el esquema. La regla va en el prompt, junto al esquema: «Escriba cada país con su código de dos letras: VN para Vietnam».',
            en: 'One smaller difference was left. One certificate said “Vietnam”, another “Viet Nam” and another “VN”, and the declarations program counted them as three countries. All three are valid strings for the schema. The rule goes in the prompt, beside the schema: “Write each country as its two-letter code: VN for Vietnam.”',
          },
        },
      ],
    },
    {
      id: 'show-it-solved',
      title: {
        es: 'Muestre resuelto el documento raro',
        en: 'Show the odd document already solved',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Los certificados con casillas empezaron a salir bien. Otros son cartas, con el origen dentro de un párrafo. En ellos `country_of_origin` llegaba como `null`, aunque el dato estaba. El prompt ya dedicaba doce líneas a explicar dónde buscarlo.',
            en: 'The certificates with boxes started to come out right. Others are letters, with the origin inside a paragraph. For those, `country_of_origin` arrived as `null` even though the information was there. The prompt already spent twelve lines explaining where to look.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Cuando las instrucciones detalladas no bastan, [[few-shot|unos pocos ejemplos]] (few-shot) muestran cómo se aplica el criterio.[^ccar-f-guide] Renato agregó tres. El que sigue es una carta que nombra una ciudad, y no el país. Mire el motivo, en `why`: dice por qué gana un lugar y pierde el otro.',
            en: 'When detailed instructions aren’t enough, [[few-shot|a few examples]] (few-shot) show the judgment being applied.[^ccar-f-guide] Renato added three. The one below is a letter that names a city and not the country. Look at the reason, in `why`: it says why one place wins and the other loses.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'Uno de los tres ejemplos del prompt',
            en: 'One of the three examples in the prompt',
          },
          code: {
            es: `<example>
  <document>
    Certificamos que las lámparas de esta carta se fabricaron
    en Da Nang y se embarcan en Singapur el 3 de noviembre.
  </document>
  <why>
    El origen es donde se fabricó la mercancía, y Da Nang está
    en Vietnam. Singapur es solo el puerto de salida.
  </why>
  <output>
    country_of_origin: VN
    country_of_shipment: SG
  </output>
</example>`,
            en: `<example>
  <document>
    We certify that the lamps in this letter were made
    in Da Nang and will ship from Singapore on November 3.
  </document>
  <why>
    The origin is where the goods were made, and Da Nang is
    in Vietnam. Singapore is only the port they leave from.
  </why>
  <output>
    country_of_origin: VN
    country_of_shipment: SG
  </output>
</example>`,
          },
          highlight: [7, 8],
        },
        {
          kind: 'text',
          body: {
            es: 'El segundo ejemplo es un certificado con casillas. El tercero es una carta que solo nombra el puerto. Su respuesta tiene `null` en el origen, y el motivo explica que el papel no dice dónde se fabricó la mercancía. Si todos los ejemplos trajeran un país, Claude podría aprender que siempre hay uno y volvería a inventarlo.',
            en: 'The second example is a certificate with boxes. The third is a letter that names only the port. Its answer has `null` for the origin, and the reason explains that the paper doesn’t say where the goods were made. If every example had a country, Claude could learn that there always is one, and go back to making it up.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Con los motivos, Claude puede aplicar el mismo criterio a una carta que no se parece a ninguna de las tres. Por eso alcanza con pocos ejemplos, si son distintos entre sí. La guía habla de 2 a 4[^ccar-f-guide] y la documentación, de 3 a 5.[^api-prompting-best-practices]',
            en: 'With the reasons, Claude can apply the same judgment to a letter that looks like none of the three. That is why a few examples are enough, if they differ from one another. The guide speaks of 2 to 4,[^ccar-f-guide] and the documentation of 3 to 5.[^api-prompting-best-practices]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-vet-records',
            type: 'single',
            objective: 'teach-with-examples',
            prompt: {
              es: 'La red de clínicas Pata Firme extrae datos de historias escritas a mano. El campo `chip_number` es un texto obligatorio, y los animales sin chip llegan con un número que nadie les puso. El campo `dose` admite `null` y llega vacío cuando la dosis está contada en un párrafo. El prompt ya explica los dos campos. ¿Qué par de cambios conviene?',
              en: 'The Pata Firme chain of clinics extracts data from handwritten records. The field `chip_number` is a required string, and animals with no chip come back with a number nobody gave them. The field `dose` accepts `null`, and comes back empty when the dose is told inside a paragraph. The prompt already explains both fields. Which pair of changes fits?',
            },
            options: [
              {
                id: 'null-and-prose-example',
                text: {
                  es: 'Que `chip_number` admita `null`, y un ejemplo con la dosis dentro de un párrafo.',
                  en: 'Let `chip_number` accept `null`, and add an example with the dose in a paragraph.',
                },
                correct: true,
                why: {
                  es: 'El chip no está en el papel, y el esquema obligaba a dar uno. La dosis sí está, y el ejemplo muestra cómo se lee en un párrafo.',
                  en: 'The chip isn’t on the paper, and the schema forced Claude to give one. The dose is there, and the example shows how to read it in a paragraph.',
                },
              },
              {
                id: 'both-required',
                text: {
                  es: 'Que `dose` también sea obligatorio, y un ejemplo con un número de chip bien leído.',
                  en: 'Make `dose` required too, and add an example with a chip number read correctly.',
                },
                correct: false,
                why: {
                  es: 'La dosis obligatoria empuja a inventar en las historias que no la traen. El ejemplo del chip enseña a leer uno, y el problema son los animales que no tienen.',
                  en: 'A required dose pushes Claude to make one up for records that don’t have it. The chip example teaches how to read one, and the problem is the animals without any.',
                },
              },
              {
                id: 'both-retry',
                text: {
                  es: 'Un reintento cuando `dose` llegue vacío, y otro cuando el chip no esté registrado.',
                  en: 'A retry when `dose` comes back empty, and another when the chip isn’t registered.',
                },
                correct: false,
                why: {
                  es: 'El reintento del chip no puede encontrar un número que el papel no trae. El de la dosis quizá ayude a veces, pero cada historia nueva volvería a fallar por la misma causa.',
                  en: 'The chip retry can’t find a number the paper doesn’t have. The dose retry may help at times, but each new record would fail again for the same cause.',
                },
              },
              {
                id: 'both-examples',
                text: {
                  es: 'Un ejemplo con un chip bien leído, y otro con una dosis escrita en su casilla.',
                  en: 'An example with a chip read correctly, and another with a dose written in its box.',
                },
                correct: false,
                why: {
                  es: 'Los dos ejemplos muestran casos que ya salen bien. El campo del chip seguiría exigiendo un número, y la dosis en un párrafo seguiría sin aparecer en el prompt.',
                  en: 'Both examples show cases that already come out right. The chip field would still demand a number, and the prompt would still have no dose in a paragraph.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'retry-what-the-paper-answers',
      title: {
        es: 'Reintente lo que el papel puede contestar',
        en: 'Retry what the paper can answer',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Con `strict: true`, cada factura llega con la forma del esquema.[^api-strict-tool-use] Pero el esquema acepta cualquier número como total. Un 9,900 donde el papel dice 9,400 tiene la forma correcta y es falso. Es un [[semantic-error|error de significado]] (semantic error), y lo busca el código. Por eso la herramienta de facturas pide dos totales: `stated_total`, el que está impreso, y `calculated_total`, la suma de las líneas. Si no coinciden, el dato no pasa.',
            en: 'With `strict: true`, every invoice comes back in the shape of the schema.[^api-strict-tool-use] But the schema accepts any number as the total. A 9,900 where the paper says 9,400 has the right shape and is false. It is a [[semantic-error|semantic error]] (error de significado), and code looks for it. That is why the invoice tool asks for two totals: `stated_total`, the printed one, and `calculated_total`, the sum of the lines. If they don’t match, the value doesn’t pass.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Entonces el programa hace un [[feedback-retry|reintento con el error]] (retry with error feedback). Lleva tres cosas: el documento original, la extracción que falló y el error exacto.[^ccar-f-guide] La API no recuerda la solicitud anterior, así que todo viaja otra vez.[^api-working-with-messages] Busque las tres en el mensaje. El error vuelve como resultado de la herramienta, con `is_error`.[^api-handle-tool-calls]',
            en: 'The program then makes a [[feedback-retry|retry with error feedback]] (reintento con el error). It carries three things: the original document, the extraction that failed and the exact error.[^ccar-f-guide] The API doesn’t remember the previous request, so all of it travels again.[^api-working-with-messages] Find the three in the message. The error goes back as the result of the tool, with `is_error`.[^api-handle-tool-calls]',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'Los mensajes del reintento',
            en: 'The messages of the retry',
          },
          code: {
            es: `[
  { "role": "user", "content": "<document>Factura 3318…</document>" },
  { "role": "assistant", "content": [
    { "type": "tool_use", "id": "toolu_01K4", "name": "record_invoice",
      "input": {
        "line_amounts": [6200, 2480, 720],
        "calculated_total": 9400,
        "stated_total": 9900
      } }
  ] },
  { "role": "user", "content": [
    { "type": "tool_result", "tool_use_id": "toolu_01K4",
      "is_error": true,
      "content": "Las líneas suman 9400 y stated_total es 9900." }
  ] }
]`,
            en: `[
  { "role": "user", "content": "<document>Invoice 3318…</document>" },
  { "role": "assistant", "content": [
    { "type": "tool_use", "id": "toolu_01K4", "name": "record_invoice",
      "input": {
        "line_amounts": [6200, 2480, 720],
        "calculated_total": 9400,
        "stated_total": 9900
      } }
  ] },
  { "role": "user", "content": [
    { "type": "tool_result", "tool_use_id": "toolu_01K4",
      "is_error": true,
      "content": "The lines add up to 9400; stated_total is 9900." }
  ] }
]`,
          },
          highlight: [2, 6, 7, 8, 13, 14],
        },
        {
          kind: 'text',
          body: {
            es: 'Claude volvió a mirar el papel y corrigió el total. Un reintento puede corregir lo que se leyó o se escribió mal. Si el papel no trae el dato, otro intento tampoco lo encuentra.[^ccar-f-guide]',
            en: 'Claude looked at the paper again and corrected the total. A retry can fix what was read or written wrong. If the paper doesn’t have the value, another attempt won’t find it either.[^ccar-f-guide]',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Qué hacer con cada falla',
            en: 'What to do with each failure',
          },
          columns: [
            { es: 'Qué falló', en: 'What failed' },
            { es: 'Qué hacer', en: 'What to do' },
          ],
          rows: [
            [
              {
                es: 'Las líneas no suman el total',
                en: 'The lines don’t add up to the total',
              },
              {
                es: 'Reintentar con las dos cifras',
                en: 'Retry with both figures',
              },
            ],
            [
              {
                es: 'Un peso llega en toneladas y se pidió en kilos',
                en: 'A weight arrives in tons and kilos were asked for',
              },
              {
                es: 'Reintentar con el formato que se espera',
                en: 'Retry with the format you expect',
              },
            ],
            [
              {
                es: 'La respuesta se cortó, con `stop_reason` en `max_tokens`',
                en: 'The response was cut off, with `stop_reason` set to `max_tokens`',
              },
              {
                es: 'Repetir la solicitud con un límite mayor[^api-stop-reasons]',
                en: 'Repeat the request with a higher limit[^api-stop-reasons]',
              },
            ],
            [
              {
                es: 'El certificado no dice dónde se fabricó la mercancía',
                en: 'The certificate doesn’t say where the goods were made',
              },
              {
                es: 'Guardar `null` y pedir el dato al cliente',
                en: 'Keep `null` and ask the client for it',
              },
            ],
            [
              {
                es: 'El mismo papel da dos pesos distintos',
                en: 'The same paper gives two different weights',
              },
              {
                es: 'Marcar `conflict_detected` y pasarlo a una persona',
                en: 'Set `conflict_detected` and pass it to a person',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: '`conflict_detected` es un campo de sí o no. Claude lo marca cuando el documento se contradice,[^ccar-f-guide] y guarda los dos valores en lugar de elegir uno. Quien revisa ve los dos y decide.',
            en: '`conflict_detected` is a yes-or-no field. Claude sets it when the document contradicts itself,[^ccar-f-guide] and keeps both values instead of picking one. Whoever reviews it sees both and decides.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El programa también avisa cuando algo le parece raro, y la gente empezó a descartar los avisos. Cada uno lleva ahora `detected_pattern`, el nombre de lo que lo disparó.[^ccar-f-guide] En una semana descartaron 60, y 48 tenían el mismo patrón: totales que diferían en un centavo por el redondeo. Renato corrigió esa regla y dejó las demás.',
            en: 'The program also raises an alert when something looks odd, and people started to dismiss the alerts. Each one now carries `detected_pattern`, the name of what triggered it.[^ccar-f-guide] In one week they dismissed 60, and 48 had the same pattern: totals that were one cent apart because of rounding. Renato fixed that rule and left the others.',
          },
        },
      ],
    },
    {
      id: 'what-waits-and-who-looks',
      title: {
        es: 'Decida qué puede esperar y qué ve una persona',
        en: 'Decide what can wait and what a person sees',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Un camión detenido en la frontera necesita sus datos en minutos, así que esos documentos van por la API sincrónica (synchronous API). Para los demás, la agencia promete un plazo (SLA) de 48 horas, y pueden ir en un [[message-batch|lote]] (batch). Con la Message Batches API cuestan la mitad, pero un lote puede tardar hasta 24 horas.[^api-batch-processing] La mayoría de los lotes termina en menos de una hora, pero Renato calcula con las 24.',
            en: 'A truck held at the border needs its data in minutes, so those documents go through the synchronous API. For the rest, the agency promises an SLA (plazo) of 48 hours, and they can go in a [[message-batch|batch]] (lote). With the Message Batches API they cost half as much, but a batch can take up to 24 hours.[^api-batch-processing] Most batches finish in less than an hour, but Renato plans for the 24.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Envía un lote cada 12 horas. En el peor caso, un documento espera 12 a que salga el lote y 24 a que termine. Son 36, y quedan 12 para los reintentos y la revisión. Con un lote al día serían 48, y no quedaría tiempo para nada más. Antes del primero probó el prompt con 100 documentos variados, porque un error del prompt en miles de documentos se paga dos veces.',
            en: 'He sends a batch every 12 hours. In the worst case, a document waits 12 for the batch to go out and 24 for it to finish. That is 36, which leaves 12 for retries and review. With one batch a day it would be 48, with no time left for anything else. Before the first one he tried the prompt on 100 varied documents, because a mistake in the prompt across thousands of documents is paid for twice.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Los resultados llegan en cualquier orden. Cada solicitud lleva un `custom_id`, como `cert-20418`, que une el resultado con su papel.[^api-batch-processing] Con él se reenvía solo lo que falló. Un documento que supera el límite de contexto (context limit) se parte,[^ccar-f-guide] y cada parte lleva su propio `custom_id`. Lo que venció sin procesarse (`expired`) se envía otra vez sin cambios.',
            en: 'Results arrive in any order. Each request carries a `custom_id`, such as `cert-20418`, that ties the result to its paper.[^api-batch-processing] With it, only what failed gets sent again. A document over the context limit (límite de contexto) is split,[^ccar-f-guide] and each part gets its own `custom_id`. One that expired without being processed (`expired`) is sent again with no changes.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Un lote no puede detenerse a mitad de una solicitud para que su programa ejecute una herramienta y siga.[^ccar-f-guide] `record_certificate` no da problema, porque la llamada ya trae los datos y ahí termina. Un resultado `succeeded` dice que Claude contestó, y la validación corre después. Cada reintento es una solicitud nueva, y va por la API sincrónica, porque un segundo lote podría tardar otras 24 horas.',
            en: 'A batch can’t stop in the middle of a request so that your program runs a tool and then go on.[^ccar-f-guide] `record_certificate` is no problem, because the call already brings the data and the work ends there. A `succeeded` result says that Claude answered, and validation runs afterward. Each retry is a new request, and it goes through the synchronous API, because a second batch could take another 24 hours.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Con la herramienta y los ejemplos nuevos, Renato comprobó otros 50 orígenes, de certificados que no había usado para corregir el prompt. Los usados dirían poco, porque el prompt se escribió mirándolos. De los 50, 48 estaban bien, y los 2 malos tenían menos de 80% de confianza. Puso el umbral en 90%, porque 50 datos son pocos para ajustarlo más.',
            en: 'With the new tool and examples, Renato checked another 50 origins, from certificates he hadn’t used to correct the prompt. The used ones would say little, because the prompt was written by looking at them. Of the 50, 48 were right, and the 2 wrong ones had less than 80% confidence. He set the threshold at 90%, because 50 values are too few to cut it closer.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Las 24 horas de revisión empiezan por los documentos que se contradicen y los datos de confianza baja. Una parte queda reservada cada semana para comprobar 50 datos de cada campo entre los que pasaron solos. Esa muestra dice cuántos errores pasan y muestra los que nadie esperaba.[^ccar-f-guide]',
            en: 'The 24 hours of review start with the documents that contradict themselves and the values with low confidence. Part of the time is set aside every week to check 50 values of each field among those that passed with no review. That sample tells how many mistakes get through, and shows the ones nobody expected.[^ccar-f-guide]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-same-sixty-slips',
            type: 'single',
            objective: 'measure-by-segment',
            prompt: {
              es: 'Acuarios Marisma extrae la temperatura del agua de las guías de sus proveedores. En las de un proveedor salía mal a menudo. El equipo tomó 60 de esas guías, corrigió el prompt mirándolas y puso tres como ejemplos. Midió otra vez con las mismas 60 y acertó en 59. Quiere dejar de revisar ese campo. ¿Qué conviene hacer antes?',
              en: 'Acuarios Marisma extracts the water temperature from its suppliers’ delivery slips. On one supplier’s slips it often came out wrong. The team took 60 of those slips, corrected the prompt while looking at them, and used three as examples. It measured again with the same 60 and got 59 right. It wants to stop reviewing that field. What should it do first?',
            },
            options: [
              {
                id: 'new-slips-same-supplier',
                text: {
                  es: 'Comprobar otras guías de ese proveedor, que nadie usó para corregir el prompt.',
                  en: 'Check other slips from that supplier, which nobody used to correct the prompt.',
                },
                correct: true,
                why: {
                  es: 'El prompt se ajustó a esas 60, así que acertar en ellas dice poco de las próximas. Unas guías nuevas del mismo proveedor muestran si el arreglo sirve para las demás.',
                  en: 'The prompt was fitted to those 60, so getting them right says little about the next ones. New slips from the same supplier show whether the fix works for the rest.',
                },
              },
              {
                id: 'random-all-suppliers',
                text: {
                  es: 'Comprobar 60 guías al azar entre las de todos los proveedores de la empresa.',
                  en: 'Check 60 slips at random from those of all the company’s suppliers.',
                },
                correct: false,
                why: {
                  es: 'Entre todas, quizá entren una o dos del proveedor que fallaba. El resultado hablaría de los demás, que no eran el problema.',
                  en: 'Among all of them, perhaps one or two would come from the supplier that was failing. The result would speak of the others, which weren’t the problem.',
                },
              },
              {
                id: 'trust-high-confidence',
                text: {
                  es: 'Dejar pasar solo las guías en que el modelo dé una confianza de 95% o más.',
                  en: 'Let through only the slips where the model gives a confidence of 95% or more.',
                },
                correct: false,
                why: {
                  es: 'Nadie ha comparado esa confianza con guías comprobadas de este proveedor. El 95% es un número que escribe el modelo y puede acompañar a un dato falso.',
                  en: 'Nobody has compared that confidence with checked slips from this supplier. The 95% is a number the model writes, and it can come with a false value.',
                },
              },
              {
                id: 'fix-the-last-one',
                text: {
                  es: 'Agregar como ejemplo la guía que falló y medir otra vez, hasta acertar en las 60.',
                  en: 'Add the slip that failed as an example and measure again, until all 60 are right.',
                },
                correct: false,
                why: {
                  es: 'Llegar a 60 de 60 ajustaría más el prompt a las guías que ya conoce. El equipo seguiría sin saber qué pasa con las que no ha visto.',
                  en: 'Reaching 60 out of 60 would fit the prompt even more to the slips it knows. The team still wouldn’t know what happens with the ones it hasn’t seen.',
                },
              },
            ],
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Qué cambiar según lo que se ve',
            en: 'What to change, by what you see',
          },
          columns: [
            { es: 'Lo que se ve', en: 'What you see' },
            { es: 'Qué cambiar', en: 'What to change' },
          ],
          rows: [
            [
              {
                es: 'Buen promedio y quejas de un solo tipo de documento',
                en: 'A good average, and complaints about one document type',
              },
              {
                es: 'Medir por tipo y por campo, con una muestra de cada uno',
                en: 'Measure by type and by field, with a sample of each',
              },
            ],
            [
              {
                es: 'Un dato que el papel no trae aparece inventado',
                en: 'A value the paper doesn’t have comes back made up',
              },
              {
                es: 'Que el campo admita `null`',
                en: 'Let the field accept `null`',
              },
            ],
            [
              {
                es: 'Un campo llega vacío y el dato estaba en un párrafo',
                en: 'A field is empty and the value was in a paragraph',
              },
              {
                es: 'Un ejemplo con esa forma de documento',
                en: 'An example with that shape of document',
              },
            ],
            [
              {
                es: 'El mismo dato llega escrito de varias maneras',
                en: 'The same value arrives written in several ways',
              },
              {
                es: 'Una regla de formato en el prompt',
                en: 'A format rule in the prompt',
              },
            ],
            [
              {
                es: 'Llega un comentario en lugar de datos',
                en: 'A comment arrives instead of data',
              },
              {
                es: '`tool_choice` con `any`',
                en: '`tool_choice` set to `any`',
              },
            ],
            [
              {
                es: 'El JSON es válido y las cifras no cuadran',
                en: 'The JSON is valid and the figures don’t add up',
              },
              {
                es: 'Una comprobación en código y un reintento con el error',
                en: 'A check in code and a retry with the error',
              },
            ],
            [
              {
                es: 'Tres reintentos y el campo sigue vacío',
                en: 'Three retries and the field is still empty',
              },
              {
                es: 'Ver si el papel trae el dato, y pedirlo si no',
                en: 'See whether the paper has the value, and ask for it if not',
              },
            ],
          ],
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'Un buen promedio puede esconder un campo que falla. Mida por tipo de documento y por campo antes de reducir la revisión humana.',
      en: 'A good average can hide a field that fails. Measure by document type and by field before you reduce human review.',
    },
    {
      es: 'La confianza sirve después de compararla con datos comprobados, campo por campo. Si el modelo se equivoca con confianza alta, ningún umbral sirve.',
      en: 'Confidence is useful once you compare it with checked data, field by field. If the model is wrong with high confidence, no threshold works.',
    },
    {
      es: 'Si el dato falta en el papel, el campo admite `null`. Si está y llega vacío, agregue un ejemplo con esa forma de documento y su motivo.',
      en: 'If the paper doesn’t have the value, the field accepts `null`. If it has it and the field comes back empty, add an example with that shape of document and its reason.',
    },
    {
      es: 'Un reintento lleva el documento, la extracción que falló y el error exacto. No encuentra un dato que el papel no trae.',
      en: 'A retry carries the document, the extraction that failed and the exact error. It can’t find a value the paper doesn’t have.',
    },
    {
      es: 'Un lote cuesta la mitad y puede tardar 24 horas. Sume la espera hasta que sale, las 24 horas y el trabajo posterior, y compare con el plazo.',
      en: 'A batch costs half as much and can take 24 hours. Add the wait until it goes out, the 24 hours and the work after it, and compare with the deadline.',
    },
    {
      es: 'Siga comprobando cada semana una muestra por campo de lo que pasa solo. Ahí aparecen los errores nuevos.',
      en: 'Keep checking a sample by field, every week, of what passes with no review. New mistakes show up there.',
    },
  ],
  terms: [
    {
      id: 'confidence-threshold',
      term: { es: 'umbral de confianza', en: 'confidence threshold' },
      definition: {
        es: 'Confianza desde la que un dato pasa sin revisión. Los que quedan por debajo van a una persona.',
        en: 'The confidence from which a value passes with no review. Values below it go to a person.',
      },
    },
    {
      id: 'stratified-sample',
      term: { es: 'muestreo estratificado', en: 'stratified sampling' },
      definition: {
        es: 'Separar los datos en grupos, como el campo o el tipo de documento, y sacar una muestra al azar de cada uno. Así se ven los grupos pequeños.',
        en: 'Splitting the data into groups, such as the field or the document type, and taking a random sample from each one. It makes small groups visible.',
      },
    },
    {
      id: 'calibrate',
      term: { es: 'calibrar', en: 'calibrate' },
      definition: {
        es: 'Comparar la confianza que da el modelo con datos que una persona ya comprobó, para saber qué umbral funciona en cada campo.',
        en: 'To compare the confidence the model gives with data a person has already checked, so you know which threshold works for each field.',
      },
    },
    {
      id: 'extraction-tool',
      term: { es: 'herramienta de extracción', en: 'extraction tool' },
      definition: {
        es: 'Herramienta que existe para que Claude entregue datos con la forma de un esquema. El programa los lee en el `input` de la llamada (`tool_use`).',
        en: 'A tool that exists so Claude can hand over data in the shape of a schema. The program reads it in the `input` of the call (`tool_use`).',
      },
    },
    {
      id: 'few-shot',
      term: {
        es: 'unos pocos ejemplos (few-shot)',
        en: 'few-shot examples',
      },
      definition: {
        es: 'Casos resueltos que van en el prompt, con su entrada, su salida y el motivo, para que el modelo siga el mismo criterio.',
        en: 'Solved cases placed in the prompt, with their input, their output and the reason, so the model follows the same judgment.',
      },
    },
    {
      id: 'semantic-error',
      term: { es: 'error de significado', en: 'semantic error' },
      definition: {
        es: 'Dato con la forma correcta que dice algo falso, como un total que no es la suma de sus líneas.',
        en: 'A value in the right shape that says something false, such as a total that isn’t the sum of its lines.',
      },
    },
    {
      id: 'feedback-retry',
      term: {
        es: 'reintento con el error',
        en: 'retry with error feedback',
      },
      definition: {
        es: 'Nueva solicitud que lleva el documento original, la extracción que falló y el error exacto que encontró el código.',
        en: 'A new request that carries the original document, the extraction that failed and the exact error the code found.',
      },
    },
    {
      id: 'message-batch',
      term: { es: 'lote', en: 'batch' },
      definition: {
        es: 'Grupo de solicitudes que se envían juntas a la Message Batches API. Cuesta la mitad y puede tardar hasta 24 horas.',
        en: 'A group of requests sent together to the Message Batches API. It costs half as much and can take up to 24 hours.',
      },
    },
  ],

  practice: [
    {
      id: 'practice-driving-test-sheets',
      type: 'single',
      objective: 'plan-the-batch',
      prompt: {
        es: 'La autoescuela Volante envió 3,000 hojas de examen en un lote para extraer las notas. Los 3,000 resultados dicen `succeeded` y el programa los guardó todos. Una semana después descubrieron 90 hojas en las que las notas parciales no suman la nota final. ¿Qué paso falta?',
        en: 'The Volante driving school sent 3,000 test sheets in a batch to extract the marks. All 3,000 results say `succeeded`, and the program saved every one. A week later the school found 90 sheets where the partial marks don’t add up to the final mark. Which step is missing?',
      },
      hint: {
        es: '¿Qué dice `succeeded` sobre la solicitud, y qué dice sobre las notas?',
        en: 'What does `succeeded` say about the request, and what does it say about the marks?',
      },
      options: [
        {
          id: 'validate-and-resend',
          text: {
            es: 'Validar cada resultado en código y reenviar por `custom_id` los malos.',
            en: 'Validate each result in code, and resend the bad ones by `custom_id`.',
          },
          correct: true,
          why: {
            es: '`succeeded` dice que Claude contestó, y nadie había comprobado qué contestó. El código suma las notas, y el `custom_id` dice qué hojas reenviar junto con el error.',
            en: '`succeeded` says that Claude answered, and nobody had checked what it answered. The code adds up the marks, and the `custom_id` says which sheets to resend with the error.',
          },
        },
        {
          id: 'wait-until-ended',
          text: {
            es: 'Esperar a que termine el lote entero antes de leer el primer resultado.',
            en: 'Wait for the whole batch to finish before reading the first result.',
          },
          correct: false,
          why: {
            es: 'Los resultados se leen cuando el lote termina, y aquí ya había terminado. Una suma falsa sigue siendo falsa después de esperar.',
            en: 'Results are read once the batch finishes, and this one already had. A false sum is still false after a wait.',
          },
        },
        {
          id: 'go-synchronous',
          text: {
            es: 'Pasar a la API sincrónica, que devuelve un error si las notas no suman.',
            en: 'Move to the synchronous API, which returns an error if the marks don’t add up.',
          },
          correct: false,
          why: {
            es: 'Ninguna de las dos vías revisa el significado de los datos. La escuela pagaría el doble y tendría que sumar las notas igual.',
            en: 'Neither route checks the meaning of the data. The school would pay twice as much and still have to add up the marks.',
          },
        },
        {
          id: 'send-twice',
          text: {
            es: 'Enviar el lote dos veces y guardar los resultados de la segunda vuelta.',
            en: 'Send the batch twice and save the results of the second round.',
          },
          correct: false,
          why: {
            es: 'La segunda vuelta puede equivocarse en otras hojas, y nadie lo sabría. Costaría lo mismo que la primera, y 2,910 hojas ya estaban bien.',
            en: 'The second round can get other sheets wrong, and nobody would know. It would cost as much as the first, and 2,910 sheets were already right.',
          },
        },
      ],
    },
    {
      id: 'practice-two-column-returns',
      type: 'single',
      objective: 'measure-by-segment',
      prompt: {
        es: 'Librerías Tintero extrae las cantidades de las hojas de devolución de sus 40 tiendas. Comprobó 800 cantidades al azar y el 99% estaba bien. Tres tiendas usan otra hoja, con una columna de vendidos y otra de devueltos. De esas hojas sale el 3% de las cantidades, y una de las tres tiendas dice que muchas de sus cantidades llegan mal. La empresa quiere dejar de revisar. ¿Qué conviene hacer antes?',
        en: 'The Tintero bookstores extract the quantities from the return slips of their 40 stores. The company checked 800 quantities at random and 99% were right. Three stores use another slip, with one column for sold and one for returned. Those slips hold 3% of the quantities, and one of the three stores says many of its own come out wrong. The company wants to stop reviewing. What should it do first?',
      },
      hint: {
        es: 'Calcule cuántas de las 800 cantidades salieron de la hoja de dos columnas.',
        en: 'Work out how many of the 800 quantities came from the two-column slip.',
      },
      options: [
        {
          id: 'sample-that-slip',
          text: {
            es: 'Comprobar una muestra propia de esa hoja y medir su acierto por separado.',
            en: 'Check a separate sample of that slip and measure its accuracy apart.',
          },
          correct: true,
          why: {
            es: 'Entre 800 cantidades al azar entraron unas 24 de esa hoja, y casi no mueven el promedio. Con su propia muestra se sabe si la queja es cierta y dónde hace falta la revisión.',
            en: 'About 24 of the 800 random quantities came from that slip, and they hardly move the average. A sample of its own shows whether the complaint is true and where review is needed.',
          },
        },
        {
          id: 'bigger-random',
          text: {
            es: 'Comprobar 5,000 cantidades al azar y ver si el promedio sigue en 99%.',
            en: 'Check 5,000 quantities at random and see whether the average stays at 99%.',
          },
          correct: false,
          why: {
            es: 'Una muestra mayor mide mejor el mismo promedio. Esa hoja seguiría siendo 3 de cada 100, y su problema seguiría escondido.',
            en: 'A larger sample measures the same average better. That slip would still be 3 in 100, and its problem would stay hidden.',
          },
        },
        {
          id: 'pass-high-confidence',
          text: {
            es: 'Dejar pasar las cantidades con confianza de 90% o más y revisar las demás.',
            en: 'Let quantities with 90% confidence or more pass, and review the others.',
          },
          correct: false,
          why: {
            es: 'Nadie ha comprobado si la confianza acierta en esa hoja. Si el modelo toma la columna equivocada y está seguro, esas cantidades pasarían sin revisión.',
            en: 'Nobody has checked whether confidence can be trusted on that slip. If the model takes the wrong column and is sure, those quantities would pass with no review.',
          },
        },
        {
          id: 'bigger-model',
          text: {
            es: 'Cambiar a un modelo más grande y comprobar otras 800 cantidades al azar.',
            en: 'Switch to a bigger model and check another 800 quantities at random.',
          },
          correct: false,
          why: {
            es: 'Puede que otro modelo lea mejor, pero el promedio de todas las tiendas no lo mostraría. La empresa seguiría sin saber qué pasa con esa hoja.',
            en: 'Another model may read better, but the average of all the stores wouldn’t show it. The company still wouldn’t know what happens with that slip.',
          },
        },
      ],
    },
    {
      id: 'practice-one-city-field',
      type: 'single',
      objective: 'design-the-form',
      prompt: {
        es: 'Viajes Lienzo extrae de cada reserva un campo, `city`, que debe traer la ciudad de destino. El esquema es estricto, y el campo no tiene descripción. Las reservas nombran también la ciudad de salida, y en 3 de cada 10 llega esa, con confianza alta. La agencia vende viajes de ida y vuelta entre las mismas doce ciudades. ¿Qué conviene cambiar primero?',
        en: 'The travel agency Viajes Lienzo extracts one field from each booking, `city`, which should hold the destination. The schema is strict, and the field has no description. Bookings also name the departure city, and in 3 out of 10 that is the one that comes back, with high confidence. The agency sells trips in both directions between the same twelve cities. What should change first?',
      },
      hint: {
        es: 'Póngase en el lugar de Claude: ¿cómo sabe cuál de las dos ciudades se le pide?',
        en: 'Put yourself in Claude’s place: how does it know which of the two cities is wanted?',
      },
      options: [
        {
          id: 'two-described-fields',
          text: {
            es: 'Pedir la salida y el destino en dos campos, cada uno con su descripción.',
            en: 'Ask for the departure and the destination in two fields, each with a description.',
          },
          correct: true,
          why: {
            es: 'El documento trae dos ciudades y el formulario tenía un solo lugar, sin decir para cuál. Con dos campos descritos, cada ciudad va al suyo.',
            en: 'The document has two cities and the form had a single place, without saying for which. With two described fields, each city goes in its own.',
          },
        },
        {
          id: 'closed-city-list',
          text: {
            es: 'Cambiar `city` por una lista cerrada con las doce ciudades de la agencia.',
            en: 'Turn `city` into a closed list with the agency’s twelve cities.',
          },
          correct: false,
          why: {
            es: 'La ciudad de salida también está entre las doce, así que la lista la aceptaría. Claude seguiría sin saber cuál de las dos se le pide.',
            en: 'The departure city is one of the twelve as well, so the list would accept it. Claude still wouldn’t know which of the two it is being asked for.',
          },
        },
        {
          id: 'raise-the-threshold',
          text: {
            es: 'Subir el umbral de confianza, para que una persona mire más reservas.',
            en: 'Raise the confidence threshold, so that a person looks at more bookings.',
          },
          correct: false,
          why: {
            es: 'Los errores llegan con confianza alta, y muchos seguirían pasando. La gente revisaría más reservas buenas sin que la causa cambiara.',
            en: 'The mistakes arrive with high confidence, and many would still get through. People would review more good bookings while the cause stayed the same.',
          },
        },
        {
          id: 'compare-two-reads',
          text: {
            es: 'Extraer cada reserva dos veces y guardar la ciudad cuando las dos coincidan.',
            en: 'Extract each booking twice, and save the city when the two answers match.',
          },
          correct: false,
          why: {
            es: 'Las dos lecturas reciben la misma pregunta confusa y pueden coincidir en la ciudad equivocada. Cada reserva costaría el doble.',
            en: 'Both readings get the same confusing question and can agree on the wrong city. Every booking would cost twice as much.',
          },
        },
      ],
    },
    {
      id: 'practice-wind-limit',
      type: 'single',
      objective: 'teach-with-examples',
      prompt: {
        es: 'Carpa Blanca alquila carpas para fiestas y extrae de cada ficha técnica el viento máximo, `wind_limit`, un campo que admite `null`. Las fichas en prosa llegaban vacías aunque traían el dato. El equipo agregó tres ejemplos en prosa, todos con su número, y esas fichas ya salen bien. Ahora, las fichas que no dan ningún límite llegan con uno inventado. ¿Qué cambio conviene?',
        en: 'Carpa Blanca rents out party tents and extracts the maximum wind from each data sheet, in `wind_limit`, a field that accepts `null`. Sheets written in prose used to come back empty even though they had the value. The team added three examples in prose, all with their number, and those sheets now come out right. But sheets that give no limit now come back with a made-up one. Which change fits?',
      },
      hint: {
        es: 'Mire en qué termina cada uno de los tres ejemplos.',
        en: 'Look at what each of the three examples ends in.',
      },
      options: [
        {
          id: 'one-without-limit',
          text: {
            es: 'Cambiar un ejemplo por una ficha sin límite, con `null` y el motivo.',
            en: 'Swap one example for a sheet with no limit, with `null` and the reason.',
          },
          correct: true,
          why: {
            es: 'Los tres ejemplos terminan en un número, y Claude aprendió que siempre hay uno. Uno que termina en `null` muestra cuándo no hay dato, y los otros dos conservan lo ganado.',
            en: 'All three examples end in a number, and Claude learned that there always is one. One that ends in `null` shows when there is no value, and the other two keep what was gained.',
          },
        },
        {
          id: 'remove-examples',
          text: {
            es: 'Quitar los ejemplos y explicar los dos casos con más detalle en el prompt.',
            en: 'Remove the examples and explain both cases in more detail in the prompt.',
          },
          correct: false,
          why: {
            es: 'Las fichas en prosa volverían a llegar vacías, porque los ejemplos fueron lo que las corrigió. Lo que falta es un ejemplo del otro caso.',
            en: 'The sheets in prose would come back empty again, because the examples are what corrected them. What’s missing is an example of the other case.',
          },
        },
        {
          id: 'more-of-the-same',
          text: {
            es: 'Agregar seis ejemplos en prosa, con otras carpas y otros números.',
            en: 'Add six more examples in prose, with other tents and other numbers.',
          },
          correct: false,
          why: {
            es: 'Nueve ejemplos con número refuerzan la idea de que siempre hay uno. Cuenta más que sean distintos que sumar otros iguales.',
            en: 'Nine examples with a number strengthen the idea that there always is one. Variety counts for more than adding others like them.',
          },
        },
        {
          id: 'low-confidence-review',
          text: {
            es: 'Enviar a una persona las fichas con confianza baja en ese campo.',
            en: 'Send the sheets with low confidence in that field to a person.',
          },
          correct: false,
          why: {
            es: 'Nadie ha comprobado que Claude dude cuando inventa un límite, y los inventados pueden llegar con confianza alta. Los ejemplos seguirían enseñando que siempre hay un número.',
            en: 'Nobody has checked that Claude is in doubt when it makes up a limit, and the made-up ones can arrive with high confidence. The examples would keep teaching that there always is a number.',
          },
        },
      ],
    },
    {
      id: 'practice-paint-formulas',
      type: 'single',
      objective: 'check-and-retry',
      prompt: {
        es: 'Pinturas Arcilla extrae fórmulas de color de hojas impresas: cada pigmento con su porcentaje. En la hoja, los porcentajes siempre suman 100. La herramienta ya usa `strict: true` y el JSON siempre es válido, pero algunas fórmulas llegan sumando 112, porque Claude leyó mal una línea. ¿Qué diseño detecta esas fórmulas y ayuda a corregirlas?',
        en: 'Pinturas Arcilla extracts color formulas from printed sheets: each pigment with its percentage. On the sheet, the percentages always add up to 100. The tool already uses `strict: true` and the JSON is always valid, but some formulas come back adding up to 112, because Claude misread a line. Which design detects those formulas and helps correct them?',
      },
      hint: {
        es: 'En la hoja hay una regla que el código puede comprobar sin ayuda del modelo.',
        en: 'The sheet follows a rule that code can check without help from the model.',
      },
      options: [
        {
          id: 'sum-and-retry',
          text: {
            es: 'Sumar en código y, si no da 100, reintentar con hoja, fórmula y suma.',
            en: 'Add them in code and, if not 100, retry with the sheet, formula and sum.',
          },
          correct: true,
          why: {
            es: 'La suma falsa es un error de significado, y el esquema no suma. El código la encuentra siempre, y la cifra exacta le dice a Claude qué tiene que volver a leer.',
            en: 'The false sum is a semantic error, and a schema doesn’t add. The code finds it every time, and the exact figure tells Claude what it has to read again.',
          },
        },
        {
          id: 'number-description',
          text: {
            es: 'Describir cada porcentaje en el esquema como un número entre 0 y 100.',
            en: 'Describe each percentage in the schema as a number between 0 and 100.',
          },
          correct: false,
          why: {
            es: 'Cada porcentaje por separado ya es un número posible. Un 24 leído como 36 cabe entre 0 y 100, y la fórmula seguiría sumando 112.',
            en: 'Each percentage on its own is already a possible number. A 24 read as 36 fits between 0 and 100, and the formula would still add up to 112.',
          },
        },
        {
          id: 'more-examples',
          text: {
            es: 'Agregar al prompt tres ejemplos de hojas cuyos porcentajes suman 100.',
            en: 'Add three examples to the prompt of sheets whose percentages add up to 100.',
          },
          correct: false,
          why: {
            es: 'Los ejemplos pueden mejorar la lectura, pero nada compara cada fórmula con 100. Las que fallen seguirían pasando sin que nadie lo note.',
            en: 'The examples may improve the reading, but nothing compares each formula with 100. Those that fail would still get through unnoticed.',
          },
        },
        {
          id: 'retry-no-detail',
          text: {
            es: 'Reintentar las fórmulas de confianza baja con el mensaje «revise los datos».',
            en: 'Retry the formulas with low confidence, with the message “check the data”.',
          },
          correct: false,
          why: {
            es: 'Una línea mal leída puede tener confianza alta, y esa fórmula pasaría. El mensaje tampoco dice qué no cuadra, así que Claude no sabe dónde mirar.',
            en: 'A misread line can have high confidence, and that formula would pass. The message doesn’t say what doesn’t add up either, so Claude doesn’t know where to look.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-piano-intake',
      type: 'single',
      objective: 'design-the-form',
      prompt: {
        es: 'Pianos Arpegio restaura pianos y extrae tres datos de cada hoja de ingreso. El número de serie está en todas. La fecha de la última afinación falta en algunas. El daño casi siempre es `strings`, `keys` o `wood`, y a veces es otro que nadie previó. El taller cuenta los pianos por tipo de daño. ¿Qué esquema conviene?',
        en: 'Pianos Arpegio restores pianos and extracts three values from each intake sheet. The serial number is on all of them. The date of the last tuning is missing from some. The damage is nearly always `strings`, `keys` or `wood`, and sometimes it is another kind nobody foresaw. The workshop counts pianos by type of damage. Which schema fits?',
      },
      options: [
        {
          id: 'fits-each-field',
          text: {
            es: 'Serie obligatoria, fecha que admite `null` y daño en una lista con `other` y su detalle.',
            en: 'Serial number required, date that accepts `null`, and damage in a list with `other` and its detail.',
          },
          correct: true,
          why: {
            es: 'Cada campo sigue lo que la hoja puede traer. La fecha que falta se guarda como `null`, y un daño nuevo entra por `other` sin estropear el conteo.',
            en: 'Each field follows what the sheet can have. A missing date is saved as `null`, and a new kind of damage goes in as `other` without spoiling the count.',
          },
        },
        {
          id: 'all-nullable',
          text: {
            es: 'Serie y fecha que admiten `null`, y daño en una lista con los tres tipos conocidos.',
            en: 'Serial number and date that accept `null`, and damage in a list with the three known types.',
          },
          correct: false,
          why: {
            es: 'Un daño nuevo quedaría guardado con un tipo equivocado, y el taller nunca sabría cuál falta en la lista. La serie está en todas las hojas, así que no necesita `null`.',
            en: 'A new kind of damage would be saved under a wrong type, and the workshop would never learn which one the list is missing. The serial number is on every sheet, so it doesn’t need `null`.',
          },
        },
        {
          id: 'free-text-damage',
          text: {
            es: 'Serie obligatoria, fecha que admite `null` y daño en un campo de texto libre.',
            en: 'Serial number required, date that accepts `null`, and damage in a free text field.',
          },
          correct: false,
          why: {
            es: 'El mismo daño llegaría como «cuerdas rotas», «faltan cuerdas» o «encordado». Con texto libre, el taller no puede contar por tipo.',
            en: 'The same damage would arrive as “broken strings”, “missing strings” or “stringing”. With free text, the workshop can’t count by type.',
          },
        },
        {
          id: 'required-date',
          text: {
            es: 'Serie y fecha obligatorias, y daño en una lista con `other` y su detalle.',
            en: 'Serial number and date required, and damage in a list with `other` and its detail.',
          },
          correct: false,
          why: {
            es: 'Una hoja sin fecha obligaría a Claude a dar una. El resto del esquema está bien, y esa fecha inventada parecería tan cierta como las demás.',
            en: 'A sheet with no date would force Claude to give one. The rest of the schema is fine, and that made-up date would look as true as the others.',
          },
        },
      ],
    },
    {
      id: 'quiz-shipyard-two-faults',
      type: 'single',
      objective: 'design-the-form',
      prompt: {
        es: 'El astillero Zafiro recibe presupuestos, notas de entrega y garantías en un mismo buzón. Envía cada documento con tres herramientas, una por tipo, todas con `strict: true`, y con `tool_choice` en `auto`. Unas respuestas son un comentario sin datos. En las demás, la fecha llega como «3/11», «3 de noviembre» o «2026-11-03», en un campo de texto. El modelo acepta todos los valores de `tool_choice`. ¿Qué par de cambios corrige las dos fallas?',
        en: 'The Zafiro shipyard gets quotes, delivery notes and warranties in one inbox. It sends each document with three tools, one per type, all with `strict: true`, and with `tool_choice` set to `auto`. Some responses are a comment with no data. In the others, the date arrives as “11/3”, “November 3” or “2026-11-03”, in a text field. The model accepts every value of `tool_choice`. Which pair of changes fixes both faults?',
      },
      options: [
        {
          id: 'any-and-format-rule',
          text: {
            es: '`tool_choice` en `any`, y una regla en el prompt con el formato de la fecha.',
            en: '`tool_choice` set to `any`, and a rule in the prompt with the format of the date.',
          },
          correct: true,
          why: {
            es: '`any` exige una llamada y deja que Claude elija el tipo. La regla dice cómo escribir la fecha, porque para el esquema las tres formas son textos válidos.',
            en: '`any` requires a call and lets Claude pick the type. The rule says how to write the date, because for the schema all three forms are valid strings.',
          },
        },
        {
          id: 'forced-and-format-rule',
          text: {
            es: '`tool_choice` con la de presupuestos, y una regla en el prompt con el formato.',
            en: '`tool_choice` set to the quotes tool, and a rule in the prompt with the format.',
          },
          correct: false,
          why: {
            es: 'La regla sirve, pero forzar esa herramienta guardaría garantías y notas de entrega como presupuestos. Se fuerza una cuando ya se sabe qué documento llegó.',
            en: 'The rule works, but forcing that tool would save warranties and delivery notes as quotes. You force one when you already know which document has arrived.',
          },
        },
        {
          id: 'any-and-null-date',
          text: {
            es: '`tool_choice` en `any`, y una fecha que admita `null` cuando sea dudosa.',
            en: '`tool_choice` set to `any`, and a date that accepts `null` when it is in doubt.',
          },
          correct: false,
          why: {
            es: 'La fecha está en el papel en los tres casos, y `null` no le dice a Claude en qué formato escribirla. `any` sí corrige los comentarios.',
            en: 'The date is on the paper in all three cases, and `null` doesn’t tell Claude which format to write it in. `any` does fix the comments.',
          },
        },
        {
          id: 'auto-and-one-tool',
          text: {
            es: '`tool_choice` en `auto`, y una sola herramienta con los campos de los tres tipos.',
            en: '`tool_choice` set to `auto`, and a single tool with the fields of all three types.',
          },
          correct: false,
          why: {
            es: 'Con `auto`, Claude todavía puede contestar con un comentario. Una herramienta única tampoco dice cómo se escribe la fecha.',
            en: 'With `auto`, Claude can still answer with a comment. A single tool doesn’t say how to write the date either.',
          },
        },
      ],
    },
    {
      id: 'quiz-job-ads-experience',
      type: 'single',
      objective: 'teach-with-examples',
      prompt: {
        es: 'Empleos Brújula extrae de cada aviso los años de experiencia que pide. El prompt dedica una página a la regla: un número si el aviso lo da, y `null` si no. Con «3 años» acierta siempre. Con frases como «algo de recorrido» o «ideal para empezar», Claude pone a veces 0, a veces 1 y a veces `null`. Cada semana aparecen frases nuevas. ¿Qué conviene cambiar primero?',
        en: 'The job board Empleos Brújula extracts the years of experience each ad asks for. The prompt spends a page on the rule: a number if the ad gives one, and `null` if it doesn’t. With “3 years” it is always right. With phrases such as “some background” or “ideal for starting out”, Claude sometimes puts 0, sometimes 1 and sometimes `null`. New phrases show up every week. What should change first?',
      },
      options: [
        {
          id: 'few-with-reasons',
          text: {
            es: 'Agregar tres ejemplos con frases vagas, cada uno con su respuesta y el motivo.',
            en: 'Add three examples with vague phrases, each with its answer and the reason.',
          },
          correct: true,
          why: {
            es: 'La regla ya está escrita con detalle y el resultado sigue cambiando. Unos pocos ejemplos dudosos muestran cómo se aplica, y el motivo sirve para frases nuevas.',
            en: 'The rule is already written in detail and the result still changes. A few ambiguous examples show how it is applied, and the reason carries over to new phrases.',
          },
        },
        {
          id: 'list-every-phrase',
          text: {
            es: 'Agregar una lista con todas las frases vistas hasta hoy y el valor de cada una.',
            en: 'Add a list of every phrase seen so far, with the value for each one.',
          },
          correct: false,
          why: {
            es: 'La lista resolvería las frases de ayer, y cada semana llegan otras. Crecería sin enseñar el criterio que las une.',
            en: 'The list would settle yesterday’s phrases, and others arrive every week. It would keep growing without teaching the judgment they share.',
          },
        },
        {
          id: 'strict-integer',
          text: {
            es: 'Activar `strict: true` con un campo que acepte un número entero o `null`.',
            en: 'Turn on `strict: true` with a field that accepts an integer or `null`.',
          },
          correct: false,
          why: {
            es: '0, 1 y `null` ya cumplen ese esquema. El modo estricto asegura el tipo del dato y no decide cuál de los tres corresponde.',
            en: '0, 1 and `null` already fit that schema. Strict mode guarantees the type of the value and doesn’t decide which of the three is right.',
          },
        },
        {
          id: 'retry-until-number',
          text: {
            es: 'Reintentar los avisos que vuelvan con `null` hasta que traigan un número.',
            en: 'Retry the ads that come back with `null` until they have a number.',
          },
          correct: false,
          why: {
            es: 'En esos avisos `null` es la respuesta correcta, porque no dan ninguna cifra. Insistir empujaría a Claude a inventar los años.',
            en: 'For those ads `null` is the right answer, because they give no figure. Insisting would push Claude to make up the years.',
          },
        },
      ],
    },
    {
      id: 'quiz-classic-car-year',
      type: 'single',
      objective: 'check-and-retry',
      prompt: {
        es: 'Garaje Cromo extrae el año de fabricación de fichas de autos clásicos. En 6 de cada 100, el título da un año y la descripción da otro, y solo el dueño sabe cuál es el cierto. Claude devuelve uno de los dos y el esquema lo acepta. Dos compradores ya reclamaron. ¿Qué diseño conviene para esas fichas?',
        en: 'Garaje Cromo extracts the year of manufacture from classic car listings. In 6 out of 100, the title gives one year and the description gives another, and only the owner knows which is right. Claude returns one of the two and the schema accepts it. Two buyers have already complained. Which design fits those listings?',
      },
      options: [
        {
          id: 'flag-the-conflict',
          text: {
            es: 'Guardar los dos años, marcar `conflict_detected` y preguntar al dueño.',
            en: 'Save both years, set `conflict_detected` and ask the owner.',
          },
          correct: true,
          why: {
            es: 'La ficha se contradice, y ninguna lectura puede decidir cuál año es cierto. El campo deja el conflicto a la vista y lo lleva a quien sí lo sabe.',
            en: 'The listing contradicts itself, and no reading can settle which year is right. The field keeps the conflict in view and takes it to the person who knows.',
          },
        },
        {
          id: 'retry-the-year',
          text: {
            es: 'Reintentar con la ficha, el año extraído y el error «hay dos años».',
            en: 'Retry with the listing, the extracted year and the error “there are two years”.',
          },
          correct: false,
          why: {
            es: 'El reintento lleva lo que debe llevar, pero la ficha no contiene la respuesta. Claude volvería a elegir uno de los dos.',
            en: 'The retry carries what it should, but the listing doesn’t contain the answer. Claude would pick one of the two again.',
          },
        },
        {
          id: 'title-wins',
          text: {
            es: 'Pedir en el prompt que, si hay dos años, se use siempre el del título.',
            en: 'Ask in the prompt that, when there are two years, the title’s is always used.',
          },
          correct: false,
          why: {
            es: 'La regla daría siempre el mismo resultado, y sería falso cuando el título se equivoca. Nadie se enteraría de que la ficha tenía dos años.',
            en: 'The rule would always give the same result, and it would be false whenever the title is wrong. Nobody would learn that the listing had two years.',
          },
        },
        {
          id: 'most-frequent',
          text: {
            es: 'Extraer cada ficha cinco veces y guardar el año que salga más veces.',
            en: 'Extract each listing five times and save the year that comes up most.',
          },
          correct: false,
          why: {
            es: 'Cinco lecturas miden qué año llama más la atención de Claude. La repetición no trae un dato que la ficha no tiene.',
            en: 'Five readings measure which year catches Claude’s attention more. Repeating doesn’t bring in a fact the listing doesn’t have.',
          },
        },
      ],
    },
    {
      id: 'quiz-policies-second-batch',
      type: 'single',
      objective: 'plan-the-batch',
      prompt: {
        es: 'Seguros Alero promete los datos de cada póliza en 40 horas desde que la recibe. Envía un lote cada 8 horas, que puede tardar hasta 24. Al terminar, el código valida los datos, y 3 de cada 100 pólizas fallan por un formato equivocado. Esas van en un segundo lote con el error, y algunas llegan tarde. ¿Qué cambio asegura el plazo con el menor gasto?',
        en: 'Seguros Alero promises the data of each insurance policy within 40 hours of receiving it. It sends a batch every 8 hours, which can take up to 24. When it finishes, code validates the data, and 3 in every 100 policies fail because of a wrong format. Those go in a second batch with the error, and some arrive late. Which change guarantees the deadline at the lowest cost?',
      },
      options: [
        {
          id: 'retry-synchronous',
          text: {
            es: 'Enviar el primer intento en lote y los reintentos por la API sincrónica.',
            en: 'Send the first attempt in a batch and the retries through the synchronous API.',
          },
          correct: true,
          why: {
            es: 'El primer lote deja 8 horas libres, y un segundo puede necesitar 24. Por la API sincrónica, el reintento termina a tiempo y solo 3 de cada 100 pagan el precio completo.',
            en: 'The first batch leaves 8 hours free, and a second one may need 24. Through the synchronous API the retry finishes in time, and only 3 in 100 pay full price.',
          },
        },
        {
          id: 'every-four-hours',
          text: {
            es: 'Enviar un lote cada 4 horas, tanto con pólizas nuevas como con reintentos.',
            en: 'Send a batch every 4 hours, with both new policies and retries.',
          },
          correct: false,
          why: {
            es: 'Una póliza esperaría hasta 4 horas y después necesitaría dos lotes de hasta 24. Son más de 48 horas, y el plazo es de 40.',
            en: 'A policy would wait up to 4 hours and then need two batches of up to 24. That is more than 48 hours, and the deadline is 40.',
          },
        },
        {
          id: 'all-synchronous',
          text: {
            es: 'Enviar todas las pólizas por la API sincrónica, desde el primer intento.',
            en: 'Send every policy through the synchronous API, from the first attempt.',
          },
          correct: false,
          why: {
            es: 'Cumpliría el plazo, pero las 100 pagarían el precio completo. El primer intento cabe en un lote: 8 horas de espera y 24 de proceso son 32.',
            en: 'It would meet the deadline, but all 100 would pay full price. The first attempt fits in a batch: 8 hours of waiting and 24 of processing are 32.',
          },
        },
        {
          id: 'batch-right-away',
          text: {
            es: 'Enviar los reintentos en un lote propio, apenas termine la validación.',
            en: 'Send the retries in a batch of their own, as soon as validation ends.',
          },
          correct: false,
          why: {
            es: 'Se ahorraría la espera hasta el próximo envío, y no bastaría. En el peor caso quedan 8 horas, y ese lote también puede tardar 24.',
            en: 'It would save the wait until the next batch leaves, and that isn’t enough. In the worst case 8 hours are left, and that batch can also take 24.',
          },
        },
      ],
    },
    {
      id: 'quiz-mountain-permits',
      type: 'single',
      objective: 'check-and-retry',
      prompt: {
        es: 'El refugio Cordillera extrajo datos de 6,000 solicitudes de permiso. La validación aceptó 5,700. En 180, la fecha de salida llegó con el mes y el día al revés. En 120, `guide_license` es `null`, porque la persona no escribió su licencia de guía, que es obligatoria para el permiso. Queda una semana y los empleados casi no tienen tiempo. ¿Qué plan conviene?',
        en: 'The Cordillera mountain refuge extracted data from 6,000 permit applications. Validation accepted 5,700. In 180, the departure date came back with the month and the day swapped. In 120, `guide_license` is `null`, because the applicant didn’t write down the guide license, which the permit requires. There is a week left, and the staff have almost no time. Which plan fits?',
      },
      options: [
        {
          id: 'split-by-cause',
          text: {
            es: 'Reintentar las 180 con el error exacto y pedir la licencia a las 120 personas.',
            en: 'Retry the 180 with the exact error, and ask the 120 people for their license.',
          },
          correct: true,
          why: {
            es: 'Las dos fallas tienen causas distintas. La fecha está en la solicitud y Claude puede escribirla bien. La licencia no está, y solo la persona la puede dar.',
            en: 'The two failures have different causes. The date is in the application, and Claude can write it correctly. The license isn’t there, and only the applicant can give it.',
          },
        },
        {
          id: 'retry-all-300',
          text: {
            es: 'Reintentar las 300 con el error exacto y pasar a un empleado las que fallen otra vez.',
            en: 'Retry the 300 with the exact error, and pass to the staff any that fail again.',
          },
          correct: false,
          why: {
            es: 'Las 120 sin licencia fallarían otra vez, porque el reintento lee la misma hoja. Se perdería tiempo, y los empleados recibirían justo las que no pueden resolver.',
            en: 'The 120 with no license would fail again, because the retry reads the same sheet. Time would be lost, and the staff would receive the very ones they can’t settle.',
          },
        },
        {
          id: 'rerun-all',
          text: {
            es: 'Corregir el prompt con el formato de la fecha y extraer de nuevo las 6,000.',
            en: 'Correct the prompt with the date format and extract all 6,000 again.',
          },
          correct: false,
          why: {
            es: 'La regla en el prompt sirve para las próximas, pero 5,700 ya estaban bien y se pagarían otra vez. Las 120 sin licencia seguirían igual.',
            en: 'The rule in the prompt is good for the next ones, but 5,700 were already right and would be paid for again. The 120 with no license would stay the same.',
          },
        },
        {
          id: 'staff-fix-all',
          text: {
            es: 'Pasar las 300 a los empleados, para que corrijan la fecha y busquen la licencia.',
            en: 'Pass the 300 to the staff, to correct the date and look for the license.',
          },
          correct: false,
          why: {
            es: 'Los empleados casi no tienen tiempo, y un reintento puede corregir las 180 fechas. La licencia tampoco aparecería por buscarla en la solicitud.',
            en: 'The staff have almost no time, and a retry can correct the 180 dates. Looking in the application wouldn’t turn up the license either.',
          },
        },
      ],
    },
    {
      id: 'quiz-bicycle-model-year',
      type: 'single',
      objective: 'measure-by-segment',
      prompt: {
        es: 'Ciclos Estribo extrae de sus recibos el número de serie y el año del modelo. Quiere que, de cada 100 datos que pasen sin revisión, no más de 3 estén mal en ninguno de los dos campos. Comprobó a mano 600 datos de cada campo. Con confianza de 90% o más, acertó el 99% de las series y el 71% de los años. Con 98% o más, el 99% de las series y el 72% de los años. ¿Qué plan conviene hoy?',
        en: 'Ciclos Estribo extracts the serial number and the model year from its receipts. Of every 100 values that pass with no review, it wants no more than 3 to be wrong in either field. It checked 600 values of each field by hand. At 90% confidence or more, 99% of the serial numbers and 71% of the years were right. At 98% or more, 99% of the serial numbers and 72% of the years. Which plan fits today?',
      },
      options: [
        {
          id: 'years-to-a-person',
          text: {
            es: 'Dejar pasar las series desde 90% y enviar todos los años a una persona.',
            en: 'Let serial numbers pass from 90% and send every year to a person.',
          },
          correct: true,
          why: {
            es: 'En el año, la confianza alta no separa lo correcto de lo equivocado, así que ningún umbral cumple la meta. En la serie sí la cumple, y ahí se ahorra la revisión.',
            en: 'For the year, high confidence doesn’t separate right from wrong, so no threshold meets the goal. For the serial number it does, and that is where review is saved.',
          },
        },
        {
          id: 'raise-both',
          text: {
            es: 'Subir el umbral a 98% en los dos campos y revisar lo que quede debajo.',
            en: 'Raise the threshold to 98% in both fields and review what falls below.',
          },
          correct: false,
          why: {
            es: 'Con 98% o más, 28 de cada 100 años siguen mal. Además se revisarían más series, que ya estaban bien desde 90%.',
            en: 'At 98% or more, 28 in 100 years are still wrong. More serial numbers would be reviewed as well, when they were already right from 90%.',
          },
        },
        {
          id: 'average-both',
          text: {
            es: 'Usar 90% en los dos campos, porque el acierto del conjunto compensa el del año.',
            en: 'Use 90% in both fields, because their joint accuracy makes up for the year.',
          },
          correct: false,
          why: {
            es: 'El promedio de los dos campos no corrige ningún año. De cada 100 años que pasaran, 29 estarían mal.',
            en: 'The average of the two fields doesn’t correct a single year. Of every 100 years that passed, 29 would be wrong.',
          },
        },
        {
          id: 'ask-for-caution',
          text: {
            es: 'Pedir en el prompt una confianza más baja en el año y conservar el 90%.',
            en: 'Ask in the prompt for a lower confidence on the year, and keep the 90%.',
          },
          correct: false,
          why: {
            es: 'El modelo no sabe cuáles de sus años están mal, y bajar todos los números no los separa. Habría que comprobar de nuevo antes de confiar en ellos.',
            en: 'The model doesn’t know which of its years are wrong, and lowering all the numbers doesn’t separate them. They would have to be checked again before anyone trusted them.',
          },
        },
      ],
    },
    {
      id: 'quiz-pharmacy-new-prompt',
      type: 'single',
      objective: 'measure-by-segment',
      prompt: {
        es: 'Farmacias Calandria eligió un umbral de 88% con datos comprobados: de cada 100 que pasaban, 2 estaban mal. Después cambió el prompt que extrae los precios de sus proveedores. Desde entonces la confianza es más alta y pasa sin revisión el doble de datos. Nadie ha comprobado los resultados nuevos, y la gerencia quiere quedarse con ese ahorro. ¿Qué conviene hacer antes?',
        en: 'Farmacias Calandria chose a threshold of 88% with checked data: of every 100 values that passed, 2 were wrong. Then it changed the prompt that extracts its suppliers’ prices. Since then confidence is higher, and twice as many values pass with no review. Nobody has checked the new results, and management wants to keep the savings. What should happen first?',
      },
      options: [
        {
          id: 'recheck-by-field',
          text: {
            es: 'Comprobar datos de cada campo hechos con el prompt nuevo y ajustar el umbral.',
            en: 'Check values of each field made with the new prompt, and adjust the threshold.',
          },
          correct: true,
          why: {
            es: 'El 88% se eligió con las respuestas del prompt anterior. Con el nuevo, la confianza pudo subir sin que subiera el acierto, y solo los datos comprobados lo dicen.',
            en: 'The 88% was chosen with the answers of the old prompt. With the new one, confidence may have gone up without accuracy going up, and only checked data can tell.',
          },
        },
        {
          id: 'keep-the-threshold',
          text: {
            es: 'Conservar el 88%, que ya se eligió con datos comprobados a mano.',
            en: 'Keep the 88%, which was already chosen with data checked by hand.',
          },
          correct: false,
          why: {
            es: 'Esa comprobación vale para el sistema que había entonces. Si el prompt nuevo da más confianza a los mismos errores, pasarían más sin que nadie los viera.',
            en: 'That check holds for the system there was then. If the new prompt gives more confidence to the same mistakes, more would pass with nobody seeing them.',
          },
        },
        {
          id: 'match-old-volume',
          text: {
            es: 'Subir el umbral hasta que pasen tantos datos como antes del cambio.',
            en: 'Raise the threshold until as many values pass as before the change.',
          },
          correct: false,
          why: {
            es: 'Igualar la cantidad no dice cuántos están mal. El umbral puede quedar alto sin motivo, o dejar pasar un campo que ahora falla.',
            en: 'Matching the amount doesn’t say how many are wrong. The threshold could end up high for no reason, or let through a field that now fails.',
          },
        },
        {
          id: 'compare-averages',
          text: {
            es: 'Comparar la confianza promedio de los dos prompts y quedarse con la más alta.',
            en: 'Compare the average confidence of the two prompts and keep the higher one.',
          },
          correct: false,
          why: {
            es: 'La confianza la escribe el modelo, y un número más alto no prueba que acierte más. La comparación útil es con lo que dice el documento.',
            en: 'The model writes the confidence, and a higher number doesn’t prove it is right more often. The useful comparison is with what the document says.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-average',
      front: {
        es: 'Un sistema acierta el 97% de los datos. ¿Qué falta medir antes de reducir la revisión humana?',
        en: 'A system gets 97% of the values right. What is left to measure before human review is reduced?',
      },
      back: {
        es: 'El acierto por tipo de documento y por campo. El promedio puede esconder uno que falla.',
        en: 'Accuracy by document type and by field. The average can hide one that fails.',
      },
    },
    {
      id: 'card-stratified',
      front: {
        es: '¿Para qué sirve el muestreo estratificado?',
        en: 'What is stratified sampling for?',
      },
      back: {
        es: 'Para ver también los grupos pequeños: se saca una muestra al azar de cada tipo de documento o campo.',
        en: 'To see the small groups too: you take a random sample from each document type or field.',
      },
    },
    {
      id: 'card-calibrate',
      front: {
        es: '¿Cómo se elige el umbral de confianza de un campo?',
        en: 'How do you choose the confidence threshold of a field?',
      },
      back: {
        es: 'Se compara la confianza del modelo con datos de ese campo que una persona ya comprobó.',
        en: 'You compare the model’s confidence with values of that field a person has already checked.',
      },
    },
    {
      id: 'card-empty-or-made-up',
      front: {
        es: 'Un campo llega inventado y otro llega vacío aunque el dato está en un párrafo. ¿Qué cambia en cada uno?',
        en: 'One field comes back made up, and another comes back empty even though a paragraph has the value. What do you change in each?',
      },
      back: {
        es: 'En el primero, que admita `null`. En el segundo, un ejemplo con esa forma de documento y el motivo.',
        en: 'In the first, let it accept `null`. In the second, add an example with that shape of document and the reason.',
      },
    },
    {
      id: 'card-retry-contents',
      front: {
        es: '¿Qué tres cosas lleva un reintento?',
        en: 'Which three things does a retry carry?',
      },
      back: {
        es: 'El documento original, la extracción que falló y el error exacto.',
        en: 'The original document, the extraction that failed and the exact error.',
      },
    },
    {
      id: 'card-useless-retry',
      front: {
        es: '¿Cuándo no sirve reintentar una extracción?',
        en: 'When is it no use retrying an extraction?',
      },
      back: {
        es: 'Cuando el documento no trae el dato, o cuando se contradice y hay que preguntar.',
        en: 'When the document doesn’t have the value, or when it contradicts itself and somebody has to be asked.',
      },
    },
    {
      id: 'card-two-totals',
      front: {
        es: '¿Para qué se extraen `stated_total` y `calculated_total`?',
        en: 'Why extract both `stated_total` and `calculated_total`?',
      },
      back: {
        es: 'Para que el código compare el total impreso con la suma de las líneas y avise si no coinciden.',
        en: 'So code can compare the printed total with the sum of the lines, and raise an alert if they don’t match.',
      },
    },
    {
      id: 'card-batch-worst-case',
      front: {
        es: '¿Cómo se sabe si un lote cumple un plazo?',
        en: 'How do you know whether a batch meets a deadline?',
      },
      back: {
        es: 'Se suman la espera hasta que sale, las 24 horas que puede tardar y el trabajo que viene después.',
        en: 'Add the wait until it goes out, the 24 hours it can take and the work that comes after.',
      },
    },
  ],
}
