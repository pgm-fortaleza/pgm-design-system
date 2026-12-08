export const DEBT_STATE_LABELS: Readonly<Record<string, string>> = {
  total_requirement_requested: "Requerimento solicitado",
  total_requirement_approved: "Requerimento aprovado",
  total_inscript: "Inscrito em dívida",
  sent_protest: "Protestado",
  legal_action: "Ajuizado",
  canceled: "Cancelado",
  prescribed: "Prescrito",
  settled: "Quitado",
  redeemed: "Remido",
};

export const MONTH_SHORT_LABELS = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"] as const;

export const MONTH_LABELS = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"] as const;

export function debtStateLabel(state: string, labels: Readonly<Record<string, string>> = DEBT_STATE_LABELS) {
  return labels[state] ?? DEBT_STATE_LABELS[state] ?? state;
}

export function recentYears(count = 7, from = new Date().getFullYear()) {
  return Array.from({ length: count }, (_, index) => from - index);
}

export function startOfYearText(year: number) {
  return `01/01/${year}`;
}
