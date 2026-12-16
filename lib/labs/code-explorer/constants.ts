import type { Localized } from '@/lib/i18n/types'
import type {
  Frame,
  LineLook,
  ResultRow,
  Tone,
  Tool,
} from '@/lib/labs/code-explorer/types'

export const TOOLS = ['glob', 'grep', 'read', 'edit'] as const

/** The names the product gives them, the same in both editions. */
export const TOOL_NAMES = {
  glob: 'Glob',
  grep: 'Grep',
  read: 'Read',
  edit: 'Edit',
} satisfies Record<Tool, string>

/** A unit is a pixel on a 375px phone, and in the wide lab. */
export const FRAMES = {
  narrow: {
    width: 310,
    row: 19,
    gap: 6,
    top: 5,
    mark: 7,
    name: 18,
    character: 7.2,
    fontSize: 12,
    strip: { x: 204, pitch: 3.5, bar: 2.3, height: 14 },
    meter: { above: 30, height: 14, below: 22 },
  },
  wide: {
    width: 430,
    row: 22,
    gap: 8,
    top: 6,
    mark: 8,
    name: 22,
    character: 8.4,
    fontSize: 14,
    strip: { x: 206, pitch: 7.4, bar: 4.6, height: 16 },
    meter: { above: 34, height: 16, below: 22 },
  },
} satisfies Record<string, Frame>

/** Seconds a call takes to cross the program, and what follows it. */
export const SECONDS = { sweep: 0.55, line: 0.22, drop: 0.45 } as const

export const LINE_LOOKS = {
  unseen: 'fill-foreground/25',
  seen: 'fill-signal/60',
  new: 'fill-signal',
  clash: 'fill-destructive',
  changed: 'fill-success',
} satisfies Record<LineLook, string>

export const TONE_LOOKS = {
  right: 'border-success text-success',
  wrong: 'border-destructive text-destructive',
  part: 'border-foreground/50 text-muted-foreground',
} satisfies Record<Tone, string>

/** A row of what a tool returned: as it is, taken out, put in, or a remark. */
export const RESULT_LOOKS = {
  plain: '',
  out: 'text-destructive',
  in: 'text-success',
  note: 'font-sans',
} satisfies Record<ResultRow['look'], string>

/** Code as it is typed: no ligatures that turn `=>` into an arrow. */
export const CODE_TEXT =
  'font-mono text-[0.8125rem] [font-variant-ligatures:none]'

/** A check and a cross, drawn around their center. */
export const MARKS = {
  right: 'M-3.4 0.2 -1 2.7 3.6 -2.5',
  wrong: 'M-2.7 -2.7 2.7 2.7 M2.7 -2.7 -2.7 2.7',
} as const

/**
 * A phone narrower than the small drawing shrinks it, so its text grows to stay
 * at 12 pixels or more on screen.
 */
export const SMALL_TEXT = '@max-[19rem]:text-[14.7px]'

type Counted = { one: Localized; many: Localized }

export const COUNTS = {
  files: {
    one: { es: '1 archivo', en: '1 file' },
    many: { es: '{n} archivos', en: '{n} files' },
  },
  moreFiles: {
    one: { es: '1 archivo más', en: '1 more file' },
    many: { es: '{n} archivos más', en: '{n} more files' },
  },
  folders: {
    one: { es: '1 carpeta', en: '1 folder' },
    many: { es: '{n} carpetas', en: '{n} folders' },
  },
  lines: {
    one: { es: '1 línea', en: '1 line' },
    many: { es: '{n} líneas', en: '{n} lines' },
  },
  names: {
    one: { es: '1 nombre', en: '1 name' },
    many: { es: '{n} nombres', en: '{n} names' },
  },
  calls: {
    one: { es: '1 llamada', en: '1 call' },
    many: { es: '{n} llamadas', en: '{n} calls' },
  },
  missing: {
    one: { es: 'Falta 1 archivo', en: '1 file is missing' },
    many: { es: 'Faltan {n} archivos', en: '{n} files are missing' },
  },
} satisfies Record<string, Counted>

export const CODE_EXPLORER_TEXT = {
  title: { es: 'Buscar antes de abrir', en: 'Search before opening' },
  task: {
    es: 'Elija una herramienta y qué pedirle. Todo lo que devuelve entra en el contexto de Claude.',
    en: 'Choose a tool and what to ask it for. Everything it returns goes into Claude’s context.',
  },
  steps: { es: 'Los pasos del trabajo', en: 'The steps of the job' },
  stepOf: { es: 'Paso {at} de {total}', en: 'Step {at} of {total}' },
  answer: { es: 'Responder: {files}', en: 'Answer: {files}' },
  finished: { es: 'Terminado', en: 'Finished' },
  tool: { es: 'Herramienta', en: 'Tool' },
  glob: {
    es: 'Glob: archivos cuya ruta coincide con',
    en: 'Glob: files whose path matches',
  },
  grep: { es: 'Grep: líneas que contienen', en: 'Grep: lines that contain' },
  read: { es: 'Read: abrir un archivo entero', en: 'Read: open a whole file' },
  edit: {
    es: 'Edit: reemplazar un texto exacto',
    en: 'Edit: replace an exact text',
  },
  theFiles: { es: 'los {n} archivos', en: 'all {n} files' },
  everyFile: { es: 'Los {n} archivos', en: 'All {n} files' },
  noPaths: {
    es: 'Ninguna búsqueda ha dado todavía la ruta de un archivo. Busque primero, o ábralos todos.',
    en: 'No search has given the path of a file yet. Search first, or open them all.',
  },
  // The drawing.
  context: { es: 'Contexto: {tokens} tokens', en: 'Context: {tokens} tokens' },
  limit: { es: 'reto: {limit}', en: 'goal: {limit}' },
  everything: { es: 'abrir todo: {tokens}', en: 'open all: {tokens}' },
  key: {
    es: 'Cada raya es una línea de código. En azul, las que están en el contexto.',
    en: 'Each bar is a line of code. The blue ones are in the context.',
  },
  drawing: {
    es: 'Un programa de {files} y {total} líneas.',
    en: 'A program with {files} and {total} lines.',
  },
  drawingLines: {
    es: 'En el contexto: {list}.',
    en: 'In the context: {list}.',
  },
  drawingPart: { es: '{lines} de {file}', en: '{lines} of {file}' },
  drawingNames: {
    es: 'Solo el nombre: {list}.',
    en: 'Only the name: {list}.',
  },
  drawingEmpty: {
    es: 'Claude no ha visto nada.',
    en: 'Claude has seen nothing.',
  },
  drawingMarks: { es: 'Con una marca: {list}.', en: 'Checked: {list}.' },
  drawingCrosses: { es: 'Con una cruz: {list}.', en: 'Crossed: {list}.' },
  // What the tool returned.
  result: {
    es: 'Lo que devolvió la herramienta',
    en: 'What the tool returned',
  },
  resultEmpty: {
    es: 'Aquí aparece lo que devuelve cada llamada.',
    en: 'What each call returns shows up here.',
  },
  opened: { es: '{tokens} tokens', en: '{tokens} tokens' },
  notSent: { es: 'La llamada no se envió.', en: 'The call was not sent.' },
  added: { es: '+{tokens} tokens', en: '+{tokens} tokens' },
  right: { es: 'Correcto.', en: 'Right.' },
  wrong: { es: 'Incorrecto.', en: 'Wrong.' },
  // What to do, before any call of a step.
  startLine: {
    es: 'Claude solo conoce el nombre de la función. Elija con qué herramienta buscarla.',
    en: 'Claude only knows the name of the function. Choose the tool to look for it.',
  },
  startEdit: {
    es: 'Claude sabe dónde está el cálculo, pero no ha visto todo el texto que va a cambiar.',
    en: 'Claude knows where the fee is worked out, but has not seen all the text it will change.',
  },
  startNames: {
    es: 'Claude todavía no conoce esos nombres.',
    en: 'Claude does not know those names yet.',
  },
  // How each call turned out.
  lineByGrep: {
    es: 'Está en {file}, línea {at}. Grep buscó dentro de los archivos y trajo solo las líneas con ese texto.',
    en: 'It is in {file}, line {at}. Grep looked inside the files and returned only the lines with that text.',
  },
  lineByRead: {
    es: 'Está en {file}, línea {at}. Al abrirlo, entró el archivo entero.',
    en: 'It is in {file}, line {at}. Opening it brought in the whole file.',
  },
  lineByAll: {
    es: 'Está en {file}, línea {at}. Para ver esa línea, Claude abrió {files}: {tokens} tokens.',
    en: 'It is in {file}, line {at}. To see that line, Claude opened {files}: {tokens} tokens.',
  },
  namesByGlob: {
    es: 'Son {n}, en {folders}. Glob los encontró por su nombre, sin abrir ninguno.',
    en: 'There are {n}, in {folders}. Glob found them by name, without opening any.',
  },
  namesByRead: {
    es: 'Son {n}. Claude vio sus nombres, pero leyó líneas que este paso no necesita.',
    en: 'There are {n}. Claude saw their names, but read lines this step does not need.',
  },
  edited: {
    es: 'Ese texto aparece una sola vez, así que Edit cambió solo esa línea. {says}',
    en: 'That text appears only once, so Edit changed just that line. {says}',
  },
  complete: {
    es: 'Son {n}: {list}. {exporter} exporta la función otra vez como {alias}, y {byAlias} usan ese nombre.',
    en: 'There are {n}: {list}. {exporter} exports the function again as {alias}, and {byAlias} use that name.',
  },
  missingAlias: {
    es: '{missing}: {list}. {exporter} exporta la función otra vez como {alias}, y con ese nombre la llaman. {missed}',
    en: '{missing}: {list}. {exporter} exports the function again as {alias}, and they call it by that name. {missed}',
  },
  missingName: {
    es: '{missing}: {list}. Ahí la llaman por su propio nombre, {name}. {missed}',
    en: '{missing}: {list}. There it is called by its own name, {name}. {missed}',
  },
  known: {
    es: 'La respuesta ya está en el contexto: {list}. No hace falta otra llamada.',
    en: 'The answer is already in the context: {list}. No other call is needed.',
  },
  soFarNone: {
    es: 'Claude todavía no ha visto ninguna llamada a la función.',
    en: 'Claude has not seen any call to the function yet.',
  },
  soFar: {
    es: 'Hasta ahora hay {files} con llamadas: {list}. Siga buscando o, si cree que no hay más, responda.',
    en: 'So far, {files} with a call: {list}. Keep looking or, if you think there are no more, answer.',
  },
  more: {
    es: '{files} con llamadas: {list}. Cuando crea que no hay más, responda.',
    en: '{files} with calls: {list}. When you think there are no more, answer.',
  },
  allRead: {
    es: 'Claude abrió {files} y tiene todas las llamadas. Costó {tokens} tokens.',
    en: 'Claude opened {files} and has every call. It cost {tokens} tokens.',
  },
  alias: {
    es: '{exporter} exporta la función otra vez como {alias}. Busque también ese nombre.',
    en: '{exporter} exports the function again as {alias}. Search for that name too.',
  },
  ready: {
    es: 'Claude ya tiene el texto exacto de {file} y puede copiarlo en Edit.',
    en: 'Claude now has the exact text of {file} and can copy it into Edit.',
  },
  early: {
    es: 'Todavía no. Responda este paso antes de cambiar algo.',
    en: 'Not yet. Answer this step before you change anything.',
  },
  late: { es: 'El cambio ya está hecho.', en: 'The change is already made.' },
  blind: {
    es: 'Claude no ha visto todo ese texto, y Edit necesita una copia exacta. Abra primero {file}.',
    en: 'Claude has not seen all of that text, and Edit needs an exact copy. Open {file} first.',
  },
  repeated: {
    es: 'Ese texto aparece {n} veces. Edit no elige: devolvió un error y no cambió nada. {says}',
    en: 'That text appears {n} times. Edit does not choose: it returned an error and changed nothing. {says}',
  },
  spilled: {
    es: 'Edit cambió las {n} líneas con ese texto. {says}',
    en: 'Edit changed the {n} lines with that text. {says}',
  },
  nothingGlob: {
    es: 'Glob compara rutas y nombres de archivos, y ninguno coincide. {note}',
    en: 'Glob compares file paths and names, and none matches. {note}',
  },
  nothingGrep: {
    es: 'Grep busca dentro de los archivos, y ninguna línea tiene ese texto. {note}',
    en: 'Grep looks inside the files, and no line has that text. {note}',
  },
  otherGlob: {
    es: 'Glob encontró {names}. Un nombre no dice qué hay dentro del archivo. {note}',
    en: 'Glob found {names}. A name does not say what is inside the file. {note}',
  },
  otherNames: {
    es: 'Glob encontró {names}, y no son los que pide este paso. {note}',
    en: 'Glob found {names}, and they are not the ones this step asks for. {note}',
  },
  otherGrep: {
    es: 'Grep encontró {lines} en {files}, y ninguna responde este paso. {note}',
    en: 'Grep found {lines} in {files}, and none answers this step. {note}',
  },
  otherCalls: {
    es: 'Grep encontró {lines} en {files}, sin llamadas nuevas a la función. {note}',
    en: 'Grep found {lines} in {files}, with no new calls to the function. {note}',
  },
  otherRead: {
    es: 'La respuesta no está en {file}, y {lines} más ocupan el contexto.',
    en: 'The answer is not in {file}, and {lines} more take up the context.',
  },
  editNext: {
    es: 'Eso no cambia el archivo. Claude ya tiene el texto exacto: use Edit.',
    en: 'That does not change the file. Claude already has the exact text: use Edit.',
  },
  readNext: {
    es: 'Eso no cambia el archivo. Para usar Edit, Claude necesita ver el texto exacto de {file}.',
    en: 'That does not change the file. To use Edit, Claude needs to see the exact text of {file}.',
  },
  extra: {
    es: 'Este paso ya tenía respuesta. La llamada agregó {tokens} tokens.',
    en: 'This step already had its answer. The call added {tokens} tokens.',
  },
  // The reading and the challenge.
  readingStart: {
    es: 'El contexto está vacío: Claude no ha visto ni un nombre ni una línea del programa. Abrir {files} agregaría {all} tokens.',
    en: 'The context is empty: Claude has not seen a name or a line of the program. Opening {files} would add {all} tokens.',
  },
  reading: {
    es: 'Con {calls}, en el contexto hay {seen} de las {total} líneas del programa: {tokens} tokens. Abrir {files} agrega {all}.',
    en: 'After {calls}, the context has {seen} of the program’s {total} lines: {tokens} tokens. Opening {files} adds {all}.',
  },
  goal: {
    es: 'Complete los {steps} pasos con {limit} tokens o menos.',
    en: 'Complete the {steps} steps with {limit} tokens or fewer.',
  },
  hint: {
    es: 'Abrir {files} agrega {all} tokens.',
    en: 'Opening {files} adds {all} tokens.',
  },
  hintOver: {
    es: 'Ya hay más de {limit}. Puede terminar los pasos y después empezar de nuevo.',
    en: 'There are already more than {limit}. You can finish the steps and then start over.',
  },
  goalOver: {
    es: 'El trabajo quedó hecho, con {tokens} tokens. Empiece de nuevo y hágalo con {limit} o menos.',
    en: 'The job is done, with {tokens} tokens. Start over and do it with {limit} or fewer.',
  },
  goalMet: {
    es: 'El trabajo quedó hecho con {tokens} tokens. Solo abrir {files} cuesta {all}: {times} veces esa cantidad. {finding}',
    en: 'The job is done with {tokens} tokens. Just opening {files} costs {all}, or {times} times as much. {finding}',
  },
  simulated: {
    es: 'El programa es inventado, pero las búsquedas recorren de verdad estos archivos. Los tokens son aproximados: uno por cada 4 caracteres de lo que devuelve la herramienta. Aquí Grep busca el texto tal cual y muestra las líneas (output_mode: "content"). El real usa expresiones regulares y, si no le piden otra cosa, devuelve solo las rutas.',
    en: 'The program is invented, but the searches really run on these files. Tokens are approximate: one for every 4 characters the tool returns. Here Grep looks for the text as written and shows the lines (output_mode: "content"). The real one takes regular expressions and returns only the paths unless told otherwise.',
  },
} satisfies Record<string, Localized>
