import type { Issue, ResultName } from './types.js';
export declare function calculateRisk(issues: Issue[]): number;
export declare function resultForScore(score: number, issues: Issue[]): ResultName;
