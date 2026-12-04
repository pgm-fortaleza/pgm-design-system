import { describe, expect, it } from "vitest";
import {
  formatCep,
  formatCnpj,
  formatCompact,
  formatCpf,
  formatCpfCnpj,
  formatCurrency,
  formatDate,
  formatMonthYear,
  formatNumber,
  formatPercent,
  formatPhone,
  formatTime,
  isValidCnpj,
  isValidCpf,
  isValidCpfCnpj,
  maskCurrency,
  maskDate,
  maskDateTime,
  normalizeDocument,
  parseCurrency,
  parseDate,
  toDate,
  toIsoDate,
  toNumber,
} from ".";

const nbsp = (text: string) => text.replace(/ /g, " ");

describe("documentos", () => {
  it("formata CPF enquanto digita", () => {
    expect(formatCpf("529")).toBe("529");
    expect(formatCpf("5299")).toBe("529.9");
    expect(formatCpf("5299822")).toBe("529.982.2");
    expect(formatCpf("52998224725")).toBe("529.982.247-25");
    expect(formatCpf("529.982.247-2599")).toBe("529.982.247-25");
    expect(formatCpf(null)).toBe("");
  });

  it("formata CNPJ numérico e alfanumérico", () => {
    expect(formatCnpj("11222333000181")).toBe("11.222.333/0001-81");
    expect(formatCnpj("112")).toBe("11.2");
    expect(formatCnpj("12abc34501de35")).toBe("12.ABC.345/01DE-35");
    expect(formatCnpj("12ABC34501DEXY")).toBe("12.ABC.345/01DE");
  });

  it("escolhe CPF ou CNPJ pelo conteúdo", () => {
    expect(formatCpfCnpj("52998224725")).toBe("529.982.247-25");
    expect(formatCpfCnpj("11222333000181")).toBe("11.222.333/0001-81");
    expect(formatCpfCnpj("12A")).toBe("12.A");
    expect(normalizeDocument("12.abc.345/01de-35")).toBe("12ABC34501DE35");
  });

  it("valida os dígitos verificadores", () => {
    expect(isValidCpf("529.982.247-25")).toBe(true);
    expect(isValidCpf("529.982.247-24")).toBe(false);
    expect(isValidCpf("111.111.111-11")).toBe(false);
    expect(isValidCpf("5299822472")).toBe(false);
    expect(isValidCnpj("11.222.333/0001-81")).toBe(true);
    expect(isValidCnpj("11.222.333/0001-80")).toBe(false);
    expect(isValidCnpj("12.ABC.345/01DE-35")).toBe(true);
    expect(isValidCnpj("12.ABC.345/01DE-36")).toBe(false);
    expect(isValidCnpj("00000000000000")).toBe(false);
    expect(isValidCpfCnpj("52998224725")).toBe(true);
    expect(isValidCpfCnpj("12ABC34501DE35")).toBe(true);
  });
});

describe("números", () => {
  it("formata dinheiro", () => {
    expect(formatCurrency(1234.5)).toBe(nbsp("R$ 1.234,50"));
    expect(formatCurrency("1234.5")).toBe(nbsp("R$ 1.234,50"));
    expect(formatCurrency(-10)).toBe(nbsp("-R$ 10,00"));
    expect(formatCurrency(null)).toBe("");
    expect(formatCurrency("abc", { fallback: "—" })).toBe("—");
  });

  it("lê dinheiro formatado", () => {
    expect(parseCurrency("R$ 1.234,56")).toBe(1234.56);
    expect(parseCurrency(formatCurrency(1234567.89))).toBe(1234567.89);
    expect(parseCurrency("R$ 1.234")).toBe(1234);
    expect(parseCurrency("")).toBeNull();
  });

  it("mascara dinheiro a partir dos dígitos", () => {
    expect(maskCurrency("")).toBe("");
    expect(maskCurrency("5")).toBe(nbsp("R$ 0,05"));
    expect(maskCurrency("123456")).toBe(nbsp("R$ 1.234,56"));
    expect(maskCurrency("R$ 1.234,567")).toBe(nbsp("R$ 12.345,67"));
  });

  it("formata número, percentual e compacto", () => {
    expect(toNumber("1.234,5")).toBe(1234.5);
    expect(toNumber("12.5")).toBe(12.5);
    expect(toNumber("x")).toBeNull();
    expect(formatNumber(1234.567)).toBe("1.234,57");
    expect(formatNumber(3, { minimumFractionDigits: 2 })).toBe("3,00");
    expect(formatPercent(12.5)).toBe("12,5%");
    expect(formatPercent("7,25")).toBe("7,25%");
    expect(formatPercent(undefined)).toBe("");
    expect(formatCompact(1200)).toBe("1,2 mil");
    expect(formatCompact(3_400_000)).toBe("3,4 mi");
  });
});

describe("datas", () => {
  it("lê a data do dia sem deslocar o fuso", () => {
    const date = toDate("2026-12-04");
    expect(date?.getDate()).toBe(4);
    expect(date?.getMonth()).toBe(11);
    expect(toDate("2026-02-30")).toBeNull();
    expect(toDate("texto")).toBeNull();
    expect(toDate(new Date("x"))).toBeNull();
  });

  it("formata data e hora", () => {
    expect(formatDate("2026-12-04")).toBe("04/12/2026");
    expect(formatDate(new Date(2026, 0, 5, 9, 7), { withTime: true })).toBe("05/01/2026 09:07");
    expect(formatDate(new Date(2026, 0, 5, 9, 7), { withTime: true, timeSeparator: " às " })).toBe("05/01/2026 às 09:07");
    expect(formatDate("04/12/2026 14:30", { withTime: true })).toBe("04/12/2026 14:30");
    expect(formatDate(null, { fallback: "—" })).toBe("—");
    expect(formatTime(new Date(2026, 0, 5, 18, 0))).toBe("18:00");
    expect(formatMonthYear("2026-12-04")).toBe("dezembro de 2026");
    expect(toIsoDate("04/12/2026")).toBe("2026-12-04");
  });

  it("lê a data digitada e recusa data impossível", () => {
    expect(parseDate("31/12/2026")?.getDate()).toBe(31);
    expect(parseDate("31/02/2026")).toBeNull();
    expect(parseDate("04/12/2026 25:00")).toBeNull();
    expect(parseDate("4/12/2026")).toBeNull();
  });

  it("mascara data e data com hora enquanto digita", () => {
    expect(maskDate("0412")).toBe("04/12");
    expect(maskDate("04122026999")).toBe("04/12/2026");
    expect(maskDateTime("041220261")).toBe("04/12/2026 1");
    expect(maskDateTime("041220261430")).toBe("04/12/2026 14:30");
  });
});

describe("contato", () => {
  it("formata telefone fixo e celular", () => {
    expect(formatPhone("85")).toBe("(85");
    expect(formatPhone("8532")).toBe("(85) 32");
    expect(formatPhone("8532101234")).toBe("(85) 3210-1234");
    expect(formatPhone("85991234567")).toBe("(85) 99123-4567");
  });

  it("formata CEP", () => {
    expect(formatCep("60")).toBe("60");
    expect(formatCep("60060390")).toBe("60060-390");
  });
});
