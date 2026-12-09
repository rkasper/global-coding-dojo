# Kata: Mob Timer ⏱️

We mob program every month, and every month somebody says "wait, whose
turn is it?" The timer was never started, or it went off and nobody
noticed, or the same three people drove all session.

Let's build our own mob timer. It should know who's driving, count down
each turn, make a noise people can't miss (a silly one, ideally), notice
when we forgot to start it, and stop for a short retro every round. The
long-term dream is a timer that runs on the web **and** inside VS Code.

Build it level by level using TDD. Levels 1–5 are pure logic with no UI
and no real clock, so they're fast to test. Each level works on its own,
so the group can stop wherever time runs out.

> **The one design rule:** never call `Date.now()` or `setTimeout` inside
> the engine. Pass the current time in as a parameter (`now`, in
> milliseconds). Tests then move time forward with a number, and nobody
> waits 4 minutes for a test to go green.

---

## Level 1 — Who's Driving?

A mob is a list of people taking turns. The **driver** is on the
keyboard. The **navigators** are everyone else.

```typescript
const mob = createMob(["Ana", "Ben", "Cy", "Dee"]);

mob.current()
// { driver: "Ana", navigators: ["Ben", "Cy", "Dee"] }

mob.rotate();
mob.current()
// { driver: "Ben", navigators: ["Cy", "Dee", "Ana"] }

const pair = createMob(["Ana", "Ben", "Cy", "Dee"], { navigator: "next" });
pair.current()
// { driver: "Ana", navigators: ["Ben"] }   // only the next in line navigates
```

### Rules

- The driver rotates through the list in order and wraps around.
- Navigators are listed in the order they'll drive next.
- `{ navigator: "all" }` (the default): everyone who isn't driving
  navigates. `{ navigator: "next" }`: only the next driver navigates.
- `join("Eve")` adds Eve to the end of the rotation. `leave("Ben")`
  removes Ben. If Ben was driving, the next person in line drives.
- A mob needs at least 2 people. Names are unique and trimmed: an empty
  name or a duplicate is an error.

---

## Level 2 — The Countdown

Each turn has a length. The timer counts it down.

```typescript
const timer = createTimer({ minutes: 4 });   // default: 4

timer.start(0);
timer.remaining(60_000)        // 180_000  (3 minutes left)
format(timer.remaining(61_500)) // "2:59"

timer.pause(120_000);
timer.remaining(999_999)       // 120_000  (paused: time stands still)
timer.resume(200_000);
timer.remaining(260_000)       // 60_000

timer.isExpired(320_000)       // true
timer.remaining(400_000)       // 0, never negative

PRESETS                         // [2, 4, 5, 7, 10, 15]   (for the drop-down)
```

### Rules

- The turn length is in whole minutes, 1 to 60. The default is 4.
- `format(ms)` rounds **up** to the whole second, so the display
  shows `0:01` until the turn is over. `format(0)` is `"0:00"`.
  `format(600_000)` is `"10:00"`.
- Pausing a paused timer, or resuming a running one, does nothing.
- `remaining()` before `start()` returns the full turn length.

---

## Level 3 — Ding! (Turn Over)

When time runs out, everyone has to know. The engine doesn't play sounds.
It returns **what should happen**, and the UI acts on it.

```typescript
const session = createSession({ people: ["Ana", "Ben", "Cy"], minutes: 4 });

session.startTurn(0);
session.tick(100_000)   // []
session.tick(240_000)   // [{ type: "turn-over", driver: "Ana", next: "Ben",
                        //    alarm: { sound: "rubber-duck-squeak", flash: true } }]
session.tick(241_000)   // []    the alarm fires once, not on every tick

session.current().driver   // "Ben"   (the turn-over event rotates the mob)
```

### Rules

- `tick(now)` returns the events since the last tick. The UI calls it
  about once a second.
- `turn-over` fires exactly once per turn, even if a tick comes late
  (laptop asleep, tab in the background).
- The timer doesn't restart on its own. The next driver starts their
  turn, because the keyboard has to change hands first.
- 30 seconds before the end, fire a `heads-up` event (once) so the
  driver can finish their sentence.
- Each person can pick their alarm from a list of silly noises
  (`"rubber-duck-squeak"`, `"air-horn"`, `"goat"`, `"sad-trombone"`…).
  The alarm in the event belongs to the **next** driver: that's who
  needs to get up.

---

## Level 4 — The Idle Timer

The most common mob timer bug: nobody started it. Track how long the
timer has *not* been running.

```typescript
session.startTurn(0);
session.tick(240_000);          // turn over at 4:00 … then everyone keeps talking
session.idleFor(420_000)        // 180_000   (3 minutes with no turn running)
session.tick(420_000)           // [{ type: "idle", minutes: 2 }]   (crossed the 2-minute mark)

session.startTurn(430_000);
session.idleFor(430_000)        // 0
session.totalIdle()             // 190_000
```

### Rules

- The session is **idle** whenever no turn is running: before the first
  turn, between turns, and while paused.
- Fire an `idle` event after 2 minutes idle and again every 2 minutes
  after that ("Psst… is anyone driving?"). The threshold is configurable.
- `totalIdle()` adds up all idle time in the session. It belongs in the
  end-of-session report.

---

## Level 5 — Participation Log and a Retro Every Round

Keep a log of who did what, and hold a **short retro every round**:
once all of us have taken a turn driving, the mob stops for a few
minutes and rates the session. We rate the **session**, not the
engineers. 🙂

```typescript
session.log()
// [
//   { driver: "Ana", navigators: ["Ben", "Cy"], start: 0,       end: 240_000 },
//   { driver: "Ben", navigators: ["Cy", "Ana"], start: 430_000, end: 670_000 },
//   { driver: "Cy",  navigators: ["Ana", "Ben"], start: 680_000, end: 920_000 },
// ]

session.participation(now)
// [
//   { person: "Ana", turns: 1, driving: 240_000, navigating: 480_000, share: 0.33 },
//   { person: "Ben", turns: 1, driving: 240_000, navigating: 480_000, share: 0.33 },
//   { person: "Cy",  turns: 1, driving: 240_000, navigating: 480_000, share: 0.33 },
// ]

// Cy's turn ends the round, so the retro starts right away:
session.tick(920_000)
// [{ type: "turn-over", driver: "Cy", next: "Ana", alarm: ... },
//  { type: "retro-time", round: 1, minutes: 3 }]

session.phase()              // "retro"
session.startTurn(930_000)   // error: finish the retro first

const retro = session.retro();
retro.rate(4); retro.rate(5); retro.rate(3);
retro.note("keep", "small steps");
retro.note("try", "shorter turns");
retro.result()
// { round: 1, votes: 3, average: 4, histogram: { 1: 0, 2: 0, 3: 1, 4: 1, 5: 1 },
//   keep: ["small steps"], try: ["shorter turns"] }

session.endRetro(1_040_000);
session.phase()              // "between-turns"   (Ana starts round 2)

// At the end of the session, one line per round shows how it went:
session.retros()
// [{ round: 1, average: 4 }, { round: 2, average: 4.5 }, ...]
```

### Rules

- `share` is each person's driving time divided by the total driving
  time. Round it to 2 decimal places in the report, not in the data.
- A round is over when everyone in the rotation has driven at least
  once since the last round. People who joined mid-round count from the
  next round.
- Ending a turn early (`session.skip(now)`) still logs the time that was
  actually driven.
- **Every round ends with a retro.** The session moves to the `retro`
  phase and no turn can start until the retro is over.
- The retro is **short**: it has its own countdown (default 3 minutes,
  configurable). When it runs out, `tick` fires `retro-over` and the
  retro closes on its own. `endRetro(now)` closes it early.
- Retro time is not idle time. The idle timer starts again when the
  retro ends.
- Ratings are whole numbers from 1 to 5. The retro doesn't record who
  gave which rating. A retro with no ratings has `average: null`.

---

## Level 6 — The App (Web First)

Wrap the engine in a tiny HTTP server so the whole mob sees the same
timer, from anywhere.

```text
POST /sessions                  { "people": ["Ana", "Ben"], "minutes": 4 }  → { "id": "k7q2", "invite": "/join/k7q2" }
POST /sessions/k7q2/join        { "name": "Cy" }
POST /sessions/k7q2/start
POST /sessions/k7q2/pause | /resume | /skip
GET  /sessions/k7q2             → driver, navigators, remaining, idle, events
POST /sessions/k7q2/retro/rate  { "rating": 4 }
GET  /sessions/k7q2/report      → participation + every round's retro
```

### Rules

- Test the request handler directly
  (`handler(new Request(...)) → Response`). You don't need a running
  server in the tests. `Deno.serve(handler)` is one line at the end.
- Inject the clock into the handler too: `createHandler({ now: () => t })`.
- **Easy invites:** the invite link is all a newcomer needs. Opening it
  asks for a name and joins the rotation. No accounts.
- A single HTML page polls `GET /sessions/:id` once a second, shows the
  countdown big, and plays the next driver's silly noise on `turn-over`.
  The noises can be generated with the Web Audio API, so no sound files
  are needed.

---

## Stretch Goals (choose your adventure)

- **VS Code extension**: the countdown and the current driver in the
  status bar, a notification on `turn-over`, and a "Join mob" command
  that takes an invite link. It talks to the Level 6 API, so the web
  page and VS Code show the same timer.
- **Live updates**: replace polling with Server-Sent Events.
- **Impossible to miss**: the whole page flashes, the browser tab title
  blinks `⏰ BEN'S TURN`, and a desktop notification pops up.
- **Participation heat map**: a bar per person in the report, coloured by
  driving vs. navigating time.
- **Break reminder**: after N rounds, suggest a 5-minute break (and pause
  the idle timer during it).
- **Fair rotation**: when someone joins late, slot them in so they drive
  soon instead of waiting a whole round.

---

## Tips for TDD

1. **One failing test at a time.** Red → green → refactor sets the size
   of the step.
2. **Time is just a number.** `start(0)`, then `remaining(60_000)`. No
   fake timers, no sleeping, no flaky tests.
3. **Start with the boring case.** Two people, one rotation. Wrap-around
   and `leave()` of the current driver come after that's green.
4. **Events are data.** Assert on the array `tick()` returns. The UI
   that plays the goat noise is a thin layer you barely need to test.
5. **Refactor in green**, never in red.

## Commands

```bash
deno test
deno test --watch
```

---

## For the Facilitator

- **Suggested starting level**: Level 1. `createMob(["Ana", "Ben"])` and
  `current().driver === "Ana"` is a gentle first test for anyone new to TDD.
- **Realistic goal for 2 hours**: Levels 1–4, maybe into 5. Level 2
  doesn't need Level 1, so a second group could start there.
- **Mixed groups**: Levels 1–2 suit people newer to TDD. Levels 3–6 and
  the stretch goals have more meat for experienced folks.
- **Known traps**:
  - Calling `Date.now()` inside the engine. Catch it in the first timer
    test: if a test has to wait, the design is wrong.
  - Level 3's `turn-over` firing on every tick after the timer expires.
    Write the "fires once" test early.
  - `format(59_001)` should be `"1:00"`, not `"0:59"` (round up).
- **Dogfooding**: use the timer the group is building to time the
  group's own turns as soon as Level 2 is green.

---

## Our ideas (the brainstorm behind this kata)

- Concepts: Driver (person on the keyboard), Navigators (everyone else, with the option to also chose only the next in line to be navigator)
- Time for each turn in minutes, default to 4 minutes
- Once the timer goes off, there is a visual cue and / or an audio cue. It should be recognizable.
- I'd like it to keep a log of who has done what - kind of a participation intensity for everyone at the end of the session.
- Once everyone had taken the turn to drive we have a quick retro
- A short retro every round, after all of us have taken a turn driving
- In the retro, I'd like to rate the session - not the engineers! :)
- Options to select a time range, like a drop down with preset times from which it counts down from?
- Idle timer: keep track of how long the timer has been off, in case we forget to turn it on and take turns
- VSCode extension - be able to use it on the web and within VSCode +1 +1
- I'd like to be able to invite people to the session really easily.
- Silly noises for alerts and alarms. +1
- driving starter randomiser

