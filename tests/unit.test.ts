import { describe, expect, it } from 'vitest';
import { detectSecrets, maskSecret } from '../src/checks/secrets.js'; import { detectDangerousFile } from '../src/checks/dangerous-files.js'; import { detectDebugCode } from '../src/checks/debug-code.js'; import { dependencyIssues, dependenciesChanged } from '../src/checks/dependencies.js'; import { checkLockfile } from '../src/checks/lockfile.js'; import { calculateRisk, resultForScore } from '../src/core/risk-score.js'; import { mergeConfig } from '../src/core/config.js'; import { jsonReport } from '../src/reporters/json.js'; import { VERSION } from '../src/version.js'; import type { ScanResult } from '../src/core/types.js';
describe('secrets', () => {
  it('detects and masks a key', () => { const issues=detectSecrets(`api_key = "sk-abcdefghijklmnopqrstuvwxyz1234"`,'a.ts'); expect(issues).toHaveLength(2); expect(issues[0]?.evidence).not.toContain('abcdefghijklmnopqrstuvwxyz'); });
  it('masks the middle', () => expect(maskSecret('abcdefghijkl')).toBe('abc****ijkl'));
  it('filters placeholders', () => expect(detectSecrets(`password = "your-password"`,'a.ts')).toEqual([]));
  it('detects private keys as critical', () => expect(detectSecrets('-----BEGIN PRIVATE KEY-----','x.pem')[0]?.severity).toBe('critical'));
});
describe('checks', () => {
  it('classifies dangerous files', () => { expect(detectDangerousFile('.env')?.severity).toBe('high'); expect(detectDangerousFile('app.exe')?.severity).toBe('medium'); });
  it('finds debug code but ignores comments', () => { expect(detectDebugCode('// console.log(x)\nconsole.log(x)','a.ts')).toHaveLength(1); });
  it('detects new dependencies and lifecycle scripts', () => expect(dependencyIssues({}, {dependencies:{x:'1'},scripts:{postinstall:'x'}})).toHaveLength(2));
  it('compares dependency sections only', () => { expect(dependenciesChanged({scripts:{test:'x'}},{scripts:{test:'y'}})).toBe(false); expect(dependenciesChanged({}, {dependencies:{x:'1'}})).toBe(true); });
  it('requires lockfile for dependency changes', () => expect(checkLockfile([{path:'package.json',staged:false,status:' M',category:'dependency'}],true)).toHaveLength(1));
});
describe('core', () => {
  it('caps scoring and maps results', () => { const issues=Array.from({length:4},()=>({check:'x',severity:'high' as const,message:'x'})); expect(calculateRisk(issues)).toBe(100); expect(resultForScore(100,issues)).toBe('block'); });
  it('critical always blocks', () => expect(resultForScore(60,[{check:'x',severity:'critical',message:'x'}])).toBe('block'));
  it('merges config defaults', () => expect(mergeConfig({ignore:['x'],rules:{docs:'off'}})).toEqual({ignore:['x'],rules:{docs:'off'},riskThreshold:50}));
  it('rejects malformed config', () => expect(() => mergeConfig({riskThreshold:101})).toThrow());
  it('renders stable JSON', () => { const result:ScanResult={version:VERSION,repository:{path:'/x',branch:'main'},score:0,result:'safe_to_merge',issues:[],changedFiles:[]}; expect(JSON.parse(jsonReport(result))).toEqual(result); });
});
