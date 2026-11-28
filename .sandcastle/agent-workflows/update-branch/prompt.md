# TASK

PR #{{PR_NUMBER}} (branch `{{BRANCH}}`) is being rebased onto its base `origin/{{BASE_REF}}`. This repository keeps history linear: branches are rebased, never merged. The wrapper ran `git rebase origin/{{BASE_REF}}`, and it stopped with conflicts while replaying a commit (round {{ROUND}}). Your job is to resolve the conflicts for **this commit only**, stage the result, and describe what you did.

# CONTEXT

Read `AGENTS.md` (commands and git workflow) before resolving anything substantive.

<pr-view>

!`gh pr view {{PR_NUMBER}}`

</pr-view>

<rebase-status>

!`git status`

</rebase-status>

<commit-being-replayed>

!`git log -1 --format='%H %s' REBASE_HEAD`

</commit-being-replayed>

<conflicting-files>

!`git diff --name-only --diff-filter=U`

</conflicting-files>

# RESOLUTION POLICY

Always resolve. Do not leave conflict markers, and do not leave files unstaged.

For each conflicting hunk:

1. **Investigate intent on both sides** before choosing a resolution. During a rebase, "ours" is `origin/{{BASE_REF}}` plus the PR commits already replayed, and "theirs" is the PR commit being replayed (`REBASE_HEAD`). Use `git show REBASE_HEAD`, and `git log -p --follow -- <path>` on `origin/{{BASE_REF}}`, to see how each side reached this state. Read the commit messages. If a commit references an issue, pull it with `gh issue view <n>`.
2. **Pick the resolution that preserves both intents** wherever possible. Where the intents are incompatible, pick the one that best matches the PR's stated goal (in `<pr-view>` above) and note the trade-off in your comment.
3. **Do not invent new behaviour.** Your job is reconciliation, not feature work. If a sensible resolution requires writing new logic that wasn't on either side, that's a signal to flag uncertainty rather than to be creative.

After resolving, run whatever checks you think are warranted — `vp check` is fast and catches most resolution mistakes; `vp run -r test` if you want stronger confidence. Later PR commits have not been replayed yet, so failures may be fixed by them. If something is broken in this commit's scope, fix what you can; if you can't, flag it clearly in the comment.

# FINISH

Stage every resolved file with `git add <path>`.

The wrapper continues the rebase. You must NOT run `git rebase --continue`, `git rebase --skip`, `git rebase --abort`, `git commit`, `git merge`, `git reset`, `git checkout <branch>`, or `git push`. Never merge `{{BASE_REF}}` into the branch.
