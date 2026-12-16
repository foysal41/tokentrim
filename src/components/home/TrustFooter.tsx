import React from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';

const CALCULATION_STEPS = [
  {
    number: '1',
    title: 'Model Downgrade',
    description: 'Swap to the cheapest model that meets your quality tier. No double-counting with other levers.',
    savings: 'Up to 90%',
  },
  {
    number: '2',
    title: 'Prompt Caching',
    description: 'Apply cache-read discounts only to the % of tokens you marked as cacheable. Runs after model selection.',
    savings: 'Up to 90%',
  },
  {
    number: '3',
    title: 'Batch API',
    description: 'Apply 50% batch discount only to the % of requests marked batch-eligible. Runs on post-caching cost.',
    savings: '50%',
  },
  {
    number: '4',
    title: 'Smart Routing',
    description: 'Route to cheaper equivalent models across providers (e.g., OpenAI → DeepSeek) where quality matches.',
    savings: 'Up to 80%',
  },
  {
    number: '5',
    title: 'Meterline Discount',
    description: 'Apply 20% volume discount on the final optimized total. Applied last to avoid compounding.',
    savings: '20%',
  },
];

export const TrustFooter = () => {
  return (
    <footer id="trust-footer" className="bg-slate-950 text-slate-300 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            Deterministic <span className="text-indigo-400">Calculation Order</span>
          </h2>
          <p className="mt-3 text-lg text-slate-400 max-w-2xl mx-auto">
            Every optimization lever is applied sequentially — never double-counted.
            The math is transparent, auditable, and runs entirely client-side.
          </p>
        </div>

        <div className="relative">
          {/* Vertical connector line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-slate-800 hidden sm:block" aria-hidden="true" />

          <dl className="space-y-8" role="list">
            {CALCULATION_STEPS.map((step, index) => (
              <div
                key={step.number}
                className="relative flex gap-6"
                role="listitem"
              >
                <div className="relative flex-shrink-0 flex items-center justify-center w-16 h-16 sm:w-16 sm:h-16 z-10">
                  <div className="relative flex items-center justify-center w-10 h-10 rounded-full bg-slate-800 border-2 border-slate-700">
                    <span className="text-sm font-bold text-white">{step.number}</span>
                  </div>
                  {index < CALCULATION_STEPS.length - 1 && (
                    <div className="absolute left-1/2 top-10 h-full w-0.5 bg-slate-800 hidden sm:block" aria-hidden="true" />
                  )}
                </div>

                <div className="flex-1 pt-1">
                  <div className="flex items-start gap-4">
                    <dt className="flex-shrink-0 w-12 h-12 rounded-xl bg-slate-800/50 flex items-center justify-center">
                      <CheckCircle2 className="h-6 w-6 text-indigo-400" aria-hidden="true" />
                    </dt>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-white">{step.title}</h3>
                      <p className="mt-1 text-slate-400">{step.description}</p>
                    </div>
                    <dd className="flex-shrink-0 flex items-center gap-1.5 rounded-full bg-indigo-500/10 px-3 py-1.5 text-sm font-semibold text-indigo-400 whitespace-nowrap">
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      {step.savings}
                    </dd>
                  </div>
                </div>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-16 rounded-2xl border border-slate-800 bg-slate-900/50 p-6 sm:p-8 text-center">
          <p className="text-slate-400">
            <strong className="text-white">Zero Lock-in:</strong> All calculations run in your browser.
            No API keys stored. No server-side processing. Export your workload config as JSON anytime.
          </p>
          <p className="mt-3 text-sm text-slate-500">
            Built by Meterline • Open methodology • MIT Licensed
          </p>
        </div>
      </div>
    </footer>
  );
};
