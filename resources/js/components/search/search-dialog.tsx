import { Search } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ToolSearch } from '@/components/search/tool-search';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';

function isTyping(target: EventTarget | null): boolean {
    return (
        target instanceof HTMLElement &&
        (target.isContentEditable ||
            ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))
    );
}

/** Search from any page, opened with the button, "/" or Ctrl/Cmd + K. */
export function SearchDialog() {
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            const slash = event.key === '/' && !isTyping(event.target);
            const commandK =
                event.key.toLowerCase() === 'k' &&
                (event.metaKey || event.ctrlKey);

            if (slash || commandK) {
                event.preventDefault();
                setOpen(true);
            }
        };

        window.addEventListener('keydown', handleKeyDown);

        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button
                    variant="outline"
                    aria-label="Search tools"
                    aria-keyshortcuts="/ Control+K Meta+K"
                    className="size-9 px-0 text-muted-foreground xl:w-auto xl:px-3"
                >
                    <Search />
                    <span className="hidden xl:inline">Search</span>
                    <kbd className="hidden rounded border px-1.5 font-sans text-xs xl:inline">
                        /
                    </kbd>
                </Button>
            </DialogTrigger>
            <DialogContent className="top-[12vh] max-h-[80vh] translate-y-0 overflow-y-auto sm:max-w-xl">
                <DialogTitle>Search tools</DialogTitle>
                <DialogDescription className="sr-only">
                    Type what you want to do, then pick a tool from the list.
                </DialogDescription>
                <ToolSearch
                    autoFocus
                    list="inline"
                    onNavigate={() => setOpen(false)}
                />
            </DialogContent>
        </Dialog>
    );
}
