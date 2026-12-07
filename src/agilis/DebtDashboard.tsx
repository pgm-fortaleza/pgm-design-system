import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import style from "./agilis.module.css";

export interface DebtDashboardGridProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export const DebtDashboardGrid = forwardRef<HTMLDivElement, DebtDashboardGridProps>(function DebtDashboardGrid({ className, ...rest }, ref) {
  return <div {...rest} ref={ref} className={[style.grid, className].filter(Boolean).join(" ")} />;
});
