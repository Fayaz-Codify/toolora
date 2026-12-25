<?php

namespace App\Modules\Categories\Enums;

/**
 * Stable identifiers for the platform's categories.
 *
 * Tool definitions reference these keys, so renaming a category or changing
 * its slug in the database never breaks a definition.
 */
enum CategoryKey: string
{
    case Image = 'image';
    case Pdf = 'pdf';
    case Video = 'video';
    case Audio = 'audio';
    case Text = 'text';
    case Developer = 'developer';
    case Calculators = 'calculators';
    case Generators = 'generators';
    case Ai = 'ai';
    case Productivity = 'productivity';

    /**
     * Content used when the category row is first created. Later edits made in
     * the database are kept.
     *
     * @return array{name: string, short_name: string, slug: string, description: string, icon: string, sort_order: int}
     */
    public function defaults(): array
    {
        [$name, $shortName, $slug, $description, $icon] = match ($this) {
            self::Image => ['Image Tools', 'Image', 'image-tools', 'Compress, resize and convert pictures for the web, email or print.', 'image'],
            self::Pdf => ['PDF Tools', 'PDF', 'pdf-tools', 'Merge, split, shrink and create PDF documents.', 'file-text'],
            self::Video => ['Video Tools', 'Video', 'video-tools', 'Convert video files and pull the audio out of them.', 'video'],
            self::Audio => ['Audio Tools', 'Audio', 'audio-tools', 'Cut and convert recordings and music files.', 'audio-lines'],
            self::Text => ['Text Tools', 'Text', 'text-tools', 'Count, clean up and rewrite the formatting of any text.', 'type'],
            self::Developer => ['Developer Tools', 'Developer', 'developer-tools', 'Format, encode and generate the small things code depends on.', 'code'],
            self::Calculators => ['Calculators', 'Calculators', 'calculators', 'Quick answers for percentages and other everyday sums.', 'calculator'],
            self::Generators => ['Generators', 'Generators', 'generators', 'Create passwords, QR codes and other ready-to-use output.', 'sparkles'],
            self::Ai => ['AI Tools', 'AI Tools', 'ai-tools', 'Jobs that need a trained model, such as cutting out a background.', 'wand'],
            self::Productivity => ['Productivity Tools', 'Productivity', 'productivity-tools', 'Notes, documents and paperwork for everyday work.', 'clipboard-list'],
        };

        return [
            'name' => $name,
            'short_name' => $shortName,
            'slug' => $slug,
            'description' => $description,
            'icon' => $icon,
            'sort_order' => (array_search($this, self::cases(), true) + 1) * 10,
        ];
    }
}
