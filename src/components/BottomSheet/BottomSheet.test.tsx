import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it } from "vitest";
import { BottomSheet } from "./BottomSheet";

function Links({ dismissible = true }: { dismissible?: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>
        Links úteis
      </button>
      <BottomSheet open={open} onClose={() => setOpen(false)} title="Links úteis" dismissible={dismissible}>
        <a href="https://exemplo.gov.br">Prefeitura</a>
      </BottomSheet>
    </>
  );
}

describe("BottomSheet", () => {
  it("opens as a dialog named by its title", async () => {
    render(<Links />);
    await userEvent.click(screen.getByRole("button", { name: "Links úteis" }));
    expect(screen.getByRole("dialog", { name: "Links úteis" })).toHaveAttribute("open");
    expect(screen.getByRole("link", { name: "Prefeitura" })).toBeInTheDocument();
  });

  it("closes with Esc, with the scrim and with a swipe down on the handle", async () => {
    const { container } = render(<Links />);
    await userEvent.click(screen.getByRole("button", { name: "Links úteis" }));
    fireEvent(screen.getByRole("dialog"), new Event("cancel", { cancelable: true }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: "Links úteis" }));
    fireEvent.mouseDown(screen.getByRole("dialog"));
    fireEvent.click(screen.getByRole("dialog"));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: "Links úteis" }));
    const handle = container.querySelector("dialog > div > div")!;
    fireEvent.touchStart(handle, { touches: [{ clientX: 10, clientY: 100 }] });
    fireEvent.touchMove(handle, { touches: [{ clientX: 10, clientY: 220 }] });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("stays open when it is not dismissible", async () => {
    render(<Links dismissible={false} />);
    await userEvent.click(screen.getByRole("button", { name: "Links úteis" }));
    fireEvent(screen.getByRole("dialog"), new Event("cancel", { cancelable: true }));
    expect(screen.getByRole("dialog")).toHaveAttribute("open");
  });
});
