import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Carousel, CarouselItem } from "./Carousel";

const slides = ["Nova caixa de processos", "Assinatura em lote", "Painel semanal"].map((title) => (
  <CarouselItem key={title}>
    <h3>{title}</h3>
  </CarouselItem>
));

describe("Carousel", () => {
  it("labels the carousel and each slide, hiding the others", () => {
    render(<Carousel label="Novidades">{slides}</Carousel>);
    const carousel = screen.getByRole("region", { name: "Novidades" });
    expect(carousel).toHaveAttribute("aria-roledescription", "carousel");
    const groups = screen.getAllByRole("group", { hidden: true });
    expect(groups.map((group) => group.getAttribute("aria-label"))).toEqual(["1 de 3", "2 de 3", "3 de 3"]);
    expect(groups[0]).not.toHaveAttribute("aria-hidden");
    expect(groups[1]).toHaveAttribute("aria-hidden", "true");
    expect(groups[1]).toHaveAttribute("inert");
  });

  it("moves with the buttons, the indicator and the arrow keys", async () => {
    const user = userEvent.setup();
    const onIndexChange = vi.fn();
    render(<Carousel label="Novidades" onIndexChange={onIndexChange}>{slides}</Carousel>);
    expect(screen.getByRole("button", { name: "Anterior" })).toBeDisabled();
    await user.click(screen.getByRole("button", { name: "Próximo" }));
    expect(onIndexChange).toHaveBeenLastCalledWith(1);
    expect(screen.getByRole("button", { name: "Ir para 2 de 3" })).toHaveAttribute("aria-current", "true");
    await user.click(screen.getByRole("button", { name: "Ir para 3 de 3" }));
    expect(screen.getByRole("button", { name: "Próximo" })).toBeDisabled();
    screen.getByRole("region").querySelector<HTMLElement>("[tabindex='0']")!.focus();
    await user.keyboard("{ArrowLeft}");
    expect(onIndexChange).toHaveBeenLastCalledWith(1);
  });

  it("hides controls with a single slide", () => {
    render(<Carousel label="Novidades">{slides[0]}</Carousel>);
    expect(screen.queryByRole("button")).toBeNull();
  });
});
