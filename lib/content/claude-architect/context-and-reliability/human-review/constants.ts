import type { Lesson } from '@/lib/content/schema'

export const HUMAN_REVIEW: Lesson = {
  id: 'human-review',
  title: {
    es: 'Un 97% de aciertos puede esconder un formulario mal leído',
    en: '97% accuracy can hide a badly read form',
  },
  summary: {
    es: 'Acompañe a Estela, que procesa los formularios de un censo con Claude. Al terminar sabrá medir los aciertos donde hace falta, poner umbrales de confianza con datos y repartir las pocas horas que tienen las personas que revisan.',
    en: 'Follow Estela, who processes census forms with Claude. By the end you’ll be able to measure accuracy where it counts, set confidence thresholds from data, and share out the few hours that human reviewers have.',
  },
  minutes: 34,
  reviewed: '2026-12-16',
  objectives: [
    {
      id: 'see-past-the-average',
      text: {
        es: 'Explicar por qué un buen promedio puede esconder un tipo de documento o un campo que sale mal.',
        en: 'Explain why a good average can hide a document type or a field that comes out wrong.',
      },
      tasks: ['5.5'],
      sections: ['the-average-hides'],
    },
    {
      id: 'measure-before-automating',
      text: {
        es: 'Decidir qué hay que medir antes de reducir la revisión humana.',
        en: 'Decide what has to be measured before human review is reduced.',
      },
      tasks: ['5.5'],
      sections: ['each-field-in-each-type'],
    },
    {
      id: 'calibrate-thresholds',
      text: {
        es: 'Poner los umbrales de confianza con un conjunto etiquetado, y reconocer cuándo ningún umbral sirve.',
        en: 'Set confidence thresholds with a labeled set, and recognize when no threshold works.',
      },
      tasks: ['5.5'],
      sections: ['known-answers', 'what-goes-to-a-person'],
    },
    {
      id: 'route-scarce-review',
      text: {
        es: 'Repartir pocas horas de revisión entre la confianza baja, los documentos que se contradicen y lo que pasa solo.',
        en: 'Share out scarce review hours among low confidence, documents that contradict themselves, and what passes on its own.',
      },
      tasks: ['5.5'],
      sections: ['what-goes-to-a-person'],
    },
    {
      id: 'sample-what-passes',
      text: {
        es: 'Elegir una muestra estratificada de lo que pasa con confianza alta, para medir sus errores y encontrar los nuevos.',
        en: 'Choose a stratified sample of what passes with high confidence, to measure its errors and find new ones.',
      },
      tasks: ['5.5'],
      sections: ['check-what-passes'],
    },
  ],
  sections: [
    {
      id: 'the-average-hides',
      title: {
        es: 'El promedio no muestra qué sale mal',
        en: 'An average doesn’t show what goes wrong',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Estela dirige la lectura de formularios en una oficina del censo. Un martes la llamó la alcaldesa de Peñas Altas, un pueblo de montaña. Según el censo, 19 de sus 300 habitantes pasaban de los cien años. En el pueblo hay una sola persona de esa edad.',
            en: 'Estela is in charge of reading the forms at a census office. One Tuesday she got a call from the mayor of Peñas Altas, a mountain village. According to the census, 19 of its 300 people were over a hundred years old. The village has one person of that age.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En Peñas Altas la gente llena el formulario a mano, en letra cursiva, y Claude había leído 1978 como 1918. Nadie lo vio venir, porque el control de calidad decía que el 97% de los campos estaba bien.',
            en: 'People in Peñas Altas fill in the form by hand, in cursive, and Claude had read 1978 as 1918. Nobody saw it coming, because the quality check said that 97% of the fields were right.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La oficina trabaja así. Junto a cada campo, Claude escribe un porcentaje que dice qué tan seguro está de su lectura, la [[field-confidence|confianza]] (confidence). Si es menor de 80%, el campo va a una persona. Si llega a 80%, pasa solo. Ese punto de corte es el [[threshold|umbral]] (threshold). Cada semana entran 10,000 campos, y hay 17 horas para revisarlos.',
            en: 'The office works like this. Next to each field, Claude writes a percentage that says how sure it is of its reading, the [[field-confidence|confidence]] (confianza). Below 80%, the field goes to a person. From 80% up, it passes on its own. That cutoff is the [[threshold|threshold]] (umbral). Every week 10,000 fields come in, and there are 17 hours to review them.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El laboratorio vuelve a la semana en que Estela aprobó ese 80%. Cada punto es un campo bien leído, y cada cruz, uno mal leído. Cambie la muestra al azar por «50 de cada tipo» y compare dos cosas: el 97% y la letra cursiva. Después busque unos umbrales que cumplan la meta en los tres tipos sin pasarse de las 17 horas.',
            en: 'The lab goes back to the week when Estela approved that 80%. Each dot is a field that was read right, and each cross is one read wrong. Change the random sample to “50 of each type” and compare two things: the 97% and the cursive forms. Then look for thresholds that meet the goal in all three types within the 17 hours.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'confidence-review',
            by: 'type',
            hours: 17,
            perHour: 100,
            limit: 3,
            start: 80,
            groups: [
              {
                id: 'typed',
                name: {
                  es: 'Computadora',
                  en: 'Typed forms',
                },
                volume: 8000,
                bands: [
                  [0, 1],
                  [1, 0],
                  [2, 0],
                  [3, 0],
                  [5, 0],
                  [8, 0],
                  [13, 0],
                  [17, 0],
                ],
              },
              {
                id: 'block',
                name: {
                  es: 'Letra de molde',
                  en: 'Block letters',
                },
                volume: 1800,
                bands: [
                  [1, 0],
                  [2, 0],
                  [3, 1],
                  [5, 1],
                  [6, 0],
                  [8, 0],
                  [10, 0],
                  [13, 0],
                ],
                harm: {
                  es: 'Hubo apellidos que quedaron mal escritos en el registro.',
                  en: 'Some surnames went into the register misspelled.',
                },
              },
              {
                id: 'cursive',
                name: {
                  es: 'Letra cursiva',
                  en: 'Cursive forms',
                },
                volume: 200,
                bands: [
                  [1, 3],
                  [1, 3],
                  [2, 3],
                  [3, 3],
                  [3, 3],
                  [4, 3],
                  [6, 2],
                  [10, 0],
                ],
                harm: {
                  es: 'El censo contó mal las edades de tres pueblos de montaña.',
                  en: 'The census got people’s ages wrong in three mountain villages.',
                },
              },
            ],
            finding: {
              es: 'Las horas salieron de donde casi no hay errores y fueron a la letra cursiva. Cada umbral salió de comparar la confianza con campos comprobados. Siga revisando cada semana una muestra de lo que pasa solo: ahí aparecen los errores nuevos.',
              en: 'The hours came from where there are almost no mistakes and went to the cursive forms. Each threshold came from comparing the confidence with checked fields. Keep checking a weekly sample of what passes alone: new mistakes show up there.',
            },
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'De dónde sale el 97% del laboratorio',
            en: 'Where the lab’s 97% comes from',
          },
          columns: [
            { es: 'Tipo de formulario', en: 'Type of form' },
            { es: 'Campos por semana', en: 'Fields a week' },
            { es: 'Aciertos', en: 'Right' },
          ],
          rows: [
            [
              { es: 'Computadora', en: 'Typed' },
              { es: '8,000', en: '8,000' },
              { es: '98%', en: '98%' },
            ],
            [
              { es: 'Letra de molde', en: 'Block letters' },
              { es: '1,800', en: '1,800' },
              { es: '96%', en: '96%' },
            ],
            [
              { es: 'Letra cursiva', en: 'Cursive' },
              { es: '200', en: '200' },
              { es: '60%', en: '60%' },
            ],
            [
              { es: '**Todos**', en: '**All**' },
              { es: '10,000', en: '10,000' },
              { es: '97%', en: '97%' },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'En cursiva viene apenas el 2% de los campos. Si Claude los leyera todos mal, el total solo bajaría a 96%. La guía del examen llama a ese total exactitud general (aggregate accuracy), y advierte que puede esconder un [[segment|segmento]] (segment) que sale mal, sea un tipo de documento o un campo.[^ccar-f-guide] Un estudio de 2019 encontró lo mismo en modelos que leen imágenes médicas: tenían buen resultado general y fallaban una y otra vez en un grupo importante de casos.[^paper-hidden-stratification]',
            en: 'Only 2% of the fields come in cursive. If Claude read every one of them wrong, the total would only drop to 96%. The exam guide calls that total aggregate accuracy (exactitud general), and warns that it can hide a [[segment|segment]] (segmento) that comes out wrong, whether a document type or a field.[^ccar-f-guide] A 2019 study found the same in models that read medical images: their overall results were good, and they kept failing on an important group of cases.[^paper-hidden-stratification]',
          },
        },
      ],
    },
    {
      id: 'each-field-in-each-type',
      title: {
        es: 'Mida cada campo dentro de cada tipo',
        en: 'Measure each field within each type',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Saber que la cursiva sale mal no dice cuál de los datos falla. Estela tomó al azar formularios de los tres tipos y comprobó a mano 100 valores de cada campo en cada uno. Con letra de molde, los tres campos salieron casi como en computadora.',
            en: 'Knowing that cursive comes out wrong doesn’t say which of the values fails. Estela took forms of all three types at random and checked 100 values of each field in each type by hand. In block letters, all three fields came out almost as they did in typed forms.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Valores bien leídos de cada 100 comprobados',
            en: 'Values read right out of every 100 checked',
          },
          columns: [
            { es: 'Campo', en: 'Field' },
            { es: 'Computadora', en: 'Typed' },
            { es: 'Letra cursiva', en: 'Cursive' },
          ],
          rows: [
            [
              { es: 'Pueblo', en: 'Village' },
              { es: '98', en: '98' },
              { es: '96', en: '96' },
            ],
            [
              { es: 'Apellido', en: 'Surname' },
              { es: '97', en: '97' },
              { es: '48', en: '48' },
            ],
            [
              { es: 'Año de nacimiento', en: 'Year of birth' },
              { es: '99', en: '99' },
              { es: '36', en: '36' },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'El pueblo se lee bien incluso en cursiva. El año de nacimiento falla casi dos de cada tres veces, pero solo ahí. Si Estela hubiera sumado los tres tipos, ese campo habría dado un 97%, porque la mayoría de los formularios vienen hechos en computadora. Por eso Estela cruza las dos medidas, el tipo de documento y el campo.',
            en: 'The village is read well even in cursive. The year of birth fails almost two times out of three, but only there. If Estela had added up the three types, that field would have come out at 97%, because most of the forms are typed. That is why Estela crosses the two measures, document type and field.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La guía del examen pone esta medición antes de automatizar, es decir, antes de dejar que los datos con confianza alta pasen sin que nadie los mire. Pide comprobar primero la exactitud de todos los segmentos, y reducir la revisión humana después.[^ccar-f-guide] Si uno sale mal, como el año en cursiva, ese sigue yendo a una persona. Los que salen bien pueden pasar solos.',
            en: 'The exam guide puts this measurement before automating, which means before letting high-confidence data pass with nobody looking at it. It asks you to verify accuracy in every segment first, and to reduce human review afterward.[^ccar-f-guide] If one comes out wrong, like the year in cursive, it keeps going to a person. The ones that hold up can pass on their own.',
          },
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'Medir otra vez el promedio no alcanza',
            en: 'Measuring the average again isn’t enough',
          },
          body: {
            es: 'Cuando alguien quiere quitar la revisión porque el total da 97%, volver a medir ese total no muestra qué falla, por grande que sea la muestra. La respuesta de la guía es analizar la exactitud por tipo de documento y por campo (accuracy by document type and field).[^ccar-f-guide]',
            en: 'When someone wants to remove review because the total is 97%, measuring that total again doesn’t show what fails, however large the sample. The guide’s answer is to analyze accuracy by document type and field.[^ccar-f-guide]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-dose-field',
            type: 'single',
            objective: 'measure-before-automating',
            prompt: {
              es: 'El laboratorio veterinario Vetalba usa Claude para sacar de cada informe el nombre del animal, el peso y la dosis. Hay tres tipos de informe. La jefa comprobó 200 valores de cada campo en cada tipo, pero anotó un solo resultado por tipo: 96%, 97% y 98%. ¿Qué se sabe de la dosis con esos tres números?',
              en: 'The veterinary lab Vetalba uses Claude to pull the animal’s name, its weight and the dose from each report. There are three types of report. The manager checked 200 values of each field in each type, but wrote down a single result per type: 96%, 97% and 98%. What do those three numbers say about the dose?',
            },
            options: [
              {
                id: 'good-everywhere',
                text: {
                  es: 'Que sale bien en los tres tipos de informe, porque todos pasan del 95%.',
                  en: 'That it comes out right in all three types, because they are all above 95%.',
                },
                correct: false,
                why: {
                  es: 'Cada número junta tres campos, y dos buenos pueden tapar al tercero. Con el nombre y el peso siempre bien, el 96% queda igual aunque la dosis esté en 88%.',
                  en: 'Each number combines three fields, and two good ones can cover up the third. With the name and the weight always right, the 96% stays the same even if the dose is at 88%.',
                },
              },
              {
                id: 'could-fail-most',
                text: {
                  es: 'Que puede fallar más que los otros dos campos sin que esos números lo muestren.',
                  en: 'That it can fail more than the other two fields without those numbers showing it.',
                },
                correct: true,
                why: {
                  es: 'Cada número mezcla los tres campos de un tipo. Si el nombre y el peso salen siempre bien, la dosis puede fallar una de cada diez veces y el tipo sigue en 97%. Falta separar el resultado de cada campo dentro de cada tipo.',
                  en: 'Each number mixes the three fields of one type. If the name and the weight are always right, the dose can fail one time in ten and the type still shows 97%. The result of each field within each type is missing.',
                },
              },
              {
                id: 'best-type',
                text: {
                  es: 'Que sale mejor en el tipo de informe que tiene un 98% que en el que tiene un 96%.',
                  en: 'That it comes out better in the type of report with 98% than in the one with 96%.',
                },
                correct: false,
                why: {
                  es: 'El 98% puede venir del nombre y del peso. Si esos dos salen siempre bien, la dosis está en 94% ahí, y en el otro tipo los tres campos pueden estar en 96%.',
                  en: 'The 98% can come from the name and the weight. If those two are always right, the dose is at 94% there, while in the other type all three fields can be at 96%.',
                },
              },
              {
                id: 'too-few',
                text: {
                  es: 'Nada todavía, porque 600 valores comprobados por tipo son pocos para medir.',
                  en: 'Nothing yet, because 600 checked values per type are too few to measure with.',
                },
                correct: false,
                why: {
                  es: 'La cantidad alcanza: hay 200 dosis comprobadas en cada tipo. Lo que falta es contarlas aparte, y para eso no hay que comprobar ninguna más.',
                  en: 'The amount is enough: 200 doses have been checked in each type. What is missing is counting them separately, and that takes no further checking.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'known-answers',
      title: {
        es: 'Compare la confianza con respuestas comprobadas',
        en: 'Compare the confidence with checked answers',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Junto a cada valor, el esquema de la oficina pide una confianza por campo (field-level confidence). Con un solo número para todo el formulario, la persona tendría que releerlo entero para hallar el dato dudoso. Así leyó Claude el formulario de una vecina de Peñas Altas que nació en 1978. Mire la confianza del apellido y la del año.',
            en: 'Next to each value, the office’s schema asks for a field-level confidence (confianza por campo). With a single number for the whole form, the reviewer would have to reread all of it to find the value in doubt. This is how Claude read the form of a woman from Peñas Altas who was born in 1978. Look at the confidence of the surname and of the year.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'Una confianza para cada campo, de 0 a 1',
            en: 'One confidence score for each field, from 0 to 1',
          },
          code: {
            es: `{
  "form_id": "PA-0417",
  "form_type": "cursive",
  "fields": {
    "village": {
      "value": "Peñas Altas",
      "confidence": 0.98
    },
    "surname": {
      "value": "Arrieta",
      "confidence": 0.71
    },
    "birth_year": {
      "value": 1918,
      "confidence": 0.84
    }
  }
}`,
            en: `{
  "form_id": "PA-0417",
  "form_type": "cursive",
  "fields": {
    "village": {
      "value": "Peñas Altas",
      "confidence": 0.98
    },
    "surname": {
      "value": "Arrieta",
      "confidence": 0.71
    },
    "birth_year": {
      "value": 1918,
      "confidence": 0.84
    }
  }
}`,
          },
          highlight: [11, 15],
        },
        {
          kind: 'text',
          body: {
            es: 'Con el umbral en 80%, el apellido fue a una persona. El año tenía 84% y pasó solo, equivocado. Ese 84% es un número que escribe el modelo, y nada asegura que acierte 84 de cada 100 veces. En un estudio de 2023, la confianza que los modelos declaran con palabras tendía a ser demasiado alta.[^paper-xiong-uncertainty]',
            en: 'With the threshold at 80%, the surname went to a person. The year had 84% and passed on its own, wrong. That 84% is a number the model writes, and nothing guarantees that it is right 84 times out of 100. In a 2023 study, the confidence that models state in words tended to be too high.[^paper-xiong-uncertainty]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Sin comprobar, ese número no sirve para decidir si el asistente de un chat pasa un caso a una persona.[^ccar-f-guide] Con los formularios sí sirve, porque Estela pudo compararlo con un [[labeled-set|conjunto etiquetado]] (labeled validation set): campos cuya respuesta correcta ya comprobó una persona. Son los 50 de cada tipo del laboratorio. Los agrupó por confianza y contó los aciertos de cada grupo.',
            en: 'Unchecked, that number is no use for deciding whether a chat assistant hands a case to a person.[^ccar-f-guide] With the forms it does help, because Estela could compare it with a [[labeled-set|labeled validation set]] (conjunto etiquetado): fields whose right answer a person has already checked. They are the 50 of each type in the lab. She grouped them by confidence and counted how many were right in each group.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'La misma confianza, con aciertos distintos',
            en: 'The same confidence, with different accuracy',
          },
          columns: [
            { es: 'Confianza', en: 'Confidence' },
            { es: 'Computadora', en: 'Typed' },
            { es: 'Letra cursiva', en: 'Cursive' },
          ],
          rows: [
            [
              { es: '95% a 100%', en: '95% to 100%' },
              { es: '17 bien de 17', en: '17 right of 17' },
              { es: '10 bien de 10', en: '10 right of 10' },
            ],
            [
              { es: '90% a 94%', en: '90% to 94%' },
              { es: '13 bien de 13', en: '13 right of 13' },
              { es: '6 bien de 8', en: '6 right of 8' },
            ],
            [
              { es: '85% a 89%', en: '85% to 89%' },
              { es: '8 bien de 8', en: '8 right of 8' },
              { es: '4 bien de 7', en: '4 right of 7' },
            ],
            [
              { es: '80% a 84%', en: '80% to 84%' },
              { es: '5 bien de 5', en: '5 right of 5' },
              { es: '3 bien de 6', en: '3 right of 6' },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Una confianza está [[calibrated|calibrada]] (calibrated) cuando cumple lo que dice: de los campos con 80%, unos 80 de cada 100 están bien.[^paper-sklearn-calibration] En cursiva promete más de lo que acierta. De esas cuentas sale cada umbral, y la guía llama a eso calibrar los umbrales de revisión (calibrating review thresholds).[^ccar-f-guide]',
            en: 'A confidence score is [[calibrated|calibrated]] (calibrada) when the number matches what happens: of the fields at 80%, about 80 in every 100 are right.[^paper-sklearn-calibration] In cursive it promises more than it delivers. Each threshold comes from those counts, and the guide calls that calibrating review thresholds (calibrar los umbrales de revisión).[^ccar-f-guide]',
          },
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'No calibre con los ejemplos del prompt',
            en: 'Don’t calibrate with the examples in the prompt',
          },
          body: {
            es: 'Si un formulario ya está en el prompt como ejemplo, acertar con él no dice cómo irá con uno nuevo, y el umbral saldrá demasiado optimista. Se calibra con datos que el sistema no ha usado.[^paper-sklearn-calibration] Elija otros formularios al azar, de cada tipo y con confianza alta y baja.',
            en: 'If a form is already in the prompt as an example, getting it right doesn’t tell you how a new one will go, and the threshold will come out too optimistic. Calibration uses data the system hasn’t used.[^paper-sklearn-calibration] Pick other forms at random, from every type and with high and low confidence.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-titles-and-years',
            type: 'single',
            objective: 'calibrate-thresholds',
            prompt: {
              es: 'La biblioteca Anaquel usa Claude para pasar fichas antiguas a su catálogo, con una confianza por campo. Las bibliotecarias compararon 300 fichas con sus respuestas correctas. De los títulos con una confianza cercana a 90%, estaban bien 9 de cada 10. De los años con esa misma confianza, 6 de cada 10. ¿Qué muestra la comparación?',
              en: 'The Anaquel library uses Claude to move old index cards into its catalog, with a confidence score per field. The librarians compared 300 cards with their right answers. Of the titles with a confidence near 90%, 9 in 10 were right. Of the years with that same confidence, 6 in 10. What does the comparison show?',
            },
            options: [
              {
                id: 'both-calibrated',
                text: {
                  es: 'La confianza está calibrada en los dos campos, porque el número es el mismo.',
                  en: 'The confidence is calibrated for both fields, because the number is the same.',
                },
                correct: false,
                why: {
                  es: 'El mismo número puede significar cosas distintas en cada campo. Está calibrada cuando coincide con los aciertos, y en los años no coincide.',
                  en: 'The same number can mean different things in each field. It is calibrated when it matches the accuracy, and for the years it doesn’t.',
                },
              },
              {
                id: 'lower-for-years',
                text: {
                  es: 'Los años necesitan un umbral más bajo que los títulos, porque aciertan menos.',
                  en: 'The years need a lower threshold than the titles, because they are right less often.',
                },
                correct: false,
                why: {
                  es: 'Un umbral más bajo dejaría pasar solos aún más años equivocados. Si un campo falla más con la misma confianza, su umbral sube.',
                  en: 'A lower threshold would let even more wrong years pass on their own. If a field fails more at the same confidence, its threshold goes up.',
                },
              },
              {
                id: 'useless-number',
                text: {
                  es: 'La confianza no sirve en ninguno de los campos, porque en los dos hay errores.',
                  en: 'The confidence is no use for either field, because there are errors in both.',
                },
                correct: false,
                why: {
                  es: 'Una confianza de 90% ya anuncia un error de cada diez, y en los títulos ocurrió justo eso. Con esa cuenta se puede decidir qué pasa y qué se revisa.',
                  en: 'A 90% confidence already announces one error in ten, and that is what happened with the titles. With that count you can decide what passes and what gets reviewed.',
                },
              },
              {
                id: 'too-high-for-years',
                text: {
                  es: 'La confianza está calibrada en los títulos, y en los años es demasiado alta.',
                  en: 'The confidence is calibrated for the titles, and it is too high for the years.',
                },
                correct: true,
                why: {
                  es: 'En los títulos promete un 90% y lo cumple. En los años promete 90 y acierta 60, así que ese campo necesita un umbral más exigente, puesto con estas mismas cuentas.',
                  en: 'For the titles it promises 90% and delivers it. For the years it promises 90 and delivers 60, so that field needs a stricter threshold, set from these same counts.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'what-goes-to-a-person',
      title: {
        es: 'Las horas de revisión van a lo dudoso',
        en: 'Review hours go to what is in doubt',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Para poner sus umbrales, Estela miró los campos comprobados desde la confianza más alta y bajó hasta donde aparecen los errores. La cursiva quedó en 95%. La letra de molde, que tiene errores justo debajo de 80%, quedó en 80%. Los de computadora tampoco tienen errores entre 75% y 79%, y quedaron en 75%. Compare ese plan con usar un solo umbral para todos.',
            en: 'To set her thresholds, Estela looked at the checked fields from the highest confidence down, to where the errors begin. Cursive ended up at 95%. Block letters, which have errors just below 80%, ended up at 80%. Typed forms have no errors between 75% and 79% either, and ended up at 75%. Compare that plan with a single threshold for all.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Tres planes del laboratorio, con 17 horas disponibles',
            en: 'Three plans from the lab, with 17 hours available',
          },
          columns: [
            { es: 'Umbral', en: 'Threshold' },
            { es: 'Horas', en: 'Hours' },
            {
              es: 'Campos en cursiva que pasan solos',
              en: 'Cursive fields that pass on their own',
            },
          ],
          rows: [
            [
              { es: '80% para todos', en: '80% for all' },
              { es: '16.6', en: '16.6' },
              {
                es: '124, y unos 32 están mal',
                en: '124, and about 32 are wrong',
              },
            ],
            [
              { es: '95% para todos', en: '95% for all' },
              { es: '67.7', en: '67.7' },
              {
                es: '40, sin errores en la muestra',
                en: '40, with no errors in the sample',
              },
            ],
            [
              {
                es: '75% computadora, 80% molde, 95% cursiva',
                en: '75% typed, 80% block letters, 95% cursive',
              },
              { es: '12.7', en: '12.7' },
              {
                es: '40, sin errores en la muestra',
                en: '40, with no errors in the sample',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Con 95% para todos, la mayoría de las horas se va en formularios de computadora que casi siempre están bien. Al bajar ahí el umbral, esas horas quedan libres para la cursiva. La guía del examen pide enviar a una persona lo que tiene confianza baja y dar prioridad a lo más dudoso, porque la capacidad de quienes revisan es limitada (limited reviewer capacity).[^ccar-f-guide]',
            en: 'With 95% for all, most of the hours go to typed forms that are almost always right. Lowering the threshold there frees those hours for the cursive forms. The exam guide asks you to send low confidence to a person and put what is most in doubt first, because reviewer capacity is limited (capacidad de revisión limitada).[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'A veces ningún umbral sirve. Si los campos equivocados tienen la misma confianza que los correctos, subir el umbral detiene unos y otros por igual. Ese campo va entero a una persona hasta que mejore la lectura.',
            en: 'Sometimes no threshold works. If the wrong fields have the same confidence as the right ones, raising the threshold stops both alike. That whole field goes to a person until the reading improves.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'También hay documentos que dicen dos cosas. En este formulario, la persona escribió que nació en 1948 y que tiene 38 años. Claude leyó bien los dos datos, y por eso la confianza es alta. Mire el campo que avisa del problema.',
            en: 'There are also documents that say two things. On this form, the person wrote that they were born in 1948 and that they are 38. Claude read both values right, which is why the confidence is high. Look at the field that flags the problem.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'Una lectura segura de un papel que se contradice',
            en: 'A confident reading of a paper that contradicts itself',
          },
          code: {
            es: `{
  "form_id": "VB-1132",
  "form_type": "block_letters",
  "fields": {
    "birth_year": {
      "value": 1948,
      "confidence": 0.97
    },
    "age": {
      "value": 38,
      "confidence": 0.97
    }
  },
  "conflict_detected": true
}`,
            en: `{
  "form_id": "VB-1132",
  "form_type": "block_letters",
  "fields": {
    "birth_year": {
      "value": 1948,
      "confidence": 0.97
    },
    "age": {
      "value": 38,
      "confidence": 0.97
    }
  },
  "conflict_detected": true
}`,
          },
          highlight: [7, 11, 14],
        },
        {
          kind: 'text',
          body: {
            es: 'La guía también manda a una persona los documentos ambiguos o que se contradicen (ambiguous or contradictory source documents).[^ccar-f-guide] Aquí alguien tiene que llamar a la casa y preguntar. Con esa regla, las horas de Estela se reparten en este orden.',
            en: 'The guide also sends ambiguous or contradictory source documents to a person.[^ccar-f-guide] Here somebody has to call the household and ask. With that rule, Estela’s hours are shared out in this order.',
          },
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              es: 'Los documentos ambiguos o que se contradicen, con cualquier confianza.',
              en: 'Documents that are ambiguous or contradict themselves, whatever the confidence.',
            },
            {
              es: 'Los campos por debajo del umbral calibrado de su tipo.',
              en: 'Fields below the calibrated threshold of their type.',
            },
            {
              es: 'Una muestra de lo que pasa solo, con una hora reservada cada semana.',
              en: 'A sample of what passes on its own, with one hour set aside every week.',
            },
          ],
        },
      ],
    },
    {
      id: 'check-what-passes',
      title: {
        es: 'Siga comprobando lo que pasa solo',
        en: 'Keep checking what passes on its own',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'En noviembre, una oficina de la costa cambió de impresora. Los 8 salían con un trazo cortado, y Claude los leía como 3 con 96% de confianza. Todos esos campos pasaban solos. Quienes revisan no podían verlos, porque a su mesa llega la confianza baja.',
            en: 'In November, an office on the coast changed printers. Each 8 came out with a broken stroke, and Claude read it as a 3 with 96% confidence. All of those fields passed on their own. The reviewers couldn’t see them, because what reaches their desk is low confidence.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Los encontró la muestra de los viernes: 30 campos de cada tipo, al azar, entre los que pasaron solos esa semana. Es un [[stratified-sampling|muestreo estratificado]] (stratified random sampling). Todo se divide en grupos que no se cruzan, y dentro de cada uno se elige al azar.[^paper-epa-sampling] En el laboratorio usted hizo lo mismo al pasar a «50 de cada tipo».',
            en: 'The Friday sample found them: 30 fields of each type, at random, from those that passed on their own that week. This is [[stratified-sampling|stratified random sampling]] (muestreo estratificado). Everything is divided into groups that don’t overlap, and the choice is random within each one.[^paper-epa-sampling] In the lab you did the same when you switched to “50 of each type”.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Elegir 90 campos al azar de todo lo que pasó costaría igual, pero a la cursiva le tocaría uno o ninguno. Dividir primero en grupos puede asegurar que los poco frecuentes aparezcan en la muestra.[^paper-epa-sampling] Para eso, ponga un mínimo por tipo de documento, y también por campo cuando alguno falle más.',
            en: 'Picking 90 fields at random from everything that passed would cost the same, but cursive would get one or none. Dividing into groups first can make sure that the rare ones appear in the sample.[^paper-epa-sampling] For that, set a minimum per document type, and per field too when one of them fails more.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La muestra sirve para dos cosas: medir cada semana la tasa de errores (error rate) de lo que pasa con confianza alta y descubrir errores nuevos (novel error patterns).[^ccar-f-guide] Aquel viernes, 3 de los 30 campos de computadora estaban mal, y los tres tenían un 8. Estela mandó a revisión los formularios de esa oficina hasta que arreglaron la impresora.',
            en: 'The sample does two things: every week it measures the error rate (tasa de errores) of what passes with high confidence, and it uncovers novel error patterns (errores nuevos).[^ccar-f-guide] That Friday, 3 of the 30 typed fields were wrong, and all three had an 8. Estela sent that office’s forms to review until the printer was fixed.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Una muestra sin errores no asegura que no haya ninguno. El umbral de la cursiva salió de solo 10 campos con 95% o más. Los 10 estaban bien, pero son pocos para estar seguros. Por eso el control sigue cada viernes.',
            en: 'A sample with no errors doesn’t guarantee that there are none. The cursive threshold came from only 10 fields at 95% or more. All 10 were right, but that is too few to be sure. So the check goes on every Friday.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Qué hacer según lo que se ve',
            en: 'What to do for each sign',
          },
          columns: [
            { es: 'Lo que se ve', en: 'What you see' },
            { es: 'Qué hacer', en: 'What to do' },
          ],
          rows: [
            [
              {
                es: 'El promedio es alto y las quejas vienen de un solo sitio',
                en: 'The average is high and complaints come from one place',
              },
              {
                es: 'Medir cada campo en cada tipo de documento',
                en: 'Measure each field in each document type',
              },
            ],
            [
              {
                es: 'La misma confianza acierta en un tipo y falla en otro',
                en: 'The same confidence is right in one type and wrong in another',
              },
              {
                es: 'Poner un umbral para cada uno, con un conjunto etiquetado',
                en: 'Set a threshold for each, with a labeled set',
              },
            ],
            [
              {
                es: 'La revisión no da abasto y casi todo lo que ve está bien',
                en: 'Reviewers can’t keep up and nearly all they see is right',
              },
              {
                es: 'Bajar el umbral donde casi no hay errores',
                en: 'Lower the threshold where there are almost no errors',
              },
            ],
            [
              {
                es: 'Los errores tienen la misma confianza que los aciertos',
                en: 'The errors have the same confidence as the right answers',
              },
              {
                es: 'Enviar ese campo entero a una persona',
                en: 'Send that whole field to a person',
              },
            ],
            [
              {
                es: 'El documento dice dos cosas distintas',
                en: 'The document says two different things',
              },
              {
                es: 'Marcarlo y enviarlo a una persona, aunque la confianza sea alta',
                en: 'Flag it and send it to a person, even if the confidence is high',
              },
            ],
            [
              {
                es: 'Un error nuevo llega con confianza alta',
                en: 'A new error arrives with high confidence',
              },
              {
                es: 'Encontrarlo con la muestra estratificada de cada semana',
                en: 'Find it with the weekly stratified sample',
              },
            ],
          ],
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'Un 97% general puede esconder un tipo de documento o un campo que sale mal, sobre todo si tiene pocos casos.',
      en: 'An overall 97% can hide a document type or a field that comes out wrong, especially if it has few cases.',
    },
    {
      es: 'Antes de reducir la revisión humana, mida la exactitud de cada campo en cada tipo de documento.',
      en: 'Before reducing human review, measure the accuracy of each field in each document type.',
    },
    {
      es: 'Pida una confianza por campo y compárela con un conjunto etiquetado. De ahí sale cada umbral.',
      en: 'Ask for a confidence score per field and compare it with a labeled validation set. Each threshold comes from there.',
    },
    {
      es: 'A una persona van la confianza baja y los documentos ambiguos o que se contradicen, aunque la confianza sea alta.',
      en: 'Low confidence goes to a person, and so do documents that are ambiguous or contradict themselves, even with high confidence.',
    },
    {
      es: 'Cada semana se comprueba una muestra estratificada de lo que pasa con confianza alta. Mide sus errores y encuentra los nuevos.',
      en: 'Every week, check a stratified sample of what passes with high confidence. It measures its errors and finds new ones.',
    },
  ],
  terms: [
    {
      id: 'field-confidence',
      term: { es: 'confianza por campo', en: 'field-level confidence' },
      definition: {
        es: 'Número que el modelo escribe junto a cada dato que extrae, para decir qué tan seguro está. No es una probabilidad hasta que se compara con respuestas comprobadas.',
        en: 'A number the model writes next to each value it extracts, to say how sure it is. It isn’t a probability until it is compared with checked answers.',
      },
    },
    {
      id: 'threshold',
      term: { es: 'umbral de confianza', en: 'confidence threshold' },
      definition: {
        es: 'Punto de corte. Lo que queda por debajo va a una persona, y lo que llega a él pasa sin revisión.',
        en: 'The cutoff point. What falls below it goes to a person, and what reaches it passes without review.',
      },
    },
    {
      id: 'segment',
      term: { es: 'segmento', en: 'segment' },
      definition: {
        es: 'Parte de los datos que se mide por separado, como un tipo de documento, un campo o un campo dentro de un tipo.',
        en: 'A part of the data that is measured on its own, such as a document type, a field, or one field within one type.',
      },
    },
    {
      id: 'labeled-set',
      term: { es: 'conjunto etiquetado', en: 'labeled validation set' },
      definition: {
        es: 'Ejemplos cuya respuesta correcta ya comprobó una persona. Sirven para medir aciertos y poner umbrales.',
        en: 'Examples whose right answer a person has already checked. They are used to measure accuracy and set thresholds.',
      },
    },
    {
      id: 'calibrated',
      term: { es: 'confianza calibrada', en: 'calibrated confidence' },
      definition: {
        es: 'Confianza que coincide con los aciertos: de los datos con 80%, unos 80 de cada 100 están bien.',
        en: 'Confidence that matches the accuracy: of the values at 80%, about 80 in every 100 are right.',
      },
    },
    {
      id: 'stratified-sampling',
      term: { es: 'muestreo estratificado', en: 'stratified random sampling' },
      definition: {
        es: 'Dividir los datos en grupos que no se cruzan, como los tipos de documento, y elegir al azar dentro de cada uno.',
        en: 'Dividing the data into groups that don’t overlap, such as document types, and choosing at random within each one.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-farmers-labels',
      type: 'single',
      objective: 'see-past-the-average',
      prompt: {
        es: 'El banco de semillas Quillay usó Claude para leer 5,000 etiquetas: 4,900 impresas y 100 escritas a mano por agricultores. Al comprobarlas todas, el 98% estaba bien. Una investigadora dice que casi todas las escritas a mano salieron mal. El equipo responde que con un 98% eso no puede ser. ¿Quién razona bien?',
        en: 'The seed bank Quillay used Claude to read 5,000 labels: 4,900 printed and 100 handwritten by farmers. When all of them were checked, 98% were right. A researcher says that nearly all the handwritten ones came out wrong. The team answers that with 98% that can’t be. Whose reasoning holds?',
      },
      hint: {
        es: 'Calcule cuántas etiquetas son el 2% de 5,000.',
        en: 'Work out how many labels are 2% of 5,000.',
      },
      options: [
        {
          id: 'team-no-group-far',
          text: {
            es: 'El equipo: con un 98% general, ningún grupo puede quedar muy lejos de ese número.',
            en: 'The team: with 98% overall, no group can be very far from that number.',
          },
          correct: false,
          why: {
            es: 'El promedio no pone un mínimo a cada grupo. Uno que tiene 100 de 5,000 etiquetas puede estar en 5% y mover el total menos de dos puntos.',
            en: 'The average doesn’t set a floor for each group. One with 100 of 5,000 labels can be at 5% and move the total by less than two points.',
          },
        },
        {
          id: 'researcher-small-group',
          text: {
            es: 'La investigadora: las escritas a mano pesan tan poco que pueden fallar casi todas.',
            en: 'The researcher: the handwritten ones weigh so little that nearly all of them can fail.',
          },
          correct: true,
          why: {
            es: 'El 2% de 5,000 son 100 etiquetas, tantas como las escritas a mano. Si las impresas están bien, el total es 98% aunque falle el otro grupo entero.',
            en: 'Two percent of 5,000 is 100 labels, as many as the handwritten ones. If the printed ones are right, the total is 98% even if the whole other group fails.',
          },
        },
        {
          id: 'team-would-drop',
          text: {
            es: 'El equipo: si fallaran casi todas, el total habría bajado hasta cerca del 50%.',
            en: 'The team: if nearly all of them failed, the total would have dropped to about 50%.',
          },
          correct: false,
          why: {
            es: 'Eso pasaría si cada grupo tuviera la mitad de las etiquetas. Aquí uno tiene 4,900 y el otro 100, y el total sigue al grande.',
            en: 'That would happen if each group had half of the labels. Here one has 4,900 and the other 100, and the total follows the big one.',
          },
        },
        {
          id: 'nobody-yet',
          text: {
            es: 'Nadie todavía: hace falta repetir la medición con las etiquetas de otro mes.',
            en: 'Nobody yet: the measurement has to be repeated with another month’s labels.',
          },
          correct: false,
          why: {
            es: 'Las 5,000 ya están comprobadas. Basta con separarlas en dos grupos y contar los aciertos de cada uno.',
            en: 'All 5,000 have already been checked. It is enough to split them into two groups and count how many are right in each.',
          },
        },
      ],
    },
    {
      id: 'practice-workshop-sheets',
      type: 'single',
      objective: 'measure-before-automating',
      prompt: {
        es: 'La cooperativa de buses Tresríos comprobó 200 valores de cada campo que lee Claude. En los boletos, la fecha sale bien el 99% de las veces y el monto, el 98%. En las hojas de taller, la fecha sale bien el 97% y el kilometraje, el 71%. El total es 97%, porque casi todo son boletos. Quiere revisar lo menos posible, con al menos un 95% de aciertos en cada campo que pase solo. ¿Qué puede dejar de revisar?',
        en: 'The bus cooperative Tresríos checked 200 values of each field that Claude reads. On tickets, the date is right 99% of the time and the amount 98%. On workshop sheets, the date is right 97% of the time and the mileage 71%. The total is 97%, because nearly everything is tickets. It wants to review as little as possible, with at least 95% right in every field that passes on its own. What can it stop reviewing?',
      },
      hint: {
        es: 'Compare cada campo con la meta, sin mirar el total.',
        en: 'Compare each field with the goal, without looking at the total.',
      },
      options: [
        {
          id: 'all-four',
          text: {
            es: 'Los dos campos de los boletos y los dos campos de las hojas de taller.',
            en: 'Both fields on the tickets and both fields on the workshop sheets.',
          },
          correct: false,
          why: {
            es: 'El kilometraje pasaría solo con 29 errores de cada 100. El total de 97% cumple la meta gracias a los boletos, y la meta es para cada campo.',
            en: 'The mileage would pass on its own with 29 errors in every 100. The total of 97% meets the goal thanks to the tickets, and the goal is for each field.',
          },
        },
        {
          id: 'tickets-only',
          text: {
            es: 'Los dos campos de los boletos y ningún campo de las hojas de taller.',
            en: 'Both fields on the tickets and neither field on the workshop sheets.',
          },
          correct: false,
          why: {
            es: 'La fecha de las hojas de taller sale bien el 97% de las veces y ya cumple. Seguir revisándola gasta horas que hacen falta en el kilometraje.',
            en: 'The date on the workshop sheets is right 97% of the time and already qualifies. Reviewing it still would spend hours that the mileage needs.',
          },
        },
        {
          id: 'three-fields',
          text: {
            es: 'Los dos campos de los boletos y la fecha de las hojas de taller.',
            en: 'Both fields on the tickets and the date on the workshop sheets.',
          },
          correct: true,
          why: {
            es: 'Esos tres campos pasan del 95%, cada uno en su tipo de documento. El kilometraje, con 71%, sigue con una persona.',
            en: 'Those three fields are above 95%, each in its own document type. The mileage, at 71%, stays with a person.',
          },
        },
        {
          id: 'none-yet',
          text: {
            es: 'Ningún campo por ahora, hasta que el kilometraje llegue al 95%.',
            en: 'No field for now, until the mileage reaches 95%.',
          },
          correct: false,
          why: {
            es: 'El kilometraje no cambia los aciertos de los otros tres. Esperarlo mantendría ocupada a la gente con datos que ya salen bien.',
            en: 'The mileage doesn’t change how often the other three are right. Waiting for it would keep people busy with data that already comes out right.',
          },
        },
      ],
    },
    {
      id: 'practice-which-receipts',
      type: 'single',
      objective: 'calibrate-thresholds',
      prompt: {
        es: 'La fundación Albor registra donaciones a partir de recibos escritos a mano. Claude da una confianza a cada campo, y el equipo quiere poner con datos el umbral de cada uno. Tiene cuatro grupos de recibos. ¿Con cuál conviene hacerlo?',
        en: 'The Albor foundation records donations from handwritten receipts. Claude gives each field a confidence score, and the team wants to set each field’s threshold from data. It has four groups of receipts. Which one should it use?',
      },
      hint: {
        es: 'Piense qué grupo muestra dónde empiezan los errores en recibos nuevos.',
        en: 'Think about which group shows where errors begin on new receipts.',
      },
      options: [
        {
          id: 'prompt-examples',
          text: {
            es: '40 que están en el prompt como ejemplos, con su respuesta correcta al lado.',
            en: '40 that are in the prompt as examples, with the right answer beside them.',
          },
          correct: false,
          why: {
            es: 'Acertar con un recibo que ya está resuelto en el prompt no dice cómo irá con uno nuevo. El umbral saldría demasiado optimista.',
            en: 'Getting a receipt right when it is already solved in the prompt doesn’t tell you how a new one will go. The threshold would come out too optimistic.',
          },
        },
        {
          id: 'highest-confidence',
          text: {
            es: '400 con la confianza más alta del mes, que dos personas ya comprobaron.',
            en: '400 with the highest confidence of the month, already checked by two people.',
          },
          correct: false,
          why: {
            es: 'Muestran solo la parte donde Claude está más seguro. Faltaría ver a partir de qué confianza empiezan los errores, que es el dato que fija el umbral.',
            en: 'They show only the part where Claude is most sure. You would still need to see at what confidence the errors begin, and that is what sets the threshold.',
          },
        },
        {
          id: 'second-reading',
          text: {
            es: '4,000 del último mes, comparados con una segunda lectura hecha por Claude.',
            en: '4,000 from last month, compared with a second reading done by Claude.',
          },
          correct: false,
          why: {
            es: 'Dos lecturas del mismo modelo pueden coincidir en el mismo error. Para contar aciertos hace falta una respuesta que haya comprobado una persona.',
            en: 'Two readings by the same model can agree on the same mistake. To count right answers you need one that a person has checked.',
          },
        },
        {
          id: 'random-checked',
          text: {
            es: '400 elegidos al azar fuera del prompt, que dos personas ya comprobaron.',
            en: '400 picked at random from outside the prompt, already checked by two people.',
          },
          correct: true,
          why: {
            es: 'Son nuevos para el sistema, tienen respuesta comprobada y traen confianzas altas y bajas. Con eso se cuentan los aciertos de cada nivel y se ve dónde cortar.',
            en: 'They are new to the system, have checked answers, and come with high and low confidence. That lets you count how many are right at each level and see where to cut.',
          },
        },
      ],
    },
    {
      id: 'practice-farm-names',
      type: 'single',
      objective: 'route-scarce-review',
      prompt: {
        es: 'La aseguradora agrícola Surcos revisa a mano todo campo con menos de 85% de confianza. Son 900 al día, y su equipo alcanza a ver 300. De los 900, 650 son nombres de finca con confianza de 70% a 84%, y en una comprobación el 99% de ellos estaba bien. El resto son hectáreas y montos, con muchos errores en esos mismos niveles. ¿Qué conviene cambiar?',
        en: 'The farm insurer Surcos reviews by hand every field with a confidence below 85%. That makes 900 a day, and its team can get through 300. Of the 900, 650 are farm names with a confidence of 70% to 84%, and in a check 99% of them were right. The rest are areas and amounts, with many errors at those same levels. What should change?',
      },
      hint: {
        es: 'Busque en qué campo se van las horas sin encontrar errores.',
        en: 'Look for the field that takes up the hours without turning up errors.',
      },
      options: [
        {
          id: 'lower-one',
          text: {
            es: 'Bajar a 70% el umbral del nombre de la finca y dejar el de los otros campos.',
            en: 'Lower the threshold for the farm name to 70% and leave the one for the other fields.',
          },
          correct: true,
          why: {
            es: 'El nombre de la finca ocupa 650 revisiones al día y casi nunca está mal. Sin él quedan 250, que caben en el día y son las que traen los errores.',
            en: 'The farm name takes up 650 reviews a day and is almost never wrong. Without it 250 are left, which fit in the day and are the ones with the errors.',
          },
        },
        {
          id: 'lower-all',
          text: {
            es: 'Bajar a 70% el umbral de todos los campos para que la revisión quepa en el día.',
            en: 'Lower the threshold for every field to 70% so that the review fits in the day.',
          },
          correct: false,
          why: {
            es: 'También pasarían solos las hectáreas y los montos, que fallan mucho entre 70% y 84%. La cola se vaciaría a cambio de guardar errores.',
            en: 'Areas and amounts would pass on their own too, and they often fail between 70% and 84%. The queue would empty at the price of saving errors.',
          },
        },
        {
          id: 'first-come',
          text: {
            es: 'Revisar los primeros 300 campos que lleguen cada día y dejar pasar los demás.',
            en: 'Review the first 300 fields that arrive each day and let the others pass.',
          },
          correct: false,
          why: {
            es: 'El orden de llegada no dice qué campo está mal. La mayoría de esos 300 serían nombres de finca correctos, mientras pasan montos equivocados.',
            en: 'The order of arrival doesn’t say which field is wrong. Most of those 300 would be farm names that are right, while wrong amounts go through.',
          },
        },
        {
          id: 'ask-for-more',
          text: {
            es: 'Pedir en el prompt que Claude dé más confianza a los nombres de finca que lee.',
            en: 'Tell Claude in the prompt to give the farm names it reads a higher confidence.',
          },
          correct: false,
          why: {
            es: 'Los números nuevos ya no tendrían detrás ninguna comprobación, y habría que hacer otra. La que ya tienen basta para mover el umbral de ese campo.',
            en: 'The new numbers would have no check behind them, and another one would be needed. The check they already have is enough to move that field’s threshold.',
          },
        },
      ],
    },
    {
      id: 'practice-no-new-errors',
      type: 'single',
      objective: 'sample-what-passes',
      prompt: {
        es: 'La empresa de mudanzas Cargamar lee con Claude los inventarios de sus clientes. Los campos con confianza baja van a Fabio, y los demás pasan solos. En dos meses, Fabio no ha visto ningún tipo de error nuevo, y la gerencia concluye que no los hay. ¿Qué falla en esa conclusión?',
        en: 'The moving company Cargamar uses Claude to read its customers’ inventories. Fields with low confidence go to Fabio, and the rest pass on their own. In two months Fabio hasn’t seen any new kind of error, and management concludes that there are none. What is wrong with that conclusion?',
      },
      hint: {
        es: 'Piense qué campos no llegan nunca a la mesa de Fabio.',
        en: 'Think about which fields never reach Fabio’s desk.',
      },
      options: [
        {
          id: 'too-short',
          text: {
            es: 'Dos meses son pocos, y con seis de la misma revisión aparecerían los errores nuevos.',
            en: 'Two months is too short, and six of the same review would turn up the new errors.',
          },
          correct: false,
          why: {
            es: 'En seis meses Fabio vería los mismos campos, los de confianza baja. Lo que pasa solo seguiría sin que nadie lo mirara.',
            en: 'In six months Fabio would see the same fields, the ones with low confidence. What passes on its own would still go unseen.',
          },
        },
        {
          id: 'one-person',
          text: {
            es: 'Fabio revisa sin ayuda, y otra persona en su mesa vería los errores que se le escapan.',
            en: 'Fabio reviews alone, and another person at his desk would see the errors he misses.',
          },
          correct: false,
          why: {
            es: 'Dos personas mirarían la misma cola. Ayuda si Fabio se equivoca al revisar, y aquí el hueco está en los campos que no le llegan.',
            en: 'Two people would look at the same queue. That helps if Fabio makes mistakes, and here the gap is in the fields that never reach him.',
          },
        },
        {
          id: 'high-confidence-unseen',
          text: {
            es: 'Fabio ve solo la confianza baja, y un error nuevo puede llegar con confianza alta.',
            en: 'Fabio sees only low confidence, and a new error can arrive with high confidence.',
          },
          correct: true,
          why: {
            es: 'Nadie comprueba los campos que pasan solos, así que nadie sabe cuántos están mal. Una muestra al azar de esos campos, por tipo de inventario, lo mostraría.',
            en: 'Nobody checks the fields that pass on their own, so nobody knows how many are wrong. A random sample of them, by type of inventory, would show it.',
          },
        },
        {
          id: 'loose-fields',
          text: {
            es: 'Fabio mira campos sueltos, y un error nuevo se ve solo con el inventario completo.',
            en: 'Fabio looks at single fields, and a new error shows only in the complete inventory.',
          },
          correct: false,
          why: {
            es: 'Muchos errores nuevos se ven en un solo campo, como una cantidad mal leída. Aunque le dieran inventarios completos, serían los de confianza baja.',
            en: 'Many new errors show in a single field, such as a misread quantity. Even with complete inventories, he would get the ones with low confidence.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-prompt-and-faxes',
      type: 'single',
      objective: 'see-past-the-average',
      prompt: {
        es: 'La embotelladora Lira lee con Claude 9,000 pedidos web y 1,000 pedidos por fax al mes. Con un prompt nuevo, el total de aciertos subió de 94% a 97%. La web pasó de 95% a 99%, y los faxes, de 85% a 79%. El programa sabe por qué canal llegó cada pedido. Quiere la menor cantidad posible de errores en cada canal. ¿Qué conviene hacer?',
        en: 'The bottling company Lira uses Claude to read 9,000 web orders and 1,000 fax orders a month. With a new prompt, the total accuracy went up from 94% to 97%. The web went from 95% to 99%, and the faxes from 85% to 79%. The program knows which channel each order came through. The company wants as few errors as possible in each channel. What should it do?',
      },
      options: [
        {
          id: 'new-for-both',
          text: {
            es: 'Usar el prompt nuevo en los dos canales, porque el total subió tres puntos.',
            en: 'Use the new prompt for both channels, because the total went up three points.',
          },
          correct: false,
          why: {
            es: 'El total sigue a la web, que tiene nueve de cada diez pedidos. Con este cambio, 60 faxes más al mes quedarían mal leídos.',
            en: 'The total follows the web, which has nine out of ten orders. With this change, 60 more faxes a month would be read wrong.',
          },
        },
        {
          id: 'old-for-both',
          text: {
            es: 'Volver al prompt anterior en los dos canales, porque los faxes empeoraron.',
            en: 'Go back to the old prompt for both channels, because the faxes got worse.',
          },
          correct: false,
          why: {
            es: 'Los faxes volverían a 85%, y la web perdería la mejora: 360 pedidos más al mes con errores. El programa puede tratar cada canal por separado.',
            en: 'The faxes would go back to 85%, and the web would lose its gain: 360 more orders a month with errors. The program can treat each channel separately.',
          },
        },
        {
          id: 'one-for-each',
          text: {
            es: 'Usar el prompt nuevo en los pedidos web, y dejar el anterior para los faxes.',
            en: 'Use the new prompt for the web orders, and keep the old one for the faxes.',
          },
          correct: true,
          why: {
            es: 'Así cada canal se queda con el prompt que mejor lo lee, 99% en la web y 85% en los faxes. El total de 97% escondía que uno de los dos había empeorado.',
            en: 'Each channel then keeps the prompt that reads it best, 99% for the web and 85% for the faxes. The total of 97% hid that one of them had gotten worse.',
          },
        },
        {
          id: 'new-and-wait',
          text: {
            es: 'Usar el prompt nuevo en los dos canales, y seguir el total otros tres meses.',
            en: 'Use the new prompt for both channels, and follow the total for three more months.',
          },
          correct: false,
          why: {
            es: 'El total podría quedarse en 97% los tres meses con los faxes en 79%. Los datos por canal ya muestran el problema.',
            en: 'The total could stay at 97% for all three months with the faxes at 79%. The figures by channel already show the problem.',
          },
        },
      ],
    },
    {
      id: 'quiz-paper-phones',
      type: 'single',
      objective: 'measure-before-automating',
      prompt: {
        es: 'El conservatorio Semitono lee con Claude sus matrículas: el 90% llega por la web y el 10%, en papel. Su meta es un 95% de aciertos. Midió por tipo, y la web da 99% y el papel, 96%. Midió por campo, y los cuatro pasan de 97%. Aun así, muchos teléfonos de las matrículas en papel están mal. ¿Qué medición habría mostrado el problema?',
        en: 'The Semitono conservatory uses Claude to read its enrollment forms: 90% come through the web and 10% on paper. Its goal is 95% accuracy. It measured by type, and the web gives 99% and paper 96%. It measured by field, and all four are above 97%. Even so, many phone numbers on the paper forms are wrong. Which measurement would have shown the problem?',
      },
      options: [
        {
          id: 'cross-both',
          text: {
            es: 'Los aciertos de cada campo dentro de cada tipo de matrícula.',
            en: 'The accuracy of each field within each type of enrollment form.',
          },
          correct: true,
          why: {
            es: 'El fallo está en un cruce, el teléfono en papel. Si ahí acierta un 88% y los otros tres campos casi siempre salen bien, el papel da 96% y el teléfono en general apenas baja.',
            en: 'The failure is where two groups cross, the phone number on paper. If it is right 88% of the time there and the other three fields nearly always are, paper gives 96% and the phone number overall barely drops.',
          },
        },
        {
          id: 'twice-by-type',
          text: {
            es: 'Los aciertos de cada tipo de matrícula, con el doble de muestras.',
            en: 'The accuracy of each type of enrollment form, with twice the samples.',
          },
          correct: false,
          why: {
            es: 'Confirmaría el 96% del papel con más seguridad. Ese número mezcla los cuatro campos, y los otros tres seguirían tapando el teléfono.',
            en: 'It would confirm the 96% for paper with more certainty. That number mixes the four fields, and the other three would still cover up the phone number.',
          },
        },
        {
          id: 'field-by-month',
          text: {
            es: 'Los aciertos de cada campo, separados según el mes de matrícula.',
            en: 'The accuracy of each field, separated by the month of enrollment.',
          },
          correct: false,
          why: {
            es: 'Dentro de cada mes, nueve de cada diez teléfonos seguirían siendo de la web. El mes ayuda a ver cuándo empezó un problema, si ya se mide donde ocurre.',
            en: 'Within each month, nine in ten phone numbers would still be from the web. The month helps to see when a problem began, once you measure where it happens.',
          },
        },
        {
          id: 'paper-confidence',
          text: {
            es: 'La confianza media que Claude da a las matrículas en papel.',
            en: 'The average confidence that Claude gives to the paper forms.',
          },
          correct: false,
          why: {
            es: 'La confianza es lo que Claude dice de su lectura, y puede ser alta en un teléfono equivocado. Además, la media junta otra vez los cuatro campos.',
            en: 'Confidence is what Claude says about its reading, and it can be high on a wrong phone number. The average also puts the four fields together again.',
          },
        },
      ],
    },
    {
      id: 'quiz-pick-thresholds',
      type: 'single',
      objective: 'calibrate-thresholds',
      prompt: {
        es: 'La lavandería Blancaluz acepta como máximo 2 errores por cada 100 campos de cada tipo que pasan sin revisión. Con etiquetas ya comprobadas, contó cuántos de cada 100 pasarían mal según el umbral. Número de prenda: 1 con un umbral de 70%, 1 con 80% y 0 con 90%. Nota escrita a mano: 12 con 70%, 6 con 80% y 1 con 90%. ¿Qué umbrales cumplen la meta con la menor revisión?',
        en: 'The laundry company Blancaluz accepts at most 2 errors for every 100 fields of each type that pass without review. With labels it had already checked, it counted how many in 100 would pass wrong at each threshold. Garment number: 1 at a threshold of 70%, 1 at 80% and 0 at 90%. Handwritten note: 12 at 70%, 6 at 80% and 1 at 90%. Which thresholds meet the goal with the least review?',
      },
      options: [
        {
          id: 'ninety-ninety',
          text: {
            es: '90% para el número de prenda y 90% para la nota escrita a mano.',
            en: '90% for the garment number and 90% for the handwritten note.',
          },
          correct: false,
          why: {
            es: 'Cumple la meta, pero revisa de más. El número de prenda ya la cumple desde 70%, y todo lo que está entre 70% y 90% iría a una persona sin necesidad.',
            en: 'It meets the goal but reviews too much. The garment number already meets it from 70%, and everything between 70% and 90% would go to a person for nothing.',
          },
        },
        {
          id: 'eighty-eighty',
          text: {
            es: '80% para el número de prenda y 80% para la nota escrita a mano.',
            en: '80% for the garment number and 80% for the handwritten note.',
          },
          correct: false,
          why: {
            es: 'La nota pasaría con 6 errores de cada 100, el triple de lo que se acepta. Un punto medio igual para los dos no sirve bien a ninguno.',
            en: 'The note would pass with 6 errors in every 100, three times what is accepted. A shared middle point serves neither of them well.',
          },
        },
        {
          id: 'ninety-seventy',
          text: {
            es: '90% para el número de prenda y 70% para la nota escrita a mano.',
            en: '90% for the garment number and 70% for the handwritten note.',
          },
          correct: false,
          why: {
            es: 'Está al revés. La nota pasaría con 12 errores de cada 100, y la revisión se gastaría en el número de prenda, que casi nunca falla.',
            en: 'It is backwards. The note would pass with 12 errors in every 100, and the review would be spent on the garment number, which almost never fails.',
          },
        },
        {
          id: 'seventy-ninety',
          text: {
            es: '70% para el número de prenda y 90% para la nota escrita a mano.',
            en: '70% for the garment number and 90% for the handwritten note.',
          },
          correct: true,
          why: {
            es: 'Es el umbral más bajo que cumple la meta en cada campo, con 1 error de cada 100 en los dos. Una misma confianza vale distinto en cada campo, y por eso cada uno tiene su umbral.',
            en: 'It is the lowest threshold that meets the goal in each field, with 1 error in every 100 for both. The same confidence is worth something different in each field, so each one has its own threshold.',
          },
        },
      ],
    },
    {
      id: 'quiz-delivery-dates',
      type: 'single',
      objective: 'calibrate-thresholds',
      prompt: {
        es: 'La imprenta Tinta Norte comparó las fechas de entrega que lee Claude con 600 pedidos ya comprobados. De las fechas con 95% de confianza o más, incluso con 99%, estaban bien 7 de cada 10. De 80% a 94%, también 7 de cada 10, y por debajo de 80%, lo mismo. Necesita que casi todas las fechas que usa estén bien. ¿Qué conviene hacer por ahora?',
        en: 'The printing company Tinta Norte compared the delivery dates that Claude reads with 600 orders it had already checked. Of the dates with a confidence of 95% or more, even at 99%, 7 in 10 were right. From 80% to 94% it was also 7 in 10, and below 80% the same. It needs nearly all the dates it uses to be right. What should it do for now?',
      },
      options: [
        {
          id: 'threshold-ninety-nine',
          text: {
            es: 'Subir a 99% el umbral de las fechas y dejar pasar las más seguras.',
            en: 'Raise the threshold for the dates to 99% and let the surest ones pass.',
          },
          correct: false,
          why: {
            es: 'Con 99% de confianza también fallan 3 de cada 10. Pasarían menos fechas, con la misma proporción de errores.',
            en: 'At 99% confidence 3 in 10 are wrong as well. Fewer dates would pass, with the same share of errors.',
          },
        },
        {
          id: 'all-to-a-person',
          text: {
            es: 'Enviar todas las fechas a una persona, con cualquier confianza.',
            en: 'Send all of the dates to a person, whatever their confidence.',
          },
          correct: true,
          why: {
            es: 'La confianza no separa las fechas buenas de las malas, porque acierta 7 de cada 10 en todos los niveles. Sin un umbral que sirva, se revisan todas hasta que mejore la lectura.',
            en: 'The confidence doesn’t separate good dates from bad ones, because 7 in 10 are right at every level. With no threshold that works, all of them get reviewed until the reading improves.',
          },
        },
        {
          id: 'below-eighty',
          text: {
            es: 'Enviar a una persona las fechas con menos de 80% de confianza.',
            en: 'Send a person the dates with a confidence below 80%.',
          },
          correct: false,
          why: {
            es: 'Es lo habitual cuando los errores se juntan en la confianza baja. Aquí están repartidos por igual, y 3 de cada 10 fechas que pasan seguirían mal.',
            en: 'That is the usual plan when errors gather at low confidence. Here they are spread evenly, and 3 in 10 of the dates that pass would still be wrong.',
          },
        },
        {
          id: 'one-to-ten',
          text: {
            es: 'Pedir la confianza de las fechas en una escala del 1 al 10.',
            en: 'Ask for the confidence of the dates on a scale from 1 to 10.',
          },
          correct: false,
          why: {
            es: 'Cambia la manera de escribir el número, y Claude seguiría sin distinguir las fechas mal leídas. Habría que comprobar otra vez si separa algo.',
            en: 'It changes how the number is written, and Claude still wouldn’t tell the misread dates apart. Somebody would have to check again whether it separates anything.',
          },
        },
      ],
    },
    {
      id: 'quiz-two-deposits',
      type: 'single',
      objective: 'route-scarce-review',
      prompt: {
        es: 'Ferralquila alquila herramientas y lee sus contratos con Claude. En uno de cada 50 aparecen dos depósitos, por ejemplo 300 en la primera página y 500 en la última, los dos bien impresos, y nada dice cuál vale. Claude devuelve el primero con 98% de confianza, la misma que da a casi todos los depósitos que lee bien, y el dato pasa solo. El umbral de ese campo ya está calibrado en 90%. ¿Qué conviene agregar?',
        en: 'Ferralquila rents out tools and reads its contracts with Claude. One in every 50 shows two deposits, for example 300 on the first page and 500 on the last, both clearly printed, and nothing says which one applies. Claude returns the first one with 98% confidence, the same as for almost every deposit it reads right, and the value passes on its own. The threshold for that field is already calibrated at 90%. What should be added?',
      },
      options: [
        {
          id: 'raise-deposit',
          text: {
            es: 'Un umbral de 99% para el depósito, para que esos contratos vayan a una persona.',
            en: 'A 99% threshold for the deposit, so that those contracts go to a person.',
          },
          correct: false,
          why: {
            es: 'Enviaría a revisión muchos depósitos bien leídos, y la confianza no avisa de este problema. Claude lee con seguridad un número que sí está en el contrato.',
            en: 'It would send many deposits that were read right to review, and the confidence doesn’t warn of this problem. Claude is confidently reading a number that is in the contract.',
          },
        },
        {
          id: 'last-page-wins',
          text: {
            es: 'Una regla que tome el depósito de la última página, que suele ser el más reciente.',
            en: 'A rule that takes the deposit from the last page, which is usually the latest one.',
          },
          correct: false,
          why: {
            es: 'Elige un valor sin saber cuál acordaron las partes, y nadie se entera de que había dos. La duda quedaría guardada como un dato seguro.',
            en: 'It picks a value without knowing which one was agreed, and nobody learns that there were two. The doubt would be saved as a certain value.',
          },
        },
        {
          id: 'flag-two-values',
          text: {
            es: 'Un campo que avise de dos valores distintos, para enviar esos contratos a una persona.',
            en: 'A field that flags two different values, to send those contracts to a person.',
          },
          correct: true,
          why: {
            es: 'El contrato dice dos cosas, y leerlo mejor no decide cuál vale. Claude puede marcar el caso aunque esté seguro de su lectura, y una persona pregunta al cliente.',
            en: 'The contract says two things, and reading it better doesn’t settle which one applies. Claude can flag the case even when it is sure of its reading, and a person asks the customer.',
          },
        },
        {
          id: 'three-readings',
          text: {
            es: 'Tres lecturas de cada contrato, para guardar el depósito que aparezca más veces.',
            en: 'Three readings of each contract, to save the deposit that comes up most often.',
          },
          correct: false,
          why: {
            es: 'Las tres lecturas pueden devolver el mismo depósito, porque está bien impreso. Repetir ayuda con una lectura dudosa, y este papel se contradice.',
            en: 'All three readings can return the same deposit, because it is clearly printed. Repeating helps with a doubtful reading, and this paper contradicts itself.',
          },
        },
      ],
    },
    {
      id: 'quiz-two-hundred-a-day',
      type: 'single',
      objective: 'route-scarce-review',
      prompt: {
        es: 'El programa de becas Cantera recibe 2,000 postulaciones al día, y sus revisoras alcanzan a ver 200. En 60, los documentos se contradicen entre sí. Otras 130 tienen algún campo por debajo de su umbral, ya calibrado. Las demás pasan solas. ¿Qué reparto aprovecha mejor las 200 revisiones?',
        en: 'The Cantera scholarship program gets 2,000 applications a day, and its reviewers can get through 200. In 60, the documents contradict each other. Another 130 have some field below its threshold, which is already calibrated. The rest pass on their own. Which split makes the best use of the 200 reviews?',
      },
      options: [
        {
          id: 'random-two-hundred',
          text: {
            es: '200 al azar entre las 2,000, para que todas tengan la misma probabilidad de revisión.',
            en: '200 at random from the 2,000, so that every one has the same chance of being reviewed.',
          },
          correct: false,
          why: {
            es: 'Al azar saldrían unas 19 de las 190 que ya se saben dudosas. El azar sirve para vigilar las que pasan solas, después de atender a esas.',
            en: 'At random, about 19 of the 190 already known to be doubtful would come up. Chance is useful for watching the ones that pass on their own, after those are dealt with.',
          },
        },
        {
          id: 'next-by-confidence',
          text: {
            es: 'Las 130 bajo su umbral y las 70 siguientes en confianza, aunque superen el umbral.',
            en: 'The 130 below their threshold and the next 70 by confidence, even if they are above it.',
          },
          correct: false,
          why: {
            es: 'Deja fuera las 60 que se contradicen, porque la confianza puede ser alta cuando el papel se lee bien. Esas necesitan una persona antes que las que superan su umbral.',
            en: 'It leaves out the 60 that contradict themselves, because confidence can be high when the paper is read well. Those need a person before the ones above their threshold.',
          },
        },
        {
          id: 'conflicts-and-random',
          text: {
            es: 'Las 60 que se contradicen y 140 al azar entre todas las demás que llegaron ese día.',
            en: 'The 60 that contradict themselves and 140 at random from all the others that came that day.',
          },
          correct: false,
          why: {
            es: 'De las 130 con confianza baja, al azar saldrían unas 9. Las otras 121 pasarían con un dato que el umbral ya señalaba como dudoso.',
            en: 'Of the 130 with low confidence, about 9 would come up at random. The other 121 would go through with a value the threshold had already marked as doubtful.',
          },
        },
        {
          id: 'doubtful-first',
          text: {
            es: 'Las 60 que se contradicen, las 130 bajo su umbral y 10 al azar de las que pasan solas.',
            en: 'The 60 that contradict themselves, the 130 below threshold and 10 random ones that pass.',
          },
          correct: true,
          why: {
            es: 'Primero va lo que ya se sabe dudoso: los documentos que se contradicen y la confianza baja. Son 190, y las 10 que quedan vigilan lo que pasa sin revisión.',
            en: 'What is already known to be doubtful goes first: the contradictory documents and the low confidence. That makes 190, and the 10 left over watch what passes without review.',
          },
        },
      ],
    },
    {
      id: 'quiz-eight-powers',
      type: 'single',
      objective: 'sample-what-passes',
      prompt: {
        es: 'La notaría Olmedo quiere que los datos con confianza alta pasen sin revisión, si cada tipo de documento acierta al menos un 95%. Comprobó una muestra al azar de esos datos: 594 de 600 bien en escrituras, 242 de 250 en testamentos y 8 de 8 en poderes. ¿Qué conviene hacer antes de decidir?',
        en: 'The Olmedo notary’s office wants high-confidence data to pass without review, if each document type is right at least 95% of the time. It checked a random sample of that data: 594 of 600 right in deeds, 242 of 250 in wills and 8 of 8 in powers of attorney. What should it do before deciding?',
      },
      options: [
        {
          id: 'more-deeds',
          text: {
            es: 'Comprobar más escrituras, porque de ese tipo sale la mayoría de los datos.',
            en: 'Check more deeds, because most of the data comes from that type.',
          },
          correct: false,
          why: {
            es: 'Las escrituras ya tienen 600 datos comprobados y un 99%. Otros 200 dirían casi lo mismo, y el tipo menos comprobado seguiría igual.',
            en: 'The deeds already have 600 values checked and 99%. Another 200 would say much the same, and the least checked type would stay as it is.',
          },
        },
        {
          id: 'more-powers',
          text: {
            es: 'Comprobar más poderes, porque ocho datos dicen muy poco de ese tipo.',
            en: 'Check more powers of attorney, because eight values say little about that type.',
          },
          correct: true,
          why: {
            es: 'Ocho aciertos seguidos también salen por suerte: un tipo que acierta tres de cada cuatro veces los consigue una vez de cada diez. Un muestreo estratificado asegura un mínimo de cada tipo.',
            en: 'Eight right in a row can also be luck: a type that is right three times out of four gets there one time in ten. Stratified sampling makes sure there is a minimum of each type.',
          },
        },
        {
          id: 'add-them-up',
          text: {
            es: 'Sumar los tres tipos, porque 844 aciertos de 858 ya superan el 95%.',
            en: 'Add up the three types, because 844 right out of 858 is already above 95%.',
          },
          correct: false,
          why: {
            es: 'La meta es para cada tipo, y la suma es sobre todo de escrituras. Los poderes podrían fallar mucho sin que ese 98% se moviera.',
            en: 'The goal is for each type, and the sum is mostly deeds. Powers of attorney could fail a lot without that 98% moving.',
          },
        },
        {
          id: 'all-pass',
          text: {
            es: 'Dejar pasar los tres tipos, porque cada uno supera el 95% en la muestra.',
            en: 'Let all three types pass, because each one is above 95% in the sample.',
          },
          correct: false,
          why: {
            es: 'El 100% de los poderes sale de ocho datos. Con uno solo mal leído habría sido 88%, así que todavía no se sabe si ese tipo cumple.',
            en: 'The 100% for powers of attorney comes from eight values. With just one read wrong it would have been 88%, so it isn’t known yet whether that type meets the goal.',
          },
        },
      ],
    },
    {
      id: 'quiz-lost-decimals',
      type: 'single',
      objective: 'sample-what-passes',
      prompt: {
        es: 'Cada viernes, la transportista Andén comprueba 50 campos al azar de cada tipo de recibo, entre los que pasaron sin revisión. Suele hallar 0 o 1 error por tipo. Esta semana, en 6 de los 50 de peaje el monto perdió el punto decimal, y 12.50 quedó como 1250. Los seis tenían más de 95% de confianza. ¿Qué conviene hacer primero?',
        en: 'Every Friday, the trucking company Andén checks 50 random fields from each type of receipt, among those that passed without review. It usually finds 0 or 1 error per type. This week, in 6 of the 50 from tolls the amount lost its decimal point, and 12.50 became 1250. All six had a confidence above 95%. What should it do first?',
      },
      options: [
        {
          id: 'raise-everywhere',
          text: {
            es: 'Subir a 95% el umbral de los montos en todos los tipos de recibo.',
            en: 'Raise the threshold for amounts to 95% in every type of receipt.',
          },
          correct: false,
          why: {
            es: 'Los seis errores tenían más de 95%, así que volverían a pasar. Además, irían a revisión muchos montos de otros recibos que están bien.',
            en: 'All six errors were above 95%, so they would pass again. Many amounts from other receipts that are right would also go to review.',
          },
        },
        {
          id: 'wait-four-weeks',
          text: {
            es: 'Esperar la muestra de las próximas cuatro semanas para confirmar el patrón.',
            en: 'Wait for the sample of the next four weeks to confirm the pattern.',
          },
          correct: false,
          why: {
            es: 'Seis errores iguales donde solía haber uno ya muestran que algo cambió. Mientras tanto seguirían entrando montos cien veces más altos.',
            en: 'Six identical errors where there used to be one already show that something changed. Meanwhile, amounts a hundred times too high would keep coming in.',
          },
        },
        {
          id: 'big-random-sample',
          text: {
            es: 'Comprobar 500 campos al azar de todos los recibos, para ver si bajó el promedio.',
            en: 'Check 500 random fields from all the receipts, to see whether the average fell.',
          },
          correct: false,
          why: {
            es: 'El promedio mezcla los peajes con los demás recibos, y puede moverse muy poco. La muestra por tipo ya señaló dónde está el error.',
            en: 'The average mixes tolls with the other receipts, and may move very little. The sample by type has already pointed to where the error is.',
          },
        },
        {
          id: 'tolls-to-a-person',
          text: {
            es: 'Enviar a una persona los montos de peaje hasta corregir esa lectura.',
            en: 'Send the toll amounts to a person until that reading is fixed.',
          },
          correct: true,
          why: {
            es: 'Es un error nuevo que llega con confianza alta, y el umbral no lo detiene. Con los montos de peaje en manos de una persona, los errores dejan de entrar mientras alguien arregla la causa.',
            en: 'It is a new error that arrives with high confidence, and the threshold doesn’t stop it. With a person handling the toll amounts, the errors stop coming in while somebody fixes the cause.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-average',
      front: {
        es: '¿Qué puede esconder un 97% de aciertos en general?',
        en: 'What can an overall accuracy of 97% hide?',
      },
      back: {
        es: 'Un tipo de documento o un campo que sale mal. Si tiene pocos casos, apenas mueve el promedio.',
        en: 'A document type or a field that comes out wrong. If it has few cases, it barely moves the average.',
      },
    },
    {
      id: 'card-before-automating',
      front: {
        es: '¿Qué se mide antes de reducir la revisión humana?',
        en: 'What do you measure before reducing human review?',
      },
      back: {
        es: 'La exactitud de cada campo en cada tipo de documento. Tiene que ser buena en todos los que van a pasar solos.',
        en: 'The accuracy of each field in each document type. It has to be good in all those that will pass on their own.',
      },
    },
    {
      id: 'card-calibrated',
      front: {
        es: '¿Cuándo está calibrada una confianza?',
        en: 'When is a confidence score calibrated?',
      },
      back: {
        es: 'Cuando coincide con los aciertos: de los campos con 80%, unos 80 de cada 100 están bien.',
        en: 'When it matches the accuracy: of the fields at 80%, about 80 in every 100 are right.',
      },
    },
    {
      id: 'card-per-field',
      front: {
        es: '¿Por qué pedir una confianza por campo y no una por documento?',
        en: 'Why ask for confidence per field instead of per document?',
      },
      back: {
        es: 'Para enviar a una persona solo el dato dudoso. Un número para todo el documento no dice cuál es.',
        en: 'So that only the value in doubt goes to a person. One number for the whole document doesn’t say which it is.',
      },
    },
    {
      id: 'card-labeled-set',
      front: {
        es: '¿Con qué datos se ponen los umbrales de confianza?',
        en: 'What data do you use to set confidence thresholds?',
      },
      back: {
        es: 'Con un conjunto etiquetado: ejemplos al azar, fuera del prompt, cuya respuesta ya comprobó una persona.',
        en: 'A labeled validation set: random examples from outside the prompt, whose answers a person has already checked.',
      },
    },
    {
      id: 'card-to-a-person',
      front: {
        es: '¿Qué va a una persona además de la confianza baja?',
        en: 'What goes to a person besides low confidence?',
      },
      back: {
        es: 'Los documentos ambiguos o que se contradicen, aunque Claude esté seguro de su lectura.',
        en: 'Documents that are ambiguous or contradict themselves, even when Claude is sure of its reading.',
      },
    },
    {
      id: 'card-stratified',
      front: {
        es: '¿Qué es un muestreo estratificado?',
        en: 'What is stratified random sampling?',
      },
      back: {
        es: 'Dividir en grupos, por ejemplo por tipo de documento, y elegir al azar dentro de cada uno.',
        en: 'Dividing into groups, for example by document type, and choosing at random within each one.',
      },
    },
    {
      id: 'card-why-sample-high',
      front: {
        es: '¿Para qué comprobar cada semana datos con confianza alta?',
        en: 'Why check high-confidence data every week?',
      },
      back: {
        es: 'Para medir sus errores y encontrar los nuevos. Quienes revisan la confianza baja no los ven.',
        en: 'To measure its errors and find new ones. The people who review low confidence don’t see them.',
      },
    },
  ],
}
