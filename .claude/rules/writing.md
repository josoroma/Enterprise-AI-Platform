---
paths:
  - 'lib/**/constants.ts'
  - 'lib/content/**/*.ts'
---

# Writing

The reader is an adult who is new to AI, may be reading on a phone after work, and is nervous about an exam. Be clear, warm and direct. Explain a thing once, with a concrete example, and trust the reader.

Write each edition as a native speaker would. Translate the meaning, not the sentence. Facts, numbers, citations, defined terms and right answers are the same in both.

All copy goes through `/review-copy` before it ships. `humanizer` covers English. Its patterns do not transfer word for word, so Spanish has its own list below.

## Both editions

- Say it. Do not announce that you are about to.
- One idea per sentence, one topic per paragraph, three or four sentences at most.
- Address the reader. Use the present tense and active verbs.
- Headings are sentence case and say something: "A token is not a word", not "Introduction".
- A rule worth remembering is worded the same way every time.
- Use an everyday situation: a message to a customer, a recipe, a refund request. Invent names and companies.
- Do not call anything easy, simple or obvious.
- Use a company's official name for a service or a product, untranslated: Amazon Bedrock, Amazon OpenSearch Service, Claude Code, Message Batches API.
- No exclamation marks, no emoji, no jokes that need a culture to land.

## Terms in both languages

Readers meet the English words in consoles, in documentation and in the exams, and some exams are not offered in Spanish. On first use in a lesson, give both: "ventana de contexto (context window)" in Spanish, "context window (ventana de contexto)" in English. After that, use one form.

`docs/glossary.md` has the form to use and the variants AWS's Spanish pages use. When AWS is inconsistent, teach our form and mention the other once, because the exam may use it. `token` and `machine learning` stay in English in Spanish text.

## Spanish

Neutral Latin American Spanish, with **usted** ("elija", "su texto"). Never "tú", "vos" or "vosotros". "Costo", "computadora", "video", "aplicación". Decimal point and comma for thousands, as in the exam guide for Latin America: 4.7 and 8,192. Comillas angulares: «así».

Patterns to avoid:

| Pattern                    | Looks like                                                                                | Instead                           |
| -------------------------- | ----------------------------------------------------------------------------------------- | --------------------------------- |
| Contraste reflejo          | "No es solo X, es Y", "no se trata de X, sino de Y"                                       | Diga Y                            |
| Remate                     | "Y ahí está la clave.", "Así de simple."                                                  | Termine en el último dato         |
| Frase profunda             | "En esencia", "el corazón de la IA", "lo que realmente importa"                           | Diga qué ocurre                   |
| Anuncio                    | "Cabe destacar que", "es importante señalar que", "veamos", "a continuación"              | Empiece por el dato               |
| Discusión con nadie        | "Muchos creen que…", "podría pensarse que…"                                               | Solo si el error es real          |
| Tríada por costumbre       | "rápido, seguro y escalable"                                                              | Los elementos que de verdad hay   |
| Raya o dos puntos por todo | Incisos con raya en cada párrafo                                                          | Punto, coma o paréntesis          |
| Pasiva y "se" sin actor    | "se recomienda", "es utilizado por"                                                       | Nombre quién lo hace              |
| Gerundio de consecuencia   | "…, permitiendo así reducir costos"                                                       | Otra oración, con sujeto          |
| Palabras infladas          | crucial, fundamental, robusto, potenciar, aprovechar, panorama, ecosistema, sumergirse    | La palabra común                  |
| Verbo de adorno            | "constituye", "representa", "cuenta con", "permite realizar"                              | es, tiene, hace                   |
| Autoridad vaga             | "los expertos coinciden", "diversos estudios"                                             | Cite la fuente o quite la frase   |
| Calco del inglés           | "aplicar para", "soportar" (admitir), "asumir" (suponer), "eventualmente" (con el tiempo) | El verbo español                  |
| Mayúsculas a la inglesa    | "Modelos Fundacionales", "Cómo Funciona"                                                  | Solo la inicial y nombres propios |
| Sobra de conversación      | "¡Claro!", "Espero que le sirva", "En resumen"                                            | Quítela                           |

## English

Plain international English with American spelling. Contractions are fine. Commas for thousands, point for decimals. Curly quotes and apostrophes: “like this”, don’t. A comma or period goes after the closing quote of a label, a word or a sample of text, and before it when somebody’s sentence ends there: “It’s on your website,” she says.

`humanizer` has the full list. These are the ones that turn up most in course text:

| Pattern                | Looks like                                                    | Instead                       |
| ---------------------- | ------------------------------------------------------------- | ----------------------------- |
| Reflex contrast        | "It's not just X, it's Y"                                     | Say Y                         |
| One-line closer        | "And that's the key.", "That matters."                        | End on the last fact          |
| Deep-sounding saying   | "At its core", "what really matters"                          | Say what happens              |
| Run-up                 | "It's worth noting that", "Let's dive in", "Here's the thing" | Start with the fact           |
| Forced triad           | "fast, secure and scalable"                                   | The items there really are    |
| Dash as connector      | Two asides between dashes in every paragraph                  | Period, comma or parentheses  |
| Shallow -ing tail      | ", enabling teams to reduce costs"                            | A new sentence with a subject |
| Stock words            | crucial, robust, leverage, seamless, landscape, delve, unlock | The common word               |
| Dodging "is" and "has" | "serves as", "boasts", "features"                             | is, has                       |
| Chat leftovers         | "Great question", "I hope this helps", "In summary"           | Delete                        |

## Editing never changes

Facts, numbers, dates, names, citations, term links, code, ids, and which answer is right. If one of them looks wrong, report it and leave it as it is.
