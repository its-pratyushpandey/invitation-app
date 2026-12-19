<instructions>
This file will be automatically added to your context.
It serves multiple purposes:
    1. Storing frequently used tools so you can use them without searching each time
    2. Recording the user's code style preferences (naming conventions, preferred libraries, etc.)
    3. Maintaining useful information about the codebase structure and organization
    4. Remembering tricky quirks from this codebase

When you spend time searching for configuration files, tricky code-coupled
dependencies, or other codebase information, add that to this CODER.md file so
you can remember it for next time. Keep entries sorted in DESC order (newest
first) so recent knowledge stays in prompt context if the file is truncated.
</instructions>
<coder>
## 2026-11-29
- Build stability pattern: imported TSX from generated pages may include
  HTML-style boolean attributes (`muted=""`, `playsInline=""`, `loop=""`,
  `controls=""`); convert them to React boolean props.
- Routing/framework baseline: a single React entry in `index.html` mounts
  `src/index.tsx`; Vite resolves `@` to `src`.
- Styling baseline: Tailwind v3 uses `tailwind.css` and `tailwind.config.js`;
  use React attribute conventions in TSX files.
</coder>
