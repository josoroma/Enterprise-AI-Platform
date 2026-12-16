import type { Blueprint } from '@/lib/content/schema'

/** The exam guide's areas and weights. The task texts are our own words. */
export const AI_PRACTITIONER_BLUEPRINT: Blueprint = {
  title: { es: 'Guía del examen AIF-C01', en: 'AIF-C01 exam guide' },
  version: '1.2',
  source: 'aif-c01-guide',
  versionSource: 'aif-c01-revisions',
  areas: [
    {
      id: 'ai-ml',
      title: {
        es: 'Aspectos básicos de la IA y el ML',
        en: 'Fundamentals of AI and ML',
      },
      weight: 20,
      source: 'aif-c01-domain-1',
      tasks: [
        {
          id: '1.1',
          text: {
            es: 'Distinguir la IA, el machine learning, la IA generativa y los agentes, y explicar cómo aprende un modelo y cómo se usa.',
            en: 'Tell AI, machine learning, generative AI and agents apart, and say how a model learns and how it is used.',
          },
        },
        {
          id: '1.2',
          text: {
            es: 'Decidir si la IA ayuda con un problema y, en ese caso, qué técnica o servicio de AWS usar.',
            en: 'Decide whether AI helps with a problem and, if it does, which technique or AWS service to use.',
          },
        },
        {
          id: '1.3',
          text: {
            es: 'Seguir un proyecto de IA desde los datos hasta la supervisión del modelo en producción, y leer sus métricas.',
            en: 'Follow an AI project from its data to the monitoring of the model in production, and read its metrics.',
          },
        },
      ],
    },
    {
      id: 'genai',
      title: {
        es: 'Aspectos básicos de la IA generativa',
        en: 'Fundamentals of GenAI',
      },
      weight: 24,
      source: 'aif-c01-domain-2',
      tasks: [
        {
          id: '2.1',
          text: {
            es: 'Reconocer las piezas de la IA generativa: tokens, embeddings, contexto, modelos fundacionales y agentes.',
            en: 'Recognize the pieces of generative AI: tokens, embeddings, context, foundation models and agents.',
          },
        },
        {
          id: '2.2',
          text: {
            es: 'Decir qué hace bien la IA generativa, en qué falla y cómo se mide su valor para una empresa.',
            en: 'Say what generative AI does well, where it fails, and how its value to a business is measured.',
          },
        },
        {
          id: '2.3',
          text: {
            es: 'Conocer los servicios de AWS para crear aplicaciones con IA generativa, qué ventajas dan y de qué depende su costo.',
            en: 'Know the AWS services for building with generative AI, what they offer, and what drives their cost.',
          },
        },
      ],
    },
    {
      id: 'fm-applications',
      title: {
        es: 'Aplicaciones de los modelos fundacionales',
        en: 'Applications of foundation models',
      },
      weight: 28,
      source: 'aif-c01-domain-3',
      tasks: [
        {
          id: '3.1',
          text: {
            es: 'Planear una aplicación: qué modelo usar, con qué parámetros, cómo darle datos propios y cuándo conviene un agente.',
            en: 'Plan an application: which model, which parameters, how to give it your own data, and when an agent helps.',
          },
        },
        {
          id: '3.2',
          text: {
            es: 'Escribir prompts que den mejores respuestas y reconocer cómo alguien puede atacarlos.',
            en: 'Write prompts that get better answers, and recognize how someone can attack them.',
          },
        },
        {
          id: '3.3',
          text: {
            es: 'Explicar cómo se entrena un modelo fundacional, cómo se adapta después y qué datos hacen falta.',
            en: 'Say how a foundation model is trained, how it is adapted later, and what data that takes.',
          },
        },
        {
          id: '3.4',
          text: {
            es: 'Elegir cómo evaluar un modelo, y la aplicación que lo usa, con personas, conjuntos de datos de referencia y métricas.',
            en: 'Choose how to evaluate a model, and the application that uses it, with people, benchmarks and metrics.',
          },
        },
      ],
    },
    {
      id: 'responsible-ai',
      title: {
        es: 'Pautas para una IA responsable',
        en: 'Guidelines for responsible AI',
      },
      weight: 14,
      source: 'aif-c01-domain-4',
      tasks: [
        {
          id: '4.1',
          text: {
            es: 'Reconocer qué hace responsable a un sistema de IA, qué sesgos y riesgos legales vigilar y qué herramientas ayudan.',
            en: 'Recognize what makes an AI system responsible, which biases and legal risks to watch, and which tools help.',
          },
        },
        {
          id: '4.2',
          text: {
            es: 'Explicar por qué conviene entender cómo decide un modelo y qué se puede perder a cambio.',
            en: 'Say why it helps to understand how a model decides, and what may be given up to get there.',
          },
        },
      ],
    },
    {
      id: 'security-governance',
      title: {
        es: 'Seguridad, cumplimiento y gobernanza para las soluciones de IA',
        en: 'Security, compliance, and governance for AI solutions',
      },
      weight: 14,
      source: 'aif-c01-domain-5',
      tasks: [
        {
          id: '5.1',
          text: {
            es: 'Saber cómo se protege un sistema de IA, cómo se documenta el origen de sus datos y cómo se reducen las respuestas falsas.',
            en: 'Know how an AI system is protected, how the origin of its data is documented, and how false answers are reduced.',
          },
        },
        {
          id: '5.2',
          text: {
            es: 'Reconocer las normas, los servicios de AWS y las revisiones que mantienen la IA bajo control.',
            en: 'Recognize the rules, the AWS services and the reviews that keep AI under control.',
          },
        },
      ],
    },
  ],
}
