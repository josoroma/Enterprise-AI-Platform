import { agentLoopIssues } from '@/lib/labs/agent-loop/issues'
import { boundaryTrainerIssues } from '@/lib/labs/boundary-trainer/issues'
import { chainBuilderIssues } from '@/lib/labs/chain-builder/issues'
import { claimCheckerIssues } from '@/lib/labs/claim-checker/issues'
import { costMeterIssues } from '@/lib/labs/cost-meter/issues'
import { curveFitterIssues } from '@/lib/labs/curve-fitter/issues'
import { datasetCuratorIssues } from '@/lib/labs/dataset-curator/issues'
import { decisionExplainerIssues } from '@/lib/labs/decision-explainer/issues'
import { guardrailFilterIssues } from '@/lib/labs/guardrail-filter/issues'
import { inferenceModesIssues } from '@/lib/labs/inference-modes/issues'
import { modelPickerIssues } from '@/lib/labs/model-picker/issues'
import { nextTokenIssues } from '@/lib/labs/next-token/issues'
import { overlapScoreIssues } from '@/lib/labs/overlap-score/issues'
import { promptBuilderIssues } from '@/lib/labs/prompt-builder/issues'
import { promptTestsIssues } from '@/lib/labs/prompt-tests/issues'
import { ragPathIssues } from '@/lib/labs/rag-path/issues'
import { requestPathIssues } from '@/lib/labs/request-path/issues'
import { retentionTimelineIssues } from '@/lib/labs/retention-timeline/issues'
import { thresholdMetricsIssues } from '@/lib/labs/threshold-metrics/issues'
import { tokenSplitterIssues } from '@/lib/labs/token-splitter/issues'
import { valueCalculatorIssues } from '@/lib/labs/value-calculator/issues'
import { messageLoopIssues } from '@/lib/labs/message-loop/issues'
import { researchTeamIssues } from '@/lib/labs/research-team/issues'
import { toolCheckpointIssues } from '@/lib/labs/tool-checkpoint/issues'
import { sessionTreeIssues } from '@/lib/labs/session-tree/issues'
import { toolRouterIssues } from '@/lib/labs/tool-router/issues'
import { errorReportIssues } from '@/lib/labs/error-report/issues'
import { configScopeIssues } from '@/lib/labs/config-scope/issues'
import { codeExplorerIssues } from '@/lib/labs/code-explorer/issues'
import { contextWindowIssues } from '@/lib/labs/context-window/issues'
import { commandRunIssues } from '@/lib/labs/command-run/issues'
import { reviewFindingsIssues } from '@/lib/labs/review-findings/issues'
import { schemaFormIssues } from '@/lib/labs/schema-form/issues'
import { retryLoopIssues } from '@/lib/labs/retry-loop/issues'
import { batchPlannerIssues } from '@/lib/labs/batch-planner/issues'
import { reviewPassesIssues } from '@/lib/labs/review-passes/issues'
import { confidenceReviewIssues } from '@/lib/labs/confidence-review/issues'
import type { LabSpec } from '@/lib/labs/schema'

/**
 * What the schema cannot see: whether a challenge starts unsolved and can be
 * met. `courseIssues` adds these to its own. A lab left out has nothing that
 * depends on its settings, or its schema already says it all.
 */
export const labIssues = (spec: LabSpec): string[] => {
  switch (spec.id) {
    case 'agent-loop':
      return agentLoopIssues(spec)
    case 'boundary-trainer':
      return boundaryTrainerIssues(spec)
    case 'chain-builder':
      return chainBuilderIssues(spec)
    case 'claim-checker':
      return claimCheckerIssues(spec)
    case 'cost-meter':
      return costMeterIssues(spec)
    case 'curve-fitter':
      return curveFitterIssues(spec)
    case 'dataset-curator':
      return datasetCuratorIssues(spec)
    case 'decision-explainer':
      return decisionExplainerIssues(spec)
    case 'guardrail-filter':
      return guardrailFilterIssues(spec)
    case 'inference-modes':
      return inferenceModesIssues(spec)
    case 'model-picker':
      return modelPickerIssues(spec)
    case 'next-token':
      return nextTokenIssues(spec)
    case 'overlap-score':
      return overlapScoreIssues(spec)
    case 'prompt-builder':
      return promptBuilderIssues(spec)
    case 'prompt-tests':
      return promptTestsIssues(spec)
    case 'rag-path':
      return ragPathIssues(spec)
    case 'request-path':
      return requestPathIssues(spec)
    case 'retention-timeline':
      return retentionTimelineIssues(spec)
    case 'threshold-metrics':
      return thresholdMetricsIssues(spec)
    case 'token-splitter':
      return tokenSplitterIssues(spec)
    case 'value-calculator':
      return valueCalculatorIssues(spec)
    case 'message-loop':
      return messageLoopIssues(spec)
    case 'research-team':
      return researchTeamIssues(spec)
    case 'tool-checkpoint':
      return toolCheckpointIssues(spec)
    case 'session-tree':
      return sessionTreeIssues(spec)
    case 'tool-router':
      return toolRouterIssues(spec)
    case 'error-report':
      return errorReportIssues(spec)
    case 'config-scope':
      return configScopeIssues(spec)
    case 'code-explorer':
      return codeExplorerIssues(spec)
    case 'context-window':
      return contextWindowIssues(spec)
    case 'command-run':
      return commandRunIssues(spec)
    case 'review-findings':
      return reviewFindingsIssues(spec)
    case 'schema-form':
      return schemaFormIssues(spec)
    case 'retry-loop':
      return retryLoopIssues(spec)
    case 'batch-planner':
      return batchPlannerIssues(spec)
    case 'review-passes':
      return reviewPassesIssues(spec)
    case 'confidence-review':
      return confidenceReviewIssues(spec)
    default:
      return []
  }
}
