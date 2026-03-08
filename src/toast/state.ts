import type { ToastProps, ToastType } from '../types'

type ToastOptions = Partial<Pick<ToastProps, 'id'>> & Omit<ToastProps, 'id'>;
type Subscriber = (toasts: ToastProps[]) => void;

let toasts: ToastProps[] = [];
let subscribers: Subscriber[] = [];
let idCounter = 0;

function emit() {
    subscribers.forEach((fn) => fn([...toasts]));
}

function addToast(options: ToastOptions): string | number {
    const id = options.id ?? ++idCounter;
    const toast: ToastProps = { duration: 4000, dismissible: true, ...options, id };

    const existing = toasts.findIndex((t) => t.id === id);
    if (existing !== -1) {
        toasts[existing] = { ...toasts[existing], ...toast };
    } else {
        toasts = [toast, ...toasts];
    }

    emit();
    return id;
}

function dismissToast(id?: string | number) {
    if (id === undefined) {
        toasts = [];
    } else {
        toasts = toasts.filter((t) => t.id !== id);
    }
    emit();
}

function subscribe(fn: Subscriber) {
    subscribers.push(fn);
    return () => {
        subscribers = subscribers.filter((s) => s !== fn);
    };
}

function createToastFn(type: ToastType) {
    return (title: React.ReactNode, options?: ToastOptions) =>
        addToast({ ...options, title, type });
}

export const toast = Object.assign(
    (title: React.ReactNode, options?: ToastOptions) =>
        addToast({ ...options, title, type: 'default' }),
    {
        success: createToastFn('success'),
        error: createToastFn('error'),
        warning: createToastFn('warning'),
        info: createToastFn('info'),
        loading: createToastFn('loading'),
        dismiss: dismissToast,
        promise<T>(
            promise: Promise<T>,
            options: {
                loading: string;
                success: string | ((data: T) => string);
                error: string | ((err: unknown) => string);
            }
        ) {
            const id = addToast({ title: options.loading, type: 'loading' });
            promise
                .then((data) => {
                    const msg = typeof options.success === 'function' ? options.success(data) : options.success;
                    addToast({ id, title: msg, type: 'success' });
                })
                .catch((err) => {
                    const msg = typeof options.error === 'function' ? options.error(err) : options.error;
                    addToast({ id, title: msg, type: 'error' });
                });
            return id;
        }
    }
)

export { subscribe, dismissToast }