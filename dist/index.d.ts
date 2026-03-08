import * as React$1 from 'react';
import { ReactNode, CSSProperties } from 'react';
import * as react_jsx_runtime from 'react/jsx-runtime';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive' | 'link';
type ButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'icon';
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant;
    size?: ButtonSize;
    isLoading?: boolean;
    leftIcon?: ReactNode;
    rightIcon?: ReactNode;
}
type ToastType = 'default' | 'success' | 'error' | 'warning' | 'info' | 'loading';
type ToastPosition = 'top-left' | 'top-centet' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right';
interface ToastProps {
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
interface ToasterProps {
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

declare const Button: React$1.ForwardRefExoticComponent<ButtonProps & React$1.RefAttributes<HTMLButtonElement>>;

declare function Toaster({ position, visibleToasts, className, style, }: ToasterProps): react_jsx_runtime.JSX.Element;

type ToastOptions = Partial<Pick<ToastProps, 'id'>> & Omit<ToastProps, 'id'>;
declare function dismissToast(id?: string | number): void;
declare const toast: ((title: React.ReactNode, options?: ToastOptions) => string | number) & {
    success: (title: React.ReactNode, options?: ToastOptions) => string | number;
    error: (title: React.ReactNode, options?: ToastOptions) => string | number;
    warning: (title: React.ReactNode, options?: ToastOptions) => string | number;
    info: (title: React.ReactNode, options?: ToastOptions) => string | number;
    loading: (title: React.ReactNode, options?: ToastOptions) => string | number;
    dismiss: typeof dismissToast;
    promise<T>(promise: Promise<T>, options: {
        loading: string;
        success: string | ((data: T) => string);
        error: string | ((err: unknown) => string);
    }): string | number;
};

export { Button, Toaster, toast };
export type { ButtonProps, ButtonSize, ButtonVariant, ToastPosition, ToastProps, ToastType, ToasterProps };
