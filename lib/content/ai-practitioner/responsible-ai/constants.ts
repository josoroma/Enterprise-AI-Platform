import { RESPONSIBLE_AI_FEATURES } from '@/lib/content/ai-practitioner/responsible-ai/responsible-ai-features/constants'
import { DATA_BIAS_AND_VARIANCE } from '@/lib/content/ai-practitioner/responsible-ai/data-bias-and-variance/constants'
import { LEGAL_RISKS_AND_MODEL_CHOICE } from '@/lib/content/ai-practitioner/responsible-ai/legal-risks-and-model-choice/constants'
import { TRANSPARENCY_AND_EXPLAINABILITY } from '@/lib/content/ai-practitioner/responsible-ai/transparency-and-explainability/constants'
import type { Module } from '@/lib/content/schema'

export const RESPONSIBLE_AI: Module = {
  id: 'responsible-ai',
  title: {
    es: 'Usar la IA de forma responsable',
    en: 'Using AI responsibly',
  },
  summary: {
    es: 'Cómo detectar sesgos, reconocer riesgos legales y explicar a una persona por qué el sistema decidió lo que decidió.',
    en: 'How to spot bias, recognize legal risks, and explain to a person why the system decided what it did.',
  },
  area: 'responsible-ai',
  plan: [
    {
      id: 'responsible-ai-features',
      title: {
        es: 'Un filtro no basta para que un sistema sea responsable',
        en: 'A filter alone doesn’t make a system responsible',
      },
      tasks: ['4.1'],
    },
    {
      id: 'data-bias-and-variance',
      title: {
        es: 'Un modelo puede heredar los sesgos de sus datos',
        en: 'A model can inherit the bias in its data',
      },
      tasks: ['4.1'],
    },
    {
      id: 'legal-risks-and-model-choice',
      title: {
        es: 'Elegir un modelo trae riesgos legales y un costo ambiental',
        en: 'Choosing a model brings legal risks and an environmental cost',
      },
      tasks: ['4.1'],
    },
    {
      id: 'transparency-and-explainability',
      title: {
        es: 'Una explicación permite corregir una decisión',
        en: 'An explanation lets people correct a decision',
      },
      tasks: ['4.2'],
    },
  ],
  lessons: [
    RESPONSIBLE_AI_FEATURES,
    DATA_BIAS_AND_VARIANCE,
    LEGAL_RISKS_AND_MODEL_CHOICE,
    TRANSPARENCY_AND_EXPLAINABILITY,
  ],
  keepLearning: [
    {
      title: {
        es: 'AWS Artificial Intelligence Practitioner Learning Plan',
        en: 'AWS Artificial Intelligence Practitioner Learning Plan',
      },
      lang: 'en',
      publisher: 'AWS Skill Builder',
      url: 'https://skillbuilder.aws/learning-plan/G8ENMJ5QBE/aws-artificial-intelligence-practitioner-learning-plan/SU2A1EJM1A',
      note: {
        es: 'El plan general de AWS para trabajar con IA y sus servicios. La página de capacitación de AWS no muestra un curso dedicado a la IA responsable. El sitio puede pedirle que inicie sesión.',
        en: 'The general AWS plan for working with AI and its services. The AWS training page shows no course devoted to responsible AI. The site may ask you to sign in.',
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
        es: 'Uno de sus ejercicios pone barreras de protección a un asistente de chat para que responda según las normas de la empresa. El sitio puede pedirle que inicie sesión.',
        en: 'One of its exercises adds guardrails to a chat assistant so that it answers within company policy. The site may ask you to sign in.',
      },
      accessed: '2026-12-15',
    },
  ],
}
