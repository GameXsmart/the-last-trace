# THE LAST TRACE

A detective investigation game for the browser. Three full cases, no engine tricks, no randomised
culprit — each case has a single hidden solution that was written first, with every exhibit placed
afterwards to lead you to it or to look as though it does.

Plays solo, or co-operatively with a team code.

---

## RUNNING IT

### The quickest way

Open `index.html` in any modern browser. That is the whole installation.

Everything works from disk: all three cases, the save system, sound, the theory board — and co-op
between separate windows or tabs of that same browser.

### With a server (recommended)

```bash
node server/relay.js
```

It prints a set of addresses. Open one of them. This gets you two things:

* **Cross-device co-op** — everyone opens the same address from their own phone, tablet or laptop
  and joins with the team code.
* Ordinary HTTP loading, which some browsers prefer for local files.

The relay has **zero dependencies** — Node's own modules only. Pass a port if you want one:
`node server/relay.js 3000`.

Any other static server works too (`python -m http.server`), you just lose cross-device co-op.

---

## DEPLOYING IT

The relay serves the game **and** carries co-op from one process, so hosting is one service and
there is nothing to build and nothing to install.

**Render — recommended.** Push to a repo, then New → Web Service → point it at the repo.
`render.yaml` is already here so there is nothing to fill in. No credit card, no CLI.

The free tier sleeps after ~15 minutes idle and takes about 50 seconds to wake. That matters less
than it sounds: the same process serves the game *and* the relay, so a cold service just means the
page takes a moment to load — the browser's own loading spinner, not a game that appears broken.
One person pays it once, and the open WebSocket keeps the service awake for everyone for the rest
of the session.

**Fly.io** — `fly launch --no-deploy` (adopts `fly.toml`), rename the app, `fly deploy`. No cold
start, because `fly.toml` pins `min_machines_running = 1`. Wants a card on file and a CLI install.

**Railway** — "Deploy from repo". Reads `package.json`, runs `npm start`. No sleeping, but the free
allowance is trial credit that runs out.

On all three the port comes from `$PORT` automatically and TLS is terminated for you — the client
switches to `wss://` on its own.

### A note on Vercel and other static hosts

The game itself deploys to Vercel, Netlify or GitHub Pages perfectly — it is static files with no
build step. **Cross-device co-op will not work there.** Serverless platforms do not accept inbound
WebSocket upgrades, so `server/relay.js` cannot run on them.

Nothing breaks visibly: the client tries `/ws`, gives up after 1.8 seconds and drops silently to
the local table transport. Solo play and same-browser co-op are unaffected; detectives on separate
devices simply will not find each other.

If you want the game on a CDN and co-op working, host `relay.js` separately and point the client at
it — that needs a configurable relay URL in `js/net.js`, which currently derives it from
`location.host`.

---

## THE GAME

### Three cases

| # | Title | Difficulty | Time | Suspects | Exhibits |
|---|-------|-----------|------|----------|----------|
| 01 | **The Locked Hour** | EASY | 45–60 min | 5 | 32 |
| 02 | **Salt and Ash** | NORMAL | 1–1.5 h | 6 | 38 |
| 03 | **The Meridian Vanishing** | HARD | 1.5–2 h | 7 | 43 |

Case 2 unlocks when case 1 is closed; case 3 when case 2 is closed.

Between them: 113 exhibits, 62 documents, 65 confirmable connections, 141 lines of interrogation,
68 searchable points across 12 locations, 26 latent prints, 21 laboratory tests and 49 timeline
positions.

### The loop

* **Locations** — examine points at each scene. Some hold nothing. Some open only once you have the
  authority to be there.
* **Evidence** — everything recovered, with what it does and does not establish spelled out.
* **Documents** — police reports, post-mortems, bank statements, access logs, message threads,
  SCADA exports, stationery ledgers. Several cases turn on a reference number or a timestamp.
* **Forensics & Fingerprints** — authorise tests as they become possible; run latents against
  elimination sets. A print proves contact. It never proves intent.
* **Questioning** — questions unlock as the file grows. Anything marked `PRESS` puts a
  contradiction to someone's face, and the pressure meter tracks how hard you have pushed.
* **Link Analysis** — the core mechanic. Put two exhibits side by side. If one changes the meaning
  of the other, the connection registers and usually opens something new. Most pairs are
  meaningless; that is the work.
* **Timeline** — position events where the record supports them. Verification tells you how many
  are right, never which.
* **Theory Board** — cards and string, dragged and connected by hand. Ungraded, entirely yours.

### The accusation

Naming the right person is not enough. You must also state the **motive**, the **method**, the
**window of opportunity**, and attach the exhibits that carry it. Right name, wrong reasoning and
the prosecutor sends it back with the weak parts named and nothing else. Every rejected filing
costs you.

### Scoring

Points for exhibits recovered, connections confirmed, timeline accuracy, closing the case, and
speed. Points lost for hints, false filings and flailing at the link bench. Five stars needs a
near-complete file, quickly, unaided.

Career points carry across all three files, from **Probationer** to **Divisional Lead**. Nine
commendations sit behind specific feats — a full file, a perfect timeline, no hints, a case closed
with a partner.

---

## CO-OP

Title screen → **CO-OP INVESTIGATION**. One detective opens a room and reads out the six-character
code; everyone else joins with it. Late arrivals are synchronised to whatever the squad has already
found.

* Everything is shared the moment it happens — exhibits, interviews, lab results, print
  identifications, confirmed connections, the timeline and the theory board. The squad feed names
  who did what.
* **Case chat** sits beside the roster. Any exhibit, document or dossier can be thrown into chat as
  a card the squad can open in one click.
* The **Case Conference** replaces the solo accusation. Each detective locks in their own culprit,
  motive, method and window. The filing only goes to the prosecutor when *everyone* has locked in
  *and everyone agrees*. Disagreement is the point.

**How it connects.** Two transports, chosen automatically and invisibly:

| | Needs | Reaches |
|---|---|---|
| **Local table** | nothing at all | other tabs and windows of the same browser |
| **Relay** | `node server/relay.js` | any device that can open the address |

The local table runs two carriers side by side and de-duplicates, because neither works everywhere:
`BroadcastChannel` is instant but silent between pages opened straight from disk, and a
`localStorage` key with the `storage` event is the only thing that reaches those. Whichever arrives
first wins.

Join order does not matter. Arrive before anyone has opened a case and you will be pulled into it
the moment they do.

Only intent travels between clients — "searched this spot", "asked this question", "linked these
two exhibits". Every player runs identical case data, so replaying an intent produces identical
state everywhere. Traffic is tiny and a dropped packet cannot corrupt a file.

---

## CONTROLS

| | |
|---|---|
| `Ctrl`/`⌘` + `K` | Command bar — jump to any panel, exhibit, person or document by name |
| `1`–`9`, `0` | Panels |
| `N` | Notebook |
| `T` | Squad room |
| `Esc` | Close any dialogue |
| `Tab` | Everything is reachable by keyboard |

Settings covers sound, volume, ambient tone, reduced motion, larger text, typewriter dialogue,
first-time tips, and your co-op handle.

---

## SAVING

Everything — evidence, notes, board, interviews, timeline, settings, records — is written to
`localStorage` continuously. Close the tab whenever you like. Settings has **export** and **import**
if you want the save elsewhere, and a reset that erases the lot.

---

## PROJECT

```
index.html
css/
  style.css        shell, title, case select, dashboard
  panels.css       every investigation panel
  coop.css         squad room, lobby, breakthroughs, badges
js/
  util.js          namespace, DOM helpers, formatting, seeded RNG
  audio.js         procedural Web Audio SFX — no external files
  storage.js       localStorage persistence
  portrait.js      generated SVG portraits and fingerprint plates
  engine.js        case runtime: state, discovery, gating, scoring
  ui.js            shell: screens, nav, modals, toasts, widgets
  fx.js            breakthroughs, streaks, command bar, ranks, badges
  net.js           co-op transport (WebSocket relay / BroadcastChannel)
  coop.js          shared sessions: intent mirroring, chat, conference
  lobby.js         create / join a team room
  accuse.js        accusation form, verdict, final analysis
  app.js           boot, title, case select, intro, settings, record
  panels/          16 investigation panels, one file each
  cases/           case1.js  case2.js  case3.js
server/
  relay.js         optional zero-dependency static server + WS relay
tools/
  audit.js         development consistency checker (not loaded by the game)

package.json       start script only — there are no dependencies
render.yaml        Render blueprint
fly.toml           Fly.io config
Dockerfile         for Fly, or any container host
```

Cases are pure data. `tools/audit.js` verifies that every reference in a case resolves, that no two
connections share a pair, and that a player who exhausts every available action reaches 100% of the
content and a perfect accusation. Run it from the console:

```js
fetch('tools/audit.js').then(r => r.text()).then(eval).then(() => console.table(TLT.auditAll()))
```

Adding a fourth case means writing one file in `js/cases/`, adding its `<script>` tag, and adding
its id to `ORDER` in `js/app.js`. Nothing in the engine needs to change.

All artwork — portraits, fingerprints, seals — is generated in SVG at runtime from a seed. No
external assets, no fonts to fetch, no copyrighted material.
