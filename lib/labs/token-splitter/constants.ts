import type { Localized } from '@/lib/i18n/types'
import type { Frame, SavedTokenizer } from '@/lib/labs/token-splitter/types'

/** The mark that stands for a space in the drawing and in the text. */
export const SPACE_MARK = '␣'

/** What a character outside the vocabulary gets. */
export const UNKNOWN_ID = 0

/**
 * A pair seen fewer times than this is not worth a token of its own. Each word
 * counts twice, with and without its space, so a pair inside a word gets here
 * after two sightings.
 */
export const MIN_PAIR_COUNT = 3

/** Letters a word needs for the goal. */
export const GOAL_LETTERS = 4

export const MAX_TEXT_LENGTH = 60

/** In seconds, as Motion takes it. */
export const MERGE_TRANSITION = { duration: 0.35, ease: 'easeOut' } as const

export const STILL_TRANSITION = { duration: 0 } as const

/**
 * A single character is as wide as a three-digit id, so ids never touch. A
 * 375px page leaves about 310px for the narrow drawing, so a unit is a pixel.
 * The wide one takes over at 672px (`@2xl`).
 */
export const FRAMES = {
  narrow: {
    width: 310,
    minRows: 3,
    inset: 1,
    column: 9.6,
    padding: 7.2,
    gap: 4,
    tileHeight: 36,
    idOffset: 14,
    rowHeight: 62,
    fontSize: 16,
    notch: 7,
    idFontSize: 13,
  },
  wide: {
    width: 800,
    minRows: 1,
    inset: 1,
    column: 12,
    padding: 8,
    gap: 4,
    tileHeight: 44,
    idOffset: 17,
    rowHeight: 76,
    fontSize: 20,
    notch: 8,
    idFontSize: 15,
  },
} satisfies Record<string, Frame>

export const TOKEN_SPLITTER_TEXT = {
  title: {
    es: 'Las letras se unen y forman tokens más largos',
    en: 'Letters join into longer tokens',
  },
  task: {
    es: 'Elija una frase o escriba la suya y avance unión por unión. Fíjese en qué palabras se completan y cuáles quedan en pedazos.',
    en: 'Pick a phrase or type your own, then step through the merges. Watch which words come together and which stay in pieces.',
  },
  samples: { es: 'Frases de ejemplo', en: 'Sample phrases' },
  field: { es: 'Su texto', en: 'Your text' },
  fieldHelp: {
    es: 'Hasta {max} caracteres. Una mayúscula y su minúscula son caracteres distintos.',
    en: 'Up to {max} characters. A capital letter and its lowercase form are different characters.',
  },
  steps: { es: 'Uniones', en: 'Merges' },
  stepOf: { es: '{step} de {steps}', en: '{step} of {steps}' },
  previous: { es: 'Deshacer la última unión', en: 'Undo the last merge' },
  next: { es: 'Aplicar la siguiente unión', en: 'Apply the next merge' },
  legend: {
    es: 'El signo ␣ es un espacio. Las muescas señalan dónde se unió el último par. Al final, el número debajo de cada token es su id en este vocabulario de {size} tokens.',
    en: 'The ␣ symbol is a space. The notches show where the latest pair joined. At the end, the number under each token is its id in this vocabulary of {size} tokens.',
  },
  characters: { es: 'Caracteres', en: 'Characters' },
  tokens: { es: 'Tokens', en: 'Tokens' },
  charactersPerToken: {
    es: 'Caracteres por token',
    en: 'Characters per token',
  },
  statsNote: {
    es: 'Mientras más caracteres caben en cada token, menos tokens gasta el mismo texto.',
    en: 'The more characters fit in each token, the fewer tokens the same text uses.',
  },
  space: { es: 'el espacio', en: 'the space' },
  quoted: { es: '«{word}»', en: '“{word}”' },
  drawing: {
    es: 'Texto dividido en tokens ({count}): {tokens}.',
    en: 'Text split into tokens ({count}): {tokens}.',
  },
  drawingEmpty: { es: 'No hay texto que dividir.', en: 'No text to split.' },
  tokenWithId: { es: '{token} con id {id}', en: '{token} with id {id}' },
  empty: {
    es: 'Escriba un texto para ver cómo se divide.',
    en: 'Type some text to see how it splits.',
  },
  start: {
    es: 'Cada carácter es un token, también cada espacio (␣). Las uniones siguen el orden en que se aprendieron: primero los pares más frecuentes.',
    en: 'Every character is a token, and so is each space (␣). The merges run in the order they were learned, most frequent pairs first.',
  },
  joined: {
    es: 'Este paso unió {left} con {right} y formó {joined}.',
    en: 'This step joined {left} with {right} and made {joined}.',
  },
  joinedInPlaces: {
    es: 'Este paso unió {left} con {right} y formó {joined} en {places} lugares.',
    en: 'This step joined {left} with {right} and made {joined} in {places} places.',
  },
  noMerges: {
    es: 'Ningún par de este texto está entre las uniones aprendidas, así que cada carácter queda como un token.',
    en: 'No pair in this text is among the learned merges, so every character stays a token.',
  },
  finished: {
    es: 'No quedan más pares por unir.',
    en: 'No pairs are left to join.',
  },
  unknown: {
    es: 'El id 0 es para los caracteres que este tokenizador nunca vio.',
    en: 'Id 0 is for characters this tokenizer has never seen.',
  },
  goal: {
    es: 'Encuentre una palabra de cuatro letras o más que siga en letras sueltas después de la última unión.',
    en: 'Find a word of four or more letters that is still in single letters after the last merge.',
  },
  goalHint: {
    es: 'Pista: este tokenizador aprendió de frases sobre tiendas, comida y viajes, casi todas en minúsculas.',
    en: 'Hint: this tokenizer learned from sentences about shops, food and travel, almost all in lowercase.',
  },
  goalWhy: {
    es: '{word} gasta un token por letra, porque ninguno de sus pares está entre las uniones aprendidas.',
    en: '{word} uses one token per letter, because none of its pairs is among the learned merges.',
  },
  simulated: {
    es: 'Este tokenizador aprendió de {words} palabras escritas para este laboratorio, en español e inglés, y contó cada una dos veces: con un espacio antes y sin él. Los reales aprenden de muchísimo más texto y tienen vocabularios mucho más grandes. Muchos unen bytes en lugar de caracteres, así que para ellos ningún carácter es desconocido.',
    en: 'This tokenizer learned from {words} words written for this lab, in Spanish and English, and counted each one twice: with a space before it and without. Real ones learn from far more text and have much larger vocabularies. Many join bytes instead of characters, so no character is unknown to them.',
  },
} satisfies Record<string, Localized>

/**
 * What `learnTokenizer` finds in CORPUS, so a page does not learn it again. A
 * test compares the two and prints the new value when the corpus changes.
 */
export const SAVED_TOKENIZER: SavedTokenizer = {
  characters: '␣,.12458?ACDEGHILMNQRSTVWYabcdefghiklmnopqrstuvwy¿áéíñóú',
  merges: `
h+e o+r e+s a+n ␣+t e+n l+a e+l e+r l+e T+he r+e ␣+c ␣+a d+o i+n ␣+p i+s a+r
␣+f ␣+s an+d d+a o+m o+u t+he ␣+m c+a ␣t+he a+t ␣+la d+e i+t u+n ␣+The E+l L+a
a+s an+a b+o i+en o+n r+o ␣+y b+re c+h e+d r+a R+e a+ñ añ+ana bo+l e+t g+h
gh+t h+o o+p ou+r v+es t+e ␣+and a+le d+el d+er ed+i edi+do es+t est+á ho+t
ien+da k+et o+f or+der or+e t+a t+ore u+e ␣+n c+i e+m s+o t+o ␣+El ␣+La ␣+is
bol+so ca+do da+y em+bolso f+un fun+d g+a hot+el l+le om+or om+p omor+ro
omorro+w op+en r+es r+u ra+in v+e ␣+b ␣+de ␣+en ␣c+a ␣f+or f+e f+or ␣+Re ␣+el
a+b a+ch a+d a+ves ar+ket as+e bre+ad e+ach e+ar er+cado f+é fe+e g+r i+ght
i+ves ien+te in+g l+iente l+o la+s la+y lay+a le+aves lle+ga m+o of+fee omp+r
ompr+ó open+s ou+ght r+en r+ives re+e t+er ue+ve ␣+del ␣+está ␣+h ␣+in ␣+order
␣+v ␣a+t ␣m+añana ␣p+edido ␣p+or ␣s+tore ␣t+ienda ␣t+o m+añana p+edido p+or
s+tore t+ienda ␣+4 ␣+hotel ␣+re ␣+un ␣+w ␣a+bre ␣f+ru ␣la+s ␣s+ale 1+2 2+1
5+12 8+21 A+n a+bre a+do a+l a+p a+v and+mo andmo+the andmothe+r ar+a av+or
b+ado bo+le bol+la bole+to c+e c+ket da+d el+l el+o ell+s er+o er+s er+y es+a
f+ru gr+andmother h+ree he+r her+m herm+ana i+cket i+l i+on in+e is+ter it+y
l+ight le+ase lo+s m+b n+ing on+ion or+ning q+u s+ale u+dad u+elo u+r ue+la
␣+I ␣+M ␣+T ␣+bread ␣+do ␣+es ␣+leaves ␣+llega ␣+opens ␣Re+embolso ␣Re+fund
␣a+r ␣ar+rives ␣b+each ␣b+ought ␣c+i ␣c+offee ␣c+ompró ␣ca+fé ␣ca+liente
␣m+arket ␣m+ercado ␣m+i ␣m+y ␣p+an ␣p+laya ␣s+u ␣t+omorrow ␣t+rain ␣t+ren
␣y+our Re+embolso Re+fund ar+rives b+each b+ought c+offee c+ompró ca+fé
ca+liente ch+a h+an m+arket m+ercado m+i m+y p+an p+e p+laya p+ro s+u
t+omorrow t+rain t+ren v+ery y+our
`,
  words: 460,
}

/** Everyday sentences, written for this lab. Its only learning text. */
export const CORPUS = [
  'La tienda abre mañana a las nueve.',
  'La tienda abre temprano y cierra a las ocho.',
  'Mañana la tienda vende pan, queso y café.',
  'El pedido llega mañana por la tarde.',
  'Su pedido sale hoy de la tienda.',
  'El reembolso del pedido llega en tres días.',
  'Reembolso del pedido 4512 aprobado.',
  'Reembolso del boleto de tren.',
  'Reembolso del hotel en la playa.',
  'Ana compró pan y café en la tienda.',
  'Luis compró un boleto para el tren de la mañana.',
  'Mi hermana compró una mesa y tres sillas.',
  '¿A qué hora abre el mercado?',
  'El mercado abre los sábados por la mañana.',
  'En el mercado venden fruta, pescado y flores.',
  'La fruta está fresca y el pan está caliente.',
  'Quiero una mesa para cuatro personas, por favor.',
  'La cuenta, por favor.',
  'El café está muy caliente.',
  'La sopa lleva papa, cebolla y un poco de sal.',
  'Corte la cebolla y caliente el agua.',
  'La receta es de mi abuela.',
  'El tren sale a las nueve y llega a las doce.',
  'El hotel está cerca de la playa.',
  'Vamos a la playa con mi hermana y mi abuela.',
  'Hoy llueve, mañana sale el sol.',
  'El número de su pedido es 4821.',
  'Gracias por su compra.',
  'La entrega es gratis en la ciudad.',
  'El vuelo a la ciudad sale en dos horas.',
  'La maleta está en la habitación.',
  'Necesito cambiar la fecha del vuelo.',
  'The store opens tomorrow at nine.',
  'The store opens early and closes at eight.',
  'Tomorrow the store sells bread, cheese and coffee.',
  'The order arrives tomorrow in the afternoon.',
  'Your order leaves the store today.',
  'The refund for your order arrives in three days.',
  'Refund for order 4512 approved.',
  'Refund for the train ticket.',
  'Refund for the hotel near the beach.',
  'Anna bought bread and coffee at the store.',
  'Tom bought a ticket for the morning train.',
  'My sister bought a table and three chairs.',
  'What time does the market open?',
  'The market opens on Saturday morning.',
  'The market sells fruit, fish and flowers.',
  'The fruit is fresh and the bread is warm.',
  'I want a table for four people, please.',
  'The bill, please.',
  'The coffee is very hot.',
  'The soup has potato, onion and a little salt.',
  'Cut the onion and heat the water.',
  'The recipe is from my grandmother.',
  'The train leaves at nine and arrives at twelve.',
  'The hotel is near the beach.',
  'We are going to the beach with my sister and my grandmother.',
  'It rains today, the sun comes out tomorrow.',
  'The number of your order is 4821.',
  'Thank you for your purchase.',
  'Delivery is free in the city.',
  'The flight to the city leaves in two hours.',
  'The suitcase is in the room.',
  'I need to change the date of the flight.',
]
