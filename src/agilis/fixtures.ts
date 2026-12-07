import type { DebtAmountResponse, NegotiationPerMonthResponse, NegotiationProgress, Negotiations, Prescriptions } from "./types";

export const DEBT_AMOUNT: DebtAmountResponse = {
  total_debts: 4_820_000_000,
  debts: [
    { title: "total_requirement_requested", total: 950_000_000 },
    { title: "total_requirement_approved", total: 45_000_000 },
    { title: "total_inscript", total: 3_825_000_000 },
  ],
};

export const NEGOTIATIONS: Negotiations = {
  total_paid: 286_400_000,
  total_lost: 58_000_000,
  total_start: 412_000_000,
  total_active: 312_700_000,
  total_overdue: 41_300_000,
};

export const PER_MONTH: NegotiationPerMonthResponse = {
  year: 2026,
  total_paid: 286_400_000,
  months: [18.2, 21.4, 25.1, 22.3, 27.9, 24.6, 29.3, 31.2, 26.4, 28.8, 31.2].map((value, index) => ({ month: index + 1, total_paid: value * 1_000_000 })),
};

export const PROGRESS: NegotiationProgress[] = [
  { status: "sent_protest", current: 205_000_000, previous: 180_120_000 },
  { status: "legal_action", current: 97_500_000, previous: 120_000_000 },
  { status: "canceled", current: 12_400_000, previous: 9_800_000 },
  { status: "prescribed", current: 18_600_000, previous: 22_100_000 },
  { status: "settled", current: 141_200_000, previous: 118_900_000 },
];

export const PRESCRIPTIONS: Prescriptions = {
  total_next_prescriptions: 18_600_000,
  months: [3.4, 3.0, 2.9, 3.6, 2.6, 2.4, 2.7, 2.5, 2.2, 2.0, 1.8, 1.7].map((next, index) => ({
    month_number: index + 1,
    total_next_prescriptions: next * 1_000_000,
    total_prescription: [3.1, 2.8, 2.6, 3.4, 2.2, 1.9, 2.4, 2.1, 1.6, 1.4, 1.2, 0][index] * 1_000_000,
  })),
};
