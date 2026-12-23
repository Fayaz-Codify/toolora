import {
    AudioLines,
    Binary,
    Braces,
    Calculator,
    CaseSensitive,
    ClipboardList,
    Code,
    Combine,
    FileDown,
    FileImage,
    FileStack,
    FileText,
    FileVideo,
    Fingerprint,
    Image,
    ImageDown,
    ImageMinus,
    KeyRound,
    Percent,
    QrCode,
    Replace,
    Scaling,
    Scissors,
    Sparkles,
    Type,
    Video,
    WandSparkles,
    WholeWord,
    Wrench,
} from 'lucide-react';
import type { LucideIcon, LucideProps } from 'lucide-react';

/**
 * Icons that can be chosen by name in the database. Listing them keeps the
 * rest of the icon library out of the bundle.
 */
const ICONS: Record<string, LucideIcon> = {
    'audio-lines': AudioLines,
    binary: Binary,
    braces: Braces,
    calculator: Calculator,
    'case-sensitive': CaseSensitive,
    'clipboard-list': ClipboardList,
    code: Code,
    combine: Combine,
    'file-down': FileDown,
    'file-image': FileImage,
    'file-stack': FileStack,
    'file-text': FileText,
    'file-video': FileVideo,
    fingerprint: Fingerprint,
    image: Image,
    'image-down': ImageDown,
    'image-minus': ImageMinus,
    'key-round': KeyRound,
    percent: Percent,
    'qr-code': QrCode,
    replace: Replace,
    scaling: Scaling,
    scissors: Scissors,
    sparkles: Sparkles,
    type: Type,
    video: Video,
    wand: WandSparkles,
    'whole-word': WholeWord,
};

export function ToolIcon({ name, ...props }: LucideProps & { name: string }) {
    const Icon = ICONS[name] ?? Wrench;

    return <Icon aria-hidden="true" strokeWidth={1.75} {...props} />;
}
