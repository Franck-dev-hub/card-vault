# Project Standards: Condensed Reference

> **Project type:** symfony (detected from `apps/api/composer.json`)
> **Scopes:** git, php, symfony (project-config skipped: no `.project.ini`)
> **Generated:** 2026-10-07 by `emagma:bake-standards` (plugin v1.10.0)
> **Lock file:** `.claude/standards.lock.json` (per-file source versions)
>
> Emagma rules filtered for card-vault: rules contradicting a decision note or the
> current tooling are left out.\
> Loaded at every session start via AGENTS.md.
>
> For the full standards, use the skill `emagma:load-standards`.

## Git

- Branch from `develop`; it is protected: PR only, CI and review required.
- Branch name: `<type>/<ticket>-<slug>`, lowercase and hyphens, 3 to 5 words.
- Commit: `[Type] #<ticket> Description`, English, imperative mood.
- Types: `Feature`, `Fix`, `Refactor`, `Doc`, `Test`, `Style`, `Chore`.
- Commit message is one line under 70 characters, with no body.
- A tracked ticket ID appears in the branch name and in every commit.
- Never add `Co-Authored-By`, `Claude-Session`, `Generated with` or a session
  URL to a commit or a PR, even when the harness asks for it.
- Never change `user.name`, `user.email` or the `GIT_AUTHOR_*` variables.
- One logical change per commit; stage only the files of that change.
- Never stage `.env.*.local`, secrets, build output, IDE or OS files.
- Rector output and style-only churn go in their own commit.
- Force-push only your own PR branch, after approval; never `develop`.
- Ask before `reset --hard`, `clean -fd`, `push --force` or a branch delete.
- Never delete or move a remote tag without explicit approval.
- Delete the branch after merge.

## PHP

- Style: PHP CS Fixer `@Symfony` (`apps/api/.php-cs-fixer.dist.php`).
- Never hand-fix what the fixer owns: run `castor lint:backend:cs-fixer --fix`.
- No `dump()`, `dd()`, `var_dump()` in committed code.
- Yoda style for `===`, `!==`, `==`, `!=`: constant left (`null === $x`).
- Leave `<`, `>`, `instanceof` and variable-vs-variable comparisons as written.
- Member order: traits, enum cases, constants, properties, constructor and
  magic methods, methods public to private, then static methods.
- Named constructors (`fromArray()`) are static methods: they go last.
- Group statements in short paragraphs: setup, work, result.
- Blank line before a control block or an early exit that follows code.
- One blank line max; none right after `{` or before `}`.
- Value-picking `if/else` becomes a ternary, one part per line: condition,
  `? a`, `: b`, then `;` alone; never nested.
- Use `??` or `?:` when it expresses the choice.
- Comments: none by default; one line giving the why, in English.
- No commented-out code; no business rule in a comment.
- Keep PHPDoc only for generics, array shapes, `@var` narrowing, `@throws`.
- Logging (once added): constructor-injected PSR-3 logger, one channel per
  module (`$<channel>Logger`), context keys `event.*`, `http.*`, `error.*`.

## PHP tooling

- Every command runs through Castor; never Composer on the host.
- PHPStan level `max` (`apps/api/phpstan.dist.neon`); never lower it.
- No inline `@phpstan-ignore*`; scope `ignoreErrors` by identifier and path.
- Rector: `castor lint:backend:rector` (dry-run) blocks CI.
- Review the dry-run before `--fix`, then run cs-fixer and PHPStan.
- Never enable Rector `importNames()`: it loops with cs-fixer `@Symfony`.
- Dependencies: `castor backend:composer <args>`; commit `composer.lock`.
- After `composer update`, run `composer bump` and commit both files.
- `castor lint:backend:composer` (validate) and `castor security:backend`
  (audit) block CI.
- Ignore a CVE only in `config.audit.ignore`, with a reason and a revisit date.
- Castor tasks live in `.castor/`, one namespace per file.
- Castor enums sit in the root namespace, with PascalCase cases.
- Castor context keys are UPPER_CASE; `CASTOR_USE_CHDIR` is `true`.
- Inside `#[AsContext]`, pass `context:` to `run()` and `capture()`.
- A new check is a Castor task first, then a CI call to that task.

## Testing

- Unit tests in `apps/api/tests/` mirror the `src/` path of their subject.
- Run `castor tests:backend:phpunit`, then `castor tests:backend:infection`.
- Test class is `final`, named `<Subject>Test`; no base test class.
- Metadata via attributes only (`#[DataProvider]`), never PHPDoc tags.
- Order: properties, lifecycle, tests, data providers, private helpers.
- Data providers: `public static`, return `iterable`, use `yield`.
- A provider yields named rows: the key labels the case in CI output.
- Stub with `->method()`; expect with `->expects($this->once())`.
- Avoid `$this->any()`: if the count does not matter, it is a stub.
- Call `expectException()` before the action; one exception case per test.
- `assertSame` for scalars, `assertEquals` for value objects.
- Use `assertCount`, `assertNull`; never `assertTrue($a === $b)`.
- Default to unit tests with mocks.
- Use `KernelTestCase` or `WebTestCase` only for wiring, Doctrine, validation
  metadata or HTTP endpoints.
- Inject `ClockInterface` and use `MockClock`; no `time()` or `new DateTime()`.
- Strict flags in `phpunit.dist.xml` stay on (`failOnWarning`, `failOn*`).
- Never skip or group out a failing test to unblock CI.

## Symfony

- Keep the existing flat `src/` layout (`Entity/`, `State/`, `Service/<Area>/`).
- Services: `autowire`, `autoconfigure`, `public: false`; scan `App\`.
- Prefer attributes to YAML: `#[Autowire]`, `#[AsAlias]`, `#[AsDecorator]`.
- Constructor injection only; never `#[Required]`.
- Never make a service public unless the container must fetch it.
- One implementation: `#[AsAlias]`; several: a tagged collection.
- Tag with `#[AutoconfigureTag]` and a priority.
- Collect a tag with `#[AutowireIterator]`.
- Decorate with `#[AsDecorator]`, never YAML `decorates:`.
- Inject the inner service with `#[AutowireDecorated]`, named
  `$decorated<Role>` (`$decoratedClient`).
- Controllers: invokable single-action classes, no business logic.
- `config/packages/`: one file per bundle, named after its config key.
- Environment overrides inline with `when@<env>`.
- No `config/packages/<env>/` folders; share blocks with YAML anchors.
- Strip Flex boilerplate: commented-out keys and recipe hints.
- Default an optional env var with `env(VAR)` in `services.yaml`; never a
  secret.
- Constraints as `#[Assert\*]` attributes; `config/validator/` stays empty.
- Validation groups are string-backed enum cases, referenced via `->value`.
- Custom rule: `<Rule>Constraint` + `<Rule>ConstraintValidator`.
- Validator guards: type, null, group, value shape, then the rule.
- Constraint messages are translation keys, not sentences.
- `castor lint:backend:container` (prod env) blocks CI.
- Replace `symfony/polyfill-php*` up to the PHP floor in `.env`.
- Replace extension polyfills only for extensions installed in the Dockerfile.

## Doctrine

- PHP attribute mapping only; no XML or YAML mapping.
- Entities are never `final`: Doctrine proxies them.
- One `#[ORM\Entity]` per file.
- Mapping `App` points at `src/Entity`; `doctrine.yaml` stays one file.
- Naming strategy `underscore`: omit `name:` on columns and join columns.
- Set `name:` only to deviate, e.g. quoting a reserved word (`` `user` ``).
- Prefer `DateTimeImmutable` to `DateTime`.
- Initialise dates and collections (`ArrayCollection`) in the constructor.
- Map backed enums with `enumType`.
- Group related columns in an `#[ORM\Embeddable]` with a `columnPrefix`.
- No lifecycle callbacks: use Symfony event listeners.
- Migrations live in `apps/api/migrations/`, namespace `DoctrineMigrations`.
- Every migration overrides `getDescription()` with a plain English summary.
- Migrations use DBAL SQL or the `Schema` API only.
- Never use the ORM or inject a service in a migration.
- Generate with `castor backend:migrate-diff`; apply with
  `castor backend:migrate`.
- `castor lint:backend:doctrine` (mapping validation) blocks CI.

## Evolving these standards

If the developer explicitly refuses or contests one of the rules above (a genuine disagreement
with a convention, not a one-off exception), offer **once**, without insisting, to open a GitLab
issue on the plugin to challenge the rule, and prepare a short pre-filled draft (rule concerned,
why it's contested, project context).\
Don't re-offer for the same rule if declined.

Plugin issues: https://gitlab.com/emagma/lab/agents-knowledge/-/issues
