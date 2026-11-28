# Sandcastle agent workflows

Label-driven Claude Code agents running in GitHub Actions, vendored from
[mattpocock/sandcastle](https://github.com/mattpocock/sandcastle) (MIT, see
`agent-workflows/LICENSE`).

- Upstream source: `mattpocock/sandcastle@9ba134ec1218c5dbeb8afd751bbeba5bee9e989d` (`main`, 2026-11-28)
- Package: `@ai-hero/sandcastle` 0.14.1 (published npm build), run with `tsx` 4.23.15
- Copied: every upstream `.github/workflows/agent-*.yml` and
  `.sandcastle/agent-workflows/**` (minus `explore/batch.test.ts`)

## Workflows and labels

| Label                 | On     | Workflow                  | What happens                                                                                             |
| --------------------- | ------ | ------------------------- | -------------------------------------------------------------------------------------------------------- |
| `agent:explore`       | issues | `agent-explore.yml`       | Triages every open `agent:explore` issue in one batch; hands each to `agent:implement`, `ready-for-human`, or `agent:blocked`, or closes duplicates |
| `agent:implement`     | issue  | `agent-implement.yml`     | Implements a standalone issue on `agent/issue-<n>-<slug>`, opens a draft PR, adds `agent:review`          |
| `agent:implement`     | PR     | `agent-implement-pr.yml`  | Addresses review feedback on an open PR                                                                  |
| `agent:review`        | PR     | `agent-review.yml`        | Reviews the PR, may push a fix commit, posts a review, marks it ready                                    |
| `agent:update-branch` | PR     | `agent-update-branch.yml` | **Rebases** the PR onto its base; the agent resolves conflicts commit by commit                          |
| `agent:in-progress`   | —      | all                       | Set while a run is active                                                                                |
| `agent:blocked`       | —      | all                       | Set on failure, with a comment giving the reason                                                         |
| `ready-for-human`     | —      | explore                   | Explore verdict: needs a human                                                                           |

Create the labels (missing ones only; existing labels and their colors are kept):

```sh
pnpm sandcastle:labels --dry-run              # read-only, no network
pnpm sandcastle:labels --repo OWNER/REPO      # needs an authenticated gh
```

The list lives in `.github/sandcastle-labels.json`. Metadata is upstream's,
except the `agent:update-branch` description (upstream has none).

## Required setup (manual)

1. **Secret `CLAUDE_CODE_OAUTH_TOKEN`** (required): Claude Code OAuth token
   (`claude setup-token`). Used only by the agent steps.
2. **Secret `AGENT_PAT`** (recommended): fine-grained PAT for this repo with
   Contents, Issues and Pull requests read/write. Used to check out and push
   agent branches, create PRs, and hand off labels. Labels added with
   `GITHUB_TOKEN` do **not** trigger other workflows, so without the PAT the
   implement → review and explore → implement hand-offs stop (the label is
   added but nothing runs; re-add it by hand).
3. **Without `AGENT_PAT`**, PR creation falls back to `GITHUB_TOKEN`, which also
   needs **Settings → Actions → General → Workflow permissions → Allow GitHub
   Actions to create and approve pull requests**. That setting is currently
   off for this repository.
4. Create the labels (above).

## Adaptations from upstream

- Runtime: `voidzero-dev/setup-vp` (as in `ci.yml`) installs Node from
  `.node-version`, the pinned pnpm, and runs `pnpm install --frozen-lockfile`
  in every job, including explore's `apply` job. Scripts run with the local
  tsx (`vp exec tsx`). The upstream library `npm run build` step is removed.
- Actions versions match `ci.yml` (`checkout@v6`, `upload-artifact@v6`).
- Prompts use this repo's commands (`vp check`, `vp -C apps/web test <filter>`,
  `vp run -r test`) and docs (`AGENTS.md`, `.claude/skills/`), not upstream's
  `GLOSSARY.md`, ADRs or `CODING_STANDARDS.md`.
- **Rebase-only history:** `update-branch` runs `git rebase origin/<base>`
  instead of merging. On each conflicted commit the agent resolves and stages
  files only; the script runs `git rebase --continue` (or `--skip` for
  emptied commits), loops until no rebase is in progress, and checks the result
  contains the base, has no merge commits, and has no conflicts. The workflow
  pushes with `--force-with-lease` against the PR head SHA it checked out.
- `agent-implement.yml`: new branches are pushed with a plain `git push`
  (upstream used `--force`). PR creation uses
  `GH_TOKEN: AGENT_PAT || GITHUB_TOKEN`, `set -euo pipefail`, and validates
  the PR number before it is written as an output; a failure marks the issue
  blocked and skips the review hand-off.
- Every agent run uses `noSandbox()`.
- `pnpm-workspace.yaml` denies esbuild's postinstall (`allowBuilds`); tsx uses
  esbuild's prebuilt optional binary.

## Security

`noSandbox()` runs the agent **directly on the runner**, with its credentials,
environment and filesystem. Only run these workflows on trusted code, on
ephemeral GitHub-hosted runners. Guards kept from upstream:

- Review and implement-PR use `pull_request` (not `pull_request_target`), so
  fork PRs get no secrets and a read-only token.
- Update-branch uses `pull_request_target` (it must run when the PR has
  conflicts) and runs only for same-repo PRs.
- Explore's agent job is read-only and has no GitHub token; a separate job
  validates its plan against the batch uploaded before the agent ran, then
  applies it.

## Maintenance

- Type-check the vendored scripts: `pnpm sandcastle:typecheck`. Format and
  lint ignore `.sandcastle/**` so the code stays close to upstream.
- To update: re-copy the files above from a newer upstream SHA, re-apply the
  adaptations, run `pnpm sandcastle:typecheck` and `actionlint`, and update the
  SHA and versions here. Upstream `main` can be ahead of the npm package.
