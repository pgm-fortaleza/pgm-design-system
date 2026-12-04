const CPF_LENGTH = 11;
const CNPJ_LENGTH = 14;

export function onlyDigits(value: string | null | undefined): string {
  return (value ?? "").replace(/\D/g, "");
}

export function normalizeDocument(value: string | null | undefined): string {
  return (value ?? "").replace(/[^a-zA-Z0-9]/g, "").toUpperCase();
}

function applyPattern(value: string, groups: number[], separators: string[]) {
  let result = "";
  let position = 0;
  groups.forEach((size, index) => {
    const part = value.slice(position, position + size);
    if (!part) return;
    if (index > 0) result += separators[index - 1];
    result += part;
    position += size;
  });
  return result;
}

export function formatCpf(value: string | null | undefined): string {
  return applyPattern(onlyDigits(value).slice(0, CPF_LENGTH), [3, 3, 3, 2], [".", ".", "-"]);
}

function cnpjChars(value: string | null | undefined) {
  const clean = normalizeDocument(value);
  const base = clean.slice(0, 12);
  const digits = onlyDigits(clean.slice(12)).slice(0, 2);
  return base + digits;
}

export function formatCnpj(value: string | null | undefined): string {
  return applyPattern(cnpjChars(value), [2, 3, 3, 4, 2], [".", ".", "/", "-"]);
}

export function isCpfLike(value: string | null | undefined): boolean {
  const clean = normalizeDocument(value);
  return clean.length <= CPF_LENGTH && /^\d*$/.test(clean);
}

export function formatCpfCnpj(value: string | null | undefined): string {
  return isCpfLike(value) ? formatCpf(value) : formatCnpj(value);
}

function repeated(value: string) {
  return /^(.)\1+$/.test(value);
}

function cpfCheckDigit(digits: string) {
  const sum = digits.split("").reduce((total, digit, index) => total + Number(digit) * (digits.length + 1 - index), 0);
  const rest = (sum * 10) % 11;
  return rest === 10 ? 0 : rest;
}

export function isValidCpf(value: string | null | undefined): boolean {
  const digits = onlyDigits(value);
  if (digits.length !== CPF_LENGTH || repeated(digits)) return false;
  const first = cpfCheckDigit(digits.slice(0, 9));
  const second = cpfCheckDigit(digits.slice(0, 10));
  return first === Number(digits[9]) && second === Number(digits[10]);
}

function cnpjCheckDigit(chars: string) {
  const weights = chars.length === 12 ? [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2] : [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
  const sum = chars.split("").reduce((total, char, index) => total + (char.charCodeAt(0) - 48) * weights[index], 0);
  const rest = sum % 11;
  return rest < 2 ? 0 : 11 - rest;
}

export function isValidCnpj(value: string | null | undefined): boolean {
  const clean = normalizeDocument(value);
  if (clean.length !== CNPJ_LENGTH || !/^[A-Z0-9]{12}\d{2}$/.test(clean) || repeated(clean)) return false;
  const first = cnpjCheckDigit(clean.slice(0, 12));
  const second = cnpjCheckDigit(clean.slice(0, 13));
  return first === Number(clean[12]) && second === Number(clean[13]);
}

export function isValidCpfCnpj(value: string | null | undefined): boolean {
  return isCpfLike(value) ? isValidCpf(value) : isValidCnpj(value);
}
