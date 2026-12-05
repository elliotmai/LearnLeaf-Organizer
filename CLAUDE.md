# Working with Claude here

## End every response with What's Next

The last thing in every reply is a short block naming who owns the next step.
It is what gets read on a wall display across a room, and the project
dashboard parses the owner out of it.

```
**What's Next**
YOU: <the single next thing the human must do>
CLAUDE: <what I will do next, if anything>
NOTHING: everything here is done
```

Rules that make it useful rather than decorative:

- **One line per owner, at most one each.** A list of five things is a status
  report, not a next step. If several are outstanding, name the one that
  unblocks the rest.
- **`YOU:` is an instruction, not a summary.** "19 commits deployed to main"
  describes the past. "Trigger the Netlify deploy on main" is a next step. If
  the human has nothing to do, do not write a `YOU:` line at all.
- **Say `NOTHING` when it is true.** A block that always finds something for
  someone to do teaches people to ignore it.
- **Keep it under about 15 words.** It has to survive being summarized into
  the session's status line, which is where the dashboard actually reads it.

## Branches: sandbox, dev, main

Netlify charges 15 credits for every production deploy and nothing for
branch or preview deploys. About 590 pushes a month to `main` cost roughly
8,900 credits against 3,000 included, so `main` only moves in batches.

- **`main` is prod.** It is the only branch that makes a production deploy.
  Do not push or merge to it except to release (below).
- **`dev` is the integrated staging branch.** Land finished work here: push
  to `dev` or open PRs into it. It gets a free branch deploy to test on.
- **`sandbox` is for experiments.** Free branch deploy, may be reset to `dev`
  at any time. Nothing on it ships until it is merged into `dev`.
- **Release by merging `dev` into `main`**, one batch about once or twice a
  day. Before releasing, check other threads for ready work in this repo so
  it ships in one deploy.
- **Urgent fix?** When Eli says it is urgent or production is broken, merge
  `dev` (or the fix) to `main` right away and say so. Otherwise it waits for
  the batch.
- **Never push a lone tweak, docs change or fix-up to `main`.**
- **Unless the request says otherwise.** An explicit instruction beats this
  default.
- Netlify needs branch deploys on for `dev` and `sandbox` (Site configuration,
  then Build and deploy, then Branches and deploy contexts). Previews and
  branch deploys cost 0 credits.
