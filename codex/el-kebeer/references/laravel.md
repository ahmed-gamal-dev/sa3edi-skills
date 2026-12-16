# Laravel / PHP: cheap ways to get the answer

Ask the framework, do not read the code to rebuild what it already knows.

- Routes: `php artisan route:list --except-vendor --path=<prefix>` (add `--json` + `jq` to pick fields). Not: reading `routes/*.php` and controllers.
- A model's columns, casts, relations: `php artisan model:show <Model>`. Not: reading migrations one by one.
- A table: `php artisan db:table <table>`; overview: `php artisan db:show`. Not: opening every migration.
- Pending migrations: `php artisan migrate:status | grep -v Ran`. Not: full status output.
- Config value: `php artisan config:show <file>.<key>` or `php artisan tinker --execute='dump(config("x.y"));'`. Not: reading `config/*.php`.
- Env / versions: `php artisan about --only=environment`. Not: reading `composer.lock`.
- Installed package version: `composer show <vendor/pkg> | head -5`. Not: reading `composer.lock`.
- Quick check of an expression: `php artisan tinker --execute='...'`. Not: writing a temp route.

## Tests
- Run the narrowest thing: `php artisan test --compact --filter=<TestName>` or one file path.
- Whole suite only at the end: `php artisan test --compact --stop-on-failure` (add `--parallel` if the project uses it).
- Pest: `./vendor/bin/pest --compact --bail`. PHPUnit: `--stop-on-failure --no-progress`.
- Long or flaky output: wrap it, `scripts/kb-run.sh -- php artisan test --compact`.

## Logs and errors
- Never read `storage/logs/laravel.log` whole. One exception is ~50 lines of stack trace.
- Latest error only: `grep -nE 'local.ERROR|production.ERROR' storage/logs/laravel.log | tail -5`, then read ~15 lines from that line number.
- Stack traces: the first frame inside `app/` is almost always the answer; ignore `vendor/` frames.
- Repeated errors: `grep -o 'ERROR: [^{]*' storage/logs/laravel.log | sort | uniq -c | sort -rn | head`.

## Code style and static analysis
- `./vendor/bin/pint --dirty` (changed files only). `--test` to check without writing.
- PHPStan/Larastan: `--no-progress --error-format=raw`, and pass the changed paths, not the whole project.

## Composer / npm
- `composer install --no-progress --no-interaction -q`, `npm ci --silent`. Their progress output is pure waste.
- Build assets: `scripts/kb-run.sh -- npm run build`.

## Never read whole
`vendor/`, `node_modules/`, `composer.lock`, `package-lock.json`, `storage/logs/*`, `storage/framework/*`, `bootstrap/cache/*`, `public/build/*`, compiled Blade views. To study a vendor class: grep for the method, then read that line range.

## Finding code
- Start from the route: `route:list --path=...` gives the controller@method, then read only that method.
- Livewire/Filament/Nova resources are large; grep the method or field name first.
- Existing MCP first: if the project already has Laravel Boost (or another Laravel MCP) installed, use its schema/route/log tools instead of building one.

## Worth turning into a tool (see tool-builder.md)
Repeated "show me the last error", "schema of table X", "which route hits this controller", queue/failed-jobs summaries, Horizon or Telescope lookups.
