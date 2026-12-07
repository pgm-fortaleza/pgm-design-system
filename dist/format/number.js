const LOCALE = "pt-BR";
export function toNumber(value) {
    if (value === null || value === undefined || value === "")
        return null;
    if (typeof value === "number")
        return Number.isFinite(value) ? value : null;
    const text = value.trim();
    const normalized = text.includes(",") ? text.replace(/\./g, "").replace(",", ".") : text;
    const result = Number(normalized.replace(/[^\d.-]/g, ""));
    return /\d/.test(normalized) && Number.isFinite(result) ? result : null;
}
export function formatCurrency(value, options = {}) {
    const number = toNumber(value);
    if (number === null)
        return options.fallback ?? "";
    return new Intl.NumberFormat(LOCALE, {
        style: "currency",
        currency: "BRL",
        minimumFractionDigits: options.minimumFractionDigits ?? 2,
        maximumFractionDigits: options.maximumFractionDigits ?? 2,
    }).format(number);
}
export function parseCurrency(value) {
    const text = (value ?? "").replace(/R\$/g, "").replace(/\./g, "").replace(",", ".");
    return toNumber(text.replace(/[^\d.-]/g, ""));
}
export function maskCurrency(value) {
    const digits = (value ?? "").replace(/\D/g, "").replace(/^0+(?=\d)/, "");
    if (!digits)
        return "";
    return formatCurrency(Number(digits) / 100);
}
export function formatNumber(value, options = {}) {
    const number = toNumber(value);
    if (number === null)
        return options.fallback ?? "";
    return new Intl.NumberFormat(LOCALE, {
        minimumFractionDigits: options.minimumFractionDigits ?? 0,
        maximumFractionDigits: options.maximumFractionDigits ?? 2,
    }).format(number);
}
export function formatPercent(value, options = {}) {
    const formatted = formatNumber(value, options);
    return formatted ? `${formatted}%` : formatted;
}
export function formatCompact(value, options = {}) {
    const number = toNumber(value);
    if (number === null)
        return options.fallback ?? "";
    return new Intl.NumberFormat(LOCALE, {
        notation: "compact",
        maximumFractionDigits: options.maximumFractionDigits ?? 1,
    }).format(number);
}
//# sourceMappingURL=number.js.map