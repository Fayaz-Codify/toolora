import { ChevronDown } from 'lucide-react';
import type { Faq } from '@/types';

/** Uses <details>, so answers work without JavaScript and can be indexed. */
export function FaqList({ faqs }: { faqs: Faq[] }) {
    return (
        <div className="divide-y rounded-xl border bg-card">
            {faqs.map((faq) => (
                <details key={faq.question} className="group">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-5 py-4 font-medium outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 [&::-webkit-details-marker]:hidden">
                        {faq.question}
                        <ChevronDown
                            aria-hidden="true"
                            className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
                        />
                    </summary>
                    <p className="max-w-prose px-5 pb-5 text-pretty text-muted-foreground">
                        {faq.answer}
                    </p>
                </details>
            ))}
        </div>
    );
}
