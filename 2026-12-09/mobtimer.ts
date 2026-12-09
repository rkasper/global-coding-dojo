// Level 1 — Who's Driving?
//
// How the pieces connect
// ----------------------
// The whole state of a mob is two fields: `people` (the line, in turn
// order) and `driverIndex` (who in that line is driving). Everything else
// is computed from those two, or keeps them consistent:
//
//   createMob() ──creates──▶ Mob
//                              │
//   constructor ─┐             ├─ people ◀── join() / leave() change the line
//   join() ──────┴─▶ validNewName()          (both go through the same checks)
//                              │
//   rotate() / leave() ───────▶ driverIndex ◀── always kept inside the line
//                              │
//   current() ◀── peopleInDrivingOrder() ◀── people + driverIndex
//             ◀── navigatorMode (set once, in the constructor)
//
// Each connection is explained where it happens, including what would go
// wrong without it.

/** Who is at the keyboard this turn, and who is helping. */
export interface Roles {
  driver: string;
  navigators: string[];
}

/**
 * Who navigates:
 * - "all": everyone who isn't driving (the default)
 * - "next": only the person who drives next
 */
export type NavigatorMode = "all" | "next";

// Shared by the constructor and leave(), so "how small can a mob be" is
// decided in one place. If leave() didn't check it, a mob could shrink to
// 1 person (a driver with nobody to navigate) or to 0, where rotate()'s
// `% this.people.length` divides by zero and driverIndex becomes NaN.
const SMALLEST_MOB = 2;

/** The people in a mob, in the order they take turns, and whose turn it is. */
export class Mob {
  // The single source of truth. We store WHO is in line and WHERE the
  // driver is, never a separate "driver" or "navigators" field. Stored
  // copies would have to be updated by every method; one missed update
  // and current() would report a driver who already left the mob.
  private readonly people: string[] = [];
  private driverIndex = 0;

  // navigatorMode is fixed for the life of the mob. Only current() reads
  // it: the rotation is the same in both modes, only what we report differs.
  constructor(people: string[], private readonly navigatorMode: NavigatorMode = "all") {
    // Names go through validNewName() one at a time, *into* this.people,
    // so a duplicate inside the starting list (["Ana", "Ana"]) is caught
    // the same way as a duplicate join() later.
    for (const person of people) this.people.push(this.validNewName(person));
    if (this.people.length < SMALLEST_MOB) throw new Error(`A mob needs at least ${SMALLEST_MOB} people`);
  }

  /** The driver and navigators for the current turn. */
  current(): Roles {
    // Navigators come from peopleInDrivingOrder(), not from `people`, so
    // they're listed in the order they'll drive next. In "next" mode, the
    // first of them is therefore the right person, even after rotations.
    // Without this, "next" mode would always name the second person in
    // the original list.
    const [driver, ...upNext] = this.peopleInDrivingOrder();
    const navigators = this.navigatorMode === "next" ? upNext.slice(0, 1) : upNext;
    return {driver, navigators};
  }

  /** The turn is over: the next person in line drives. */
  rotate(): void {
    // `%` connects the end of the line back to the start. Without it,
    // after the last person drives, driverIndex points past the end and
    // the driver is `undefined`.
    this.driverIndex = (this.driverIndex + 1) % this.people.length;
  }

  /** A newcomer joins at the end of the line. */
  join(name: string): void {
    // Same validNewName() as the constructor. Without it, join("Ben") could
    // add a second Ben: he'd drive twice per round, and leave("Ben") would
    // only remove one of them.
    this.people.push(this.validNewName(name));
  }

  /** Someone leaves. If they were driving, the next person in line takes over. */
  leave(name: string): void {
    // trim() here matches the trim() in validNewName(). Names are stored
    // trimmed, so without it leave(" Ben ") would say Ben isn't in the mob.
    const index = this.people.indexOf(name.trim());
    if (index === -1) throw new Error(`${name} is not in the mob`);
    if (this.people.length === SMALLEST_MOB) throw new Error(`A mob needs at least ${SMALLEST_MOB} people`);

    this.people.splice(index, 1);

    // Removing someone shifts everyone after them one place left. If they
    // stood BEFORE the driver, the driver moved too, so driverIndex follows.
    // Without this, when Ana leaves while Cy drives [Ana, Ben, Cy, Dee],
    // the driver would silently jump from Cy to Dee.
    if (index < this.driverIndex) this.driverIndex--;

    // If the driver was last in line and left, driverIndex now points past
    // the end. `%` wraps it to the first person, the next in line. Without
    // it, the driver would be `undefined`.
    this.driverIndex %= this.people.length;
  }

  /** Everyone, starting with the current driver, in the order they will drive. */
  private peopleInDrivingOrder(): string[] {
    // This is where `people` and `driverIndex` meet: the line, "rotated"
    // so the driver comes first. It's the only place that combines them,
    // so current() never has to do index arithmetic itself.
    return [...this.people.slice(this.driverIndex), ...this.people.slice(0, this.driverIndex)];
  }

  /** The trimmed name, if it's not empty and not already taken. */
  private validNewName(name: string): string {
    // The one gate every name passes through (constructor and join), so
    // the rules can't drift apart. It checks against this.people, which is
    // why the constructor pushes names one by one instead of all at once.
    const trimmed = name.trim();
    if (trimmed === "") throw new Error("A name can't be empty");
    if (this.people.includes(trimmed)) throw new Error(`${trimmed} is already in the mob`);
    return trimmed;
  }
}

// The README and the tests create mobs with createMob(...) and an options
// object, which leaves room for more options later (turn length, alarms)
// without changing the Mob constructor's callers. Removing it would break
// every test.
export function createMob(people: string[], options: {navigator?: NavigatorMode} = {}): Mob {
  return new Mob(people, options.navigator);
}
