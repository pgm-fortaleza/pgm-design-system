import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import style from "./Stepper.module.css";

export type StepperOrientation = "horizontal" | "vertical";
export type StepState = "complete" | "current" | "upcoming" | "error";

export interface StepperStep {
  key?: string;
  label: ReactNode;
  supportingText?: ReactNode;
  optional?: boolean;
  error?: boolean;
  disabled?: boolean;
}

export interface StepperStateLabels {
  complete?: string;
  current?: string;
  error?: string;
  optional?: string;
}

export interface StepperProps extends Omit<HTMLAttributes<HTMLElement>, "children"> {
  steps: ReadonlyArray<StepperStep>;
  active: number;
  onStepClick?(index: number): void;
  orientation?: StepperOrientation;
  label?: string;
  stateLabels?: StepperStateLabels;
  formatProgress?(current: number, total: number): string;
}

const defaultProgress = (current: number, total: number) => `Etapa ${current} de ${total}`;

export const Stepper = forwardRef<HTMLElement, StepperProps>(function Stepper(props, ref) {
  const {
    steps,
    active,
    onStepClick,
    orientation = "horizontal",
    label = "Etapas",
    stateLabels = {},
    formatProgress = defaultProgress,
    className,
    ...rest
  } = props;
  const labels = {
    complete: stateLabels.complete ?? "concluída",
    current: stateLabels.current ?? "atual",
    error: stateLabels.error ?? "com erro",
    optional: stateLabels.optional ?? "Opcional",
  };
  const current = Math.min(Math.max(0, active), steps.length - 1);

  return (
    <nav
      {...rest}
      ref={ref}
      aria-label={label}
      className={[style.stepper, orientation === "vertical" ? style.vertical : style.horizontal, className].filter(Boolean).join(" ")}
    >
      <p className={style.progress} aria-hidden="true">
        {formatProgress(current + 1, steps.length)}
      </p>
      <ol className={style.list}>
        {steps.map((step, index) => {
          const state: StepState = step.error ? "error" : index < current ? "complete" : index === current ? "current" : "upcoming";
          const clickable = Boolean(onStepClick) && !step.disabled && index !== current && (index < current || step.error);
          const hidden = state === "complete" ? labels.complete : state === "current" ? labels.current : state === "error" ? labels.error : undefined;
          const content = (
            <>
              <span className={style.marker} aria-hidden="true">
                {state === "complete" ? (
                  <span className="material-symbols-rounded">check</span>
                ) : state === "error" ? (
                  <span className="material-symbols-rounded">priority_high</span>
                ) : (
                  index + 1
                )}
              </span>
              <span className={style.text}>
                <span className={style.label}>
                  {step.label}
                  {hidden && <span className={style.visuallyHidden}> ({hidden})</span>}
                </span>
                {(step.supportingText || step.optional) && (
                  <span className={style.supporting}>{step.supportingText ?? labels.optional}</span>
                )}
              </span>
            </>
          );
          return (
            <li
              key={step.key ?? index}
              className={[style.step, style[state], step.disabled ? style.disabled : undefined].filter(Boolean).join(" ")}
              aria-current={state === "current" || (step.error && index === current) ? "step" : undefined}
            >
              {clickable ? (
                <button type="button" className={style.button} onClick={() => onStepClick?.(index)}>
                  {content}
                </button>
              ) : (
                <span className={style.button}>{content}</span>
              )}
              {index < steps.length - 1 && <span className={style.connector} aria-hidden="true" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
});
