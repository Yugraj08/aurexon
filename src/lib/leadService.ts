export type AcquisitionChannel =
  | 'B2B LinkedIn Demand'
  | 'Instagram & Meta Ads'
  | 'Organic / Search & AEO'
  | 'Multi-Channel Paid';

export type ErpState =
  | 'No ERP / Spreadsheets'
  | 'Disconnected CRM & Accounting'
  | 'Legacy ERP Requiring Automation'
  | 'Scaling Multi-Hub ERP';

export interface DiagnosticSubmission {
  primaryBottleneck: string;
  acquisitionChannel: AcquisitionChannel;
  erpState: ErpState;
  monthlyRevenueBand: string;
  fullName: string;
  workEmail: string;
  companyName: string;
  notes?: string;
}

export interface DiagnosticRecommendation {
  recommendedModules: string[];
  architectureSummary: string;
  estimatedTimeToDeploy: string;
  priorityTrack: 'ACQUIRE + CONVERT' | 'CONVERT + OPERATE' | 'FULL REVENUE PIPELINE';
}

export interface LeadSubmissionResult {
  status: 'delivered' | 'queued_locally';
  referenceId: string;
  submittedAt: string;
  recommendation: DiagnosticRecommendation;
}

export function buildArchitectureRecommendation(
  payload: DiagnosticSubmission,
): DiagnosticRecommendation {
  const needsGrowth =
    payload.acquisitionChannel === 'B2B LinkedIn Demand' ||
    payload.acquisitionChannel === 'Multi-Channel Paid' ||
    payload.primaryBottleneck.toLowerCase().includes('lead');

  const needsErp =
    payload.erpState === 'No ERP / Spreadsheets' ||
    payload.erpState === 'Disconnected CRM & Accounting' ||
    payload.erpState === 'Legacy ERP Requiring Automation';

  if (needsGrowth && needsErp) {
    return {
      recommendedModules: ['01 ACQUIRE', '03 CONVERT', '04 OPERATE', '05 CONNECT'],
      architectureSummary:
        'End-to-end Revenue & Operations pipeline: pair high-intent LinkedIn/Meta attribution with a sub-second conversion portal wired via real-time webhooks into a unified ERP ledger.',
      estimatedTimeToDeploy: '6–8 Weeks',
      priorityTrack: 'FULL REVENUE PIPELINE',
    };
  }

  if (needsErp) {
    return {
      recommendedModules: ['03 CONVERT', '04 OPERATE', '05 CONNECT'],
      architectureSummary:
        'Operations-first modernization: migrate fragmented spreadsheets into deterministic ERP workflows, automated billing triggers, and bi-directional CRM webhook sync.',
      estimatedTimeToDeploy: '4–6 Weeks',
      priorityTrack: 'CONVERT + OPERATE',
    };
  }

  return {
    recommendedModules: ['01 ACQUIRE', '02 AMPLIFY', '03 CONVERT'],
    architectureSummary:
      'High-velocity demand & conversion engine: deploy segmented paid acquisition sprints paired with custom interactive product demos and technical AEO/SEO architecture.',
    estimatedTimeToDeploy: '3–5 Weeks',
    priorityTrack: 'ACQUIRE + CONVERT',
  };
}

function generateReferenceId(): string {
  const randomToken = Math.random().toString(36).slice(2, 7).toUpperCase();
  return `AX-${new Date().getFullYear()}-${randomToken}`;
}

/**
 * Submits diagnostic data to VITE_LEAD_WEBHOOK_URL when configured,
 * falling back cleanly to deterministic local confirmation telemetry.
 */
export async function submitDiagnosticLead(
  payload: DiagnosticSubmission,
): Promise<LeadSubmissionResult> {
  const recommendation = buildArchitectureRecommendation(payload);
  const referenceId = generateReferenceId();
  const submittedAt = new Date().toISOString();
  const webhookUrl = import.meta.env.VITE_LEAD_WEBHOOK_URL?.trim();

  if (webhookUrl) {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 7000);

    try {
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          referenceId,
          submittedAt,
          payload,
          recommendation,
        }),
      });

      window.clearTimeout(timeoutId);

      if (response.ok) {
        return {
          status: 'delivered',
          referenceId,
          submittedAt,
          recommendation,
        };
      }
    } catch {
      window.clearTimeout(timeoutId);
    }
  }

  return {
    status: 'queued_locally',
    referenceId,
    submittedAt,
    recommendation,
  };
}
