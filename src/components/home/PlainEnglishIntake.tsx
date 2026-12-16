'use client';

import React, { useState, FormEvent, ChangeEvent } from 'react';
import { Loader2, Sparkles } from 'lucide-react';

const EXAMPLE_PROMPT = `1.5M GPT-4o support calls with 60% prompt caching + 200k Claude 3.5 Sonnet nightly summaries (batch eligible 80%, quality: mid)`;

interface PlainEnglishIntakeProps {
  onWorkloadsGenerated: (workloads: Array<{
    name: string;
    modelId: string;
    requestsPerMonth: number;
    avgInputTokens: number;
    avgOutputTokens: number;
    qualityRequirement: 'frontier' | 'mid' | 'budget';
    promptCachingPercent: number;
    batchEligiblePercent: number;
    isAiInferred: boolean;
  }>) => void;
}

export const PlainEnglishIntake = ({ onWorkloadsGenerated }: PlainEnglishIntakeProps) => {
  const [prompt, setPrompt] = useState('');
  const [charCount, setCharCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setPrompt(value);
    setCharCount(value.length);
    if (error) setError(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/intake', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const data = await response.json();
      if (data.workloads && Array.isArray(data.workloads)) {
        onWorkloadsGenerated(data.workloads);
      } else {
        throw new Error('Invalid response format');
      }
    } catch (err) {
      // Graceful fallback - API might not be wired yet
      setError('AI inference unavailable. Please use the Workload Builder below to configure manually.');
      console.error('Intake API error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleExampleClick = () => {
    setPrompt(EXAMPLE_PROMPT);
    setCharCount(EXAMPLE_PROMPT.length);
    setError(null);
  };

  return (
    <section id="plain-english-intake" className="py-16 sm:py-24 bg-white">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-6 sm:p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-slate-900">
              <span className="text-indigo-600">Describe</span> Your Workload
            </h2>
            <button
              type="button"
              onClick={handleExampleClick}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 transition-colors"
              aria-label="Load example prompt"
            >
              <Sparkles className="h-4 w-4" />
              Try Example
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <label htmlFor="workload-prompt" className="sr-only">
                Describe your AI workloads in plain English
              </label>
              <textarea
                id="workload-prompt"
                value={prompt}
                onChange={handleChange}
                rows={4}
                maxLength={1000}
                placeholder="e.g., 1.5M GPT-4o support calls with 60% prompt caching + 200k Claude 3.5 Sonnet nightly summaries (batch eligible 80%, quality: mid)"
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition-all resize-none"
                aria-describedby="char-count"
              />
              <div id="char-count" className="absolute bottom-2 right-3 text-xs text-slate-400" aria-live="polite">
                {charCount} / 1,000
              </div>
            </div>

            {error && (
              <div
                className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800"
                role="alert"
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading || !prompt.trim() || charCount >= 1000}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isLoading && (
                <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
              )}
              <span>{isLoading ? 'Analyzing...' : 'Auto-Fill Workload Form'}</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
