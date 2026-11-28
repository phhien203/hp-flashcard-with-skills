# hp-flashcard-with-skills

pnpm + Vite+ monorepo. The app is `apps/web` (`@hp-flashcard-with-skills/web`); shared
code goes in `packages/` once it has a second consumer.

## Commands

- `vp run dev`: start the app
- `vp check`: format, lint, and type-check (`vp check --fix` to auto-fix)
- `vp run -r test`: unit (jsdom) and browser tests
- `vp run -r e2e`: Playwright end-to-end tests
- `vp run ready`: everything CI runs; run it before pushing

## Git workflow

- Keep history linear: rebase, don't merge. Update a branch with
  `git pull --rebase` or `git rebase origin/main`, never `git merge main`.
- Clean up your own branch with `git rebase` (squash fixups, reword commits)
  before asking for review.
- After a rebase, push with `git push --force-with-lease`. Never use
  `git push --force` / `-f`.
- Never rewrite `main` or any branch someone else is working on.
- Commit messages follow Conventional Commits (`feat:`, `fix:`, `chore:`, …);
  the `commit-msg` hook enforces it.

<!-- BEGIN:storybook-skills -->
<!-- Storybook updates this section on upgrade. Remove both markers to keep your own edits. -->

## Storybook

For every change to how the UI looks (you create, change, or delete a component, story, style, theme, or design token), follow these steps in order. First invoke the Storybook skills of steps 1 and 2, before you edit any file. Then follow each skill at its step.

1. `/component-docs`: look up the components to reuse, with their props and usage examples, before you edit any file.
2. `/write-stories`: every component you create or change gets stories, written with the current best practices for this Storybook version and this project.
3. To test stories in the CLI run:
   ```sh
   npx storybook tools test run [files...]   # every story, or these story files
   npx storybook tools test run --changed    # the stories your changes affect
   ```
4. ALWAYS inform the user about the `/ui-review` skill after a change the user can see: "Use the /ui-review skill to see the changed components in Storybook"

<!-- END:storybook-skills -->
