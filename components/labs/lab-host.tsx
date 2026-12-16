'use client'

import dynamic from 'next/dynamic'

import type { Locale } from '@/lib/i18n/types'
import type { LabSpec } from '@/lib/labs/schema'

type LabHostProps = { lab: LabSpec; locale: Locale }

const TokenSplitterLab = dynamic(() =>
  import('@/components/labs/token-splitter-lab').then(
    (file) => file.TokenSplitterLab,
  ),
)
const EmbeddingMapLab = dynamic(() =>
  import('@/components/labs/embedding-map-lab').then(
    (file) => file.EmbeddingMapLab,
  ),
)
const SortingTrayLab = dynamic(() =>
  import('@/components/labs/sorting-tray-lab').then(
    (file) => file.SortingTrayLab,
  ),
)
const ChainBuilderLab = dynamic(() =>
  import('@/components/labs/chain-builder-lab').then(
    (file) => file.ChainBuilderLab,
  ),
)
const DecisionPathLab = dynamic(() =>
  import('@/components/labs/decision-path-lab').then(
    (file) => file.DecisionPathLab,
  ),
)
const BoundaryTrainerLab = dynamic(() =>
  import('@/components/labs/boundary-trainer-lab').then(
    (file) => file.BoundaryTrainerLab,
  ),
)
const CurveFitterLab = dynamic(() =>
  import('@/components/labs/curve-fitter-lab').then(
    (file) => file.CurveFitterLab,
  ),
)
const InferenceModesLab = dynamic(() =>
  import('@/components/labs/inference-modes-lab').then(
    (file) => file.InferenceModesLab,
  ),
)
const DriftMonitorLab = dynamic(() =>
  import('@/components/labs/drift-monitor-lab').then(
    (file) => file.DriftMonitorLab,
  ),
)
const ThresholdMetricsLab = dynamic(() =>
  import('@/components/labs/threshold-metrics-lab').then(
    (file) => file.ThresholdMetricsLab,
  ),
)
const NextTokenLab = dynamic(() =>
  import('@/components/labs/next-token-lab').then((file) => file.NextTokenLab),
)
const DiffusionStepsLab = dynamic(() =>
  import('@/components/labs/diffusion-steps-lab').then(
    (file) => file.DiffusionStepsLab,
  ),
)
const PromptBuilderLab = dynamic(() =>
  import('@/components/labs/prompt-builder-lab').then(
    (file) => file.PromptBuilderLab,
  ),
)
const PromptTestsLab = dynamic(() =>
  import('@/components/labs/prompt-tests-lab').then(
    (file) => file.PromptTestsLab,
  ),
)
const AgentLoopLab = dynamic(() =>
  import('@/components/labs/agent-loop-lab').then((file) => file.AgentLoopLab),
)
const ClaimCheckerLab = dynamic(() =>
  import('@/components/labs/claim-checker-lab').then(
    (file) => file.ClaimCheckerLab,
  ),
)
const ValueCalculatorLab = dynamic(() =>
  import('@/components/labs/value-calculator-lab').then(
    (file) => file.ValueCalculatorLab,
  ),
)
const CostMeterLab = dynamic(() =>
  import('@/components/labs/cost-meter-lab').then((file) => file.CostMeterLab),
)
const RequestPathLab = dynamic(() =>
  import('@/components/labs/request-path-lab').then(
    (file) => file.RequestPathLab,
  ),
)
const ModelPickerLab = dynamic(() =>
  import('@/components/labs/model-picker-lab').then(
    (file) => file.ModelPickerLab,
  ),
)
const RagPathLab = dynamic(() =>
  import('@/components/labs/rag-path-lab').then((file) => file.RagPathLab),
)
const GuardrailFilterLab = dynamic(() =>
  import('@/components/labs/guardrail-filter-lab').then(
    (file) => file.GuardrailFilterLab,
  ),
)
const DatasetCuratorLab = dynamic(() =>
  import('@/components/labs/dataset-curator-lab').then(
    (file) => file.DatasetCuratorLab,
  ),
)
const GroupBalanceLab = dynamic(() =>
  import('@/components/labs/group-balance-lab').then(
    (file) => file.GroupBalanceLab,
  ),
)
const OverlapScoreLab = dynamic(() =>
  import('@/components/labs/overlap-score-lab').then(
    (file) => file.OverlapScoreLab,
  ),
)
const TraceInspectorLab = dynamic(() =>
  import('@/components/labs/trace-inspector-lab').then(
    (file) => file.TraceInspectorLab,
  ),
)
const DecisionExplainerLab = dynamic(() =>
  import('@/components/labs/decision-explainer-lab').then(
    (file) => file.DecisionExplainerLab,
  ),
)
const RetentionTimelineLab = dynamic(() =>
  import('@/components/labs/retention-timeline-lab').then(
    (file) => file.RetentionTimelineLab,
  ),
)
const MessageLoopLab = dynamic(() =>
  import('@/components/labs/message-loop-lab').then(
    (file) => file.MessageLoopLab,
  ),
)
const ResearchTeamLab = dynamic(() =>
  import('@/components/labs/research-team-lab').then(
    (file) => file.ResearchTeamLab,
  ),
)
const ToolCheckpointLab = dynamic(() =>
  import('@/components/labs/tool-checkpoint-lab').then(
    (file) => file.ToolCheckpointLab,
  ),
)
const SessionTreeLab = dynamic(() =>
  import('@/components/labs/session-tree-lab').then(
    (file) => file.SessionTreeLab,
  ),
)
const ToolRouterLab = dynamic(() =>
  import('@/components/labs/tool-router-lab').then(
    (file) => file.ToolRouterLab,
  ),
)
const ErrorReportLab = dynamic(() =>
  import('@/components/labs/error-report-lab').then(
    (file) => file.ErrorReportLab,
  ),
)
const ConfigScopeLab = dynamic(() =>
  import('@/components/labs/config-scope-lab').then(
    (file) => file.ConfigScopeLab,
  ),
)
const CodeExplorerLab = dynamic(() =>
  import('@/components/labs/code-explorer-lab').then(
    (file) => file.CodeExplorerLab,
  ),
)
const ContextWindowLab = dynamic(() =>
  import('@/components/labs/context-window-lab').then(
    (file) => file.ContextWindowLab,
  ),
)
const CommandRunLab = dynamic(() =>
  import('@/components/labs/command-run-lab').then(
    (file) => file.CommandRunLab,
  ),
)
const ReviewFindingsLab = dynamic(() =>
  import('@/components/labs/review-findings-lab').then(
    (file) => file.ReviewFindingsLab,
  ),
)
const SchemaFormLab = dynamic(() =>
  import('@/components/labs/schema-form-lab').then(
    (file) => file.SchemaFormLab,
  ),
)
const RetryLoopLab = dynamic(() =>
  import('@/components/labs/retry-loop-lab').then((file) => file.RetryLoopLab),
)
const BatchPlannerLab = dynamic(() =>
  import('@/components/labs/batch-planner-lab').then(
    (file) => file.BatchPlannerLab,
  ),
)
const ReviewPassesLab = dynamic(() =>
  import('@/components/labs/review-passes-lab').then(
    (file) => file.ReviewPassesLab,
  ),
)
const ConfidenceReviewLab = dynamic(() =>
  import('@/components/labs/confidence-review-lab').then(
    (file) => file.ConfidenceReviewLab,
  ),
)

/**
 * Loads the lab a lesson asks for, and none of the others. There is no Suspense
 * boundary: React sends a large one hidden, so the static page would show its
 * fallback until scripts run.
 */
export const LabHost = ({ lab, locale }: LabHostProps) => (
  <>
    {lab.id === 'token-splitter' && (
      <TokenSplitterLab spec={lab} locale={locale} />
    )}
    {lab.id === 'embedding-map' && (
      <EmbeddingMapLab spec={lab} locale={locale} />
    )}
    {lab.id === 'sorting-tray' && <SortingTrayLab spec={lab} locale={locale} />}
    {lab.id === 'chain-builder' && (
      <ChainBuilderLab spec={lab} locale={locale} />
    )}
    {lab.id === 'decision-path' && (
      <DecisionPathLab spec={lab} locale={locale} />
    )}
    {lab.id === 'boundary-trainer' && (
      <BoundaryTrainerLab spec={lab} locale={locale} />
    )}
    {lab.id === 'curve-fitter' && <CurveFitterLab spec={lab} locale={locale} />}
    {lab.id === 'inference-modes' && (
      <InferenceModesLab spec={lab} locale={locale} />
    )}
    {lab.id === 'drift-monitor' && (
      <DriftMonitorLab spec={lab} locale={locale} />
    )}
    {lab.id === 'threshold-metrics' && (
      <ThresholdMetricsLab spec={lab} locale={locale} />
    )}
    {lab.id === 'next-token' && <NextTokenLab spec={lab} locale={locale} />}
    {lab.id === 'diffusion-steps' && (
      <DiffusionStepsLab spec={lab} locale={locale} />
    )}
    {lab.id === 'prompt-builder' && (
      <PromptBuilderLab spec={lab} locale={locale} />
    )}
    {lab.id === 'prompt-tests' && <PromptTestsLab spec={lab} locale={locale} />}
    {lab.id === 'agent-loop' && <AgentLoopLab spec={lab} locale={locale} />}
    {lab.id === 'claim-checker' && (
      <ClaimCheckerLab spec={lab} locale={locale} />
    )}
    {lab.id === 'value-calculator' && (
      <ValueCalculatorLab spec={lab} locale={locale} />
    )}
    {lab.id === 'cost-meter' && <CostMeterLab spec={lab} locale={locale} />}
    {lab.id === 'request-path' && <RequestPathLab spec={lab} locale={locale} />}
    {lab.id === 'model-picker' && <ModelPickerLab spec={lab} locale={locale} />}
    {lab.id === 'rag-path' && <RagPathLab spec={lab} locale={locale} />}
    {lab.id === 'guardrail-filter' && (
      <GuardrailFilterLab spec={lab} locale={locale} />
    )}
    {lab.id === 'dataset-curator' && (
      <DatasetCuratorLab spec={lab} locale={locale} />
    )}
    {lab.id === 'group-balance' && (
      <GroupBalanceLab spec={lab} locale={locale} />
    )}
    {lab.id === 'overlap-score' && (
      <OverlapScoreLab spec={lab} locale={locale} />
    )}
    {lab.id === 'trace-inspector' && (
      <TraceInspectorLab spec={lab} locale={locale} />
    )}
    {lab.id === 'decision-explainer' && (
      <DecisionExplainerLab spec={lab} locale={locale} />
    )}
    {lab.id === 'retention-timeline' && (
      <RetentionTimelineLab spec={lab} locale={locale} />
    )}
    {lab.id === 'message-loop' && <MessageLoopLab spec={lab} locale={locale} />}
    {lab.id === 'research-team' && (
      <ResearchTeamLab spec={lab} locale={locale} />
    )}
    {lab.id === 'tool-checkpoint' && (
      <ToolCheckpointLab spec={lab} locale={locale} />
    )}
    {lab.id === 'session-tree' && <SessionTreeLab spec={lab} locale={locale} />}
    {lab.id === 'tool-router' && <ToolRouterLab spec={lab} locale={locale} />}
    {lab.id === 'error-report' && <ErrorReportLab spec={lab} locale={locale} />}
    {lab.id === 'config-scope' && <ConfigScopeLab spec={lab} locale={locale} />}
    {lab.id === 'code-explorer' && (
      <CodeExplorerLab spec={lab} locale={locale} />
    )}
    {lab.id === 'context-window' && (
      <ContextWindowLab spec={lab} locale={locale} />
    )}
    {lab.id === 'command-run' && <CommandRunLab spec={lab} locale={locale} />}
    {lab.id === 'review-findings' && (
      <ReviewFindingsLab spec={lab} locale={locale} />
    )}
    {lab.id === 'schema-form' && <SchemaFormLab spec={lab} locale={locale} />}
    {lab.id === 'retry-loop' && <RetryLoopLab spec={lab} locale={locale} />}
    {lab.id === 'batch-planner' && (
      <BatchPlannerLab spec={lab} locale={locale} />
    )}
    {lab.id === 'review-passes' && (
      <ReviewPassesLab spec={lab} locale={locale} />
    )}
    {lab.id === 'confidence-review' && (
      <ConfidenceReviewLab spec={lab} locale={locale} />
    )}
  </>
)
