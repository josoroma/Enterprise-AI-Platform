import type { ExamQuestion } from '@/lib/content/schema'

/** The practice exam's questions about schemas, retries and batches. */
export const EXTRACTION_QUESTIONS: ExamQuestion[] = [
  {
    id: 'exam-certificate-with-total',
    type: 'single',
    task: '4.3',
    lesson: 'json-schemas',
    scenario: 'customs-documents',
    prompt: {
      es: 'Puerto Sereno envía cada documento a Claude en una solicitud, con `tool_choice` fijado en `extract_invoice`. Este mes, al buzón de las facturas empezaron a llegar también guías de carga y certificados, sin nada que los distinga, y se guardaron como facturas con un total inventado. El equipo ya tiene una herramienta de extracción para cada tipo, y el modelo admite todos los valores de `tool_choice`. Todo documento debe dar datos, sin pagar una segunda solicitud. ¿Qué cambio conviene?',
      en: 'Puerto Sereno sends each document to Claude in one request, with `tool_choice` set to `extract_invoice`. This month, bills of lading and certificates started to arrive in the invoice mailbox too, with nothing to tell them apart, and they were saved as invoices with a made-up total. The team already has an extraction tool for each type, and the model accepts every value of `tool_choice`. Every document has to produce data, without paying for a second request. Which change fits best?',
    },
    options: [
      {
        id: 'three-and-auto',
        correct: false,
        text: {
          es: 'Ofrecer las tres herramientas en la solicitud y poner `tool_choice` en `auto`',
          en: 'Offer the three tools in the request and set `tool_choice` to `auto`',
        },
        why: {
          es: 'Con `auto`, Claude puede contestar con texto y no llamar a ninguna herramienta,[^api-define-tools] y ese documento se quedaría sin datos. Le permitiría elegir según el tipo, que es lo que hoy falta, pero sin obligarlo a extraer. `auto` conviene cuando una respuesta en texto también sirve.',
          en: 'With `auto`, Claude can answer in text and call no tool,[^api-define-tools] and that document would produce no data. It would let Claude choose by type, which is what is missing today, but it wouldn’t require an extraction. `auto` is right when an answer in text is useful too.',
        },
      },
      {
        id: 'three-and-any',
        correct: true,
        text: {
          es: 'Ofrecer las tres herramientas en la solicitud y poner `tool_choice` en `any`',
          en: 'Offer the three tools in the request and set `tool_choice` to `any`',
        },
        why: {
          es: '`any` obliga a Claude a llamar a una de las herramientas y le deja elegir la que corresponde al documento.[^api-define-tools] Así, un certificado llega con los campos de un certificado, y ningún documento se queda sin datos. Use `any` cuando haga falta una herramienta y no sepa cuál, y fuerce una por su nombre cuando sí lo sepa.[^ccar-f-guide]',
          en: '`any` makes Claude call one of the tools and lets it choose the one that suits the document.[^api-define-tools] A certificate then arrives with a certificate’s fields, and no document is left without data. Use `any` when a tool is needed and you don’t know which, and force one by name when you do.[^ccar-f-guide]',
        },
      },
      {
        id: 'null-total',
        correct: false,
        text: {
          es: 'Seguir forzando `extract_invoice` y admitir `null` en el total de la factura',
          en: 'Keep forcing `extract_invoice` and allow `null` in the total of the invoice',
        },
        why: {
          es: 'El total dejaría de inventarse, pero un certificado seguiría entrando en los campos de una factura, y sus propios datos se perderían. Admitir `null` es lo indicado cuando una factura puede no traer un dato. Aquí lo que no corresponde es el esquema entero.',
          en: 'The total would no longer be made up, but a certificate would still go into an invoice’s fields, and its own data would be lost. Allowing `null` is right when an invoice may lack a value. Here it is the whole schema that doesn’t fit.',
        },
      },
      {
        id: 'type-first',
        correct: false,
        text: {
          es: 'Pedir el tipo en una primera solicitud y forzar su herramienta en la segunda',
          en: 'Ask for the type in a first request and force its tool in the second one',
        },
        why: {
          es: 'Funcionaría, pero con una segunda solicitud por cada documento, que es lo que el equipo no quiere pagar. Con `any`, Claude reconoce el tipo y extrae los datos en la misma llamada. Separar los dos pasos tiene sentido cuando del tipo depende algo más, como el prompt que se usa.',
          en: 'It would work, but with a second request for every document, which is what the team doesn’t want to pay for. With `any`, Claude recognizes the type and extracts the data in the same call. Separating the two steps makes sense when something else depends on the type, such as which prompt to use.',
        },
      },
    ],
  },
  {
    id: 'exam-unstated-insurance',
    type: 'single',
    task: '4.3',
    lesson: 'json-schemas',
    scenario: 'customs-documents',
    prompt: {
      es: 'El esquema para facturas de Puerto Sereno tiene 13 campos obligatorios. Uno es `insurance_value`, de tipo número. En una muestra de 200 facturas, 60 no mencionan ningún seguro. El campo llegó con 0 en 19 de esas 60, y en las otras 41 con el 110% del valor de la mercancía, que es lo que suele asegurarse en el comercio internacional. En una declaración, 0 quiere decir que no hay seguro. Los otros 12 datos aparecen en todas las facturas, y sin ellos no se puede declarar. ¿Qué conviene cambiar primero?',
      en: 'Puerto Sereno’s invoice schema has 13 required fields. One is `insurance_value`, a number. In a sample of 200 invoices, 60 mention no insurance. On 19 of those 60 the field came back as 0, and on the other 41 as 110% of the value of the goods, the amount usually insured in international trade. On a declaration, 0 means that there is no insurance. The other 12 values appear on every invoice, and nothing can be declared without them. What should change first?',
    },
    options: [
      {
        id: 'firm-instruction',
        correct: false,
        text: {
          es: 'Pedirle a Claude en el prompt que no calcule el seguro, y dejar el campo como está',
          en: 'Tell Claude in the prompt not to work out the insurance, and leave the field as it is',
        },
        why: {
          es: 'El esquema seguiría exigiendo un número en esas 60 facturas, así que Claude tendría que escribir alguno de todos modos. Lo probable es que llegaran más ceros, que declaran algo que la factura no dice. Esa frase ayuda cuando el campo ya admite `null`.',
          en: 'The schema would still demand a number on those 60 invoices, so Claude would have to write one anyway. More zeros would probably arrive, and they declare something the invoice doesn’t say. That sentence helps once the field accepts `null`.',
        },
      },
      {
        id: 'reject-110',
        correct: false,
        text: {
          es: 'Rechazar en el código los montos iguales al 110% y repetir esas extracciones',
          en: 'Reject amounts equal to 110% in the code and repeat those extractions',
        },
        why: {
          es: 'El reintento volvería a pedir un número que no está en la factura, y a lo sumo cambiaría el monto inventado. Los ceros seguirían pasando, y una factura con un seguro real del 110% se rechazaría.',
          en: 'The retry would ask again for a number that isn’t on the invoice, and the most it could change is the made-up amount. The zeros would still get through, and an invoice with real insurance of 110% would be rejected.',
        },
      },
      {
        id: 'null-where-missing',
        correct: true,
        text: {
          es: 'Admitir `null` en `insurance_value`, para las facturas que no declaran seguro',
          en: 'Allow `null` in `insurance_value`, for the invoices that state no insurance',
        },
        why: {
          es: 'Un campo obligatorio que no admite `null` pide un número aunque la factura no lo traiga, y empuja a Claude a inventar uno creíble.[^ccar-f-guide] Con `null` tiene una respuesta honesta, y el programa distingue «no consta» de «sin seguro». Dé esa salida a los campos que el documento puede no traer.',
          en: 'A required field that doesn’t accept `null` asks for a number even when the invoice gives none, and pushes Claude to invent a believable one.[^ccar-f-guide] With `null` it has an honest answer, and the program can tell “not stated” from “no insurance”. Give that option to the fields a document may lack.',
        },
      },
      {
        id: 'null-everywhere',
        correct: false,
        text: {
          es: 'Admitir `null` en los 13 campos, para que ninguno obligue a inventar un dato',
          en: 'Allow `null` in all 13 fields, so that none of them forces a made-up value',
        },
        why: {
          es: 'Los otros 12 datos están en todas las facturas, y con `null` pasaría por válida una extracción a la que le falta el peso o el exportador. El esquema dejaría de avisar donde hoy sirve. Admita `null` en el campo que de verdad puede faltar.',
          en: 'The other 12 values are on every invoice, and with `null` an extraction with no weight or no exporter would pass as valid. The schema would stop warning where it helps today. Allow `null` in the field that can really be missing.',
        },
      },
    ],
  },
  {
    id: 'exam-reels-and-packages',
    type: 'single',
    task: '4.3',
    lesson: 'json-schemas',
    scenario: 'customs-documents',
    prompt: {
      es: 'En el esquema de Puerto Sereno, `package_type` admite cuatro valores: `box`, `pallet`, `drum` y `sack`. El programa de declaraciones agrupa por ese campo. Al revisar los errores aparecen dos casos. Unos documentos traen carretes o jaulas, que no están en la lista, y llegan como `box`. Otros dicen «bultos» y nada más, y también llegan como `box`. El equipo quiere usar los primeros para ampliar la lista y que una persona revise los segundos. ¿Qué diseño lo permite?',
      en: 'In Puerto Sereno’s schema, `package_type` accepts four values: `box`, `pallet`, `drum` and `sack`. The declarations program groups by that field. A look at the errors shows two cases. Some documents have reels or cages, which aren’t on the list, and they arrive as `box`. Others say “packages” and nothing else, and they arrive as `box` too. The team wants to use the first kind to extend the list, and to have a person look at the second. Which design allows that?',
    },
    options: [
      {
        id: 'other-and-unclear',
        correct: true,
        text: {
          es: 'Agregar `other` con un campo para el detalle, y `unclear` para los dudosos',
          en: 'Add `other` with a field for the detail, and `unclear` for the doubtful ones',
        },
        why: {
          es: 'Cada valor dice qué hacer después: `other` trae escrito el tipo que falta en la lista, y `unclear` avisa que el documento no permite decidir.[^ccar-f-guide] El programa sigue agrupando por una lista corta. Si una lista cerrada (enum) no tiene esas salidas, Claude tiene que elegir el valor más parecido.',
          en: 'Each value says what to do next: `other` brings the type that the list lacks, written out, and `unclear` warns that the document doesn’t settle it.[^ccar-f-guide] The program still groups by a short list. When a closed list (enum) has no such way out, Claude has to pick the closest value.',
        },
      },
      {
        id: 'free-text',
        correct: false,
        text: {
          es: 'Cambiar la lista por texto libre, para recibir la palabra que usa el documento',
          en: 'Replace the list with free text, to receive the word that the document uses',
        },
        why: {
          es: 'Un mismo empaque llegaría como «tambor», «tambores» o «tamb.», y el programa no podría agrupar. Además, «bultos» pasaría como un valor normal, sin que nadie lo mirara.',
          en: 'The same packaging would arrive as “drum”, “drums” or “drm.”, and the program couldn’t group it. “Packages” would also go through as a normal value, and nobody would look at it.',
        },
      },
      {
        id: 'add-found-types',
        correct: false,
        text: {
          es: 'Agregar a la lista los carretes, las jaulas y lo demás que halló la revisión',
          en: 'Add to the list the reels, the cages and whatever else the review found',
        },
        why: {
          es: 'Arregla los tipos que ya aparecieron, y el próximo que nadie haya visto volverá a llegar como `box`. Los documentos que dicen «bultos» tampoco cambian. Esos tipos se agregan mejor después, cuando `other` muestre cuáles se repiten.',
          en: 'It fixes the types that have already turned up, and the next one nobody has seen will arrive as `box` again. Nothing changes for the documents that say “packages” either. Those types are better added later, when `other` shows which ones repeat.',
        },
      },
      {
        id: 'one-way-out',
        correct: false,
        text: {
          es: 'Agregar `other` para todo lo que hoy no encaja, con un campo para el detalle',
          en: 'Add `other` for everything that doesn’t fit today, with a field for the detail',
        },
        why: {
          es: 'Los carretes quedarían bien, pero los «bultos» irían al mismo grupo. Alguien tendría que leer el detalle de cada `other` para saber cuáles necesitan una persona. Un tipo nuevo y un documento dudoso piden acciones distintas, y conviene que tengan valores distintos.',
          en: 'The reels would be fine, but the “packages” would land in the same group. Somebody would have to read the detail of each `other` to know which ones need a person. A new type and a doubtful document call for different actions, so they should have different values.',
        },
      },
    ],
  },
  {
    id: 'exam-half-percent-discount',
    type: 'single',
    task: '4.3',
    lesson: 'json-schemas',
    scenario: 'customs-documents',
    prompt: {
      es: 'En las facturas que recibe Puerto Sereno, el descuento aparece escrito como «5%», «cinco por ciento» o «0.05». El esquema estricto pide `discount_rate` como número, y todas las extracciones lo cumplen: unas traen 5 y otras 0.05. El programa de declaraciones multiplica por ese número, así que necesita 0.05. También hay descuentos de 0.5%. ¿Qué cambio corrige la causa?',
      en: 'On the invoices Puerto Sereno receives, the discount is written as “5%”, “five percent” or “0.05”. The strict schema asks for `discount_rate` as a number, and every extraction complies: some return 5 and others 0.05. The declarations program multiplies by that number, so it needs 0.05. There are also discounts of 0.5%. Which change fixes the cause?',
    },
    options: [
      {
        id: 'reject-above-one',
        correct: false,
        text: {
          es: 'Rechazar en la validación los valores mayores que 1 y repetir esas extracciones',
          en: 'Reject values greater than 1 during validation and repeat those extractions',
        },
        why: {
          es: 'Un descuento de 0.5% puede llegar como 0.5, que no es mayor que 1, y se aplicaría como un 50% sin ningún aviso. En los que sí se rechazan, repetir la misma solicitud no le dice a Claude qué forma se espera. Ese límite sirve como segunda barrera, cuando la regla ya está en el prompt.',
          en: 'A discount of 0.5% can arrive as 0.5, which isn’t greater than 1, and it would be applied as 50% with no warning. For the ones that are rejected, repeating the same request doesn’t tell Claude which form is expected. That limit works as a second barrier, once the rule is in the prompt.',
        },
      },
      {
        id: 'extract-twice',
        correct: false,
        text: {
          es: 'Extraer cada factura dos veces y aceptar el descuento cuando las dos coincidan',
          en: 'Extract each invoice twice and accept the discount when the two results agree',
        },
        why: {
          es: 'Las dos lecturas pueden coincidir en 5, y ese valor pasaría como bueno. Repetir cuesta el doble y no aclara en qué forma debe ir la tasa. Comparar dos lecturas ayuda cuando Claude lee mal el documento, y aquí lo lee bien.',
          en: 'The two readings can agree on 5, and that value would pass as good. Repeating costs twice as much and doesn’t settle which form the rate should take. Comparing two readings helps when Claude misreads the document, and here it reads it correctly.',
        },
      },
      {
        id: 'divide-in-code',
        correct: false,
        text: {
          es: 'Dividir entre cien, en el código, los valores de `discount_rate` mayores que 1',
          en: 'Divide by a hundred, in the code, any `discount_rate` that is greater than 1',
        },
        why: {
          es: 'Arregla el 5 y deja pasar el 0.5: al código le llega el número sin la factura, y no puede saber si significa 0.5% o 50%. La conversión tiene que hacerse donde todavía se ve cómo estaba escrito el descuento.',
          en: 'It fixes the 5 and lets the 0.5 through: the code receives the number without the invoice, and can’t tell whether it means 0.5% or 50%. The conversion has to happen where you can still see how the discount was written.',
        },
      },
      {
        id: 'rule-in-prompt',
        correct: true,
        text: {
          es: 'Indicar en el prompt que la tasa va en forma decimal, de modo que «5%» es 0.05',
          en: 'State in the prompt that the rate is written as a decimal, so “5%” is 0.05',
        },
        why: {
          es: 'El esquema pide un número, y tanto 5 como 0.05 lo son: nadie le dijo a Claude cuál espera el programa. La regla para convertir lo que cada factura escribe a su manera va en el prompt, junto al esquema estricto.[^ccar-f-guide] Lo mismo vale para las fechas, las monedas y las unidades.',
          en: 'The schema asks for a number, and both 5 and 0.05 are numbers: nobody told Claude which one the program expects. The rule for converting what each invoice writes in its own way goes in the prompt, next to the strict schema.[^ccar-f-guide] The same holds for dates, currencies and units.',
        },
      },
    ],
  },
  {
    id: 'exam-port-as-country',
    type: 'single',
    task: '4.4',
    lesson: 'validation-and-retries',
    scenario: 'customs-documents',
    prompt: {
      es: 'En una factura de Puerto Sereno, el campo `origin_country` llegó con «Rotterdam», que es el puerto de embarque. El país de origen, Colombia, está en la segunda página. El validador compara el campo con una lista de países y lo rechaza. Entonces el código reintenta, hasta tres veces, con la factura y la frase «La respuesta anterior no fue válida. Inténtelo de nuevo». En ocho de cada diez casos como este vuelve a llegar el puerto. ¿Qué debe llevar el reintento?',
      en: 'On one of Puerto Sereno’s invoices, the field `origin_country` came back as “Rotterdam”, which is the port of loading. The country of origin, Colombia, is on the second page. The validator checks the field against a list of countries and rejects it. The code then retries, up to three times, with the invoice and the sentence “The previous answer was not valid. Try again.” In eight out of ten cases like this one, the port comes back again. What should the retry contain?',
    },
    options: [
      {
        id: 'result-and-error',
        correct: false,
        text: {
          es: 'La extracción rechazada y el error exacto del campo, sin repetir la factura',
          en: 'The rejected extraction and the exact error in the field, without the invoice again',
        },
        why: {
          es: 'Sin la factura, Claude no tiene dónde leer el país: la API no recuerda la solicitud anterior.[^api-working-with-messages] Sabría que «Rotterdam» no sirve y podría contestar «Países Bajos», que está en la lista y pasaría la validación con un dato falso.',
          en: 'Without the invoice, Claude has nowhere to read the country: the API doesn’t remember the previous request.[^api-working-with-messages] It would know that “Rotterdam” won’t do and could answer “Netherlands”, which is on the list and would pass validation with a false value.',
        },
      },
      {
        id: 'document-result-error',
        correct: true,
        text: {
          es: 'La factura, la extracción rechazada y el error exacto que tuvo el campo',
          en: 'The invoice, the rejected extraction and the exact error in the field',
        },
        why: {
          es: 'Con las tres cosas, Claude sabe qué respondió, por qué no sirve y dónde buscar otra vez.[^ccar-f-guide] El mensaje nombra el campo y el problema: «`origin_country` contiene un puerto y debe contener el país de origen». Un aviso general deja a Claude con la misma información que ya lo llevó al puerto.',
          en: 'With all three, Claude knows what it answered, why that won’t do and where to look again.[^ccar-f-guide] The message names the field and the problem: “`origin_country` contains a port and must contain the country of origin”. A general warning leaves Claude with the same information that already led it to the port.',
        },
      },
      {
        id: 'document-result-rules',
        correct: false,
        text: {
          es: 'La factura, la extracción rechazada y todas las reglas del validador',
          en: 'The invoice, the rejected extraction and all of the validator’s rules',
        },
        why: {
          es: 'La lista no dice cuál de las reglas se incumplió, y Claude tendría que adivinar qué campo corregir. Las reglas generales ayudan más en el prompt de la primera extracción. El reintento necesita el error concreto, con el nombre del campo.',
          en: 'The list doesn’t say which rule was broken, and Claude would have to guess which field to correct. General rules help more in the prompt of the first extraction. The retry needs the specific error, with the name of the field.',
        },
      },
      {
        id: 'more-attempts',
        correct: false,
        text: {
          es: 'La factura y la misma frase, con un límite de seis intentos en vez de tres',
          en: 'The invoice and the same sentence, with a limit of six attempts instead of three',
        },
        why: {
          es: 'Cada intento repetiría la información que ya devuelve el puerto en ocho de cada diez casos. Subir el límite aumenta el costo y la espera sin decirle a Claude qué tiene que corregir.',
          en: 'Each attempt would repeat the information that already brings back the port in eight out of ten cases. A higher limit adds cost and waiting without telling Claude what it has to correct.',
        },
      },
    ],
  },
  {
    id: 'exam-see-annex-b',
    type: 'single',
    task: '4.4',
    lesson: 'validation-and-retries',
    scenario: 'customs-documents',
    prompt: {
      es: 'La aduana no acepta una declaración sin el número de registro del exportador. El mes pasado, ese campo falló en 310 facturas de Puerto Sereno. Todas dicen «Número de registro: ver anexo B», y los clientes no enviaron el anexo. El código reintentó tres veces con cada factura, indicando el error exacto, y no consiguió ningún número correcto. ¿Qué debe hacer el sistema con estos casos?',
      en: 'Customs doesn’t accept a declaration without the exporter’s registration number. Last month, that field failed on 310 of Puerto Sereno’s invoices. All of them say “Registration number: see annex B”, and the clients didn’t send the annex. The code retried each invoice three times, stating the exact error, and didn’t get a single correct number. What should the system do with these cases?',
    },
    options: [
      {
        id: 'number-format',
        correct: false,
        text: {
          es: 'Agregar al mensaje de error el formato que debe tener el número de registro',
          en: 'Add to the error message the format that the registration number must have',
        },
        why: {
          es: 'El formato ayuda a corregir un número mal escrito, y en estas facturas no hay ninguno. El resultado puede ser peor que hoy, porque Claude tendría la forma exacta para inventar un número que pase la validación.',
          en: 'The format helps to correct a badly written number, and there is none on these invoices. The result could be worse than today, because Claude would have the exact shape for inventing a number that passes validation.',
        },
      },
      {
        id: 'null-and-send',
        correct: false,
        text: {
          es: 'Admitir `null` en el campo y enviar la declaración con los demás datos',
          en: 'Allow `null` in the field and send the declaration with the rest of the data',
        },
        why: {
          es: 'La aduana devolvería la declaración, porque exige ese número. Admitir `null` sí es buena idea en la extracción: dice con honestidad que la factura no lo trae. Pero ese `null` debe llevar a conseguir el anexo, y la declaración espera.',
          en: 'Customs would send the declaration back, because it requires that number. Allowing `null` is a good idea in the extraction: it says honestly that the invoice doesn’t have it. But that `null` should lead to getting the annex, and the declaration waits.',
        },
      },
      {
        id: 'most-repeated',
        correct: false,
        text: {
          es: 'Subir a diez los reintentos y guardar el número que más veces se repita',
          en: 'Raise the retries to ten and save the number that comes up most often',
        },
        why: {
          es: 'Diez intentos leen la misma factura que tres, y el número no está en ella. Si alguno se repitiera, sería una invención repetida, y llegaría a la aduana como un dato. Comparar varios intentos ayuda cuando el dato está en el documento y a veces se lee mal.',
          en: 'Ten attempts read the same invoice as three, and the number isn’t on it. If one came up more than once, it would be a repeated invention, and it would reach customs as data. Comparing several attempts helps when the value is in the document and is sometimes misread.',
        },
      },
      {
        id: 'get-the-annex',
        correct: true,
        text: {
          es: 'Dejar de reintentar, pedir el anexo B y extraer con los dos documentos',
          en: 'Stop retrying, ask for annex B and extract with the two documents',
        },
        why: {
          es: 'El número está en un documento que Claude no recibió, y ningún reintento puede leerlo.[^ccar-f-guide] Un reintento puede corregir un dato mal leído o con mal formato. Antes de repetir, compruebe si el dato está en lo que envió; si no está, consiga el documento o pase el caso a una persona.',
          en: 'The number is in a document that Claude never received, and no retry can read it.[^ccar-f-guide] A retry can correct a value that was misread or badly formatted. Before repeating, check whether the value is in what you sent; if it isn’t, get the document or hand the case to a person.',
        },
      },
    ],
  },
  {
    id: 'exam-dismissed-differences',
    type: 'single',
    task: '4.4',
    lesson: 'validation-and-retries',
    scenario: 'customs-documents',
    prompt: {
      es: 'El sistema de Puerto Sereno también compara cada factura con su guía de carga y avisa de las diferencias. El personal descarta el 45% de los avisos con un clic. Cada aviso trae la gravedad y una descripción en texto libre, distinta cada vez, y nadie ha podido decir qué clase de diferencia causa las falsas alarmas (false positives). El equipo quiere averiguarlo para corregir el prompt, sin pedirle más trabajo al personal. ¿Qué conviene agregar a cada aviso?',
      en: 'Puerto Sereno’s system also compares each invoice with its bill of lading and reports the differences. Employees dismiss 45% of the reports with one click. Each report has a severity and a free-text description, worded differently every time, and nobody has been able to say which kind of difference causes the false positives. The team wants to find out so it can correct the prompt, without asking employees for more work. What should be added to each report?',
    },
    options: [
      {
        id: 'detected-pattern',
        correct: true,
        text: {
          es: 'Un campo `detected_pattern` que diga qué lo provocó, como `rounded_weight`',
          en: 'A `detected_pattern` field with what triggered it, such as `rounded_weight`',
        },
        why: {
          es: 'Un valor corto y repetido se puede contar: el código agrupa los avisos descartados y muestra qué patrón falla más.[^ccar-f-guide] Si casi todos los de `rounded_weight` se descartan, ya se sabe qué instrucción corregir. El clic que el personal hace hoy se convierte en información para mejorar el prompt.',
          en: 'A short value that repeats can be counted: the code groups the dismissed reports and shows which pattern fails most.[^ccar-f-guide] If nearly all the `rounded_weight` ones are dismissed, the team knows which instruction to correct. The click that employees already make becomes information for improving the prompt.',
        },
      },
      {
        id: 'confidence-cut',
        correct: false,
        text: {
          es: 'Un campo `confidence` de 0 a 100, para ocultar los avisos de menos de 70',
          en: 'A `confidence` field from 0 to 100, to hide the reports that are below 70',
        },
        why: {
          es: 'Escondería avisos sin decir qué los causa, y entre los escondidos puede haber una diferencia real. El prompt seguiría igual. Antes de usar un corte por confianza, hay que compararlo con casos que una persona ya revisó.',
          en: 'It would hide reports without saying what causes them, and a real difference may be among the hidden ones. The prompt would stay the same. Before you use a confidence cutoff, compare it with cases a person has already checked.',
        },
      },
      {
        id: 'long-explanation',
        correct: false,
        text: {
          es: 'Un campo `explanation` con un párrafo que justifique la diferencia hallada',
          en: 'An `explanation` field with a paragraph that justifies the difference found',
        },
        why: {
          es: 'Un párrafo ayuda a quien decide sobre un aviso, pero no se puede agrupar ni contar. El equipo ya recibe una descripción distinta en cada aviso, y con ellas no ha encontrado la causa.',
          en: 'A paragraph helps whoever decides about one report, but it can’t be grouped or counted. The team already gets a different description in every report, and hasn’t found the cause with them.',
        },
      },
      {
        id: 'dismiss-reason',
        correct: false,
        text: {
          es: 'Un campo `dismiss_reason` que cada persona complete al descartar el aviso',
          en: 'A `dismiss_reason` field that each person fills in when dismissing the report',
        },
        why: {
          es: 'Daría motivos útiles, pero convierte un clic en un formulario, y el equipo no quería más trabajo para el personal. Además, dice por qué alguien lo descartó, y para corregir el prompt hace falta saber qué vio el sistema.',
          en: 'It would give useful reasons, but it turns a click into a form, and the team didn’t want to give employees more work. It also says why somebody dismissed the report, and correcting the prompt takes knowing what the system saw.',
        },
      },
    ],
  },
  {
    id: 'exam-one-total-field',
    type: 'single',
    task: '4.4',
    lesson: 'validation-and-retries',
    scenario: 'customs-documents',
    prompt: {
      es: 'Las 22 líneas de una factura suman 18,240, y el total impreso es 18,420. El esquema de Puerto Sereno pide las líneas y un solo campo `total`. Claude entregó 18,420, el JSON era válido y la diferencia se descubrió en la aduana. En otras facturas la diferencia viene de una línea mal leída. El equipo quiere enterarse de los dos problemas antes de declarar. ¿Qué diseño lo consigue?',
      en: 'The 22 lines of an invoice add up to 18,240, and the printed total is 18,420. Puerto Sereno’s schema asks for the lines and a single `total` field. Claude returned 18,420, the JSON was valid, and the difference was discovered at customs. On other invoices, the difference comes from a line that was misread. The team wants to catch both problems before it declares. Which design does that?',
    },
    options: [
      {
        id: 'corrected-total',
        correct: false,
        text: {
          es: 'Pedirle a Claude que sume las líneas y ponga en `total` el resultado correcto',
          en: 'Ask Claude to add up the lines and put the correct result in `total`',
        },
        why: {
          es: 'Escondería el problema: llegaría 18,240 y nadie sabría que la factura dice 18,420. Si el fallo fue leer mal una línea, el total quedaría calculado sobre ese error y parecería correcto.',
          en: 'It would hide the problem: 18,240 would arrive, and nobody would know that the invoice says 18,420. If the fault was a misread line, the total would be worked out from that mistake and would look right.',
        },
      },
      {
        id: 'retry-until-equal',
        correct: false,
        text: {
          es: 'Repetir la extracción hasta que la suma de las líneas coincida con `total`',
          en: 'Repeat the extraction until the sum of the lines matches the value in `total`',
        },
        why: {
          es: 'En una factura mal sumada, ninguna lectura fiel puede coincidir, y el bucle terminaría cuando Claude cambiara una línea para que cuadre. Un reintento con el error exacto sirve cuando lo que falló fue la lectura.',
          en: 'On an invoice that was added up wrong, no faithful reading can match, and the loop would end when Claude changed a line to make it fit. A retry with the exact error helps when the reading was what failed.',
        },
      },
      {
        id: 'two-totals',
        correct: true,
        text: {
          es: 'Pedir `stated_total` y `calculated_total`, y avisar cuando no coincidan',
          en: 'Ask for `stated_total` and `calculated_total`, and flag any difference',
        },
        why: {
          es: '`stated_total` guarda lo que dice la factura y `calculated_total`, lo que suman las líneas, así que el código ve la diferencia antes de declarar.[^ccar-f-guide] Después, una línea mal leída se corrige con un reintento, y una factura mal sumada va a una persona. Guarde lo que dice el documento aparte de lo que usted calcula.',
          en: '`stated_total` keeps what the invoice says and `calculated_total` what the lines add up to, so the code sees the difference before the declaration.[^ccar-f-guide] After that, a misread line is corrected with a retry, and an invoice added up wrong goes to a person. Keep what the document says apart from what you work out.',
        },
      },
      {
        id: 'strict-total',
        correct: false,
        text: {
          es: 'Activar el modo estricto en la herramienta, para que `total` llegue sin errores',
          en: 'Turn on strict mode in the tool, so that `total` arrives without any errors',
        },
        why: {
          es: 'El modo estricto asegura que `total` exista y sea un número,[^api-strict-tool-use] y 18,420 ya lo era. Que las líneas sumen el total es una cuestión de significado, y un esquema no la comprueba.[^ccar-f-guide]',
          en: 'Strict mode guarantees that `total` exists and is a number,[^api-strict-tool-use] and 18,420 already was. Whether the lines add up to the total is a question of meaning, and a schema doesn’t check it.[^ccar-f-guide]',
        },
      },
    ],
  },
  {
    id: 'exam-certificates-in-32-hours',
    type: 'single',
    task: '4.5',
    lesson: 'batch-processing',
    scenario: 'customs-documents',
    prompt: {
      es: 'Puerto Sereno promete los datos de cada certificado en un máximo de 32 horas desde que lo recibe. Los certificados llegan a toda hora, y el equipo quiere enviarlos por lotes (batches) con la Message Batches API, que puede tardar hasta 24 horas en procesar uno. Al terminar un lote, validar y cargar los datos toma una hora más. El equipo quiere enviar la menor cantidad de lotes que cumpla el plazo en el peor caso. ¿Cada cuánto debe salir uno?',
      en: 'Puerto Sereno promises the data from each certificate within 32 hours of receiving it. Certificates arrive at all hours, and the team wants to send them in batches with the Message Batches API, which can take up to 24 hours to process one. When a batch ends, validating and loading the data takes one more hour. The team wants to send the fewest batches that still meet the deadline in the worst case. How often should one go out?',
    },
    options: [
      {
        id: 'every-3',
        correct: false,
        text: { es: 'Cada 3 horas', en: 'Every 3 hours' },
        why: {
          es: 'Cumple el plazo, con 28 horas en el peor caso, pero envía el doble de lotes que cada 6 horas, que también llega a tiempo. Sería la elección correcta si el plazo fuera de 28 horas.',
          en: 'It meets the deadline, with 28 hours in the worst case, but it sends twice as many batches as every 6 hours, which is also on time. It would be the right choice if the deadline were 28 hours.',
        },
      },
      {
        id: 'every-6',
        correct: true,
        text: { es: 'Cada 6 horas', en: 'Every 6 hours' },
        why: {
          es: 'Un certificado que llega cuando un lote acaba de salir espera 6 horas, tarda hasta 24 en procesarse y 1 en cargarse: 31 en el peor caso. Reste del plazo las 24 horas completas y lo que venga después: aquí quedan 7, y 6 es el mayor de estos intervalos que cabe.[^ccar-f-guide] En un sistema real, prevea también las solicitudes que no se procesen en 24 horas: vencen sin resultado.[^api-batch-processing]',
          en: 'A certificate that arrives when a batch has just gone out waits 6 hours, takes up to 24 to process and 1 to load: 31 in the worst case. Subtract from the deadline the full 24 hours and whatever comes after: that leaves 7 here, and 6 is the longest of these intervals that fits.[^ccar-f-guide] In a real system, also plan for requests that aren’t processed in 24 hours: they expire without a result.[^api-batch-processing]',
        },
      },
      {
        id: 'every-8',
        correct: false,
        text: { es: 'Cada 8 horas', en: 'Every 8 hours' },
        why: {
          es: 'Las 8 horas de espera y las 24 de proceso ya suman 32, y falta la hora de validar y cargar. En el peor caso, los datos estarían listos a las 33 horas. Cuente todos los pasos entre la llegada y la entrega.',
          en: 'The 8 hours of waiting and the 24 of processing already add up to 32, and the hour for validating and loading is missing. In the worst case, the data would be ready after 33 hours. Count every step between arrival and delivery.',
        },
      },
      {
        id: 'every-12',
        correct: false,
        text: { es: 'Cada 12 horas', en: 'Every 12 hours' },
        why: {
          es: 'En el peor caso son 12, 24 y 1: 37 horas. En un día normal alcanzaría, porque la mayoría de los lotes termina en menos de una hora,[^api-batch-processing] pero eso es lo habitual y la API no lo garantiza.',
          en: 'In the worst case that is 12, 24 and 1: 37 hours. On a normal day it would be enough, because most batches finish in less than an hour,[^api-batch-processing] but that is what usually happens, and the API doesn’t guarantee it.',
        },
      },
    ],
  },
  {
    id: 'exam-130-missing-files',
    type: 'single',
    task: '4.5',
    lesson: 'batch-processing',
    scenario: 'customs-documents',
    prompt: {
      es: 'Puerto Sereno procesó 5,000 expedientes en un lote (batch) y obtuvo 4,870 resultados correctos. De los 130 que faltan, 90 dieron error (`errored`) porque el expediente supera el límite de contexto del modelo, y 40 vencieron (`expired`) sin llegar a procesarse. Cada solicitud llevaba en `custom_id` el número de su expediente. Los datos se necesitan dentro de cuatro días. ¿Qué debe hacer el equipo?',
      en: 'Puerto Sereno processed 5,000 case files in a batch and got 4,870 correct results. Of the 130 that are missing, 90 failed (`errored`) because the file is over the model’s context limit, and 40 ran out of time (`expired`) without being processed. Each request had its file number in `custom_id`. The data is needed in four days. What should the team do?',
    },
    options: [
      {
        id: 'resend-unchanged',
        correct: false,
        text: {
          es: 'Enviar otro lote con los 130 expedientes tal como estaban, por si fue algo pasajero',
          en: 'Send another batch with the 130 files as they were, in case the problem was temporary',
        },
        why: {
          es: 'Los 40 que vencieron pueden salir bien, porque no llegaron a procesarse. Los otros 90 darían el mismo error, ya que siguen siendo demasiado largos. Antes de reenviar, separe los fallos por su causa.',
          en: 'The 40 that expired may go through, because they were never processed. The other 90 would give the same error, since they are still too long. Before you resend, sort the failures by cause.',
        },
      },
      {
        id: 'real-time-unchanged',
        correct: false,
        text: {
          es: 'Pasar los 130 expedientes a la API sincrónica, sin cambios, para no depender de otro lote',
          en: 'Move the 130 files to the synchronous API, unchanged, so as not to depend on a batch',
        },
        why: {
          es: 'El límite de contexto es del modelo, así que los 90 expedientes largos también fallarían ahí. Los otros 40 saldrían, al doble del precio y sin necesidad, porque hay cuatro días de margen.',
          en: 'The context limit belongs to the model, so the 90 long files would fail there too. The other 40 would go through, at twice the price and for no reason, because there are four days to spare.',
        },
      },
      {
        id: 'resend-everything',
        correct: false,
        text: {
          es: 'Enviar de nuevo los 5,000 expedientes, con los 90 largos divididos en partes',
          en: 'Send all 5,000 files again, with the 90 long ones split into parts',
        },
        why: {
          es: 'Se pagarían otra vez 4,870 resultados que ya son correctos. Cada solicitud de un lote se procesa por separado,[^api-batch-processing] y el fallo de unas no estropea las demás. Dividir los 90 largos sí hace falta.',
          en: 'The agency would pay again for 4,870 results that are already correct. Each request in a batch is processed on its own,[^api-batch-processing] and the failure of some doesn’t spoil the others. The 90 long ones do need splitting.',
        },
      },
      {
        id: 'resend-by-cause',
        correct: true,
        text: {
          es: 'Enviar otro lote con esos 130: los 90 divididos en partes y los 40 sin cambios',
          en: 'Send another batch with those 130: the 90 split into parts and the 40 unchanged',
        },
        why: {
          es: 'El `custom_id` dice cuáles faltan, y cada causa tiene su arreglo: dividir lo que no cabe y repetir lo que venció.[^ccar-f-guide] Cada parte es una solicitud con su propio `custom_id`, como `file-812-part-2`, para unirlas después. Reenvíe lo que falló, y corrija antes lo que volvería a fallar.',
          en: 'The `custom_id` says which ones are missing, and each cause has its fix: split what doesn’t fit and repeat what expired.[^ccar-f-guide] Each part is a request with its own `custom_id`, such as `file-812-part-2`, so they can be joined later. Resend what failed, and first correct what would fail again.',
        },
      },
    ],
  },
  {
    id: 'exam-job-for-half-price',
    type: 'single',
    task: '4.5',
    lesson: 'batch-processing',
    scenario: 'studio-pipeline',
    prompt: {
      es: 'En Taller Nube, cuatro trabajos automáticos llaman a Claude con la API sincrónica. La directora quiere pasar uno a la Message Batches API, que cuesta la mitad. Un lote (batch) puede tardar hasta 24 horas, y las herramientas del equipo, como la que ejecuta las pruebas, corren en sus propios servidores. ¿Qué trabajo conviene pasar?',
      en: 'At Taller Nube, four automated jobs call Claude through the synchronous API. The director wants to move one of them to the Message Batches API, which costs half as much. A batch can take up to 24 hours, and the team’s tools, such as the one that runs the tests, run on its own servers. Which job should move?',
    },
    options: [
      {
        id: 'license-review',
        correct: true,
        text: {
          es: 'La revisión de licencias, una por solicitud, que se envía el viernes y se lee el lunes',
          en: 'The license review, one license per request, sent on Friday and read on Monday',
        },
        why: {
          es: 'Tiene todo el fin de semana de margen, y cada licencia se resuelve con una solicitud que no depende de las demás.[^ccar-f-guide] Antes de pasar un trabajo a lotes, pregunte dos cosas: si puede esperar 24 horas y si le basta una respuesta, sin ejecutar sus herramientas en medio.',
          en: 'It has the whole weekend to spare, and each license takes one request that doesn’t depend on the others.[^ccar-f-guide] Before you move a job to batches, ask two things: whether it can wait 24 hours, and whether one answer is enough, with none of your tools running in between.',
        },
      },
      {
        id: 'night-agent',
        correct: false,
        text: {
          es: 'El agente nocturno que ejecuta las pruebas, corrige el código y las repite',
          en: 'The night agent that runs the tests, corrects the code and runs them again',
        },
        why: {
          es: 'Nadie lo espera de noche, pero necesita el resultado de las pruebas para seguir. Una solicitud de un lote no puede detenerse, ejecutar una herramienta del equipo y continuar.[^ccar-f-guide] Cada vuelta tendría que ir en otro lote, de hasta 24 horas.',
          en: 'Nobody waits for it at night, but it needs the test results to continue. A request in a batch can’t stop, run one of the team’s tools and carry on.[^ccar-f-guide] Each turn would have to go in another batch, of up to 24 hours.',
        },
      },
      {
        id: 'key-search',
        correct: false,
        text: {
          es: 'La búsqueda de claves expuestas, un archivo por solicitud, que debe terminar antes de publicar',
          en: 'The search for exposed keys, one file per request, which must finish before each release',
        },
        why: {
          es: 'Cada publicación quedaría detenida hasta que terminara el lote, y nadie garantiza cuándo termina.[^ccar-f-guide] Aunque muchos acaben en menos de una hora, un paso que bloquea a otros necesita la API sincrónica.',
          en: 'Each release would be held until the batch ended, and nobody guarantees when that is.[^ccar-f-guide] Even if many end in less than an hour, a step that blocks others needs the synchronous API.',
        },
      },
      {
        id: 'comment-replies',
        correct: false,
        text: {
          es: 'Las respuestas a quien pregunta por un comentario que recibió en su pull request',
          en: 'The replies to developers who ask about a comment on their pull request',
        },
        why: {
          es: 'Hay una persona esperando para seguir con su trabajo, y la respuesta podría llegarle al día siguiente. Cada pregunta necesita una sola respuesta, pero la espera ya descarta el lote.',
          en: 'A person is waiting to get on with their work, and the reply could reach them the next day. Each question takes a single answer, but the wait already rules out a batch.',
        },
      },
    ],
  },
  {
    id: 'exam-nine-clients-prompt',
    type: 'single',
    task: '4.5',
    lesson: 'batch-processing',
    scenario: 'studio-pipeline',
    prompt: {
      es: 'Taller Nube va a pedir pruebas automáticas para 6,000 archivos de nueve clientes, una solicitud por archivo, con la Message Batches API. El prompt es nuevo y se ensayó con dos archivos. La última vez que hicieron algo parecido, hubo que repetir un tercio de los resultados, porque el prompt no decía qué biblioteca de pruebas usa cada cliente. ¿Qué plan evita más repeticiones?',
      en: 'Taller Nube is going to ask for automated tests for 6,000 files from nine clients, one request per file, with the Message Batches API. The prompt is new and was tested on two files. The last time they did something similar, a third of the results had to be redone, because the prompt didn’t say which test library each client uses. Which plan avoids the most rework?',
    },
    options: [
      {
        id: 'send-and-fix',
        correct: false,
        text: {
          es: 'Enviar ya los 6,000 archivos, ver cuáles salen mal y corregir el prompt para esos',
          en: 'Send the 6,000 files now, see which come out badly and correct the prompt for those',
        },
        why: {
          es: 'Los fallos del prompt se descubrirían después de pagar los 6,000 archivos, y cada vuelta puede tardar hasta 24 horas. Reenviar lo que falló sirve para casos sueltos. Un prompt casi sin ensayar puede fallar en cientos de archivos a la vez.',
          en: 'The prompt’s faults would be discovered after paying for the 6,000 files, and each round can take up to 24 hours. Resending what failed is for isolated cases. A prompt that has hardly been tested can fail on hundreds of files at once.',
        },
      },
      {
        id: 'one-client-sample',
        correct: false,
        text: {
          es: 'Ensayar y corregir el prompt con 60 archivos de un cliente, y luego enviar el lote',
          en: 'Test and correct the prompt on 60 files from one client, and then send the batch',
        },
        why: {
          es: 'El prompt quedaría bien para ese cliente y sin ensayar para los otros ocho, y la última vez falló lo que cambia de uno a otro. Una muestra ayuda cuando se parece a todo lo que vendrá después.',
          en: 'The prompt would be right for that client and untested for the other eight, and what failed last time was what changes from one to another. A sample helps when it represents everything that comes after it.',
        },
      },
      {
        id: 'varied-sample',
        correct: true,
        text: {
          es: 'Ensayar y corregir el prompt con 60 archivos de los nueve, y luego enviar el lote',
          en: 'Test and correct the prompt on 60 files from all nine, and then send the batch',
        },
        why: {
          es: 'Una muestra variada deja ver los fallos del prompt cuando corregirlos cuesta 60 archivos y no 6,000.[^ccar-f-guide] Incluir a los nueve clientes importa, porque la última vez falló lo que los distingue. Antes de un lote grande, ensaye con pocos casos que se parezcan a todos los demás.',
          en: 'A varied sample shows the prompt’s faults while correcting them costs 60 files instead of 6,000.[^ccar-f-guide] Including all nine clients matters, because what failed last time was what sets them apart. Before a large batch, test on a few cases that look like all the rest.',
        },
      },
      {
        id: 'ten-batches',
        correct: false,
        text: {
          es: 'Enviar la misma noche diez lotes de 600 archivos, para que un fallo no afecte a todos',
          en: 'Send ten batches of 600 files on the same night, so that one failure doesn’t affect them all',
        },
        why: {
          es: 'Los diez lotes llevan el mismo prompt, así que el mismo fallo saldría en los diez. Dentro de un lote, cada solicitud ya se procesa por separado,[^api-batch-processing] y repartirlas no protege a ninguna.',
          en: 'The ten batches have the same prompt, so the same fault would come out in all ten. Inside a batch, each request is already processed on its own,[^api-batch-processing] and spreading them out protects none of them.',
        },
      },
    ],
  },
]
