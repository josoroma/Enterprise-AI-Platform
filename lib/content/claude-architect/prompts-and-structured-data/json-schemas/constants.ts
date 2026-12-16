import type { Lesson } from '@/lib/content/schema'

export const JSON_SCHEMAS: Lesson = {
  id: 'json-schemas',
  title: {
    es: 'Un esquema asegura la forma, no la verdad',
    en: 'A schema guarantees the shape, not the truth',
  },
  summary: {
    es: 'Acompañe a Consuelo mientras convierte facturas muy distintas en datos que su programa puede guardar. Al terminar sabrá definir una herramienta de extracción, diseñar campos que no empujen a Claude a inventar y reconocer los errores que un esquema deja pasar.',
    en: 'Follow Consuelo as she turns very different invoices into data her program can save. By the end you’ll be able to define an extraction tool, design fields that don’t push Claude to make things up, and spot the errors a schema lets through.',
  },
  minutes: 33,
  reviewed: '2026-12-16',
  objectives: [
    {
      id: 'extract-with-a-tool',
      text: {
        es: 'Definir una herramienta de extracción con un esquema JSON y leer los datos del bloque `tool_use`.',
        en: 'Define an extraction tool with a JSON schema and read the data from the `tool_use` block.',
      },
      tasks: ['4.3'],
      sections: ['a-form-for-the-data'],
    },
    {
      id: 'design-fields',
      text: {
        es: 'Decidir qué campos son obligatorios, cuáles admiten `null` y cuándo una lista necesita `other` o `unclear`.',
        en: 'Decide which fields are required, which accept `null`, and when a list needs `other` or `unclear`.',
      },
      tasks: ['4.3'],
      sections: ['room-to-say-missing'],
    },
    {
      id: 'choose-tool-choice',
      text: {
        es: 'Elegir entre `auto`, `any` y una herramienta forzada según lo que el programa necesita recibir.',
        en: 'Choose between `auto`, `any` and a forced tool according to what the program needs to receive.',
      },
      tasks: ['4.3'],
      sections: ['when-the-call-is-required'],
    },
    {
      id: 'separate-shape-from-meaning',
      text: {
        es: 'Distinguir los errores que un esquema estricto elimina de los que tiene que buscar su código.',
        en: 'Tell the errors a strict schema removes from the ones your code has to look for.',
      },
      tasks: ['4.3'],
      sections: ['right-shape-wrong-value'],
    },
    {
      id: 'write-conversion-rules',
      text: {
        es: 'Escribir en el prompt las reglas que convierten a un solo formato lo que cada documento escribe a su manera.',
        en: 'Write prompt rules that turn what each document writes in its own way into one format.',
      },
      tasks: ['4.3'],
      sections: ['rules-beside-the-schema'],
    },
  ],
  sections: [
    {
      id: 'a-form-for-the-data',
      title: {
        es: 'Pida los datos con un formulario',
        en: 'Ask for the data with a form',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Consuelo lleva los pagos de una distribuidora de materiales de construcción. Cada proveedor le manda facturas hechas a su manera. Un programa se las pasa a Claude con la instrucción «devuelva los datos en JSON» y guarda la respuesta en el sistema de contabilidad.',
            en: 'Consuelo handles payments at a building materials distributor. Every supplier sends invoices done its own way. A program passes them to Claude with the instruction “return the data as JSON” and saves the answer in the accounting system.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Un lunes el programa se detuvo. Claude había escrito «Aquí tiene los datos de la factura:» y debajo venía el JSON. El jueves se detuvo otra vez, porque faltaba una coma. Una persona entiende las dos respuestas, pero un programa que espera JSON no puede leer ninguna.',
            en: 'One Monday the program stopped. Claude had written “Here is the invoice data:” with the JSON underneath. On Thursday it stopped again, because a comma was missing. A person understands both answers, but a program that expects JSON can’t read either one.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Consuelo necesita que Claude llene un formulario. El formulario es una herramienta (tool), una operación con nombre que Claude puede pedir, y sus campos van en un [[json-schema|esquema JSON]] (JSON Schema). Como esta existe solo para recoger datos, es una [[extraction-tool|herramienta de extracción]] (extraction tool). En el esquema, `properties` dice qué campos hay y de qué tipo son, y `required`, cuáles no pueden faltar.',
            en: 'Consuelo needs Claude to fill in a form. The form is a tool (herramienta), a named operation that Claude can ask for, and its fields go in a [[json-schema|JSON schema]] (esquema JSON). Since this one exists only to collect data, it is an [[extraction-tool|extraction tool]] (herramienta de extracción). In the schema, `properties` says which fields there are and their types, and `required` says which ones can’t be left out.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'La herramienta que el programa envía junto con cada factura',
            en: 'The tool the program sends along with each invoice',
          },
          code: {
            es: `{
  "name": "record_invoice",
  "description": "Registra los datos de la factura de un proveedor.",
  "input_schema": {
    "type": "object",
    "properties": {
      "supplier": { "type": "string" },
      "invoice_date": { "type": "string" },
      "purchase_order": { "type": "string" },
      "unit": { "type": "string", "enum": ["bag", "piece", "meter"] },
      "amounts": { "type": "array", "items": { "type": "number" } },
      "total": { "type": "number" }
    },
    "required": [
      "supplier", "invoice_date", "purchase_order",
      "unit", "amounts", "total"
    ],
    "additionalProperties": false
  }
}`,
            en: `{
  "name": "record_invoice",
  "description": "Records the data of one supplier invoice.",
  "input_schema": {
    "type": "object",
    "properties": {
      "supplier": { "type": "string" },
      "invoice_date": { "type": "string" },
      "purchase_order": { "type": "string" },
      "unit": { "type": "string", "enum": ["bag", "piece", "meter"] },
      "amounts": { "type": "array", "items": { "type": "number" } },
      "total": { "type": "number" }
    },
    "required": [
      "supplier", "invoice_date", "purchase_order",
      "unit", "amounts", "total"
    ],
    "additionalProperties": false
  }
}`,
          },
          highlight: [6, 14],
        },
        {
          kind: 'text',
          body: {
            es: 'Claude lee la factura y contesta con una llamada a esa herramienta. Los datos vienen en el campo `input` de un bloque `tool_use`, separados de cualquier texto.[^api-how-tool-use-works] El programa los toma de ahí. Esto es lo que llegó con una factura de Tubalia, que vende tubos y conexiones.',
            en: 'Claude reads the invoice and answers with a call to that tool. The data comes in the `input` field of a `tool_use` block, apart from any text.[^api-how-tool-use-works] The program takes it from there. This is what came back for an invoice from Tubalia, which sells pipes and fittings.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'El bloque de la respuesta que trae los datos',
            en: 'The block of the response that carries the data',
          },
          code: {
            es: `{
  "type": "tool_use",
  "id": "toolu_01H7",
  "name": "record_invoice",
  "input": {
    "supplier": "Tubalia",
    "invoice_date": "4 de noviembre de 2026",
    "purchase_order": "OC-4480",
    "unit": "piece",
    "amounts": [150, 45],
    "total": 195
  }
}`,
            en: `{
  "type": "tool_use",
  "id": "toolu_01H7",
  "name": "record_invoice",
  "input": {
    "supplier": "Tubalia",
    "invoice_date": "November 4, 2026",
    "purchase_order": "PO-4480",
    "unit": "piece",
    "amounts": [150, 45],
    "total": 195
  }
}`,
          },
          highlight: [5, 6, 7, 8, 9, 10, 11, 12],
        },
        {
          kind: 'text',
          body: {
            es: '`record_invoice` no busca ni calcula nada. Cuando llega la llamada, el programa ya tiene los datos y los guarda. Para la guía del examen, una herramienta con esquema es la forma más confiable de obtener una salida estructurada (structured output), es decir, datos con una forma fija.[^ccar-f-guide] Hoy Claude también puede contestar con un JSON que sigue un esquema, sin ninguna herramienta, si la solicitud usa el parámetro `output_config.format`.[^api-structured-outputs]',
            en: '`record_invoice` doesn’t look anything up or calculate anything. When the call arrives, the program already has the data, and saves it. For the exam guide, a tool with a schema is the most reliable way to get structured output (salida estructurada), which is data in a fixed shape.[^ccar-f-guide] Today Claude can also answer with JSON that follows a schema, without any tool, if the request uses the `output_config.format` parameter.[^api-structured-outputs]',
          },
        },
      ],
    },
    {
      id: 'room-to-say-missing',
      title: {
        es: 'Un campo obligatorio empuja a inventar',
        en: 'A required field pushes Claude to make things up',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'El programa no volvió a detenerse. A las tres semanas llamaron del almacén, porque buscaban la orden de compra OC-4480 y nadie la había hecho. Consuelo sacó la factura de Tubalia. No traía ningún número de orden.',
            en: 'The program didn’t stop again. Three weeks later the warehouse called, because they were looking for purchase order PO-4480 and nobody had ever placed it. Consuelo pulled out Tubalia’s invoice. It had no order number at all.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El laboratorio empieza con ese esquema y cuatro facturas. Compare cada una con su registro y busque lo que el papel no dice: el número de orden de Tubalia y la unidad de otras dos. Después cambie el esquema hasta que todos los registros sean fieles. En JSON, `null` quiere decir «no hay dato». `other` («otra») es para una unidad que no está en la lista y `unclear` («dudosa»), para una que deja dudas. Al final quedará un total que no cuadra. Encuéntrelo.',
            en: 'The lab starts with that schema and four invoices. Compare each one with its record and look for what the paper doesn’t say: Tubalia’s order number, and the unit on two others. Then change the schema until every record is true to its invoice. In JSON, `null` means “no data”. `other` is for a unit that isn’t on the list, and `unclear` for one that is in doubt. At the end, one total won’t add up. Find it.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'schema-form',
            fields: {
              order: {
                name: 'purchase_order',
                label: {
                  es: 'purchase_order (orden de compra)',
                  en: 'purchase_order',
                },
              },
              unit: {
                name: 'unit',
                label: { es: 'unit (unidad)', en: 'unit' },
              },
              detail: 'unit_detail',
              total: {
                name: 'total',
                label: { es: 'total', en: 'total' },
              },
            },
            units: ['bag', 'piece', 'meter'],
            invoices: [
              {
                id: 'voltera',
                supplier: 'Voltera',
                order: { es: 'OC-4471', en: 'PO-4471' },
                item: { es: 'Cable', en: 'Cable' },
                quantity: { es: '6 rollos', en: '6 rolls' },
                unit: {
                  kind: 'unlisted',
                  detail: { es: 'rollo', en: 'roll' },
                  forced: 'piece',
                },
                amounts: [480, 60],
                total: 540,
              },
              {
                id: 'cal-duna',
                supplier: 'Cal Duna',
                order: { es: 'OC-4468', en: 'PO-4468' },
                item: { es: 'Cemento', en: 'Cement' },
                quantity: { es: '40 sacos', en: '40 bags' },
                unit: { kind: 'listed', value: 'bag' },
                amounts: [320, 80],
                total: 480,
              },
              {
                id: 'tubalia',
                supplier: 'Tubalia',
                madeUpOrder: { es: 'OC-4480', en: 'PO-4480' },
                item: { es: 'Codo PVC', en: 'PVC elbow' },
                quantity: { es: '90 piezas', en: '90 pieces' },
                unit: { kind: 'listed', value: 'piece' },
                amounts: [150, 45],
                total: 195,
              },
              {
                id: 'el-nogal',
                supplier: 'El Nogal',
                order: { es: 'OC-4475', en: 'PO-4475' },
                item: { es: 'Moldura', en: 'Molding' },
                quantity: { es: '30 pz/m', en: '30 pc/m' },
                unit: {
                  kind: 'ambiguous',
                  readings: ['piece', 'meter'],
                  forced: 'meter',
                },
                amounts: [275, 50],
                total: 325,
              },
            ],
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Cuando un campo está en `required` y solo acepta texto, Claude no tiene cómo decir que la factura no trae el dato. Eso lo empuja a inventar uno.[^ccar-f-guide] Un campo [[nullable|que admite null]] (nullable) le da una respuesta válida: sigue en `required`, pero puede llegar con `null`. Otra manera es sacarlo de `required`. Entonces es opcional (optional), y Claude puede omitirlo.',
            en: 'When a field is in `required` and only accepts a string, Claude has no way to say the invoice doesn’t have that value. That pushes it to make one up.[^ccar-f-guide] A [[nullable|nullable]] field (que admite null) gives it a valid answer: the field stays in `required`, but it can arrive as `null`. Another way is to take it out of `required`. It is then optional, and Claude can leave it out.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Hágalo solo con los campos que el documento puede no traer. Todas las facturas tienen proveedor y total, así que esos dos siguen exigiendo un valor. La documentación también aconseja dejar obligatorios los campos que pueda, porque cada campo opcional hace más complejo el esquema.[^api-structured-outputs]',
            en: 'Do this only for fields the document may not have. Every invoice has a supplier and a total, so those two still demand a value. The documentation also advises keeping fields required where you can, because each optional one makes the schema more complex.[^api-structured-outputs]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Una [[enum|lista cerrada]] (enum) puede forzar un dato falso de la misma manera. Voltera vendió seis rollos de cable y la lista solo tenía saco, pieza y metro. Con `other` y un campo de texto para el detalle, el registro conserva la palabra «rollo», y Consuelo puede agregar esa unidad a la lista si se repite. `unclear` es para otro problema. En la factura de El Nogal, «30 pz/m» puede ser piezas o metros, y alguien tiene que preguntar.',
            en: 'A [[enum|closed list]] (enum) can force a false value in the same way. Voltera sold six rolls of cable, and the list only had bag, piece and meter. With `other` and a text field for the detail, the record keeps the word “roll”, and Consuelo can add that unit to the list if it keeps coming up. `unclear` is for a different problem. On El Nogal’s invoice, “30 pc/m” could be pieces or meters, and somebody has to ask.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'Los campos que cambiaron dentro de properties',
            en: 'The fields that changed inside properties',
          },
          code: {
            es: `{
  "purchase_order": { "type": ["string", "null"] },
  "unit": {
    "type": "string",
    "enum": ["bag", "piece", "meter", "other", "unclear"]
  },
  "unit_detail": {
    "type": ["string", "null"],
    "description": "La unidad de la factura, solo si unit es other."
  }
}`,
            en: `{
  "purchase_order": { "type": ["string", "null"] },
  "unit": {
    "type": "string",
    "enum": ["bag", "piece", "meter", "other", "unclear"]
  },
  "unit_detail": {
    "type": ["string", "null"],
    "description": "The unit on the invoice, only when unit is other."
  }
}`,
          },
          highlight: [2, 5, 8],
        },
        {
          kind: 'check',
          question: {
            id: 'check-missing-guarantor',
            type: 'single',
            objective: 'design-fields',
            prompt: {
              es: 'Una inmobiliaria extrae con Claude los datos de sus contratos de alquiler. En el esquema, `guarantor_name` es un texto obligatorio. Muchos contratos no tienen fiador, y en esos aparecen nombres que nadie conoce. ¿Qué conviene cambiar primero?',
              en: 'A real estate agency uses Claude to extract data from its rental contracts. In the schema, `guarantor_name` is a required string. Many contracts have no guarantor, and those come back with names nobody knows. What should change first?',
            },
            options: [
              {
                id: 'allow-null',
                text: {
                  es: 'Hacer que el campo admita `null`, para los contratos sin fiador.',
                  en: 'Let the field accept `null`, for the contracts with no guarantor.',
                },
                correct: true,
                why: {
                  es: 'El campo exige un texto, y Claude no tiene cómo decir que no hay fiador. Con `null` existe una respuesta válida y cierta para esos contratos.',
                  en: 'The field demands a string, and Claude has no way to say there is no guarantor. With `null` there is a valid, true answer for those contracts.',
                },
              },
              {
                id: 'ask-not-to-invent',
                text: {
                  es: 'Dejar el campo obligatorio y pedir en el prompt que no invente nombres.',
                  en: 'Keep the field required and ask in the prompt not to make up names.',
                },
                correct: false,
                why: {
                  es: 'El prompt pediría no inventar y el esquema seguiría exigiendo un nombre. La instrucción ayuda cuando el campo también admite `null`.',
                  en: 'The prompt would ask for no invention while the schema still demanded a name. The instruction helps once the field also accepts `null`.',
                },
              },
              {
                id: 'list-of-guarantors',
                text: {
                  es: 'Cambiar el campo por una lista cerrada con los fiadores ya conocidos.',
                  en: 'Turn the field into a closed list of the guarantors already known.',
                },
                correct: false,
                why: {
                  es: 'Un contrato sin fiador tendría que elegir a alguien de la lista, y el nombre falso sería el de una persona real. Los fiadores nuevos tampoco cabrían.',
                  en: 'A contract with no guarantor would have to pick somebody from the list, so the false name would belong to a real person. New guarantors wouldn’t fit either.',
                },
              },
              {
                id: 'ask-again',
                text: {
                  es: 'Repetir la extracción cada vez que el nombre no exista en el archivo.',
                  en: 'Repeat the extraction whenever the name isn’t in the agency’s files.',
                },
                correct: false,
                why: {
                  es: 'El contrato no trae ese dato, así que otro intento tampoco lo puede encontrar. El campo volvería a exigir un nombre.',
                  en: 'The contract doesn’t have that information, so another attempt can’t find it either. The field would demand a name again.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'when-the-call-is-required',
      title: {
        es: 'Decida si la llamada es obligatoria',
        en: 'Decide whether the call is required',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Una mañana, la factura de Voltera llegó con una nota: «Los precios suben en enero». Claude contestó con un párrafo sobre el aumento y no llamó a `record_invoice`. El formulario estaba bien, pero nadie había dicho que llenarlo fuera obligatorio. Eso lo decide [[tool-choice|tool_choice]], un parámetro de la solicitud. Si la solicitud no lo trae, vale `auto` y Claude decide.[^api-define-tools]',
            en: 'One morning Voltera’s invoice came with a note: “Prices go up in January.” Claude answered with a paragraph about the increase and didn’t call `record_invoice`. The form was fine, but nobody had said that filling it in was required. That is up to [[tool-choice|tool_choice]], a parameter of the request. If the request leaves it out, it is `auto` and Claude decides.[^api-define-tools]',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Tres valores de tool_choice para extraer datos',
            en: 'Three values of tool_choice for extracting data',
          },
          columns: [
            { es: 'Valor', en: 'Value' },
            { es: 'Qué hace Claude', en: 'What Claude does' },
            { es: 'Cuándo conviene', en: 'When it fits' },
          ],
          rows: [
            [
              { es: '`auto`', en: '`auto`' },
              {
                es: 'Decide si llama a una herramienta. Puede contestar con texto',
                en: 'Decides whether to call a tool. It can answer with text',
              },
              {
                es: 'A veces hace falta una herramienta y a veces basta una respuesta',
                en: 'Sometimes a tool is needed and sometimes an answer is enough',
              },
            ],
            [
              { es: '`any`', en: '`any`' },
              {
                es: 'Tiene que llamar a alguna, y elige cuál',
                en: 'Has to call one, and picks which',
              },
              {
                es: 'Hay varios esquemas y no se sabe qué documento llegó',
                en: 'There are several schemas and the document type is unknown',
              },
            ],
            [
              {
                es: '`tool`, con el nombre de una',
                en: '`tool`, with the name of one',
              },
              {
                es: 'Tiene que llamar a esa',
                en: 'Has to call that one',
              },
              {
                es: 'Una extracción tiene que ocurrir antes que lo demás',
                en: 'One extraction has to happen before anything else',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Al correo de Consuelo también llegan notas de crédito y notas de entrega, y el programa no sabe cuál es cuál. Cada tipo tiene su herramienta de extracción. Con `any`, Claude lee el documento, elige el formulario que le corresponde y el programa recibe datos.[^ccar-f-guide] Si la solicitud forzara `record_invoice`, una nota de entrega acabaría registrada como factura.',
            en: 'Consuelo’s inbox also gets credit notes and delivery notes, and the program doesn’t know which is which. Each type has its own extraction tool. With `any`, Claude reads the document, picks the form that suits it, and the program receives data.[^ccar-f-guide] If the request forced `record_invoice`, a delivery note would end up recorded as an invoice.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Cuando ya se sabe qué llegó, forzar una herramienta fija el primer paso. Claude extrae la factura y después, con esos datos, busca al proveedor con `find_supplier`. La guía llama pasos de enriquecimiento (enrichment steps) a los que completan lo extraído.[^ccar-f-guide]',
            en: 'When you already know what has arrived, forcing one tool fixes the first step. Claude extracts the invoice and then, with that data, looks up the supplier with `find_supplier`. The guide calls the steps that add to the extracted data enrichment steps (pasos de enriquecimiento).[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La primera solicitud lleva `tool_choice: {"type": "tool", "name": "record_invoice"}`. Las siguientes pasan a `auto`, porque el parámetro vale para la solicitud que lo lleva.[^api-messages-create] Si todas forzaran `record_invoice`, Claude repetiría la extracción y nunca llegaría a la búsqueda.',
            en: 'The first request carries `tool_choice: {"type": "tool", "name": "record_invoice"}`. The ones after it switch to `auto`, because the parameter applies to the request that carries it.[^api-messages-create] If they all forced `record_invoice`, Claude would repeat the extraction and never get to the lookup.',
          },
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'Algunos modelos nuevos no dejan exigir la llamada',
            en: 'Some new models don’t let you require the call',
          },
          body: {
            es: 'En el examen, `auto` puede devolver texto, `any` exige llamar a alguna herramienta y la selección forzada (forced tool selection) exige una concreta.[^ccar-f-guide] En su trabajo, revise antes el modelo. El 16 de diciembre de 2026, Claude Opus 5.5 y Claude Sonnet 5.5, entre otros, devuelven un error con las dos últimas. Con ellos se usa `auto` con `strict: true`, que explica la sección siguiente, y una instrucción que pida la llamada. Otra opción es `output_config.format`.[^api-define-tools][^api-opus-5-5-migration]',
            en: 'On the exam, `auto` may return text, `any` requires a call to some tool, and forced tool selection (selección forzada) requires a specific one.[^ccar-f-guide] At work, check your model first. On December 16, 2026, Claude Opus 5.5 and Claude Sonnet 5.5, among others, return an error for the last two. With them you use `auto` with `strict: true`, which the next section explains, and an instruction that asks for the call. `output_config.format` is another option.[^api-define-tools][^api-opus-5-5-migration]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-text-instead',
            type: 'single',
            objective: 'choose-tool-choice',
            prompt: {
              es: 'Una agencia de viajes extrae cada reserva con una sola herramienta, `record_booking`, y `tool_choice` en `auto`. Casi todas las respuestas traen los datos, pero algunas son un resumen amable del correo, sin ninguna llamada. El modelo admite cualquier valor de `tool_choice`. ¿Qué lo corrige?',
              en: 'A travel agency extracts each booking with a single tool, `record_booking`, and `tool_choice` set to `auto`. Most responses bring the data, but some are a friendly summary of the email, with no call. The model accepts every value of `tool_choice`. What fixes this?',
            },
            options: [
              {
                id: 'require-the-call',
                text: {
                  es: 'Exigir la llamada con `tool_choice`, en vez de dejar que Claude decida si la hace.',
                  en: 'Require the call through `tool_choice`, instead of letting Claude decide whether to make it.',
                },
                correct: true,
                why: {
                  es: 'Con `auto`, Claude puede contestar con texto en vez de llamar a la herramienta. Si la llamada es obligatoria, cada correo devuelve datos en `input`.',
                  en: 'With `auto`, Claude can answer with text instead of calling the tool. Once the call is required, every email returns data in `input`.',
                },
              },
              {
                id: 'more-required-fields',
                text: {
                  es: 'Marcar como obligatorios todos los campos del esquema de `record_booking`.',
                  en: 'Mark every field in the schema of `record_booking` as required.',
                },
                correct: false,
                why: {
                  es: 'Los campos obligatorios cuentan cuando Claude llama a la herramienta, y en estos correos no hubo llamada. El esquema no decide si la hay.',
                  en: 'Required fields count once Claude calls the tool, and for these emails there was no call. The schema doesn’t decide whether there is one.',
                },
              },
              {
                id: 'parse-the-summary',
                text: {
                  es: 'Escribir un programa que busque los datos de la reserva en el resumen.',
                  en: 'Write a program that looks for the booking data in the summary.',
                },
                correct: false,
                why: {
                  es: 'Cada resumen está redactado de otra manera, y el programa tendría que adivinar dónde está cada dato. La herramienta existe para evitar eso.',
                  en: 'Each summary is worded differently, and the program would have to guess where each value is. The tool exists to avoid that.',
                },
              },
              {
                id: 'longer-answer',
                text: {
                  es: 'Subir el máximo de tokens de la respuesta, para que le quepa la llamada.',
                  en: 'Raise the maximum number of output tokens, so the call has room to fit.',
                },
                correct: false,
                why: {
                  es: 'El resumen llegó completo, así que no faltó espacio. Ese máximo limita el largo de la respuesta y no decide si hay una llamada.',
                  en: 'The summary arrived whole, so space was not the problem. That maximum limits the length of the answer and doesn’t decide whether there is a call.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'right-shape-wrong-value',
      title: {
        es: 'Un registro puede cumplir el esquema y estar mal',
        en: 'A record can fit the schema and still be wrong',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'La factura de Cal Duna cobra 320 por el cemento y 80 por el envío, y dice que el total es 480. Claude la copió bien y el registro cumple el esquema, porque 480 es un número. Si nadie hace la suma, Consuelo paga 80 de más.',
            en: 'Cal Duna’s invoice charges 320 for the cement and 80 for delivery, and says the total is 480. Claude copied it correctly and the record fits the schema, because 480 is a number. If nobody does the sum, Consuelo pays 80 too much.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Hay errores que rompen la forma: una coma que falta, un número escrito como texto, un campo ausente. La guía los llama errores de sintaxis del esquema (schema syntax errors). Un [[semantic-error|error de significado]] (semantic error) tiene la forma correcta y dice algo falso, como unas líneas que no suman el total o la fecha de pago en el campo de la fecha de emisión. Un esquema estricto elimina los primeros y deja pasar los segundos.[^ccar-f-guide]',
            en: 'Some errors break the shape: a missing comma, a number written as text, an absent field. The guide calls them schema syntax errors (errores de sintaxis del esquema). A [[semantic-error|semantic error]] (error de significado) has the right shape and says something false, such as line items that don’t add up to the total, or the due date in the issue date field. A strict schema removes the first kind and lets the second through.[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Para que el esquema sea estricto, agregue `"strict": true` a la herramienta, al lado de `name`. Sin ese [[strict-mode|modo estricto]] (strict mode), Claude todavía puede devolver `"2"` donde usted pidió `2` o saltarse un campo obligatorio.[^api-strict-tool-use] También hace falta la línea `"additionalProperties": false`, que no deja agregar campos fuera del esquema.[^api-structured-outputs] El modo estricto asegura la forma de la llamada. Que haya una llamada depende de `tool_choice`.[^api-define-tools]',
            en: 'To make the schema strict, add `"strict": true` to the tool, next to `name`. Without that [[strict-mode|strict mode]] (modo estricto), Claude can still return `"2"` where you asked for `2`, or skip a required field.[^api-strict-tool-use] It also needs the line `"additionalProperties": false`, which keeps out fields that aren’t in the schema.[^api-structured-outputs] Strict mode guarantees the shape of the call. Whether there is a call depends on `tool_choice`.[^api-define-tools]',
          },
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'Una respuesta cortada puede llegar incompleta',
            en: 'An answer that was cut off may be incomplete',
          },
          body: {
            es: 'Si la respuesta llega al máximo de tokens, se corta, y los datos pueden no cumplir el esquema aunque sea estricto. Lo mismo puede pasar si Claude se niega a responder. Antes de guardar nada, el programa comprueba que `stop_reason` no sea `max_tokens` ni `refusal`.[^api-structured-outputs]',
            en: 'If the answer reaches the maximum number of tokens it is cut off, and the data may not fit the schema even when it is strict. The same can happen if Claude declines to answer. Before saving anything, the program checks that `stop_reason` is neither `max_tokens` nor `refusal`.[^api-structured-outputs]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Los errores de significado los busca su código. El programa de Consuelo suma los importes de `amounts` y compara el resultado con `total`. Si no coinciden, la factura no se paga y pasa a una persona.',
            en: 'Semantic errors are for your code to find. Consuelo’s program adds up the figures in `amounts` and compares the result with `total`. If they don’t match, the invoice isn’t paid and goes to a person.',
          },
        },
      ],
    },
    {
      id: 'rules-beside-the-schema',
      title: {
        es: 'El prompt dice cómo convertir cada valor',
        en: 'The prompt says how to convert each value',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Tubalia escribe la fecha como «4 de noviembre de 2026», Cal Duna pone 05/11/26 y El Nogal, 2026-11-06. En el esquema, `invoice_date` es un texto, y las tres fechas lo son. Con esas fechas el programa no puede ordenar los pagos, y tampoco sabe si 05/11 es el 5 de noviembre o el 11 de mayo.',
            en: 'Tubalia writes the date as “November 4, 2026”, Cal Duna puts 05/11/26 and El Nogal, 2026-11-06. In the schema, `invoice_date` is a string, and so are all three. With dates like these the program can’t sort the payments, and it can’t tell whether 05/11 is November 5 or May 11.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El esquema da la forma, y el prompt explica cómo llevar cada documento a esa forma. Eso es la [[format-normalization|normalización de formato]] (format normalization). Cuando los documentos escriben lo mismo de maneras distintas, la guía pide poner esas reglas en el prompt, junto a un esquema estricto.[^ccar-f-guide] Consuelo agregó estas:',
            en: 'The schema gives the shape, and the prompt explains how to bring each document to that shape. That is [[format-normalization|format normalization]] (normalización de formato). When documents write the same thing in different ways, the guide asks for those rules in the prompt, beside a strict schema.[^ccar-f-guide] Consuelo added these:',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: 'Escriba las fechas como AAAA-MM-DD. En estas facturas, el día va antes que el mes.',
              en: 'Write dates as YYYY-MM-DD. On these invoices, the day comes before the month.',
            },
            {
              es: 'Escriba los importes con punto decimal, sin separador de miles y sin signo de moneda.',
              en: 'Write amounts with a decimal point, no thousands separator and no currency sign.',
            },
            {
              es: 'Si la factura no trae un dato, devuelva `null`. No lo deduzca de otras facturas.',
              en: 'If the invoice doesn’t have a value, return `null`. Don’t work it out from other invoices.',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Cada problema de esta historia tuvo su propio arreglo. La última columna de la tabla es la solución que tienta y no alcanza.',
            en: 'Each problem in this story had its own fix. The last column of the table is the tempting one that falls short.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Del síntoma al cambio que lo corrige',
            en: 'From the symptom to the change that fixes it',
          },
          columns: [
            { es: 'Lo que ve', en: 'What you see' },
            { es: 'Qué cambiar', en: 'What to change' },
            { es: 'Qué no alcanza', en: 'What falls short' },
          ],
          rows: [
            [
              {
                es: 'JSON con una frase antes o con una coma de menos',
                en: 'JSON with a sentence before it or a comma missing',
              },
              {
                es: 'Una herramienta de extracción con su esquema',
                en: 'An extraction tool with its schema',
              },
              {
                es: 'Pedir «solo JSON»: sigue siendo texto libre',
                en: 'Asking for “JSON only”: it is still free text',
              },
            ],
            [
              {
                es: 'A veces llega texto y ningún dato',
                en: 'Sometimes you get text and no data',
              },
              {
                es: '`any` o una herramienta forzada',
                en: '`any` or a forced tool',
              },
              {
                es: '`strict`: cuida la forma, no exige la llamada',
                en: '`strict`: it covers the shape, not whether there is a call',
              },
            ],
            [
              {
                es: 'Un dato que el documento no trae',
                en: 'A value the document doesn’t have',
              },
              {
                es: 'Un campo que admite `null`',
                en: 'A field that accepts `null`',
              },
              {
                es: 'Escribir «no invente» y dejarlo obligatorio',
                en: 'Writing “don’t make things up” and leaving it required',
              },
            ],
            [
              {
                es: 'Un caso metido a la fuerza en una categoría',
                en: 'A case squeezed into a category',
              },
              {
                es: '`other` con detalle, o `unclear` si hay duda',
                en: '`other` with a detail, or `unclear` if in doubt',
              },
              {
                es: 'Texto libre: la misma categoría llega con varios nombres',
                en: 'Free text: the same category arrives under several names',
              },
            ],
            [
              {
                es: 'Un número como texto o un campo ausente',
                en: 'A number as text, or an absent field',
              },
              { es: '`strict: true`', en: '`strict: true`' },
              {
                es: 'Pedirlo en el prompt: no lo garantiza',
                en: 'Asking in the prompt: it is no guarantee',
              },
            ],
            [
              {
                es: 'La misma fecha en tres formatos',
                en: 'The same date in three formats',
              },
              {
                es: 'Una regla de conversión en el prompt',
                en: 'A conversion rule in the prompt',
              },
              {
                es: '`strict`: los tres son textos válidos',
                en: '`strict`: all three are valid strings',
              },
            ],
            [
              {
                es: 'Un total que no cuadra',
                en: 'A total that doesn’t add up',
              },
              {
                es: 'Una comprobación en su código',
                en: 'A check in your code',
              },
              {
                es: '`strict`: no hace sumas',
                en: '`strict`: it doesn’t do sums',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'La siguiente factura de Tubalia sin número de orden quedó registrada con `purchase_order` en `null`. El programa le avisó a Consuelo, y ella llamó al proveedor. Era una compra hecha por teléfono. La factura de Cal Duna esperó hasta que llegó otra con el total en 400. El almacén no ha vuelto a buscar una orden que no existe.',
            en: 'The next Tubalia invoice with no order number was recorded with `purchase_order` set to `null`. The program alerted Consuelo, and she called the supplier. The purchase had been made by phone. Cal Duna’s invoice waited until a new one arrived with a total of 400. Since then, the warehouse hasn’t had to look for an order that doesn’t exist.',
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'Una herramienta de extracción describe los datos con un esquema JSON. El programa los lee en `input`, dentro del bloque `tool_use`.',
      en: 'An extraction tool describes the data with a JSON schema. The program reads it in `input`, inside the `tool_use` block.',
    },
    {
      es: 'Si el documento puede no traer un dato, el campo admite `null` o es opcional. Un campo obligatorio empuja a Claude a inventar.',
      en: 'If the document may not have a value, the field accepts `null` or is optional. A required field pushes Claude to make one up.',
    },
    {
      es: '`other` con un detalle es para un caso claro que no está en la lista. `unclear` es para un caso que no se puede decidir.',
      en: '`other` with a detail is for a clear case that isn’t on the list. `unclear` is for a case that can’t be settled.',
    },
    {
      es: 'Con `auto` puede llegar texto. `any` exige una llamada y Claude elige la herramienta. Una herramienta forzada fija cuál, y sirve para el primer paso.',
      en: 'With `auto` you may get text. `any` requires a call and Claude picks the tool. A forced tool fixes which one, and suits the first step.',
    },
    {
      es: 'Un esquema estricto elimina los errores de forma. Los de significado, como un total que no cuadra, los busca su código.',
      en: 'A strict schema removes errors of shape. Errors of meaning, such as a total that doesn’t add up, are for your code to find.',
    },
    {
      es: 'Cuando los documentos escriben lo mismo de maneras distintas, las reglas de conversión van en el prompt, junto al esquema.',
      en: 'When documents write the same thing in different ways, the conversion rules go in the prompt, beside the schema.',
    },
  ],
  terms: [
    {
      id: 'json-schema',
      term: { es: 'esquema JSON', en: 'JSON schema' },
      definition: {
        es: 'Descripción de los datos que se esperan en JSON: qué campos hay, de qué tipo es cada uno, cuáles son obligatorios y qué valores aceptan.',
        en: 'A description of the data expected in JSON: which fields there are, the type of each one, which are required and what values they accept.',
      },
    },
    {
      id: 'extraction-tool',
      term: { es: 'herramienta de extracción', en: 'extraction tool' },
      definition: {
        es: 'Herramienta que existe para que Claude entregue datos con la forma de un esquema. Los datos llegan en la llamada, y el programa no tiene que ejecutar nada más.',
        en: 'A tool that exists so Claude can hand over data in the shape of a schema. The data arrives in the call, and the program has nothing else to run.',
      },
    },
    {
      id: 'nullable',
      term: { es: 'campo que admite null', en: 'nullable field' },
      definition: {
        es: 'Campo que acepta `null` además de su tipo. Así Claude puede decir que el documento no trae el dato.',
        en: 'A field that accepts `null` as well as its type. It lets Claude say that the document doesn’t have the value.',
      },
    },
    {
      id: 'enum',
      term: { es: 'lista cerrada (enum)', en: 'closed list (enum)' },
      definition: {
        es: 'Lista de los únicos valores que acepta un campo. Con `other` y `unclear` tiene lugar para lo que no está previsto y para lo dudoso.',
        en: 'The list of the only values a field accepts. With `other` and `unclear` it has room for what nobody foresaw and for what is in doubt.',
      },
    },
    {
      id: 'tool-choice',
      term: { es: 'tool_choice', en: 'tool_choice' },
      definition: {
        es: 'Parámetro de la solicitud que decide si Claude puede contestar con texto, tiene que llamar a alguna herramienta o tiene que llamar a una concreta.',
        en: 'The request parameter that decides whether Claude may answer with text, has to call some tool, or has to call a specific one.',
      },
    },
    {
      id: 'strict-mode',
      term: { es: 'modo estricto', en: 'strict mode' },
      definition: {
        es: 'Opción `strict: true` de una herramienta. Asegura que los datos de la llamada tengan los tipos y los campos del esquema.',
        en: 'The `strict: true` option of a tool. It guarantees that the data in the call has the types and fields of the schema.',
      },
    },
    {
      id: 'semantic-error',
      term: { es: 'error de significado', en: 'semantic error' },
      definition: {
        es: 'Dato con la forma correcta que dice algo falso: un total que no es la suma de sus líneas o un valor en el campo de otro.',
        en: 'A value in the right shape that says something false: a total that isn’t the sum of its lines, or a value in another one’s field.',
      },
    },
    {
      id: 'format-normalization',
      term: { es: 'normalización de formato', en: 'format normalization' },
      definition: {
        es: 'Llevar a una sola forma lo que cada documento escribe a su manera, como las fechas y los importes. Las reglas van en el prompt, junto al esquema.',
        en: 'Bringing to a single form what each document writes its own way, such as dates and amounts. The rules go in the prompt, beside the schema.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-prose-around-json',
      type: 'single',
      objective: 'extract-with-a-tool',
      prompt: {
        es: 'Un museo le pide a Claude, en el prompt, los datos de cada ficha de préstamo en JSON. El programa que los guarda se detiene unas veces porque hay una frase antes del JSON y otras porque falta una coma. ¿Qué diseño elimina los dos problemas?',
        en: 'A museum asks Claude, in the prompt, for the data on each loan form as JSON. The program that saves it stops, sometimes because there is a sentence before the JSON and sometimes because a comma is missing. Which design removes both problems?',
      },
      hint: {
        es: 'Piense en si los datos viajan dentro del texto o en un lugar aparte.',
        en: 'Think about whether the data travels inside the text or in a place of its own.',
      },
      options: [
        {
          id: 'tool-with-schema',
          text: {
            es: 'Una herramienta con un esquema JSON, y leer los datos de su llamada.',
            en: 'A tool with a JSON schema, and reading the data from its call.',
          },
          correct: true,
          why: {
            es: 'Los datos llegan en `input`, separados del texto y con los campos del esquema. Ya no hay una frase que quitar ni un JSON escrito dentro de un párrafo.',
            en: 'The data arrives in `input`, apart from the text and with the fields of the schema. There is no sentence to strip and no JSON typed inside a paragraph.',
          },
        },
        {
          id: 'louder-prompt',
          text: {
            es: 'Un prompt que repita al principio y al final «responda solo con JSON válido».',
            en: 'A prompt that repeats “answer only with valid JSON” at the start and the end.',
          },
          correct: false,
          why: {
            es: 'Repetir la instrucción puede ayudar, pero el JSON sigue siendo texto que Claude escribe. Nada asegura que no falte otra coma.',
            en: 'Repeating the instruction may help, but the JSON is still text that Claude writes. Nothing guarantees that another comma won’t go missing.',
          },
        },
        {
          id: 'trim-the-text',
          text: {
            es: 'Un programa que borre todo lo que esté antes de la primera llave del JSON.',
            en: 'A program that deletes everything before the first brace of the JSON.',
          },
          correct: false,
          why: {
            es: 'Eso quita la frase y deja la coma que falta. Cada forma nueva de equivocarse pediría otro arreglo.',
            en: 'That removes the sentence and leaves the missing comma. Each new way of going wrong would need another patch.',
          },
        },
        {
          id: 'send-again',
          text: {
            es: 'Un segundo envío de la misma ficha cuando el JSON no se pueda leer.',
            en: 'Sending the same form a second time whenever the JSON can’t be read.',
          },
          correct: false,
          why: {
            es: 'El segundo intento llega por el mismo camino y puede fallar igual. El museo pagaría dos veces por una ficha sin corregir la causa.',
            en: 'The second attempt comes the same way and can fail just as well. The museum would pay twice for one form without fixing the cause.',
          },
        },
      ],
    },
    {
      id: 'practice-new-fault',
      type: 'single',
      objective: 'design-fields',
      prompt: {
        es: 'Una empresa de ascensores clasifica los reportes de avería con un campo que acepta `door`, `cable` o `button`. Cada mes hay averías claras de otro tipo, como una luz fundida, y quedan guardadas como `cable`. El equipo quiere seguir contando las averías por tipo y saber cuáles faltan en la lista. ¿Qué cambio conviene?',
        en: 'An elevator company classifies fault reports with a field that accepts `door`, `cable` or `button`. Every month there are clear faults of another type, such as a burned-out light, and they get saved as `cable`. The team wants to keep counting faults by type and learn which ones the list is missing. Which change fits?',
      },
      hint: {
        es: 'El reporte está claro. Lo que falta es un lugar para él.',
        en: 'The report is clear. What’s missing is a place for it.',
      },
      options: [
        {
          id: 'other-and-detail',
          text: {
            es: 'Agregar `other` a la lista y un campo de texto que diga cuál es la avería.',
            en: 'Add `other` to the list, and a text field that says what the fault is.',
          },
          correct: true,
          why: {
            es: 'La lista obligaba a elegir un tipo equivocado. Con `other`, las averías previstas se siguen contando y el detalle muestra cuáles faltan.',
            en: 'The list forced a wrong type. With `other`, the expected faults still get counted and the detail shows which ones are missing.',
          },
        },
        {
          id: 'free-text',
          text: {
            es: 'Cambiar la lista por un campo de texto libre donde quepa cualquier avería.',
            en: 'Replace the list with a free text field that has room for any fault.',
          },
          correct: false,
          why: {
            es: 'La misma avería podría llegar como «luz fundida», «foco quemado» o «sin luz», y el equipo ya no la contaría por tipo.',
            en: 'The same fault could arrive as “burned-out light”, “dead bulb” or “no light”, and the team would no longer count it by type.',
          },
        },
        {
          id: 'null-for-new',
          text: {
            es: 'Hacer que el campo admita `null` y dejarlo vacío si la avería no está en la lista.',
            en: 'Let the field accept `null`, and leave it empty if the fault isn’t on the list.',
          },
          correct: false,
          why: {
            es: '`null` dice que el reporte no trae el dato, y aquí sí lo trae. El equipo perdería justo los tipos que quiere descubrir.',
            en: '`null` says the report doesn’t have the information, and here it does. The team would lose the very types it wants to discover.',
          },
        },
        {
          id: 'unclear-for-new',
          text: {
            es: 'Agregar `unclear` a la lista para las averías que no sean de esos tres tipos.',
            en: 'Add `unclear` to the list for the faults that aren’t one of those three types.',
          },
          correct: false,
          why: {
            es: '`unclear` es para un reporte que no permite decidir. Una luz fundida se entiende bien, y `unclear` no guardaría qué falló.',
            en: '`unclear` is for a report that can’t be settled. A burned-out light is easy to understand, and `unclear` wouldn’t record what failed.',
          },
        },
      ],
    },
    {
      id: 'practice-read-the-deed-first',
      type: 'single',
      objective: 'choose-tool-choice',
      prompt: {
        es: 'En un registro de la propiedad, Claude tiene `read_deed`, que extrae los datos de una escritura, y dos herramientas que buscan al dueño y el terreno con esos datos. A veces empieza por una búsqueda, sin tener todavía el número de escritura. El modelo admite cualquier valor de `tool_choice`. ¿Cómo se asegura que la extracción ocurra primero?',
        en: 'At a land registry, Claude has `read_deed`, which extracts the data from a deed, and two tools that look up the owner and the plot with that data. Sometimes it starts with a lookup, before it has the deed number. The model accepts every value of `tool_choice`. How do you make sure the extraction happens first?',
      },
      hint: {
        es: 'Aquí se sabe qué herramienta tiene que ir primero.',
        en: 'Here you know which tool has to go first.',
      },
      options: [
        {
          id: 'force-read-deed',
          text: {
            es: 'Forzar `read_deed` con `tool_choice` en la primera solicitud del proceso.',
            en: 'Force `read_deed` with `tool_choice` in the first request of the process.',
          },
          correct: true,
          why: {
            es: 'Con una herramienta forzada, Claude tiene que llamar a esa en la solicitud que la nombra. Las búsquedas vienen después, con el número ya leído.',
            en: 'With a forced tool, Claude has to call that one in the request that names it. The lookups come later, with the number already read.',
          },
        },
        {
          id: 'any-of-three',
          text: {
            es: 'Poner `tool_choice` en `any`, para que empiece con una herramienta.',
            en: 'Set `tool_choice` to `any`, so that it starts with a tool.',
          },
          correct: false,
          why: {
            es: '`any` exige una llamada y deja que Claude elija cuál. Una búsqueda sin número también cumpliría.',
            en: '`any` requires a call and lets Claude pick which. A lookup with no number would satisfy it too.',
          },
        },
        {
          id: 'first-in-the-list',
          text: {
            es: 'Poner `read_deed` en el primer lugar de la lista de herramientas.',
            en: 'Put `read_deed` in first place in the list of tools.',
          },
          correct: false,
          why: {
            es: 'La lista dice qué herramientas hay, y no en qué orden usarlas. Con `auto`, Claude decide a cuál llamar.',
            en: 'The list says which tools there are, not the order to use them in. With `auto`, Claude decides which one to call.',
          },
        },
        {
          id: 'number-required',
          text: {
            es: 'Hacer obligatorio el número de escritura en las dos búsquedas.',
            en: 'Make the deed number a required field in both lookups.',
          },
          correct: false,
          why: {
            es: 'El campo obligatorio exige un número, y Claude podría inventarlo si todavía no leyó la escritura. No cambia el orden.',
            en: 'A required field demands a number, and Claude might make one up if it hasn’t read the deed yet. It doesn’t change the order.',
          },
        },
      ],
    },
    {
      id: 'practice-meter-readings',
      type: 'single',
      objective: 'separate-shape-from-meaning',
      prompt: {
        es: 'Una empresa de electricidad extrae de cada hoja de medidor la lectura inicial, la final y el consumo, con `strict: true`. Todos los registros cumplen el esquema. En algunos, el consumo no es la resta de las dos lecturas. ¿Qué lo explica?',
        en: 'A power company extracts the first reading, the last reading and the usage from each meter sheet, with `strict: true`. Every record fits the schema. In some, the usage isn’t the difference between the two readings. What explains it?',
      },
      hint: {
        es: 'Pregúntese qué comprueba un esquema cuando recibe un número.',
        en: 'Ask yourself what a schema checks when it receives a number.',
      },
      options: [
        {
          id: 'types-not-sums',
          text: {
            es: 'El esquema revisa campos y tipos, pero no si las cifras concuerdan entre sí.',
            en: 'The schema checks fields and types, not whether the figures agree.',
          },
          correct: true,
          why: {
            es: 'Un consumo equivocado sigue siendo un número, así que cumple el esquema. La resta la tiene que hacer el programa después de la extracción.',
            en: 'A wrong usage is still a number, so it fits the schema. The subtraction is for the program to do after the extraction.',
          },
        },
        {
          id: 'strict-was-off',
          text: {
            es: 'El modo estricto no se aplicó, porque habría rechazado un consumo mal calculado.',
            en: 'Strict mode wasn’t applied, because it would have rejected a miscalculated usage.',
          },
          correct: false,
          why: {
            es: 'El modo estricto hizo su trabajo: todos los registros tienen los campos y los tipos pedidos. No hace cuentas con los valores.',
            en: 'Strict mode did its job: every record has the fields and types that were asked for. It does no arithmetic with the values.',
          },
        },
        {
          id: 'usage-not-required',
          text: {
            es: 'El consumo no está entre los campos obligatorios, y Claude lo llena a su manera.',
            en: 'The usage isn’t among the required fields, so Claude fills it in its own way.',
          },
          correct: false,
          why: {
            es: 'El consumo llegó en esos registros, con un valor equivocado. Ponerlo en `required` asegura que aparezca, y ya aparece.',
            en: 'The usage did arrive in those records, with a wrong value. Putting it in `required` makes sure it appears, and it already does.',
          },
        },
        {
          id: 'cut-off-answer',
          text: {
            es: 'Las respuestas se cortaron al llegar al máximo de tokens y perdieron cifras.',
            en: 'The answers were cut off at the maximum number of tokens and lost digits.',
          },
          correct: false,
          why: {
            es: 'Una respuesta cortada puede llegar con campos de menos y trae `max_tokens` en `stop_reason`. Estos registros están completos.',
            en: 'An answer that is cut off can arrive with fields missing, and its `stop_reason` is `max_tokens`. These records are complete.',
          },
        },
      ],
    },
    {
      id: 'practice-birth-dates',
      type: 'single',
      objective: 'write-conversion-rules',
      prompt: {
        es: 'Un club de atletismo digitaliza fichas de inscripción. La fecha de nacimiento viene como 5/8/1990, «5 de agosto de 1990» o 1990-08-05, y así queda guardada. El club no puede ordenar a nadie por edad. `birth_date` es un texto obligatorio y el esquema es estricto. ¿Qué falta?',
        en: 'A running club digitizes its sign-up forms. The date of birth comes as 5/8/1990, “August 5, 1990” or 1990-08-05, and it is saved that way. The club can’t sort anybody by age. `birth_date` is a required string and the schema is strict. What is missing?',
      },
      hint: {
        es: 'Las tres fechas son textos válidos. Alguien tiene que decir cuál de las tres formas quiere.',
        en: 'All three dates are valid strings. Somebody has to say which of the three forms is wanted.',
      },
      options: [
        {
          id: 'rule-for-dates',
          text: {
            es: 'Una regla en el prompt que pida AAAA-MM-DD y diga si en 5/8 va primero el día.',
            en: 'A prompt rule that asks for YYYY-MM-DD and says whether 5/8 starts with the day.',
          },
          correct: true,
          why: {
            es: 'El esquema exige un texto, y cualquiera de las tres formas lo es. La regla dice a cuál convertir y cómo leer las fechas que tienen dos lecturas.',
            en: 'The schema demands a string, and any of the three forms is one. The rule says which to convert to and how to read the dates that can be read two ways.',
          },
        },
        {
          id: 'field-per-format',
          text: {
            es: 'Un campo distinto para cada forma de escribir la fecha, y que Claude llene el que toque.',
            en: 'A separate field for each way of writing the date, with Claude filling in the one that applies.',
          },
          correct: false,
          why: {
            es: 'La fecha quedaría repartida en tres campos, cada uno con su formato. El programa seguiría sin poder ordenar por edad.',
            en: 'The date would be spread over three fields, each in its own format. The program still couldn’t sort by age.',
          },
        },
        {
          id: 'null-odd-dates',
          text: {
            es: 'Permitir `null` en `birth_date` para las fechas que no vengan como 1990-08-05.',
            en: 'Allowing `null` in `birth_date` for the dates that don’t come as 1990-08-05.',
          },
          correct: false,
          why: {
            es: 'La ficha sí trae la fecha, y el club la perdería. `null` es para lo que el documento no dice.',
            en: 'The form does have the date, and the club would lose it. `null` is for what the document doesn’t say.',
          },
        },
        {
          id: 'extract-twice',
          text: {
            es: 'Una segunda extracción de las fichas cuya fecha no venga como 1990-08-05.',
            en: 'A second extraction of the forms whose date doesn’t come as 1990-08-05.',
          },
          correct: false,
          why: {
            es: 'Nadie le ha dicho a Claude qué forma se quiere, así que el segundo intento puede devolver lo mismo.',
            en: 'Nobody has told Claude which form is wanted, so the second attempt can return the same thing.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-empty-rows',
      type: 'single',
      objective: 'extract-with-a-tool',
      prompt: {
        es: 'Una editorial extrae los datos de sus contratos con la herramienta `record_contract`. Las respuestas traen `stop_reason` en `tool_use`, pero la tabla se llena de filas vacías. El programa toma el texto de cada respuesta y lo guarda. ¿Qué hay que corregir?',
        en: 'A publisher extracts data from its contracts with the tool `record_contract`. The responses have `stop_reason` set to `tool_use`, but the table fills up with empty rows. The program takes the text of each response and saves it. What has to be fixed?',
      },
      options: [
        {
          id: 'read-the-input',
          text: {
            es: 'Tomar los datos del campo `input`, en el bloque `tool_use` de la respuesta.',
            en: 'Take the data from the `input` field, in the `tool_use` block of the response.',
          },
          correct: true,
          why: {
            es: 'Los datos extraídos son lo que Claude envía en la llamada, y vienen en `input`. El texto de esa respuesta puede faltar o ser una sola frase.',
            en: 'The extracted data is what Claude sends in the call, and it comes in `input`. The text of that response may be absent, or a single sentence.',
          },
        },
        {
          id: 'repeat-in-text',
          text: {
            es: 'Pedir en el prompt que Claude repita los datos en el texto.',
            en: 'Ask in the prompt for Claude to repeat the data in the text.',
          },
          correct: false,
          why: {
            es: 'Los datos volverían a viajar dentro de un texto, sin la forma que da el esquema. Ya están completos en la llamada.',
            en: 'The data would travel inside text again, without the shape the schema gives. It is already complete in the call.',
          },
        },
        {
          id: 'switch-to-auto',
          text: {
            es: 'Poner `tool_choice` en `auto` para que Claude conteste con texto.',
            en: 'Set `tool_choice` to `auto` so that Claude answers with text.',
          },
          correct: false,
          why: {
            es: 'Con `auto` podría llegar texto y ninguna llamada. La editorial perdería los datos que hoy sí recibe y no lee.',
            en: 'With `auto` there could be text and no call. The publisher would lose the data it already receives and doesn’t read.',
          },
        },
        {
          id: 'return-the-contract',
          text: {
            es: 'Programar `record_contract` para que busque el contrato y lo devuelva.',
            en: 'Program `record_contract` to look up the contract and return it.',
          },
          correct: false,
          why: {
            es: 'Una herramienta de extracción no tiene que buscar nada. Los datos llegaron en la llamada, antes de que el programa ejecutara nada.',
            en: 'An extraction tool doesn’t have to look anything up. The data arrived in the call, before any code ran.',
          },
        },
      ],
    },
    {
      id: 'quiz-missing-mileage',
      type: 'single',
      objective: 'design-fields',
      prompt: {
        es: 'Un taller mecánico digitaliza sus hojas de recepción. La placa y la fecha están en todas. El kilometraje falta en algunas, y el taller necesita saber en cuáles para llamar al cliente. ¿Qué esquema le conviene?',
        en: 'A car repair shop digitizes its check-in sheets. The plate and the date are on all of them. The mileage is missing on some, and the shop needs to know which so it can call the customer. Which schema fits?',
      },
      options: [
        {
          id: 'only-mileage-null',
          text: {
            es: 'La placa y la fecha exigen un valor, y el kilometraje admite `null`.',
            en: 'The plate and the date demand a value, and the mileage accepts `null`.',
          },
          correct: true,
          why: {
            es: 'Solo el kilometraje puede faltar en la hoja, así que solo ese campo necesita una manera de decirlo. Los registros con `null` dicen a qué clientes hay que llamar.',
            en: 'Only the mileage can be missing from the sheet, so only that field needs a way to say so. The records with `null` say which customers to call.',
          },
        },
        {
          id: 'zero-when-missing',
          text: {
            es: 'Los tres exigen un valor, y el kilometraje lleva 0 si la hoja no lo trae.',
            en: 'All three demand a value, and the mileage is 0 if the sheet doesn’t have it.',
          },
          correct: false,
          why: {
            es: 'Un 0 también puede ser el kilometraje de un auto nuevo. El taller no sabría cuál es un dato y cuál es un hueco.',
            en: 'A 0 can also be the mileage of a new car. The shop couldn’t tell which is a value and which is a gap.',
          },
        },
        {
          id: 'all-null',
          text: {
            es: 'Los tres admiten `null`, para que Claude no tenga que inventar ningún dato.',
            en: 'All three accept `null`, so that Claude doesn’t have to make up any value.',
          },
          correct: false,
          why: {
            es: 'Con `null` en la placa, un registro sin ella cumple el esquema y nadie nota que faltó leerla. La placa y la fecha están en todas las hojas, así que conviene exigirlas.',
            en: 'If the plate accepts `null`, a record without one fits the schema and nobody notices it wasn’t read. The plate and the date are on every sheet, so it makes sense to demand them.',
          },
        },
        {
          id: 'mileage-as-text',
          text: {
            es: 'Los tres exigen un valor, y el kilometraje es un texto donde cabe «no consta».',
            en: 'All three demand a value, and the mileage is a string that can say “not given”.',
          },
          correct: false,
          why: {
            es: 'Unas hojas llegarían con «no consta», otras con «sin dato» o «N/A», y el programa tendría que reconocerlas todas. El kilometraje también dejaría de ser un número.',
            en: 'Some sheets would come back with “not given”, others with “no data” or “N/A”, and the program would have to recognize them all. The mileage would also stop being a number.',
          },
        },
      ],
    },
    {
      id: 'quiz-two-readings',
      type: 'single',
      objective: 'design-fields',
      prompt: {
        es: 'Una lavandería clasifica comentarios con un campo que acepta `praise`, `complaint`, `question` y `other`. Algunos, como «Otra vez ustedes», pueden ser un elogio o una queja. Hoy quedan en `complaint`, y el informe los cuenta como quejas seguras. ¿Qué cambio conviene?',
        en: 'A laundry service classifies comments with a field that accepts `praise`, `complaint`, `question` and `other`. Some, like “You again”, could be praise or a complaint. Today they end up in `complaint`, and the report counts them as definite complaints. Which change fits?',
      },
      options: [
        {
          id: 'add-unclear',
          text: {
            es: 'Agregar `unclear` a la lista, para los comentarios en que el texto no permite decidir.',
            en: 'Add `unclear` to the list, for the comments whose text doesn’t let anyone decide.',
          },
          correct: true,
          why: {
            es: 'Con `unclear` la duda queda registrada en vez de esconderse en una categoría. El informe puede contar esos comentarios aparte y una persona puede leerlos.',
            en: 'With `unclear` the doubt is on record instead of hiding in a category. The report can count those comments separately and a person can read them.',
          },
        },
        {
          id: 'use-other',
          text: {
            es: 'Enviarlos a `other`, con un campo de texto que diga de qué trata el comentario.',
            en: 'Send them to `other`, with a text field that says what the comment is about.',
          },
          correct: false,
          why: {
            es: '`other` es para un tema claro que no está en la lista. Aquí los dos temas posibles sí están, y falta saber cuál es.',
            en: '`other` is for a clear topic that isn’t on the list. Here both possible topics are on it, and the question is which one it is.',
          },
        },
        {
          id: 'most-likely',
          text: {
            es: 'Pedir en el prompt que elija siempre la categoría que le parezca más probable.',
            en: 'Ask in the prompt to choose whichever category seems most likely every time.',
          },
          correct: false,
          why: {
            es: 'El informe seguiría contando una suposición como un dato seguro. Nadie sabría qué comentarios revisar.',
            en: 'The report would go on counting a guess as a certain fact. Nobody would know which comments to review.',
          },
        },
        {
          id: 'leave-out-short',
          text: {
            es: 'Sacar el campo de `required`, para que Claude lo omita cuando el comentario sea corto.',
            en: 'Take the field out of `required`, so that Claude leaves it out when the comment is short.',
          },
          correct: false,
          why: {
            es: 'Un comentario corto puede ser muy claro, como «Pésimo servicio». Además, un campo ausente no dice si hubo una duda o si faltó clasificarlo.',
            en: 'A short comment can be perfectly clear, like “Terrible service”. An absent field also doesn’t say whether there was a doubt or nobody classified it.',
          },
        },
      ],
    },
    {
      id: 'quiz-mixed-inbox',
      type: 'single',
      objective: 'choose-tool-choice',
      prompt: {
        es: 'Una universidad recibe en el mismo buzón certificados de notas, cartas de recomendación y diplomas de idioma. El programa no sabe cuál llegó. Envía cada documento con tres herramientas de extracción, una por tipo, y `tool_choice` en `auto`. Algunas cartas vuelven con un comentario de Claude y sin datos. El modelo admite cualquier valor de `tool_choice`. ¿Qué cambio asegura que cada documento produzca datos?',
        en: 'A university gets transcripts, recommendation letters and language certificates in one inbox. The program doesn’t know which one has arrived. It sends each document with three extraction tools, one per type, and `tool_choice` set to `auto`. Some letters come back with a comment from Claude and no data. The model accepts every value of `tool_choice`. Which change guarantees that every document produces data?',
      },
      options: [
        {
          id: 'any-with-all',
          text: {
            es: 'Dejar las tres herramientas y poner `tool_choice` en `any`.',
            en: 'Keep the three tools and set `tool_choice` to `any`.',
          },
          correct: true,
          why: {
            es: '`any` exige una llamada y deja que Claude elija la herramienta según el documento. Así hay datos aunque el programa no conozca el tipo.',
            en: '`any` requires a call and lets Claude pick the tool to suit the document. That gives you data even though the program doesn’t know the type.',
          },
        },
        {
          id: 'strict-with-auto',
          text: {
            es: 'Dejar `auto` y agregar `strict: true` a las tres herramientas.',
            en: 'Keep `auto` and add `strict: true` to the three tools.',
          },
          correct: false,
          why: {
            es: '`strict` asegura la forma de una llamada, y con esas cartas no hubo ninguna. Con `auto`, Claude todavía puede contestar con texto.',
            en: '`strict` guarantees the shape of a call, and for those letters there was none. With `auto`, Claude can still answer with text.',
          },
        },
        {
          id: 'force-the-letter-tool',
          text: {
            es: 'Forzar con `tool_choice` la herramienta de las cartas de recomendación.',
            en: 'Force the tool for recommendation letters through `tool_choice`.',
          },
          correct: false,
          why: {
            es: 'Con un certificado o un diploma, Claude tendría que llenar el formulario de una carta, y dejaría campos vacíos o inventados. Forzar una herramienta sirve cuando ya se sabe qué documento llegó.',
            en: 'With a transcript or a language certificate, Claude would have to fill in the form for a letter, and would leave fields empty or made up. Forcing a tool works when you already know which document has arrived.',
          },
        },
        {
          id: 'better-description',
          text: {
            es: 'Dejar `auto` y describir mejor la herramienta de las cartas.',
            en: 'Keep `auto` and describe the tool for letters better.',
          },
          correct: false,
          why: {
            es: 'Una buena descripción ayuda a Claude a elegir la herramienta, pero no lo obliga a llamarla. Alguna carta todavía podría volver con texto y sin datos.',
            en: 'A good description helps Claude pick the tool, but it doesn’t require the call. A letter could still come back with text and no data.',
          },
        },
      ],
    },
    {
      id: 'quiz-same-form-again',
      type: 'single',
      objective: 'choose-tool-choice',
      prompt: {
        es: 'Un salón de eventos tiene un agente que lee el formulario del cliente con `read_event_form`, revisa fechas con `check_calendar` y le escribe una respuesta. Todas las solicitudes llevan `tool_choice` con `read_event_form` forzada. El agente lee el formulario una y otra vez y nunca revisa fechas. ¿Qué se corrige?',
        en: 'An events venue has an agent that reads the customer’s form with `read_event_form`, checks dates with `check_calendar` and writes a reply. Every request carries `tool_choice` with `read_event_form` forced. The agent reads the form over and over and never checks dates. What should change?',
      },
      options: [
        {
          id: 'auto-after-first',
          text: {
            es: 'Pasar a `auto` en cuanto llegan los datos del formulario.',
            en: 'Switch to `auto` as soon as the data from the form arrives.',
          },
          correct: true,
          why: {
            es: '`tool_choice` se aplica a cada solicitud que lo lleva, y mientras nombre a `read_event_form` Claude no puede llamar a otra. Con `auto` puede revisar fechas y después contestar.',
            en: '`tool_choice` applies to each request that carries it, and while it names `read_event_form` Claude can’t call another tool. With `auto` it can check dates and then reply.',
          },
        },
        {
          id: 'any-everywhere',
          text: {
            es: 'Poner `any` en todas las solicitudes, para que elija entre las dos.',
            en: 'Set `any` in every request, so that it can choose between the two.',
          },
          correct: false,
          why: {
            es: 'Podría revisar las fechas, pero cada solicitud le exigiría otra llamada. Nunca llegaría a escribirle al cliente.',
            en: 'It could check the dates, but each request would demand one more call. It would never get to write to the customer.',
          },
        },
        {
          id: 'limit-the-laps',
          text: {
            es: 'Detener al agente cuando haya leído el formulario tres veces.',
            en: 'Stop the agent once it has read the form three times.',
          },
          correct: false,
          why: {
            es: 'El agente terminaría con tres lecturas iguales y ninguna fecha revisada. El límite corta la repetición y deja la causa.',
            en: 'The agent would end with three identical readings and no dates checked. The limit cuts the repetition short and leaves the cause.',
          },
        },
        {
          id: 'describe-the-order',
          text: {
            es: 'Decir en la descripción de `check_calendar` que va después del formulario.',
            en: 'Say in the description of `check_calendar` that it goes after the form.',
          },
          correct: false,
          why: {
            es: 'Una descripción influye cuando Claude puede elegir. Con una herramienta forzada no elige.',
            en: 'A description has an influence when Claude can choose. With a forced tool, it doesn’t choose.',
          },
        },
      ],
    },
    {
      id: 'quiz-boxes-as-text',
      type: 'single',
      objective: 'separate-shape-from-meaning',
      prompt: {
        es: 'Una empresa de mudanzas extrae inventarios con `record_move`. En su esquema, `boxes` es un número entero obligatorio, y todos los inventarios traen ese número. Aun así, a veces llega `"12"` como texto y alguna vez el campo falta. La definición lleva `name`, `description` e `input_schema`, y nada más. ¿Qué elimina estos errores?',
        en: 'A moving company extracts inventories with `record_move`. In its schema, `boxes` is a required integer, and every inventory has that number. Even so, it sometimes arrives as the string `"12"`, and now and then the field is absent. The definition has `name`, `description` and `input_schema`, and nothing else. What removes these errors?',
      },
      options: [
        {
          id: 'turn-strict-on',
          text: {
            es: 'Agregar `strict: true` a la definición de `record_move`, al lado de su nombre.',
            en: 'Add `strict: true` to the definition of `record_move`, next to its name.',
          },
          correct: true,
          why: {
            es: 'Los dos errores son de forma: un tipo equivocado y un campo obligatorio ausente. El modo estricto asegura que la llamada cumpla el esquema.[^api-strict-tool-use]',
            en: 'Both are errors of shape: a wrong type and an absent required field. Strict mode guarantees that the call fits the schema.[^api-strict-tool-use]',
          },
        },
        {
          id: 'prompt-for-numbers',
          text: {
            es: 'Pedir en el prompt que escriba `boxes` como número y no lo omita.',
            en: 'Ask in the prompt to write `boxes` as a number and not leave it out.',
          },
          correct: false,
          why: {
            es: 'La instrucción puede reducir los errores, pero no asegura el tipo ni que el campo aparezca. Hay una opción hecha para eso.',
            en: 'The instruction may reduce the errors, but it guarantees neither the type nor that the field appears. There is an option made for that.',
          },
        },
        {
          id: 'boxes-as-string',
          text: {
            es: 'Declarar `boxes` como texto y convertirlo a número en el programa.',
            en: 'Declare `boxes` as a string and turn it into a number in the program.',
          },
          correct: false,
          why: {
            es: 'El esquema aceptaría también «unas doce», que el programa no puede convertir. Y el campo todavía podría faltar.',
            en: 'The schema would also accept “about twelve”, which the program can’t convert. And the field could still be absent.',
          },
        },
        {
          id: 'boxes-nullable',
          text: {
            es: 'Hacer que `boxes` admita `null` para las veces en que no llega.',
            en: 'Let `boxes` accept `null` for the times when it doesn’t arrive.',
          },
          correct: false,
          why: {
            es: '`null` es para un inventario que no dice cuántas cajas hay, y todos lo dicen. Tampoco corrige el número que llega como texto.',
            en: '`null` is for an inventory that doesn’t say how many boxes there are, and they all do. It doesn’t fix the number that arrives as a string either.',
          },
        },
      ],
    },
    {
      id: 'quiz-swapped-dates',
      type: 'single',
      objective: 'separate-shape-from-meaning',
      prompt: {
        es: 'Una empresa alquila maquinaria y extrae de cada contrato la fecha de entrega y la de devolución, con un esquema estricto. En algunos registros, las dos fechas están intercambiadas. El jefe quiere quitar la revisión final porque «el esquema ya lo valida todo». ¿Qué conviene hacer?',
        en: 'A company rents out machinery and extracts the delivery date and the return date from each contract, with a strict schema. In some records the two dates are swapped. The manager wants to drop the final review because “the schema already validates everything”. What should the team do?',
      },
      options: [
        {
          id: 'compare-the-dates',
          text: {
            es: 'Comprobar en el programa que la devolución sea posterior a la entrega.',
            en: 'Check in the program that the return comes after the delivery.',
          },
          correct: true,
          why: {
            es: 'El esquema ve dos fechas bien escritas y no sabe que están en el campo equivocado. Compararlas en el código descubre ese error de significado.',
            en: 'The schema sees two well-formed dates and doesn’t know they are in the wrong fields. Comparing them in code catches that semantic error.',
          },
        },
        {
          id: 'drop-the-review',
          text: {
            es: 'Quitar la revisión, porque el modo estricto garantiza los dos campos.',
            en: 'Drop the review, because strict mode guarantees both fields.',
          },
          correct: false,
          why: {
            es: 'El modo estricto garantiza que los campos estén y tengan el tipo pedido. Los registros con las fechas intercambiadas ya pasaron por él.',
            en: 'Strict mode guarantees that the fields are there and have the right type. The records with swapped dates already went through it.',
          },
        },
        {
          id: 'null-when-unsure',
          text: {
            es: 'Permitir `null` en las dos fechas, para que Claude omita las dudosas.',
            en: 'Allow `null` in both dates, so that Claude leaves the doubtful ones out.',
          },
          correct: false,
          why: {
            es: 'Los contratos traen las dos fechas, así que no hay nada que dejar vacío. Una fecha en el campo equivocado seguiría cumpliendo el esquema.',
            en: 'The contracts have both dates, so there is nothing to leave empty. A date in the wrong field would still fit the schema.',
          },
        },
        {
          id: 'one-text-field',
          text: {
            es: 'Juntar las dos fechas en un solo campo de texto, para que no se crucen.',
            en: 'Put both dates in a single text field, so they can’t be swapped.',
          },
          correct: false,
          why: {
            es: 'El programa tendría que volver a separarlas y adivinar cuál es cuál. El error seguiría ahí, en un lugar más difícil de revisar.',
            en: 'The program would have to split them again and guess which is which. The error would still be there, in a place that is harder to check.',
          },
        },
      ],
    },
    {
      id: 'quiz-decimal-point',
      type: 'single',
      objective: 'write-conversion-rules',
      prompt: {
        es: 'Una importadora de té extrae precios de listas de varios países. En unas, 1.250 quiere decir mil doscientos cincuenta, y en otras, uno y un cuarto. `price` es un número, el esquema es estricto y algunos precios llegan mil veces más bajos. ¿Qué cambio ataca la causa?',
        en: 'A tea importer extracts prices from lists that come from several countries. On some, 1.250 means one thousand two hundred fifty, and on others, one and a quarter. `price` is a number, the schema is strict, and some prices arrive a thousand times too low. Which change goes to the cause?',
      },
      options: [
        {
          id: 'separator-rule',
          text: {
            es: 'Decir en el prompt cómo leer los separadores de cada país y cómo escribir el número.',
            en: 'Say in the prompt how to read each country’s separators and how to write the number.',
          },
          correct: true,
          why: {
            es: 'Tanto 1.25 como 1250 son números válidos para el esquema. Lo que decide cuál corresponde es la costumbre de cada país, y esa regla va en el prompt.',
            en: 'Both 1.25 and 1250 are valid numbers for the schema. What settles which one applies is each country’s custom, and that rule goes in the prompt.',
          },
        },
        {
          id: 'price-as-text',
          text: {
            es: 'Declarar `price` como texto, para guardar el precio tal como aparece en la lista.',
            en: 'Declare `price` as a string, to save the price exactly as it appears on the list.',
          },
          correct: false,
          why: {
            es: 'El programa recibiría «1.250» sin saber cómo leerlo. La duda pasaría de Claude a su código.',
            en: 'The program would receive “1.250” without knowing how to read it. The doubt would move from Claude to your code.',
          },
        },
        {
          id: 'multiply-low-prices',
          text: {
            es: 'Multiplicar por mil en el programa los precios que parezcan demasiado bajos.',
            en: 'Multiply by a thousand, in the program, the prices that look too low.',
          },
          correct: false,
          why: {
            es: 'Un té barato pasaría por un error de lectura. El programa adivinaría después lo que el prompt puede aclarar antes.',
            en: 'A cheap tea would pass for a misread price. The program would guess afterwards what the prompt can make clear beforehand.',
          },
        },
        {
          id: 'force-the-tool',
          text: {
            es: 'Forzar la herramienta de extracción, para que ninguna lista quede sin procesar.',
            en: 'Force the extraction tool, so that no price list is left unprocessed.',
          },
          correct: false,
          why: {
            es: 'Los precios ya llegan por la herramienta, así que las llamadas ocurren. Forzarlas no cambia cómo se lee 1.250.',
            en: 'The prices already arrive through the tool, so the calls are happening. Forcing them doesn’t change how 1.250 is read.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-where-is-the-data',
      front: {
        es: 'Claude llamó a una herramienta de extracción. ¿Dónde lee el programa los datos?',
        en: 'Claude called an extraction tool. Where does the program read the data?',
      },
      back: {
        es: 'En el campo `input` del bloque `tool_use`.',
        en: 'In the `input` field of the `tool_use` block.',
      },
    },
    {
      id: 'card-null',
      front: {
        es: '¿Cómo se evita que Claude invente un dato que el documento puede no traer?',
        en: 'How do you keep Claude from making up a value the document may not have?',
      },
      back: {
        es: 'El campo admite `null` o es opcional. Si exige un valor, lo empuja a inventar.',
        en: 'The field accepts `null` or is optional. If it demands a value, it pushes Claude to make one up.',
      },
    },
    {
      id: 'card-other-unclear',
      front: {
        es: 'En una lista cerrada, ¿para qué sirven `other` y `unclear`?',
        en: 'In a closed list, what are `other` and `unclear` for?',
      },
      back: {
        es: '`other`, con un campo de detalle, es para un caso claro que no está en la lista. `unclear` es para uno que no se puede decidir.',
        en: '`other`, with a detail field, is for a clear case that isn’t on the list. `unclear` is for one that can’t be settled.',
      },
    },
    {
      id: 'card-tool-choice',
      front: {
        es: '¿Qué puede pasar con `auto`, con `any` y con una herramienta forzada?',
        en: 'What can happen with `auto`, with `any` and with a forced tool?',
      },
      back: {
        es: '`auto`: una llamada o texto. `any`: una llamada, a la herramienta que Claude elija. Forzada: una llamada a la que usted nombra.',
        en: '`auto`: a call or text. `any`: a call, to the tool Claude picks. Forced: a call to the one you name.',
      },
    },
    {
      id: 'card-unknown-type',
      front: {
        es: 'Hay varios esquemas de extracción y no se sabe qué documento llegó. ¿Qué `tool_choice` conviene?',
        en: 'There are several extraction schemas and the document type is unknown. Which `tool_choice` fits?',
      },
      back: {
        es: '`any`: exige una llamada y deja que Claude elija el esquema.',
        en: '`any`: it requires a call and lets Claude pick the schema.',
      },
    },
    {
      id: 'card-strict-limits',
      front: {
        es: '¿Qué errores elimina un esquema estricto y cuáles deja pasar?',
        en: 'Which errors does a strict schema remove, and which does it let through?',
      },
      back: {
        es: 'Elimina los de forma, como un tipo equivocado. Deja pasar los de significado, como un total que no cuadra.',
        en: 'It removes errors of shape, such as a wrong type. It lets errors of meaning through, such as a total that doesn’t add up.',
      },
    },
    {
      id: 'card-format-rules',
      front: {
        es: 'Los documentos escriben la fecha de tres maneras. ¿Dónde se pide un solo formato?',
        en: 'The documents write the date in three ways. Where do you ask for a single format?',
      },
      back: {
        es: 'En el prompt, con una regla de conversión junto al esquema estricto.',
        en: 'In the prompt, with a conversion rule beside the strict schema.',
      },
    },
  ],
}
