import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { SuriConfig } from './types.js';
export const defaultConfig: SuriConfig = { ignore: [], rules: {}, riskThreshold: 50 };
export function mergeConfig(value: unknown): SuriConfig {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) throw new Error('Invalid .suriguard.json: expected an object');
  const raw = value as Record<string, unknown>;
  if (raw.ignore !== undefined && (!Array.isArray(raw.ignore) || raw.ignore.some((v) => typeof v !== 'string'))) throw new Error('Invalid config ignore: expected string array');
  if (raw.riskThreshold !== undefined && (typeof raw.riskThreshold !== 'number' || raw.riskThreshold < 0 || raw.riskThreshold > 100)) throw new Error('Invalid riskThreshold: expected 0..100');
  const rules = raw.rules ?? {};
  if (typeof rules !== 'object' || rules === null || Array.isArray(rules)) throw new Error('Invalid config rules: expected object');
  const allowed = new Set(['off', 'info', 'warning', 'error']);
  for (const value of Object.values(rules)) if (!allowed.has(String(value))) throw new Error('Invalid rule level');
  return { ignore: (raw.ignore as string[] | undefined) ?? [], rules: rules as SuriConfig['rules'], riskThreshold: (raw.riskThreshold as number | undefined) ?? 50 };
}
export async function loadConfig(cwd: string): Promise<SuriConfig> {
  try { return mergeConfig(JSON.parse(await readFile(join(cwd, '.suriguard.json'), 'utf8'))); }
  catch (error) { if ((error as NodeJS.ErrnoException).code === 'ENOENT') return defaultConfig; throw error; }
}
