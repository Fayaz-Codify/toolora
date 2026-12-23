# Toolora

Online tools for images, documents, text, code and everyday sums. Built as one Laravel application with a React interface.

- Laravel 13, PHP 8.3 or newer
- React 19, TypeScript, Inertia 3 with server rendering
- Tailwind CSS 4, shadcn/ui, Lucide icons
- MySQL 8

Twenty tools are registered. Five of them work today: Image Compressor, Word Counter, JSON Formatter, Percentage Calculator and Password Generator. The other fifteen have a page that says they are in development. [docs/development-checklist.md](docs/development-checklist.md) tracks what is done.

## Set up

You need PHP 8.3+ with `pdo_mysql` and `curl`, Composer, Node 22+ and MySQL 8. The tests also need `pdo_sqlite`.

1. Create the database:

    ```sql
    CREATE DATABASE toolora CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
    ```

2. Copy `.env.example` to `.env` and set `DB_USERNAME` and `DB_PASSWORD`.

3. Install everything, create the tables and add the tools:

    ```bash
    composer setup
    ```

4. Start the site at http://localhost:8000:

    ```bash
    composer dev
    ```

On a development machine the seeder also creates the account `test@example.com` with the password `password`. Emails are written to `storage/logs/laravel.log` until you configure `MAIL_*`.

## Commands

| Command                  | What it does                                                     |
| ------------------------ | ---------------------------------------------------------------- |
| `composer dev`           | Runs the site, queue worker, log viewer and Vite together        |
| `composer ci:check`      | Runs every check: formatting, lint, types, PHPStan and all tests |
| `php artisan test`       | PHP tests, on SQLite in memory                                   |
| `npm test`               | Frontend tests                                                   |
| `npm run check:fix`      | Formats and lints the frontend                                   |
| `php artisan tools:sync` | Adds newly registered tools and categories to the database       |

To run the PHP tests on MySQL, use a database whose contents you can lose:

```bash
DB_CONNECTION=mysql DB_DATABASE=toolora_test php artisan test
```

## Where things are

```
app/Modules/
  Categories/    Category model, page and default content
  Tools/         Tool registry, definitions, search, pages
  Seo/           Page metadata, structured data, sitemap, robots.txt
  Core/          Homepage, pricing, blog, dashboard
config/
  tools.php      Registered tools, popular searches, homepage choices
  site.php       Homepage metadata and questions
resources/js/
  tools/         One folder per working tool
  components/    Shared interface parts
  pages/         One file per page
docs/            Guides and the development checklist
```

Accounts, two-factor login and passkeys come from the official Laravel starter kit and live in its usual folders.

A tool has two halves. Its **definition** in `app/Modules/Tools/Definitions` holds what is true of the code: accepted files, limits, engine, and whether it has been built. Its **database row** holds what can be edited: name, address, texts, order and status. A tool only opens for visitors when the code says it is built, so it can't be switched on by accident.

[docs/adding-a-tool.md](docs/adding-a-tool.md) explains how to add one.

## Deploy

```bash
composer install --no-dev --optimize-autoloader
npm ci && npm run build:ssr
php artisan migrate --force
php artisan tools:sync
php artisan optimize
```

- Serve the site over HTTPS and set `APP_URL` to its public address. The sitemap, canonical links and link previews use it.
- Set `APP_ENV=production` and `APP_DEBUG=false`.
- Keep `php artisan inertia:start-ssr` running under a process manager, and restart it after each deployment. Without it the site still works and keeps its metadata, but page content is only drawn in the browser.
- Behind a load balancer or CDN, set `TRUSTED_PROXIES`.
