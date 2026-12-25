# Adding a tool

A tool that runs in the browser takes a definition, a workspace and tests. A tool that runs on the server or through an AI provider also needs a processor.

## 1. Write the definition

Create a class in `app/Modules/Tools/Definitions/<Category>` that extends `ToolDefinition`. `WordCounter` is a short example.

| Method         | What it returns                                                                                                             |
| -------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `key()`        | Permanent identifier such as `text.word-counter`. Never change it after release                                             |
| `category()`   | One of `CategoryKey`                                                                                                        |
| `engine()`     | The technology that does the work. It decides whether the tool runs in the browser, on the server or through an AI provider |
| `input()`      | Accepted files and limits, or the text limit                                                                                |
| `output()`     | What comes out                                                                                                              |
| `content()`    | Name, address, texts, search words, questions and answers                                                                   |
| `tier()`       | Free unless you override it                                                                                                 |
| `dailyLimit()` | Free uses per day, or null for no limit. Nothing enforces it yet                                                            |

Leave `workspace()` out until the tool works. Until then its page says it is in development and search engines are asked not to index it.

If the icon is new, add it to `resources/js/components/tools/tool-icon.tsx`.

## 2. Register it

Add the class to `definitions` in `config/tools.php`, then run:

```bash
php artisan tools:sync
```

This adds the database row. From then on the row decides the name, address and texts, so later changes to `content()` don't reach a tool that already exists.

## 3. Build the workspace

Create `resources/js/tools/<folder>/index.tsx` with a default export that takes `WorkspaceProps`. It is found by its folder name and loaded only when someone opens the tool.

Keep the work itself in a separate file without React, so it can be tested on its own. Read limits from `tool.input` instead of repeating them.

Shared parts in `resources/js/components/tools`:

- `FileDropzone` for choosing and dropping files
- `RangeField` and `ChoiceGroup` for settings
- `CopyButton` for results

`downloadBlob` is in `lib/download.ts`, and `selectFiles` in `lib/file-validation.ts` sorts out files the tool can't take.

## 4. For server and AI tools: write a processor

Implement `ToolProcessor` and return its class name from `processor()`. A processor gets validated input, throws when something fails, and does not touch HTTP, sessions or the database.

The queue jobs, uploads and temporary storage that will run processors belong to phase 2 and don't exist yet, so no server tool can be finished before then.

## 5. Switch it on

Return the folder name from `workspace()` and run `php artisan tools:sync` again to set the release date. Do this only after using the tool in a browser with real input, including files that are damaged, empty or too large.

## 6. Test it

- Put tests for the logic next to it, as in `format-json.test.ts`.
- `ToolDefinitionsTest` already checks that every registered tool has its workspace, icon, instructions, questions, and its own title and description.
- Run `composer ci:check`.
