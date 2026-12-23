import type { Auth } from '@/types/auth';
import type { Navigation } from '@/types/catalog';

declare module 'react' {
    interface InputHTMLAttributes<T> {
        passwordrules?: string;
    }
}

declare module '@inertiajs/core' {
    export interface InertiaConfig {
        sharedPageProps: {
            name: string;
            auth: Auth;
            sidebarOpen: boolean;
            navigation: Navigation;
            [key: string]: unknown;
        };
    }
}
