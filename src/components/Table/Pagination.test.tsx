import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Pagination } from "./Pagination";

describe("Pagination", () => {
  it("jumps to the first and last pages", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<Pagination page={3} perPage={20} total={137} onChange={onChange} />);
    expect(screen.getByText("41–60 de 137")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Primeira página" }));
    expect(onChange).toHaveBeenLastCalledWith(1);
    await user.click(screen.getByRole("button", { name: "Última página" }));
    expect(onChange).toHaveBeenLastCalledWith(7);
  });

  it("disables the edges and can hide the first and last buttons", () => {
    const { rerender } = render(<Pagination page={1} perPage={20} total={137} onChange={() => {}} />);
    expect(screen.getByRole("button", { name: "Primeira página" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Página anterior" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Última página" })).toBeEnabled();
    rerender(<Pagination page={1} perPage={20} total={137} onChange={() => {}} showFirstLast={false} />);
    expect(screen.queryByRole("button", { name: "Primeira página" })).toBeNull();
  });

  it("changes the page size keeping the first visible item", async () => {
    const user = userEvent.setup();
    const onPerPageChange = vi.fn();
    render(<Pagination page={3} perPage={20} total={137} onChange={() => {}} perPageOptions={[20, 30, 50]} onPerPageChange={onPerPageChange} />);
    const trigger = screen.getByRole("button", { name: "Itens por página 20" });
    await user.click(trigger);
    expect(screen.getByRole("menuitemradio", { name: "20" })).toHaveAttribute("aria-checked", "true");
    await user.click(screen.getByRole("menuitemradio", { name: "50" }));
    expect(onPerPageChange).toHaveBeenCalledWith(50, 1);
  });

  it("stays visible with a page size selector while the total fits the smallest option", () => {
    const { container, rerender } = render(
      <Pagination page={1} perPage={50} total={30} onChange={() => {}} perPageOptions={[20, 50]} onPerPageChange={() => {}} />,
    );
    expect(screen.getByRole("navigation", { name: "Paginação" })).toBeInTheDocument();
    rerender(<Pagination page={1} perPage={50} total={15} onChange={() => {}} perPageOptions={[20, 50]} onPerPageChange={() => {}} />);
    expect(container.querySelector("nav")).toBeNull();
  });
});
