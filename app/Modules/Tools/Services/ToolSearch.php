<?php

namespace App\Modules\Tools\Services;

use App\Modules\Tools\Models\Tool;
use Illuminate\Database\Eloquent\Collection;

/**
 * Finds tools by name, category, keyword or alternative name.
 *
 * Scoring happens in PHP rather than SQL: a catalogue of a few hundred rows
 * fits in memory easily, it allows for typing mistakes, and it behaves the
 * same on every database.
 */
class ToolSearch
{
    /** Words that may appear in a query without having to match anything. */
    private const FILLER = ['a', 'an', 'and', 'for', 'from', 'free', 'how', 'in', 'into', 'my', 'of', 'online', 'the', 'to', 'tool', 'tools', 'with'];

    private const EXACT = 1.0;

    private const PREFIX = 0.8;

    private const TYPO = 0.4;

    /**
     * @return Collection<int, Tool>
     */
    public function search(string $query, ?int $limit = null): Collection
    {
        $phrase = $this->normalize($query);

        if ($phrase === '') {
            return new Collection;
        }

        $words = explode(' ', $phrase);
        $terms = array_values(array_diff($words, self::FILLER)) ?: $words;

        $results = Tool::query()->listed()->with('category')->orderBy('sort_order')->get()
            ->map(fn (Tool $tool): array => ['tool' => $tool, 'score' => $this->score($tool, $phrase, $terms)])
            ->filter(fn (array $result): bool => $result['score'] > 0)
            ->sortByDesc('score')
            ->map(fn (array $result): Tool => $result['tool'])
            ->values();

        $tools = new Collection($results->all());

        return $limit === null ? $tools : $tools->take($limit);
    }

    /**
     * @param  list<string>  $terms
     */
    private function score(Tool $tool, string $phrase, array $terms): float
    {
        $name = $this->normalize($tool->name);
        $aliases = array_map($this->normalize(...), $tool->aliases);

        $fields = [
            [10, $this->words([$name])],
            [8, $this->words($aliases)],
            [6, $this->words(array_map($this->normalize(...), $tool->keywords))],
            [4, $this->words([$this->normalize($tool->category->name)])],
            [2, $this->words([$this->normalize($tool->summary)])],
        ];

        $score = 0.0;

        foreach ($terms as $term) {
            $best = 0.0;

            foreach ($fields as [$weight, $words]) {
                $best = max($best, $weight * $this->closeness($term, $words));
            }

            // Every word has to mean something for this tool, otherwise
            // "pdf calculator" would return every PDF tool and calculator.
            if ($best === 0.0) {
                return 0.0;
            }

            $score += $best;
        }

        $score += match (true) {
            $name === $phrase => 60,
            in_array($phrase, $aliases, true) => 40,
            str_starts_with($name, $phrase) => 30,
            default => 0,
        };

        // A working tool beats an unfinished one when both fit equally well.
        return $tool->isAvailable() ? $score + 3 : $score;
    }

    /**
     * @param  list<string>  $words
     */
    private function closeness(string $term, array $words): float
    {
        $best = 0.0;

        foreach ($words as $word) {
            if ($word === $term) {
                return self::EXACT;
            }

            if (str_starts_with($word, $term)) {
                $best = max($best, self::PREFIX);
            } elseif ($best < self::TYPO && $this->isTypo($term, $word)) {
                $best = self::TYPO;
            }
        }

        return $best;
    }

    private function isTypo(string $term, string $word): bool
    {
        $length = strlen($term);

        if ($length < 4 || $length > 40 || ! ctype_alnum($term)) {
            return false;
        }

        $allowed = $length < 8 ? 1 : 2;

        // Compare against the same number of letters too, so a mistake is
        // forgiven while the word is still being typed.
        return levenshtein($term, $word) <= $allowed
            || (strlen($word) > $length && levenshtein($term, substr($word, 0, $length)) <= 1);
    }

    /**
     * @param  list<string>  $phrases
     * @return list<string>
     */
    private function words(array $phrases): array
    {
        return array_values(array_unique(array_filter(explode(' ', implode(' ', $phrases)))));
    }

    private function normalize(string $value): string
    {
        return trim((string) preg_replace('/[^\p{L}\p{M}\p{N}]+/u', ' ', mb_strtolower($value)));
    }
}
