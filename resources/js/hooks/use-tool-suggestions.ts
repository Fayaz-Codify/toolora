import { useEffect, useState } from 'react';
import { suggestions } from '@/routes/search';
import type { ToolCard } from '@/types';

const DELAY_MS = 150;

type Suggestions = {
    term: string;
    tools: ToolCard[];
    failed: boolean;
};

const EMPTY: Suggestions = { term: '', tools: [], failed: false };

export type UseToolSuggestionsReturn = {
    tools: ToolCard[];
    /** True until the answer for the current term has arrived. */
    loading: boolean;
    failed: boolean;
};

/** Looks up tools while the visitor types, one request per pause. */
export function useToolSuggestions(query: string): UseToolSuggestionsReturn {
    const term = query.trim();
    const [latest, setLatest] = useState<Suggestions>(EMPTY);

    useEffect(() => {
        if (term === '') {
            return;
        }

        const request = new AbortController();
        const timer = setTimeout(async () => {
            try {
                const response = await fetch(
                    suggestions.url({ query: { q: term } }),
                    {
                        headers: { Accept: 'application/json' },
                        signal: request.signal,
                    },
                );

                if (!response.ok) {
                    throw new Error(`Search failed: ${response.status}`);
                }

                const { tools } = (await response.json()) as {
                    tools: ToolCard[];
                };

                setLatest({ term, tools, failed: false });
            } catch {
                if (!request.signal.aborted) {
                    setLatest({ term, tools: [], failed: true });
                }
            }
        }, DELAY_MS);

        return () => {
            clearTimeout(timer);
            request.abort();
        };
    }, [term]);

    return {
        // Earlier results stay up while new ones load, so the list doesn't flash.
        tools: term === '' ? [] : latest.tools,
        loading: term !== '' && latest.term !== term,
        failed: latest.term === term && latest.failed,
    };
}
