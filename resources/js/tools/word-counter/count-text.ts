export type TextCounts = {
    words: number;
    characters: number;
    charactersWithoutSpaces: number;
    sentences: number;
    paragraphs: number;
    readingSeconds: number;
};

const WORDS_PER_MINUTE = 230;

/** Scripts written without spaces between words. */
const UNSPACED =
    /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Thai}\p{Script=Lao}\p{Script=Khmer}\p{Script=Myanmar}]/u;

const LETTER_OR_DIGIT = /[\p{L}\p{N}]/u;

function segmenter(
    granularity: 'grapheme' | 'word' | 'sentence',
): Intl.Segmenter | null {
    return typeof Intl.Segmenter === 'function'
        ? new Intl.Segmenter(undefined, { granularity })
        : null;
}

export function countText(text: string): TextCounts {
    const words = countWords(text);
    const visible = text.replace(/\s/gu, '');

    return {
        words,
        characters: countCharacters(text),
        charactersWithoutSpaces: countCharacters(visible),
        sentences: countSentences(text),
        paragraphs: text
            .split(/\n\s*\n/)
            .filter((block) => LETTER_OR_DIGIT.test(block)).length,
        readingSeconds: Math.round((words / WORDS_PER_MINUTE) * 60),
    };
}

/**
 * Splits on spaces the way word processors do, so "well-known" is one word.
 * Only runs of unspaced scripts need the browser's dictionary.
 */
function countWords(text: string): number {
    const dictionary = segmenter('word');
    let total = 0;

    for (const chunk of text.split(/\s+/)) {
        if (dictionary && UNSPACED.test(chunk)) {
            for (const segment of dictionary.segment(chunk)) {
                total += segment.isWordLike ? 1 : 0;
            }
        } else if (LETTER_OR_DIGIT.test(chunk)) {
            total += 1;
        }
    }

    return total;
}

function countCharacters(text: string): number {
    // Plain ASCII never combines, so the slow path can be skipped.
    if (/^[\x20-\x7e\n\t]*$/.test(text)) {
        return text.length;
    }

    const graphemes = segmenter('grapheme');

    return graphemes
        ? Array.from(graphemes.segment(text)).length
        : Array.from(text).length;
}

function countSentences(text: string): number {
    const sentences = segmenter('sentence');
    const parts = sentences
        ? Array.from(sentences.segment(text), (part) => part.segment)
        : text.split(/[.!?…。！？؟۔]+/u);

    return parts.filter((part) => LETTER_OR_DIGIT.test(part)).length;
}

/** "0 sec", "45 sec", "3 min" */
export function formatReadingTime(seconds: number): string {
    return seconds < 60
        ? `${seconds} sec`
        : `${Math.round(seconds / 60).toLocaleString('en')} min`;
}
