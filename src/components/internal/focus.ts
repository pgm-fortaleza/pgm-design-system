export function normalize(text: string) {
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

export function visibleText(node: Node): string {
  if (node.nodeType === Node.TEXT_NODE) return node.textContent ?? "";
  if (node instanceof Element && node.getAttribute("aria-hidden") === "true") return "";
  return Array.from(node.childNodes).map(visibleText).join("");
}

export function moveFocus(items: HTMLElement[], current: Element | null, key: string) {
  if (items.length === 0) return null;
  const index = items.indexOf(current as HTMLElement);
  let next = index;

  if (key === "ArrowDown" || key === "ArrowRight") next = index < 0 ? 0 : (index + 1) % items.length;
  else if (key === "ArrowUp" || key === "ArrowLeft") next = index < 0 ? items.length - 1 : (index - 1 + items.length) % items.length;
  else if (key === "Home") next = 0;
  else if (key === "End") next = items.length - 1;
  else return null;

  items[next].focus();
  return items[next];
}

export function typeahead(items: HTMLElement[], current: Element | null, char: string) {
  const index = items.indexOf(current as HTMLElement);
  const wanted = normalize(char);
  const ordered = [...items.slice(index + 1), ...items.slice(0, index + 1)];
  const match = ordered.find((item) => normalize(visibleText(item)).trim().startsWith(wanted));
  match?.focus();
  return match ?? null;
}
