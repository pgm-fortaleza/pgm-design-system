import { forwardRef, type HTMLAttributes, type ReactNode, type Ref } from "react";
import { Card, type CardPadding, type CardVariant } from "../Card";
import { Skeleton } from "../Skeleton";
import style from "./MetricCard.module.css";

export type MetricTrend = "up" | "down" | "neutral";
export type MetricSentiment = "positive" | "negative" | "neutral";
export type MetricCardSize = "medium" | "small";

export interface MetricTrendLabels {
  up?: string;
  down?: string;
  neutral?: string;
}

export interface MetricCardProps extends Omit<HTMLAttributes<HTMLDivElement>, "children" | "onClick"> {
  label: ReactNode;
  value: ReactNode;
  delta?: ReactNode;
  trend?: MetricTrend;
  sentiment?: MetricSentiment;
  trendLabels?: MetricTrendLabels;
  supportingText?: ReactNode;
  icon?: ReactNode;
  action?: ReactNode;
  size?: MetricCardSize;
  variant?: CardVariant;
  padding?: CardPadding;
  loading?: boolean;
  children?: ReactNode;
}

const ICONS: Record<MetricTrend, string> = { up: "trending_up", down: "trending_down", neutral: "trending_flat" };

const sentiments: Record<MetricSentiment, string> = {
  positive: style.positive,
  negative: style.negative,
  neutral: style.neutral,
};

function inferTrend(delta: ReactNode): MetricTrend {
  if (typeof delta !== "string" && typeof delta !== "number") return "neutral";
  const text = String(delta).trim();
  if (/^[-−–]/.test(text)) return "down";
  if (/^\+/.test(text) || (typeof delta === "number" && delta > 0)) return "up";
  return "neutral";
}

export const MetricCard = forwardRef<HTMLDivElement, MetricCardProps>(function MetricCard(props, ref) {
  const {
    label,
    value,
    delta,
    trend: trendProp,
    sentiment: sentimentProp,
    trendLabels = {},
    supportingText,
    icon,
    action,
    size = "medium",
    variant = "outlined",
    padding = "normal",
    loading = false,
    className,
    children,
    ...rest
  } = props;
  const trend = trendProp ?? inferTrend(delta);
  const sentiment = sentimentProp ?? (trend === "up" ? "positive" : trend === "down" ? "negative" : "neutral");
  const trendLabel = { up: trendLabels.up ?? "Alta", down: trendLabels.down ?? "Queda", neutral: trendLabels.neutral ?? "Estável" }[trend];
  const showDelta = delta !== undefined && delta !== null && delta !== false && delta !== "";

  return (
    <Card
      {...rest}
      ref={ref as Ref<HTMLElement>}
      variant={variant}
      padding={padding}
      aria-busy={loading || undefined}
      className={[style.metric, size === "small" ? style.small : undefined, className].filter(Boolean).join(" ")}
    >
      <div className={style.head}>
        {icon && (
          <span className={style.icon} aria-hidden="true">
            {typeof icon === "string" ? <span className="material-symbols-rounded">{icon}</span> : icon}
          </span>
        )}
        <span className={style.label}>{label}</span>
        {action && <span className={style.action}>{action}</span>}
      </div>
      <span className={style.value}>{loading ? <Skeleton width="60%" className={style.skeleton} /> : value}</span>
      {showDelta && !loading && (
        <span className={[style.delta, sentiments[sentiment]].join(" ")}>
          <span className={`material-symbols-rounded ${style.trendIcon}`} aria-hidden="true">
            {ICONS[trend]}
          </span>
          <span className={style.visuallyHidden}>{trendLabel}: </span>
          {delta}
        </span>
      )}
      {supportingText && (loading ? <Skeleton width="80%" /> : <span className={style.supporting}>{supportingText}</span>)}
      {children && <div className={style.content}>{children}</div>}
    </Card>
  );
});
