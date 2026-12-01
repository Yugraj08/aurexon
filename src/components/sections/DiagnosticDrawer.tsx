import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Loader2, X } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import type { DiagnosticPrefill } from '@/hooks/useDiagnosticDrawer';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { gsap } from '@/lib/gsap';
import {
  submitDiagnosticLead,
  type AcquisitionChannel,
  type DiagnosticSubmission,
  type ErpState,
  type LeadSubmissionResult,
} from '@/lib/leadService';

interface DiagnosticDrawerProps {
  isOpen: boolean;
  prefill: DiagnosticPrefill;
  onClose: () => void;
}

const BOTTLENECK_OPTIONS = [
  'Low Lead Velocity / High Paid CAC',
  'Slow or Low-Converting Website / Portal',
  'Disconnected CRM & Manual ERP Spreadsheets',
  'Full Acquire-to-Operate Pipeline Scaling',
];

const CHANNEL_OPTIONS: AcquisitionChannel[] = [
  'B2B LinkedIn Demand',
  'Instagram & Meta Ads',
  'Organic / Search & AEO',
  'Multi-Channel Paid',
];

const ERP_OPTIONS: ErpState[] = [
  'No ERP / Spreadsheets',
  'Disconnected CRM & Accounting',
  'Legacy ERP Requiring Automation',
  'Scaling Multi-Hub ERP',
];

const REVENUE_BANDS = [
  '<$25K / month',
  '$25K–$100K / month',
  '$100K–$500K / month',
  '$500K+ / month',
];

const INITIAL_FORM: DiagnosticSubmission = {
  primaryBottleneck: BOTTLENECK_OPTIONS[0],
  acquisitionChannel: 'B2B LinkedIn Demand',
  erpState: 'Disconnected CRM & Accounting',
  monthlyRevenueBand: '$100K–$500K / month',
  fullName: '',
  workEmail: '',
  companyName: '',
  notes: '',
};

export function DiagnosticDrawer({ isOpen, prefill, onClose }: DiagnosticDrawerProps) {
  const backdropRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [form, setForm] = useState<DiagnosticSubmission>(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<LeadSubmissionResult | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    if (!reducedMotion && backdropRef.current && panelRef.current) {
      gsap.fromTo(
        backdropRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.3, ease: 'power2.out' },
      );
      gsap.fromTo(
        panelRef.current,
        { xPercent: 100 },
        { xPercent: 0, duration: 0.48, ease: 'power3.out' },
      );
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, reducedMotion]);

  if (!isOpen) return null;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMsg(null);

    if (!form.fullName.trim() || !form.workEmail.trim() || !form.companyName.trim()) {
      setErrorMsg('Please complete your name, work email, and company name.');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.workEmail.trim())) {
      setErrorMsg('Please enter a valid work email address.');
      return;
    }

    setSubmitting(true);
    try {
      const submissionResult = await submitDiagnosticLead({
        ...form,
        notes: prefill.sourceLabel
          ? `[Source: ${prefill.sourceLabel}] ${form.notes ?? ''}`.trim()
          : form.notes,
      });
      setResult(submissionResult);
    } finally {
      setSubmitting(false);
    }
  };

  const resetDiagnostic = () => {
    setResult(null);
    setStep(1);
    setErrorMsg(null);
    setForm(INITIAL_FORM);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="3-Step Aurexon System Diagnostic"
      className="fixed inset-0 z-[var(--z-drawer)] flex justify-end"
    >
      <div
        ref={backdropRef}
        onClick={onClose}
        className="fixed inset-0 bg-[#050506]/82 backdrop-blur-sm"
      />

      <aside
        ref={panelRef}
        className="relative z-10 flex h-full w-full max-w-xl flex-col border-l border-[rgba(229,195,156,0.22)] bg-[#0E0C0A] shadow-[var(--shadow-elevated)]"
      >
        <div className="flex items-center justify-between border-b border-[rgba(229,195,156,0.14)] bg-[#050506]/95 px-lg py-md backdrop-blur-md">
          <div>
            <Badge pulse>
              SYSTEM DIAGNOSTIC // {result ? 'RECOMMENDATION' : `STEP 0${step} OF 03`}
            </Badge>
            {prefill.sourceLabel ? (
              <div className="mt-1.5 font-mono text-[10px] text-[#635E58]">
                CONTEXT: {prefill.sourceLabel.toUpperCase()}
              </div>
            ) : null}
          </div>

          <button
            type="button"
            aria-label="Close diagnostic drawer"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center border border-[rgba(229,195,156,0.2)] bg-[#0E0C0A] text-[#9E9890] transition-colors hover:border-[#E5C39C] hover:text-[#F5F2ED]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {!result ? (
          <div className="grid grid-cols-3 border-b border-[rgba(229,195,156,0.14)] bg-[#050506]">
            {[1, 2, 3].map((idx) => (
              <div
                key={idx}
                className={`h-1 transition-colors ${
                  idx <= step ? 'bg-[#E5C39C]' : 'bg-[rgba(229,195,156,0.1)]'
                }`}
              />
            ))}
          </div>
        ) : null}

        <div className="flex-1 overflow-y-auto p-lg lg:p-xl">
          {result ? (
            <div className="space-y-lg">
              <div className="flex items-start gap-3 border border-[rgba(229,195,156,0.45)] bg-[#14110E] p-md">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#E5C39C]" />
                <div>
                  <div className="font-mono text-xs font-semibold text-[#E5C39C]">
                    DIAGNOSTIC RECORDED // {result.referenceId}
                  </div>
                  <p className="mt-1 text-[#F5F2ED]">
                    {result.status === 'delivered'
                      ? 'Your architecture brief has been transmitted directly to our engineering pod.'
                      : 'Your architecture blueprint has been compiled and queued cleanly for review.'}
                  </p>
                </div>
              </div>

              <div className="border border-[rgba(229,195,156,0.18)] bg-[#050506] p-lg">
                <span className="font-telemetry text-[#635E58]">
                  RECOMMENDED TRACK // {result.recommendation.priorityTrack}
                </span>
                <h3 className="font-display-3 mt-xs text-[#F5F2ED]">
                  Tailored Aurexon System Blueprint
                </h3>
                <p className="mt-sm text-[#9E9890]">
                  {result.recommendation.architectureSummary}
                </p>

                <div className="mt-md border-t border-[rgba(229,195,156,0.14)] pt-md">
                  <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#635E58]">
                    PRIORITY MODULES TO DEPLOY
                  </span>
                  <div className="mt-xs flex flex-wrap gap-2">
                    {result.recommendation.recommendedModules.map((mod) => (
                      <span
                        key={mod}
                        className="border border-[rgba(229,195,156,0.4)] bg-[#14110E] px-3 py-1 font-mono text-xs text-[#E5C39C]"
                      >
                        {mod}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-md flex items-center justify-between border-t border-[rgba(229,195,156,0.14)] pt-md font-mono text-xs">
                  <span className="text-[#635E58]">ESTIMATED DEPLOYMENT CYCLE</span>
                  <span className="text-[#F5F2ED]">
                    {result.recommendation.estimatedTimeToDeploy}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Button variant="outline" onClick={resetDiagnostic}>
                  Run Another Diagnostic
                </Button>
                <Button variant="primary" onClick={onClose}>
                  Return to Platform
                </Button>
              </div>
            </div>
          ) : (
            <form id="diagnostic-form" onSubmit={handleSubmit} className="space-y-lg">
              {step === 1 ? (
                <div className="space-y-lg">
                  <div>
                    <h2 className="text-[#F5F2ED]">
                      Identify Your Primary Revenue Bottleneck
                    </h2>
                    <p className="mt-1 text-[#9E9890]">
                      Select the highest-leverage constraint slowing acquisition or operations.
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    <label className="block font-telemetry text-[#635E58]">
                      01 // CORE CONSTRAINT
                    </label>
                    {BOTTLENECK_OPTIONS.map((option) => {
                      const active = form.primaryBottleneck === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setForm({ ...form, primaryBottleneck: option })}
                          className={`flex w-full items-center justify-between border px-md py-sm text-left transition-colors ${
                            active
                              ? 'border-[rgba(229,195,156,0.55)] bg-[#14110E] text-[#F5F2ED]'
                              : 'border-[rgba(229,195,156,0.14)] bg-[#050506] text-[#9E9890] hover:border-[rgba(229,195,156,0.35)]'
                          }`}
                        >
                          <span>{option}</span>
                          <span
                            className={`h-2.5 w-2.5 rounded-full border ${
                              active
                                ? 'border-[#E5C39C] bg-[#E5C39C]'
                                : 'border-[#635E58] bg-transparent'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>

                  <div className="space-y-2.5">
                    <label className="block font-telemetry text-[#635E58]">
                      02 // PRIMARY ACQUISITION ENGINE
                    </label>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {CHANNEL_OPTIONS.map((channel) => {
                        const active = form.acquisitionChannel === channel;
                        return (
                          <button
                            key={channel}
                            type="button"
                            onClick={() => setForm({ ...form, acquisitionChannel: channel })}
                            className={`border px-sm py-sm text-left transition-colors ${
                              active
                                ? 'border-[rgba(229,195,156,0.55)] bg-[#14110E] text-[#E5C39C]'
                                : 'border-[rgba(229,195,156,0.14)] bg-[#050506] text-[#9E9890] hover:border-[rgba(229,195,156,0.35)]'
                            }`}
                          >
                            {channel}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ) : null}

              {step === 2 ? (
                <div className="space-y-lg">
                  <div>
                    <h2 className="text-[#F5F2ED]">
                      Operations &amp; ERP Infrastructure State
                    </h2>
                    <p className="mt-1 text-[#9E9890]">
                      Help us calibrate webhook sync and ERP workflow scope.
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    <label className="block font-telemetry text-[#635E58]">
                      03 // CURRENT BACK-OFFICE &amp; ERP SETUP
                    </label>
                    {ERP_OPTIONS.map((erp) => {
                      const active = form.erpState === erp;
                      return (
                        <button
                          key={erp}
                          type="button"
                          onClick={() => setForm({ ...form, erpState: erp })}
                          className={`flex w-full items-center justify-between border px-md py-sm text-left transition-colors ${
                            active
                              ? 'border-[rgba(229,195,156,0.55)] bg-[#14110E] text-[#F5F2ED]'
                              : 'border-[rgba(229,195,156,0.14)] bg-[#050506] text-[#9E9890] hover:border-[rgba(229,195,156,0.35)]'
                          }`}
                        >
                          <span>{erp}</span>
                          <span
                            className={`h-2.5 w-2.5 rounded-full border ${
                              active
                                ? 'border-[#E5C39C] bg-[#E5C39C]'
                                : 'border-[#635E58] bg-transparent'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>

                  <div className="space-y-2.5">
                    <label className="block font-telemetry text-[#635E58]">
                      04 // MONTHLY REVENUE BAND
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {REVENUE_BANDS.map((band) => {
                        const active = form.monthlyRevenueBand === band;
                        return (
                          <button
                            key={band}
                            type="button"
                            onClick={() => setForm({ ...form, monthlyRevenueBand: band })}
                            className={`border px-sm py-sm text-left transition-colors ${
                              active
                                ? 'border-[rgba(229,195,156,0.55)] bg-[#14110E] text-[#E5C39C]'
                                : 'border-[rgba(229,195,156,0.14)] bg-[#050506] text-[#9E9890] hover:border-[rgba(229,195,156,0.35)]'
                            }`}
                          >
                            {band}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ) : null}

              {step === 3 ? (
                <div className="space-y-md">
                  <div>
                    <h2 className="text-[#F5F2ED]">
                      Generate Your Architecture Blueprint
                    </h2>
                    <p className="mt-1 text-[#9E9890]">
                      Submit to receive an immediate tailored module plan and schedule your
                      technical audit.
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="diag-name"
                      className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#9E9890]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="diag-name"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="Aarav Mehta"
                      className="mt-1.5 w-full border border-[rgba(229,195,156,0.2)] bg-[#050506] px-3.5 py-2.5 text-sm text-[#F5F2ED] placeholder:text-[#635E58] focus:border-[#E5C39C] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="diag-email"
                      className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#9E9890]"
                    >
                      Work Email *
                    </label>
                    <input
                      id="diag-email"
                      type="email"
                      required
                      value={form.workEmail}
                      onChange={(e) => setForm({ ...form, workEmail: e.target.value })}
                      placeholder="aarav@company.com"
                      className="mt-1.5 w-full border border-[rgba(229,195,156,0.2)] bg-[#050506] px-3.5 py-2.5 text-sm text-[#F5F2ED] placeholder:text-[#635E58] focus:border-[#E5C39C] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="diag-company"
                      className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#9E9890]"
                    >
                      Company / Brand Name *
                    </label>
                    <input
                      id="diag-company"
                      type="text"
                      required
                      value={form.companyName}
                      onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                      placeholder="Kinetix Industrial"
                      className="mt-1.5 w-full border border-[rgba(229,195,156,0.2)] bg-[#050506] px-3.5 py-2.5 text-sm text-[#F5F2ED] placeholder:text-[#635E58] focus:border-[#E5C39C] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="diag-notes"
                      className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#9E9890]"
                    >
                      Stack / Timeline Context (Optional)
                    </label>
                    <textarea
                      id="diag-notes"
                      rows={3}
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      placeholder="Target launch window, current ERP/CRM stack, or ad spend goals..."
                      className="mt-1.5 w-full border border-[rgba(229,195,156,0.2)] bg-[#050506] px-3.5 py-2.5 text-sm text-[#F5F2ED] placeholder:text-[#635E58] focus:border-[#E5C39C] focus:outline-none"
                    />
                  </div>

                  {errorMsg ? (
                    <div
                      role="alert"
                      className="border border-red-500/40 bg-red-500/10 px-3.5 py-2.5 font-mono text-xs text-red-300"
                    >
                      {errorMsg}
                    </div>
                  ) : null}
                </div>
              ) : null}
            </form>
          )}
        </div>

        {!result ? (
          <div className="flex items-center justify-between border-t border-[rgba(229,195,156,0.14)] bg-[#050506]/95 px-lg py-md backdrop-blur-md">
            {step > 1 ? (
              <Button
                variant="outline"
                onClick={() => {
                  setErrorMsg(null);
                  setStep((prev) => (prev === 3 ? 2 : 1));
                }}
                icon={<ArrowLeft className="h-4 w-4" />}
                className="!px-4 !py-2.5"
              >
                BACK
              </Button>
            ) : (
              <span className="font-mono text-[11px] text-[#635E58]">
                ~45 SEC DIAGNOSTIC
              </span>
            )}

            {step < 3 ? (
              <Button
                variant="primary"
                onClick={() => setStep((prev) => (prev === 1 ? 2 : 3))}
                icon={<ArrowRight className="h-4 w-4" />}
                className="!px-5 !py-2.5"
              >
                NEXT STEP
              </Button>
            ) : (
              <Button
                type="submit"
                form="diagnostic-form"
                variant="primary"
                disabled={submitting}
                icon={
                  submitting ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <ArrowUpRight className="h-4 w-4" />
                  )
                }
                className="!px-5 !py-2.5"
              >
                {submitting ? 'GENERATING...' : 'GENERATE BLUEPRINT'}
              </Button>
            )}
          </div>
        ) : null}
      </aside>
    </div>
  );
}
