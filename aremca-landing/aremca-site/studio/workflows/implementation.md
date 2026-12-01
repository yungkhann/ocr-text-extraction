# Incremental implementation

Build one complete visitor path, then expand. Use semantic HTML, accessible names and visible focus, reusable tokens/components, robust loading/error/empty states, and real responsive composition. Use supplied content. Do not leave links, buttons or forms that appear functional but silently do nothing. A demo or mocked backend must be identified in the handoff and, when necessary for visitors, in the product.

Respect the stack and package manager. Check official docs for uncertain APIs. Keep secrets out of client bundles and evidence. Sanitize user-controlled HTML, validate server inputs, and handle auth/CSRF/rate limits when those features exist. Review meaningful code changes against the plan and project standards. Optional ECC or Matt Pocock review skills supplement this; they are not runtime dependencies.

Start the preview bound to loopback and record its command and port. Avoid reusing or killing unrelated processes. Run checks through `node scripts/checks.mjs`. If a build generates tracked source, finish generation before verification and rerun checks after changes.

Maintain `sourcePaths` whenever architecture expands. Add test selectors where stable semantic queries are insufficient. Browser smoke steps use CSS selectors; target stable UI contracts rather than generated class names.
