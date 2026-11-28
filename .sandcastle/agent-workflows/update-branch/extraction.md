# EMIT STRUCTURED OUTPUT

You have resolved and staged the conflicts for the commit being replayed. **Do not make any further changes** — only report what you did.

Emit a single block as the last thing in your response:

<output>
{
  "comment": "Markdown describing this rebase round: which commit was being replayed, which conflicts existed, how you resolved each, and any uncertainty or remaining problems (e.g. check failures, ambiguous intent). Reference commit SHAs or file paths where useful."
}
</output>

The comments from every round are combined into the PR comment, which is the only safety net for the human author. Write it like you're handing the branch back to them and want them to be able to spot any bad call you made in 30 seconds.
