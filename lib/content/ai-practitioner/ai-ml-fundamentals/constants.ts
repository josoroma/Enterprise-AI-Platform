import { WHAT_IS_AI } from '@/lib/content/ai-practitioner/ai-ml-fundamentals/what-is-ai/constants'
import { LEARNING_FROM_DATA } from '@/lib/content/ai-practitioner/ai-ml-fundamentals/learning-from-data/constants'
import { TRAINING_INFERENCE_AND_FIT } from '@/lib/content/ai-practitioner/ai-ml-fundamentals/training-inference-and-fit/constants'
import { WHEN_TO_USE_AI } from '@/lib/content/ai-practitioner/ai-ml-fundamentals/when-to-use-ai/constants'
import { AWS_AI_SERVICES } from '@/lib/content/ai-practitioner/ai-ml-fundamentals/aws-ai-services/constants'
import { RUNNING_A_MODEL } from '@/lib/content/ai-practitioner/ai-ml-fundamentals/running-a-model/constants'
import { ML_LIFECYCLE } from '@/lib/content/ai-practitioner/ai-ml-fundamentals/ml-lifecycle/constants'
import { MODEL_METRICS } from '@/lib/content/ai-practitioner/ai-ml-fundamentals/model-metrics/constants'
import type { Module } from '@/lib/content/schema'

export const AI_ML_FUNDAMENTALS: Module = {
  id: 'ai-ml-fundamentals',
  title: {
    es: 'Qué es la IA y cómo aprende',
    en: 'What AI is and how it learns',
  },
  summary: {
    es: 'Cómo aprende un modelo a partir de datos, cuándo conviene usar uno y cómo saber si funciona.',
    en: 'How a model learns from data, when it makes sense to use one, and how to tell whether it works.',
  },
  area: 'ai-ml',
  plan: [
    {
      id: 'what-is-ai',
      title: {
        es: 'La IA es más que los chatbots',
        en: 'AI is more than chatbots',
      },
      tasks: ['1.1'],
    },
    {
      id: 'learning-from-data',
      title: {
        es: 'Un modelo aprende de ejemplos',
        en: 'A model learns from examples',
      },
      tasks: ['1.1'],
    },
    {
      id: 'training-inference-and-fit',
      title: {
        es: 'Entrenar un modelo y usarlo son etapas distintas',
        en: 'Training a model and using it are separate stages',
      },
      tasks: ['1.1'],
    },
    {
      id: 'when-to-use-ai',
      title: {
        es: 'Use IA cuando una regla no alcanza',
        en: 'Use AI when a rule isn’t enough',
      },
      tasks: ['1.2'],
    },
    {
      id: 'aws-ai-services',
      title: {
        es: 'Lo que entra y lo que sale indican qué servicio usar',
        en: 'What goes in and what comes out point to the service',
      },
      tasks: ['1.2'],
    },
    {
      id: 'running-a-model',
      title: {
        es: 'No todas las respuestas tienen que ser inmediatas',
        en: 'Not every answer has to be immediate',
      },
      tasks: ['1.1', '1.3'],
    },
    {
      id: 'ml-lifecycle',
      title: {
        es: 'El trabajo sigue después de entrenar el modelo',
        en: 'The work continues after the model is trained',
      },
      tasks: ['1.3'],
    },
    {
      id: 'model-metrics',
      title: {
        es: 'La exactitud sola puede engañar',
        en: 'Accuracy alone can mislead',
      },
      tasks: ['1.3'],
    },
  ],
  lessons: [
    WHAT_IS_AI,
    LEARNING_FROM_DATA,
    TRAINING_INFERENCE_AND_FIT,
    WHEN_TO_USE_AI,
    AWS_AI_SERVICES,
    RUNNING_A_MODEL,
    ML_LIFECYCLE,
    MODEL_METRICS,
  ],
  keepLearning: [
    {
      title: {
        es: 'Machine Learning Essentials for Business and Technical Decision Makers',
        en: 'Machine Learning Essentials for Business and Technical Decision Makers',
      },
      lang: 'en',
      publisher: 'AWS Skill Builder',
      url: 'https://skillbuilder.aws/learn/BS7FAJ9AG5/machine-learning-essentials-for-business-and-technical-decision-makers/HF6GBX1XEM',
      note: {
        es: 'Una introducción al machine learning para quien toma decisiones, con o sin perfil técnico. El sitio puede pedirle que inicie sesión.',
        en: 'An introduction to machine learning for people who make decisions, technical or not. The site may ask you to sign in.',
      },
      accessed: '2026-12-15',
    },
    {
      title: {
        es: 'Amazon SageMaker AI Getting Started',
        en: 'Amazon SageMaker AI Getting Started',
      },
      lang: 'en',
      publisher: 'AWS Skill Builder',
      url: 'https://skillbuilder.aws/learn/R9R8GZ9TJ1/amazon-sagemaker-ai-getting-started/HDQAT92WP2',
      note: {
        es: 'Una demostración en la consola muestra para qué sirve Amazon SageMaker AI y qué conceptos usa. El sitio puede pedirle que inicie sesión.',
        en: 'A console demonstration shows what Amazon SageMaker AI is for and the concepts behind it. The site may ask you to sign in.',
      },
      accessed: '2026-12-15',
    },
  ],
}
