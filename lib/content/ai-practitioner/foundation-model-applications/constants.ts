import { CHOOSING_A_MODEL } from '@/lib/content/ai-practitioner/foundation-model-applications/choosing-a-model/constants'
import { INFERENCE_PARAMETERS } from '@/lib/content/ai-practitioner/foundation-model-applications/inference-parameters/constants'
import { PROMPT_TECHNIQUES } from '@/lib/content/ai-practitioner/foundation-model-applications/prompt-techniques/constants'
import { PROMPT_RISKS } from '@/lib/content/ai-practitioner/foundation-model-applications/prompt-risks/constants'
import { PROMPT_VERSIONS } from '@/lib/content/ai-practitioner/foundation-model-applications/prompt-versions/constants'
import { RAG_AND_VECTOR_STORES } from '@/lib/content/ai-practitioner/foundation-model-applications/rag-and-vector-stores/constants'
import { TRAINING_AND_FINE_TUNING } from '@/lib/content/ai-practitioner/foundation-model-applications/training-and-fine-tuning/constants'
import { CUSTOMIZATION_TRADEOFFS } from '@/lib/content/ai-practitioner/foundation-model-applications/customization-tradeoffs/constants'
import { AGENTS_IN_PRACTICE } from '@/lib/content/ai-practitioner/foundation-model-applications/agents-in-practice/constants'
import { EVALUATING_MODELS } from '@/lib/content/ai-practitioner/foundation-model-applications/evaluating-models/constants'
import { EVALUATING_APPLICATIONS } from '@/lib/content/ai-practitioner/foundation-model-applications/evaluating-applications/constants'
import type { Module } from '@/lib/content/schema'

export const FOUNDATION_MODEL_APPLICATIONS: Module = {
  id: 'foundation-model-applications',
  title: {
    es: 'Crear aplicaciones con modelos fundacionales',
    en: 'Building with foundation models',
  },
  summary: {
    es: 'Cómo elegir un modelo, darle buenas instrucciones, conectarlo con sus documentos y comprobar que la aplicación cumple su trabajo.',
    en: 'How to choose a model, give it good instructions, connect it to your documents, and check that the application does its job.',
  },
  area: 'fm-applications',
  plan: [
    {
      id: 'choosing-a-model',
      title: {
        es: 'El mejor modelo depende de la tarea',
        en: 'The best model depends on the task',
      },
      tasks: ['2.2', '3.1'],
    },
    {
      id: 'inference-parameters',
      title: {
        es: 'La temperatura y la longitud cambian la respuesta',
        en: 'Temperature and length change the answer',
      },
      tasks: ['3.1'],
    },
    {
      id: 'prompt-techniques',
      title: {
        es: 'Los ejemplos y los pasos logran lo que no logra una instrucción',
        en: 'Examples and steps do what an instruction can’t',
      },
      tasks: ['3.2'],
    },
    {
      id: 'prompt-risks',
      title: {
        es: 'Un prompt puede sufrir ataques',
        en: 'A prompt can be attacked',
      },
      tasks: ['3.2'],
    },
    {
      id: 'prompt-versions',
      title: {
        es: 'Un prompt se cambia con versiones y pruebas',
        en: 'Change a prompt with versions and tests',
      },
      tasks: ['3.2'],
    },
    {
      id: 'rag-and-vector-stores',
      title: {
        es: 'RAG busca en sus documentos antes de responder',
        en: 'RAG searches your documents before it answers',
      },
      tasks: ['3.1'],
    },
    {
      id: 'training-and-fine-tuning',
      title: {
        es: 'Un modelo primero lee mucho y después practica con ejemplos',
        en: 'A model reads widely first, then practices on examples',
      },
      tasks: ['3.3'],
    },
    {
      id: 'customization-tradeoffs',
      title: {
        es: 'Hay varias formas de adaptar un modelo, con costos distintos',
        en: 'There are several ways to adapt a model, at different costs',
      },
      tasks: ['3.1'],
    },
    {
      id: 'agents-in-practice',
      title: {
        es: 'Un agente conviene cuando los pasos cambian en cada caso',
        en: 'An agent helps when the steps change with each case',
      },
      tasks: ['3.1'],
    },
    {
      id: 'evaluating-models',
      title: {
        es: 'Cada métrica ve solo una parte de la calidad',
        en: 'Each metric sees only part of the picture',
      },
      tasks: ['3.4'],
    },
    {
      id: 'evaluating-applications',
      title: {
        es: 'Una aplicación se evalúa por lo que logra',
        en: 'An application is judged by what it gets done',
      },
      tasks: ['3.4'],
    },
  ],
  lessons: [
    CHOOSING_A_MODEL,
    INFERENCE_PARAMETERS,
    PROMPT_TECHNIQUES,
    PROMPT_RISKS,
    PROMPT_VERSIONS,
    RAG_AND_VECTOR_STORES,
    TRAINING_AND_FINE_TUNING,
    CUSTOMIZATION_TRADEOFFS,
    AGENTS_IN_PRACTICE,
    EVALUATING_MODELS,
    EVALUATING_APPLICATIONS,
  ],
  keepLearning: [
    {
      title: {
        es: 'Building Generative AI Applications Using Amazon Bedrock',
        en: 'Building Generative AI Applications Using Amazon Bedrock',
      },
      lang: 'en',
      publisher: 'AWS Skill Builder',
      url: 'https://skillbuilder.aws/learn/TM4ZAXTGEZ/building-generative-ai-applications-using-amazon-bedrock/WM6Z6ZHU7K',
      note: {
        es: 'Para quien diseña soluciones: cómo armar una aplicación con las API de Amazon Bedrock o con LangChain. El sitio puede pedirle que inicie sesión.',
        en: 'For people who design solutions: how to put an application together with the Amazon Bedrock APIs or with LangChain. The site may ask you to sign in.',
      },
      accessed: '2026-12-15',
    },
    {
      title: {
        es: 'Generative AI Learning Plan for Developers',
        en: 'Generative AI Learning Plan for Developers',
      },
      lang: 'en',
      publisher: 'AWS Skill Builder',
      url: 'https://skillbuilder.aws/learning-plan/5C9XQBTXBB/generative-ai-learning-plan-for-developers-includes-labs/EGATKJP13J',
      note: {
        es: 'Para quien programa: un plan con laboratorios para usar modelos de lenguaje tal como vienen, sin ajuste fino. Algunos de sus cursos requieren una suscripción. El sitio puede pedirle que inicie sesión.',
        en: 'For people who write software: a plan with labs on using language models as they come, without fine-tuning. Some of its trainings require a subscription. The site may ask you to sign in.',
      },
      accessed: '2026-12-15',
    },
  ],
}
