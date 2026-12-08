export interface DebtAmount {
    title: string;
    total: number;
}
export interface DebtAmountResponse {
    total_debts: number;
    debts: ReadonlyArray<DebtAmount>;
}
export interface DebtPerMonth {
    month: number;
    total_paid: number;
}
export interface NegotiationPerMonthResponse {
    year: number;
    total_paid: number;
    months: ReadonlyArray<DebtPerMonth>;
}
export interface Negotiations {
    total_paid: number;
    total_lost: number;
    total_start: number;
    total_active: number;
    total_overdue: number;
}
export interface NegotiationProgress {
    status: string;
    current: number;
    previous: number;
}
export interface PrescriptionMonth {
    month_number: number;
    total_next_prescriptions: number;
    total_prescription: number;
}
export interface Prescriptions {
    total_next_prescriptions: number;
    months: ReadonlyArray<PrescriptionMonth>;
}
