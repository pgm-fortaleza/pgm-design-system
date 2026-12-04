import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Badge, badgeText } from "./Badge";

describe("Badge", () => {
  it.each([
    [3, 999, "3"],
    [999, 999, "999"],
    [1000, 999, "999+"],
    [120, 99, "99+"],
  ])("writes %i with max %i as %s", (count, max, expected) => {
    expect(badgeText(count, max)).toBe(expected);
  });

  it("shows the count next to the anchor with an accessible label", () => {
    render(
      <Badge count={4} label="4 notificações novas">
        <button type="button">Notificações</button>
      </Badge>,
    );
    expect(screen.getByRole("button", { name: "Notificações" }).parentElement).toHaveTextContent("44 notificações novas");
    expect(screen.getByText("4 notificações novas")).toBeInTheDocument();
  });

  it("hides a zero count unless asked", () => {
    const { container, rerender } = render(<Badge count={0} />);
    expect(container).toBeEmptyDOMElement();
    rerender(<Badge count={0} showZero />);
    expect(container).toHaveTextContent("0");
  });

  it("renders a small dot", () => {
    const { container } = render(<Badge dot />);
    expect(container.firstChild).toBeEmptyDOMElement();
    expect(container.firstChild).toHaveAttribute("aria-hidden", "true");
  });
});
