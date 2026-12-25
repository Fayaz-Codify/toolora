import { cn } from '@/lib/utils';

export function InDevelopmentBadge({ className }: { className?: string }) {
    return (
        <span
            className={cn(
                'inline-flex shrink-0 items-center rounded-full border px-2 py-0.5 text-xs whitespace-nowrap text-muted-foreground',
                className,
            )}
        >
            In development
        </span>
    );
}
