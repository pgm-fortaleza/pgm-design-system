import { render, screen } from "@testing-library/react";
import { beforeAll, describe, expect, it } from "vitest";
import { Dialog } from "./Dialog";

beforeAll(() => {
  HTMLDialogElement.prototype.showModal ??= function showModal(this: HTMLDialogElement) {
    this.setAttribute("open", "");
  };
  HTMLDialogElement.prototype.close ??= function close(this: HTMLDialogElement) {
    this.removeAttribute("open");
  };
});

describe("Dialog fullscreen", () => {
  it("puts the close button before the title", () => {
    render(
      <Dialog open onClose={() => {}} size="fullscreen" title="Petição inicial.pdf" closeLabel="Fechar">
        Conteúdo
      </Dialog>,
    );
    const close = screen.getByRole("button", { name: "Fechar" });
    const title = screen.getByRole("heading", { name: "Petição inicial.pdf" });
    expect(close.compareDocumentPosition(title) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(document.querySelector("dialog")!.className).toMatch(/fullscreen/);
  });

  it("keeps the close button after the title in the other sizes", () => {
    render(
      <Dialog open onClose={() => {}} title="Excluir" closeLabel="Fechar">
        Conteúdo
      </Dialog>,
    );
    const close = screen.getByRole("button", { name: "Fechar" });
    const title = screen.getByRole("heading", { name: "Excluir" });
    expect(title.compareDocumentPosition(close) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });
});
