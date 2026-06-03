import { useSyncExternalStore } from 'react';

export type ResolvedAppearance = 'light' | 'dark';
export type Appearance = ResolvedAppearance | 'system';

export type UseAppearanceReturn = {
    readonly appearance: Appearance;
    readonly resolvedAppearance: ResolvedAppearance;
    readonly updateAppearance: (mode: Appearance) => void;
};

const DEFAULT_APPEARANCE = 'light' satisfies ResolvedAppearance;
const listeners = new Set<() => void>();
let currentAppearance: Appearance = DEFAULT_APPEARANCE;

const setCookie = (name: string, value: string, days = 365): void => {
    if (typeof document === 'undefined') {
        return;
    }

    const maxAge = days * 24 * 60 * 60;
    document.cookie = `${name}=${value};path=/;max-age=${maxAge};SameSite=Lax`;
};

const getStoredAppearance = (): Appearance => {
    return DEFAULT_APPEARANCE;
};

const applyTheme = (): void => {
    if (typeof document === 'undefined') {
        return;
    }

    document.documentElement.classList.remove('dark');
    document.documentElement.style.colorScheme = 'light';
};

const subscribe = (callback: () => void) => {
    listeners.add(callback);

    return () => listeners.delete(callback);
};

const notify = (): void => listeners.forEach((listener) => listener());

export function initializeTheme(): void {
    if (typeof window === 'undefined') {
        return;
    }

    localStorage.setItem('appearance', DEFAULT_APPEARANCE);
    setCookie('appearance', DEFAULT_APPEARANCE);
    currentAppearance = getStoredAppearance();
    applyTheme();
}

export function useAppearance(): UseAppearanceReturn {
    const appearance: Appearance = useSyncExternalStore(
        subscribe,
        () => currentAppearance,
        () => DEFAULT_APPEARANCE,
    );

    const resolvedAppearance: ResolvedAppearance = DEFAULT_APPEARANCE;

    const updateAppearance = (_mode: Appearance): void => {
        currentAppearance = DEFAULT_APPEARANCE;

        // Store in localStorage for client-side persistence...
        localStorage.setItem('appearance', DEFAULT_APPEARANCE);

        // Store in cookie for SSR...
        setCookie('appearance', DEFAULT_APPEARANCE);

        applyTheme();
        notify();
    };

    return { appearance, resolvedAppearance, updateAppearance } as const;
}
