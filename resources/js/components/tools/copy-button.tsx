import { Check, Copy } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { ComponentProps } from 'react';
import { Button } from '@/components/ui/button';
import { useClipboard } from '@/hooks/use-clipboard';

type CopyButtonProps = Omit<ComponentProps<typeof Button>, 'onClick'> & {
    value: string;
    label?: string;
};

export function CopyButton({
    value,
    label = 'Copy',
    size,
    ...props
}: CopyButtonProps) {
    const [, copy] = useClipboard();
    const [result, setResult] = useState<'copied' | 'failed' | null>(null);

    useEffect(() => {
        if (result === null) {
            return;
        }

        const timer = setTimeout(() => setResult(null), 2000);

        return () => clearTimeout(timer);
    }, [result]);

    const text =
        result === 'copied'
            ? 'Copied'
            : result === 'failed'
              ? "Couldn't copy"
              : label;

    return (
        <Button
            type="button"
            size={size}
            aria-label={size === 'icon' ? text : undefined}
            onClick={async () =>
                setResult((await copy(value)) ? 'copied' : 'failed')
            }
            {...props}
        >
            {result === 'copied' ? <Check /> : <Copy />}
            {size !== 'icon' && <span aria-live="polite">{text}</span>}
        </Button>
    );
}
