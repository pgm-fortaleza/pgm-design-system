import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import style from "./EmptyState.module.css";

export interface EmptyStateProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  icon?: string;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
}

export const EmptyState = forwardRef<HTMLDivElement, EmptyStateProps>(function EmptyState(props, ref) {
  const { icon, title, description, action, className, ...rest } = props;

  return (
    <div {...rest} ref={ref} className={[style.emptyState, className].filter(Boolean).join(" ")}>
      {icon && (
        <span aria-hidden="true" className={`material-symbols-rounded ${style.icon}`}>
          {icon}
        </span>
      )}
      <p className={style.title}>{title}</p>
      {description && <p className={style.description}>{description}</p>}
      {action && <div className={style.action}>{action}</div>}
    </div>
  );
});
