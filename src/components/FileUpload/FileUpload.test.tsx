import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { acceptsFile, formatFileSize, validateFiles } from "./files";
import { FileUpload } from "./FileUpload";

const pdf = (name = "termo.pdf", size = 1024) => new File([new Uint8Array(size)], name, { type: "application/pdf" });

describe("file helpers", () => {
  it("formats sizes in pt-BR", () => {
    expect(formatFileSize(512)).toBe("512 B");
    expect(formatFileSize(820 * 1024)).toBe("820 KB");
    expect(formatFileSize(1.5 * 1024 * 1024)).toBe("1,5 MB");
  });

  it("matches extensions, exact types and wildcards", () => {
    expect(acceptsFile(pdf(), ".pdf")).toBe(true);
    expect(acceptsFile(pdf(), "application/pdf")).toBe(true);
    expect(acceptsFile(new File([""], "foto.png", { type: "image/png" }), "image/*")).toBe(true);
    expect(acceptsFile(new File([""], "planilha.xlsx"), ".pdf, image/*")).toBe(false);
  });

  it("rejects by type, size and count", () => {
    const { accepted, rejected } = validateFiles([pdf("a.pdf"), new File([""], "b.exe"), pdf("c.pdf", 5000), pdf("d.pdf")], {
      accept: ".pdf",
      maxSize: 2048,
      maxFiles: 2,
      current: 1,
    });
    expect(accepted.map((file) => file.name)).toEqual(["a.pdf"]);
    expect(rejected.map((item) => [item.file.name, item.reason])).toEqual([
      ["b.exe", "type"],
      ["c.pdf", "size"],
      ["d.pdf", "count"],
    ]);
    expect(rejected[1].message).toBe("Arquivo maior que 2 KB");
  });
});

describe("FileUpload", () => {
  it("adds files picked from the computer and reports rejections", async () => {
    const user = userEvent.setup({ applyAccept: false });
    const onFilesAdd = vi.fn();
    const onReject = vi.fn();
    render(<FileUpload label="Anexar documentos" accept=".pdf" onFilesAdd={onFilesAdd} onReject={onReject} supportingText="PDF de até 400 MB" />);
    expect(screen.getByRole("group", { name: "Anexar documentos" })).toBeInTheDocument();
    const browse = screen.getByRole("button", { name: "selecione no computador" });
    expect(browse).toHaveAccessibleDescription("PDF de até 400 MB");
    const input = document.querySelector<HTMLInputElement>('input[type="file"]')!;
    await user.upload(input, [pdf(), new File(["x"], "virus.exe")]);
    expect(onFilesAdd).toHaveBeenCalledWith([expect.objectContaining({ name: "termo.pdf" })]);
    expect(onReject).toHaveBeenCalledWith([expect.objectContaining({ reason: "type" })]);
    expect(screen.getByRole("alert")).toHaveTextContent("virus.exe: Tipo de arquivo não aceito");
  });

  it("accepts dropped files and highlights while dragging", () => {
    const onFilesAdd = vi.fn();
    const { container } = render(<FileUpload onFilesAdd={onFilesAdd} />);
    const zone = container.querySelector('[class*="dropzone"]')!;
    fireEvent.dragEnter(zone, { dataTransfer: { files: [] } });
    expect(zone.className).toMatch(/dragging/);
    fireEvent.drop(zone, { dataTransfer: { files: [pdf("solto.pdf")] } });
    expect(zone.className).not.toMatch(/dragging/);
    expect(onFilesAdd).toHaveBeenCalledWith([expect.objectContaining({ name: "solto.pdf" })]);
  });

  it("lists files with status, preview, remove and retry", async () => {
    const user = userEvent.setup();
    const onRemove = vi.fn();
    const onPreview = vi.fn();
    const onRetry = vi.fn();
    render(
      <FileUpload
        onFilesAdd={() => {}}
        onRemove={onRemove}
        onPreview={onPreview}
        onRetry={onRetry}
        files={[
          { key: 1, name: "termo-assinado.pdf", size: 820 * 1024, meta: "820 KB · agora" },
          { key: 2, name: "chaves-lote-01.xlsx", status: "uploading", progress: 64 },
          { key: 3, name: "identidade.png", status: "error", error: "Falha na conexão" },
        ]}
      />,
    );
    expect(screen.getByText("820 KB · agora")).toBeInTheDocument();
    expect(screen.getByText("Enviando… 64%")).toBeInTheDocument();
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "64");
    expect(screen.getByText("Falha na conexão")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Visualizar termo-assinado.pdf" }));
    expect(onPreview).toHaveBeenCalledWith(expect.objectContaining({ key: 1 }));
    await user.click(screen.getByRole("button", { name: "Remover chaves-lote-01.xlsx" }));
    expect(onRemove).toHaveBeenCalledWith(expect.objectContaining({ key: 2 }));
    await user.click(screen.getByRole("button", { name: "Enviar identidade.png de novo" }));
    expect(onRetry).toHaveBeenCalledWith(expect.objectContaining({ key: 3 }));
  });

  it("disables adding when the limit is reached and offers a button variant", () => {
    render(<FileUpload variant="button" multiple={false} maxFiles={1} onFilesAdd={() => {}} files={[{ key: 1, name: "a.pdf" }]} />);
    expect(screen.getByRole("button", { name: "Anexar arquivo" })).toBeDisabled();
  });
});
