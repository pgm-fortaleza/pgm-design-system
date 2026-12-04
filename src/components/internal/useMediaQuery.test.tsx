import { act, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useMediaQuery } from "./useMediaQuery";

function Probe() {
  return <span>{useMediaQuery("(max-width: 839.98px)") ? "compacto" : "largo"}</span>;
}

const original = window.matchMedia;

afterEach(() => {
  window.matchMedia = original;
});

describe("useMediaQuery", () => {
  it("uses the fallback without matchMedia or with a mock that returns nothing", () => {
    window.matchMedia = vi.fn() as never;
    render(<Probe />);
    expect(screen.getByText("largo")).toBeInTheDocument();
  });

  it("follows the media query changes", () => {
    let matches = false;
    const listeners = new Set<() => void>();
    window.matchMedia = vi.fn(() => ({
      get matches() {
        return matches;
      },
      addEventListener: (_: string, listener: () => void) => listeners.add(listener),
      removeEventListener: (_: string, listener: () => void) => listeners.delete(listener),
    })) as never;
    render(<Probe />);
    expect(screen.getByText("largo")).toBeInTheDocument();
    act(() => {
      matches = true;
      listeners.forEach((listener) => listener());
    });
    expect(screen.getByText("compacto")).toBeInTheDocument();
  });
});
