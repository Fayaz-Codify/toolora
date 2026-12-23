import { usePage } from '@inertiajs/react';
import AppLogoIcon from '@/components/app-logo-icon';
import { cn } from '@/lib/utils';

export default function AppLogo({ className }: { className?: string }) {
    const { name } = usePage().props;

    return (
        <span
            className={cn(
                'flex items-center gap-2 text-lg font-bold tracking-tight',
                className,
            )}
        >
            <AppLogoIcon className="size-7 shrink-0 text-primary" />
            <span className="truncate">{name}</span>
        </span>
    );
}
