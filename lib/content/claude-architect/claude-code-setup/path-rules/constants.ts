import type { Lesson } from '@/lib/content/schema'

export const PATH_RULES: Lesson = {
  id: 'path-rules',
  title: {
    es: 'Una regla que se carga solo con sus archivos',
    en: 'A rule that loads only with its files',
  },
  summary: {
    es: 'Las convenciones escritas en una carpeta no llegan a las demás, y las de la raíz ocupan contexto en todas las sesiones. Al terminar, sabrá escribir una regla que llegue a ciertos archivos, estén donde estén, elegir su patrón y averiguar por qué no se carga.',
    en: 'Conventions written in one folder don’t reach the others, and at the root they take up context in every session. By the end you’ll know how to write a rule that reaches certain files wherever they are, choose its pattern and find out why it isn’t loading.',
  },
  minutes: 28,
  reviewed: '2026-12-16',
  objectives: [
    {
      id: 'write-scoped-rule',
      text: {
        es: 'Escribir una regla con `paths` en `.claude/rules/` y explicar cuándo se carga y qué contexto ahorra.',
        en: 'Write a rule with `paths` in `.claude/rules/` and explain when it loads and what context it saves.',
      },
      tasks: ['3.3'],
      sections: ['folder-or-root', 'the-paths-field'],
    },
    {
      id: 'read-patterns',
      text: {
        es: 'Decir con qué archivos coincide un patrón y elegir el que cubre un tipo de archivo en cualquier carpeta.',
        en: 'Say which files a pattern matches and choose the one that covers a type of file in any folder.',
      },
      tasks: ['3.3'],
      sections: ['reading-a-pattern'],
    },
    {
      id: 'choose-place',
      text: {
        es: 'Elegir entre una regla con `paths`, el `CLAUDE.md` de una carpeta y el de la raíz, según a qué archivos se aplique la convención.',
        en: 'Choose between a rule with `paths`, a folder’s `CLAUDE.md` and the root one, depending on which files the convention applies to.',
      },
      tasks: ['3.3'],
      sections: ['folder-or-root', 'place-or-type'],
    },
    {
      id: 'diagnose-rule',
      text: {
        es: 'Encontrar por qué una regla falta en un archivo o se carga donde sobra.',
        en: 'Find out why a rule is missing for a file or loads where nobody needs it.',
      },
      tasks: ['3.3'],
      sections: ['missing-or-extra'],
    },
  ],
  sections: [
    {
      id: 'folder-or-root',
      title: {
        es: 'Una carpeta se queda corta y la raíz se pasa',
        en: 'One folder is too little and the root is too much',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Greta mantiene el programa de reservas de una empresa que alquila cabañas. Trabaja con Claude Code, el agente de Anthropic que lee el código, lo cambia y ejecuta comandos. Cada prueba, un programa corto que comprueba otro, está junto al código que revisa: `api/total.ts` calcula el precio y `api/total.test.ts` lo comprueba.',
            en: 'Greta looks after the booking software of a company that rents out cabins. She works with Claude Code, Anthropic’s agent that reads code, changes it and runs commands. Each test, a short program that checks another one, sits next to the code it checks: `api/total.ts` works out the price and `api/total.test.ts` checks it.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Las primeras pruebas estaban en `api/`, así que Greta escribió en `api/CLAUDE.md`, un archivo de instrucciones que vale para esa carpeta, las convenciones del equipo: cómo se nombra una prueba, qué datos usa. Una pedía comprobar también los casos límite, como cero noches. Meses después, Claude escribió la prueba del formulario en `web/`. No recibió esa instrucción y solo comprobó una reserva normal. El sábado, una familia reservó una cabaña por cero noches.',
            en: 'The first tests were in `api/`, so Greta wrote the team’s conventions in `api/CLAUDE.md`, a file of instructions that applies to that folder: how to name a test, what data to use. One of them asked for edge cases to be checked too, such as zero nights. Months later, Claude wrote the test for the form in `web/`. It never got that instruction and only checked a normal booking. On Saturday, a family booked a cabin for zero nights.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Greta pasó todo al `CLAUDE.md` de la raíz del repositorio. Claude Code lo carga al empezar cada sesión,[^cc-memory] así que las convenciones llegaron a todas las carpetas. También llegaron a trabajos que no las necesitan. Ahora, para cambiar una línea de `total.ts`, Claude recibe 1,250 tokens de instrucciones. (Los tokens son las piezas en que el modelo divide un texto). Casi todas las instrucciones son sobre pruebas o sobre Terraform, la herramienta que crea los servidores de la empresa a partir de archivos de texto.',
            en: 'Greta moved everything to the `CLAUDE.md` at the root of the repository. Claude Code loads it at the start of every session,[^cc-memory] so the conventions reached every folder. They also reached work that doesn’t need them. Now, to change one line of `total.ts`, Claude gets 1,250 tokens of instructions. (Tokens are the pieces a model splits text into.) Nearly all of the instructions are about tests or about Terraform, the tool that creates the company’s servers from text files.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Esas instrucciones ocupan el [[context|contexto]] (context), todo lo que el modelo tiene a la vista mientras trabaja. Hay un tercer lugar donde escribirlas, la carpeta `.claude/rules/`. Cada archivo de esa carpeta trata un tema y se llama regla (rule). Una regla puede llevar un campo `paths` con un [[glob|patrón]] (glob), que describe muchas rutas a la vez. En un patrón, `*` vale por cualquier nombre y `**`, por cualquier número de carpetas.',
            en: 'Those instructions take up [[context|context]] (contexto), everything the model has in view while it works. There is a third place to write them, the `.claude/rules/` folder. Each file in it covers one topic and is called a rule (regla). A rule can have a `paths` field with a [[glob|glob pattern]] (patrón), which describes many paths at once. In a pattern, `*` stands for any name and `**` for any number of folders.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El laboratorio empieza con todo en la raíz y cuatro sesiones, cada una con un archivo abierto. Elija una tarjeta y después el archivo donde la escribiría. Si la pone en `.claude/rules/`, elija también su patrón. Mire los tokens de cada sesión y busque que cada una reciba lo que necesita y nada más.',
            en: 'The lab starts with everything at the root and four sessions, each with one file open. Choose a card and then the file where you would write it. If you put it in `.claude/rules/`, choose its pattern too. Watch the tokens in each session, and try to get each one what it needs and nothing else.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'config-scope',
            opening: {
              es: 'Greta tiene todo en el CLAUDE.md de la raíz. Cada sesión carga 1,250 tokens de instrucciones, aunque solo vaya a cambiar una línea de total.ts.',
              en: 'Greta has everything in the root CLAUDE.md. Every session loads 1,250 tokens of instructions, even to change one line of total.ts.',
            },
            places: [
              { id: 'root', path: 'CLAUDE.md', scope: 'project' },
              { id: 'rules', path: '.claude/rules/', scope: 'rules' },
              { id: 'api', path: 'api/CLAUDE.md', scope: 'folder' },
              { id: 'terraform', path: 'terraform/CLAUDE.md', scope: 'folder' },
            ],
            sessions: [
              { id: 'code', file: 'api/total.ts' },
              { id: 'api-test', file: 'api/total.test.ts' },
              { id: 'web-test', file: 'web/form.test.ts' },
              { id: 'network', file: 'terraform/network.tf' },
            ],
            cards: [
              {
                id: 'tests',
                text: {
                  es: 'Convenciones de las pruebas: datos de ejemplo, nombres y qué comprobar.',
                  en: 'Test conventions: sample data, names and what to check.',
                },
                needs: ['api-test', 'web-test'],
                start: 'root',
                tokens: 640,
                file: 'testing.md',
                patterns: [
                  {
                    glob: 'tests/**/*',
                    why: {
                      es: 'En este repositorio no hay una carpeta tests/. Cada prueba está junto a su código, así que el patrón no coincide con ningún archivo.',
                      en: 'This repository has no tests/ folder. Each test sits next to its code, so the pattern matches no file.',
                    },
                  },
                  {
                    glob: 'api/**/*',
                    why: {
                      es: 'Coincide con todo lo que hay en api/, también con el código que no es prueba, y deja fuera la prueba de web/.',
                      en: 'It matches everything in api/, including code that isn’t a test, and leaves out the test in web/.',
                    },
                  },
                  {
                    glob: '**/*.test.ts',
                    why: {
                      es: 'Las pruebas están repartidas, pero todas terminan en .test.ts. Un solo patrón las reúne, sin importar la carpeta.',
                      en: 'The tests are spread out, but they all end in .test.ts. One pattern brings them together, whatever their folder.',
                    },
                  },
                ],
                why: {
                  root: {
                    es: 'El CLAUDE.md de la raíz se carga siempre. Sus 640 tokens ocupan contexto también cuando nadie toca una prueba.',
                    en: 'The root CLAUDE.md always loads. Its 640 tokens take up context even when nobody is touching a test.',
                  },
                  rules: {
                    es: 'Un archivo aparte ordena, pero no ahorra. Sin paths, la regla se carga en todas las sesiones. Elija un patrón.',
                    en: 'A separate file keeps things tidy but saves nothing. Without paths, the rule loads in every session. Choose a pattern.',
                  },
                  api: {
                    es: 'Queda atada a api/. Se carga con total.ts, que no es una prueba, y falta en la prueba de web/. Habría que copiarla en cada carpeta.',
                    en: 'It’s tied to api/. It loads with total.ts, which isn’t a test, and it’s missing from the test in web/. You would have to copy it into every folder.',
                  },
                  terraform: {
                    es: 'Solo se carga al trabajar en terraform/, donde no hay pruebas.',
                    en: 'It loads only for work in terraform/, where there are no tests.',
                  },
                },
              },
              {
                id: 'terraform',
                text: {
                  es: 'Convenciones de Terraform: etiquetas, nombres y módulos permitidos.',
                  en: 'Terraform conventions: tags, names and allowed modules.',
                },
                needs: ['network'],
                start: 'root',
                tokens: 520,
                file: 'terraform.md',
                patterns: [
                  {
                    glob: '**/*.ts',
                    why: {
                      es: 'Coincide con los archivos de TypeScript, que aquí son el código y las pruebas. Los de Terraform terminan en .tf.',
                      en: 'It matches the TypeScript files, which here are the code and the tests. Terraform files end in .tf.',
                    },
                  },
                  {
                    glob: 'terraform/**/*',
                    why: {
                      es: 'Coincide con todo lo que hay en terraform/ y con nada más.',
                      en: 'It matches everything in terraform/ and nothing else.',
                    },
                  },
                ],
                why: {
                  root: {
                    es: 'El CLAUDE.md de la raíz se carga siempre, también en las tres sesiones que no tocan Terraform.',
                    en: 'The root CLAUDE.md always loads, also in the three sessions that don’t touch Terraform.',
                  },
                  rules: {
                    es: 'Sin paths, la regla se carga al iniciar en todas las sesiones, igual que el CLAUDE.md de la raíz. Elija un patrón.',
                    en: 'Without paths, the rule loads at the start of every session, just like the root CLAUDE.md. Choose a pattern.',
                  },
                  api: {
                    es: 'Se carga al trabajar en api/, donde no hay archivos de Terraform.',
                    en: 'It loads for work in api/, where there are no Terraform files.',
                  },
                  terraform: {
                    es: 'Sirve, porque lo de Terraform está en una sola carpeta. Conviene cuando quienes cuidan esa carpeta llevan sus propias convenciones.',
                    en: 'This works, because everything for Terraform is in one folder. It’s a good fit when the people in charge of that folder keep their own conventions.',
                  },
                },
              },
              {
                id: 'general',
                text: {
                  es: 'Para todo el repositorio: correr npm run check antes de terminar.',
                  en: 'For the whole repository: run npm run check before finishing.',
                },
                needs: ['code', 'api-test', 'web-test', 'network'],
                start: 'root',
                tokens: 90,
                file: 'general.md',
                patterns: [
                  {
                    glob: '**/*.ts',
                    why: {
                      es: 'Con network.tf ya no se carga, y esta instrucción es para todo el repositorio.',
                      en: 'It no longer loads with network.tf, and this instruction is for the whole repository.',
                    },
                  },
                ],
                why: {
                  root: {
                    es: 'Hace falta en todas las sesiones, así que va en el archivo que se carga siempre.',
                    en: 'Every session needs it, so it goes in the file that always loads.',
                  },
                  rules: {
                    es: 'También sirve. Sin paths, la regla se carga en todas las sesiones, y esta instrucción hace falta en todas.',
                    en: 'This works too. Without paths, the rule loads in every session, and every session needs this instruction.',
                  },
                  api: {
                    es: 'Fuera de api/ nadie la recibe, y es para todo el repositorio.',
                    en: 'Outside api/ nobody gets it, and it’s for the whole repository.',
                  },
                  terraform: {
                    es: 'Fuera de terraform/ nadie la recibe, y es para todo el repositorio.',
                    en: 'Outside terraform/ nobody gets it, and it’s for the whole repository.',
                  },
                },
              },
            ],
            finding: {
              es: 'Las pruebas están en varias carpetas, así que las reúne un patrón y no una carpeta. Con total.ts, la sesión carga ahora 90 tokens de instrucciones en lugar de 1,250.',
              en: 'The tests are in several folders, so a pattern brings them together where a folder can’t. With total.ts, the session now loads 90 tokens of instructions instead of 1,250.',
            },
            simplified: {
              es: 'Los patrones se comparan de verdad con estas rutas. Los tokens son inventados y Claude no corre aquí. Una sesión real abre varios archivos, y cada regla se suma cuando Claude trabaja con uno que coincide.',
              en: 'The patterns are really compared with these paths. The tokens are invented and Claude isn’t running here. A real session opens several files, and each rule is added when Claude works with one that matches.',
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Con todo en su sitio, la sesión de `total.ts` baja de 1,250 a 90 tokens de instrucciones. Cada prueba carga 730 y `network.tf`, 610. Las convenciones de Terraform pueden ir en dos sitios, una regla con `terraform/**/*` o `terraform/CLAUDE.md`, porque todos sus archivos están en una carpeta. Para las pruebas solo sirve la regla con `**/*.test.ts`. Están repartidas, y lo que comparten es el final del nombre.',
            en: 'With everything in its place, the session with `total.ts` goes from 1,250 to 90 tokens of instructions. Each test loads 730, and `network.tf` loads 610. The Terraform conventions can go in either of two places, a rule with `terraform/**/*` or `terraform/CLAUDE.md`, because all their files are in one folder. For the tests, only the rule with `**/*.test.ts` works. They are spread out, and what they share is how their names end.',
          },
        },
      ],
    },
    {
      id: 'the-paths-field',
      title: {
        es: 'El campo paths decide cuándo se carga la regla',
        en: 'The paths field decides when the rule loads',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Esta es la regla de Greta para las pruebas. Las primeras cuatro líneas son el [[frontmatter|encabezado]] (frontmatter), que va entre dos líneas de guiones. Está en YAML, un formato para escribir datos con un nombre y un valor. Fíjese en las líneas 2 y 3, con el campo `paths` y su patrón. Lo demás son instrucciones para Claude.',
            en: 'This is Greta’s rule for the tests. The first four lines are the [[frontmatter|frontmatter]] (encabezado), which goes between two lines of dashes. It’s written in YAML, a format for data with a name and a value. Look at lines 2 and 3, with the `paths` field and its pattern. The rest is instructions for Claude.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: '.claude/rules/testing.md, la regla de las pruebas',
            en: '.claude/rules/testing.md, the rule for tests',
          },
          code: {
            es: `---
paths:
  - "**/*.test.ts"
---

# Pruebas

- Use datos inventados, nunca reales.
- El nombre dice qué debe pasar.
- Incluya casos límite: cero noches.`,
            en: `---
paths:
  - "**/*.test.ts"
---

# Tests

- Use made-up data, never real data.
- The name says what should happen.
- Cover edge cases, like zero nights.`,
          },
          highlight: [2, 3],
        },
        {
          kind: 'text',
          body: {
            es: 'La lista de patrones también cabe en una sola línea, entre corchetes. Así la escribe la guía del examen.[^ccar-f-guide] Las dos formas son YAML y dicen lo mismo. Compare la línea 2 de la regla de Terraform:',
            en: 'The list of patterns also fits on one line, in square brackets. That’s how the exam guide writes it.[^ccar-f-guide] Both forms are YAML and say the same thing. Compare line 2 of the Terraform rule:',
          },
        },
        {
          kind: 'code',
          caption: {
            es: '.claude/rules/terraform.md, con la lista en una línea',
            en: '.claude/rules/terraform.md, with the list on one line',
          },
          code: {
            es: `---
paths: ["terraform/**/*"]
---

# Terraform

- Etiquete cada recurso con "service".
- Use módulos de terraform/modules/.`,
            en: `---
paths: ["terraform/**/*"]
---

# Terraform

- Tag every resource with "service".
- Use modules from terraform/modules/.`,
          },
          highlight: [2],
        },
        {
          kind: 'text',
          body: {
            es: 'Una regla con este campo se llama [[path-rule|regla por ruta]] (path-specific rule). Al empezar la sesión, sus instrucciones no están en el contexto. Se cargan cuando Claude trabaja con un archivo que coincide.[^cc-memory] Nadie tiene que pedirlas, y el trabajo que no toca pruebas no gasta tokens en ellas.',
            en: 'A rule with this field is called a [[path-rule|path-specific rule]] (regla por ruta). When the session starts, its instructions aren’t in the context. They load when Claude works with a file that matches.[^cc-memory] Nobody has to ask for them, and work that doesn’t touch tests spends no tokens on them.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Sin `paths`, una regla se carga al empezar, igual que el `CLAUDE.md` de la raíz. El campo tiene que llamarse así, porque Claude Code ignora cualquier otro sin dar error.[^cc-memory]',
            en: 'Without `paths`, a rule loads at the start, just like the root `CLAUDE.md`. The field has to have that exact name, because Claude Code ignores any other without an error.[^cc-memory]',
          },
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'La guía dice «al editar»',
            en: 'The guide says “when editing”',
          },
          body: {
            es: 'Para el examen, una regla con `paths` se carga solo al editar archivos que coinciden, y así evita contexto innecesario y gasta menos tokens.[^ccar-f-guide] En el producto de hoy basta también con que Claude lea uno.[^cc-memory] De las dos maneras, no entra mientras Claude trabaja solo con otros archivos.',
            en: 'For the exam, a rule with `paths` loads only when editing matching files, which cuts out context nobody needs and uses fewer tokens.[^ccar-f-guide] In today’s product, it’s also enough for Claude to read one.[^cc-memory] Either way, it stays out while Claude works only on other files.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-when-it-loads',
            type: 'single',
            objective: 'write-scoped-rule',
            prompt: {
              es: 'Una cadena de salas de escape tiene una regla con `paths: ["locales/**/*"]` sobre cómo traducir las pistas. En una sesión, una programadora pregunta qué hace el proyecto y Claude le contesta con lo que dice `README.md`. Luego le pide otro color para un botón de `web/button.css`. Al final le pide corregir una pista en `locales/pt.json`. ¿Cuándo entra la regla en el contexto?',
              en: 'A chain of escape rooms has a rule with `paths: ["locales/**/*"]` about how to translate the clues. In one session, a developer asks what the project does, and Claude answers from `README.md`. Then she asks for a different color for a button in `web/button.css`. Last, she asks it to correct a clue in `locales/pt.json`. When does the rule enter the context?',
            },
            options: [
              {
                id: 'at-launch',
                text: {
                  es: 'Al abrir la sesión, junto con todos los demás archivos de `.claude/rules/`.',
                  en: 'When the session opens, along with every other file in `.claude/rules/`.',
                },
                correct: false,
                why: {
                  es: 'Así se cargan las reglas que no tienen `paths`. Esta lo tiene, y al abrir la sesión nadie había tocado una traducción.',
                  en: 'That’s how rules without `paths` load. This one has it, and when the session opened nobody had touched a translation.',
                },
              },
              {
                id: 'first-match',
                text: {
                  es: 'Cuando Claude trabaja con `locales/pt.json`, que coincide con el patrón.',
                  en: 'When Claude works with `locales/pt.json`, which matches the pattern.',
                },
                correct: true,
                why: {
                  es: 'Es el primer archivo de la sesión que está en `locales/`. La pregunta y el botón se resolvieron sin gastar tokens en las convenciones de traducción.',
                  en: 'It’s the first file in the session that is in `locales/`. The question and the button were dealt with without spending tokens on translation conventions.',
                },
              },
              {
                id: 'first-change',
                text: {
                  es: 'Cuando Claude cambia por primera vez un archivo, que es `web/button.css`.',
                  en: 'When Claude changes a file for the first time, which is `web/button.css`.',
                },
                correct: false,
                why: {
                  es: 'Ese archivo está en `web/`, y el patrón solo describe lo que hay en `locales/`. La regla espera a un archivo que coincida.',
                  en: 'That file is in `web/`, and the pattern only describes what is in `locales/`. The rule waits for a file that matches.',
                },
              },
              {
                id: 'when-asked',
                text: {
                  es: 'Cuando la programadora nombra la regla y le pide a Claude que la siga.',
                  en: 'When the developer names the rule and asks Claude to follow it.',
                },
                correct: false,
                why: {
                  es: 'Nadie tiene que acordarse de pedirla. Claude Code compara la ruta del archivo con el patrón y la carga por su cuenta.',
                  en: 'Nobody has to remember to ask for it. Claude Code compares the file’s path with the pattern and loads the rule by itself.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'reading-a-pattern',
      title: {
        es: 'Un patrón se lee carpeta por carpeta',
        en: 'Read a pattern one folder at a time',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Lea `**/*.test.ts` de izquierda a derecha. `**/` quiere decir «en cualquier carpeta, también en la raíz». `*` es un nombre cualquiera. `.test.ts` es el final que comparten las pruebas. La ruta se cuenta desde la carpeta que contiene `.claude`,[^cc-memory] que en este repositorio es la raíz.',
            en: 'Read `**/*.test.ts` from left to right. `**/` means “in any folder, the root included”. `*` is any name. `.test.ts` is the ending the tests share. Paths are counted from the folder that contains `.claude`,[^cc-memory] which in this repository is the root.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Cuatro patrones en el repositorio de Greta',
            en: 'Four patterns in Greta’s repository',
          },
          columns: [
            { es: 'Patrón', en: 'Pattern' },
            { es: 'Con qué archivos coincide', en: 'Which files it matches' },
          ],
          rows: [
            [
              { es: '`**/*.test.ts`', en: '`**/*.test.ts`' },
              {
                es: 'Coincide con `api/total.test.ts` y `web/form.test.ts`. No coincide con `api/total.ts`.',
                en: 'Matches `api/total.test.ts` and `web/form.test.ts`. Doesn’t match `api/total.ts`.',
              },
            ],
            [
              { es: '`terraform/**/*`', en: '`terraform/**/*`' },
              {
                es: 'Coincide con todo lo de `terraform/`, con sus subcarpetas. No coincide con `docs/terraform.md`.',
                en: 'Matches everything in `terraform/`, subfolders included. Doesn’t match `docs/terraform.md`.',
              },
            ],
            [
              { es: '`web/*.ts`', en: '`web/*.ts`' },
              {
                es: 'Coincide con `web/form.ts`. No coincide con `web/dates/day.ts`.',
                en: 'Matches `web/form.ts`. Doesn’t match `web/dates/day.ts`.',
              },
            ],
            [
              { es: '`web/**/*.{ts,tsx}`', en: '`web/**/*.{ts,tsx}`' },
              {
                es: 'Coincide con `web/form.ts` y `web/dates/day.tsx`. No coincide con `web/form.css`.',
                en: 'Matches `web/form.ts` and `web/dates/day.tsx`. Doesn’t match `web/form.css`.',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Compare las dos últimas filas. `web/*.ts` abarca los archivos `.ts` que están directamente en `web/` y no entra en sus subcarpetas. `web/**/*` sí entra, y las llaves de `{ts,tsx}` admiten dos finales.[^cc-memory]',
            en: 'Compare the last two rows. `web/*.ts` covers the `.ts` files directly in `web/` and doesn’t go into its subfolders. `web/**/*` does, and the braces in `{ts,tsx}` allow two endings.[^cc-memory]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Para escribir un patrón, busque qué tienen en común los archivos. Si es el lugar, empiece por la carpeta, como en `terraform/**/*`. Si es el tipo de archivo, empiece por `**/` y termine con lo que comparten sus nombres. Cuando un patrón no alcanza, agregue otro a la lista de `paths`.',
            en: 'To write a pattern, look for what the files have in common. If it’s the place, start with the folder, as in `terraform/**/*`. If it’s the type of file, start with `**/` and end with what their names share. When one pattern isn’t enough, add another to the `paths` list.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Un patrón demasiado amplio carga la regla donde sobra. Con `**/*.ts`, las convenciones de las pruebas entrarían también con `total.ts`. Uno demasiado estrecho deja archivos sin la regla.',
            en: 'A pattern that is too wide loads the rule where nobody needs it. With `**/*.ts`, the test conventions would come in with `total.ts` as well. One that is too narrow leaves files without the rule.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-help-files',
            type: 'single',
            objective: 'read-patterns',
            prompt: {
              es: 'La app de una cadena de lavado de autos guarda los textos de ayuda junto a cada pantalla: `pay/pay.help.md`, `wash/extras/wax.help.md` y otros veinte en distintas carpetas. El repositorio también tiene actas y manuales que terminan en `.md`. ¿Qué patrón aplica una regla a todos los textos de ayuda y a ningún otro archivo?',
              en: 'A car wash chain’s app keeps its help texts next to each screen: `pay/pay.help.md`, `wash/extras/wax.help.md` and twenty more in different folders. The repository also has meeting notes and manuals that end in `.md`. Which pattern applies a rule to every help text and to no other file?',
            },
            options: [
              {
                id: 'any-markdown',
                text: { es: '`**/*.md`', en: '`**/*.md`' },
                correct: false,
                why: {
                  es: 'Reúne todos los textos de ayuda, y también las actas y los manuales. La regla se cargaría en trabajos que no la necesitan.',
                  en: 'It brings in every help text, and the meeting notes and manuals too. The rule would load in work that doesn’t need it.',
                },
              },
              {
                id: 'one-level',
                text: { es: '`*/*.help.md`', en: '`*/*.help.md`' },
                correct: false,
                why: {
                  es: 'Solo baja una carpeta desde la raíz. Coincide con `pay/pay.help.md` y se pierde `wash/extras/wax.help.md`, que está en una subcarpeta.',
                  en: 'It goes down only one folder from the root. It matches `pay/pay.help.md` and misses `wash/extras/wax.help.md`, which is in a subfolder.',
                },
              },
              {
                id: 'help-folder',
                text: { es: '`help/**/*`', en: '`help/**/*`' },
                correct: false,
                why: {
                  es: 'Describe una carpeta `help/` en la raíz, y estos textos están junto a sus pantallas. Ningún archivo coincide, así que la regla nunca se cargaría.',
                  en: 'It describes a `help/` folder at the root, and these texts sit next to their screens. No file matches, so the rule would never load.',
                },
              },
              {
                id: 'by-ending',
                text: { es: '`**/*.help.md`', en: '`**/*.help.md`' },
                correct: true,
                why: {
                  es: 'Busca, en cualquier carpeta, el final que comparten los textos de ayuda. Las actas terminan en `.md`, pero no en `.help.md`.',
                  en: 'It looks, in any folder, for the ending the help texts share. The meeting notes end in `.md`, but not in `.help.md`.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'place-or-type',
      title: {
        es: 'Un CLAUDE.md reúne solo por lugar; un patrón, también por tipo de archivo',
        en: 'A CLAUDE.md groups only by place, a pattern by type of file too',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Greta podría haber puesto un `CLAUDE.md` con las mismas convenciones en `api/`, en `web/` y en cada carpeta con pruebas. Claude las recibiría. Pero con el primer cambio habría que corregir todas las copias, y una carpeta recién creada empezaría sin ninguna.',
            en: 'Greta could have put a `CLAUDE.md` with the same conventions in `api/`, in `web/` and in every folder that has tests. Claude would get them. But the first change would mean correcting every copy, and a brand new folder would start without one.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Para convenciones que valen en archivos repartidos por todo el código, la guía del examen pide elegir reglas por ruta en lugar de un `CLAUDE.md` en cada subcarpeta.[^ccar-f-guide] El `CLAUDE.md` de una carpeta conviene cuando el equipo dueño de esa carpeta mantiene ahí sus propias convenciones.[^cc-large-codebases] Las de Terraform podían ir de las dos formas, y Greta eligió la regla para tener todo en un mismo sitio.',
            en: 'For conventions that apply to files spread across the codebase, the exam guide asks you to choose path-specific rules over a `CLAUDE.md` in each subfolder.[^ccar-f-guide] A folder’s `CLAUDE.md` is a good fit when the team that owns that folder keeps its own conventions there.[^cc-large-codebases] The Terraform ones could go either way, and Greta chose the rule to have everything in one place.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Dónde escribir cada convención',
            en: 'Where to write each convention',
          },
          columns: [
            { es: 'La convención vale para', en: 'The convention applies to' },
            { es: 'Escríbala en', en: 'Write it in' },
            { es: 'Qué falla en otro sitio', en: 'What goes wrong elsewhere' },
          ],
          rows: [
            [
              {
                es: 'Un tipo de archivo que está en muchas carpetas',
                en: 'A type of file found in many folders',
              },
              {
                es: 'Una regla con un patrón como `**/*.test.ts`',
                en: 'A rule with a pattern such as `**/*.test.ts`',
              },
              {
                es: 'Con un `CLAUDE.md` por carpeta, hay copias que mantener iguales',
                en: 'With a `CLAUDE.md` per folder, there are copies to keep identical',
              },
            ],
            [
              {
                es: 'Una carpeta que tiene su propio equipo',
                en: 'One folder that has its own team',
              },
              {
                es: 'El `CLAUDE.md` de esa carpeta',
                en: 'That folder’s `CLAUDE.md`',
              },
              {
                es: 'En la raíz, ocupa contexto en el resto del trabajo',
                en: 'At the root, it takes up context in all the other work',
              },
            ],
            [
              {
                es: 'Cualquier trabajo en el repositorio',
                en: 'Any work in the repository',
              },
              {
                es: 'El `CLAUDE.md` de la raíz, o una regla sin `paths`',
                en: 'The root `CLAUDE.md`, or a rule without `paths`',
              },
              {
                es: 'Con `paths`, falta cuando ningún archivo coincide',
                en: 'With `paths`, it’s missing when no file matches',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Dividir el `CLAUDE.md` de la raíz con títulos como «Solo para pruebas» no separa nada. El archivo se carga entero, y Claude tiene que deducir qué parte le toca. Pasar cada parte a otro archivo e importarlo con `@` desde `CLAUDE.md` tampoco ahorra, porque lo importado se carga con él.[^cc-memory] Con `paths`, decide la ruta del archivo.',
            en: 'Splitting the root `CLAUDE.md` with headings such as “Tests only” separates nothing. The whole file loads, and Claude has to work out which part applies. Moving each part to another file and importing it with `@` from `CLAUDE.md` saves nothing either, because imported files load along with it.[^cc-memory] With `paths`, the file’s path decides.',
          },
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'Una skill depende de que alguien la elija',
            en: 'A skill depends on someone choosing it',
          },
          body: {
            es: 'Una skill es un procedimiento guardado que una persona pide o que Claude decide usar.[^cc-skills] Para una convención que tiene que llegar con cierto tipo de archivo, la respuesta del examen es una regla con `paths`.[^ccar-f-guide] Hoy una skill también admite un campo `paths`,[^cc-skills] pero déjela para tareas que se repiten y material de consulta.[^cc-features]',
            en: 'A skill is a saved procedure that a person asks for or that Claude decides to use.[^cc-skills] For a convention that has to arrive with a certain type of file, the exam’s answer is a rule with `paths`.[^ccar-f-guide] Today a skill also accepts a `paths` field,[^cc-skills] but keep skills for repeated tasks and reference material.[^cc-features]',
          },
        },
      ],
    },
    {
      id: 'missing-or-extra',
      title: {
        es: 'Si la regla falta o sobra, mire primero la ruta',
        en: 'If a rule is missing or in the way, check the path first',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Greta escribió otra regla, para los textos de los botones, con `web/*.tsx`. Claude la cumplía en `web/form.tsx` y la pasaba por alto en `web/dates/day.tsx`. Antes de escribirla con más detalle, Greta comparó las dos rutas con el patrón. `web/*.tsx` no entra en las subcarpetas, así que con la segunda la regla no se había cargado. Cambió el patrón a `web/**/*.tsx` y dejó el texto como estaba.',
            en: 'Greta wrote another rule, for the text on buttons, with `web/*.tsx`. Claude followed it in `web/form.tsx` and missed it in `web/dates/day.tsx`. Before writing it in more detail, Greta compared the two paths with the pattern. `web/*.tsx` doesn’t go into subfolders, so for the second one the rule hadn’t loaded. She changed the pattern to `web/**/*.tsx` and left the text alone.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En el examen, `/memory` es el comando para ver qué archivos de instrucciones se cargaron.[^ccar-f-guide] Para las reglas con `paths`, la documentación de hoy recomienda el hook `InstructionsLoaded` para anotar qué archivo se cargó y por qué.[^cc-memory]',
            en: 'On the exam, `/memory` is the command for seeing which instruction files were loaded.[^ccar-f-guide] For rules with `paths`, today’s documentation recommends the `InstructionsLoaded` hook to record which file loaded and why.[^cc-memory]',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Del síntoma al arreglo',
            en: 'From the symptom to the fix',
          },
          columns: [
            { es: 'Qué se ve', en: 'What you see' },
            { es: 'Causa probable', en: 'Likely cause' },
            { es: 'Qué cambiar', en: 'What to change' },
          ],
          rows: [
            [
              {
                es: 'Falta en algunos archivos del mismo tipo',
                en: 'It’s missing for some files of the same type',
              },
              {
                es: 'El patrón nombra una carpeta, o no entra en las subcarpetas',
                en: 'The pattern names one folder, or doesn’t go into subfolders',
              },
              {
                es: 'Usar `**/` y el final del nombre',
                en: 'Use `**/` and the end of the name',
              },
            ],
            [
              {
                es: 'Dejó de cargarse al mover una carpeta',
                en: 'It stopped loading when a folder was moved',
              },
              {
                es: 'El patrón tiene la ruta anterior',
                en: 'The pattern has the old path',
              },
              { es: 'Poner la ruta nueva', en: 'Put in the new path' },
            ],
            [
              {
                es: 'Se carga en todas las sesiones',
                en: 'It loads in every session',
              },
              {
                es: 'No hay `paths`, se llama de otra forma o el YAML tiene un error[^cc-memory]',
                en: 'There’s no `paths`, it has another name or the YAML has an error[^cc-memory]',
              },
              { es: 'Corregir el encabezado', en: 'Correct the frontmatter' },
            ],
            [
              {
                es: 'Se carga con archivos que no le tocan',
                en: 'It loads with files it isn’t for',
              },
              {
                es: 'El patrón es muy amplio, como `**/*.ts`',
                en: 'The pattern is too wide, such as `**/*.ts`',
              },
              {
                es: 'Agregar la carpeta o un final más preciso',
                en: 'Add the folder or a more precise ending',
              },
            ],
            [
              {
                es: 'En una sesión larga, dejó de cumplirse',
                en: 'In a long session, Claude stopped following it',
              },
              {
                es: 'La [[compaction|compactación]] (compaction) la resumió con la conversación',
                en: '[[compaction|Compaction]] (compactación) summarized it along with the conversation',
              },
              {
                es: 'Volver a un archivo que coincide, o quitar `paths` si debe estar siempre',
                en: 'Go back to a matching file, or remove `paths` if it must always be there',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'La compactación resume una conversación larga para liberar contexto. Después, Claude Code vuelve a cargar el `CLAUDE.md` de la raíz, y una regla con `paths` espera a que Claude toque otra vez un archivo que coincida.[^cc-context-window]',
            en: 'Compaction summarizes a long conversation to free up context. Afterwards, Claude Code loads the root `CLAUDE.md` again, and a rule with `paths` waits until Claude touches a matching file once more.[^cc-context-window]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Un archivo puede coincidir con varias reglas, y entonces se cargan todas. Si dos se contradicen, Claude puede seguir cualquiera de las dos.[^cc-memory]',
            en: 'One file can match several rules, and then they all load. If two contradict each other, Claude may follow either one.[^cc-memory]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Si la regla se cargó y Claude no la cumple, el problema no es el patrón. Una regla orienta a Claude, pero Claude Code no obliga a cumplirla.[^cc-claude-directory] Redáctela de forma más concreta o, si no admite excepciones, use un permiso o un hook.',
            en: 'If the rule loaded and Claude doesn’t follow it, the pattern isn’t the problem. A rule guides Claude, but Claude Code doesn’t enforce it.[^cc-claude-directory] Make it more specific or, if it allows no exceptions, use a permission or a hook.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Dos meses después, la empresa pidió una app para celulares y Greta creó `mobile/`. No tocó ninguna instrucción. Claude leyó una prueba de `api/` como modelo, la regla se cargó, y `mobile/booking.test.ts` salió con el caso de cero noches.',
            en: 'Two months later, the company asked for a phone app and Greta created `mobile/`. She didn’t touch any instructions. Claude read a test in `api/` as a model, the rule loaded, and `mobile/booking.test.ts` came out with the zero nights case in it.',
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'Una regla de `.claude/rules/` con `paths` se carga cuando Claude trabaja con un archivo que coincide. En el resto del trabajo no ocupa contexto.',
      en: 'A rule in `.claude/rules/` with `paths` loads when Claude works with a matching file. In the rest of the work it takes up no context.',
    },
    {
      es: 'Para un tipo de archivo repartido en muchas carpetas, use un patrón como `**/*.test.tsx`. Un `CLAUDE.md` por carpeta obliga a mantener copias.',
      en: 'For a type of file spread over many folders, use a pattern such as `**/*.test.tsx`. A `CLAUDE.md` per folder leaves you with copies to maintain.',
    },
    {
      es: 'El `CLAUDE.md` de una carpeta conviene cuando las convenciones son de esa carpeta y las mantiene su propio equipo.',
      en: 'A folder’s `CLAUDE.md` is a good fit when the conventions belong to that folder and its own team looks after them.',
    },
    {
      es: 'Sin `paths`, una regla se carga en todas las sesiones, igual que el `CLAUDE.md` de la raíz. Repartir en archivos no ahorra tokens.',
      en: 'Without `paths`, a rule loads in every session, just like the root `CLAUDE.md`. Splitting into files saves no tokens.',
    },
    {
      es: 'Si una regla se cumple en unos archivos y en otros no, compare sus rutas con el patrón antes de reescribir el texto.',
      en: 'If a rule is followed in some files and not in others, compare their paths with the pattern before you rewrite the text.',
    },
  ],
  terms: [
    {
      id: 'context',
      term: { es: 'contexto', en: 'context' },
      definition: {
        es: 'Todo lo que el modelo tiene a la vista mientras trabaja: instrucciones, conversación y archivos leídos. Se mide en tokens y tiene un límite.',
        en: 'Everything the model has in view while it works: instructions, conversation and the files it has read. It’s measured in tokens and has a limit.',
      },
    },
    {
      id: 'path-rule',
      term: { es: 'regla por ruta', en: 'path-specific rule' },
      definition: {
        es: 'Archivo de `.claude/rules/` con un campo `paths`. Sus instrucciones se cargan solo cuando Claude trabaja con un archivo que coincide. En inglés también se llama path-scoped rule.',
        en: 'A file in `.claude/rules/` with a `paths` field. Its instructions load only when Claude works with a matching file. It’s also called a path-scoped rule.',
      },
    },
    {
      id: 'glob',
      term: { es: 'patrón', en: 'glob pattern' },
      definition: {
        es: 'Ruta con comodines que describe muchos archivos a la vez. `*` vale por cualquier nombre y `**`, por cualquier número de carpetas.',
        en: 'A path with wildcards that describes many files at once. `*` stands for any name and `**` for any number of folders.',
      },
    },
    {
      id: 'frontmatter',
      term: { es: 'encabezado', en: 'frontmatter' },
      definition: {
        es: 'Datos en YAML al principio de un archivo, entre dos líneas con tres guiones. En una regla lleva el campo `paths`.',
        en: 'Data in YAML at the top of a file, between two lines of three dashes. In a rule it holds the `paths` field.',
      },
    },
    {
      id: 'compaction',
      term: { es: 'compactación', en: 'compaction' },
      definition: {
        es: 'Resumen de una conversación larga para liberar contexto. Claude Code lo hace al acercarse al límite o con el comando `/compact`.',
        en: 'A summary of a long conversation that frees up context. Claude Code makes one as it nears the limit or when you run `/compact`.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-trail-maps',
      type: 'single',
      objective: 'read-patterns',
      prompt: {
        es: 'Una app de senderos tiene una regla con `paths: ["maps/**/*"]`, y la carpeta `.claude/` está en la raíz del repositorio. ¿Con cuál de estos archivos se carga la regla cuando Claude lo cambia?',
        en: 'A hiking trails app has a rule with `paths: ["maps/**/*"]`, and the `.claude/` folder is at the root of the repository. Which of these files loads the rule when Claude changes it?',
      },
      hint: {
        es: 'Lea cada ruta desde la raíz y mire con qué carpeta empieza.',
        en: 'Read each path from the root and look at which folder it starts with.',
      },
      options: [
        {
          id: 'inner-maps-folder',
          text: { es: '`web/maps/legend.ts`', en: '`web/maps/legend.ts`' },
          correct: false,
          why: {
            es: 'Su carpeta `maps/` está dentro de `web/`, y el patrón describe la que está en la raíz. Para incluirla haría falta `**/maps/**/*`.',
            en: 'Its `maps/` folder is inside `web/`, and the pattern describes the one at the root. To include it you would need `**/maps/**/*`.',
          },
        },
        {
          id: 'deep-in-maps',
          text: {
            es: '`maps/north/winter/routes.json`',
            en: '`maps/north/winter/routes.json`',
          },
          correct: true,
          why: {
            es: 'La ruta empieza por `maps/`, y `**` acepta las subcarpetas que haya en medio. El patrón no pide ningún tipo de archivo, así que un `.json` también coincide.',
            en: 'The path starts with `maps/`, and `**` accepts whatever subfolders come in between. The pattern doesn’t ask for a type of file, so a `.json` matches too.',
          },
        },
        {
          id: 'maps-in-file-name',
          text: { es: '`web/maps.config.ts`', en: '`web/maps.config.ts`' },
          correct: false,
          why: {
            es: 'Aquí `maps` es parte del nombre de un archivo. El patrón pide una carpeta con ese nombre al principio de la ruta.',
            en: 'Here `maps` is part of a file’s name. The pattern asks for a folder with that name at the start of the path.',
          },
        },
        {
          id: 'about-maps',
          text: {
            es: '`docs/guides/drawing-the-maps.md`',
            en: '`docs/guides/drawing-the-maps.md`',
          },
          correct: false,
          why: {
            es: 'El archivo habla de mapas, pero Claude Code compara rutas y no temas. Esta empieza por `docs/`.',
            en: 'The file is about maps, but Claude Code compares paths, not topics. This one starts with `docs/`.',
          },
        },
      ],
    },
    {
      id: 'practice-locker-translations',
      type: 'single',
      objective: 'choose-place',
      prompt: {
        es: 'Una empresa de casilleros inteligentes escribió en `pickup/CLAUDE.md` cómo deben ser sus archivos de traducción, que terminan en `.i18n.json`. En `pickup/`, Claude lo sigue. En otras doce carpetas con traducciones, escribe las claves de otra manera, y cada mes se agrega alguna carpeta más. ¿Qué explica la diferencia y qué conviene hacer?',
        en: 'A smart locker company wrote in `pickup/CLAUDE.md` how its translation files, which end in `.i18n.json`, should look. In `pickup/`, Claude follows it. In twelve other folders with translations, it writes the keys another way, and another folder or two is added every month. What explains the difference, and what should the team do?',
      },
      hint: {
        es: 'El mismo texto funciona en una carpeta y en doce no. Piense en cuándo se carga el `CLAUDE.md` de una carpeta.',
        en: 'The same text works in one folder and not in twelve. Think about when a folder’s `CLAUDE.md` loads.',
      },
      options: [
        {
          id: 'copy-to-twelve',
          text: {
            es: 'A las otras carpetas les falta el archivo. Conviene copiarlo en las doce.',
            en: 'The other folders don’t have the file. Copy it into all twelve.',
          },
          correct: false,
          why: {
            es: 'Claude recibiría las convenciones, pero habría trece copias que corregir con cada cambio. Y la carpeta del mes siguiente empezaría sin ninguna.',
            en: 'Claude would get the conventions, but there would be thirteen copies to correct with every change. And next month’s folder would start without one.',
          },
        },
        {
          id: 'unclear-text',
          text: {
            es: 'El texto es poco claro. Conviene agregarle ejemplos de claves correctas.',
            en: 'The text isn’t clear. Add examples of correct keys to it.',
          },
          correct: false,
          why: {
            es: 'En las otras carpetas Claude no recibe el texto, y mejorar la redacción no cambia eso. En `pickup/`, ese mismo texto funciona.',
            en: 'In the other folders Claude doesn’t receive the text, and better wording doesn’t change that. In `pickup/`, that same text works.',
          },
        },
        {
          id: 'mention-each-time',
          text: {
            es: 'Claude no sabe que existe. Conviene nombrarlo al pedir cada traducción.',
            en: 'Claude doesn’t know it exists. Mention it with every translation request.',
          },
          correct: false,
          why: {
            es: 'Dependería de que cada persona se acuerde todas las veces. Una regla con `paths` llega sin que nadie la pida.',
            en: 'That would depend on every person remembering every time. A rule with `paths` arrives without anyone asking.',
          },
        },
        {
          id: 'rule-by-ending',
          text: {
            es: 'El archivo vale para su carpeta. Conviene una regla con `**/*.i18n.json`.',
            en: 'The file applies to its own folder. Use a rule with `**/*.i18n.json`.',
          },
          correct: true,
          why: {
            es: 'El `CLAUDE.md` de una carpeta se carga con los archivos de esa carpeta, y las traducciones están en trece. El patrón las reúne por el final del nombre, también en las carpetas que se creen después.',
            en: 'A folder’s `CLAUDE.md` loads with that folder’s files, and the translations are in thirteen. The pattern brings them together by how their names end, including in folders created later.',
          },
        },
      ],
    },
    {
      id: 'practice-fireworks-headings',
      type: 'single',
      objective: 'choose-place',
      prompt: {
        es: 'El `CLAUDE.md` de una empresa de fuegos artificiales tiene tres títulos: «Solo para reportes», «Solo para pruebas» y «Solo para la base de datos». Ayer Claude guardó unas fechas en la base de datos con el formato que el archivo pide para los reportes. ¿Qué cambio evita que reciba las convenciones de los reportes cuando trabaja en otra cosa?',
        en: 'A fireworks company’s `CLAUDE.md` has three headings: “Reports only”, “Tests only” and “Database only”. Yesterday Claude saved some dates in the database in the format that the file asks for in reports. Which change keeps it from getting the report conventions when it’s working on something else?',
      },
      hint: {
        es: 'Un título es texto que Claude lee. Busque la opción en la que esas convenciones no llegan a cargarse.',
        en: 'A heading is text that Claude reads. Look for the option in which those conventions never load.',
      },
      options: [
        {
          id: 'three-imports',
          text: {
            es: 'Pasar cada sección a un archivo en `docs/` e importar los tres con `@` desde `CLAUDE.md`.',
            en: 'Move each section to a file in `docs/` and import all three with `@` from `CLAUDE.md`.',
          },
          correct: false,
          why: {
            es: 'Lo que se importa se carga entero junto con `CLAUDE.md`.[^cc-memory] Claude recibiría las mismas tres secciones al empezar.',
            en: 'Imported files load in full along with `CLAUDE.md`.[^cc-memory] Claude would get the same three sections at the start.',
          },
        },
        {
          id: 'three-path-rules',
          text: {
            es: 'Pasar cada sección a una regla en `.claude/rules/` y poner en `paths` los patrones de sus archivos.',
            en: 'Move each section to a rule in `.claude/rules/` and put the patterns of its files in `paths`.',
          },
          correct: true,
          why: {
            es: 'La ruta del archivo decide qué convenciones se cargan, y Claude no tiene que deducirlo de un título. Mientras trabaja en la base de datos, las de los reportes no entran.',
            en: 'The file’s path decides which conventions load, and Claude doesn’t have to work it out from a heading. While it works on the database, the ones for reports stay out.',
          },
        },
        {
          id: 'folders-in-headings',
          text: {
            es: 'Escribir bajo cada título las carpetas que abarca y pedirle a Claude que las revise antes de aplicarlo.',
            en: 'Write under each heading the folders it covers and ask Claude to check them before applying it.',
          },
          correct: false,
          why: {
            es: 'Las tres secciones seguirían en el contexto, y acertar dependería otra vez de Claude. `paths` hace esa comparación antes de cargar nada.',
            en: 'All three sections would still be in the context, and getting it right would depend on Claude again. `paths` makes that comparison before anything loads.',
          },
        },
        {
          id: 'one-shared-list',
          text: {
            es: 'Unir las tres secciones en una sola lista de convenciones que sirva para cualquier archivo.',
            en: 'Merge the three sections into a single list of conventions that works for any file.',
          },
          correct: false,
          why: {
            es: 'Las convenciones son distintas porque los archivos lo son. En una sola lista, Claude tendría menos pistas todavía de cuál aplicar.',
            en: 'The conventions are different because the files are. In a single list, Claude would have even fewer clues about which one to apply.',
          },
        },
      ],
    },
    {
      id: 'practice-yoga-audio',
      type: 'single',
      objective: 'diagnose-rule',
      prompt: {
        es: 'Una academia de yoga tiene una regla para los guiones de sus audios, que están en `audio/` y terminan en `.voice.ts`. El encabezado dice `paths: ["**/*.ts"]`. En los guiones, Claude la cumple bien. Pero también la recibe al cambiar pagos y horarios, y hace poco empezó un mensaje de error con un saludo. ¿Qué conviene cambiar?',
        en: 'A yoga studio has a rule for the scripts of its audio classes, which are in `audio/` and end in `.voice.ts`. The frontmatter says `paths: ["**/*.ts"]`. In the scripts, Claude follows it well. But it also gets the rule when it changes payments and schedules, and recently it started an error message with a greeting. What should the studio change?',
      },
      hint: {
        es: 'La regla se cumple donde debe. Mire qué otros archivos describe su patrón.',
        en: 'The rule works where it should. Look at which other files its pattern describes.',
      },
      options: [
        {
          id: 'softer-rule',
          text: {
            es: 'El texto de la regla, para que pida los saludos con menos insistencia.',
            en: 'The text of the rule, so that it insists less on greetings.',
          },
          correct: false,
          why: {
            es: 'Los guiones perderían algo que hoy sale bien, y la regla seguiría llegando a los pagos. Lo que hay que corregir es cuándo se carga.',
            en: 'The scripts would lose something that works today, and the rule would still reach payments. What needs correcting is when it loads.',
          },
        },
        {
          id: 'move-to-root',
          text: {
            es: 'El lugar, para que las convenciones estén en una sección del `CLAUDE.md` de la raíz.',
            en: 'The place, so that the conventions are in a section of the root `CLAUDE.md`.',
          },
          correct: false,
          why: {
            es: 'Ahí se cargarían en todas las sesiones, también en las que no tocan TypeScript. Sobrarían en más sitios que ahora.',
            en: 'There they would load in every session, even the ones that don’t touch TypeScript. They would be in the way in more places than now.',
          },
        },
        {
          id: 'narrower-pattern',
          text: {
            es: 'El patrón, para que diga `audio/**/*.voice.ts` y coincida solo con los guiones.',
            en: 'The pattern, so that it says `audio/**/*.voice.ts` and matches only the scripts.',
          },
          correct: true,
          why: {
            es: '`**/*.ts` coincide con todo el TypeScript del repositorio, también con el de pagos y horarios. Con la carpeta y el final del nombre, la regla se carga solo con los guiones.',
            en: '`**/*.ts` matches all the TypeScript in the repository, including payments and schedules. With the folder and the end of the name, the rule loads only with the scripts.',
          },
        },
        {
          id: 'second-rule-of-exceptions',
          text: {
            es: 'El número de reglas, con otra que anule los saludos en pagos y en horarios.',
            en: 'The number of rules, with another that cancels greetings in payments and schedules.',
          },
          correct: false,
          why: {
            es: 'Cada carpeta nueva pediría otra excepción, y las dos reglas se cargarían juntas con instrucciones contrarias. Un patrón más estrecho quita la causa.',
            en: 'Every new folder would need another exception, and both rules would load together with opposite instructions. A narrower pattern removes the cause.',
          },
        },
      ],
    },
    {
      id: 'practice-film-cards',
      type: 'single',
      objective: 'diagnose-rule',
      prompt: {
        es: 'En una filmoteca, una regla con `paths: ["**/*.card.tsx"]` pide el año junto al título de cada película. En una sesión larga, Claude la sigue en nueve archivos. El programador ejecuta `/compact`, que resume la conversación. Después pide en el chat un ejemplo de ficha, sin que Claude abra ningún archivo, y el ejemplo sale sin el año. ¿Qué explica el fallo?',
        en: 'At a film archive, a rule with `paths: ["**/*.card.tsx"]` asks for the year next to each film’s title. In a long session, Claude follows it in nine files. The developer runs `/compact`, which summarizes the conversation. Then he asks in the chat for a sample card, with no file opened, and the sample has no year. What explains the failure?',
      },
      hint: {
        es: 'Compare los nueve archivos con la última petición. ¿Qué archivo tocó Claude esta vez?',
        en: 'Compare the nine files with the last request. Which file did Claude touch this time?',
      },
      options: [
        {
          id: 'gone-with-summary',
          text: {
            es: 'La regla quedó en la parte resumida, y desde entonces Claude no ha tocado un archivo que coincida.',
            en: 'The rule was in the part that got summarized, and Claude hasn’t touched a matching file since.',
          },
          correct: true,
          why: {
            es: 'Una regla con `paths` entra en la conversación con un archivo que coincide, y el resumen se la lleva con lo demás.[^cc-context-window] Volverá en cuanto Claude lea o cambie un `.card.tsx`.',
            en: 'A rule with `paths` enters the conversation along with a matching file, and the summary takes it away with everything else.[^cc-context-window] It will be back as soon as Claude reads or changes a `.card.tsx`.',
          },
        },
        {
          id: 'less-attention',
          text: {
            es: 'La regla sigue en el contexto, pero después de nueve archivos Claude le presta menos atención.',
            en: 'The rule is still in the context, but after nine files Claude pays less attention to it.',
          },
          correct: false,
          why: {
            es: 'Después de `/compact`, la regla ya no está en el contexto, porque se resumió con el resto de la conversación.',
            en: 'After `/compact`, the rule is no longer in the context, because it was summarized with the rest of the conversation.',
          },
        },
        {
          id: 'must-be-named',
          text: {
            es: 'Después de un resumen, una regla por ruta vuelve solo si alguien la nombra, y nadie lo hizo.',
            en: 'After a summary, a path-specific rule comes back only if someone names it, and nobody did.',
          },
          correct: false,
          why: {
            es: 'Nadie tiene que nombrarla. Claude Code la carga otra vez cuando Claude lee o cambia un archivo que coincide, igual que la primera vez.',
            en: 'Nobody has to name it. Claude Code loads it again when Claude reads or changes a matching file, just like the first time.',
          },
        },
        {
          id: 'pattern-moved',
          text: {
            es: 'El patrón dejó de coincidir, porque después de un resumen las rutas se cuentan desde otra carpeta.',
            en: 'The pattern stopped matching, because after a summary paths are counted from a different folder.',
          },
          correct: false,
          why: {
            es: 'Las rutas se cuentan desde la carpeta que contiene `.claude`, y un resumen no la mueve.',
            en: 'Paths are counted from the folder that contains `.claude`, and a summary doesn’t move it.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-dubbing-timing',
      type: 'single',
      objective: 'write-scoped-rule',
      prompt: {
        es: 'En un estudio de doblaje, los archivos que calculan tiempos terminan en `.sync.ts` y están en nueve carpetas, entre muchos archivos de otro tipo. Sus convenciones ocupan 80 líneas, y solo una de cada diez sesiones toca esos archivos. El equipo quiere que Claude las reciba cada vez que trabaje con uno, sin que nadie las pida, y que no ocupen contexto en las demás sesiones. ¿Qué diseño cumple todo eso?',
        en: 'At a dubbing studio, the files that work out timing end in `.sync.ts` and are in nine folders, among many files of other types. Their conventions take up 80 lines, and only one session in ten touches those files. The team wants Claude to get them every time it works with one, without anyone asking, and wants them to take up no context in the other sessions. Which design does all of that?',
      },
      options: [
        {
          id: 'skill-with-description',
          text: {
            es: 'Una skill llamada `sync-conventions`, con las 80 líneas y una descripción de cuándo usarla.',
            en: 'A skill called `sync-conventions`, with the 80 lines and a description of when to use it.',
          },
          correct: false,
          why: {
            es: 'Depende de que alguien la pida o de que Claude la elija. El equipo necesita que las convenciones lleguen cada vez, y con `paths` la carga depende solo de la ruta del archivo.',
            en: 'It depends on someone asking for it or on Claude choosing it. The team needs the conventions to arrive every time, and with `paths` loading depends only on the file’s path.',
          },
        },
        {
          id: 'rule-named-sync',
          text: {
            es: 'Un archivo `.claude/rules/sync.md`, con las 80 líneas y sin encabezado, porque el nombre ya indica el tema.',
            en: 'A file `.claude/rules/sync.md`, with the 80 lines and no frontmatter, because its name gives the topic.',
          },
          correct: false,
          why: {
            es: 'El nombre del archivo no limita cuándo se carga. Sin `paths`, la regla entra al empezar, también en las nueve sesiones que no la necesitan.',
            en: 'The file’s name doesn’t limit when it loads. Without `paths`, the rule comes in at the start, even in the nine sessions that don’t need it.',
          },
        },
        {
          id: 'rule-with-paths',
          text: {
            es: 'Un archivo en `.claude/rules/`, con `paths: ["**/*.sync.ts"]` en el encabezado y las 80 líneas debajo.',
            en: 'A file in `.claude/rules/`, with `paths: ["**/*.sync.ts"]` in the frontmatter and the 80 lines below it.',
          },
          correct: true,
          why: {
            es: 'El patrón encuentra esos archivos en cualquier carpeta, y Claude Code carga la regla sin que nadie la pida. En las otras nueve sesiones, las 80 líneas quedan fuera.',
            en: 'The pattern finds those files in any folder, and Claude Code loads the rule without anyone asking. In the other nine sessions, the 80 lines stay out.',
          },
        },
        {
          id: 'rule-with-folders',
          text: {
            es: 'Un archivo en `.claude/rules/`, con las nueve carpetas en `paths`, una por línea, y las 80 líneas debajo.',
            en: 'A file in `.claude/rules/`, with the nine folders in `paths`, one per line, and the 80 lines below it.',
          },
          correct: false,
          why: {
            es: 'Se cargaría también con los archivos de otro tipo que hay en esas carpetas. Y faltaría cuando apareciera un `.sync.ts` en una carpeta que no está en la lista.',
            en: 'It would also load with the files of other types in those folders. And it would be missing once a `.sync.ts` turned up in a folder that isn’t on the list.',
          },
        },
      ],
    },
    {
      id: 'quiz-traffic-light-reports',
      type: 'single',
      objective: 'write-scoped-rule',
      prompt: {
        es: 'Una empresa que instala semáforos guarda las convenciones de sus informes en `.claude/rules/reports.md`. El encabezado dice `files: ["**/*.report.ts"]`. No aparece ningún error, pero la regla se carga en todas las sesiones, también en las que no tocan informes. ¿Qué corrige el problema?',
        en: 'A company that installs traffic lights keeps the conventions for its reports in `.claude/rules/reports.md`. The frontmatter says `files: ["**/*.report.ts"]`. No error appears, but the rule loads in every session, even the ones that don’t touch reports. What fixes the problem?',
      },
      options: [
        {
          id: 'rename-field',
          text: {
            es: 'Cambiar `files` por `paths` en el encabezado y dejar el mismo patrón.',
            en: 'Change `files` to `paths` in the frontmatter and keep the same pattern.',
          },
          correct: true,
          why: {
            es: '`paths` es el único campo que Claude Code lee en una regla, y los demás los ignora sin avisar.[^cc-memory] Sin él, la regla se carga al empezar cada sesión.',
            en: '`paths` is the only field Claude Code reads in a rule, and it ignores the rest without a warning.[^cc-memory] Without it, the rule loads at the start of every session.',
          },
        },
        {
          id: 'folder-pattern',
          text: {
            es: 'Cambiar el patrón por `reports/**/*` y dejar el mismo campo `files`.',
            en: 'Change the pattern to `reports/**/*` and keep the same `files` field.',
          },
          correct: false,
          why: {
            es: 'El patrón ya describe los informes. Claude Code no llega a leerlo, porque está en un campo que no conoce.',
            en: 'The pattern already describes the reports. Claude Code never gets to read it, because it’s in a field it doesn’t know.',
          },
        },
        {
          id: 'import-it',
          text: {
            es: 'Pasar el archivo a `docs/` e importarlo con `@` desde el `CLAUDE.md` de la raíz.',
            en: 'Move the file to `docs/` and import it with `@` from the root `CLAUDE.md`.',
          },
          correct: false,
          why: {
            es: 'Un archivo importado se carga completo junto con `CLAUDE.md`, al empezar. Las convenciones seguirían en todas las sesiones.',
            en: 'An imported file loads in full along with `CLAUDE.md`, at the start. The conventions would still be in every session.',
          },
        },
        {
          id: 'first-line-note',
          text: {
            es: 'Escribir en la primera línea de la regla que Claude la aplique solo a informes.',
            en: 'Write on the first line of the rule that Claude should apply it only to reports.',
          },
          correct: false,
          why: {
            es: 'Claude leería esa línea con la regla ya cargada. El contexto quedaría igual de ocupado, con una línea más.',
            en: 'Claude would read that line with the rule already loaded. The context would be just as full, plus one line.',
          },
        },
      ],
    },
    {
      id: 'quiz-old-and-new-tests',
      type: 'single',
      objective: 'read-patterns',
      prompt: {
        es: 'En una empresa de maquinaria agrícola, las pruebas antiguas terminan en `.spec.ts` y las nuevas, en `.test.ts`. Hay de las dos en todas las carpetas, junto al código que revisan. La regla de las pruebas tiene `paths: ["**/*.test.ts"]`, y Claude no la sigue en las antiguas. ¿Qué cambio cubre todas las pruebas, con un solo texto que mantener y sin cargar la regla con el resto del código?',
        en: 'At a farm machinery company, the old tests end in `.spec.ts` and the new ones in `.test.ts`. There are both in every folder, next to the code they check. The rule for tests has `paths: ["**/*.test.ts"]`, and Claude doesn’t follow it in the old ones. Which change covers every test, with a single text to maintain and without loading the rule for the rest of the code?',
      },
      options: [
        {
          id: 'all-typescript',
          text: {
            es: 'Cambiar el patrón por `**/*.ts`, que coincide con las dos terminaciones.',
            en: 'Change the pattern to `**/*.ts`, which matches both endings.',
          },
          correct: false,
          why: {
            es: 'Coincide con las dos, y también con todo el código que no es prueba. La regla se cargaría casi siempre.',
            en: 'It matches both, and all the code that isn’t a test as well. The rule would load nearly all the time.',
          },
        },
        {
          id: 'second-rule-file',
          text: {
            es: 'Crear otra regla con el mismo texto y con `paths: ["**/*.spec.ts"]`.',
            en: 'Create another rule with the same text and with `paths: ["**/*.spec.ts"]`.',
          },
          correct: false,
          why: {
            es: 'Cubriría todas las pruebas, pero con dos copias del texto. Cuando alguien corrija solo una, las antiguas y las nuevas seguirán convenciones distintas.',
            en: 'It would cover every test, but with two copies of the text. Once someone corrects only one of them, old and new tests will follow different conventions.',
          },
        },
        {
          id: 'tests-folder',
          text: {
            es: 'Cambiar el patrón por `tests/**/*`, que abarca una carpeta entera.',
            en: 'Change the pattern to `tests/**/*`, which covers a whole folder.',
          },
          correct: false,
          why: {
            es: 'Estas pruebas están junto al código y no en una carpeta `tests/` de la raíz. La regla dejaría de cargarse también con las nuevas.',
            en: 'These tests sit next to the code, not in a `tests/` folder at the root. The rule would stop loading for the new ones too.',
          },
        },
        {
          id: 'two-patterns',
          text: {
            es: 'Agregar `**/*.spec.ts` a la lista de `paths`, junto al patrón actual.',
            en: 'Add `**/*.spec.ts` to the `paths` list, next to the current pattern.',
          },
          correct: true,
          why: {
            es: '`paths` admite varios patrones, y basta con que el archivo coincida con uno.[^cc-memory] Las convenciones siguen escritas una sola vez.',
            en: '`paths` accepts several patterns, and a file only has to match one of them.[^cc-memory] The conventions are still written only once.',
          },
        },
      ],
    },
    {
      id: 'quiz-fire-station-screens',
      type: 'single',
      objective: 'read-patterns',
      prompt: {
        es: 'Una app para bomberos tiene una regla de accesibilidad. Debe cargarse con las pantallas de `public/`, que terminan en `.tsx` y están en esa carpeta y en sus subcarpetas. No debe cargarse con las pantallas de `admin/`, ni con las fotos que también hay en `public/`. ¿Qué patrón conviene?',
        en: 'An app for firefighters has an accessibility rule. It should load with the screens in `public/`, which end in `.tsx` and are in that folder and its subfolders. It shouldn’t load with the screens in `admin/`, or with the photos that are also in `public/`. Which pattern fits?',
      },
      options: [
        {
          id: 'place-and-type',
          text: { es: '`public/**/*.tsx`', en: '`public/**/*.tsx`' },
          correct: true,
          why: {
            es: 'Junta el lugar y el tipo de archivo. `public/` deja fuera `admin/`, `**` entra en las subcarpetas y `.tsx` deja fuera las fotos.',
            en: 'It combines the place and the type of file. `public/` leaves out `admin/`, `**` goes into the subfolders, and `.tsx` leaves out the photos.',
          },
        },
        {
          id: 'type-only',
          text: { es: '`**/*.tsx`', en: '`**/*.tsx`' },
          correct: false,
          why: {
            es: 'Reúne las pantallas de cualquier carpeta, y las de `admin/` también terminan en `.tsx`. Falta decir el lugar.',
            en: 'It brings in screens from any folder, and the ones in `admin/` end in `.tsx` too. It doesn’t say the place.',
          },
        },
        {
          id: 'place-only',
          text: { es: '`public/**/*`', en: '`public/**/*`' },
          correct: false,
          why: {
            es: 'Abarca todo lo que hay en `public/`, con las fotos incluidas. Falta decir el tipo de archivo.',
            en: 'It covers everything in `public/`, photos included. It doesn’t say the type of file.',
          },
        },
        {
          id: 'no-subfolders',
          text: { es: '`public/*.tsx`', en: '`public/*.tsx`' },
          correct: false,
          why: {
            es: 'Toma solo las pantallas que están directamente en `public/`. Las de sus subcarpetas se quedarían sin la regla.',
            en: 'It takes only the screens directly in `public/`. The ones in its subfolders would go without the rule.',
          },
        },
      ],
    },
    {
      id: 'quiz-hot-springs-pumps',
      type: 'single',
      objective: 'choose-place',
      prompt: {
        es: 'Un equipo programa las bombas de agua de un balneario en `pumps/` y copia esa carpeta completa en los repositorios de otros tres. Las convenciones del equipo valen solo para esa carpeta. Hoy están en el `CLAUDE.md` de la raíz del primer repositorio, y en los demás Claude no las recibe. ¿Dónde conviene escribirlas para que Claude las reciba en cada copia?',
        en: 'A team programs the water pumps of a hot springs resort in the `pumps/` folder, and copies the whole folder into the repositories of three others. The team’s conventions apply only to that folder. Today they are in the root `CLAUDE.md` of the first repository, and in the others Claude doesn’t get them. Where should the team write them so that Claude gets them in each copy?',
      },
      options: [
        {
          id: 'central-rule',
          text: {
            es: 'En `.claude/rules/pumps.md`, con `paths: ["pumps/**/*"]` en el encabezado.',
            en: 'In `.claude/rules/pumps.md`, with `paths: ["pumps/**/*"]` in the frontmatter.',
          },
          correct: false,
          why: {
            es: '`.claude/rules/` está en la raíz, fuera de la carpeta que el equipo copia. En el primer repositorio la regla funcionaría, y a los otros tres habría que llevarla aparte.',
            en: '`.claude/rules/` is at the root, outside the folder the team copies. In the first repository the rule would work, and it would have to be taken to the other three separately.',
          },
        },
        {
          id: 'folder-claude-md',
          text: {
            es: 'En `pumps/CLAUDE.md`, con el mismo texto que hoy está en la raíz.',
            en: 'In `pumps/CLAUDE.md`, with the same text that is at the root today.',
          },
          correct: true,
          why: {
            es: 'El archivo está dentro de la carpeta, así que va en cada copia, y Claude Code lo carga cuando Claude trabaja en ella. Conviene porque las convenciones son de una sola carpeta y las mantiene su propio equipo.[^cc-large-codebases]',
            en: 'The file is inside the folder, so it goes with each copy, and Claude Code loads it when Claude works there. It fits because the conventions belong to a single folder and its own team maintains them.[^cc-large-codebases]',
          },
        },
        {
          id: 'import-from-docs',
          text: {
            es: 'En `docs/pumps.md`, importado con `@` desde el `CLAUDE.md` de la raíz.',
            en: 'In `docs/pumps.md`, imported with `@` from the root `CLAUDE.md`.',
          },
          correct: false,
          why: {
            es: 'Ni `docs/` ni el `CLAUDE.md` de la raíz están en la carpeta que el equipo copia. Además, lo importado se carga en todas las sesiones, también en las que no tocan las bombas.',
            en: 'Neither `docs/` nor the root `CLAUDE.md` is in the folder the team copies. Imported files also load in every session, even the ones that don’t touch the pumps.',
          },
        },
        {
          id: 'folder-readme',
          text: {
            es: 'En `pumps/README.md`, bajo un título que diga «Instrucciones para Claude».',
            en: 'In `pumps/README.md`, under a heading that says “Instructions for Claude”.',
          },
          correct: false,
          why: {
            es: 'Iría con cada copia, pero Claude Code no carga un `README.md` como instrucciones. Claude lo leería solo si decide abrirlo o si alguien se lo pide.',
            en: 'It would go with each copy, but Claude Code doesn’t load a `README.md` as instructions. Claude would read it only if it decides to open it or if someone asks.',
          },
        },
      ],
    },
    {
      id: 'quiz-road-sign-commits',
      type: 'single',
      objective: 'choose-place',
      prompt: {
        es: 'Una empresa que señaliza carreteras quiere el número de la tarea en todos los mensajes de commit que escribe Claude. La convención está en una regla con `paths: ["**/*.ts"]`. Cuando un cambio es solo de imágenes o de documentos, el número falta. ¿Qué conviene hacer?',
        en: 'A road sign company wants the task number in every commit message Claude writes. The convention is in a rule with `paths: ["**/*.ts"]`. When a change is only to images or documents, the number is missing. What should the company do?',
      },
      options: [
        {
          id: 'more-patterns',
          text: {
            es: 'Agregar a `paths` los patrones de las imágenes y de los documentos que hay hoy.',
            en: 'Add to `paths` the patterns for the images and documents there are today.',
          },
          correct: false,
          why: {
            es: 'Fallaría con el próximo tipo de archivo. La convención depende de hacer un commit, y ningún patrón de archivos describe eso.',
            en: 'It would fail with the next type of file. The convention depends on making a commit, and no file pattern describes that.',
          },
        },
        {
          id: 'copies-per-folder',
          text: {
            es: 'Copiar la convención en un `CLAUDE.md` dentro de cada carpeta que reciba cambios.',
            en: 'Copy the convention into a `CLAUDE.md` inside each folder that gets changes.',
          },
          correct: false,
          why: {
            es: 'Serían muchas copias de una sola línea, y una carpeta nueva empezaría sin ella. Un archivo en la raíz llega a todo el repositorio.',
            en: 'That’s a lot of copies of a single line, and a new folder would start without it. One file at the root reaches the whole repository.',
          },
        },
        {
          id: 'repeat-in-rule',
          text: {
            es: 'Repetir la convención al principio y al final de la regla, para que Claude no la olvide.',
            en: 'Repeat the convention at the start and end of the rule, so Claude doesn’t forget it.',
          },
          correct: false,
          why: {
            es: 'Cuando el cambio es de imágenes, la regla no llega a cargarse. Claude no puede olvidar un texto que no recibió.',
            en: 'When the change is to images, the rule never loads. Claude can’t forget a text it didn’t get.',
          },
        },
        {
          id: 'to-the-root',
          text: {
            es: 'Pasar la convención al `CLAUDE.md` de la raíz, que se carga al empezar cada sesión.',
            en: 'Move the convention to the root `CLAUDE.md`, which loads at the start of every session.',
          },
          correct: true,
          why: {
            es: 'La convención vale para cualquier commit, sea cual sea el archivo que cambió. Lo que hace falta en todo el trabajo va en un lugar que se carga siempre.',
            en: 'The convention applies to any commit, whatever file changed. What all the work needs goes in a place that always loads.',
          },
        },
      ],
    },
    {
      id: 'quiz-market-folder-moved',
      type: 'single',
      objective: 'diagnose-rule',
      prompt: {
        es: 'Un mercado de agricultores que vende por internet movió su carpeta `web/` a `apps/web/`. Desde ese día, Claude no sigue la regla de los formularios, que tiene `paths: ["web/forms/**/*"]`. El texto de la regla no cambió, y la carpeta `.claude/` sigue en la raíz. ¿Qué conviene hacer primero?',
        en: 'A farmers’ market that sells online moved its `web/` folder to `apps/web/`. Since that day, Claude hasn’t followed the rule for forms, which has `paths: ["web/forms/**/*"]`. The text of the rule didn’t change, and the `.claude/` folder is still at the root. What should the team do first?',
      },
      options: [
        {
          id: 'rewrite-rule',
          text: {
            es: 'Reescribir la regla con ejemplos, porque Claude dejó de interpretarla bien.',
            en: 'Rewrite the rule with examples, because Claude no longer interprets it well.',
          },
          correct: false,
          why: {
            es: 'Claude ya no recibe la regla, y los ejemplos tampoco le llegarían. El mismo texto funcionaba el día anterior.',
            en: 'Claude no longer receives the rule, and the examples wouldn’t reach it either. The same text worked the day before.',
          },
        },
        {
          id: 'remove-paths',
          text: {
            es: 'Quitar `paths` de la regla, para que deje de depender de las carpetas.',
            en: 'Remove `paths` from the rule, so that it stops depending on folders.',
          },
          correct: false,
          why: {
            es: 'Claude volvería a recibirla, y también en todo el trabajo que no toca formularios. Corregir la ruta arregla el fallo y conserva el ahorro de contexto.',
            en: 'Claude would get it again, and also in all the work that doesn’t touch forms. Correcting the path fixes the failure and keeps the saving in context.',
          },
        },
        {
          id: 'update-pattern',
          text: {
            es: 'Cambiar el patrón a `apps/web/forms/**/*`, porque el actual no encuentra nada.',
            en: 'Change the pattern to `apps/web/forms/**/*`, because the current one finds nothing.',
          },
          correct: true,
          why: {
            es: 'En una regla del proyecto, las rutas se cuentan desde la carpeta que contiene `.claude`.[^cc-memory] Desde la raíz ya no existe `web/forms/`, así que la regla no llega a cargarse.',
            en: 'In a project rule, paths are counted from the folder that contains `.claude`.[^cc-memory] From the root there is no `web/forms/` any more, so the rule never loads.',
          },
        },
        {
          id: 'bigger-window',
          text: {
            es: 'Usar un modelo con una ventana de contexto mayor, porque la regla ya no cabe.',
            en: 'Use a model with a larger context window, because the rule no longer fits.',
          },
          correct: false,
          why: {
            es: 'Mover una carpeta no llena el contexto. La regla falta porque su patrón no coincide, y faltaría igual con más espacio.',
            en: 'Moving a folder doesn’t fill the context. The rule is missing because its pattern doesn’t match, and it would be just as missing with more room.',
          },
        },
      ],
    },
    {
      id: 'quiz-awning-units',
      type: 'single',
      objective: 'diagnose-rule',
      prompt: {
        es: 'Una fábrica de toldos tiene dos reglas. La de `paths: ["orders/**/*"]` pide las medidas en centímetros. La de `paths: ["**/*.test.ts"]` las pide en milímetros. En `orders/cut.test.ts`, Claude usa a veces una unidad y a veces la otra. ¿Qué ocurre y cómo se arregla?',
        en: 'An awning factory has two rules. The one with `paths: ["orders/**/*"]` asks for measurements in centimeters. The one with `paths: ["**/*.test.ts"]` asks for millimeters. In `orders/cut.test.ts`, Claude sometimes uses one unit and sometimes the other. What is happening, and how do you fix it?',
      },
      options: [
        {
          id: 'more-specific-wins',
          text: {
            es: 'Se carga solo la más específica, y Claude la olvida a ratos. Hay que escribirla en mayúsculas.',
            en: 'Only the more specific one loads, and Claude forgets it at times. Write it in capital letters.',
          },
          correct: false,
          why: {
            es: 'Ninguna regla deja fuera a otra por ser más específica. Con las mayúsculas, Claude seguiría recibiendo las dos unidades.',
            en: 'No rule shuts out another for being more specific. With capital letters, Claude would still be getting both units.',
          },
        },
        {
          id: 'both-load',
          text: {
            es: 'Se cargan las dos, porque el archivo coincide con ambos patrones. Las dos deben pedir la misma unidad.',
            en: 'Both load, because the file matches both patterns. Make them ask for the same unit.',
          },
          correct: true,
          why: {
            es: 'Las reglas que coinciden se suman, y ante dos instrucciones contrarias Claude puede seguir cualquiera.[^cc-memory] La contradicción se quita en el texto, cuando el equipo decide una unidad.',
            en: 'Rules that match add up, and with two opposite instructions Claude may follow either one.[^cc-memory] The contradiction goes away in the text, once the team settles on a unit.',
          },
        },
        {
          id: 'neither-loads',
          text: {
            es: 'No se carga ninguna, porque los patrones chocan. Hay que mover las pruebas a una carpeta aparte.',
            en: 'Neither loads, because the patterns clash. Move the tests to a folder of their own.',
          },
          correct: false,
          why: {
            es: 'Cada patrón se compara por separado con la ruta, y los dos coinciden. Las dos unidades que usa Claude son las que piden las reglas.',
            en: 'Each pattern is compared with the path on its own, and both match. The two units Claude uses are the ones the rules ask for.',
          },
        },
        {
          id: 'one-per-session',
          text: {
            es: 'Se carga una en cada sesión, la primera por orden alfabético. Hay que cambiar el nombre de los archivos.',
            en: 'One loads in each session, the first in alphabetical order. Change the names of the files.',
          },
          correct: false,
          why: {
            es: 'El nombre del archivo no decide qué regla se carga. Lo decide `paths`, y aquí coinciden los dos patrones en la misma sesión.',
            en: 'A file’s name doesn’t decide which rule loads. `paths` does, and here both patterns match in the same session.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-when-it-loads',
      front: {
        es: '¿Cuándo se carga una regla que tiene `paths`?',
        en: 'When does a rule that has `paths` load?',
      },
      back: {
        es: 'Cuando Claude trabaja con un archivo que coincide, por ejemplo al editarlo. No se carga al empezar la sesión.',
        en: 'When Claude works with a matching file, for example to edit it. It doesn’t load at the start of the session.',
      },
    },
    {
      id: 'card-no-paths',
      front: {
        es: '¿Qué pasa con una regla de `.claude/rules/` que no tiene `paths`?',
        en: 'What happens with a rule in `.claude/rules/` that has no `paths`?',
      },
      back: {
        es: 'Se carga al empezar todas las sesiones, como el `CLAUDE.md` de la raíz. Ordena, pero no ahorra tokens.',
        en: 'It loads at the start of every session, like the root `CLAUDE.md`. It keeps things tidy but saves no tokens.',
      },
    },
    {
      id: 'card-scattered-tests',
      front: {
        es: '¿Qué patrón reúne todas las pruebas `.test.tsx`, estén en la carpeta que estén?',
        en: 'Which pattern brings together every `.test.tsx` test, whatever folder it’s in?',
      },
      back: { es: '`**/*.test.tsx`', en: '`**/*.test.tsx`' },
    },
    {
      id: 'card-one-star',
      front: {
        es: '¿En qué se diferencian `web/*.ts` y `web/**/*.ts`?',
        en: 'What is the difference between `web/*.ts` and `web/**/*.ts`?',
      },
      back: {
        es: 'El primero abarca solo lo que está directamente en `web/`. El segundo entra también en sus subcarpetas.',
        en: 'The first covers only what is directly in `web/`. The second goes into its subfolders too.',
      },
    },
    {
      id: 'card-rule-or-folder',
      front: {
        es: 'Regla con `paths` o `CLAUDE.md` de una carpeta: ¿cuándo conviene cada uno?',
        en: 'A rule with `paths` or a folder’s `CLAUDE.md`: when does each one fit?',
      },
      back: {
        es: 'La regla, cuando los archivos están repartidos en muchas carpetas. El `CLAUDE.md`, cuando todo está en una y esa carpeta tiene su propio equipo.',
        en: 'The rule, when the files are spread over many folders. The `CLAUDE.md`, when everything is in one and that folder has its own team.',
      },
    },
    {
      id: 'card-root-headings',
      front: {
        es: '¿Por qué no basta con títulos como «Solo para pruebas» en el `CLAUDE.md` de la raíz?',
        en: 'Why aren’t headings such as “Tests only” enough in the root `CLAUDE.md`?',
      },
      back: {
        es: 'El archivo se carga entero en cada sesión, y Claude tiene que deducir qué parte le toca.',
        en: 'The whole file loads in every session, and Claude has to work out which part applies.',
      },
    },
    {
      id: 'card-missing-rule',
      front: {
        es: 'Una regla se cumple en unos archivos y en otros del mismo tipo no. ¿Qué revisa primero?',
        en: 'A rule is followed in some files and not in others of the same type. What do you check first?',
      },
      back: {
        es: 'Si la ruta de esos archivos coincide con el patrón, contando desde la carpeta que contiene `.claude`.',
        en: 'Whether those files’ paths match the pattern, counting from the folder that contains `.claude`.',
      },
    },
  ],
}
