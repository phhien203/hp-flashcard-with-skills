// Adapted from mattpocock/sandcastle (MIT, see ../LICENSE): this repository is
// rebase-only, so the branch is rebased onto its base instead of merging the
// base into it. The agent resolves each conflicted commit; this script drives
// `git rebase --continue` and verifies the result. The workflow pushes with
// --force-with-lease against the head SHA it checked out.
import * as fs from "node:fs";
import * as path from "node:path";
import { execFileSync } from "node:child_process";
import * as sandcastle from "@ai-hero/sandcastle";
import { noSandbox } from "@ai-hero/sandcastle/sandboxes/no-sandbox";
import {
  asRecord,
  asString,
  claudeAgent,
  fail,
  required,
  sh,
  standardSchema,
  writeText,
} from "../shared/common";
import { runWithExtraction } from "../shared/run-with-extraction";

interface UpdateBranchOutput {
  readonly comment: string;
}

const updateBranchOutputSchema = standardSchema<UpdateBranchOutput>((value) => {
  const record = asRecord(value, "update-branch output");
  return { comment: asString(record.comment, "comment") };
});

const PR_NUMBER = required("PR_NUMBER");
const BRANCH = required("BRANCH");
const BASE_REF = required("BASE_REF");

/** Upper bound on agent-resolved commits, so a runaway rebase cannot loop. */
const MAX_ROUNDS = 25;

// Never open an editor for reworded/continued commits.
const gitEnv = { ...process.env, GIT_EDITOR: "true" };

/** Runs git; returns true on exit 0, false otherwise. Output goes to the log. */
const git = (args: string[]): boolean => {
  try {
    execFileSync("git", args, { stdio: "inherit", env: gitEnv });
    return true;
  } catch {
    return false;
  }
};

const unresolvedFiles = (): string[] =>
  sh("git diff --name-only --diff-filter=U")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

const gitPath = (name: string): string =>
  sh(`git rev-parse --git-path ${name}`).trim();

const rebaseInProgress = (): boolean =>
  fs.existsSync(gitPath("rebase-merge")) ||
  fs.existsSync(gitPath("rebase-apply"));

const nothingStaged = (): boolean => {
  try {
    execFileSync("git", ["diff", "--cached", "--quiet"], { stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
};

const abortAndFail = (message: string): never => {
  if (rebaseInProgress()) git(["rebase", "--abort"]);
  return fail(message);
};

try {
  execFileSync("git", ["fetch", "origin", BASE_REF], { stdio: "inherit" });

  const preRebaseSha = sh("git rev-parse HEAD").trim();
  const baseSha = sh(`git rev-parse origin/${BASE_REF}`).trim();

  const mergeBase = sh(`git merge-base HEAD origin/${BASE_REF}`).trim();
  if (mergeBase === baseSha) {
    writeText(
      "comment.md",
      `\`agent:update-branch\`: branch is already up to date with \`origin/${BASE_REF}\`. No rebase needed.`,
    );
    writeText("should_push.txt", "false");
    console.log("Already up to date — nothing to do.");
    process.exit(0);
  }

  const shortBase = baseSha.slice(0, 7);
  const comments: string[] = [];
  let round = 0;

  // Start the rebase; every stop afterwards is handled in the loop.
  if (!git(["rebase", `origin/${BASE_REF}`]) && !rebaseInProgress()) {
    fail(`git rebase origin/${BASE_REF} failed to start.`);
  }

  // Consecutive stops without conflicts; guards against a stuck rebase.
  let idleStops = 0;

  while (rebaseInProgress()) {
    const conflicts = unresolvedFiles();

    if (conflicts.length === 0) {
      // Stopped without conflicts: typically the replayed commit became empty
      // (its changes already exist on the base), so skip it; otherwise go on.
      idleStops += 1;
      if (idleStops > 3) {
        abortAndFail("Rebase stopped repeatedly without conflicts — aborted.");
      }
      git(["rebase", nothingStaged() ? "--skip" : "--continue"]);
      continue;
    }
    idleStops = 0;

    round += 1;
    if (round > MAX_ROUNDS) {
      abortAndFail(
        `Rebase still conflicting after ${MAX_ROUNDS} agent rounds — aborted.`,
      );
    }

    console.log(
      `Round ${round}: conflicts in ${conflicts.length} file(s) — invoking agent.`,
    );

    const result = await runWithExtraction({
      name: `update-branch-pr-${PR_NUMBER}-round-${round}`,
      agent: claudeAgent(),
      sandbox: noSandbox(),
      logging: { type: "stdout" },
      promptFile: path.join(import.meta.dirname, "prompt.md"),
      promptArgs: {
        PR_NUMBER,
        BRANCH,
        BASE_REF,
        ROUND: String(round),
      },
      output: sandcastle.Output.object({
        tag: "output",
        schema: updateBranchOutputSchema,
      }),
      extractionPrompt: fs.readFileSync(
        path.join(import.meta.dirname, "extraction.md"),
        "utf8",
      ),
    });

    if (!rebaseInProgress()) {
      fail(
        "Agent ended the rebase itself (continue/abort) — refusing to push an unverified result.",
      );
    }
    const left = unresolvedFiles();
    if (left.length > 0) {
      abortAndFail(`Agent left unresolved conflicts in:\n${left.join("\n")}`);
    }

    comments.push(`### Round ${round}\n\n${result.output.comment}`);

    // Continue to the next commit; a non-zero exit with new conflicts is
    // expected and handled by the next loop iteration.
    if (nothingStaged()) {
      git(["rebase", "--skip"]);
    } else {
      git(["rebase", "--continue"]);
    }
  }

  const postSha = sh("git rev-parse HEAD").trim();
  if (postSha === preRebaseSha) {
    fail("Rebase produced no change — branch still at its original HEAD.");
  }
  if (!git(["merge-base", "--is-ancestor", `origin/${BASE_REF}`, "HEAD"])) {
    fail(`Rebased HEAD does not contain origin/${BASE_REF}.`);
  }
  const currentBranch = sh("git rev-parse --abbrev-ref HEAD").trim();
  if (currentBranch !== BRANCH) {
    fail(`Expected to be on ${BRANCH} after the rebase, found ${currentBranch}.`);
  }
  if (unresolvedFiles().length > 0) {
    fail("Unresolved conflicts remain after the rebase.");
  }
  const merges = sh(`git rev-list --merges origin/${BASE_REF}..HEAD`).trim();
  if (merges) {
    fail("Rebased branch contains merge commits — history must stay linear.");
  }

  const header =
    round === 0
      ? `\`agent:update-branch\`: rebased \`${BRANCH}\` onto \`origin/${BASE_REF}\` (\`${shortBase}\`) cleanly — no conflicts.`
      : `\`agent:update-branch\`: rebased \`${BRANCH}\` onto \`origin/${BASE_REF}\` (\`${shortBase}\`); the agent resolved conflicts in ${round} commit(s).`;
  writeText("comment.md", [header, ...comments].join("\n\n"));
  writeText("should_push.txt", "true");
  console.log(`Rebase complete. Wrapper will push ${postSha} with --force-with-lease.`);
} catch (error) {
  abortAndFail(error instanceof Error ? error.message : String(error));
}
