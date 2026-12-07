import {
  Children,
  cloneElement,
  forwardRef,
  isValidElement,
  useCallback,
  useEffect,
  useRef,
  useState,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactElement,
  type CSSProperties,
  type ReactNode,
} from "react";
import { IconButton } from "../IconButton";
import { useStableId } from "../internal/useStableId";
import style from "./Carousel.module.css";

export interface CarouselProps extends Omit<HTMLAttributes<HTMLElement>, "children"> {
  label: string;
  children: ReactNode;
  itemWidth?: string;
  gap?: string;
  index?: number;
  onIndexChange?(index: number): void;
  showControls?: boolean;
  showIndicator?: boolean;
  previousLabel?: string;
  nextLabel?: string;
  formatSlideLabel?(position: number, total: number): string;
  formatIndicatorLabel?(position: number, total: number): string;
}

export interface CarouselItemProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
}

interface InjectedProps {
  "aria-label"?: string;
  "data-index"?: number;
}

export const CarouselItem = forwardRef<HTMLDivElement, CarouselItemProps & InjectedProps>(function CarouselItem(props, ref) {
  const { className, children, ...rest } = props;
  return (
    <div role="group" aria-roledescription="slide" {...rest} ref={ref} className={[style.item, className].filter(Boolean).join(" ")}>
      {children}
    </div>
  );
});

const defaultSlide = (position: number, total: number) => `${position} de ${total}`;
const defaultIndicator = (position: number, total: number) => `Ir para ${position} de ${total}`;

export const Carousel = forwardRef<HTMLElement, CarouselProps>(function Carousel(props, ref) {
  const {
    label,
    children,
    itemWidth = "100%",
    gap = "var(--pgm-sys-space-100)",
    index: controlled,
    onIndexChange,
    showControls = true,
    showIndicator = true,
    previousLabel = "Anterior",
    nextLabel = "Próximo",
    formatSlideLabel = defaultSlide,
    formatIndicatorLabel = defaultIndicator,
    className,
    style: inline,
    onKeyDown,
    ...rest
  } = props;
  const id = useStableId();
  const track = useRef<HTMLDivElement>(null);
  const slides = Children.toArray(children).filter(isValidElement) as ReactElement<CarouselItemProps & InjectedProps>[];
  const total = slides.length;
  const [internal, setInternal] = useState(0);
  const current = Math.min(Math.max(0, controlled ?? internal), Math.max(0, total - 1));
  const programmatic = useRef(false);

  const scrollTo = useCallback((target: number, smooth = true) => {
    const node = track.current;
    const slide = node?.children[target] as HTMLElement | undefined;
    if (!node || !slide) return;
    programmatic.current = true;
    const left = slide.offsetLeft - node.offsetLeft;
    if (typeof node.scrollTo === "function") node.scrollTo({ left, behavior: smooth ? "smooth" : "auto" });
    else node.scrollLeft = left;
    window.setTimeout(() => {
      programmatic.current = false;
    }, 400);
  }, []);

  const go = (target: number) => {
    const next = Math.min(Math.max(0, target), total - 1);
    if (controlled === undefined) setInternal(next);
    onIndexChange?.(next);
    scrollTo(next);
  };

  useEffect(() => {
    if (controlled !== undefined) scrollTo(controlled);
  }, [controlled, scrollTo]);

  useEffect(() => {
    const node = track.current;
    if (!node) return;
    Array.from(node.children).forEach((child, position) => {
      if (position === current) child.removeAttribute("inert");
      else child.setAttribute("inert", "");
    });
  }, [current, total]);

  const onScroll = () => {
    const node = track.current;
    if (!node || programmatic.current) return;
    const items = Array.from(node.children) as HTMLElement[];
    let nearest = 0;
    let distance = Infinity;
    items.forEach((item, position) => {
      const gapToStart = Math.abs(item.offsetLeft - node.offsetLeft - node.scrollLeft);
      if (gapToStart < distance) {
        distance = gapToStart;
        nearest = position;
      }
    });
    if (nearest !== current) {
      if (controlled === undefined) setInternal(nearest);
      onIndexChange?.(nearest);
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      go(current + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(current - 1);
    }
  };

  const css = { ...inline, "--pgm-carousel-item-width": itemWidth, "--pgm-carousel-gap": gap } as CSSProperties;

  return (
    <section
      {...rest}
      ref={ref}
      aria-roledescription="carousel"
      aria-label={label}
      style={css}
      className={[style.carousel, className].filter(Boolean).join(" ")}
      onKeyDown={handleKeyDown}
    >
      <div ref={track} id={`${id}-track`} className={style.track} tabIndex={0} aria-live="polite" onScroll={onScroll}>
        {slides.map((slide, position) =>
          cloneElement(slide, {
            key: slide.key ?? position,
            "aria-label": slide.props["aria-label"] ?? formatSlideLabel(position + 1, total),
            "aria-hidden": position === current ? undefined : true,
          } as Partial<CarouselItemProps & InjectedProps>),
        )}
      </div>
      {total > 1 && (showControls || showIndicator) && (
        <div className={style.controls}>
          {showControls && (
            <IconButton
              size="small"
              variant="tonal"
              label={previousLabel}
              aria-controls={`${id}-track`}
              disabled={current === 0}
              icon={<span className="material-symbols-rounded">chevron_left</span>}
              onClick={() => go(current - 1)}
            />
          )}
          {showIndicator && (
            <div className={style.indicator}>
              {slides.map((slide, position) => (
                <button
                  key={slide.key ?? position}
                  type="button"
                  className={[style.dot, position === current ? style.dotActive : undefined].filter(Boolean).join(" ")}
                  aria-label={formatIndicatorLabel(position + 1, total)}
                  aria-current={position === current ? "true" : undefined}
                  aria-controls={`${id}-track`}
                  onClick={() => go(position)}
                />
              ))}
            </div>
          )}
          {showControls && (
            <IconButton
              size="small"
              variant="tonal"
              label={nextLabel}
              aria-controls={`${id}-track`}
              disabled={current === total - 1}
              icon={<span className="material-symbols-rounded">chevron_right</span>}
              onClick={() => go(current + 1)}
            />
          )}
        </div>
      )}
    </section>
  );
});
