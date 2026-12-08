export declare const DEBT_STATE_LABELS: Readonly<Record<string, string>>;
export declare const MONTH_SHORT_LABELS: readonly ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];
export declare const MONTH_LABELS: readonly ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
export declare function debtStateLabel(state: string, labels?: Readonly<Record<string, string>>): string;
export declare function recentYears(count?: number, from?: number): number[];
export declare function startOfYearText(year: number): string;
