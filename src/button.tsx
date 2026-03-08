'use client'

import * as React from 'react';
import type { ButtonProps } from './types';

function cn(...classes: (string | undefined | false | null)[]) {
    return classes.filter(Boolean).join(' ');
}

const variants: Record<string, string> = {
    primary: 'lumyn-btn-primary',
    secondary: 'lumyn-btn-secondary',
    outline: 'lumyn-btn-outline',
    ghost: 'lumyn-btn-ghost',
    destructive: 'lumyn-btn-destructive',
    link: 'lumyn-btn-link',
};

const sizes: Record<string, string> = {
    xs: 'lumyn-btn-xs',
    sm: 'lumyn-btn-sm',
    md: 'lumyn-btn-md',
    lg: 'lumyn-btn-lg',
    icon: 'lumyn-btn-icon',
};

const Spinner = () => (
    <svg
        className="lumyn-spinner"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        aria-hidden="true"
    >
        <circle
            className="lumyn-spinner-track"
            cx="12" cy="12" r="10"
            stroke="currentColor"
            strokeWidth="4"
        />
        <path
            className="lumyn-spinner-fill"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
        />
    </svg>
);

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    (
        {
            className,
            variant = 'primary',
            size = 'md',
            isLoading = false,
            leftIcon,
            rightIcon,
            disabled,
            children,
            ...props
        },
        ref
    ) => {
        return (
            <button
                ref={ref}
                disabled={disabled || isLoading}
                data-variant={variant}
                data-size={size}
                data-loading={isLoading || undefined}
                className={cn('lumyn-btn', variants[variant], sizes[size], className)}
                {...props}
            >
                {isLoading ? (
                    <>
                        <Spinner />
                        {children && <span>{children}</span>}
                    </>
                ) : (
                    <>
                        {leftIcon && <span className="lumyn-btn-icon-left">{leftIcon}</span>}
                        {children}
                        {rightIcon && <span className="lumyn-btn-icon-right">{rightIcon}</span>}
                    </>
                )}
            </button>
        );
    }
)

Button.displayName = 'Button';

export { Button };