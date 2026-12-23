import { lazy } from 'react';
import type { ComponentType, LazyExoticComponent } from 'react';
import type { ToolDetails } from '@/types';

export type WorkspaceProps = { tool: ToolDetails };

const modules = import.meta.glob<{ default: ComponentType<WorkspaceProps> }>(
    './*/index.tsx',
);

/**
 * Every folder in resources/js/tools with an index.tsx is a workspace. The
 * folder name is what ToolDefinition::workspace() returns on the server. Each
 * one is its own chunk, so visitors only download the tool they open.
 */
export const workspaces: Record<
    string,
    LazyExoticComponent<ComponentType<WorkspaceProps>>
> = Object.fromEntries(
    Object.entries(modules).map(([path, load]) => [
        path.split('/')[1],
        lazy(load),
    ]),
);
