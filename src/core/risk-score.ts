import type { Issue, ResultName, Severity } from './types.js';
const weights: Record<Severity, number> = { info: 0, low: 5, medium: 15, high: 35, critical: 60 };
export function calculateRisk(issues: Issue[]): number {
  const raw = issues.reduce((sum, issue) => sum + weights[issue.severity], 0);
  return Math.min(100, raw);
}
export function resultForScore(score: number, issues: Issue[]): ResultName {
  if (issues.some((issue) => issue.severity === 'critical') || score >= 75) return 'block';
  if (score >= 50) return 'review_required';
  if (score >= 20) return 'review_recommended';
  return 'safe_to_merge';
}
