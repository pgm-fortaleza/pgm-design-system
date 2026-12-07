import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PrintPage, PrintPageBreak, PrintSection } from "./PrintPage";
import style from "./PrintPage.module.css";

describe("PrintPage", () => {
  it("repeats header and footer through the table frame and sets the page size", () => {
    const { container } = render(
      <PrintPage header={<h1>Extrato do contribuinte</h1>} footer="Emitido em 07/12/2026" orientation="landscape" margin="12mm">
        <p>Conteúdo</p>
      </PrintPage>,
    );
    const page = container.firstElementChild as HTMLElement;
    expect(page).toHaveClass(style.landscape);
    expect(page).toHaveClass(style.preview);
    expect(page).toHaveClass(style.isolate);
    expect(page.querySelector("thead")).toHaveTextContent("Extrato do contribuinte");
    expect(page.querySelector("tfoot")).toHaveTextContent("Emitido em 07/12/2026");
    expect(page.querySelector("table")).toHaveAttribute("role", "presentation");
    expect(page.querySelector("style")?.textContent).toBe("@page { size: A4 landscape; margin: 12mm; }");
    expect(screen.getByText("Conteúdo")).toBeInTheDocument();
  });

  it("forces the light mode of the theme around it", () => {
    const { container } = render(
      <div data-pgm-theme="divida" data-pgm-mode="dark">
        <PrintPage>Extrato</PrintPage>
      </div>,
    );
    const page = container.querySelector("[data-pgm-print-page]")!;
    expect(page).toHaveAttribute("data-pgm-theme", "divida");
    expect(page).toHaveAttribute("data-pgm-mode", "light");
  });

  it("accepts an explicit theme and turns off preview and isolation", () => {
    const { container } = render(
      <PrintPage theme="processos" preview={false} isolate={false}>
        Extrato
      </PrintPage>,
    );
    const page = container.firstElementChild as HTMLElement;
    expect(page).toHaveAttribute("data-pgm-theme", "processos");
    expect(page).not.toHaveClass(style.preview);
    expect(page).not.toHaveClass(style.isolate);
  });

  it("offers sections that avoid breaking and explicit page breaks", () => {
    const { container } = render(
      <PrintPage>
        <PrintSection>A</PrintSection>
        <PrintPageBreak />
        <PrintSection breakBefore avoidBreak={false}>B</PrintSection>
      </PrintPage>,
    );
    expect(screen.getByText("A")).toHaveClass(style.avoid);
    expect(container.querySelector(`.${style.pageBreak}`)).toHaveAttribute("aria-hidden", "true");
    expect(screen.getByText("B")).toHaveClass(style.breakBefore);
    expect(screen.getByText("B")).not.toHaveClass(style.avoid);
  });
});
