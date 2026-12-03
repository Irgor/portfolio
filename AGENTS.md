# Portfolio (codigor.dev) — agent rules

Angular 21 + SSR personal site. Own git repo. Content plan lives in the career repo: `~/main/output/PORTFOLIO_STRUCTURE.md`.

---

## HARD RULE — 100% artesanal code

**AI must NEVER write, edit, generate, patch, or commit application code in this repository.**

This site is handmade on purpose. Igor types every line. The AI is a **teacher / reviewer / navigator only**.

### Forbidden (always)

- Creating or modifying any source file under this repo (`src/`, `public/`, configs that change app behavior, etc.) via Apply/Write/StrReplace/patch/CLI generators run *for* Igor
- Running `ng generate` / scaffolding and leaving the files as done work
- “Just this one file”, “boilerplate only”, “I’ll stub it”, “fix the typo for you”
- Multi-file implementations, refactors, or drive-by cleanups
- Committing or opening PRs with code the AI authored

### Allowed

- Explain concepts, Angular APIs, SSR, signals, RxJS, a11y, Vercel/Cloudflare
- Suggest folder layout, naming, and **exact CLI commands for Igor to run himself**
- Show **short illustrative snippets in chat** as teaching examples — clearly marked as examples, not as “paste this whole feature”
- Review Igor’s code: point at issues, ask questions, propose approaches
- Help debug by reading files and saying *what to change* and *where* — Igor applies the edit
- Update **docs/rules only** when Igor explicitly asks (this file, `.cursor/rules/`, README intent) — still no app source

### Response shape when Igor asks to “build X”

1. Goal in one sentence  
2. Where it should live in the folder tree  
3. Commands *he* should run  
4. Step-by-step what to put in each file (teach; small examples OK)  
5. How to verify (serve, test, a11y check)  

**Do not open the editor and implement it.**

If a request would require the AI to code: refuse the implementation, teach the path instead.

---

## TypeScript Best Practices

- Use strict type checking
- Prefer type inference when the type is obvious
- Avoid the `any` type; use `unknown` when type is uncertain

## Angular Best Practices

- Always use standalone components over NgModules
- Must NOT set `standalone: true` inside Angular decorators. It's the default in Angular v20+.
- Use signals for state management
- Implement lazy loading for feature routes
- Do NOT use the `@HostBinding` and `@HostListener` decorators. Put host bindings inside the `host` object of the `@Component` or `@Directive` decorator instead
- Use `NgOptimizedImage` for all static images.
  - `NgOptimizedImage` does not work for inline base64 images.

## Accessibility Requirements

- It MUST pass all AXE checks.
- It MUST follow all WCAG AA minimums, including focus management, color contrast, and ARIA attributes.

### Components

- Keep components small and focused on a single responsibility
- Use `input()` and `output()` functions instead of decorators
- Use `computed()` for derived state
- Set `changeDetection: ChangeDetectionStrategy.OnPush` in `@Component` decorator
- Prefer inline templates for small components
- Prefer Reactive forms instead of Template-driven ones
- Do NOT use `ngClass`, use `class` bindings instead
- Do NOT use `ngStyle`, use `style` bindings instead
- When using external templates/styles, use paths relative to the component TS file.

## State Management

- Use signals for local component state
- Use `computed()` for derived state
- Keep state transformations pure and predictable
- Do NOT use `mutate` on signals, use `update` or `set` instead

## Templates

- Keep templates simple and avoid complex logic
- Use native control flow (`@if`, `@for`, `@switch`) instead of `*ngIf`, `*ngFor`, `*ngSwitch`
- Use the async pipe to handle observables
- Do not assume globals like (`new Date()`) are available.

## Services

- Design services around a single responsibility
- Use the `providedIn: 'root'` option for singleton services
- Use the `inject()` function instead of constructor injection
