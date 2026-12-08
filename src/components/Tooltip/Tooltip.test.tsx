import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { IconButton } from "../IconButton";
import { Tooltip } from "./Tooltip";

const SIZE = { width: 120, height: 32 };

function rect(left: number, top: number, width: number, height: number): DOMRect {
  return { left, top, width, height, right: left + width, bottom: top + height, x: left, y: top, toJSON: () => ({}) } as DOMRect;
}

function place(anchor: DOMRect) {
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue(anchor);
}

function surface() {
  return document.querySelector<HTMLElement>('[role="tooltip"]')!;
}

describe("Tooltip", () => {
  beforeEach(() => {
    vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockReturnValue(SIZE.width);
    vi.spyOn(HTMLElement.prototype, "offsetHeight", "get").mockReturnValue(SIZE.height);
    Object.defineProperty(window, "innerWidth", { configurable: true, value: 1024 });
    Object.defineProperty(window, "innerHeight", { configurable: true, value: 768 });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("opens above and centered when there is room", () => {
    place(rect(400, 300, 40, 40));
    render(
      <Tooltip text="Usar o modo escuro">
        <button type="button">Tema</button>
      </Tooltip>,
    );
    fireEvent.mouseEnter(screen.getByRole("button", { name: "Tema" }).parentElement!);
    expect(surface().style.top).toBe(`${300 - 4 - SIZE.height}px`);
    expect(surface().style.left).toBe(`${400 + (40 - SIZE.width) / 2}px`);
  });

  it("flips below when there is no room above", () => {
    place(rect(400, 8, 40, 40));
    render(
      <Tooltip text="Usar o modo escuro">
        <button type="button">Tema</button>
      </Tooltip>,
    );
    fireEvent.focus(screen.getByRole("button", { name: "Tema" }));
    expect(surface().style.top).toBe(`${48 + 4}px`);
  });

  it("flips above when there is no room below", () => {
    place(rect(400, 730, 40, 30));
    render(
      <Tooltip text="Próxima página" placement="bottom">
        <button type="button">Próxima</button>
      </Tooltip>,
    );
    fireEvent.focus(screen.getByRole("button", { name: "Próxima" }));
    expect(surface().style.top).toBe(`${730 - 4 - SIZE.height}px`);
  });

  it("stays inside the screen next to the edges", () => {
    place(rect(1000, 8, 24, 24));
    render(
      <Tooltip text="Conta">
        <button type="button">Conta</button>
      </Tooltip>,
    );
    fireEvent.focus(screen.getByRole("button", { name: "Conta" }));
    expect(surface().style.left).toBe(`${1024 - SIZE.width - 8}px`);
  });

  it("describes the trigger and hides from assistive technology while closed", () => {
    place(rect(400, 300, 40, 40));
    render(
      <Tooltip text="Usar o modo escuro">
        <button type="button">Tema</button>
      </Tooltip>,
    );
    const button = screen.getByRole("button", { name: "Tema" });
    expect(button).toHaveAccessibleDescription("Usar o modo escuro");
    expect(surface()).toHaveAttribute("aria-hidden", "true");
    fireEvent.focus(button);
    expect(screen.getByRole("tooltip")).toHaveTextContent("Usar o modo escuro");
    fireEvent.keyDown(button, { key: "Escape" });
    expect(surface()).toHaveAttribute("aria-hidden", "true");
  });

  it("flips the IconButton tooltip in a top app bar", () => {
    place(rect(960, 12, 40, 40));
    render(<IconButton label="Usar o modo escuro" tooltip icon={<span>dark_mode</span>} />);
    fireEvent.focus(screen.getByRole("button", { name: "Usar o modo escuro" }));
    expect(surface().style.top).toBe(`${52 + 4}px`);
  });
});
