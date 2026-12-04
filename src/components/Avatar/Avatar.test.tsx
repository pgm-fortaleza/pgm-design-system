import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Avatar, initials } from "./Avatar";

describe("Avatar", () => {
  it.each([
    ["Maria da Silva", "MS"],
    ["joão", "J"],
    ["  Ana   de Souza Lima ", "AL"],
    ["Ícaro dos Santos", "ÍS"],
    ["", ""],
  ])("takes the initials of %j", (name, expected) => {
    expect(initials(name)).toBe(expected);
  });

  it("names the avatar with the person name", () => {
    render(<Avatar name="Maria da Silva" />);
    expect(screen.getByRole("img", { name: "Maria da Silva" })).toHaveTextContent("MS");
  });

  it("shows the photo and falls back to the initials when it fails", () => {
    const { container } = render(<Avatar name="Maria da Silva" src="/fotos/1.jpg" />);
    const image = container.querySelector("img")!;
    expect(image).toHaveAttribute("src", "/fotos/1.jpg");
    fireEvent.error(image);
    expect(container.querySelector("img")).toBeNull();
    expect(screen.getByRole("img", { name: "Maria da Silva" })).toHaveTextContent("MS");
  });

  it("hides decorative avatars from assistive technology", () => {
    const { container } = render(<Avatar name="Maria da Silva" decorative />);
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
    expect(container.firstChild).toHaveAttribute("aria-hidden", "true");
  });
});
