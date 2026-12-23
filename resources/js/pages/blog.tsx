import { Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { index as toolsIndex } from '@/routes/tools';

export default function Blog() {
    return (
        <div className="page-width py-14 lg:py-20">
            <div className="max-w-2xl">
                <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                    Blog
                </h1>
                <p className="mt-4 text-lg text-pretty text-muted-foreground">
                    There are no articles yet. Guides for getting more out of
                    the tools will be published here.
                </p>
                <Button asChild className="mt-6 h-11 px-5">
                    <Link href={toolsIndex()}>Browse the tools</Link>
                </Button>
            </div>
        </div>
    );
}
