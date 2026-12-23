import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vite-plus/test';
import type { ToolDetails } from '@/types';
import { ToolWorkspace } from './tool-workspace';

const tool = (workspace: string): ToolDetails => ({
    name: 'Test tool',
    slug: 'test-tool',
    summary: '',
    icon: 'type',
    category: 'Text',
    available: true,
    releasedAt: null,
    description: '',
    instructions: [],
    faqs: [],
    tier: 'free',
    processingType: 'browser',
    workspace,
    input: {
        kind: 'text',
        mimeTypes: [],
        extensions: [],
        maxFiles: 0,
        maxFileSizeMb: 0,
        maxCharacters: 1000,
    },
    output: { kind: 'text', extensions: [] },
});

describe('ToolWorkspace', () => {
    it('runs the JSON formatter', async () => {
        const user = userEvent.setup();

        render(<ToolWorkspace tool={tool('json-formatter')} />);
        await user.click(await screen.findByLabelText('Your JSON'));
        await user.paste('{"a":1}');

        expect(await screen.findByText('This is valid JSON.')).toBeTruthy();
        expect(screen.getByLabelText<HTMLTextAreaElement>('Result').value).toBe(
            '{\n  "a": 1\n}',
        );

        await user.clear(screen.getByLabelText('Your JSON'));
        await user.paste('{"a":}');

        expect(await screen.findByText('Line 1, column 6:')).toBeTruthy();
        expect(screen.getByLabelText<HTMLTextAreaElement>('Result').value).toBe(
            '',
        );
    });

    it('runs the percentage calculator', async () => {
        const user = userEvent.setup();

        render(<ToolWorkspace tool={tool('percentage-calculator')} />);
        await user.type(await screen.findByLabelText('From'), '50');
        await user.type(screen.getByLabelText('To'), '40');

        expect(screen.getByText('20% decrease')).toBeTruthy();
    });

    it('refuses text over the limit instead of counting part of it', async () => {
        const user = userEvent.setup();

        render(<ToolWorkspace tool={tool('word-counter')} />);
        await user.click(await screen.findByLabelText('Your text'));
        await user.paste('word '.repeat(201));

        expect((await screen.findByRole('alert')).textContent).toMatch(
            /longer than 1,000 characters/,
        );
    });
});
