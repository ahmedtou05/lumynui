'use client';
var jsxRuntime = require('react/jsx-runtime');
var React = require('react');

function _interopNamespace(e) {
    if (e && e.__esModule) return e;
    var n = Object.create(null);
    if (e) {
        Object.keys(e).forEach(function (k) {
            if (k !== 'default') {
                var d = Object.getOwnPropertyDescriptor(e, k);
                Object.defineProperty(n, k, d.get ? d : {
                    enumerable: true,
                    get: function () { return e[k]; }
                });
            }
        });
    }
    n.default = e;
    return n;
}

var React__namespace = /*#__PURE__*/_interopNamespace(React);

let toasts = [];
let subscribers = [];
let idCounter = 0;
function emit() {
    subscribers.forEach((fn)=>fn([
            ...toasts
        ]));
}
function addToast(options) {
    const id = options.id ?? ++idCounter;
    const toast = {
        duration: 4000,
        dismissible: true,
        ...options,
        id
    };
    const existing = toasts.findIndex((t)=>t.id === id);
    if (existing !== -1) {
        toasts[existing] = {
            ...toasts[existing],
            ...toast
        };
    } else {
        toasts = [
            toast,
            ...toasts
        ];
    }
    emit();
    return id;
}
function dismissToast(id) {
    if (id === undefined) {
        toasts = [];
    } else {
        toasts = toasts.filter((t)=>t.id !== id);
    }
    emit();
}
function subscribe(fn) {
    subscribers.push(fn);
    return ()=>{
        subscribers = subscribers.filter((s)=>s !== fn);
    };
}
function createToastFn(type) {
    return (title, options)=>addToast({
            ...options,
            title,
            type
        });
}
const toast = Object.assign((title, options)=>addToast({
        ...options,
        title,
        type: 'default'
    }), {
    success: createToastFn('success'),
    error: createToastFn('error'),
    warning: createToastFn('warning'),
    info: createToastFn('info'),
    loading: createToastFn('loading'),
    dismiss: dismissToast,
    promise (promise, options) {
        const id = addToast({
            title: options.loading,
            type: 'loading'
        });
        promise.then((data)=>{
            const msg = typeof options.success === 'function' ? options.success(data) : options.success;
            addToast({
                id,
                title: msg,
                type: 'success'
            });
        }).catch((err)=>{
            const msg = typeof options.error === 'function' ? options.error(err) : options.error;
            addToast({
                id,
                title: msg,
                type: 'error'
            });
        });
        return id;
    }
});

function cn(...classes) {
    return classes.filter(Boolean).join(' ');
}
// ── Single Toast ──────────────────────────────────────────────
function Toast({ toast }) {
    const [visible, setVisible] = React__namespace.useState(true);
    React__namespace.useEffect(()=>{
        if (!toast.duration || toast.type === 'loading') return;
        const timer = setTimeout(()=>{
            setVisible(false);
            setTimeout(()=>dismissToast(toast.id), 300); // wait for exit animation
        }, toast.duration);
        return ()=>clearTimeout(timer);
    }, [
        toast.id,
        toast.duration,
        toast.type
    ]);
    const handleDismiss = ()=>{
        setVisible(false);
        setTimeout(()=>{
            dismissToast(toast.id);
            toast.onDismiss?.(toast.id);
        }, 300);
    };
    return /*#__PURE__*/ jsxRuntime.jsxs("li", {
        "data-type": toast.type,
        "data-visible": visible,
        className: cn('lumyn-toast', toast.className),
        style: toast.style,
        role: toast.type === 'error' ? 'alert' : 'status',
        "aria-live": toast.type === 'error' ? 'assertive' : 'polite',
        children: [
            /*#__PURE__*/ jsxRuntime.jsxs("div", {
                className: "lumyn-toast-icon",
                "aria-hidden": "true",
                children: [
                    toast.type === 'success' && /*#__PURE__*/ jsxRuntime.jsx(SuccessIcon, {}),
                    toast.type === 'error' && /*#__PURE__*/ jsxRuntime.jsx(ErrorIcon, {}),
                    toast.type === 'warning' && /*#__PURE__*/ jsxRuntime.jsx(WarningIcon, {}),
                    toast.type === 'info' && /*#__PURE__*/ jsxRuntime.jsx(InfoIcon, {}),
                    toast.type === 'loading' && /*#__PURE__*/ jsxRuntime.jsx(LoadingIcon, {})
                ]
            }),
            /*#__PURE__*/ jsxRuntime.jsxs("div", {
                className: "lumyn-toast-content",
                children: [
                    toast.title && /*#__PURE__*/ jsxRuntime.jsx("p", {
                        className: "lumyn-toast-title",
                        children: toast.title
                    }),
                    toast.description && /*#__PURE__*/ jsxRuntime.jsx("p", {
                        className: "lumyn-toast-description",
                        children: toast.description
                    })
                ]
            }),
            toast.action && /*#__PURE__*/ jsxRuntime.jsx("button", {
                className: "lumyn-toast-action",
                onClick: toast.action.onClick,
                children: toast.action.label
            }),
            toast.dismissible && /*#__PURE__*/ jsxRuntime.jsx("button", {
                className: "lumyn-toast-close",
                onClick: handleDismiss,
                "aria-label": "Dismiss notification",
                children: /*#__PURE__*/ jsxRuntime.jsx(CloseIcon, {})
            })
        ]
    });
}
// ── Toaster (the container) ───────────────────────────────────
function Toaster({ position = 'bottom-right', visibleToasts = 3, className, style }) {
    const [toasts, setToasts] = React__namespace.useState([]);
    React__namespace.useEffect(()=>subscribe(setToasts), []);
    const visible = toasts.slice(0, visibleToasts);
    return /*#__PURE__*/ jsxRuntime.jsx("ol", {
        className: cn('lumyn-toaster', className),
        "data-position": position,
        style: style,
        "aria-label": "Notifications",
        children: visible.map((t)=>/*#__PURE__*/ jsxRuntime.jsx(Toast, {
                toast: t
            }, t.id))
    });
}
// ── Icons ─────────────────────────────────────────────────────
const SuccessIcon = ()=>/*#__PURE__*/ jsxRuntime.jsx("svg", {
        viewBox: "0 0 20 20",
        fill: "currentColor",
        width: "16",
        height: "16",
        children: /*#__PURE__*/ jsxRuntime.jsx("path", {
            fillRule: "evenodd",
            d: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z",
            clipRule: "evenodd"
        })
    });
const ErrorIcon = ()=>/*#__PURE__*/ jsxRuntime.jsx("svg", {
        viewBox: "0 0 20 20",
        fill: "currentColor",
        width: "16",
        height: "16",
        children: /*#__PURE__*/ jsxRuntime.jsx("path", {
            fillRule: "evenodd",
            d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z",
            clipRule: "evenodd"
        })
    });
const WarningIcon = ()=>/*#__PURE__*/ jsxRuntime.jsx("svg", {
        viewBox: "0 0 20 20",
        fill: "currentColor",
        width: "16",
        height: "16",
        children: /*#__PURE__*/ jsxRuntime.jsx("path", {
            fillRule: "evenodd",
            d: "M8.485 2.495c.673-1.167 2.357-1.167 3.03 0l6.28 10.875c.673 1.167-.17 2.625-1.516 2.625H3.72c-1.347 0-2.189-1.458-1.515-2.625L8.485 2.495zM10 5a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0v-3.5A.75.75 0 0110 5zm0 9a1 1 0 100-2 1 1 0 000 2z",
            clipRule: "evenodd"
        })
    });
const InfoIcon = ()=>/*#__PURE__*/ jsxRuntime.jsx("svg", {
        viewBox: "0 0 20 20",
        fill: "currentColor",
        width: "16",
        height: "16",
        children: /*#__PURE__*/ jsxRuntime.jsx("path", {
            fillRule: "evenodd",
            d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z",
            clipRule: "evenodd"
        })
    });
const LoadingIcon = ()=>/*#__PURE__*/ jsxRuntime.jsxs("svg", {
        className: "lumyn-spin",
        viewBox: "0 0 24 24",
        fill: "none",
        width: "16",
        height: "16",
        children: [
            /*#__PURE__*/ jsxRuntime.jsx("circle", {
                className: "lumyn-spinner-track",
                cx: "12",
                cy: "12",
                r: "10",
                stroke: "currentColor",
                strokeWidth: "4"
            }),
            /*#__PURE__*/ jsxRuntime.jsx("path", {
                className: "lumyn-spinner-fill",
                fill: "currentColor",
                d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            })
        ]
    });
const CloseIcon = ()=>/*#__PURE__*/ jsxRuntime.jsx("svg", {
        viewBox: "0 0 20 20",
        fill: "currentColor",
        width: "14",
        height: "14",
        children: /*#__PURE__*/ jsxRuntime.jsx("path", {
            d: "M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z"
        })
    });

exports.Toaster = Toaster;
exports.toast = toast;
