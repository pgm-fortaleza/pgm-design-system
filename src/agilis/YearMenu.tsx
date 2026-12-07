import { useRef, useState } from "react";
import { Chip, Menu, MenuItem } from "@pgm/design-system/ui";

export interface YearMenuProps {
  value: number;
  years: ReadonlyArray<number>;
  onChange(year: number): void;
  label: string;
  disabled?: boolean;
}

export function YearMenu({ value, years, onChange, label, disabled }: YearMenuProps) {
  const anchor = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  return (
    <>
      <Chip
        ref={anchor}
        variant="filter"
        menu
        selected={open}
        disabled={disabled}
        aria-label={`${label}: ${value}`}
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
      >
        {String(value)}
      </Chip>
      <Menu open={open} onClose={() => setOpen(false)} anchor={anchor} label={label}>
        {years.map((year) => (
          <MenuItem key={year} type="radio" checked={year === value} onSelect={() => onChange(year)}>
            {String(year)}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
}
