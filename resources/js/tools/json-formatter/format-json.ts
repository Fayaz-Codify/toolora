export type JsonProblem = {
    message: string;
    line: number;
    column: number;
    offset: number;
};

export type JsonResult =
    | { ok: true; output: string }
    | { ok: false; problem: JsonProblem };

type Expectation =
    | 'value'
    | 'value-or-close'
    | 'key'
    | 'key-or-close'
    | 'colon'
    | 'comma-or-close'
    | 'end';

const NUMBER = /-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?/y;
const WORD = /[\p{L}\p{N}_$.+-]+/uy;
const LITERALS = new Set(['true', 'false', 'null']);

class JsonError extends Error {
    constructor(
        message: string,
        readonly offset: number,
    ) {
        super(message);
    }
}

/**
 * Checks JSON and lays it out again.
 *
 * It copies tokens from the source instead of going through JSON.parse, so
 * long numbers, repeated keys and escape sequences survive unchanged, and
 * mistakes can be explained at an exact position in every browser.
 *
 * @param indent Text for one level of indentation, or null for a single line.
 */
export function formatJson(source: string, indent: string | null): JsonResult {
    try {
        return { ok: true, output: layOut(source, indent) };
    } catch (error) {
        if (error instanceof JsonError) {
            return {
                ok: false,
                problem: {
                    message: error.message,
                    offset: error.offset,
                    ...positionOf(source, error.offset),
                },
            };
        }

        throw error;
    }
}

function layOut(source: string, indent: string | null): string {
    const output: string[] = [];
    const open: Array<'{' | '['> = [];
    const newLine = () =>
        indent === null ? '' : `\n${indent.repeat(open.length)}`;

    let expecting: Expectation = 'value';
    let position = source.charCodeAt(0) === 0xfeff ? 1 : 0;

    const afterValue = (): Expectation =>
        open.length === 0 ? 'end' : 'comma-or-close';

    for (;;) {
        position = skipWhitespace(source, position);

        if (position >= source.length) {
            if (expecting === 'end') {
                return output.join('');
            }

            throw new JsonError(
                open.length > 0
                    ? `The JSON ends too early. A closing ${closerFor(open.at(-1)!)} is missing.`
                    : 'There is no JSON here yet.',
                source.length,
            );
        }

        const character = source[position];

        if (character === '/' && /[/*]/.test(source[position + 1] ?? '')) {
            throw new JsonError("Comments aren't allowed in JSON.", position);
        }

        switch (expecting) {
            case 'end':
                throw new JsonError(
                    'There is extra text after the end of the JSON.',
                    position,
                );

            case 'colon':
                if (character !== ':') {
                    throw new JsonError(
                        'Expected a colon after the key.',
                        position,
                    );
                }

                output.push(indent === null ? ':' : ': ');
                position += 1;
                expecting = 'value';
                break;

            case 'comma-or-close':
                if (character === ',') {
                    output.push(',', newLine());
                    position += 1;
                    expecting = open.at(-1) === '{' ? 'key' : 'value';
                    break;
                }

                if (character !== closerFor(open.at(-1)!)) {
                    throw new JsonError(
                        `Expected a comma or a closing ${closerFor(open.at(-1)!)} here.`,
                        position,
                    );
                }

                open.pop();
                output.push(newLine(), character);
                position += 1;
                expecting = afterValue();
                break;

            case 'key':
            case 'key-or-close': {
                if (character === '}' && expecting === 'key-or-close') {
                    open.pop();
                    output.push('}');
                    position += 1;
                    expecting = afterValue();
                    break;
                }

                if (character === '}') {
                    throw new JsonError(
                        'There is an extra comma before this }.',
                        position,
                    );
                }

                if (character !== '"') {
                    throw new JsonError(
                        character === "'"
                            ? 'Use double quotes instead of single quotes.'
                            : 'Expected a key in double quotes here.',
                        position,
                    );
                }

                const end = endOfString(source, position);

                if (expecting === 'key-or-close') {
                    output.push(newLine());
                }

                output.push(source.slice(position, end));
                position = end;
                expecting = 'colon';
                break;
            }

            case 'value':
            case 'value-or-close': {
                const first = expecting === 'value-or-close';

                if (character === ']' && first) {
                    open.pop();
                    output.push(']');
                    position += 1;
                    expecting = afterValue();
                    break;
                }

                if (character === ']' && open.at(-1) === '[') {
                    throw new JsonError(
                        'There is an extra comma before this ].',
                        position,
                    );
                }

                if (first) {
                    output.push(newLine());
                }

                if (character === '{' || character === '[') {
                    open.push(character);
                    output.push(character);
                    position += 1;
                    expecting =
                        character === '{' ? 'key-or-close' : 'value-or-close';
                    break;
                }

                const end =
                    character === '"'
                        ? endOfString(source, position)
                        : endOfPlainValue(source, position);

                output.push(source.slice(position, end));
                position = end;
                expecting = afterValue();
                break;
            }
        }
    }
}

function closerFor(opener: '{' | '['): string {
    return opener === '{' ? '}' : ']';
}

function skipWhitespace(source: string, start: number): number {
    let position = start;

    while (' \t\n\r'.includes(source[position] ?? '-')) {
        position += 1;
    }

    return position;
}

function endOfString(source: string, start: number): number {
    let position = start + 1;

    while (position < source.length) {
        const character = source[position];

        if (character === '"') {
            return position + 1;
        }

        if (character === '\\') {
            const next = source[position + 1] ?? '';

            if (next === 'u') {
                if (
                    !/^[\da-f]{4}$/i.test(
                        source.slice(position + 2, position + 6),
                    )
                ) {
                    throw new JsonError(
                        'A \\u code needs four digits or letters from A to F.',
                        position,
                    );
                }

                position += 6;
                continue;
            }

            if (next === '' || !'"\\/bfnrt'.includes(next)) {
                throw new JsonError(
                    "This backslash code isn't valid. Write \\\\ for a plain backslash.",
                    position,
                );
            }

            position += 2;
            continue;
        }

        if (character === '\n' || character === '\r') {
            throw new JsonError(
                'This text is missing its closing quote.',
                start,
            );
        }

        if (character < ' ') {
            throw new JsonError(
                'Tabs and other control characters inside text must be written as codes, such as \\t.',
                position,
            );
        }

        position += 1;
    }

    throw new JsonError('This text is missing its closing quote.', start);
}

function endOfPlainValue(source: string, start: number): number {
    WORD.lastIndex = start;
    const word = WORD.exec(source)?.[0] ?? '';

    if (LITERALS.has(word)) {
        return start + word.length;
    }

    NUMBER.lastIndex = start;

    if (word !== '' && NUMBER.exec(source)?.[0] === word) {
        return start + word.length;
    }

    if (source[start] === "'") {
        throw new JsonError(
            'Use double quotes instead of single quotes.',
            start,
        );
    }

    if (/^[+.-]?\d/.test(word)) {
        throw new JsonError("This isn't a valid number.", start);
    }

    throw new JsonError(
        word === ''
            ? 'Expected a value here.'
            : 'Expected a value here. Text needs double quotes around it.',
        start,
    );
}

function positionOf(
    source: string,
    offset: number,
): { line: number; column: number } {
    const lines = source.slice(0, offset).split('\n');

    return { line: lines.length, column: lines.at(-1)!.length + 1 };
}
