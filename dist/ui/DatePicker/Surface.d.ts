import type { ReactNode, RefObject } from "react";
export interface SurfaceProps {
    open: boolean;
    modal: boolean;
    anchor: RefObject<HTMLElement | null>;
    title: string;
    onClose(restoreFocus: boolean): void;
    actions?: ReactNode;
    children: ReactNode;
}
export declare function isCoarsePointer(): boolean;
export declare function Surface(props: SurfaceProps): import("react").JSX.Element | null;
