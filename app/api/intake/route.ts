import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { prompt } = body;

    if (!prompt || typeof prompt !== 'string') {
      return NextResponse.json(
        { error: 'Prompt is required' },
        { status: 400 }
      );
    }

    // TODO: Implement actual AI parsing logic here
    // For now, return a structured response that the frontend can use
    // This is a placeholder - in production, you'd use an LLM to parse the prompt

    // Simple regex-based parsing for demo purposes
    const workloads = parsePromptToWorkloads(prompt);

    return NextResponse.json({ workloads });
  } catch (error) {
    console.error('Intake API error:', error);
    return NextResponse.json(
      { error: 'Failed to process prompt' },
      { status: 500 }
    );
  }
}

function parsePromptToWorkloads(prompt: string) {
  // Very basic parsing for the example prompt
  // In production, this would be an LLM call
  const workloads = [];

  // Example: "1.5M GPT-4o support calls with 60% prompt caching + 200k Claude 3.5 Sonnet nightly summaries (batch eligible 80%, quality: mid)"
  const gpt4oMatch = prompt.match(/(\d+(?:\.\d+)?)\s*[Mk]?\s*(?:GPT-4o|gpt-4o)/i);
  if (gpt4oMatch) {
    const requests = parseFloat(gpt4oMatch[1]) * (prompt.toLowerCase().includes('m') ? 1000000 : 1000);
    const cachingMatch = prompt.match(/(\d+)%\s*prompt\s*caching/i);
    const caching = cachingMatch ? parseInt(cachingMatch[1]) : 0;

    workloads.push({
      name: 'Support Calls',
      modelId: 'gpt-4o',
      requestsPerMonth: Math.round(requests),
      avgInputTokens: 2000,
      avgOutputTokens: 500,
      qualityRequirement: 'mid' as const,
      promptCachingPercent: caching,
      batchEligiblePercent: 0,
      isAiInferred: true,
    });
  }

  const claudeMatch = prompt.match(/(\d+(?:\.\d+)?)\s*[Mk]?\s*(?:Claude|claude).*?(?:Sonnet|sonnet)/i);
  if (claudeMatch) {
    const requests = parseFloat(claudeMatch[1]) * (prompt.toLowerCase().includes('k') ? 1000 : 1);
    const batchMatch = prompt.match(/batch\s*eligible\s*(\d+)%/i);
    const batch = batchMatch ? parseInt(batchMatch[1]) : 0;
    const qualityMatch = prompt.match(/quality:\s*(\w+)/i);
    const quality = qualityMatch ? qualityMatch[1].toLowerCase() : 'mid';

    workloads.push({
      name: 'Nightly Summaries',
      modelId: 'claude-3-5-sonnet-20241022',
      requestsPerMonth: Math.round(requests),
      avgInputTokens: 5000,
      avgOutputTokens: 1000,
      qualityRequirement: quality as 'frontier' | 'mid' | 'budget',
      promptCachingPercent: 0,
      batchEligiblePercent: batch,
      isAiInferred: true,
    });
  }

  // If no matches, return empty array (frontend will show error)
  return workloads;
}