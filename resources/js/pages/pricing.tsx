import { Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { index as toolsIndex } from '@/routes/tools';

export default function Pricing() {
    return (
        <div className="page-width py-14 lg:py-20">
            <div className="max-w-2xl">
                <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                    Every tool is free right now
                </h1>
                <p className="mt-4 text-lg text-pretty text-muted-foreground">
                    You can use everything that is marked as ready, as often as
                    you like, without an account.
                </p>
                <Button asChild className="mt-6 h-11 px-5">
                    <Link href={toolsIndex()}>See all tools</Link>
                </Button>
                <h2 className="mt-14 text-xl font-semibold tracking-tight">
                    Paid plans
                </h2>
                <p className="mt-2 text-pretty text-muted-foreground">
                    There is nothing to buy yet. Plans for bigger files and
                    heavier use are being prepared, and their prices and limits
                    will be listed here when they open.
                </p>
            </div>
        </div>
    );
}
