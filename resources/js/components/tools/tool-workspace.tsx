import { Component, Suspense } from 'react';
import type { ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { useHydrated } from '@/hooks/use-hydrated';
import { workspaces } from '@/tools/registry';
import type { ToolDetails } from '@/types';

/** Loads and shows the working part of a tool page. */
export function ToolWorkspace({ tool }: { tool: ToolDetails }) {
    const hydrated = useHydrated();
    const Workspace = tool.workspace ? workspaces[tool.workspace] : undefined;

    if (!Workspace) {
        return <LoadFailure />;
    }

    // Workspaces need browser features, so the server renders the placeholder.
    if (!hydrated) {
        return <Loading />;
    }

    return (
        <WorkspaceBoundary>
            <Suspense fallback={<Loading />}>
                <Workspace tool={tool} />
            </Suspense>
        </WorkspaceBoundary>
    );
}

function Loading() {
    return (
        <div role="status" className="grid gap-4">
            <span className="sr-only">Loading the tool</span>
            <Skeleton className="h-10 w-1/3" />
            <Skeleton className="h-56 w-full" />
        </div>
    );
}

function LoadFailure() {
    return (
        <div role="alert" className="py-10 text-center">
            <p className="font-medium">The tool didn't load.</p>
            <p className="mt-1 text-muted-foreground">
                Check your connection and reload the page.
            </p>
            <Button className="mt-4" onClick={() => window.location.reload()}>
                Reload the page
            </Button>
        </div>
    );
}

/** Keeps the rest of the page usable when a tool crashes or can't download. */
class WorkspaceBoundary extends Component<
    { children: ReactNode },
    { failed: boolean }
> {
    state = { failed: false };

    static getDerivedStateFromError() {
        return { failed: true };
    }

    render() {
        return this.state.failed ? <LoadFailure /> : this.props.children;
    }
}
