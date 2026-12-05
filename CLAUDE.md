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

## Land on `staging`, release to `main` in batches

Netlify charges 15 credits for every production deploy (any push to `main`)
and nothing for branch or preview deploys. At about 590 pushes a month that
was roughly 8,900 credits against 3,000 included, so `main` is a release
branch now, not a place to land each change.

- **Land work on `staging`.** Push there as soon as the work stands on its
  own. It gets a free branch deploy to test on. Create `staging` from `main`
  if it does not exist.
- **Release by merging `staging` into `main` once per batch**, about once or
  twice a day, or when Eli asks for something live now. Before releasing,
  check other threads for ready work in this repo so it ships in one deploy.
- **Never push a lone tweak, docs change or fix-up to `main`.** It waits for
  the next batch. Get it right on `staging` first.
- **Unless the request says otherwise.** Asked for a branch, a PR, or a
  review first? Do that instead — an explicit instruction beats this default.
