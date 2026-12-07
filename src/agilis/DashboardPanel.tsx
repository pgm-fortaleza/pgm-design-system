import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { Card, CardHeader, IconButton, RichTooltip } from "@pgm/design-system/ui";
import style from "./agilis.module.css";

export interface DashboardPanelProps extends Omit<HTMLAttributes<HTMLDivElement>, "title" | "onClick"> {
  title: ReactNode;
  subtitle?: ReactNode;
  info?: ReactNode;
  infoLabel?: string;
  actions?: ReactNode;
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  children?: ReactNode;
}

export const DashboardPanel = forwardRef<HTMLElement, DashboardPanelProps>(function DashboardPanel(props, ref) {
  const { title, subtitle, info, infoLabel, actions, headingLevel = 3, className, children, ...rest } = props;
  const help = info ? (
    <RichTooltip title={typeof title === "string" ? title : undefined} text={info} placement="bottom-end">
      <IconButton
        size="small"
        icon={<span className="material-symbols-rounded">info</span>}
        label={infoLabel ?? (typeof title === "string" ? `Sobre ${title.toLowerCase()}` : "Mais informações")}
      />
    </RichTooltip>
  ) : null;

  return (
    <Card {...rest} ref={ref} className={[style.panel, className].filter(Boolean).join(" ")}>
      <CardHeader
        title={title}
        subtitle={subtitle}
        headingLevel={headingLevel}
        actions={
          help || actions ? (
            <span className={style.headerActions}>
              {actions}
              {help}
            </span>
          ) : undefined
        }
      />
      <div className={style.body}>{children}</div>
    </Card>
  );
});
