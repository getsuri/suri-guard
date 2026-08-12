import type { SuriConfig } from './types.js';
export declare const defaultConfig: SuriConfig;
export declare function mergeConfig(value: unknown): SuriConfig;
export declare function loadConfig(cwd: string): Promise<SuriConfig>;
