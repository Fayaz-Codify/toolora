import { Cloud, Laptop, Server } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { ProcessingType } from '@/types';

type Note = { icon: LucideIcon; title: string; body: string };

const AVAILABLE: Record<ProcessingType, Note> = {
    browser: {
        icon: Laptop,
        title: 'Stays on your device',
        body: 'This tool runs in your browser. Nothing you add or type is uploaded.',
    },
    server: {
        icon: Server,
        title: 'Uses our servers',
        body: 'Your files are uploaded to our servers to be processed.',
    },
    external_ai: {
        icon: Cloud,
        title: 'Uses an outside AI service',
        body: 'Your file is sent to an outside AI provider to be processed.',
    },
};

const PLANNED: Record<ProcessingType, string> = {
    browser:
        'This tool is planned to run in your browser, without uploading anything.',
    server: 'This tool will need to upload files to our servers. How long they are kept will be stated here before it opens.',
    external_ai:
        'This tool will need to send files to an outside AI provider. Which one, and how long files are kept, will be stated here before it opens.',
};

/** Tells visitors where their data goes, before they add any. */
export function ProcessingNote({
    type,
    available,
}: {
    type: ProcessingType;
    available: boolean;
}) {
    const { icon: Icon, title, body } = AVAILABLE[type];

    return (
        <section className="flex gap-3">
            <Icon
                aria-hidden="true"
                strokeWidth={1.75}
                className="mt-0.5 size-5 shrink-0 text-secondary"
            />
            <div>
                <h2 className="font-semibold">
                    {available ? title : 'Your privacy'}
                </h2>
                <p className="mt-1 text-sm text-pretty text-muted-foreground">
                    {available ? body : PLANNED[type]}
                </p>
            </div>
        </section>
    );
}
