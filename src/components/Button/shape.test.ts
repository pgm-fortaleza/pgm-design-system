import { describe, expect, it } from "vitest";
import button from "./Button.module.css?raw";
import iconButton from "../IconButton/IconButton.module.css?raw";

const sheets = { Button: button, IconButton: iconButton };

describe.each(Object.entries(sheets))("%s shape morph", (_name, css) => {
  it("animates the corner radius", () => {
    expect(css).toMatch(/transition:[^;]*border-radius/);
  });

  it("does not morph from the 9999px full corner", () => {
    expect(css).not.toContain("--pgm-sys-shape-corner-full");
  });

  it("rounds the shape with half of its own size", () => {
    expect(css).toMatch(/--_round-radius:\s*calc\([^;]*\/ 2\)/);
  });
});
