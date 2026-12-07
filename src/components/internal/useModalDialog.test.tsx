import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { BottomSheet } from "../BottomSheet";
import { Dialog } from "../Dialog";
import { SideSheet } from "../SideSheet";

describe("modais sem a API de diálogo (jsdom antigo do Jest 27)", () => {
  const proto = HTMLDialogElement.prototype as unknown as Record<string, unknown>;
  const saved = { showModal: proto.showModal, close: proto.close };

  beforeEach(() => {
    delete proto.showModal;
    delete proto.close;
  });

  afterEach(() => {
    proto.showModal = saved.showModal;
    proto.close = saved.close;
  });

  it.each([
    ["Dialog", (open: boolean) => <Dialog open={open} onClose={() => {}} title="Excluir">Conteúdo</Dialog>],
    ["BottomSheet", (open: boolean) => <BottomSheet open={open} onClose={() => {}} title="Links">Conteúdo</BottomSheet>],
    ["SideSheet", (open: boolean) => <SideSheet open={open} onClose={() => {}} title="Filtros">Conteúdo</SideSheet>],
  ])("%s abre e fecha pelo atributo open", (_name, build) => {
    const { rerender, container } = render(build(true));
    const dialog = container.querySelector("dialog")!;
    expect(dialog).toHaveAttribute("open");
    expect(screen.getByText("Conteúdo")).toBeInTheDocument();
    rerender(build(false));
    expect(dialog).not.toHaveAttribute("open");
  });
});
