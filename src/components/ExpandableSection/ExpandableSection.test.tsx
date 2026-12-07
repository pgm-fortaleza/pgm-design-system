import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Accordion, ExpandableSection } from "./ExpandableSection";

describe("ExpandableSection", () => {
  it("toggles the panel from the heading button", async () => {
    const user = userEvent.setup();
    const onExpandedChange = vi.fn();
    render(
      <ExpandableSection title="IPTU" supportingText="4 CDAs" meta={<span>2 selecionadas</span>} actions={<button type="button">Mais</button>} onExpandedChange={onExpandedChange}>
        Tabela das CDAs
      </ExpandableSection>,
    );
    const trigger = screen.getByRole("button", { name: /IPTU/ });
    expect(trigger.closest("h3")).not.toBeNull();
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByText("Tabela das CDAs")).toBeNull();
    await user.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("region", { name: /IPTU/ })).toHaveTextContent("Tabela das CDAs");
    expect(onExpandedChange).toHaveBeenCalledWith(true);
    await user.click(screen.getByRole("button", { name: "Mais" }));
    expect(trigger).toHaveAttribute("aria-expanded", "true");
  });

  it("keeps the content mounted but hidden when asked", () => {
    render(<ExpandableSection title="ISS" keepMounted>Conteúdo</ExpandableSection>);
    expect(screen.getByText("Conteúdo").closest("[hidden]")).not.toBeNull();
  });

  it("does nothing when disabled", async () => {
    const user = userEvent.setup();
    render(<ExpandableSection title="Taxas" disabled>Conteúdo</ExpandableSection>);
    await user.click(screen.getByRole("button", { name: /Taxas/ }));
    expect(screen.queryByText("Conteúdo")).toBeNull();
  });
});

describe("Accordion", () => {
  it("opens one section at a time when not multiple", async () => {
    const user = userEvent.setup();
    render(
      <Accordion multiple={false} defaultExpanded={["iptu"]}>
        <ExpandableSection value="iptu" title="IPTU">A</ExpandableSection>
        <ExpandableSection value="iss" title="ISS">B</ExpandableSection>
      </Accordion>,
    );
    expect(screen.getByText("A")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "ISS" }));
    expect(screen.queryByText("A")).toBeNull();
    expect(screen.getByText("B")).toBeInTheDocument();
  });

  it("can be controlled to expand all", async () => {
    const user = userEvent.setup();
    const onExpandedChange = vi.fn();
    const { rerender } = render(
      <Accordion expanded={[]} onExpandedChange={onExpandedChange}>
        <ExpandableSection value="iptu" title="IPTU">A</ExpandableSection>
        <ExpandableSection value="iss" title="ISS">B</ExpandableSection>
      </Accordion>,
    );
    await user.click(screen.getByRole("button", { name: "IPTU" }));
    expect(onExpandedChange).toHaveBeenCalledWith(["iptu"]);
    rerender(
      <Accordion expanded={["iptu", "iss"]} onExpandedChange={onExpandedChange}>
        <ExpandableSection value="iptu" title="IPTU">A</ExpandableSection>
        <ExpandableSection value="iss" title="ISS">B</ExpandableSection>
      </Accordion>,
    );
    expect(screen.getByText("A")).toBeInTheDocument();
    expect(screen.getByText("B")).toBeInTheDocument();
  });
});
