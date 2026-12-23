export type ToolCard = {
    name: string;
    slug: string;
    summary: string;
    icon: string;
    category: string;
    available: boolean;
    releasedAt: string | null;
};

export type ToolInput = {
    kind: 'files' | 'text' | 'fields' | 'none';
    mimeTypes: string[];
    extensions: string[];
    maxFiles: number;
    maxFileSizeMb: number;
    maxCharacters: number;
};

export type ToolOutput = {
    kind: 'files' | 'text' | 'values';
    extensions: string[];
};

export type Faq = {
    question: string;
    answer: string;
};

export type ProcessingType = 'browser' | 'server' | 'external_ai';

export type ToolDetails = ToolCard & {
    description: string;
    instructions: string[];
    faqs: Faq[];
    tier: 'free' | 'premium';
    processingType: ProcessingType;
    workspace: string | null;
    input: ToolInput;
    output: ToolOutput;
};

export type CategorySummary = {
    key: string;
    name: string;
    shortName: string;
    slug: string;
    description: string;
    icon: string;
};

export type CategoryWithTools = CategorySummary & {
    tools: ToolCard[];
};

export type SeoData = {
    title: string;
    description: string;
    canonical: string;
    indexable: boolean;
    image: string;
    structuredData: string[];
};

export type Navigation = {
    categories: CategorySummary[];
    popularSearches: string[];
};
