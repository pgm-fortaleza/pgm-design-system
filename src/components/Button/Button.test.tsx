import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Button } from "./Button";

describe("Button tone", () => {
  it("marks destructive buttons and keeps the default tone otherwise", () => {
    render(
      <>
        <Button tone="error">Excluir</Button>
        <Button>Salvar</Button>
      </>,
    );
    expect(screen.getByRole("button", { name: "Excluir" }).className).toMatch(/error/);
    expect(screen.getByRole("button", { name: "Salvar" }).className).not.toMatch(/error/);
  });
});
