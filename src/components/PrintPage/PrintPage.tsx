import { forwardRef, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type HTMLAttributes, type ReactNode } from "react";
import { mergeRefs } from "../internal/mergeRefs";
import style from "./PrintPage.module.css";

export type PrintPageOrientation = "portrait" | "landscape";

export interface PrintPageProps extends HTMLAttributes<HTMLDivElement> {
  header?: ReactNode;
  footer?: ReactNode;
  orientation?: PrintPageOrientation;
  margin?: string;
  preview?: boolean;
  isolate?: boolean;
  theme?: string;
  children?: ReactNode;
}

function detectTheme(element: HTMLElement | null) {
  const owner = element?.parentElement?.closest("[data-pgm-theme]");
  return owner?.getAttribute("data-pgm-theme") ?? document.documentElement.getAttribute("data-pgm-theme") ?? undefined;
}

export const PrintPage = forwardRef<HTMLDivElement, PrintPageProps>(function PrintPage(props, forwardedRef) {
  const {
    header,
    footer,
    orientation = "portrait",
    margin = "15mm",
    preview = true,
    isolate = true,
    theme: themeProp,
    className,
    style: inline,
    children,
    ...rest
  } = props;
  const own = useRef<HTMLDivElement>(null);
  const setRef = useMemo(() => mergeRefs(own, forwardedRef), [forwardedRef]);
  const [detected, setDetected] = useState<string | undefined>(undefined);

  useLayoutEffect(() => {
    if (!themeProp) setDetected(detectTheme(own.current));
  }, [themeProp]);

  const theme = themeProp ?? detected;
  const css = { ...inline, "--pgm-print-page-margin": margin } as CSSProperties;

  return (
    <div
      {...rest}
      ref={setRef}
      data-pgm-theme={theme}
      data-pgm-mode="light"
      data-pgm-print-page=""
      style={css}
      className={[
        style.page,
        orientation === "landscape" ? style.landscape : undefined,
        preview ? style.preview : undefined,
        isolate ? style.isolate : undefined,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <style>{`@page { size: A4 ${orientation}; margin: ${margin}; }`}</style>
      <table className={style.frame} role="presentation">
        {header && (
          <thead>
            <tr>
              <td className={style.header}>{header}</td>
            </tr>
          </thead>
        )}
        {footer && (
          <tfoot>
            <tr>
              <td className={style.footer}>{footer}</td>
            </tr>
          </tfoot>
        )}
        <tbody>
          <tr>
            <td className={style.body}>{children}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
});

export interface PrintSectionProps extends HTMLAttributes<HTMLDivElement> {
  avoidBreak?: boolean;
  breakBefore?: boolean;
  children?: ReactNode;
}

export const PrintSection = forwardRef<HTMLDivElement, PrintSectionProps>(function PrintSection(props, ref) {
  const { avoidBreak = true, breakBefore = false, className, children, ...rest } = props;
  return (
    <div
      {...rest}
      ref={ref}
      className={[style.section, avoidBreak ? style.avoid : undefined, breakBefore ? style.breakBefore : undefined, className].filter(Boolean).join(" ")}
    >
      {children}
    </div>
  );
});

export const PrintPageBreak = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(function PrintPageBreak({ className, ...rest }, ref) {
  return <div aria-hidden="true" {...rest} ref={ref} className={[style.pageBreak, className].filter(Boolean).join(" ")} />;
});

export const printOnlyClassName = style.printOnly;
export const screenOnlyClassName = style.screenOnly;
