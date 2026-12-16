import { SECURING_AI_SYSTEMS } from '@/lib/content/ai-practitioner/security-and-governance/securing-ai-systems/constants'
import { AI_THREATS_AND_GROUNDING } from '@/lib/content/ai-practitioner/security-and-governance/ai-threats-and-grounding/constants'
import { DATA_GOVERNANCE } from '@/lib/content/ai-practitioner/security-and-governance/data-governance/constants'
import { COMPLIANCE_ON_AWS } from '@/lib/content/ai-practitioner/security-and-governance/compliance-on-aws/constants'
import type { Module } from '@/lib/content/schema'

export const SECURITY_AND_GOVERNANCE: Module = {
  id: 'security-and-governance',
  title: {
    es: 'Proteger y gobernar los sistemas de IA',
    en: 'Securing and governing AI systems',
  },
  summary: {
    es: 'Cómo proteger los datos, los prompts y los permisos de un sistema de IA, y cómo demostrar que cumple las normas.',
    en: 'How to protect the data, prompts and permissions of an AI system, and how to show that it follows the rules.',
  },
  area: 'security-governance',
  plan: [
    {
      id: 'securing-ai-systems',
      title: {
        es: 'La seguridad en AWS es una responsabilidad compartida',
        en: 'Security on AWS is a shared responsibility',
      },
      tasks: ['5.1'],
    },
    {
      id: 'ai-threats-and-grounding',
      title: {
        es: 'Revise lo que entra, lo que sale y la fuente de cada respuesta',
        en: 'Check what goes in, what comes out and the source of each answer',
      },
      tasks: ['5.1'],
    },
    {
      id: 'data-governance',
      title: {
        es: 'Gobernar los datos es decidir dónde están y cuánto tiempo se guardan',
        en: 'Governing data means deciding where it lives and how long it is kept',
      },
      tasks: ['5.1', '5.2'],
    },
    {
      id: 'compliance-on-aws',
      title: {
        es: 'El informe de AWS no demuestra que usted cumple',
        en: 'An AWS report doesn’t prove you’re compliant',
      },
      tasks: ['5.2'],
    },
  ],
  lessons: [
    SECURING_AI_SYSTEMS,
    AI_THREATS_AND_GROUNDING,
    DATA_GOVERNANCE,
    COMPLIANCE_ON_AWS,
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
        es: 'El plan general de AWS para trabajar con IA y sus servicios. Puede seguirlo al terminar este curso. El sitio puede pedirle que inicie sesión.',
        en: 'The general AWS plan for working with AI and its services. You can follow it after this course. The site may ask you to sign in.',
      },
      accessed: '2026-12-15',
    },
    {
      title: {
        es: 'Catálogo de capacitación en IA de AWS',
        en: 'AWS catalog of AI training',
      },
      publisher: 'AWS Skill Builder',
      url: 'https://skillbuilder.aws/category/domain/artificial-intelligence',
      note: {
        es: 'La lista de cursos de IA de AWS, para buscar ahí los de seguridad y gobernanza. El sitio puede pedirle que inicie sesión.',
        en: 'The list of AWS courses on AI, where you can look for security and governance. The site may ask you to sign in.',
      },
      accessed: '2026-12-15',
    },
  ],
}
