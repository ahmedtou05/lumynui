import { jsx, jsxs, Fragment } from 'react/jsx-runtime';
import * as React from 'react';
export { T as Toaster, t as toast } from './toaster-client-BuHDgK7N.mjs';

function cn(...classes) {
    return classes.filter(Boolean).join(' ');
}
const variants = {
    primary: 'lumyn-btn-primary',
    secondary: 'lumyn-btn-secondary',
    outline: 'lumyn-btn-outline',
    ghost: 'lumyn-btn-ghost',
    destructive: 'lumyn-btn-destructive',
    link: 'lumyn-btn-link'
};
const sizes = {
    xs: 'lumyn-btn-xs',
    sm: 'lumyn-btn-sm',
    md: 'lumyn-btn-md',
    lg: 'lumyn-btn-lg',
    icon: 'lumyn-btn-icon'
};
const Spinner = ()=>/*#__PURE__*/ jsxs("svg", {
        className: "lumyn-spinner",
        xmlns: "http://www.w3.org/2000/svg",
        fill: "none",
        viewBox: "0 0 24 24",
        "aria-hidden": "true",
        children: [
            /*#__PURE__*/ jsx("circle", {
                className: "lumyn-spinner-track",
                cx: "12",
                cy: "12",
                r: "10",
                stroke: "currentColor",
                strokeWidth: "4"
            }),
            /*#__PURE__*/ jsx("path", {
                className: "lumyn-spinner-fill",
                fill: "currentColor",
                d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            })
        ]
    });
const Button = /*#__PURE__*/ React.forwardRef(({ className, variant = 'primary', size = 'md', isLoading = false, leftIcon, rightIcon, disabled, children, ...props }, ref)=>{
    return /*#__PURE__*/ jsx("button", {
        ref: ref,
        disabled: disabled || isLoading,
        "data-variant": variant,
        "data-size": size,
        "data-loading": isLoading || undefined,
        className: cn('lumyn-btn', variants[variant], sizes[size], className),
        ...props,
        children: isLoading ? /*#__PURE__*/ jsxs(Fragment, {
            children: [
                /*#__PURE__*/ jsx(Spinner, {}),
                children && /*#__PURE__*/ jsx("span", {
                    children: children
                })
            ]
        }) : /*#__PURE__*/ jsxs(Fragment, {
            children: [
                leftIcon && /*#__PURE__*/ jsx("span", {
                    className: "lumyn-btn-icon-left",
                    children: leftIcon
                }),
                children,
                rightIcon && /*#__PURE__*/ jsx("span", {
                    className: "lumyn-btn-icon-right",
                    children: rightIcon
                })
            ]
        })
    });
});
Button.displayName = 'Button';

export { Button };
