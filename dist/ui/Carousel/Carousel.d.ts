import { type HTMLAttributes, type ReactNode } from "react";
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
export declare const CarouselItem: import("react").ForwardRefExoticComponent<CarouselItemProps & InjectedProps & import("react").RefAttributes<HTMLDivElement>>;
export declare const Carousel: import("react").ForwardRefExoticComponent<CarouselProps & import("react").RefAttributes<HTMLElement>>;
export {};
