import type { Lesson } from '@/lib/content/schema'

export const VALIDATION_AND_RETRIES: Lesson = {
  id: 'validation-and-retries',
  title: {
    es: 'Antes de reintentar, mire qué falló',
    en: 'Before you retry, look at what failed',
  },
  summary: {
    es: 'Acompañe a Wilson mientras averigua por qué su programa repite la misma solicitud sin arreglar nada. Al terminar sabrá escribir un reintento que sirva, reconocer cuándo hay que parar y pedir campos que muestren una suma que no cuadra o un documento que se contradice.',
    en: 'Follow Wilson as he finds out why his program repeats the same request without fixing anything. By the end you’ll be able to write a retry that helps, recognize when to stop, and ask for fields that show a sum that doesn’t add up or a document that contradicts itself.',
  },
  minutes: 32,
  reviewed: '2026-12-16',
  objectives: [
    {
      id: 'write-the-retry',
      text: {
        es: 'Escribir un reintento con el documento, la extracción fallida y el error exacto.',
        en: 'Write a retry with the document, the failed extraction and the exact error.',
      },
      tasks: ['4.4'],
      sections: ['same-request-same-error', 'what-a-retry-carries'],
    },
    {
      id: 'retry-or-stop',
      text: {
        es: 'Decidir si un fallo se arregla con otro intento, con otro límite, con otro documento o con una persona.',
        en: 'Decide whether a failure needs another attempt, a higher limit, another document or a person.',
      },
      tasks: ['4.4'],
      sections: ['look-in-the-document'],
    },
    {
      id: 'expose-a-conflict',
      text: {
        es: 'Usar `stated_total`, `calculated_total` y `conflict_detected` para descubrir cifras que no cuadran.',
        en: 'Use `stated_total`, `calculated_total` and `conflict_detected` to uncover figures that don’t add up.',
      },
      tasks: ['4.4'],
      sections: ['two-totals'],
    },
    {
      id: 'learn-from-dismissals',
      text: {
        es: 'Agregar `detected_pattern` a los hallazgos de una revisión y corregir la instrucción que causa los descartes.',
        en: 'Add `detected_pattern` to the findings of a review, and fix the instruction that causes the dismissals.',
      },
      tasks: ['4.4'],
      sections: ['count-dismissals'],
    },
  ],
  sections: [
    {
      id: 'same-request-same-error',
      title: {
        es: 'Cinco intentos y el mismo error',
        en: 'Five attempts and the same error',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Wilson trabaja en Cabo Largo, una agencia naviera. Cada noche, un programa le pasa a Claude las listas de carga de los barcos. Claude devuelve los datos con una herramienta de extracción (extraction tool): la fecha de salida, los pesos, quién envía y quién recibe.',
            en: 'Wilson works at Cabo Largo, a shipping agency. Every night, a program passes the ships’ cargo lists to Claude. Claude returns the data through an extraction tool (herramienta de extracción): the departure date, the weights, who is sending and who is receiving.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Antes de guardar un registro, el programa comprueba que los datos tengan sentido. Esa comprobación es la [[validation|validación]] (validation). Si algo falla, el programa vuelve a enviar la lista, hasta cinco veces. Un martes, once listas agotaron los cinco intentos, y sus contenedores no subieron al barco.',
            en: 'Before it saves a record, the program checks that the data makes sense. That check is the [[validation|validation]] (validación). If something fails, the program sends the list again, up to five times. One Tuesday, eleven lists used up all five attempts, and their containers didn’t get on the ship.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Wilson abrió una de las once. La agencia escribe las fechas como `2027-01-14`, y las cinco veces había llegado «14 ene 2027». Las cinco solicitudes eran idénticas. Ninguna decía que la fecha estaba en otro formato.',
            en: 'Wilson opened one of the eleven. The agency writes dates like `2027-01-14`, and all five times “14 Jan 2027” had come back. The five requests were identical. None of them said the date was in the wrong format.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En el laboratorio hay cinco listas que fallaron. Compare el documento con los campos y elija qué hacer: repetir la solicitud, agregar «Inténtelo de nuevo», enviar el error exacto o parar.',
            en: 'The lab has five lists that failed. Compare the document with the fields and choose what to do: repeat the request, add “Try again”, send the exact error, or stop.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En dos listas verá `stated_total`, que es el total que dice el papel, y `calculated_total`, que es la suma de los pesos. Esas dos listas dan el mismo aviso. Busque en qué se diferencian.',
            en: 'On two lists you’ll see `stated_total`, which is the total the paper states, and `calculated_total`, which is the sum of the weights. Those two lists give the same warning. Look for the difference between them.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'retry-loop',
            document: { es: 'Lista de carga', en: 'Cargo list' },
            cases: [
              {
                id: 'date',
                happened: {
                  es: 'La fecha de salida llegó en otro formato.',
                  en: 'The departure date came in another format.',
                },
                cause: 'slip',
                document: [
                  {
                    id: 'vessel',
                    label: { es: 'Barco', en: 'Vessel' },
                    value: { es: 'Estrella Azul', en: 'Blue Star' },
                  },
                  {
                    id: 'departure',
                    label: { es: 'Salida', en: 'Departure' },
                    value: { es: '14 ene 2027', en: '14 Jan 2027' },
                  },
                ],
                fields: [
                  {
                    id: 'vessel',
                    name: 'vessel',
                    from: 'vessel',
                    value: { es: 'Estrella Azul', en: 'Blue Star' },
                  },
                  {
                    id: 'departure',
                    name: 'departure_date',
                    from: 'departure',
                    value: { es: '14 ene 2027', en: '14 Jan 2027' },
                  },
                ],
                flag: 'departure',
                error: {
                  es: 'departure_date debe ser AAAA-MM-DD, no «14 ene 2027»',
                  en: 'departure_date must be YYYY-MM-DD, not “14 Jan 2027”',
                },
                same: {
                  error: {
                    es: 'departure_date debe ser AAAA-MM-DD, no «14 ene 2027»',
                    en: 'departure_date must be YYYY-MM-DD, not “14 Jan 2027”',
                  },
                  why: {
                    es: 'La solicitud es idéntica, y nada en ella dice que la fecha debe ir de otra forma. Claude la copia igual.',
                    en: 'The request is identical, and nothing in it says the date should look different. Claude copies it the same way.',
                  },
                },
                again: {
                  values: { departure: { es: '14/01/2027', en: '14/01/2027' } },
                  error: {
                    es: 'departure_date debe ser AAAA-MM-DD, no «14/01/2027»',
                    en: 'departure_date must be YYYY-MM-DD, not “14/01/2027”',
                  },
                  why: {
                    es: 'Claude sabe que algo salió mal, pero no qué. Cambió la fecha a otro formato, que tampoco es el que usted pide.',
                    en: 'Claude knows something went wrong, but not what. It changed the date to another format, which is not the one you ask for either.',
                  },
                },
                exact: {
                  values: { departure: { es: '2027-01-14', en: '2027-01-14' } },
                  why: {
                    es: 'El error nombra el campo y el formato. La fecha ya estaba en el documento, y Claude solo tuvo que escribirla bien.',
                    en: 'The error names the field and the format. The date was already in the document, and Claude only had to write it properly.',
                  },
                },
                person: {
                  does: {
                    es: 'Vuelve a escribir la fecha',
                    en: 'Types the date again',
                  },
                  why: {
                    es: 'La fecha está en el documento y solo falla el formato. Eso lo arregla un reintento con el error exacto.',
                    en: 'The date is in the document, and only its format is wrong. A retry with the exact error fixes that.',
                  },
                },
              },
              {
                id: 'total',
                happened: {
                  es: 'Los pesos no suman el total de la lista.',
                  en: 'The weights do not add up to the total on the list.',
                },
                cause: 'slip',
                document: [
                  {
                    id: 'weights',
                    label: { es: 'Pesos (kg)', en: 'Weights (kg)' },
                    value: { es: '420, 380, 260', en: '420, 380, 260' },
                  },
                  {
                    id: 'total',
                    label: { es: 'Total (kg)', en: 'Total (kg)' },
                    value: { es: '1060', en: '1060' },
                  },
                ],
                fields: [
                  {
                    id: 'weights',
                    name: 'weights',
                    from: 'weights',
                    value: { es: '420, 330, 260', en: '420, 330, 260' },
                  },
                  {
                    id: 'calculated',
                    name: 'calculated_total',
                    value: { es: '1010', en: '1010' },
                  },
                  {
                    id: 'stated',
                    name: 'stated_total',
                    from: 'total',
                    value: { es: '1060', en: '1060' },
                  },
                ],
                flag: 'calculated',
                error: {
                  es: 'weights suma 1010 y stated_total dice 1060',
                  en: 'weights add up to 1010, and stated_total says 1060',
                },
                same: {
                  error: {
                    es: 'weights suma 1010 y stated_total dice 1060',
                    en: 'weights add up to 1010, and stated_total says 1060',
                  },
                  why: {
                    es: 'Claude recibe lo mismo que la primera vez y vuelve a leer 330 donde dice 380. Nada le avisa que la suma no cuadra.',
                    en: 'Claude gets the same as the first time and reads 330 again where it says 380. Nothing tells it that the sum is off.',
                  },
                },
                again: {
                  values: {
                    weights: { es: '420, 330, 280', en: '420, 330, 280' },
                    calculated: { es: '1030', en: '1030' },
                  },
                  error: {
                    es: 'weights suma 1030 y stated_total dice 1060',
                    en: 'weights add up to 1030, and stated_total says 1060',
                  },
                  why: {
                    es: 'Sin saber qué revisar, Claude cambió un peso que estaba bien: 260 pasó a 280. El 330 sigue ahí.',
                    en: 'Without knowing what to check, Claude changed a weight that was right: 260 became 280. The 330 is still there.',
                  },
                },
                exact: {
                  values: {
                    weights: { es: '420, 380, 260', en: '420, 380, 260' },
                    calculated: { es: '1060', en: '1060' },
                  },
                  why: {
                    es: 'Con las dos cifras del error, Claude vuelve a los pesos y encuentra que 330 era 380. Ahora suman 1060.',
                    en: 'With the two figures in the error, Claude goes back to the weights and finds that 330 was 380. Now they add up to 1060.',
                  },
                },
                person: {
                  does: {
                    es: 'Lee los pesos otra vez',
                    en: 'Reads the weights again',
                  },
                  why: {
                    es: 'El papel dice 380 y la extracción dice 330. Un reintento con las dos cifras del error puede encontrarlo.',
                    en: 'The paper says 380 and the extraction says 330. A retry with the two figures in the error can find that.',
                  },
                },
              },
              {
                id: 'seal',
                happened: {
                  es: 'Falta el número de sello del contenedor.',
                  en: 'The seal number of the container is missing.',
                },
                cause: 'absent',
                document: [
                  {
                    id: 'container',
                    label: { es: 'Contenedor', en: 'Container' },
                    value: { es: 'CONT 204417', en: 'CONT 204417' },
                  },
                  {
                    id: 'seal',
                    label: { es: 'Sello', en: 'Seal' },
                    value: { es: 'en otra hoja', en: 'on other sheet' },
                  },
                ],
                elsewhere: { es: 'Hoja de embarque', en: 'Loading sheet' },
                fields: [
                  {
                    id: 'container',
                    name: 'container_id',
                    from: 'container',
                    value: { es: 'CONT 204417', en: 'CONT 204417' },
                  },
                  {
                    id: 'seal',
                    name: 'seal_number',
                    value: { es: 'null', en: 'null' },
                  },
                ],
                flag: 'seal',
                error: {
                  es: 'seal_number es obligatorio y llegó null',
                  en: 'seal_number is required and came back null',
                },
                same: {
                  error: {
                    es: 'seal_number es obligatorio y llegó null',
                    en: 'seal_number is required and came back null',
                  },
                  why: {
                    es: 'Claude lee la misma lista, donde el sello no está, y responde null otra vez.',
                    en: 'Claude reads the same list, which does not have the seal number, and answers null again.',
                  },
                },
                again: {
                  values: {
                    seal: { es: 'en otra hoja', en: 'on other sheet' },
                  },
                  error: {
                    es: 'seal_number no puede ser «en otra hoja»',
                    en: 'seal_number cannot be “on other sheet”',
                  },
                  why: {
                    es: 'Claude entregó lo único que la lista dice del sello. Insistir no hizo aparecer el número.',
                    en: 'Claude gave the only thing the list says about the seal. Insisting did not make the number appear.',
                  },
                },
                exact: {
                  error: {
                    es: 'seal_number es obligatorio y llegó null',
                    en: 'seal_number is required and came back null',
                  },
                  why: {
                    es: 'La solicitud no puede ser más clara. El número está en la hoja de embarque, que Claude nunca recibió.',
                    en: 'The request could not be clearer. The number is on the loading sheet, which Claude never received.',
                  },
                },
                person: {
                  does: {
                    es: 'Pide la hoja de embarque',
                    en: 'Asks for the loading sheet',
                  },
                  why: {
                    es: 'El número está en la hoja de embarque, y nadie la envió. Una persona la pide, y usted no gasta más intentos.',
                    en: 'The number is on the loading sheet, and nobody sent it. A person asks for it, and you spend no more attempts.',
                  },
                },
              },
              {
                id: 'consignee',
                happened: {
                  es: 'Quien recibe es la misma empresa que envía.',
                  en: 'The receiver and the sender are the same company.',
                },
                cause: 'slip',
                document: [
                  {
                    id: 'shipper',
                    label: { es: 'Remitente', en: 'Shipper' },
                    value: { es: 'Café Cerro', en: 'Hill Coffee' },
                  },
                  {
                    id: 'consignee',
                    label: { es: 'Destinatario', en: 'Consignee' },
                    value: { es: 'Tueste Norte', en: 'North Roast' },
                  },
                ],
                fields: [
                  {
                    id: 'shipper',
                    name: 'shipper',
                    from: 'shipper',
                    value: { es: 'Café Cerro', en: 'Hill Coffee' },
                  },
                  {
                    id: 'consignee',
                    name: 'consignee',
                    from: 'consignee',
                    value: { es: 'Café Cerro', en: 'Hill Coffee' },
                  },
                ],
                flag: 'consignee',
                error: {
                  es: 'consignee repite el valor de shipper: Café Cerro',
                  en: 'consignee repeats the value of shipper: Hill Coffee',
                },
                same: {
                  error: {
                    es: 'consignee repite el valor de shipper: Café Cerro',
                    en: 'consignee repeats the value of shipper: Hill Coffee',
                  },
                  why: {
                    es: 'La misma solicitud trajo el mismo descuido: el remitente, copiado en los dos campos.',
                    en: 'The same request brought the same slip: the shipper, copied into both fields.',
                  },
                },
                again: {
                  values: {
                    shipper: { es: 'Tueste Norte', en: 'North Roast' },
                    consignee: { es: 'Tueste Norte', en: 'North Roast' },
                  },
                  error: {
                    es: 'consignee repite el valor de shipper: Tueste Norte',
                    en: 'consignee repeats the value of shipper: North Roast',
                  },
                  why: {
                    es: 'Claude no sabe qué campo revisar y cambió los dos. Ahora falla el que estaba bien.',
                    en: 'Claude does not know which field to check, so it changed both. Now the one that was right is wrong.',
                  },
                },
                exact: {
                  values: {
                    consignee: { es: 'Tueste Norte', en: 'North Roast' },
                  },
                  why: {
                    es: 'El error dice qué campo revisar, y el nombre está en el documento. Claude corrige ese y no toca el otro.',
                    en: 'The error says which field to check, and the name is in the document. Claude corrects that one and leaves the other alone.',
                  },
                },
                person: {
                  does: {
                    es: 'Corrige el nombre a mano',
                    en: 'Corrects the name by hand',
                  },
                  why: {
                    es: 'El nombre correcto está en el documento, una línea más abajo. Un reintento que señale el campo puede tomarlo de ahí.',
                    en: 'The right name is in the document, one line below. A retry that points at the field can take it from there.',
                  },
                },
              },
              {
                id: 'conflict',
                happened: {
                  es: 'Otra lista: los pesos no suman el total.',
                  en: 'Another list: the weights do not add up to the total.',
                },
                cause: 'conflict',
                document: [
                  {
                    id: 'weights',
                    label: { es: 'Pesos (kg)', en: 'Weights (kg)' },
                    value: { es: '500, 300, 200', en: '500, 300, 200' },
                  },
                  {
                    id: 'total',
                    label: { es: 'Total (kg)', en: 'Total (kg)' },
                    value: { es: '1100', en: '1100' },
                  },
                ],
                fields: [
                  {
                    id: 'weights',
                    name: 'weights',
                    from: 'weights',
                    value: { es: '500, 300, 200', en: '500, 300, 200' },
                  },
                  {
                    id: 'calculated',
                    name: 'calculated_total',
                    value: { es: '1000', en: '1000' },
                  },
                  {
                    id: 'stated',
                    name: 'stated_total',
                    from: 'total',
                    value: { es: '1100', en: '1100' },
                  },
                ],
                flag: 'calculated',
                error: {
                  es: 'weights suma 1000 y stated_total dice 1100',
                  en: 'weights add up to 1000, and stated_total says 1100',
                },
                same: {
                  error: {
                    es: 'weights suma 1000 y stated_total dice 1100',
                    en: 'weights add up to 1000, and stated_total says 1100',
                  },
                  why: {
                    es: 'Claude ya había leído bien: 500, 300 y 200, y un total de 1100. Lee lo mismo porque eso dice el papel.',
                    en: 'Claude had already read it right: 500, 300 and 200, and a total of 1100. It reads the same because the paper says that.',
                  },
                },
                again: {
                  error: {
                    es: 'weights suma 1000 y stated_total dice 1100',
                    en: 'weights add up to 1000, and stated_total says 1100',
                  },
                  why: {
                    es: 'En la extracción no hay nada que corregir. Lo que no cuadra es el documento, y vuelve igual.',
                    en: 'There is nothing to correct in the extraction. The document is what does not add up, and it comes back the same.',
                  },
                },
                exact: {
                  values: {
                    weights: { es: '500, 400, 200', en: '500, 400, 200' },
                    calculated: { es: '1100', en: '1100' },
                  },
                  untrue: ['weights', 'calculated'],
                  why: {
                    es: 'Para que la suma cuadre, este intento cambió 300 por 400. El documento dice 300, y el control ya no avisa.',
                    en: 'To make the sum match, this attempt changed 300 to 400. The document says 300, and the check no longer warns you.',
                  },
                },
                person: {
                  does: {
                    es: 'Llama y pregunta cuál vale',
                    en: 'Calls to ask which is right',
                  },
                  why: {
                    es: 'Los pesos del documento suman 1000 y su total dice 1100. La extracción guarda las dos cifras y marca el conflicto.',
                    en: 'The weights in the document add up to 1000, and its total says 1100. The extraction keeps both figures and marks the conflict.',
                  },
                },
              },
            ],
            finding: {
              es: 'Reintente cuando la respuesta está en el documento y la solicitud dice qué falló. Si el dato está en otra hoja, o si el documento se contradice, pase el caso a una persona.',
              en: 'Retry when the answer is in the document and the request says what went wrong. If the data is on another sheet, or the document contradicts itself, give the case to a person.',
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Tres listas se arreglan con un solo reintento, el que lleva el error exacto. Las otras dos necesitan a una persona: en una falta un dato que está en otra hoja, y la otra se contradice. Los finales del laboratorio están escritos de antemano. Con Claude, la misma solicitud puede acertar por suerte y un buen reintento puede fallar.',
            en: 'Three lists are fixed with a single retry, the one that carries the exact error. The other two need a person: one is missing a value that is on another sheet, and the other contradicts itself. The endings in the lab were written beforehand. With Claude, the same request can get it right by luck, and a good retry can fail.',
          },
        },
      ],
    },
    {
      id: 'what-a-retry-carries',
      title: {
        es: 'Un reintento útil lleva tres cosas',
        en: 'A useful retry carries three things',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'La guía del examen llama a esta técnica [[retry-with-feedback|reintento con el error]] (retry with error feedback). Sirve para que Claude corrija su propia extracción (self-correction). La nueva solicitud (follow-up request) lleva tres cosas:[^ccar-f-guide]',
            en: 'The exam guide calls this technique [[retry-with-feedback|retry with error feedback]] (reintento con el error). It lets Claude correct its own extraction, which the guide calls self-correction (autocorrección). The follow-up request (nueva solicitud) carries three things:[^ccar-f-guide]',
          },
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              es: '**El documento original.** Claude tiene que volver a leerlo. La API no recuerda la solicitud anterior, así que el programa envía todo otra vez.[^api-working-with-messages]',
              en: '**The original document.** Claude has to read it again. The API doesn’t remember the previous request, so the program sends everything once more.[^api-working-with-messages]',
            },
            {
              es: '**La extracción fallida.** Así Claude ve qué contestó y puede dejar igual lo que estaba bien.',
              en: '**The failed extraction.** It shows Claude what it answered, so it can leave alone what was right.',
            },
            {
              es: '**El error exacto.** Dice qué campo falló, qué valor llegó y con qué choca.',
              en: '**The exact error.** It says which field failed, what value came back and what it clashes with.',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Este es el reintento de la lista donde Claude leyó 330 en lugar de 380. Cada mensaje lleva una de las tres cosas. Como los datos llegaron en una llamada a una herramienta, el error vuelve en un bloque `tool_result` con `is_error` en `true`.[^api-handle-tool-calls]',
            en: 'This is the retry for the list where Claude read 330 instead of 380. Each message carries one of the three things. Since the data came in a tool call, the error goes back in a `tool_result` block with `is_error` set to `true`.[^api-handle-tool-calls]',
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
  { "role": "user", "content": "Pesos 420, 380, 260. Total 1060." },
  { "role": "assistant", "content": [
    { "type": "tool_use", "id": "toolu_01K4",
      "name": "record_cargo",
      "input": {
        "weights": [420, 330, 260],
        "calculated_total": 1010,
        "stated_total": 1060
      } }
  ] },
  { "role": "user", "content": [
    { "type": "tool_result", "tool_use_id": "toolu_01K4",
      "is_error": true,
      "content": "weights suma 1010 y stated_total dice 1060" }
  ] }
]`,
            en: `[
  { "role": "user", "content": "Weights 420, 380, 260. Total 1060." },
  { "role": "assistant", "content": [
    { "type": "tool_use", "id": "toolu_01K4",
      "name": "record_cargo",
      "input": {
        "weights": [420, 330, 260],
        "calculated_total": 1010,
        "stated_total": 1060
      } }
  ] },
  { "role": "user", "content": [
    { "type": "tool_result", "tool_use_id": "toolu_01K4",
      "is_error": true,
      "content": "weights add up to 1010, stated_total says 1060" }
  ] }
]`,
          },
          highlight: [2, 6, 7, 8, 9, 14, 15],
        },
        {
          kind: 'text',
          body: {
            es: 'El error no le dicta a Claude que ponga 380, porque el programa no lo sabe. Solo sabe que dos cifras chocan, y eso basta para volver a los pesos. Si la validación encuentra varios errores, van todos en el mismo reintento.',
            en: 'The error doesn’t tell Claude to write 380, because the program doesn’t know that. It only knows that two figures clash, and that is enough to send Claude back to the weights. If validation finds several errors, they all go in the same retry.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Con «Inténtelo de nuevo», Claude tiene que adivinar qué revisar. En un estudio de 2023, los modelos corregían mal su propio razonamiento cuando nadie les daba información de fuera.[^paper-self-correct]',
            en: 'With “Try again”, Claude has to guess what to check. In a 2023 study, models were poor at correcting their own reasoning when nobody gave them outside information.[^paper-self-correct]',
          },
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'Ponga un máximo de intentos',
            en: 'Set a maximum number of attempts',
          },
          body: {
            es: 'Un reintento bien escrito también puede fallar. El programa necesita un límite, por ejemplo dos intentos.[^api-handle-tool-calls] Al llegar a él, pasa el caso a una persona con el documento, la última extracción y el error. Si el mismo fallo se repite en muchos documentos, la regla que falta va en el prompt de la primera solicitud.',
            en: 'A well-written retry can fail too. The program needs a limit, two attempts for example.[^api-handle-tool-calls] When it gets there, it gives the case to a person with the document, the last extraction and the error. If the same failure shows up in many documents, the missing rule belongs in the prompt of the first request.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-festival-dates',
            type: 'single',
            objective: 'write-the-retry',
            prompt: {
              es: 'Un festival de cine extrae con Claude los datos de sus fichas de inscripción. En una ficha bien escrita, Claude lee mal una fecha. El programa compara el final del rodaje con el estreno, ve que chocan y envía una solicitud nueva con el registro fallido y este error: «`filming_end` (2026-11-03) es posterior a `premiere` (2026-02-05)». Claude responde con un estreno en 2027, que no es el de la ficha, y el control pasa. ¿Qué le faltaba al reintento?',
              en: 'A film festival uses Claude to extract the data on its entry forms. On a form that was filled in correctly, Claude misreads a date. The program compares the end of filming with the premiere, sees that they clash and sends a new request with the failed record and this error: “`filming_end` (2026-11-03) is later than `premiere` (2026-02-05)”. Claude answers with a premiere in 2027, which isn’t the one on the form, and the check passes. What was the retry missing?',
            },
            options: [
              {
                id: 'the-form',
                text: {
                  es: 'La ficha, para que Claude pudiera volver a leer las dos fechas.',
                  en: 'The form, so that Claude could read the two dates again.',
                },
                correct: true,
                why: {
                  es: 'Sin la ficha, Claude no tenía dónde mirar y puso una fecha que no chocara. La API no recuerda la solicitud anterior, así que el documento va otra vez en el reintento.',
                  en: 'Without the form, Claude had nowhere to look and wrote a date that didn’t clash. The API doesn’t remember the previous request, so the document goes into the retry again.',
                },
              },
              {
                id: 'clearer-error',
                text: {
                  es: 'Un error más claro, que dijera cuál de las dos fechas estaba mal.',
                  en: 'A clearer error that said which of the two dates was wrong.',
                },
                correct: false,
                why: {
                  es: 'El programa no sabe cuál está mal, solo ve que chocan. El error ya nombra los dos campos, sus valores y el problema.',
                  en: 'The program doesn’t know which one is wrong, it only sees that they clash. The error already names both fields, their values and the problem.',
                },
              },
              {
                id: 'second-attempt',
                text: {
                  es: 'Un segundo intento, para confirmar que la fecha nueva se repetía.',
                  en: 'A second attempt, to confirm that the new date came up again.',
                },
                correct: false,
                why: {
                  es: 'En el segundo intento Claude tampoco tendría la ficha. Dos respuestas iguales pueden ser la misma invención.',
                  en: 'Claude wouldn’t have the form on the second attempt either. Two equal answers can be the same invention.',
                },
              },
              {
                id: 'format-rule',
                text: {
                  es: 'Una regla que recordara en qué formato hay que escribir las fechas.',
                  en: 'A rule to remind Claude which format the dates should have.',
                },
                correct: false,
                why: {
                  es: 'Las fechas ya llegaban en el formato correcto, como 2026-02-05. Una de ellas era falsa, y eso no lo arregla una regla de formato.',
                  en: 'The dates already came in the right format, like 2026-02-05. One of them was false, and a format rule doesn’t fix that.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'look-in-the-document',
      title: {
        es: 'Busque la respuesta en el documento',
        en: 'Look for the answer in the document',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'El número de sello de la tercera lista está en la hoja de embarque, y nadie la envió. El error exacto no podía arreglarlo: Claude leyó bien una lista que no trae ese número. Para la guía, un reintento no sirve cuando la información no está en el documento.[^ccar-f-guide]',
            en: 'The seal number for the third list is on the loading sheet, and nobody sent it. The exact error couldn’t fix that: Claude correctly read a list that doesn’t have the number. For the guide, a retry is no use when the information isn’t in the document.[^ccar-f-guide]',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Qué hacer según lo que falló',
            en: 'What to do, depending on what failed',
          },
          columns: [
            { es: 'Qué falló', en: 'What failed' },
            { es: 'Qué pasa en el documento', en: 'What the document has' },
            { es: 'Qué hacer', en: 'What to do' },
          ],
          rows: [
            [
              {
                es: 'El formato de una fecha o de un número',
                en: 'The format of a date or a number',
              },
              { es: 'El dato está', en: 'The value is there' },
              {
                es: 'Reintentar con el error exacto',
                en: 'Retry with the exact error',
              },
            ],
            [
              {
                es: 'La estructura: falta un campo o está en otro nivel',
                en: 'The structure: a field is missing or at the wrong level',
              },
              { es: 'El dato está', en: 'The value is there' },
              {
                es: 'Reintentar con el error exacto',
                en: 'Retry with the exact error',
              },
            ],
            [
              {
                es: 'Un valor en el campo equivocado, o una cifra mal leída',
                en: 'A value in the wrong field, or a misread figure',
              },
              { es: 'El dato está', en: 'The value is there' },
              {
                es: 'Reintentar con el error exacto',
                en: 'Retry with the exact error',
              },
            ],
            [
              {
                es: 'Un dato que ninguna hoja trae',
                en: 'A value no sheet has',
              },
              { es: 'No está', en: 'It isn’t there' },
              {
                es: 'Guardar `null`, sin reintentar',
                en: 'Save `null`, without retrying',
              },
            ],
            [
              {
                es: 'Un dato que está en otra hoja',
                en: 'A value that is on another sheet',
              },
              { es: 'No está', en: 'It isn’t there' },
              {
                es: 'Pedir esa hoja y extraer con las dos',
                en: 'Ask for that sheet and extract with both',
              },
            ],
            [
              {
                es: 'Dos cifras que no cuadran',
                en: 'Two figures that don’t add up',
              },
              { es: 'Se contradice', en: 'It contradicts itself' },
              {
                es: 'Marcar el conflicto y pasarlo a una persona',
                en: 'Flag the conflict and give it to a person',
              },
            ],
            [
              {
                es: 'La respuesta se cortó: `max_tokens`',
                en: 'The answer was cut off: `max_tokens`',
              },
              { es: 'El dato está', en: 'The value is there' },
              {
                es: 'Repetir con un límite más alto',
                en: 'Repeat with a higher limit',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'La última fila es distinta. Si `stop_reason` es `max_tokens`, Claude llegó al límite de la respuesta antes de terminar. No hay nada que corregirle. El programa repite la solicitud original con un `max_tokens` más alto.[^api-structured-outputs]',
            en: 'The last row is different. If `stop_reason` is `max_tokens`, Claude reached the limit on its answer before it finished. There is nothing for it to correct. The program repeats the original request with a higher `max_tokens`.[^api-structured-outputs]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La segunda fila casi desaparece con un esquema estricto. Los errores de forma, que la guía llama [[schema-syntax-error|errores de sintaxis del esquema]] (schema syntax errors), se evitan al extraer con una herramienta. Los [[semantic-error|errores de significado]] (semantic errors) pasan igual: el nombre del remitente en el campo del destinatario es un texto válido. Por eso el programa sigue validando.[^ccar-f-guide]',
            en: 'The second row almost disappears with a strict schema. Errors of shape, which the guide calls [[schema-syntax-error|schema syntax errors]] (errores de sintaxis del esquema), are avoided by extracting with a tool. [[semantic-error|Semantic errors]] (errores de significado) still get through: the shipper’s name in the consignee field is a valid string. That is why the program keeps validating.[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La guía nombra Pydantic, una biblioteca de Python para validar datos. Usted declara los campos con sus tipos y agrega reglas propias, como que los pesos sumen el total.[^pydantic-validators] Cuando una regla falla, Pydantic da un error con el motivo, y ese texto va en el reintento. La guía llama a todo el recorrido bucle de validación y reintento (validation-retry loop).[^ccar-f-guide]',
            en: 'The guide names Pydantic, a Python library for validating data. You declare the fields with their types and add rules of your own, such as the weights adding up to the total.[^pydantic-validators] When a rule fails, Pydantic gives an error with the reason, and that text goes into the retry. The guide calls the whole path a validation-retry loop (bucle de validación y reintento).[^ccar-f-guide]',
          },
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'Un esquema estricto no hace innecesaria la validación',
            en: 'A strict schema doesn’t make validation unnecessary',
          },
          body: {
            es: 'La documentación dice que con `strict: true` ya no hace falta validar y reintentar las llamadas.[^api-strict-tool-use] Se refiere a la forma: un tipo equivocado o un campo ausente. Un total falso sigue necesitando su comprobación. Desconfíe de la opción que quita toda la validación porque el esquema es estricto.',
            en: 'The documentation says that with `strict: true` you no longer need to validate and retry tool calls.[^api-strict-tool-use] It means the shape: a wrong type or a missing field. A false total still needs its own check. Be wary of an option that drops all validation because the schema is strict.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-chess-arbiter',
            type: 'single',
            objective: 'retry-or-stop',
            prompt: {
              es: 'Una federación de ajedrez extrae los datos de sus hojas de partida. En un registro fallan dos campos. `played_on` llegó en otro formato, y `arbiter_name` llegó en `null`, porque la hoja dice «Árbitro: ver el programa del torneo». El código reintenta una vez con los dos errores exactos. La fecha llega corregida, y el árbitro, otra vez en `null`. La federación necesita los dos datos. ¿Qué conviene hacer ahora?',
              en: 'A chess federation extracts the data on its score sheets. In one record, two fields fail. `played_on` came in another format, and `arbiter_name` came back as `null`, because the sheet says “Arbiter: see the tournament program”. The code retries once with the two exact errors. The date comes back corrected, and the arbiter is `null` again. The federation needs both values. What should it do now?',
            },
            options: [
              {
                id: 'ask-for-the-program',
                text: {
                  es: 'Conservar la fecha, conseguir el programa del torneo y extraer de ahí el árbitro.',
                  en: 'Keep the date, find the tournament program and extract the arbiter from there.',
                },
                correct: true,
                why: {
                  es: 'El nombre no está en la hoja, y ningún reintento puede encontrarlo ahí. Con el programa del torneo, otra extracción sí tiene dónde leerlo.',
                  en: 'The name isn’t on the sheet, and no retry can find it there. With the tournament program, another extraction does have somewhere to read it.',
                },
              },
              {
                id: 'retry-again',
                text: {
                  es: 'Reintentar solo el árbitro, porque el error exacto ya sirvió una vez.',
                  en: 'Retry only the arbiter, because the exact error already worked once.',
                },
                correct: false,
                why: {
                  es: 'La fecha se corrigió porque estaba en la hoja, y el árbitro no está. Otro intento traería `null` de nuevo o un nombre inventado.',
                  en: 'The date was corrected because it was on the sheet, and the arbiter isn’t. Another attempt would bring `null` again or a made-up name.',
                },
              },
              {
                id: 'say-where-it-is',
                text: {
                  es: 'Agregar al error que el nombre figura en el programa, y reintentar.',
                  en: 'Add to the error that the name is in the program, and retry.',
                },
                correct: false,
                why: {
                  es: 'Claude ya leyó eso en la hoja. Le falta el programa, y mencionarlo en el error no se lo entrega.',
                  en: 'Claude already read that on the sheet. What it lacks is the program, and mentioning it in the error doesn’t hand it over.',
                },
              },
              {
                id: 'reread-the-sheet',
                text: {
                  es: 'Pasarle la hoja a una persona, para que lea el árbitro y lo escriba.',
                  en: 'Give the sheet to a person, to read the arbiter’s name and type it in.',
                },
                correct: false,
                why: {
                  es: 'La persona tampoco encontraría el nombre, porque tendría la misma hoja. Puede ayudar si consigue el programa.',
                  en: 'The person wouldn’t find the name either, because they would have the same sheet. They can help by getting the program.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'two-totals',
      title: { es: 'Pida los dos totales', en: 'Ask for both totals' },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'En la segunda lista del laboratorio, Claude leyó mal un peso. En la quinta leyó todo bien, pero el papel se contradice: los pesos suman 1000 y el total dice 1100. Con un solo campo `total`, los dos registros habrían pasado sin ningún aviso.',
            en: 'On the second list in the lab, Claude misread a weight. On the fifth it read everything correctly, but the paper contradicts itself: the weights add up to 1000 and the total says 1100. With a single `total` field, both records would have gone through without any warning.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La guía propone pedir dos campos. `stated_total` copia el total que dice el documento, y `calculated_total` es la suma de las partes. Si difieren, el programa lo nota sin que nadie abra el papel.[^ccar-f-guide] El programa también puede hacer la suma por su cuenta. Así no depende de que Claude sume bien.',
            en: 'The guide suggests asking for two fields. `stated_total` copies the total the document states, and `calculated_total` is the sum of the parts. If they differ, the program notices without anyone opening the paper.[^ccar-f-guide] The program can also do the sum itself. Then it doesn’t depend on Claude adding correctly.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La diferencia no dice quién se equivocó. Un reintento con las dos cifras puede averiguarlo, siempre que le deje a Claude otra respuesta válida: «Si el documento trae esas cifras, déjelas como están y ponga `conflict_detected` en `true`». Sin esa opción, la única manera de pasar el control es cambiar un peso. En el laboratorio, un 300 se volvió 400, el aviso desapareció y el registro quedó falso.',
            en: 'The difference doesn’t say who made the mistake. A retry with both figures can find out, as long as it leaves Claude another valid answer: “If the document has those figures, leave them as they are and set `conflict_detected` to `true`”. Without that option, the only way to pass the check is to change a weight. In the lab, a 300 became 400, the warning went away and the record was false.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'El registro de la quinta lista, con su contradicción a la vista',
            en: 'The record for the fifth list, with its contradiction in plain sight',
          },
          code: {
            es: `{
  "weights": [500, 300, 200],
  "calculated_total": 1000,
  "stated_total": 1100,
  "conflict_detected": true
}`,
            en: `{
  "weights": [500, 300, 200],
  "calculated_total": 1000,
  "stated_total": 1100,
  "conflict_detected": true
}`,
          },
          highlight: [3, 4, 5],
        },
        {
          kind: 'text',
          body: {
            es: '[[conflict-flag|conflict_detected]] es un campo que usted agrega al esquema, con valor `true` o `false`. Sirve para cualquier contradicción de la fuente, como dos fechas distintas para la misma salida. Cuando llega en `true`, el programa de Wilson no reintenta. Guarda las dos cifras y le avisa, y él llama al remitente para preguntar cuál vale.',
            en: '[[conflict-flag|conflict_detected]] is a field you add to the schema, and its value is `true` or `false`. It works for any contradiction in the source, such as two different dates for the same departure. When it comes back `true`, Wilson’s program doesn’t retry. It saves both figures and alerts him, and he calls the shipper to ask which one is right.',
          },
        },
      ],
    },
    {
      id: 'count-dismissals',
      title: {
        es: 'Cuente qué hallazgos descarta la gente',
        en: 'Count which findings people dismiss',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'En Cabo Largo, Claude también revisa el código del programa antes de cada cambio. En un mes señaló 80 problemas, y los programadores descartaron (dismiss) 34 sin corregir nada. Cada hallazgo (finding) traía una explicación con palabras distintas, y nadie sabía qué tenían en común los descartados.',
            en: 'At Cabo Largo, Claude also reviews the program’s code before each change. In one month it pointed out 80 problems, and the developers dismissed (descartar) 34 without fixing anything. Each finding (hallazgo) came with an explanation in different words, and nobody knew what the dismissed ones had in common.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La guía propone que cada hallazgo lleve un campo [[detected-pattern|detected_pattern]], con el nombre de la construcción de código (code construct) que lo disparó, por ejemplo un `catch` vacío.[^ccar-f-guide] Así, los descartes muestran qué corregir en la revisión, y se forma un ciclo de retroalimentación (feedback loop). Conviene que los nombres salgan de una lista fija, para que el programa pueda contarlos.',
            en: 'The guide suggests that each finding carry a [[detected-pattern|detected_pattern]] field, with the name of the code construct (construcción de código) that triggered it, an empty `catch` for example.[^ccar-f-guide] That way, dismissals show what to fix in the review, and you get a feedback loop (ciclo de retroalimentación). It helps if the names come from a fixed list, so that the program can count them.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'Un hallazgo con el patrón que lo disparó',
            en: 'A finding with the pattern that triggered it',
          },
          code: {
            es: `{
  "file": "src/ports.ts",
  "line": 12,
  "severity": "low",
  "issue": "El código de puerto está escrito a mano.",
  "detected_pattern": "hardcoded_port"
}`,
            en: `{
  "file": "src/ports.ts",
  "line": 12,
  "severity": "low",
  "issue": "The port code is written by hand.",
  "detected_pattern": "hardcoded_port"
}`,
          },
          highlight: [6],
        },
        {
          kind: 'table',
          caption: {
            es: 'Los 80 hallazgos, agrupados por patrón',
            en: 'The 80 findings, grouped by pattern',
          },
          columns: [
            { es: '`detected_pattern`', en: '`detected_pattern`' },
            { es: 'Hallazgos', en: 'Findings' },
            { es: 'Descartados', en: 'Dismissed' },
          ],
          rows: [
            [
              { es: '`hardcoded_port`', en: '`hardcoded_port`' },
              { es: '30', en: '30' },
              { es: '27', en: '27' },
            ],
            [
              { es: '`unchecked_null`', en: '`unchecked_null`' },
              { es: '26', en: '26' },
              { es: '4', en: '4' },
            ],
            [
              { es: '`empty_catch`', en: '`empty_catch`' },
              { es: '14', en: '14' },
              { es: '2', en: '2' },
            ],
            [
              { es: '`float_equality`', en: '`float_equality`' },
              { es: '10', en: '10' },
              { es: '1', en: '1' },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'De los 34 descartes, 27 vienen del mismo patrón. Wilson leyó varios. Todos señalaban `src/ports.ts`, el archivo donde el equipo guarda a propósito los códigos de los puertos. Eran [[false-positive|falsas alarmas]] (false positives). Agregó esa excepción a la instrucción y no tocó las otras tres, que sí encuentran problemas.',
            en: 'Of the 34 dismissals, 27 come from the same pattern. Wilson read several. They all pointed at `src/ports.ts`, the file where the team keeps the port codes on purpose. They were [[false-positive|false positives]] (falsas alarmas). He added that exception to the instruction and left the other three alone, since they do find problems.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Lea algunos descartes antes de cambiar una regla. Que alguien descarte un hallazgo no demuestra que sea falso, porque a veces la gente tiene prisa.',
            en: 'Read a few dismissals before you change a rule. Somebody dismissing a finding doesn’t prove that it was false, because people are sometimes in a hurry.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Wilson también volvió a pasar las once listas de aquel martes. Ocho quedaron bien con el primer reintento. En dos faltaba la hoja de embarque, y la última tenía dos totales distintos. Esas tres se resolvieron por teléfono.',
            en: 'Wilson also ran the eleven lists from that Tuesday again. Eight came out right on the first retry. Two were missing the loading sheet, and the last one had two different totals. Those three were settled by phone.',
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'Un reintento útil lleva el documento original, la extracción fallida y el error exacto. Repetir la misma solicitud no le dice a Claude qué corregir.',
      en: 'A useful retry carries the original document, the failed extraction and the exact error. Repeating the same request doesn’t tell Claude what to correct.',
    },
    {
      es: 'Reintente cuando la respuesta está en el documento: un formato, la estructura, un valor en el campo equivocado o una cifra mal leída.',
      en: 'Retry when the answer is in the document: a format, the structure, a value in the wrong field or a misread figure.',
    },
    {
      es: 'Si el dato no está en el documento, ningún reintento lo encuentra. Guarde `null` o pida el documento que falta.',
      en: 'If the value isn’t in the document, no retry will find it. Save `null`, or ask for the missing document.',
    },
    {
      es: 'Extraer con un esquema evita los errores de sintaxis. Los de significado, como una suma que no cuadra, los busca la validación.',
      en: 'Extracting with a schema avoids syntax errors. Semantic ones, such as a sum that doesn’t add up, are for validation to find.',
    },
    {
      es: '`stated_total` y `calculated_total` delatan una diferencia. `conflict_detected` marca el documento que se contradice, sin cambiar sus cifras.',
      en: '`stated_total` and `calculated_total` expose a difference. `conflict_detected` flags a document that contradicts itself, without changing its figures.',
    },
    {
      es: '`detected_pattern` dice qué construcción de código disparó cada hallazgo. Al contar los descartes por patrón, se ve qué instrucción hay que corregir.',
      en: '`detected_pattern` says which code construct triggered each finding. Counting dismissals by pattern shows which instruction needs fixing.',
    },
  ],
  terms: [
    {
      id: 'validation',
      term: { es: 'validación', en: 'validation' },
      definition: {
        es: 'Comprobación que hace el programa antes de usar los datos: el formato, los campos y si los valores tienen sentido entre sí.',
        en: 'The check a program makes before it uses the data: the format, the fields, and whether the values make sense together.',
      },
    },
    {
      id: 'retry-with-feedback',
      term: { es: 'reintento con el error', en: 'retry with error feedback' },
      definition: {
        es: 'Nueva solicitud que lleva el documento original, la extracción fallida y los errores exactos, para que Claude corrija lo que falló.',
        en: 'A new request that carries the original document, the failed extraction and the exact errors, so that Claude can correct what failed.',
      },
    },
    {
      id: 'schema-syntax-error',
      term: { es: 'error de sintaxis del esquema', en: 'schema syntax error' },
      definition: {
        es: 'Salida que no tiene la forma pedida: falta un campo, sobra una coma o un número llega como texto. Una herramienta con un esquema estricto lo evita.',
        en: 'Output that doesn’t have the shape you asked for: a missing field, a stray comma, or a number sent as text. A tool with a strict schema prevents it.',
      },
    },
    {
      id: 'semantic-error',
      term: { es: 'error de significado', en: 'semantic error' },
      definition: {
        es: 'Dato con la forma correcta que dice algo falso: un total que no es la suma de sus líneas o un valor en el campo equivocado.',
        en: 'A value in the right shape that says something false: a total that isn’t the sum of its lines, or a value in the wrong field.',
      },
    },
    {
      id: 'conflict-flag',
      term: { es: 'marca de conflicto', en: 'conflict flag' },
      definition: {
        es: 'Campo de verdadero o falso que avisa que el documento se contradice. La guía lo llama conflict_detected. Las cifras se guardan como están.',
        en: 'A true or false field that warns that the document contradicts itself. The guide calls it conflict_detected. The figures are kept as they are.',
      },
    },
    {
      id: 'detected-pattern',
      term: { es: 'patrón detectado', en: 'detected pattern' },
      definition: {
        es: 'Campo de un hallazgo que nombra la construcción de código que lo disparó. Permite contar los descartes por causa.',
        en: 'A field in a finding that names the code construct that triggered it. It lets you count dismissals by cause.',
      },
    },
    {
      id: 'false-positive',
      term: { es: 'falsa alarma', en: 'false positive' },
      definition: {
        es: 'Aviso sobre algo que no es un problema. Alguien lo lee, no encuentra nada que corregir y lo descarta.',
        en: 'A warning about something that isn’t a problem. Somebody reads it, finds nothing to fix and dismisses it.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-dance-schedule',
      type: 'single',
      objective: 'write-the-retry',
      prompt: {
        es: 'Una academia de danza extrae los horarios de sus profesores. La hora debe llegar como `19:30`, y en una hoja llega «7:30 p. m.». El código reintenta tres veces y recibe siempre lo mismo. Las cuatro solicitudes son iguales: la hoja, el esquema, donde la hora es un texto, y «Extraiga el horario». ¿Qué explica mejor que el fallo se repita?',
        en: 'A dance academy extracts its teachers’ schedules. The time has to arrive as `19:30`, and on one sheet it comes back as “7:30 p.m.”. The code retries three times and always gets the same answer. The four requests are the same: the sheet, the schema, where the time is a string, and “Extract the schedule”. What best explains why the failure repeats?',
      },
      hint: {
        es: 'Lea las cuatro solicitudes como si fuera Claude. ¿Qué sabría del problema?',
        en: 'Read the four requests as if you were Claude. What would you know about the problem?',
      },
      options: [
        {
          id: 'nothing-says-it',
          text: {
            es: 'Ninguna solicitud dice qué falló ni en qué formato va la hora.',
            en: 'No request says what failed or which format the time should have.',
          },
          correct: true,
          why: {
            es: 'Claude recibe cuatro veces el mismo encargo y copia la hora como está en la hoja. Para el esquema también es válida, porque es un texto.',
            en: 'Claude gets the same job four times and copies the time the way the sheet has it. The schema accepts it too, because it is a string.',
          },
        },
        {
          id: 'claude-remembers',
          text: {
            es: 'Claude recuerda su primera respuesta y la repite en los reintentos.',
            en: 'Claude remembers its first answer and repeats it on every retry.',
          },
          correct: false,
          why: {
            es: 'La API no guarda nada entre solicitudes. Claude no sabe que ya contestó, y por eso el reintento tiene que incluir la extracción fallida.',
            en: 'The API keeps nothing between requests. Claude doesn’t know it already answered, which is why a retry has to include the failed extraction.',
          },
        },
        {
          id: 'model-too-small',
          text: {
            es: 'El modelo es demasiado pequeño, y uno más capaz acertaría la hora.',
            en: 'The model is too small, and a more capable one would get it right.',
          },
          correct: false,
          why: {
            es: 'Un modelo más capaz tampoco sabría que la academia espera `19:30`, porque la solicitud no lo dice. Con el error exacto, este puede corregirlo.',
            en: 'A more capable model wouldn’t know that the academy expects `19:30` either, because the request doesn’t say so. With the exact error, this one can correct it.',
          },
        },
        {
          id: 'context-is-full',
          text: {
            es: 'Los intentos anteriores llenaron el contexto y taparon la hoja.',
            en: 'The earlier attempts filled the context and buried the sheet.',
          },
          correct: false,
          why: {
            es: 'Las cuatro solicitudes son iguales, así que ninguna lleva los intentos anteriores. Falta información, en lugar de sobrar.',
            en: 'The four requests are the same, so none of them carries the earlier attempts. There is too little information, not too much.',
          },
        },
      ],
    },
    {
      id: 'practice-herbarium',
      type: 'single',
      objective: 'retry-or-stop',
      prompt: {
        es: 'Un herbario extrae los datos de las etiquetas de sus plantas. Estos cuatro registros no pasaron la validación. ¿Cuál puede corregirse con un reintento que lleve la etiqueta, el registro fallido y el error exacto?',
        en: 'A herbarium extracts the data on its plant labels. These four records failed validation. Which one can be corrected with a retry that carries the label, the failed record and the exact error?',
      },
      hint: {
        es: 'Pregúntese en cuál de las etiquetas está escrita la respuesta, una sola vez y sin dudas.',
        en: 'Ask yourself which label has the answer written on it, once and without any doubt.',
      },
      options: [
        {
          id: 'collector-swapped',
          text: {
            es: '`collector` trae el nombre de la planta, y la etiqueta tiene los dos nombres.',
            en: '`collector` has the name of the plant, and the label has both names.',
          },
          correct: true,
          why: {
            es: 'El nombre correcto está en la etiqueta, en otra línea. El error le dice a Claude qué campo revisar, y de ahí puede tomarlo.',
            en: 'The right name is on the label, on another line. The error tells Claude which field to check, and it can take the name from there.',
          },
        },
        {
          id: 'altitude-absent',
          text: {
            es: '`altitude_m` está vacío, y la etiqueta no dice a qué altura se recogió.',
            en: '`altitude_m` is empty, and the label doesn’t say how high it was collected.',
          },
          correct: false,
          why: {
            es: 'La etiqueta no tiene ese dato. Otro intento traería `null` otra vez o una altura inventada, y lo correcto es dejar `null`.',
            en: 'The label doesn’t have that value. Another attempt would bring `null` again or a made-up altitude, and the right thing is to leave `null`.',
          },
        },
        {
          id: 'date-elsewhere',
          text: {
            es: '`collected_on` está vacío, y la etiqueta remite a un cuaderno sin escanear.',
            en: '`collected_on` is empty, and the label refers to a notebook nobody scanned.',
          },
          correct: false,
          why: {
            es: 'La fecha está en el cuaderno, que Claude no recibe. Hay que escanearlo y extraer con los dos documentos.',
            en: 'The date is in the notebook, which Claude doesn’t get. Somebody has to scan it, and then extract with both documents.',
          },
        },
        {
          id: 'two-places',
          text: {
            es: '`locality` es dudosa, y la etiqueta da un lugar al frente y otro al dorso.',
            en: '`locality` is in doubt, and the label gives one place on the front and another on the back.',
          },
          correct: false,
          why: {
            es: 'La etiqueta se contradice, y Claude no tiene cómo saber qué lado vale. Se guardan los dos lugares, se marca el conflicto y decide una persona.',
            en: 'The label contradicts itself, and Claude has no way to know which side is right. Keep both places, flag the conflict and let a person decide.',
          },
        },
      ],
    },
    {
      id: 'practice-record-label',
      type: 'single',
      objective: 'retry-or-stop',
      prompt: {
        es: 'Un sello discográfico extrae las canciones de un catálogo de 90 páginas. El JSON termina a mitad de un título, y `stop_reason` es `max_tokens`. El código reintenta con el catálogo, el resultado cortado, el error «El JSON está incompleto» y el mismo límite de respuesta. Se corta otra vez. ¿Qué conviene cambiar?',
        en: 'A record label extracts the songs from a 90-page catalog. The JSON ends halfway through a title, and `stop_reason` is `max_tokens`. The code retries with the catalog, the cut-off result, the error “The JSON is incomplete” and the same limit on the answer. It gets cut off again. What should change?',
      },
      hint: {
        es: 'Fíjese en por qué dejó de escribir Claude. ¿Se equivocó en algo?',
        en: 'Look at why Claude stopped writing. Did it get anything wrong?',
      },
      options: [
        {
          id: 'raise-the-limit',
          text: {
            es: 'Repetir la solicitud original, sin correcciones, con un `max_tokens` más alto.',
            en: 'Repeat the original request with a higher `max_tokens`, without any correction.',
          },
          correct: true,
          why: {
            es: 'Claude se quedó sin espacio antes de terminar, y no hay ningún dato que corregir. Con un límite más alto cabe la respuesta completa.',
            en: 'Claude ran out of room before it finished, and there is no value to correct. With a higher limit, the whole answer fits.',
          },
        },
        {
          id: 'better-error',
          text: {
            es: 'Nombrar en el error la última canción recibida y pedir otra vez el JSON completo.',
            en: 'Name the last song received in the error, and ask for the complete JSON again.',
          },
          correct: false,
          why: {
            es: 'El error sería más preciso y el límite sería el mismo. La lista completa se volvería a cortar.',
            en: 'The error would be more precise and the limit would be the same. The complete list would be cut off again.',
          },
        },
        {
          id: 'turn-on-strict',
          text: {
            es: 'Activar `strict: true` en la herramienta para que el JSON siempre llegue cerrado.',
            en: 'Turn on `strict: true` in the tool so that the JSON always arrives closed.',
          },
          correct: false,
          why: {
            es: 'El modo estricto asegura la forma de una respuesta que termina. Una que llega al límite puede quedar incompleta de todos modos.',
            en: 'Strict mode guarantees the shape of an answer that finishes. One that hits the limit can still come out incomplete.',
          },
        },
        {
          id: 'give-to-person',
          text: {
            es: 'Pasar el catálogo a una persona, porque otro intento no hallará lo que falta.',
            en: 'Give the catalog to a person, because another attempt won’t find what is missing.',
          },
          correct: false,
          why: {
            es: 'Las canciones que faltan están en el catálogo. Una persona hace falta cuando el dato no está o el documento se contradice.',
            en: 'The missing songs are in the catalog. You need a person when the value isn’t there or the document contradicts itself.',
          },
        },
      ],
    },
    {
      id: 'practice-uniform-sizes',
      type: 'single',
      objective: 'expose-a-conflict',
      prompt: {
        es: 'Una empresa de uniformes extrae las tallas de cada pedido. Una hoja dice 40, 35 y 20 camisas, y al pie, «Total: 100». El código reintentó con el error exacto, «Las tallas suman 95 y el total dice 100», y llegó 40, 40 y 20. El registro pasó el control, y nadie le preguntó al cliente cuántas quería. La empresa necesita descubrir estas hojas antes de coser. ¿Qué cambio conviene?',
        en: 'A uniform company extracts the sizes in each order. One sheet says 40, 35 and 20 shirts and, at the bottom, “Total: 100”. The code retried with the exact error, “The sizes add up to 95 and the total says 100”, and got 40, 40 and 20. The record passed the check, and nobody asked the customer how many they wanted. The company needs to spot these sheets before it starts sewing. Which change fits best?',
      },
      hint: {
        es: 'El reintento solo ofrecía una manera de pasar el control. Piense qué otra respuesta debería ser válida.',
        en: 'The retry offered only one way to pass the check. Think about what other answer should be valid.',
      },
      options: [
        {
          id: 'a-way-out',
          text: {
            es: 'Agregar `conflict_detected` y pedir que conserve las cifras de la hoja si no cuadran.',
            en: 'Add `conflict_detected`, and ask to keep the sheet’s figures if they don’t add up.',
          },
          correct: true,
          why: {
            es: 'La hoja se contradice, y hasta ahora solo pasaba el control una suma exacta. Con la marca hay una respuesta cierta, y una persona pregunta al cliente.',
            en: 'The sheet contradicts itself, and until now only an exact sum could pass the check. With the flag there is a true answer, and a person asks the customer.',
          },
        },
        {
          id: 'sum-must-match',
          text: {
            es: 'Escribir en el prompt que las tallas siempre tienen que sumar el total de la hoja.',
            en: 'Write in the prompt that the sizes must always add up to the total on the sheet.',
          },
          correct: false,
          why: {
            es: 'En esa hoja no suman. La instrucción empujaría a cambiar cifras ya en la primera extracción, sin que quede ningún aviso.',
            en: 'On that sheet they don’t. The instruction would push toward changing figures in the very first extraction, with no warning left behind.',
          },
        },
        {
          id: 'confirm-twice',
          text: {
            es: 'Enviar un segundo reintento con el mismo error para ver si se repiten las tallas.',
            en: 'Send a second retry with the same error to see whether the sizes come out the same.',
          },
          correct: false,
          why: {
            es: 'Dos intentos pueden coincidir en el mismo 40 falso. La respuesta la tiene el cliente, y otra lectura de la hoja no la encuentra.',
            en: 'Two attempts can agree on the same false 40. The customer has the answer, and reading the sheet again won’t find it.',
          },
        },
        {
          id: 'only-the-sum',
          text: {
            es: 'Dejar un solo campo `total` con la suma de las tallas, para no tener dos cifras.',
            en: 'Keep a single `total` field with the sum of the sizes, so there aren’t two figures.',
          },
          correct: false,
          why: {
            es: 'Se harían 95 camisas sin que nadie supiera que el cliente escribió 100. Quitar la comparación quita también el aviso.',
            en: 'They would make 95 shirts without anyone knowing the customer wrote 100. Removing the comparison also removes the warning.',
          },
        },
      ],
    },
    {
      id: 'practice-tennis-review',
      type: 'single',
      objective: 'learn-from-dismissals',
      prompt: {
        es: 'Una app para reservar canchas de tenis usa Claude para revisar su código, y cada hallazgo lleva `detected_pattern`. En un mes, el equipo descartó 46 de los 50 de `todo_comment` y 3 de los 70 de `missing_await`. Los programadores ya casi no leen los comentarios. ¿Qué conviene hacer primero?',
        en: 'An app for booking tennis courts uses Claude to review its code, and each finding carries `detected_pattern`. In one month, the team dismissed 46 of the 50 from `todo_comment` and 3 of the 70 from `missing_await`. By now the developers hardly read the comments. What should the team do first?',
      },
      hint: {
        es: 'Compare los dos patrones. ¿El problema está en toda la revisión?',
        en: 'Compare the two patterns. Is the whole review the problem?',
      },
      options: [
        {
          id: 'fix-that-pattern',
          text: {
            es: 'Leer los descartes de `todo_comment` y corregir la instrucción que los causa.',
            en: 'Read the dismissals from `todo_comment` and fix the instruction that causes them.',
          },
          correct: true,
          why: {
            es: 'Casi todos los descartes vienen de un solo patrón. Al corregir esa instrucción baja el ruido, y los avisos de `missing_await` siguen llegando.',
            en: 'Almost all the dismissals come from one pattern. Fixing that instruction brings the noise down, and the `missing_await` findings keep coming.',
          },
        },
        {
          id: 'be-cautious',
          text: {
            es: 'Pedir en el prompt que Claude sea más prudente y comente solo lo importante.',
            en: 'Ask in the prompt that Claude be more careful and comment only on what matters.',
          },
          correct: false,
          why: {
            es: 'La frase no dice qué dejar de señalar. Podrían desaparecer avisos buenos de `missing_await` y seguir los de `todo_comment`.',
            en: 'The sentence doesn’t say what to stop reporting. Good `missing_await` findings could disappear while the `todo_comment` ones stay.',
          },
        },
        {
          id: 'only-high-confidence',
          text: {
            es: 'Mostrar solo los hallazgos en los que Claude declare una confianza muy alta.',
            en: 'Show only the findings for which Claude states a very high confidence.',
          },
          correct: false,
          why: {
            es: 'Claude puede estar muy seguro de que hay un comentario pendiente, y acertar. Lo que falla es que al equipo no le interesa ese aviso.',
            en: 'Claude can be very sure there is a TODO comment, and be right. The trouble is that the team has no use for that finding.',
          },
        },
        {
          id: 'stop-the-review',
          text: {
            es: 'Suspender toda la revisión hasta que el equipo vuelva a leer los comentarios.',
            en: 'Suspend the whole review until the team goes back to reading the comments.',
          },
          correct: false,
          why: {
            es: 'Se perderían también los 67 avisos útiles de `missing_await`. Basta con apagar o corregir el patrón que hace ruido.',
            en: 'The 67 useful `missing_await` findings would be lost too. Turning off or fixing the noisy pattern is enough.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-swimming-category',
      type: 'single',
      objective: 'write-the-retry',
      prompt: {
        es: 'Una liga de natación extrae sus fichas de inscripción. En un registro, `birth_year` es 2012 y `category` es `senior`, que empieza a los 19 años. La ficha trae los dos datos, y el código no sabe cuál se leyó mal. El reintento ya lleva la ficha y el registro fallido. ¿Qué error conviene agregar?',
        en: 'A swimming league extracts its registration forms. In one record, `birth_year` is 2012 and `category` is `senior`, which starts at age 19. The form has both values, and the code doesn’t know which one was misread. The retry already carries the form and the failed record. Which error should it add?',
      },
      options: [
        {
          id: 'both-fields',
          text: {
            es: '«`birth_year` es 2012 y `category` es `senior`, que empieza a los 19. Revise los dos en la ficha».',
            en: '“`birth_year` is 2012 and `category` is `senior`, which starts at 19. Check both on the form”.',
          },
          correct: true,
          why: {
            es: 'Nombra los dos campos, sus valores y la regla que no se cumple. Claude vuelve a esas dos líneas y corrige la que leyó mal.',
            en: 'It names both fields, their values and the rule that is broken. Claude goes back to those two lines and corrects the one it misread.',
          },
        },
        {
          id: 'dictate-the-value',
          text: {
            es: '«Con `birth_year` en 2012, `category` tiene que ser `junior`. Cambie ese campo y deje igual los demás».',
            en: '“With `birth_year` at 2012, `category` has to be `junior`. Change that field and leave the rest alone”.',
          },
          correct: false,
          why: {
            es: 'Da por bueno el año, y el código no lo sabe. Si la ficha dice 2002, el registro quedaría con dos datos falsos que ya no chocan.',
            en: 'It takes the year for granted, and the code doesn’t know that. If the form says 2002, the record would end up with two false values that no longer clash.',
          },
        },
        {
          id: 'general-warning',
          text: {
            es: '«La ficha no pasó la validación de edades. Revísela completa y corrija los campos que hagan falta».',
            en: '“The form didn’t pass the age validation. Go through all of it and correct whichever fields need it”.',
          },
          correct: false,
          why: {
            es: 'Dice el tema y calla los valores. Claude tendría que adivinar qué choca, y podría cambiar un campo que estaba bien.',
            en: 'It gives the topic and leaves out the values. Claude would have to guess what clashes, and could change a field that was right.',
          },
        },
        {
          id: 'raw-code-error',
          text: {
            es: '«Error 422 en `validate_age()`, línea 88: registro no válido. Envíe el registro con el formato correcto».',
            en: '“Error 422 in `validate_age()`, line 88: invalid record. Send the record in the correct format”.',
          },
          correct: false,
          why: {
            es: 'No dice qué dos datos chocan, y habla de un formato que está bien. Ese mensaje le sirve a quien programó la función.',
            en: 'It doesn’t say which two values clash, and it talks about a format that is fine. That message helps whoever wrote the function.',
          },
        },
      ],
    },
    {
      id: 'quiz-auction-lots',
      type: 'single',
      objective: 'write-the-retry',
      prompt: {
        es: 'Una casa de subastas extrae las fichas de sus lotes. El validador se detiene en el primer error. Una ficha con cuatro errores, todos corregibles con lo que ella dice, necesita cuatro reintentos, y el máximo es tres. Cada reintento lleva la ficha, el registro fallido y ese único error. ¿Qué cambio conviene?',
        en: 'An auction house extracts the forms for its lots. The validator stops at the first error. A form with four errors, all of which can be corrected from what it says, needs four retries, and the maximum is three. Each retry carries the form, the failed record and that single error. Which change fits best?',
      },
      options: [
        {
          id: 'all-errors-together',
          text: {
            es: 'Reunir los cuatro errores y enviarlos juntos en el primer reintento.',
            en: 'Collect the four errors and send them together in the first retry.',
          },
          correct: true,
          why: {
            es: 'Claude puede corregir los cuatro campos de una vez, porque ya sabe cuáles son. El límite de tres queda para los casos difíciles.',
            en: 'Claude can correct all four fields at once, because it knows which ones they are. The limit of three is left for the hard cases.',
          },
        },
        {
          id: 'one-retry-each',
          text: {
            es: 'Enviar cuatro reintentos a la vez, uno por error, y unir los registros.',
            en: 'Send four retries at once, one per error, and merge the records.',
          },
          correct: false,
          why: {
            es: 'Llegarían cuatro registros, cada uno con tres errores sin corregir. El código tendría que decidir qué campo tomar de cuál, con cuatro solicitudes pagadas.',
            en: 'Four records would come back, each with three errors still in it. The code would have to decide which field to take from which, after paying for four requests.',
          },
        },
        {
          id: 'raise-the-maximum',
          text: {
            es: 'Subir el máximo a seis, para que alcance a corregirse cada error.',
            en: 'Raise the maximum to six, so that there is time to correct each error.',
          },
          correct: false,
          why: {
            es: 'Las fichas que ningún reintento puede corregir gastarían el doble que hoy. Esta se arreglaría, pero con cuatro reintentos en lugar de uno.',
            en: 'The forms that no retry can correct would cost twice as much as they do now. This one would be fixed, but with four retries instead of one.',
          },
        },
        {
          id: 'send-all-rules',
          text: {
            es: 'Cambiar el error por la lista completa de las reglas del validador.',
            en: 'Replace the error with the full list of the validator’s rules.',
          },
          correct: false,
          why: {
            es: 'Claude tendría que comparar el registro con todas las reglas para encontrar qué falló. El validador ya lo sabe y puede decírselo.',
            en: 'Claude would have to compare the record with every rule to find what failed. The validator already knows and can say so.',
          },
        },
      ],
    },
    {
      id: 'quiz-old-maps',
      type: 'single',
      objective: 'retry-or-stop',
      prompt: {
        es: 'Un archivo extrae los datos de 9,000 fichas de mapas antiguos. Hay tres clases de fallos: la fecha llega en otro formato, el ancho y el alto vienen cambiados, o falta el grabador porque la ficha no lo menciona. El equipo quiere recuperar todo lo posible sin gastar solicitudes inútiles. ¿Qué regla conviene?',
        en: 'An archive extracts the data on 9,000 index cards for old maps. There are three kinds of failure: the date comes in another format, the width and the height are swapped, or the engraver is missing because the card doesn’t mention one. The team wants to recover everything it can without spending requests that are no use. Which rule fits best?',
      },
      options: [
        {
          id: 'by-presence',
          text: {
            es: 'Reintentar los dos primeros con el error exacto, y guardar `null` en el grabador.',
            en: 'Retry the first two with the exact error, and save `null` for the engraver.',
          },
          correct: true,
          why: {
            es: 'La fecha y las medidas están en la ficha, y el error exacto puede corregirlas. El grabador no está, y ahí `null` es la respuesta cierta.',
            en: 'The date and the measurements are on the card, and the exact error can correct them. The engraver isn’t there, and `null` is the true answer.',
          },
        },
        {
          id: 'retry-everything',
          text: {
            es: 'Reintentar los tres con el error exacto, y guardar `null` al tercer intento.',
            en: 'Retry all three with the exact error, and save `null` after the third attempt.',
          },
          correct: false,
          why: {
            es: 'Cada ficha sin grabador costaría tres solicitudes para terminar en el mismo `null`. Además, alguno de esos intentos podría traer un nombre inventado.',
            en: 'Each card with no engraver would cost three requests to end up at the same `null`. One of those attempts could also bring a made-up name.',
          },
        },
        {
          id: 'only-format',
          text: {
            es: 'Reintentar solo la fecha con el error exacto, y pasar los otros dos a una persona.',
            en: 'Retry only the date with the exact error, and give the other two to a person.',
          },
          correct: false,
          why: {
            es: 'Las medidas cambiadas también se corrigen con un reintento, porque la ficha las trae. Y una persona tampoco encontraría al grabador en ella.',
            en: 'Swapped measurements can also be corrected with a retry, because the card has them. And a person wouldn’t find the engraver on it either.',
          },
        },
        {
          id: 'same-request',
          text: {
            es: 'Reintentar los dos primeros con la misma solicitud, y el grabador con el error exacto.',
            en: 'Retry the first two with the same request, and the engraver with the exact error.',
          },
          correct: false,
          why: {
            es: 'La misma solicitud no dice qué corregir en la fecha ni en las medidas. El error exacto se gastaría justo donde no hay nada que encontrar.',
            en: 'The same request doesn’t say what to correct in the date or the measurements. The exact error would be spent right where there is nothing to find.',
          },
        },
      ],
    },
    {
      id: 'quiz-ski-report',
      type: 'single',
      objective: 'retry-or-stop',
      prompt: {
        es: 'Una estación de esquí extrae los partes diarios de sus cabañas. Algunos registros traían números escritos como texto, y otros, una temperatura mínima mayor que la máxima. El código comprobaba las dos cosas y reintentaba. Ayer el equipo activó `strict: true`, y ninguna respuesta llega cortada. ¿Qué comprobación hay que conservar?',
        en: 'A ski resort extracts the daily reports from its cabins. Some records had numbers written as text, and others had a minimum temperature higher than the maximum. The code checked for both and retried. Yesterday the team turned on `strict: true`, and no answer comes back cut off. Which check has to stay?',
      },
      options: [
        {
          id: 'compare-values',
          text: {
            es: 'La de mínima y máxima, porque dos números válidos pueden estar cambiados.',
            en: 'The one for minimum and maximum, because two valid numbers can be swapped.',
          },
          correct: true,
          why: {
            es: 'El modo estricto asegura que los dos sean números, pero no los compara. Ese error de significado solo lo encuentra el código.',
            en: 'Strict mode guarantees that both are numbers, but it doesn’t compare them. Only the code finds that semantic error.',
          },
        },
        {
          id: 'check-types',
          text: {
            es: 'La de los números, porque Claude todavía puede escribirlos como texto.',
            en: 'The one for numbers, because Claude can still write them as text.',
          },
          correct: false,
          why: {
            es: 'Ese error de sintaxis es el que evita el modo estricto. El otro sigue ocurriendo, y nadie lo estaría mirando.',
            en: 'That syntax error is the one strict mode prevents. The other still happens, and nobody would be watching for it.',
          },
        },
        {
          id: 'drop-both',
          text: {
            es: 'Ninguna, porque el esquema estricto ya valida el contenido de cada campo.',
            en: 'Neither, because the strict schema already validates what is in each field.',
          },
          correct: false,
          why: {
            es: 'El esquema valida el tipo de cada campo. Para él, una mínima de 8 y una máxima de -2 son dos números correctos.',
            en: 'The schema validates the type of each field. To it, a minimum of 8 and a maximum of -2 are two correct numbers.',
          },
        },
        {
          id: 'move-to-prompt',
          text: {
            es: 'Ninguna, si el prompt pide comprobar que la mínima no supere la máxima.',
            en: 'Neither, if the prompt asks to check that the minimum isn’t above the maximum.',
          },
          correct: false,
          why: {
            es: 'Pedirlo puede reducir los errores, pero no avisa cuando queda uno. Comparar dos números en el código no gasta solicitudes y no se olvida.',
            en: 'Asking can reduce the errors, but it doesn’t warn you when one is left. Comparing two numbers in code spends no requests and isn’t forgotten.',
          },
        },
      ],
    },
    {
      id: 'quiz-kayak-routes',
      type: 'single',
      objective: 'expose-a-conflict',
      prompt: {
        es: 'Un club de kayak extrae los datos de sus fichas de rutas. En algunas, el título dice 12 km y la tabla de tramos suma 15. Otras no traen ninguna distancia. El esquema tiene un solo campo, `distance_km`, que admite `null`, y Claude devuelve a veces 12 y a veces 15. El club quiere encontrar las fichas contradictorias y corregirlas. ¿Qué diseño conviene?',
        en: 'A kayak club extracts the data on its route sheets. On some, the title says 12 km and the table of stretches adds up to 15. Others have no distance at all. The schema has a single field, `distance_km`, which accepts `null`, and Claude returns 12 sometimes and 15 other times. The club wants to find the contradictory sheets and correct them. Which design fits best?',
      },
      options: [
        {
          id: 'both-and-flag',
          text: {
            es: 'Guardar las dos distancias en campos separados y agregar `conflict_detected`.',
            en: 'Save the two distances in separate fields and add `conflict_detected`.',
          },
          correct: true,
          why: {
            es: 'La ficha da dos cifras, y el registro tiene que mostrarlas. Con la marca, el club encuentra esas fichas y sabe qué comparar.',
            en: 'The sheet gives two figures, and the record has to show them. With the flag, the club finds those sheets and knows what to compare.',
          },
        },
        {
          id: 'trust-the-table',
          text: {
            es: 'Guardar siempre la suma de la tabla, que da más detalle que el título.',
            en: 'Always save the sum from the table, which has more detail than the title.',
          },
          correct: false,
          why: {
            es: 'El error puede estar en la tabla, por ejemplo en un tramo repetido. El registro se vería correcto, y nadie corregiría la ficha.',
            en: 'The mistake may be in the table, a repeated stretch for example. The record would look correct, and nobody would fix the sheet.',
          },
        },
        {
          id: 'null-when-different',
          text: {
            es: 'Guardar `null` en `distance_km` siempre que el título y la tabla no coincidan.',
            en: 'Save `null` in `distance_km` whenever the title and the table don’t match.',
          },
          correct: false,
          why: {
            es: 'Esas fichas se confundirían con las que no traen distancia. Además se perderían las dos cifras que hay que comparar.',
            en: 'Those sheets would look like the ones with no distance. The two figures that have to be compared would be lost too.',
          },
        },
        {
          id: 'most-frequent',
          text: {
            es: 'Extraer cada ficha tres veces y guardar la distancia que más se repita.',
            en: 'Extract each sheet three times and save the distance that comes up most.',
          },
          correct: false,
          why: {
            es: 'Repetir muestra qué cifra prefiere Claude, y no cuál es la correcta. El club pagaría el triple sin enterarse de la contradicción.',
            en: 'Repeating shows which figure Claude tends to pick, not which one is right. The club would pay three times as much and never hear about the contradiction.',
          },
        },
      ],
    },
    {
      id: 'quiz-laundry-receipts',
      type: 'single',
      objective: 'expose-a-conflict',
      prompt: {
        es: 'Una lavandería industrial extrae de cada recibo los kilos de cada bolsa, `calculated_total` y `stated_total`. Si los totales difieren, el programa guarda `calculated_total` y sigue. Una auditoría encontró dos causas: bolsas mal leídas por Claude y recibos con la suma mal hecha. Cada bolsa se cobra según sus kilos, así que los de todas tienen que ser correctos. ¿Qué debe hacer el programa cuando difieren?',
        en: 'An industrial laundry extracts from each receipt the weight of each bag, `calculated_total` and `stated_total`. If the totals differ, the program saves `calculated_total` and moves on. An audit found two causes: bags that Claude misread, and receipts that were added up wrong. Each bag is charged by its weight, so all the weights have to be right. What should the program do when they differ?',
      },
      options: [
        {
          id: 'one-retry-then-person',
          text: {
            es: 'Reintentar una vez con las dos cifras y, si aún difieren, avisar a una persona.',
            en: 'Retry once with both figures and, if they still differ, alert a person.',
          },
          correct: true,
          why: {
            es: 'El reintento puede corregir una bolsa mal leída, y lo que siga sin cuadrar es un recibo que alguien debe aclarar. Conviene que el mensaje pida no cambiar un peso solo para que la suma cuadre.',
            en: 'The retry can correct a misread bag, and what still doesn’t add up is a receipt somebody has to clear up. The message should ask Claude not to change a weight just to make the sum match.',
          },
        },
        {
          id: 'until-they-match',
          text: {
            es: 'Reintentar con las dos cifras hasta que coincidan y guardar ese resultado.',
            en: 'Retry with both figures until they match, and save that result.',
          },
          correct: false,
          why: {
            es: 'En un recibo mal sumado, los totales solo coinciden si se cambia un peso. El programa insistiría hasta guardar un dato falso.',
            en: 'On a receipt that was added up wrong, the totals only match if a weight gets changed. The program would insist until it saved a false value.',
          },
        },
        {
          id: 'trust-the-receipt',
          text: {
            es: 'Guardar `stated_total`, que es lo que firmó el cliente, y seguir sin reintentar.',
            en: 'Save `stated_total`, which is what the customer signed, and move on without retrying.',
          },
          correct: false,
          why: {
            es: 'Si el recibo está mal sumado, se guardaría ese error. Y los kilos de la bolsa mal leída quedarían equivocados en el registro.',
            en: 'If the receipt was added up wrong, that mistake would be saved. And the weight of a misread bag would stay wrong in the record.',
          },
        },
        {
          id: 'ask-for-care',
          text: {
            es: 'Seguir guardando `calculated_total` y pedir en el prompt más cuidado con los kilos.',
            en: 'Keep saving `calculated_total`, and ask in the prompt for more care with the weights.',
          },
          correct: false,
          why: {
            es: 'El programa ya sabe cuáles recibos tienen un problema, y los dejaría pasar. El cuidado tampoco arregla una suma mal hecha en el papel.',
            en: 'The program already knows which receipts have a problem, and would let them through. Care doesn’t fix a sum done wrong on paper either.',
          },
        },
      ],
    },
    {
      id: 'quiz-sewing-review',
      type: 'single',
      objective: 'learn-from-dismissals',
      prompt: {
        es: 'Una empresa hace un programa para talleres de costura, y Claude revisa su código. Cada hallazgo trae `severity` y `detected_pattern`, que Claude escribe como texto libre. En el informe del mes hay 96 descartes y 88 patrones distintos: «bucle sin fin», «ciclo infinito», «el `while` no termina»… El equipo quiere saber qué clase de código causa los descartes. ¿Qué cambio conviene?',
        en: 'A company makes a program for sewing workshops, and Claude reviews its code. Each finding has `severity` and `detected_pattern`, which Claude writes as free text. This month’s report has 96 dismissals and 88 different patterns: “endless loop”, “infinite loop”, “the `while` never ends”… The team wants to know what kind of code causes the dismissals. Which change fits best?',
      },
      options: [
        {
          id: 'fixed-list',
          text: {
            es: 'Que Claude elija `detected_pattern` de una lista fija de nombres.',
            en: 'Have Claude pick `detected_pattern` from a fixed list of names.',
          },
          correct: true,
          why: {
            es: 'Cada clase de problema tendría un solo nombre, y el informe podría contarla. Los tres textos del ejemplo quedarían en uno, como `infinite_loop`.',
            en: 'Each kind of problem would have a single name, and the report could count it. The three texts in the example would become one, such as `infinite_loop`.',
          },
        },
        {
          id: 'more-detail',
          text: {
            es: 'Que `detected_pattern` describa con más detalle el código señalado.',
            en: 'Have `detected_pattern` describe the flagged code in more detail.',
          },
          correct: false,
          why: {
            es: 'Habría todavía más textos distintos, y el informe no podría agruparlos. El detalle de cada caso va en la explicación del hallazgo.',
            en: 'There would be even more different texts, and the report couldn’t group them. The detail of each case goes in the finding’s explanation.',
          },
        },
        {
          id: 'by-severity',
          text: {
            es: 'Que el informe agrupe los descartes por `severity`, que sí se repite.',
            en: 'Have the report group dismissals by `severity`, which does repeat.',
          },
          correct: false,
          why: {
            es: 'La gravedad se puede contar, pero no dice qué código disparó el hallazgo. Un bucle sin fin y un dato sin validar pueden tener la misma.',
            en: 'Severity can be counted, but it doesn’t say what code triggered the finding. An endless loop and an unchecked value can have the same one.',
          },
        },
        {
          id: 'by-confidence',
          text: {
            es: 'Que cada hallazgo traiga `confidence` y el informe use ese número.',
            en: 'Have each finding carry `confidence`, and use that in the report.',
          },
          correct: false,
          why: {
            es: 'Ese número dice cuán seguro está Claude, y no qué código señaló. El equipo seguiría sin saber qué instrucción corregir.',
            en: 'That number says how sure Claude is, not what code it flagged. The team still wouldn’t know which instruction to fix.',
          },
        },
      ],
    },
    {
      id: 'quiz-railway-sheets',
      type: 'single',
      objective: 'retry-or-stop',
      prompt: {
        es: 'Un museo ferroviario extrae datos de hojas de ruta escaneadas. Si falta `axle_load`, el código reintenta con la hoja, el registro fallido y el error exacto, hasta que el registro pase. El sábado, una hoja con la esquina rota, justo donde iba ese dato, provocó 340 solicitudes. ¿Qué cambio conviene?',
        en: 'A railway museum extracts data from scanned route sheets. If `axle_load` is missing, the code retries with the sheet, the failed record and the exact error until the record passes. On Saturday, a sheet with a torn corner, right where that value used to be, caused 340 requests. Which change fits best?',
      },
      options: [
        {
          id: 'cap-then-person',
          text: {
            es: 'Poner un máximo de intentos y, al alcanzarlo, pasar la hoja a una persona.',
            en: 'Set a maximum number of attempts and, on reaching it, give the sheet to a person.',
          },
          correct: true,
          why: {
            es: 'El dato ya no está en la hoja, y ningún intento puede leerlo. El límite detiene el gasto, y una persona puede buscarlo en otro documento.',
            en: 'The value is no longer on the sheet, and no attempt can read it. The limit stops the spending, and a person can look for it in another document.',
          },
        },
        {
          id: 'wait-longer',
          text: {
            es: 'Esperar cada vez más entre los intentos, para no acumular tantas solicitudes.',
            en: 'Wait longer between attempts each time, so that fewer requests pile up.',
          },
          correct: false,
          why: {
            es: 'La esquina seguirá rota mañana, y el ciclo tampoco terminaría. Esperar ayuda cuando un servicio falla por un rato.',
            en: 'The corner will still be torn tomorrow, and the loop wouldn’t end either. Waiting helps when a service is down for a while.',
          },
        },
        {
          id: 'accept-the-tenth',
          text: {
            es: 'Guardar lo que traiga el décimo intento, aunque no pase la validación.',
            en: 'Save whatever the tenth attempt brings, even if it doesn’t pass validation.',
          },
          correct: false,
          why: {
            es: 'El ciclo terminaría, y el registro tendría un dato vacío o inventado que nadie revisó. La validación dejaría de servir.',
            en: 'The loop would end, and the record would have an empty or made-up value that nobody checked. The validation would no longer be any use.',
          },
        },
        {
          id: 'smaller-retry',
          text: {
            es: 'Quitar del reintento el registro fallido, para gastar menos tokens en cada uno.',
            en: 'Take the failed record out of the retry, to spend fewer tokens on each one.',
          },
          correct: false,
          why: {
            es: 'El ciclo seguiría sin terminar, con intentos un poco más baratos. Además, en los casos que sí se pueden corregir, Claude no vería qué contestó antes.',
            en: 'The loop still wouldn’t end, only with slightly cheaper attempts. And in the cases that can be corrected, Claude wouldn’t see what it answered before.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-three-things',
      front: {
        es: '¿Qué tres cosas lleva un reintento útil?',
        en: 'Which three things does a useful retry carry?',
      },
      back: {
        es: 'El documento original, la extracción fallida y el error exacto de la validación.',
        en: 'The original document, the failed extraction and the exact validation error.',
      },
    },
    {
      id: 'card-useless-retry',
      front: {
        es: '¿Cuándo no sirve reintentar una extracción?',
        en: 'When is it no use to retry an extraction?',
      },
      back: {
        es: 'Cuando el dato no está en el documento, o está en otro que nadie envió.',
        en: 'When the value isn’t in the document, or is in another one nobody sent.',
      },
    },
    {
      id: 'card-useful-retry',
      front: {
        es: '¿Qué fallos suele corregir un reintento con el error exacto?',
        en: 'Which failures does a retry with the exact error usually correct?',
      },
      back: {
        es: 'Los de formato y estructura, un valor en el campo equivocado y una cifra mal leída. La respuesta está en el documento.',
        en: 'Those of format and structure, a value in the wrong field, and a misread figure. The answer is in the document.',
      },
    },
    {
      id: 'card-syntax-or-semantic',
      front: {
        es: '¿Qué errores evita extraer con una herramienta y un esquema, y cuáles deja pasar?',
        en: 'Which errors does extracting with a tool and a schema prevent, and which get through?',
      },
      back: {
        es: 'Evita los de sintaxis, como un campo ausente. Deja pasar los de significado, como una suma que no cuadra.',
        en: 'It prevents syntax errors, such as a missing field. It lets semantic ones through, such as a sum that doesn’t add up.',
      },
    },
    {
      id: 'card-two-totals',
      front: {
        es: '¿Para qué se piden `stated_total` y `calculated_total`?',
        en: 'Why ask for both `stated_total` and `calculated_total`?',
      },
      back: {
        es: 'Para comparar el total que dice el documento con la suma de sus partes y notar cualquier diferencia.',
        en: 'To compare the total the document states with the sum of its parts, and notice any difference.',
      },
    },
    {
      id: 'card-conflict',
      front: {
        es: '¿Qué indica `conflict_detected` en `true`, y qué hace el programa?',
        en: 'What does `conflict_detected` set to `true` mean, and what does the program do?',
      },
      back: {
        es: 'Que el documento se contradice. El programa guarda las dos cifras y pasa el caso a una persona.',
        en: 'That the document contradicts itself. The program keeps both figures and gives the case to a person.',
      },
    },
    {
      id: 'card-pattern',
      front: {
        es: '¿Para qué lleva un hallazgo el campo `detected_pattern`?',
        en: 'What is the `detected_pattern` field in a finding for?',
      },
      back: {
        es: 'Para agrupar los descartes por la construcción de código que disparó el aviso y ver cuál causa las falsas alarmas.',
        en: 'To group dismissals by the code construct that triggered the finding, and see which one causes the false positives.',
      },
    },
    {
      id: 'card-cut-off',
      front: {
        es: 'Una extracción llega con `stop_reason` en `max_tokens`. ¿Qué se envía?',
        en: 'An extraction comes back with `stop_reason` set to `max_tokens`. What do you send?',
      },
      back: {
        es: 'La misma solicitud con un `max_tokens` más alto. No hay nada que corregir.',
        en: 'The same request with a higher `max_tokens`. There is nothing to correct.',
      },
    },
  ],
}
