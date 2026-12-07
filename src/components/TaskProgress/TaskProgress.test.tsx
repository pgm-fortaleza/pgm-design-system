import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { TaskProgress, type TaskProgressItem } from "./TaskProgress";

const ITEMS: TaskProgressItem[] = [
  { key: 1, label: "0001234-56.2026", status: "done" },
  { key: 2, label: "0001235-56.2026", status: "error", error: "Sem permissão no setor" },
  { key: 3, label: "0001236-56.2026", status: "running" },
];

describe("TaskProgress", () => {
  it("shows the title, summary and progress while running", () => {
    render(<TaskProgress title="Tramitando 2 de 3" items={ITEMS} />);
    expect(screen.getByRole("region", { name: "Progresso da tarefa" })).toBeInTheDocument();
    expect(screen.getByText("Tramitando 2 de 3")).toHaveAttribute("aria-live", "polite");
    expect(screen.getByText("1 de 3 concluídos · 1 com erro")).toBeInTheDocument();
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "67");
  });

  it("expands the items, retries failures and cancels", async () => {
    const user = userEvent.setup();
    const onRetry = vi.fn();
    const onCancel = vi.fn();
    render(<TaskProgress title="Tramitando" items={ITEMS} onRetry={onRetry} onCancel={onCancel} />);
    const toggle = screen.getByRole("button", { name: "Mostrar itens" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    await user.click(toggle);
    expect(screen.getByText("Sem permissão no setor")).toBeInTheDocument();
    expect(screen.getByText("Em andamento")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Tentar de novo 0001235-56.2026" }));
    expect(onRetry).toHaveBeenCalledWith(expect.objectContaining({ key: 2 }));
    await user.click(screen.getByRole("button", { name: "Cancelar" }));
    expect(onCancel).toHaveBeenCalled();
  });

  it("can be closed when finished and works with counts only", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<TaskProgress title="12 processos tramitados" total={12} completed={12} onClose={onClose} onCancel={() => {}} />);
    expect(screen.queryByRole("progressbar")).toBeNull();
    expect(screen.queryByRole("button", { name: "Cancelar" })).toBeNull();
    await user.click(screen.getByRole("button", { name: "Fechar" }));
    expect(onClose).toHaveBeenCalled();
  });
});
