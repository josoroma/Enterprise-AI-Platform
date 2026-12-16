import { WHAT_BEDROCK_DOES } from '@/lib/content/ai-practitioner/bedrock-getting-started/what-bedrock-does/constants'
import { TOURING_THE_CONSOLE } from '@/lib/content/ai-practitioner/bedrock-getting-started/touring-the-console/constants'
import { YOUR_FIRST_PROMPT } from '@/lib/content/ai-practitioner/bedrock-getting-started/your-first-prompt/constants'
import { FROM_PLAYGROUND_TO_APP } from '@/lib/content/ai-practitioner/bedrock-getting-started/from-playground-to-app/constants'
import type { Module } from '@/lib/content/schema'

/** Hands-on practice across areas, so it names no blueprint area of its own. */
export const BEDROCK_GETTING_STARTED: Module = {
  id: 'bedrock-getting-started',
  title: {
    es: 'Primeros pasos con Amazon Bedrock',
    en: 'First steps with Amazon Bedrock',
  },
  summary: {
    es: 'Desde el primer vistazo a la consola hasta una aplicación propia: en qué ayuda el servicio, cómo responde a un prompt y en qué trabajos se usa.',
    en: 'From a first look at the console to an app of your own: what the service helps with, how it answers a prompt, and the jobs it is used for.',
  },
  plan: [
    {
      id: 'what-bedrock-does',
      title: {
        es: 'Amazon Bedrock reúne muchos modelos en un solo servicio',
        en: 'Amazon Bedrock puts many models in one service',
      },
      tasks: ['2.3'],
    },
    {
      id: 'touring-the-console',
      title: {
        es: 'La consola sigue el orden del trabajo',
        en: 'The console follows the order of the work',
      },
      tasks: ['2.3'],
    },
    {
      id: 'your-first-prompt',
      title: {
        es: 'Su primer prompt y cómo mejorarlo',
        en: 'Your first prompt and how to improve it',
      },
      tasks: ['3.1', '3.2'],
    },
    {
      id: 'from-playground-to-app',
      title: {
        es: 'De una prueba en la consola a una aplicación propia',
        en: 'From a test in the console to an app of your own',
      },
      tasks: ['2.3', '3.1'],
    },
  ],
  lessons: [
    WHAT_BEDROCK_DOES,
    TOURING_THE_CONSOLE,
    YOUR_FIRST_PROMPT,
    FROM_PLAYGROUND_TO_APP,
  ],
  keepLearning: [
    {
      title: {
        es: 'Amazon Bedrock - Getting Started with Generative AI',
        en: 'Amazon Bedrock - Getting Started with Generative AI',
      },
      lang: 'en',
      publisher: 'Coursera',
      url: 'https://www.coursera.org/learn/amazon-bedrock-getting-started',
      note: {
        es: 'Un curso gratuito de AWS, de una hora, con una demostración en la consola. Está en inglés y ofrece el español entre sus otros idiomas. Pide inscribirse y no da certificado.',
        en: 'A free, one-hour course by AWS with a console demonstration. It is taught in English and lists Spanish among its other languages. You have to enroll, and it gives no certificate.',
      },
      accessed: '2026-12-15',
    },
    {
      title: {
        es: 'Exploring Amazon Nova models using Amazon Bedrock',
        en: 'Exploring Amazon Nova models using Amazon Bedrock',
      },
      lang: 'en',
      publisher: 'AWS Skill Builder',
      url: 'https://skillbuilder.aws/learn/VY9AD42GMS/exploring-amazon-nova-models-using-amazon-bedrock/XBBTWMHCSW',
      note: {
        es: 'Una familia de modelos vista de cerca: para qué sirve, cómo se cobra y qué hace con textos y contenido creativo. El sitio puede pedirle que inicie sesión.',
        en: 'One family of models up close: what it is for, how it is priced, and what it does with text and creative content. The site may ask you to sign in.',
      },
      accessed: '2026-12-15',
    },
  ],
}
