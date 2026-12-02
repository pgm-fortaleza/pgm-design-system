import { forwardRef } from "react";
import { Chip, type ChipProps } from "../Chip";

export interface PillProps extends Omit<ChipProps, "variant" | "selected" | "onSelectedChange" | "onRemove" | "removeLabel" | "menu"> {
  selected: boolean;
  onChange(selected: boolean): void;
}

export const Pill = forwardRef<HTMLButtonElement, PillProps>(function Pill({ selected, onChange, ...rest }, ref) {
  return <Chip {...rest} ref={ref} variant="filter" selected={selected} onSelectedChange={onChange} />;
});
