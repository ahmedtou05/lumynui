import type { ReactNode, CSSProperties } from "react";

export type ButtonVariant =
    | 'primary'
    | 'secondary'
    | 'outline'
    | 'ghost'
    | 'destructive'
    | 'link';

export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'icon';

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant;
    size?: ButtonSize;
    isLoading?: boolean;
    leftIcon?: ReactNode;
    rightIcon?: ReactNode;
}

export type ToastType =
    | 'default'
    | 'success'
    | 'error'
    | 'warning'
    |'info'
    |'loading';

export type ToastPosition =
    | 'top-left'
    | 'top-centet'
    | 'top-right'
    | 'bottom-left'
    | 'bottom-center'
    | 'bottom-right';

export interface ToastProps {
    id: string | number;
    title?: ReactNode;
    description?: ReactNode;
    type?: ToastType;
    duration?: number;
    dismissible?: boolean;
    action?: {
        label: string;
        onClick: () => void;
    };
    onDismiss?: (id: string | number) => void;
    style?: CSSProperties;
    className?: string;
}

export interface ToasterProps {
    position?: ToastPosition;
    duration?: number;
    visibleToasts?: number;
    closeButton?: boolean;
    richColors?: boolean;
    expand?: boolean;
    gap?: number;
    offset?: string | number;
    theme?: 'light' | 'dark' | 'system';
    className?: string;
    style?: CSSProperties;
}