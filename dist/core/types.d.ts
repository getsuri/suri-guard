export type Severity = 'info' | 'low' | 'medium' | 'high' | 'critical';
export type ResultName = 'safe_to_merge' | 'review_recommended' | 'review_required' | 'block';
export type FileCategory = 'source' | 'test' | 'documentation' | 'config' | 'dependency' | 'generated' | 'binary' | 'asset' | 'unknown';
export interface Issue {
    check: string;
    severity: Severity;
    message: string;
    file?: string;
    line?: number;
    evidence?: string;
}
export interface ChangedFile {
    path: string;
    staged: boolean;
    status: string;
    category: FileCategory;
}
export interface ScanOptions {
    cwd: string;
    stagedOnly?: boolean;
    all?: boolean;
}
export interface ScanResult {
    version: '0.1.0';
    repository: {
        path: string;
        branch: string;
    };
    score: number;
    result: ResultName;
    issues: Issue[];
    changedFiles: ChangedFile[];
}
export interface SuriConfig {
    ignore: string[];
    rules: Record<string, 'off' | 'info' | 'warning' | 'error'>;
    riskThreshold: number;
}
