import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { SnackbarProvider, useSnackbar } from "./Snackbar";

function Actions({ onUndo = () => {} }: { onUndo?(): void }) {
  const snackbar = useSnackbar();
  return (
    <>
      <button type="button" onClick={() => snackbar.show("Contato salvo.")}>
        Salvar
      </button>
      <button type="button" onClick={() => snackbar.show({ message: "Notícia excluída.", action: { label: "Desfazer", onClick: onUndo } })}>
        Excluir
      </button>
    </>
  );
}

describe("SnackbarProvider", () => {
  beforeEach(() => vi.useFakeTimers({ shouldAdvanceTime: true }));
  afterEach(() => vi.useRealTimers());

  it("shows the messages one at a time", async () => {
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    render(
      <SnackbarProvider>
        <Actions />
      </SnackbarProvider>,
    );
    await user.click(screen.getByRole("button", { name: "Salvar" }));
    await user.click(screen.getByRole("button", { name: "Salvar" }));
    expect(screen.getByRole("status")).toHaveTextContent("Contato salvo.");
    act(() => vi.advanceTimersByTime(4000));
    expect(screen.getByRole("status")).toHaveTextContent("Contato salvo.");
    act(() => vi.advanceTimersByTime(4000));
    expect(screen.getByRole("status")).toBeEmptyDOMElement();
  });

  it("runs the action and closes", async () => {
    const onUndo = vi.fn();
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    render(
      <SnackbarProvider closeLabel="Fechar aviso">
        <Actions onUndo={onUndo} />
      </SnackbarProvider>,
    );
    await user.click(screen.getByRole("button", { name: "Excluir" }));
    act(() => vi.advanceTimersByTime(4000));
    await user.click(screen.getByRole("button", { name: "Desfazer" }));
    expect(onUndo).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("status")).toBeEmptyDOMElement();
  });

  it("closes with the close button", async () => {
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    render(
      <SnackbarProvider closeLabel="Fechar aviso">
        <Actions />
      </SnackbarProvider>,
    );
    await user.click(screen.getByRole("button", { name: "Salvar" }));
    await user.click(screen.getByRole("button", { name: "Fechar aviso" }));
    expect(screen.getByRole("status")).toBeEmptyDOMElement();
  });

  it("requires the provider", () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => render(<Actions />)).toThrow("SnackbarProvider");
    error.mockRestore();
  });
});
