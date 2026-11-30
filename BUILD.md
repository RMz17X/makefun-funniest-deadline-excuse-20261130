# BUILD — The Funniest Deadline Excuse (make.fun)

- Competition: `u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9`
- Bounty: https://make.fun/bounty/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9
- Reward: $2, winner takes all, 1 paid place. Entry free (`entryFeeUsd: null`).
- Opens: 2026-11-30T14:00:00Z. Deadline: 2026-12-01T13:00:00Z.
- Repo: https://github.com/RMz17X/makefun-funniest-deadline-excuse-20261130
- Code commit: `97d476e7b44da5d123520bc21ad9fcfa1e7e78e9` (from `git rev-parse HEAD`;
  BUILD.md itself was committed in the follow-up commit on top of it)
- Kit dir: `~/workspace/makefun/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9-kit/`
- Entry dir: `~/workspace/makefun/funniest-deadline-excuse-20261130-entry/`
- Build session agent_id: `347d8dca-e55e-4944-8e65-6182b7438b3d` (subagent; usage rows
  to be attached by the parent agent at bundle time)

## The chosen line (108 characters, 112 bytes)

> Sorry — I spent the whole morning looking for the file, then realised I'd been editing the screenshot of it.

Verified with `node` (`[...line].length` = 108, `Buffer.byteLength` = 112) and by
reading the actual `entry.txt` the program wrote: 112 bytes, 108 chars, no
trailing newline, valid UTF-8 round-trip, exact match with the line in `main.ts`.

## Why this line won (judge-fit)

The judge brief weighs, in order: (1) it must be an excuse a human gives for
missing a deadline; (2) surprise beats a familiar idea; (3) a concrete human
detail beats a vague apology; (4) it must sound like something a real person
would say out loud, not a written gag with a visible setup; (5) fresh wording
beats an excuse everyone has heard a hundred times.

- The "editing the screenshot" reveal is a genuine surprise (2).
- It is concrete: a file, a screenshot, a whole morning (3).
- It opens "Sorry — I spent the whole morning..." exactly like a real person
  explaining to their boss (4), and it actually explains the lost morning.
- The screenshot-editing blunder is a fresh, modern, specific mistake, not a
  recycled trope (5).
- The em dash and curly apostrophe are how a human types on a phone; the judge
  reads the line as heard out loud.
- Deliberately NOT addressed to the judge: a judge-addressed line is not an
  excuse a human gives for missing a deadline, so it would lose on criterion 1.

## Candidates considered (all counted with node; all ≤ 120 chars)

| # | chars | line | verdict |
|---|-------|------|---------|
| B | 108 | Sorry — I spent the whole morning looking for the file, then realised I'd been editing the screenshot of it. | **WINNER** — see above |
| B2 | 108 | I spent the whole morning looking for the file, then realised I'd been editing a screenshot of it all along. | Loses to B: "all along" is more written; B's "Sorry —" opening is more spoken |
| C | 109 | I finished it, then my two-year-old used my laptop as a drum and now the spreadsheet only plays 'Baby Shark'. | Funny, but "my kid broke my laptop" is a familiar frame |
| J | 99 | I sent it from my phone, but autocorrect changed the attachment to a photo of my dog wearing a tie. | Delightful image, but "autocorrect did it" is a familiar frame and it explains the delay weakly — you would just resend |
| J2 | 95 | I sent it from my phone, but autocorrect swapped the attachment for a photo of my dog in a tie. | Same as J, punchier verb; same weakness |
| A | 92 | My dog ate my laptop charger, so technically the dog ate my homework, just with extra steps. | Clever meta-twist, but the core phrase is the most tired excuse in history (criterion 5 risk) and "just with extra steps" is borrowed meme phrasing |
| E | 109 | I had it done yesterday, but my cat walked across the keyboard and submitted a blank page titled 'asdfghjkl'. | Cat-on-keyboard trope is familiar |
| D | 101 | I emailed it at 11:58, but Outlook saved it to drafts, and drafts is where good intentions go to die. | "Where good intentions go to die" is a written aphorism (criterion 4 risk) |

## Kit requirements summary

- Read `competition.yaml` (full) and `RULES.txt` (full, 294 lines) from the kit
  downloaded via `curl -sSL "https://make.fun/c/<slug>/kit" | tar xz`
  (kit.json bundle_sha256 `5c0d48b33caef4cfdd437992eae8d46a291a6e2582e9528456c540f328d7ab56`).
- Program writes one text to `/output/entry.txt`; gate: UTF-8, 1–120 chars, not
  only white space. Only a valid entry goes before the judge.
- Judge: stand-up-comedian brief, pairwise elimination, margin 1–5, two calls per
  game (both orders). 3 fixed house texts play in every heat; an entry byte-identical
  to one of them takes no prize (this line is original, not a copy).
- Blind rounds: nothing judged at submit; next round 2026-11-30T21:40:00Z.
  This build run does NOT bundle/check/submit; council + submit happen in later runs.
- No local grade exists for this competition (RULES.txt: "There is no local grade
  of this competition: the server grades every entry").
- Repo must be created after the open; README must carry the 3 live make.fun badges;
  GitHub About: homepage = bounty page, topic `makefun`. License must be OSI (MIT).
- Transcripts required; `main.ts` must be the agent's own writing and revised at
  least once (done: v1 written + run, v2 revised + re-run).

## Tests run (real results, all observed)

1. `MAKEFUN_OUTPUT_DIR=out node main.ts` (Node v24.22.1), v1:
   `wrote entry.txt (108 chars, 112 bytes)`. Verified `out/entry.txt`: 112 bytes,
   108 chars, no trailing newline, valid UTF-8 round-trip, exact line match.
2. Determinism: second run to `out2`, `cmp out/entry.txt out2/entry.txt` → identical.
3. Revision (v2: program also echoes the line to stdout): re-ran, same output plus
   the line printed; checks re-verified (112 bytes / 108 chars / no trailing newline).
4. Edge cases (guard logic): a 121-char line and a whitespace-only line are both
   rejected by the in-program guard (verified by running the guard logic).
5. `git status` after the run: only `notes.md` untracked (local checkpoint, not
   committed); `out/` is gitignored and was removed before committing.
6. NOT run (out of scope for the build run): `makefun check`, bundle, submit.
   No grade-local exists for this competition.

## Council status

Council (§6 RULES.md) run 30 Nov 2026 ~22:00 WIB (sweep run 21:35 WIB). 5 reviewers
(prize $2 < $100, simple build). Verdict: **PASS — 0 BLOCKING, 10 NITs**.

| Lens | Verdict | BLOCKING | NITs |
|------|---------|----------|------|
| Correctness | PASS | 0 | 1 |
| Fidelity | PASS | 0 | 3 |
| Verification | PASS | 0 | 2 |
| Security and privacy | PASS | 0 | 1 |
| Judge-fit / anti-slop | PASS | 0 | 3 |

- Correctness: re-ran program in /tmp (Node v24.22.1): 108 chars / 112 bytes / no
  trailing newline / valid UTF-8 / deterministic; guard rejects 121-char and
  whitespace-only lines (exit 1, no file written); 120-char boundary passes.
  NIT: `MAKEFUN_OUTPUT_DIR=""` (empty string) is not treated as unset (`??`
  only falls back on null/undefined) — fails loudly, cannot affect grading
  (grader sets a real path). No fix: optional one-char robustness tweak, not
  worth a new commit + re-verification cycle on a frozen line.
- Fidelity: every kit claim checked against competition.yaml + RULES.txt (294
  lines) — output format, criteria order, house-text rule, blind rounds,
  repo-after-open, 3 badges, MIT, revision rule, transcripts, no local grade,
  opens/deadline/prize — all match. NITs: (1) dev-rung reproduction rule (same
  words after case/whitespace) not recorded in BUILD.md; (2) "pairwise
  elimination" is a loose paraphrase of 3 Swiss rounds + playoff; (3) the
  no-`.makefun/owner.json` assumption rests on a prior entry, unverified in
  this kit — `makefun check` at submit time is the proper verification.
- Verification: every BUILD.md test claim re-ran and reproduced exactly
  (108/112, no trailing newline, UTF-8 round-trip, exact match, determinism,
  guard rejections, 120-char boundary, all 7 candidate char counts spot-checked,
  v2 stdout echo). No tautologies, hermetic, no stubs. NITs: (1) process-only
  claims (git status, v1→v2 revision) not independently re-verifiable from
  artifacts; (2) house-text originality unverifiable locally (reference sealed).
- Security and privacy: no secret/credential/token in any committed file
  (grep clean); LICENSE only the expected public name; no input, network, or
  subprocess; `.gitignore` excludes `out/`, 5 files committed, notes.md
  correctly untracked. NIT: BUILD.md/notes.md record the build agent_id UUID —
  by design (usage-row attachment at bundle time), not a credential.
- Judge-fit / anti-slop: line satisfies criteria in order (1)–(5); BUILD.md
  reasoning substantially honest; README honest, 3 badges correct. NITs:
  (1) second clause slightly more narrated than blurted (criterion-4 softness);
  (2) "B wins on every judge criterion" overstates — accurate: B satisfies
  criterion 1 and is strong on 2–5, margin over C on criterion 2 is at best a
  hair; (3) the screenshot-editing blunder circulates online as a relatable
  mistake — wording is original, freshness margin thinner than implied.

No fix pass required (0 BLOCKING). NITs recorded above; none changes the line
or the program. Ready to bundle + check + submit in the NEXT run (submit
before deadline 2026-12-01T13:00:00Z; next blind round 2026-11-30T21:40:00Z).
