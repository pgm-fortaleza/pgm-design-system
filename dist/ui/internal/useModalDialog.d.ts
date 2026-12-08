import { type MouseEvent, type SyntheticEvent, type TouchEvent } from "react";
export declare const CLOSING_ATTRIBUTE = "data-closing";
export declare function isModalOpen(dialog: HTMLDialogElement): boolean;
export declare function closeModal(dialog: HTMLDialogElement): void;
export declare function openModal(dialog: HTMLDialogElement): void;
export declare function useModalDialog(open: boolean, onClose: () => void, dismissible?: boolean): {
    ref: import("react").RefObject<HTMLDialogElement>;
    onCancel: (event: SyntheticEvent<HTMLDialogElement>) => void;
    onMouseDown: (event: MouseEvent<HTMLDialogElement>) => void;
    onClick: (event: MouseEvent<HTMLDialogElement>) => void;
};
export declare function useSwipeToClose(axis: "x" | "y", direction: -1 | 1, onClose: () => void, threshold?: number): {
    onTouchStart: (event: TouchEvent) => void;
    onTouchMove: (event: TouchEvent) => void;
    onTouchEnd: () => void;
};
