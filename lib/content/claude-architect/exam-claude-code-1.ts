import type { ExamQuestion } from '@/lib/content/schema'

/** The practice exam's questions about CLAUDE.md, permissions, skills and path rules. */
export const CLAUDE_CODE_FILE_QUESTIONS: ExamQuestion[] = [
  {
    id: 'exam-price-decimals-laptop',
    type: 'single',
    task: '3.1',
    lesson: 'claude-md-and-permissions',
    scenario: 'bus-company-code',
    prompt: {
      es: 'El equipo de Ruta Norte quiere que la API guarde los precios en centavos. En la computadora de la oficina de Abigail, Claude Code lo hace así. En su portátil, con el mismo repositorio y en el mismo commit, las últimas seis sesiones los guardaron con decimales, y a un compañero le pasa lo mismo. Abigail abre `/memory` en sus dos computadoras: el `CLAUDE.md` del proyecto es igual en ambas y no menciona los precios, y la norma aparece en el `~/.claude/CLAUDE.md` de la oficina. ¿Qué debería hacer?',
      en: 'The team at Ruta Norte wants the API to store prices in cents. On Abigail’s office computer, Claude Code does. On her laptop, with the same repository on the same commit, the last six sessions stored them with decimals, and the same happens to a teammate. Abigail opens `/memory` on both of her computers: the project’s `CLAUDE.md` is identical on the two and doesn’t mention prices, and the rule turns up in the office computer’s `~/.claude/CLAUDE.md`. What should she do?',
    },
    options: [
      {
        id: 'copy-home-file',
        correct: false,
        text: {
          es: 'Copiar el `~/.claude/CLAUDE.md` de la oficina en la misma carpeta de la portátil',
          en: 'Copy the office computer’s `~/.claude/CLAUDE.md` to the same folder on the laptop',
        },
        why: {
          es: 'Arregla la portátil de Abigail y deja igual a su compañero, porque lo que hay en `~/.claude/` es de una persona en una computadora y git no lo comparte.[^cc-memory] Además, habría dos copias de la norma que mantener iguales. Ese archivo es para lo que Abigail prefiere en todos sus proyectos.',
          en: 'It fixes Abigail’s laptop and does nothing for her teammate, because what is in `~/.claude/` belongs to one person on one computer and git doesn’t share it.[^cc-memory] There would also be two copies of the rule to keep in step. That file is for what Abigail prefers in all her projects.',
        },
      },
      {
        id: 'move-to-project',
        correct: true,
        text: {
          es: 'Pasar la norma al `CLAUDE.md` del proyecto y hacer commit del cambio',
          en: 'Move the rule to the project’s `CLAUDE.md` and commit the change',
        },
        why: {
          es: 'Lo que vale para todo el equipo va en el `CLAUDE.md` del proyecto, que llega a cada computadora con el repositorio.[^cc-memory] Así la norma llega a la portátil, al compañero y a quien entre después. Cuando Claude se porte distinto en dos sesiones sobre el mismo código, abra `/memory` y mire qué archivo tiene la instrucción.[^ccar-f-guide]',
          en: 'What holds for the whole team goes in the project’s `CLAUDE.md`, which reaches each computer with the repository.[^cc-memory] That way the laptop, the teammate and whoever joins later all get the rule. When Claude behaves differently in two sessions on the same code, open `/memory` and see which file has the instruction.[^ccar-f-guide]',
        },
      },
      {
        id: 'import-home-file',
        correct: false,
        text: {
          es: 'Importar `~/.claude/CLAUDE.md` con `@` desde el `CLAUDE.md` del proyecto',
          en: 'Import `~/.claude/CLAUDE.md` with `@` from the project’s `CLAUDE.md`',
        },
        why: {
          es: '`~` es la carpeta personal de quien abre la sesión, así que cada computadora importaría su propio archivo.[^cc-memory] La norma está solo en el de la oficina, y en las demás nada cambiaría. Una importación le sirve al equipo cuando el archivo importado está en el repositorio.',
          en: '`~` is the home folder of whoever opens the session, so each computer would import its own file.[^cc-memory] The rule is only in the office one, and nothing would change on the others. An import helps the team when the imported file is in the repository.',
        },
      },
      {
        id: 'ask-to-remember',
        correct: false,
        text: {
          es: 'Pedirle a Claude, en la portátil, que recuerde la norma en las próximas sesiones',
          en: 'Ask Claude, on the laptop, to remember the rule in future sessions',
        },
        why: {
          es: 'Lo que Claude anota para recordarlo se guarda en esa computadora y no pasa a otras.[^cc-memory] La portátil mejoraría, pero el compañero seguiría con los decimales. Una norma del equipo se escribe donde todos la reciban y puedan revisarla.',
          en: 'What Claude notes down to remember is saved on that computer and doesn’t reach any other.[^cc-memory] The laptop would improve, but the teammate would still get decimals. A team rule is written where everyone receives it and can review it.',
        },
      },
    ],
  },
  {
    id: 'exam-accessibility-in-the-api',
    type: 'single',
    task: '3.1',
    lesson: 'claude-md-and-permissions',
    scenario: 'bus-company-code',
    prompt: {
      es: 'En Ruta Norte, las normas de precios, errores y accesibilidad están en tres archivos, y el `CLAUDE.md` de la raíz los importa con `@`. Cada norma se corrige en un solo lugar, y el equipo quiere que siga así. Pero cuando Claude cambia la API, añade consejos de accesibilidad que allí no sirven. El repositorio tiene tres paquetes (la página de venta, la biblioteca de componentes y la API); cada uno necesita normas distintas, y quienes lo mantienen saben cuáles. ¿Qué cambio conviene?',
      en: 'At Ruta Norte, the standards for prices, errors and accessibility are in three files, and the root `CLAUDE.md` imports them with `@`. Each standard is corrected in one place, and the team wants to keep it that way. But when Claude changes the API, it adds accessibility advice that is no use there. The repository has three packages (the sales site, the component library and the API); each one needs different standards, and the people who maintain it know which. Which change fits best?',
    },
    options: [
      {
        id: 'note-by-import',
        correct: false,
        text: {
          es: 'Dejar las importaciones en la raíz, con una nota que diga a qué paquetes se aplica cada una',
          en: 'Leave the imports at the root, with a note saying which packages each one applies to',
        },
        why: {
          es: 'La nota no cambia lo que se carga: un archivo importado entra junto con el que lo importa,[^cc-memory] y el de la raíz está en todas las sesiones. Claude seguiría leyendo la norma de accesibilidad al cambiar la API y tendría que acordarse de no usarla.',
          en: 'The note doesn’t change what gets loaded: an imported file comes in with the file that imports it,[^cc-memory] and the root one is in every session. Claude would still read the accessibility standard when it changes the API, and would have to remember not to use it.',
        },
      },
      {
        id: 'ask-to-read',
        correct: false,
        text: {
          es: 'Cambiar las importaciones por una frase que le pida a Claude leer las normas adecuadas',
          en: 'Replace the imports with a sentence that asks Claude to read the right standards',
        },
        why: {
          es: 'Una frase que pide leer un archivo no lo carga: Claude lo abre si decide hacerlo.[^cc-memory] La API quedaría más ligera, pero a la página de venta le faltaría a veces una norma que necesita. Quienes mantienen cada paquete ya saben cuáles son, y no hace falta que Claude lo adivine.',
          en: 'A sentence that asks for a file to be read doesn’t load it: Claude opens it if it decides to.[^cc-memory] The API would be lighter, but the sales site would sometimes miss a standard it needs. The people who maintain each package already know which ones those are, so Claude doesn’t have to guess.',
        },
      },
      {
        id: 'copy-text',
        correct: false,
        text: {
          es: 'Copiar en el `CLAUDE.md` de cada paquete el texto de las normas que necesita',
          en: 'Copy the text of the standards each package needs into its `CLAUDE.md`',
        },
        why: {
          es: 'Cada paquete recibiría lo suyo, pero una norma que usan dos paquetes estaría escrita dos veces. En cuanto alguien corrigiera una copia y olvidara la otra, habría dos versiones, y el equipo quiere corregir en un solo lugar.',
          en: 'Each package would get its own, but a standard that two packages use would be written twice. As soon as someone corrected one copy and forgot the other, there would be two versions, and the team wants to make corrections in one place.',
        },
      },
      {
        id: 'package-imports',
        correct: true,
        text: {
          es: 'Pasar las importaciones al `CLAUDE.md` de cada paquete, con las normas que necesita',
          en: 'Move the imports to each package’s `CLAUDE.md`, with the standards it needs',
        },
        why: {
          es: 'Lo importado se carga con el archivo que lo importa,[^cc-memory] así que el lugar de la importación decide quién recibe cada norma. La API deja de leer la de accesibilidad, y cada texto sigue escrito una sola vez. El examen llama `@import` a esta sintaxis, y la usa así: cada paquete importa las normas que eligen quienes lo mantienen.[^ccar-f-guide]',
          en: 'What is imported loads with the file that imports it,[^cc-memory] so the place of the import decides who gets each standard. The API stops reading the accessibility one, and each text is still written once. The exam calls this syntax `@import`, and uses it this way: each package imports the standards chosen by the people who maintain it.[^ccar-f-guide]',
        },
      },
    ],
  },
  {
    id: 'exam-signed-fare-files',
    type: 'single',
    task: '3.1',
    lesson: 'claude-md-and-permissions',
    scenario: 'bus-company-code',
    prompt: {
      es: 'El `CLAUDE.md` de Ruta Norte le pide a Claude tres cosas: preferir componentes cortos, no editar los archivos de `fares/signed/` y pasar el formateador después de cada edición. El mes pasado hubo nueve componentes largos, todos por un motivo que el equipo aceptó. Dos ediciones en `fares/signed/` invalidaron la firma de las tarifas, y 14 de 80 cambios llegaron sin formato. Claude no debe volver a editar esa carpeta, y el formateador tiene que correr cada vez. ¿Qué cambio conviene?',
      en: 'Ruta Norte’s `CLAUDE.md` asks Claude for three things: to prefer short components, not to edit the files in `fares/signed/`, and to run the formatter after each edit. Last month there were nine long components, all for a reason the team accepted. Two edits in `fares/signed/` broke the signature on the fares, and 14 of 80 changes arrived unformatted. Claude must not edit that folder again, and the formatter has to run every time. Which change fits best?',
    },
    options: [
      {
        id: 'three-places',
        correct: true,
        text: {
          es: 'Dejar ahí los componentes, y pasar las tarifas a una regla `deny` y el formateador a un hook',
          en: 'Leave the components there, and move the fares to a `deny` rule and the formatter to a hook',
        },
        why: {
          es: 'Los componentes son una preferencia; las tarifas, una prohibición; el formateador, una acción que debe ocurrir cada vez.[^ccar-f-guide] `CLAUDE.md` orienta y admite excepciones, como esos nueve componentes. Las reglas de permisos (permission rules) y los hooks los aplica Claude Code, decida lo que decida el modelo.[^cc-best-practices]',
          en: 'The components are a preference; the fares, a prohibition; the formatter, an action that must run every time.[^ccar-f-guide] `CLAUDE.md` guides and allows exceptions, such as those nine components. Claude Code applies permission rules and hooks, whatever the model decides.[^cc-best-practices]',
        },
      },
      {
        id: 'firmer-formatter',
        correct: false,
        text: {
          es: 'Dejar ahí los componentes y el formateador, con más énfasis, y pasar las tarifas a una regla `deny`',
          en: 'Leave the components and the formatter there, worded more firmly, and move the fares to a `deny` rule',
        },
        why: {
          es: 'Una petición con más énfasis sigue siendo una petición, y Claude ya dejó 14 de 80 cambios sin formato. Un hook `PostToolUse` pasa el formateador después de cada edición, sin que Claude tenga que acordarse.[^cc-hooks-guide] Los componentes y las tarifas sí quedan donde corresponde.',
          en: 'A firmer request is still a request, and Claude already left 14 of 80 changes unformatted. A `PostToolUse` hook runs the formatter after each edit, without Claude having to remember.[^cc-hooks-guide] The components and the fares do end up in the right place.',
        },
      },
      {
        id: 'post-hook-for-both',
        correct: false,
        text: {
          es: 'Dejar ahí los componentes, y pasar las tarifas y el formateador a hooks `PostToolUse`',
          en: 'Leave the components there, and move the fares and the formatter to `PostToolUse` hooks',
        },
        why: {
          es: 'Un hook `PostToolUse` corre cuando la edición ya está hecha y no puede deshacerla,[^cc-hooks-guide] así que la firma ya estaría rota. Ese momento le sirve al formateador. Para impedir una edición hace falta una regla `deny` o un hook que corra antes, `PreToolUse`.',
          en: 'A `PostToolUse` hook runs once the edit is done and can’t undo it,[^cc-hooks-guide] so the signature would already be broken. That moment suits the formatter. Preventing an edit takes a `deny` rule or a hook that runs before it, `PreToolUse`.',
        },
      },
      {
        id: 'block-long-components',
        correct: false,
        text: {
          es: 'Pasar los componentes y el formateador a hooks, y las tarifas a una regla `deny`',
          en: 'Move the components and the formatter to hooks, and the fares to a `deny` rule',
        },
        why: {
          es: 'Un hook que rechace los componentes largos habría rechazado también los nueve que el equipo aceptó. Una preferencia con excepciones va en `CLAUDE.md`, donde Claude puede valorar cada caso. Las tarifas y el formateador sí quedan donde corresponde.',
          en: 'A hook that rejects long components would also have rejected the nine the team accepted. A preference with exceptions goes in `CLAUDE.md`, where Claude can weigh each case. The fares and the formatter do end up in the right place.',
        },
      },
    ],
  },
  {
    id: 'exam-word-closing-modules',
    type: 'single',
    task: '3.1',
    lesson: 'claude-md-and-permissions',
    scenario: 'old-system-tools',
    prompt: {
      es: 'El agente de la Cooperativa Andes se equivoca con una palabra. En el módulo `loans/`, «cierre» es terminar de pagar un crédito; en `ledger/`, es el corte contable de cada mes. Hay 40 módulos, y cada uno usa varias palabras a su manera. El equipo de cada módulo quiere escribir su glosario y cambiarlo en las mismas pull requests que su código. ¿Dónde conviene poner los glosarios?',
      en: 'Cooperativa Andes’s agent gets a word wrong. In the `loans/` module, “closing” means finishing the payments on a loan; in `ledger/`, it is the accounting cutoff each month. There are 40 modules, and each uses several words in its own way. Each module’s team wants to write its glossary and change it in the same pull requests as its code. Where should the glossaries go?',
    },
    options: [
      {
        id: 'root-sections',
        correct: false,
        text: {
          es: 'En el `CLAUDE.md` de la raíz del repositorio, con una sección por módulo',
          en: 'In the `CLAUDE.md` at the root of the repository, with a section per module',
        },
        why: {
          es: 'El `CLAUDE.md` de la raíz se carga en todas las sesiones,[^cc-memory] así que cada pregunta arrastraría 40 glosarios que se contradicen entre sí. La raíz es el lugar de lo que vale para todo el sistema.',
          en: 'The root `CLAUDE.md` loads in every session,[^cc-memory] so each question would drag along 40 glossaries that contradict each other. The root is the place for what holds across the whole system.',
        },
      },
      {
        id: 'user-file',
        correct: false,
        text: {
          es: 'En el `~/.claude/CLAUDE.md` de la persona responsable de cada módulo',
          en: 'In the `~/.claude/CLAUDE.md` of the person responsible for each module',
        },
        why: {
          es: 'Los archivos de `~/.claude/` son de una persona en su computadora y no viajan con el repositorio.[^cc-memory] El agente no tendría el glosario cuando lo usara otra persona, y nadie podría revisarlo en una pull request. Ahí van los gustos personales.',
          en: 'Files in `~/.claude/` belong to one person on their computer and don’t travel with the repository.[^cc-memory] The agent wouldn’t have the glossary when somebody else used it, and nobody could review it in a pull request. Personal preferences go there.',
        },
      },
      {
        id: 'directory-file',
        correct: true,
        text: {
          es: 'En un `CLAUDE.md` dentro de la carpeta de cada módulo, junto a su código',
          en: 'In a `CLAUDE.md` inside each module’s folder, next to its code',
        },
        why: {
          es: 'Lo que pertenece a una carpeta va en el `CLAUDE.md` de esa carpeta, que se carga cuando el agente trabaja con archivos de ella.[^sdk-claude-code-features] En `loans/` recibe el significado de «cierre» que vale allí, y el equipo del módulo lo corrige junto con su código. Para elegir el nivel, pregunte a quién le sirve la instrucción: a una persona, a todo el proyecto o a una carpeta.',
          en: 'What belongs to a folder goes in that folder’s `CLAUDE.md`, which loads when the agent works with files in it.[^sdk-claude-code-features] In `loans/` it gets the meaning of “closing” that holds there, and the module’s team corrects it along with its code. To choose the level, ask who the instruction is for: one person, the whole project or one folder.',
        },
      },
      {
        id: 'system-prompt',
        correct: false,
        text: {
          es: 'En el prompt del sistema (system prompt) del agente, un glosario tras otro',
          en: 'In the agent’s system prompt, with the glossaries one after another',
        },
        why: {
          es: 'El prompt del sistema acompaña todas las preguntas, así que los 40 glosarios estarían presentes aunque se hable de un solo módulo. Además, cada cambio pasaría por quienes mantienen el agente, y los equipos quieren hacerlo en las pull requests de su módulo.',
          en: 'The system prompt goes with every question, so all 40 glossaries would be present even when the subject is one module. Each change would also go through the people who maintain the agent, and the teams want to make it in their own module’s pull requests.',
        },
      },
    ],
  },
  {
    id: 'exam-fare-season-steps',
    type: 'single',
    task: '3.2',
    lesson: 'commands-and-skills',
    scenario: 'bus-company-code',
    prompt: {
      es: 'El `CLAUDE.md` del repositorio de Ruta Norte tiene 90 líneas de convenciones para todo el código y 260 con los pasos para abrir una temporada de tarifas. La temporada se abre cuatro veces al año, y le puede tocar a cualquiera de las ocho personas del equipo. En el trabajo de todos los días, Claude empezó a saltarse convenciones. ¿Qué cambio conviene?',
      en: 'The `CLAUDE.md` in Ruta Norte’s repository has 90 lines of conventions for all the code and 260 with the steps for opening a fare season. A season opens four times a year, and the job can fall to any of the eight people on the team. In everyday work, Claude has started to skip conventions. Which change fits best?',
    },
    options: [
      {
        id: 'both-skills',
        correct: false,
        text: {
          es: 'Pasar las convenciones a una skill del proyecto y los pasos a otra',
          en: 'Move the conventions to one project skill and the steps to another',
        },
        why: {
          es: 'Las convenciones valen para todo el código, y una skill se carga cuando alguien la llama o Claude la considera pertinente.[^cc-skills] Habría sesiones sin ninguna convención. Lo que hace falta en cada sesión va en `CLAUDE.md`.',
          en: 'The conventions hold for all the code, and a skill loads when someone calls it or Claude finds it relevant.[^cc-skills] Some sessions would have no conventions at all. What every session needs goes in `CLAUDE.md`.',
        },
      },
      {
        id: 'steps-to-skill',
        correct: true,
        text: {
          es: 'Dejar las convenciones donde están y pasar los pasos a una skill del proyecto',
          en: 'Leave the conventions where they are and move the steps to a project skill',
        },
        why: {
          es: '`CLAUDE.md` se carga en cada sesión y guarda lo que siempre hace falta; una skill guarda un procedimiento que se carga al usarlo.[^cc-features] Sin las 260 líneas, las convenciones dejan de perderse entre pasos ajenos al trabajo del día. Y como la skill está en el repositorio, la tiene quien abra la próxima temporada.',
          en: '`CLAUDE.md` loads in every session and holds what is always needed; a skill holds a procedure that loads when it is used.[^cc-features] Without those 260 lines, the conventions stop getting lost among steps that have nothing to do with the day’s work. And since the skill is in the repository, whoever opens the next season has it.',
        },
      },
      {
        id: 'import-steps',
        correct: false,
        text: {
          es: 'Dejar las convenciones donde están e importar los pasos con `@` desde otro archivo',
          en: 'Leave the conventions where they are and import the steps with `@` from another file',
        },
        why: {
          es: 'Un archivo importado con `@` se carga entero junto con `CLAUDE.md`,[^cc-memory] así que cada sesión seguiría recibiendo las 350 líneas. Importar ordena los archivos, y aquí el problema es cuánto se carga.',
          en: 'A file imported with `@` loads in full together with `CLAUDE.md`,[^cc-memory] so each session would still get all 350 lines. Importing tidies the files, and the problem here is how much gets loaded.',
        },
      },
      {
        id: 'personal-skill',
        correct: false,
        text: {
          es: 'Dejar las convenciones donde están y pasar los pasos a una skill en `~/.claude/skills/`',
          en: 'Leave the conventions where they are and move the steps to a skill in `~/.claude/skills/`',
        },
        why: {
          es: 'El `CLAUDE.md` quedaría corto, pero una skill en `~/.claude/skills/` es de una sola persona y no viaja con el repositorio.[^cc-skills] La próxima temporada le puede tocar a cualquiera de las otras siete. En `.claude/skills/`, dentro del proyecto, la tendrían todas.',
          en: 'The `CLAUDE.md` would be short, but a skill in `~/.claude/skills/` belongs to one person and doesn’t travel with the repository.[^cc-skills] The next season may fall to any of the other seven. In `.claude/skills/`, inside the project, they would all have it.',
        },
      },
    ],
  },
  {
    id: 'exam-check-fares-variant',
    type: 'single',
    task: '3.2',
    lesson: 'commands-and-skills',
    scenario: 'bus-company-code',
    prompt: {
      es: 'En Ruta Norte, la skill `/check-fares` del repositorio revisa las tarifas antes de cada entrega. Macarena quiere una variante que además las compare con unas hojas de cálculo que guarda en su computadora. Al resto del equipo no le debe aparecer ni cambiar nada, y ella tiene que seguir usando también la del equipo. ¿Dónde conviene crear la variante?',
      en: 'At Ruta Norte, the repository’s `/check-fares` skill reviews the fares before each release. Macarena wants a variant that also compares them with some spreadsheets she keeps on her computer. Nothing should appear or change for the rest of the team, and she still has to use the team’s version too. Where should she create the variant?',
    },
    options: [
      {
        id: 'same-name',
        correct: false,
        text: {
          es: 'En `~/.claude/skills/`, con el mismo nombre que la del equipo, `/check-fares`',
          en: 'In `~/.claude/skills/`, with the same name as the team’s, `/check-fares`',
        },
        why: {
          es: 'Con el mismo nombre, `/check-fares` ejecutaría la variante en la computadora de Macarena,[^cc-skills] y ella necesita las dos. La carpeta es la adecuada, porque el resto del equipo no notaría nada. Con otro nombre tendría ambas.',
          en: 'With the same name, `/check-fares` would run the variant on Macarena’s computer,[^cc-skills] and she needs both. The folder is right, because the rest of the team would notice nothing. With another name, she would have the two.',
        },
      },
      {
        id: 'project-folder',
        correct: false,
        text: {
          es: 'En `.claude/skills/` del proyecto, con otro nombre, `/check-fares-macarena`',
          en: 'In the project’s `.claude/skills/`, with another name, `/check-fares-macarena`',
        },
        why: {
          es: 'Lo que está en `.claude/skills/` del proyecto les llega a todos con el repositorio.[^cc-skills] Las demás personas verían en su menú una skill que depende de unas hojas que no tienen. Sería el lugar adecuado si la comparación le sirviera a todo el equipo.',
          en: 'What is in the project’s `.claude/skills/` reaches everyone with the repository.[^cc-skills] Everyone else would see in their menu a skill that depends on spreadsheets they don’t have. It would be the right place if the comparison were useful to the whole team.',
        },
      },
      {
        id: 'edit-shared',
        correct: false,
        text: {
          es: 'En la propia skill del equipo, con un paso marcado para cuando la ejecute Macarena',
          en: 'In the team’s skill itself, with a step marked for when Macarena runs it',
        },
        why: {
          es: 'Editar esa skill la cambia para las ocho personas, y a las demás no les debe cambiar nada. Claude tendría además que averiguar quién la ejecuta en cada ocasión. Un paso nuevo va ahí cuando todo el equipo lo necesita.',
          en: 'Editing that skill changes it for all eight people, and nothing should change for the others. Claude would also have to work out who is running it each time. A new step goes there when the whole team needs it.',
        },
      },
      {
        id: 'personal-new-name',
        correct: true,
        text: {
          es: 'En `~/.claude/skills/`, con otro nombre, `/check-fares-sheets`',
          en: 'In `~/.claude/skills/`, with another name, `/check-fares-sheets`',
        },
        why: {
          es: 'Lo que está en `~/.claude/skills/` es personal y no entra en el repositorio,[^cc-skills] así que nadie más lo recibe. Con otro nombre, Macarena conserva las dos. Son dos decisiones: la carpeta dice a quién le llega una skill, y el nombre, si convive con otra o la reemplaza.',
          en: 'What is in `~/.claude/skills/` is personal and stays out of the repository,[^cc-skills] so nobody else gets it. With another name, Macarena keeps both. These are two decisions: the folder says who gets a skill, and the name says whether it lives beside another one or replaces it.',
        },
      },
    ],
  },
  {
    id: 'exam-new-route-skill-fields',
    type: 'single',
    task: '3.2',
    lesson: 'commands-and-skills',
    scenario: 'bus-company-code',
    prompt: {
      es: 'La skill `/new-route` de Ruta Norte crea once archivos a partir del código de una ruta y su fecha de inicio. Quien la ejecuta suele olvidar uno de los dos datos, y Claude Code se detiene a pedir permiso para escribir cada archivo. El equipo quiere que el comando indique qué datos espera y que la skill pueda escribir sin esas pausas mientras se ejecuta. Las demás sesiones deben seguir pidiendo permiso. ¿Qué cambio cumple todo?',
      en: 'Ruta Norte’s `/new-route` skill creates eleven files from a route’s code and its start date. Whoever runs it tends to forget one of the two details, and Claude Code stops to ask for permission to write each file. The team wants the command to show which details it expects, and the skill to be able to write without those pauses while it runs. Other sessions should keep asking for permission. Which change does all of this?',
    },
    options: [
      {
        id: 'hint-and-fork',
        correct: false,
        text: {
          es: '`argument-hint` con los dos datos, y `context: fork` para escribir en un contexto aparte',
          en: '`argument-hint` with the two details, and `context: fork` to write in a separate context',
        },
        why: {
          es: '`context: fork` ejecuta la skill en un subagente, fuera de la conversación principal.[^cc-skills] Eso evita que la conversación se llene, pero no da permiso para escribir archivos. La primera mitad del cambio sí es correcta.',
          en: '`context: fork` runs the skill in a subagent, outside the main conversation.[^cc-skills] That keeps the conversation from filling up, but it gives no permission to write files. The first half of the change is right.',
        },
      },
      {
        id: 'hint-and-settings',
        correct: false,
        text: {
          es: '`argument-hint` con los dos datos, y un permiso de escritura en `.claude/settings.json`',
          en: '`argument-hint` with the two details, and a permission to write in `.claude/settings.json`',
        },
        why: {
          es: 'Un permiso en `.claude/settings.json` vale para todo el equipo y en todas las sesiones del proyecto,[^cc-settings] y las demás deben seguir preguntando. La escritura quedaría abierta también cuando nadie usa la skill.',
          en: 'A permission in `.claude/settings.json` applies to the whole team in all of the project’s sessions,[^cc-settings] and the others should keep asking. Writing would stay open even when nobody is using the skill.',
        },
      },
      {
        id: 'hint-and-tools',
        correct: true,
        text: {
          es: '`argument-hint` con los dos datos, y `allowed-tools` con las herramientas de escritura',
          en: '`argument-hint` with the two details, and `allowed-tools` with the writing tools',
        },
        why: {
          es: '`argument-hint` le muestra a quien escribe el comando qué datos espera, y `allowed-tools` fija las herramientas de esa skill sin tocar las demás sesiones.[^cc-skills] El examen describe `allowed-tools` como el campo que limita lo que una skill puede usar.[^ccar-f-guide] En el producto actual aprueba las herramientas de la lista y no bloquea las otras;[^cc-skills] para prohibir una, use una regla `deny`.[^cc-permissions]',
          en: '`argument-hint` shows whoever types the command which details it expects, and `allowed-tools` sets that skill’s tools without touching other sessions.[^cc-skills] The exam describes `allowed-tools` as the field that limits what a skill can use.[^ccar-f-guide] In the current product it approves the tools on the list and doesn’t block the others;[^cc-skills] to forbid one, use a `deny` rule.[^cc-permissions]',
        },
      },
      {
        id: 'body-and-tools',
        correct: false,
        text: {
          es: 'Los dos datos en las instrucciones de la skill, y `allowed-tools` con las herramientas de escritura',
          en: 'The two details in the skill’s instructions, and `allowed-tools` with the writing tools',
        },
        why: {
          es: 'Claude lee las instrucciones de la skill cuando el comando ya se envió, así que quien lo escribe no ve a tiempo qué datos espera. `argument-hint` los muestra al escribir el comando.[^cc-skills] La segunda mitad del cambio sí es correcta.',
          en: 'Claude reads the skill’s instructions once the command has been sent, so whoever types it doesn’t see in time which details it expects. `argument-hint` shows them while the command is being typed.[^cc-skills] The second half of the change is right.',
        },
      },
    ],
  },
  {
    id: 'exam-module-map-floods-chat',
    type: 'single',
    task: '3.2',
    lesson: 'commands-and-skills',
    scenario: 'old-system-tools',
    prompt: {
      es: 'En la Cooperativa Andes, la skill `/map-module` recibe el nombre de un módulo, lee decenas de archivos y entrega un resumen de una página. Después de usarla dos veces en la misma sesión, el agente olvida decisiones que se tomaron al principio. La skill no necesita nada de lo que se habló antes. ¿Qué cambio corrige la causa?',
      en: 'At Cooperativa Andes, the `/map-module` skill takes the name of a module, reads dozens of files and returns a one-page summary. After it is used twice in the same session, the agent forgets decisions made at the start. The skill needs nothing from the earlier conversation. Which change fixes the cause?',
    },
    options: [
      {
        id: 'fork-context',
        correct: true,
        text: {
          es: 'Añadir `context: fork` a la skill, para que lea los archivos en un contexto aparte',
          en: 'Add `context: fork` to the skill, so that it reads the files in a separate context',
        },
        why: {
          es: 'Con `context: fork`, un subagente lee los archivos y a la conversación vuelve el resumen,[^cc-skills] así que las decisiones del principio dejan de competir con decenas de archivos. Úselo en skills que leen mucho o exploran alternativas. No conviene si la skill depende de lo hablado antes, porque empieza sin ese historial.',
          en: 'With `context: fork`, a subagent reads the files and the summary comes back to the conversation,[^cc-skills] so the early decisions stop competing with dozens of files. Use it for skills that read a lot or explore alternatives. It doesn’t suit a skill that depends on what was said before, because it starts without that history.',
        },
      },
      {
        id: 'shorter-summary',
        correct: false,
        text: {
          es: 'Pedir en la skill un resumen de diez líneas, para que ocupe menos en la conversación',
          en: 'Ask in the skill for a ten-line summary, so that it takes up less of the conversation',
        },
        why: {
          es: 'El resumen ya cabe en una página; lo que llena el contexto son las decenas de archivos leídos para escribirlo. Con diez líneas, esas lecturas seguirían en la conversación, y el equipo tendría un resumen peor.',
          en: 'The summary already fits on a page; what fills the context is the dozens of files read to write it. With ten lines, all that reading would still be in the conversation, and the team would have a worse summary.',
        },
      },
      {
        id: 'larger-window',
        correct: false,
        text: {
          es: 'Usar un modelo con una ventana de contexto más grande, para que quepan los archivos',
          en: 'Use a model with a larger context window, so that the files fit',
        },
        why: {
          es: 'Una ventana de contexto (context window) más grande retrasa el problema: tras unas cuantas ejecuciones más, los archivos leídos volverían a tapar las decisiones. Esas lecturas no hacen falta en la conversación, por mucho espacio que haya.',
          en: 'A larger context window delays the problem: after a few more runs, the files it read would bury the decisions again. The conversation doesn’t need that reading, however much room there is.',
        },
      },
      {
        id: 'summarize-after',
        correct: false,
        text: {
          es: 'Resumir la conversación después de cada uso de la skill, para recuperar el espacio',
          en: 'Summarize the conversation after each use of the skill, to get the space back',
        },
        why: {
          es: 'Resumir libera espacio, pero en el resumen pueden perderse justo las decisiones del principio, que es lo que el equipo quiere conservar. Además, los archivos volverían a entrar con el uso siguiente. Es una salida para una conversación que ya está llena.',
          en: 'Summarizing frees space, but the summary may lose the very decisions made at the start, which are what the team wants to keep. The files would also come back in with the next use. It is a way out for a conversation that is already full.',
        },
      },
    ],
  },
  {
    id: 'exam-eight-rule-files-load',
    type: 'single',
    task: '3.3',
    lesson: 'path-rules',
    scenario: 'bus-company-code',
    prompt: {
      es: 'Ruta Norte dividió un `CLAUDE.md` de 640 líneas en ocho archivos de `.claude/rules/`, uno por tema y sin encabezado YAML (frontmatter). Ahora es más fácil encontrar cada norma, pero las sesiones siguen empezando con las 640 líneas en el contexto. Dos archivos valen para todo el código, y los otros seis, para ciertos tipos de archivo. Cada norma tiene que llegar sin que nadie la pida. ¿Qué cambio reduce lo que se carga?',
      en: 'Ruta Norte split a 640-line `CLAUDE.md` into eight files in `.claude/rules/`, one per topic and with no YAML frontmatter. It is now easier to find each standard, but sessions still start with all 640 lines in the context. Two files apply to all the code, and the other six to certain types of file. Each standard has to arrive without anyone asking for it. Which change reduces what gets loaded?',
    },
    options: [
      {
        id: 'short-root-imports',
        correct: false,
        text: {
          es: 'Importar los ocho archivos con `@` desde un `CLAUDE.md` corto en la raíz',
          en: 'Import the eight files with `@` from a short `CLAUDE.md` at the root',
        },
        why: {
          es: 'Un archivo importado se carga junto con el que lo importa,[^cc-memory] así que las sesiones volverían a empezar con las 640 líneas. Importar reparte el texto en archivos y deja igual lo que se carga.',
          en: 'An imported file loads together with the file that imports it,[^cc-memory] so sessions would start with all 640 lines again. Importing spreads the text over several files and leaves what gets loaded the same.',
        },
      },
      {
        id: 'eight-skills',
        correct: false,
        text: {
          es: 'Convertir los ocho archivos en skills, cada una con una descripción precisa',
          en: 'Turn the eight files into skills, each with a precise description',
        },
        why: {
          es: 'Las sesiones empezarían más ligeras, pero una skill llega cuando alguien la llama o Claude decide usarla,[^cc-skills] y aquí cada norma tiene que llegar sin que nadie la pida. Las dos que valen para todo el código faltarían en muchas sesiones.',
          en: 'Sessions would start lighter, but a skill arrives when someone calls it or Claude decides to use it,[^cc-skills] and here each standard has to arrive without anyone asking. The two that apply to all the code would be missing from many sessions.',
        },
      },
      {
        id: 'scope-line',
        correct: false,
        text: {
          es: 'Escribir en la primera línea de los seis a qué tipo de archivo se aplica cada uno',
          en: 'State on the first line of each of the six which type of file it applies to',
        },
        why: {
          es: 'Cuando Claude lee esa línea, ya tiene el archivo entero en el contexto. Sabría mejor cuándo aplicar cada norma, y las sesiones seguirían empezando con las 640 líneas.',
          en: 'By the time Claude reads that line, it already has the whole file in the context. It would know better when to apply each standard, and sessions would still start with all 640 lines.',
        },
      },
      {
        id: 'paths-field',
        correct: true,
        text: {
          es: 'Añadir a los seis un campo `paths` con el patrón de los archivos que les tocan',
          en: 'Add a `paths` field to the six, with the pattern of the files they apply to',
        },
        why: {
          es: 'Una regla sin `paths` se carga al empezar, igual que `CLAUDE.md`; con `paths`, espera a que Claude trabaje con un archivo que coincida.[^cc-memory] Las dos generales se quedan como están, porque hacen falta siempre. Dividir en archivos ordena las normas; lo que ahorra contexto es la condición por ruta.',
          en: 'A rule without `paths` loads at the start, just like `CLAUDE.md`; with `paths`, it waits until Claude works with a file that matches.[^cc-memory] The two general ones stay as they are, because they are always needed. Splitting into files tidies the standards; what saves context is the condition on the path.',
        },
      },
    ],
  },
  {
    id: 'exam-email-template-pattern',
    type: 'single',
    task: '3.3',
    lesson: 'path-rules',
    scenario: 'bus-company-code',
    prompt: {
      es: 'En Ruta Norte, las plantillas de correo terminan en `.email.tsx`. Hay doce en `web/emails/` y nueve repartidas entre `web/checkout/`, `web/refunds/` y `api/notices/`. Su regla tiene `paths: ["web/emails/**/*"]`. Claude la sigue en las doce primeras y la ignora en las otras nueve. La mayoría de las sesiones no toca correos, y cada tanto aparece una plantilla en otra carpeta. ¿Qué cambio conviene?',
      en: 'At Ruta Norte, email templates end in `.email.tsx`. There are twelve in `web/emails/` and nine spread over `web/checkout/`, `web/refunds/` and `api/notices/`. Their rule has `paths: ["web/emails/**/*"]`. Claude follows it in the first twelve and ignores it in the other nine. Most sessions don’t touch email, and now and then a template appears in another folder. Which change fits best?',
    },
    options: [
      {
        id: 'by-type',
        correct: true,
        text: {
          es: 'Cambiar el patrón de la regla a `**/*.email.tsx`, por tipo de archivo',
          en: 'Change the rule’s pattern to `**/*.email.tsx`, by type of file',
        },
        why: {
          es: 'El patrón (glob) `**/*.email.tsx` busca lo que todas las plantillas comparten, el final del nombre, en cualquier carpeta.[^cc-memory] Cubre las veintiuna de hoy y la próxima, esté donde esté. Si una convención depende del tipo de archivo, escriba el patrón por tipo; si depende del lugar, por carpeta.',
          en: 'The glob `**/*.email.tsx` looks for what all the templates share, the end of their name, in any folder.[^cc-memory] It covers today’s twenty-one and the next one, wherever it is. If a convention depends on the type of file, write the pattern by type; if it depends on the place, by folder.',
        },
      },
      {
        id: 'wider-folders',
        correct: false,
        text: {
          es: 'Ampliar el patrón de la regla a `web/**/*` y `api/**/*`, por carpeta',
          en: 'Widen the rule’s pattern to `web/**/*` and `api/**/*`, by folder',
        },
        why: {
          es: 'Las nueve plantillas quedarían cubiertas, pero la regla se cargaría con cualquier archivo de la página o de la API. La mayoría de las sesiones no toca correos y recibiría normas que no usa.',
          en: 'The nine templates would be covered, but the rule would load with any file of the site or the API. Most sessions don’t touch email, and they would get standards they have no use for.',
        },
      },
      {
        id: 'firmer-text',
        correct: false,
        text: {
          es: 'Aclarar en el texto de la regla que vale para toda plantilla, esté donde esté',
          en: 'State in the rule’s text that it applies to every template, wherever it is',
        },
        why: {
          es: 'El campo `paths` decide cuándo se carga la regla, diga lo que diga su texto.[^cc-memory] Con una plantilla de `web/checkout/`, la regla no se carga y Claude no llega a leer esa aclaración.',
          en: 'The `paths` field decides when the rule loads, whatever its text says.[^cc-memory] With a template in `web/checkout/`, the rule doesn’t load, and Claude never gets to read that line.',
        },
      },
      {
        id: 'copies-in-folders',
        correct: false,
        text: {
          es: 'Copiar la regla en un `CLAUDE.md` dentro de cada una de las otras tres carpetas',
          en: 'Copy the rule into a `CLAUDE.md` inside each of the other three folders',
        },
        why: {
          es: 'Las nueve de hoy recibirían la convención, con cuatro copias del mismo texto que mantener iguales. La próxima plantilla en otra carpeta quedaría otra vez sin ella. Un `CLAUDE.md` por carpeta conviene cuando las normas son propias de esa carpeta.[^cc-large-codebases]',
          en: 'Today’s nine would get the convention, with four copies of the same text to keep in step. The next template in another folder would be left without it again. A `CLAUDE.md` per folder fits when the standards belong to that folder.[^cc-large-codebases]',
        },
      },
    ],
  },
  {
    id: 'exam-form-guide-not-run',
    type: 'single',
    task: '3.3',
    lesson: 'path-rules',
    scenario: 'bus-company-code',
    prompt: {
      es: 'En Ruta Norte, las normas de accesibilidad de los formularios están en la skill `/form-guide`. Este mes, 21 pull requests cambiaron archivos `.form.tsx`. De ellas, 9 no siguieron las normas, y en esas 9 nadie ejecutó la skill ni Claude la eligió. Cuatro de cada cinco sesiones no tocan formularios. ¿Qué cambio hace que las normas lleguen a cada formulario sin ocupar las demás sesiones?',
      en: 'At Ruta Norte, the accessibility standards for forms are in the `/form-guide` skill. This month, 21 pull requests changed `.form.tsx` files. Of those, 9 didn’t follow the standards, and in those 9 nobody ran the skill and Claude didn’t choose it. Four out of five sessions don’t touch forms. Which change gets the standards to every form without taking up room in the other sessions?',
    },
    options: [
      {
        id: 'reminder-line',
        correct: false,
        text: {
          es: 'Poner en `CLAUDE.md` una línea que pida ejecutar la skill antes de tocar un formulario',
          en: 'Put a line in `CLAUDE.md` that asks for the skill to be run before touching a form',
        },
        why: {
          es: 'La línea llegaría a cada sesión, pero Claude todavía tendría que acordarse de ejecutar la skill, que es el paso que falló nueve veces. Habría menos olvidos, sin garantía de que las normas lleguen a cada formulario.',
          en: 'The line would reach each session, but Claude would still have to remember to run the skill, which is the step that failed nine times. There would be fewer misses, with no guarantee that the standards reach each form.',
        },
      },
      {
        id: 'better-description',
        correct: false,
        text: {
          es: 'Escribir una descripción más precisa de la skill, para que Claude la elija más veces',
          en: 'Write a more precise description for the skill, so that Claude chooses it more often',
        },
        why: {
          es: 'Claude usa la descripción para decidir si carga una skill,[^cc-skills] así que una mejor reduciría los olvidos. La decisión seguiría siendo suya en cada cambio, y las normas tienen que llegar a todos. Es un buen arreglo para un procedimiento que hace falta según el caso.',
          en: 'Claude uses the description to decide whether to load a skill,[^cc-skills] so a better one would reduce the misses. It would still be Claude’s decision in each change, and the standards have to reach all of them. It is a good fix for a procedure that is needed in some cases.',
        },
      },
      {
        id: 'path-rule',
        correct: true,
        text: {
          es: 'Pasar las normas a una regla de `.claude/rules/` con `paths: ["**/*.form.tsx"]`',
          en: 'Move the standards to a rule in `.claude/rules/` with `paths: ["**/*.form.tsx"]`',
        },
        why: {
          es: 'La regla se carga cuando Claude trabaja con un archivo que coincide con `paths`,[^cc-memory] sin que nadie la pida y sin ocupar las sesiones que no tocan formularios. Para una convención ligada a un tipo de archivo, elija una regla por ruta (path-specific rule). Deje las skills para tareas que alguien decide empezar.',
          en: 'The rule loads when Claude works with a file that matches `paths`,[^cc-memory] without anyone asking and without taking up room in sessions that don’t touch forms. For a convention tied to a type of file, choose a path-specific rule. Keep skills for tasks that someone decides to start.',
        },
      },
      {
        id: 'root-section',
        correct: false,
        text: {
          es: 'Copiar las normas en el `CLAUDE.md` de la raíz, en una sección sobre formularios',
          en: 'Copy the standards into the root `CLAUDE.md`, in a section about forms',
        },
        why: {
          es: 'Las normas llegarían a todos los formularios, pero también a las cuatro de cada cinco sesiones que no tocan ninguno. `CLAUDE.md` se carga siempre y es el lugar de lo que hace falta en cada sesión.[^cc-features]',
          en: 'The standards would reach every form, but also the four out of five sessions that don’t touch any. `CLAUDE.md` is always loaded, and it is the place for what each session needs.[^cc-features]',
        },
      },
    ],
  },
  {
    id: 'exam-collections-and-sql',
    type: 'single',
    task: '3.3',
    lesson: 'path-rules',
    scenario: 'old-system-tools',
    prompt: {
      es: 'La Cooperativa Andes va a escribir dos grupos de normas para su agente. Las de cobranza valen para todo lo que hay en la carpeta `collections/`, y el equipo de ese módulo quiere cambiarlas junto con su código. Las de SQL valen para los archivos `.sql` de los 40 módulos, y el equipo de base de datos quiere corregirlas en un solo lugar. La mayoría de las sesiones no toca ni cobranza ni SQL. ¿Dónde conviene poner cada grupo?',
      en: 'Cooperativa Andes is going to write two sets of standards for its agent. The debt collection ones apply to everything in the `collections/` folder, and that module’s team wants to change them along with its code. The SQL ones apply to the `.sql` files in all 40 modules, and the database team wants to correct them in one place. Most sessions touch neither debt collection nor SQL. Where should each set go?',
    },
    options: [
      {
        id: 'sql-in-each-module',
        correct: false,
        text: {
          es: 'Las de cobranza en `collections/CLAUDE.md`, y las de SQL en el `CLAUDE.md` de cada módulo',
          en: 'Debt collection in `collections/CLAUDE.md`, and SQL in each module’s `CLAUDE.md`',
        },
        why: {
          es: 'Habría 40 copias de las normas de SQL, y el equipo de base de datos quiere corregirlas en un solo lugar. Además, el `CLAUDE.md` de una carpeta se carga con cualquier archivo de ella,[^cc-memory] sea SQL o no. Las de cobranza sí quedan donde corresponde.',
          en: 'There would be 40 copies of the SQL standards, and the database team wants to correct them in one place. A folder’s `CLAUDE.md` also loads with any file in it,[^cc-memory] SQL or not. The debt collection ones do end up in the right place.',
        },
      },
      {
        id: 'folder-and-type',
        correct: true,
        text: {
          es: 'Las de cobranza en `collections/CLAUDE.md`, y las de SQL en una regla con `paths: ["**/*.sql"]`',
          en: 'Debt collection in `collections/CLAUDE.md`, and SQL in a rule with `paths: ["**/*.sql"]`',
        },
        why: {
          es: 'Las de cobranza dependen de un lugar y las de SQL, de un tipo de archivo. Un `CLAUDE.md` en la carpeta deja las primeras junto al código del equipo que las cambia; una regla por ruta (path-specific rule) reúne en un solo texto las que valen para archivos repartidos por todo el código.[^cc-large-codebases] Cada grupo se carga cuando el agente trabaja con los archivos que le tocan.[^cc-memory]',
          en: 'The debt collection ones depend on a place, and the SQL ones on a type of file. A `CLAUDE.md` in the folder keeps the first set next to the code of the team that changes it; a path-specific rule holds in one text what applies to files spread across the codebase.[^cc-large-codebases] Each set loads when the agent works with the files it is for.[^cc-memory]',
        },
      },
      {
        id: 'sql-at-the-root',
        correct: false,
        text: {
          es: 'Las de cobranza en una regla con `paths: ["collections/**/*"]`, y las de SQL en el `CLAUDE.md` de la raíz',
          en: 'Debt collection in a rule with `paths: ["collections/**/*"]`, and SQL in the root `CLAUDE.md`',
        },
        why: {
          es: 'El `CLAUDE.md` de la raíz se carga en todas las sesiones,[^cc-memory] y la mayoría no toca SQL. La regla de cobranza llegaría en el momento justo, aunque guardada lejos del código que ese equipo cambia. La raíz es para lo que vale en cualquier archivo.',
          en: 'The root `CLAUDE.md` loads in every session,[^cc-memory] and most of them don’t touch SQL. The debt collection rule would arrive at the right moment, though it would be kept away from the code that team changes. The root is for what applies to any file.',
        },
      },
      {
        id: 'one-rule-for-both',
        correct: false,
        text: {
          es: 'Los dos grupos en una sola regla, con `paths: ["collections/**/*", "**/*.sql"]`',
          en: 'Both sets in a single rule, with `paths: ["collections/**/*", "**/*.sql"]`',
        },
        why: {
          es: 'Basta un archivo que coincida con uno de los patrones para que la regla entre completa.[^cc-memory] Un `.sql` de créditos traería también las normas de cobranza, y los dos equipos editarían el mismo archivo. Varios patrones en una regla convienen cuando el mismo texto vale para todos.',
          en: 'One file that matches one of the patterns is enough to bring in the whole rule.[^cc-memory] A `.sql` file about loans would also bring the debt collection standards, and the two teams would edit the same file. Several patterns in a rule make sense when the same text applies to all of them.',
        },
      },
    ],
  },
]
