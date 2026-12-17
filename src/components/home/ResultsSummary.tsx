'use client';

import React from 'react';
import { DollarSign, Calendar } from 'lucide-react';
import { Workload } from '@/src/types/workload';
import { runOptimization, formatCurrency, formatPercent, WorkloadOptimizationResult } from '@/src/lib/cost-engine';

interface ResultsSummaryProps {
  workloads: Workload[];
  onClose: () => void;
}

interface SummaryCardProps {
  label: string;
  value: string;
  icon: React.ReactNode;
  color: 'slate' | 'emerald' | 'indigo';
  highlight?: boolean;
  currentValue?: string;
}

const SummaryCard = React.memo(function SummaryCard({
  label,
  value,
  icon,
  color,
  highlight,
  currentValue
}: SummaryCardProps) {
  const colorClasses = {
    slate: 'bg-slate-100 text-slate-900',
    emerald: 'bg-emerald-100 text-emerald-900',
    indigo: 'bg-indigo-100 text-indigo-900',
  };

  return (
    <div className={`rounded-xl border p-4 ${highlight ? 'border-emerald-300 shadow-md' : 'border-slate-200'} transition-shadow hover:shadow-lg`}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-medium text-slate-500">{label}</span>
        <span className={`rounded-lg p-2 ${colorClasses[color]}`}>
          {icon}
        </span>
      </div>
      <p className={`text-2xl font-bold ${highlight ? 'text-emerald-600' : 'text-slate-900'}`}>
        {value}
      </p>
      {highlight && currentValue && (
        <p className="mt-1 text-xs text-emerald-600 font-medium">
          vs {currentValue} current
        </p>
      )}
    </div>
  );
});

interface WorkloadResultCardProps {
  result: WorkloadOptimizationResult;
  index: number;
}

const WorkloadResultCard = React.memo(function WorkloadResultCard({
  result,
  index
}: WorkloadResultCardProps) {
  const savingsPercent = formatPercent(
    result.currentMonthlySpend - result.optimizedMonthlySpend,
    result.currentMonthlySpend
  );

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className="rounded-full bg-indigo-100 px-3 py-1 text-sm font-semibold text-indigo-700">
            Workload {index + 1}
          </span>
          <div>
            <h5 className="font-semibold text-slate-900">{result.workloadName}</h5>
            <p className="text-xs text-slate-500">
              {result.currentModelName} → {result.optimizedModelName}
            </p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-emerald-600">
            -{savingsPercent}
          </p>
          <p className="text-xs text-slate-500">
            {formatCurrency(result.currentMonthlySpend)}/mo → {formatCurrency(result.optimizedMonthlySpend)}/mo
          </p>
        </div>
      </div>

      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-6 text-sm">
        {result.levers.map((lever, li) => (
          <div
            key={lever.name}
            className={`rounded-lg p-3 ${li === 0 ? 'bg-emerald-50 border border-emerald-100' : 'bg-slate-50'}`}
          >
            <p className="font-medium text-slate-900">{lever.name}</p>
            <p className="text-xs text-slate-500">{lever.description}</p>
            <p className="mt-1 font-mono text-emerald-600 font-semibold">
              -{formatCurrency(lever.savings)}/mo
            </p>
          </div>
        ))}
      </div>
    </div>
  );
});

export const ResultsSummary = React.memo(function ResultsSummary({
  workloads,
  onClose
}: ResultsSummaryProps) {
  const summary = runOptimization(workloads);

  return (
    <section id="results-summary" className="mt-10 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 sm:p-8 animate-slide-down" role="region" aria-label="Optimization Results">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h3 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <DollarSign className="h-6 w-6 text-emerald-600" />
            Optimization Results
          </h3>
          <p className="mt-1 text-slate-600">
            Deterministic calculation — no double-counting, runs entirely in your browser
          </p>
        </div>
        <button
          onClick={onClose}
          className="rounded-lg p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          aria-label="Close results"
        >
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-3 mb-8">
        <SummaryCard
          label="Current Monthly Spend"
          value={formatCurrency(summary.totalCurrentMonthlySpend)}
          icon={<DollarSign className="h-5 w-5" />}
          color="slate"
        />
        <SummaryCard
          label="Optimized Monthly Spend"
          value={formatCurrency(summary.totalOptimizedMonthlySpend)}
          icon={<DollarSign className="h-5 w-5" />}
          color="emerald"
        />
        <SummaryCard
          label="Annual Savings"
          value={formatCurrency(summary.totalAnnualSavings)}
          icon={<Calendar className="h-5 w-5" />}
          color="indigo"
          highlight
          currentValue={formatCurrency(summary.totalCurrentMonthlySpend)}
        />
      </div>

      {/* Per-Workload Breakdown */}
      <div className="space-y-6">
        {summary.results.map((result, idx) => (
          <WorkloadResultCard key={result.workloadId} result={result} index={idx} />
        ))}
      </div>

      {/* Lever Breakdown Table */}
      <div className="mt-8 overflow-x-auto">
        <h4 className="text-lg font-semibold text-slate-900 mb-4">Optimization Lever Breakdown</h4>
        <table className="w-full text-sm text-left" role="table">
          <thead>
            <tr className="border-b border-slate-200">
              <th className="pb-2 font-medium text-slate-500">Workload</th>
              <th className="pb-2 font-medium text-slate-500">Lever</th>
              <th className="pb-2 font-medium text-slate-500 text-right">Savings</th>
              <th className="pb-2 font-medium text-slate-500 text-right">% of Current</th>
              <th className="pb-2 font-medium text-slate-500 text-right">Spend After Lever</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {summary.results.flatMap((result) =>
              result.levers.map((lever, li) => (
                <tr key={`${result.workloadId}-${li}`} className={li === 0 ? 'bg-emerald-50/50' : ''}>
                  <td className="py-2 font-medium text-slate-900">
                    {li === 0 ? result.workloadName : ''}
                  </td>
                  <td className="py-2 text-slate-600">{lever.name}</td>
                  <td className="py-2 text-right font-mono text-emerald-600">
                    -{formatCurrency(lever.savings)}/mo
                  </td>
                  <td className="py-2 text-right text-slate-500">
                    {formatPercent(lever.savings, result.currentMonthlySpend)}
                  </td>
                  <td className="py-2 text-right font-mono text-slate-900">
                    {formatCurrency(lever.optimizedSpend)}/mo
                  </td>
                </tr>
              ))
            )}
            <tr className="bg-slate-50 font-bold">
              <td className="py-3 border-t-2 border-slate-200">Total</td>
              <td className="py-3 border-t-2 border-slate-200"></td>
              <td className="py-3 text-right border-t-2 border-slate-200 text-emerald-600">
                -{formatCurrency(summary.totalCurrentMonthlySpend - summary.totalOptimizedMonthlySpend)}/mo
              </td>
              <td className="py-3 text-right border-t-2 border-slate-200">
                {formatPercent(summary.totalCurrentMonthlySpend - summary.totalOptimizedMonthlySpend, summary.totalCurrentMonthlySpend)}
              </td>
              <td className="py-3 text-right border-t-2 border-slate-200">
                {formatCurrency(summary.totalOptimizedMonthlySpend)}/mo
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Top Recommendations */}
      <div className="mt-8">
        <h4 className="text-lg font-semibold text-slate-900 mb-4">Top 3 Recommended Models</h4>
        <div className="grid gap-4 sm:grid-cols-3">
          {summary.results.flatMap(result =>
            result.recommendedModels.map((rec, ri) => (
              <div key={`${result.workloadId}-rec-${ri}`} className="rounded-xl border border-slate-200 bg-white p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between">
                  <div>
                    <h5 className="font-semibold text-slate-900">{rec.modelName}</h5>
                    <p className="text-xs text-slate-500">{rec.providerName}</p>
                  </div>
                  <span className="text-lg font-bold text-emerald-600">
                    {formatCurrency(rec.monthlySpend)}/mo
                  </span>
                </div>
                <p className="mt-2 text-xs text-slate-600">{rec.reason}</p>
                {ri === 0 && (
                  <span className="inline-block mt-2 px-2 py-0.5 text-xs font-medium bg-emerald-100 text-emerald-700 rounded">
                    Recommended
                  </span>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
});