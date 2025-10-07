import OpenAI from 'openai';
import { cache } from '../redis/client';
import { hashString } from '../utils/encryption';

/**
 * OpenAI client singleton
 */
let openai: OpenAI | null = null;

export function getOpenAI(): OpenAI {
  if (!openai) {
    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      throw new Error('OPENAI_API_KEY not configured');
    }

    openai = new OpenAI({
      apiKey,
    });
  }

  return openai;
}

/**
 * Get model from environment or use default
 */
export function getModel(): string {
  return process.env.OPENAI_MODEL || 'gpt-4o-mini';
}

/**
 * Generate completion with caching
 */
export async function generateCompletion(
  prompt: string,
  options: {
    model?: string;
    temperature?: number;
    maxTokens?: number;
    cache?: boolean;
    cacheKey?: string;
    cacheTTL?: number;
  } = {}
): Promise<string> {
  const {
    model = getModel(),
    temperature = 0.7,
    maxTokens = 2000,
    cache: useCache = true,
    cacheKey,
    cacheTTL = 3600, // 1 hour default
  } = options;

  // Check cache if enabled
  if (useCache) {
    const key = cacheKey || `openai:${hashString(prompt)}`;
    const cached = await cache.get<string>(key);
    if (cached) {
      console.log('✅ Cache HIT - OpenAI');
      return cached;
    }
  }

  // Generate completion
  const openai = getOpenAI();
  const completion = await openai.chat.completions.create({
    model,
    messages: [{ role: 'user', content: prompt }],
    temperature,
    max_tokens: maxTokens,
  });

  const result = completion.choices[0]?.message?.content || '';

  // Cache result if enabled
  if (useCache && result) {
    const key = cacheKey || `openai:${hashString(prompt)}`;
    await cache.set(key, result, cacheTTL);
  }

  return result;
}

/**
 * Generate structured JSON completion
 */
export async function generateJSONCompletion<T = any>(
  prompt: string,
  options: {
    model?: string;
    temperature?: number;
    maxTokens?: number;
    cache?: boolean;
    cacheKey?: string;
    cacheTTL?: number;
  } = {}
): Promise<T> {
  const {
    model = getModel(),
    temperature = 0.7,
    maxTokens = 2000,
    cache: useCache = true,
    cacheKey,
    cacheTTL = 3600,
  } = options;

  // Check cache
  if (useCache) {
    const key = cacheKey || `openai:json:${hashString(prompt)}`;
    const cached = await cache.get<T>(key);
    if (cached) {
      console.log('✅ Cache HIT - OpenAI JSON');
      return cached;
    }
  }

  // Generate completion
  const openai = getOpenAI();
  const completion = await openai.chat.completions.create({
    model,
    messages: [{ role: 'user', content: prompt }],
    temperature,
    max_tokens: maxTokens,
    response_format: { type: 'json_object' },
  });

  const content = completion.choices[0]?.message?.content || '{}';
  const result = JSON.parse(content) as T;

  // Cache result
  if (useCache && result) {
    const key = cacheKey || `openai:json:${hashString(prompt)}`;
    await cache.set(key, result, cacheTTL);
  }

  return result;
}

/**
 * Calculate token cost (approximate)
 */
export function calculateCost(inputTokens: number, outputTokens: number, model: string = 'gpt-4o-mini'): number {
  const pricing: Record<string, { input: number; output: number }> = {
    'gpt-4o-mini': { input: 0.00015 / 1000, output: 0.0006 / 1000 },
    'gpt-4-turbo': { input: 0.01 / 1000, output: 0.03 / 1000 },
    'gpt-3.5-turbo': { input: 0.0005 / 1000, output: 0.0015 / 1000 },
  };

  const price = pricing[model] || pricing['gpt-4o-mini'];
  return inputTokens * price.input + outputTokens * price.output;
}

/**
 * Estimate tokens in text (rough approximation)
 */
export function estimateTokens(text: string): number {
  // Rough estimate: 1 token ≈ 4 characters
  return Math.ceil(text.length / 4);
}
