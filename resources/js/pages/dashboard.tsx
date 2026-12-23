import { Head } from '@inertiajs/react';
import { ToolGrid } from '@/components/tools/tool-card';
import { dashboard } from '@/routes';
import type { ToolCard } from '@/types';

export default function Dashboard({ tools }: { tools: ToolCard[] }) {
    return (
        <>
            <Head title="Dashboard" />
            <div className="p-4 md:p-6">
                <h1 className="text-xl font-semibold">Tools ready to use</h1>
                <div className="mt-4">
                    <ToolGrid tools={tools} />
                </div>
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
    ],
};
