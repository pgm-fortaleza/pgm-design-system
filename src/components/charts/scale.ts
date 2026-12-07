function niceStep(raw: number) {
  if (!Number.isFinite(raw) || raw <= 0) return 1;
  const exponent = Math.floor(Math.log10(raw));
  const fraction = raw / 10 ** exponent;
  const nice = fraction <= 1 ? 1 : fraction <= 2 ? 2 : fraction <= 5 ? 5 : 10;
  return nice * 10 ** exponent;
}

export function niceScale(peak: number, count = 4) {
  const step = niceStep((peak > 0 ? peak : 1) / count);
  const top = Math.max(step, Math.ceil((peak > 0 ? peak : 1) / step) * step);
  const values: number[] = [];
  for (let value = 0; value <= top + step / 2; value += step) values.push(Number(value.toPrecision(12)));
  return { top, ticks: values };
}

const compact = new Intl.NumberFormat("pt-BR", { notation: "compact", maximumFractionDigits: 1 });
const number = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 2 });

export const formatCompactNumber = (value: number) => compact.format(value);
export const formatChartNumber = (value: number) => number.format(value);
