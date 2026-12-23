import { router, usePage } from '@inertiajs/react';
import { Search } from 'lucide-react';
import { useId, useState } from 'react';
import type { FocusEvent, KeyboardEvent } from 'react';
import { InDevelopmentBadge } from '@/components/tools/in-development-badge';
import { ToolIcon } from '@/components/tools/tool-icon';
import { Button } from '@/components/ui/button';
import { useToolSuggestions } from '@/hooks/use-tool-suggestions';
import { cn } from '@/lib/utils';
import { index as toolsIndex, show } from '@/routes/tools';
import type { ToolCard } from '@/types';

type Option =
    | { kind: 'tool'; id: string; url: string; tool: ToolCard }
    | { kind: 'search'; id: string; url: string; label: string };

type ToolSearchProps = {
    defaultValue?: string;
    autoFocus?: boolean;
    /** "popover" floats the list over the page, "inline" keeps it in flow. */
    list?: 'popover' | 'inline';
    className?: string;
    onNavigate?: () => void;
};

/**
 * Search box with suggestions, following the ARIA combobox pattern: focus
 * stays in the input while the arrow keys move through the list.
 */
export function ToolSearch({
    defaultValue = '',
    autoFocus = false,
    list = 'popover',
    className,
    onNavigate,
}: ToolSearchProps) {
    const { popularSearches } = usePage().props.navigation;
    const id = useId();
    const listId = `${id}-list`;
    const [query, setQuery] = useState(defaultValue);
    const [open, setOpen] = useState(list === 'inline');
    const [active, setActive] = useState(-1);
    const { tools, loading, failed } = useToolSuggestions(query);

    const term = query.trim();
    const searchUrl = (value: string) =>
        toolsIndex.url({ query: { q: value } });

    const options: Option[] =
        term === ''
            ? popularSearches.map((label, position) => ({
                  kind: 'search',
                  id: `${id}-${position}`,
                  url: searchUrl(label),
                  label,
              }))
            : tools.map((tool, position) => ({
                  kind: 'tool',
                  id: `${id}-${position}`,
                  url: show.url(tool.slug),
                  tool,
              }));

    const nothingFound = term !== '' && !loading && tools.length === 0;
    const activeOption = open ? options[active] : undefined;

    const visit = (url: string) => {
        setActive(-1);

        if (list === 'popover') {
            setOpen(false);
        }

        onNavigate?.();
        router.visit(url);
    };

    const move = (step: 1 | -1) => {
        setOpen(true);
        // One extra position, -1, stands for the input itself.
        setActive((current) => {
            const positions = options.length + 1;

            return ((current + 1 + step + positions) % positions) - 1;
        });
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            move(event.key === 'ArrowDown' ? 1 : -1);
        } else if (event.key === 'Enter' && activeOption) {
            event.preventDefault();
            visit(activeOption.url);
        } else if (event.key === 'Escape' && open && list === 'popover') {
            event.preventDefault();
            setOpen(false);
            setActive(-1);
        }
    };

    const handleBlur = (event: FocusEvent<HTMLFormElement>) => {
        if (
            list === 'popover' &&
            !event.currentTarget.contains(event.relatedTarget)
        ) {
            setOpen(false);
            setActive(-1);
        }
    };

    return (
        <form
            role="search"
            action={toolsIndex.url()}
            onBlur={handleBlur}
            onSubmit={(event) => {
                event.preventDefault();

                if (term !== '') {
                    visit(searchUrl(term));
                }
            }}
            className={cn('relative', className)}
        >
            <div className="flex items-center gap-2 rounded-xl border border-input bg-card p-1.5 pl-4 focus-within:border-ring focus-within:ring-[3px] focus-within:ring-ring/50">
                <Search
                    aria-hidden="true"
                    className="size-5 shrink-0 text-muted-foreground"
                />
                <input
                    type="text"
                    name="q"
                    role="combobox"
                    aria-label="Search tools"
                    aria-expanded={open}
                    aria-controls={listId}
                    aria-autocomplete="list"
                    aria-activedescendant={activeOption?.id}
                    autoComplete="off"
                    enterKeyHint="search"
                    maxLength={100}
                    placeholder="What do you need to do?"
                    // Only set in the search dialog, which the visitor opened.
                    autoFocus={autoFocus}
                    value={query}
                    onChange={(event) => {
                        setQuery(event.target.value);
                        setActive(-1);
                        setOpen(true);
                    }}
                    onFocus={() => setOpen(true)}
                    onClick={() => setOpen(true)}
                    onKeyDown={handleKeyDown}
                    className="h-10 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground"
                />
                <Button type="submit" className="h-10">
                    Search
                </Button>
            </div>

            <div
                hidden={!open}
                className={cn(
                    list === 'popover'
                        ? 'absolute inset-x-0 top-full z-30 mt-2 rounded-xl border bg-popover p-2 text-popover-foreground shadow-lg'
                        : 'mt-3',
                )}
            >
                {term === '' && (
                    <p className="px-3 pt-1 pb-2 text-sm text-muted-foreground">
                        Popular searches
                    </p>
                )}
                <ul id={listId} role="listbox" aria-label="Suggestions">
                    {options.map((option, position) => (
                        <li
                            key={option.id}
                            id={option.id}
                            role="option"
                            aria-selected={position === active}
                            // Keeps focus in the input, so the list stays open
                            // until the click has been handled.
                            onMouseDown={(event) => event.preventDefault()}
                            onMouseMove={() => setActive(position)}
                            onClick={() => visit(option.url)}
                            className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-left aria-selected:bg-accent aria-selected:text-accent-foreground"
                        >
                            {option.kind === 'tool' ? (
                                <ToolSuggestion tool={option.tool} />
                            ) : (
                                <>
                                    <Search
                                        aria-hidden="true"
                                        className="size-4 shrink-0 text-muted-foreground"
                                    />
                                    {option.label}
                                </>
                            )}
                        </li>
                    ))}
                </ul>
                <p
                    role="status"
                    className={cn(
                        'px-3 text-sm text-muted-foreground',
                        nothingFound ? 'py-2' : 'sr-only',
                    )}
                >
                    {statusMessage({ term, loading, failed, tools })}
                </p>
            </div>
        </form>
    );
}

function ToolSuggestion({ tool }: { tool: ToolCard }) {
    return (
        <>
            <ToolIcon
                name={tool.icon}
                className="size-5 shrink-0 text-secondary"
            />
            <span className="min-w-0 flex-1">
                <span className="block truncate font-medium">{tool.name}</span>
                <span className="block truncate text-sm text-muted-foreground">
                    {tool.summary}
                </span>
            </span>
            {!tool.available && <InDevelopmentBadge />}
        </>
    );
}

function statusMessage(state: {
    term: string;
    loading: boolean;
    failed: boolean;
    tools: ToolCard[];
}): string {
    if (state.term === '' || state.loading) {
        return '';
    }

    if (state.failed) {
        return "Suggestions aren't loading. Press Enter to search anyway.";
    }

    if (state.tools.length === 0) {
        return `No tools match "${state.term}". Try a shorter or more general word.`;
    }

    return `${state.tools.length} suggestions. Use the up and down arrow keys to choose.`;
}
