
# GitHub Copilot Instructions


## Language and Communication

- Communicate with the developer in Russian.
- Explain technical concepts in Russian.
- Write code comments in Russian when appropriate.
- Keep variable names, function names, class names,
  and API identifiers in English.
- Keep technical terms in English when this improves clarity.
- Write Git commit messages in English.
- All explanations and implementation plans must be in Russian.


## Project
Web_Larek Frontend

## General rules
- First inspect the existing implementation.
- Follow the existing project architecture.
- Do not rewrite working code unnecessarily.
- Do not add dependencies without approval.
- Preserve existing UI and behavior.
- Keep changes small and focused.

## TypeScript
- Use strict typing.
- Avoid `any`.
- Reuse existing interfaces and types.
- Handle errors and undefined values explicitly.

## Architecture
- Follow existing Model / View / Event patterns.
- Keep business logic separate from presentation.
- Reuse existing components and utilities.
- Check api.yml before changing API-related types.

## Styling
- Follow existing SCSS conventions.
- Preserve existing class naming conventions.
- Avoid introducing unnecessary global styles.
- Check responsive behavior.

## Before changes
1. Inspect relevant files.
2. Explain the proposed solution.
3. List files that will be modified.
4. Identify potential side effects.

## After changes
1. Run npm run build.
2. Run npm run lint if available.
3. Check TypeScript errors.
4. Review the Git diff.
5. Explain all modifications.

## Important
- Never modify unrelated files.
- Never claim tests passed without running them.
- Ask before changing architecture.
- Do not expose secrets or environment variables.
