import { TOKENS_AND_EMBEDDINGS } from '@/lib/content/ai-practitioner/genai-fundamentals/tokens-and-embeddings/constants'
import { FOUNDATION_MODELS } from '@/lib/content/ai-practitioner/genai-fundamentals/foundation-models/constants'
import { CONTEXT_ENGINEERING } from '@/lib/content/ai-practitioner/genai-fundamentals/context-engineering/constants'
import { AGENTIC_AI } from '@/lib/content/ai-practitioner/genai-fundamentals/agentic-ai/constants'
import { STRENGTHS_AND_LIMITS } from '@/lib/content/ai-practitioner/genai-fundamentals/strengths-and-limits/constants'
import { GENAI_FOR_BUSINESS } from '@/lib/content/ai-practitioner/genai-fundamentals/genai-for-business/constants'
import { AWS_GENAI_SERVICES } from '@/lib/content/ai-practitioner/genai-fundamentals/aws-genai-services/constants'
import { GENAI_COSTS } from '@/lib/content/ai-practitioner/genai-fundamentals/genai-costs/constants'
import type { Module } from '@/lib/content/schema'

export const GENAI_FUNDAMENTALS: Module = {
  id: 'genai-fundamentals',
  title: {
    es: 'Cómo funciona la IA generativa',
    en: 'How generative AI works',
  },
  summary: {
    es: 'Qué hace un modelo con su texto, por qué a veces inventa respuestas y de qué depende lo que cuesta usarlo.',
    en: 'What a model does with your text, why it sometimes makes things up, and what drives the cost of using it.',
  },
  area: 'genai',
  plan: [
    {
      id: 'tokens-and-embeddings',
      title: {
        es: 'Un modelo convierte el texto en números',
        en: 'A model turns text into numbers',
      },
      tasks: ['2.1'],
    },
    {
      id: 'foundation-models',
      title: {
        es: 'Un modelo fundacional sirve para muchas tareas',
        en: 'One foundation model can do many tasks',
      },
      tasks: ['2.1'],
    },
    {
      id: 'context-engineering',
      title: {
        es: 'La respuesta depende de lo que el modelo tiene a la vista',
        en: 'The answer depends on what the model can see',
      },
      tasks: ['2.1'],
    },
    {
      id: 'agentic-ai',
      title: {
        es: 'Un agente elige pasos y usa herramientas',
        en: 'An agent chooses steps and uses tools',
      },
      tasks: ['2.1'],
    },
    {
      id: 'strengths-and-limits',
      title: {
        es: 'Una respuesta bien escrita puede ser falsa',
        en: 'A well-written answer can be false',
      },
      tasks: ['2.2'],
    },
    {
      id: 'genai-for-business',
      title: {
        es: 'El ahorro depende de los casos que la IA sí resuelve',
        en: 'Savings depend on the cases AI really solves',
      },
      tasks: ['2.2'],
    },
    {
      id: 'aws-genai-services',
      title: {
        es: 'El servicio de AWS depende de cuánto quiera operar usted',
        en: 'The right AWS service depends on how much you want to run',
      },
      tasks: ['2.3'],
    },
    {
      id: 'genai-costs',
      title: {
        es: 'El costo depende de los tokens, la prisa y el volumen',
        en: 'Cost depends on tokens, urgency and volume',
      },
      tasks: ['2.3'],
    },
  ],
  lessons: [
    TOKENS_AND_EMBEDDINGS,
    FOUNDATION_MODELS,
    CONTEXT_ENGINEERING,
    AGENTIC_AI,
    STRENGTHS_AND_LIMITS,
    GENAI_FOR_BUSINESS,
    AWS_GENAI_SERVICES,
    GENAI_COSTS,
  ],
  keepLearning: [
    {
      title: {
        es: 'Generative AI for Executives',
        en: 'Generative AI for Executives',
      },
      lang: 'en',
      publisher: 'AWS Skill Builder',
      url: 'https://skillbuilder.aws/learn/9EBNY921AD/generative-ai-for-executives/YF6GW2BT1E',
      note: {
        es: 'Repasa los conceptos y el vocabulario de la IA generativa desde el punto de vista de una empresa. El sitio puede pedirle que inicie sesión.',
        en: 'Goes over the ideas and vocabulary of generative AI from the point of view of a business. The site may ask you to sign in.',
      },
      accessed: '2026-12-15',
    },
    {
      title: {
        es: 'AWS SimuLearn: AI Practitioner',
        en: 'AWS SimuLearn: AI Practitioner',
      },
      lang: 'en',
      publisher: 'AWS Skill Builder',
      url: 'https://skillbuilder.aws/learning-plan/3HCD821CNZ/aws-simulearn-generative-ai-practitioner/BFKGA5VM8H',
      note: {
        es: 'Usted conversa con un cliente simulado, le propone una solución y la arma en un laboratorio. El sitio puede pedirle que inicie sesión.',
        en: 'You talk with a simulated customer, propose a solution and build it in a lab. The site may ask you to sign in.',
      },
      accessed: '2026-12-15',
    },
    {
      title: {
        es: 'Amazon Bedrock AgentCore Getting Started',
        en: 'Amazon Bedrock AgentCore Getting Started',
      },
      lang: 'en',
      publisher: 'AWS Skill Builder',
      url: 'https://skillbuilder.aws/learn/SXMNDA9AJ1/amazon-bedrock-agentcore-getting-started/6SGJD8ZV9A',
      note: {
        es: 'Para seguir con los agentes: cómo crearlos y usarlos a gran escala con Amazon Bedrock AgentCore. El sitio puede pedirle que inicie sesión.',
        en: 'A next step on agents: how to build them and scale them with Amazon Bedrock AgentCore. The site may ask you to sign in.',
      },
      accessed: '2026-12-15',
    },
  ],
}
