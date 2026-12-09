// Level 1 — Who's Driving?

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

const SMALLEST_MOB = 2;

/** The people in a mob, in the order they take turns, and whose turn it is. */
export class Mob {
  private readonly people: string[] = [];
  private driverIndex = 0;

  constructor(people: string[], private readonly navigatorMode: NavigatorMode = "all") {
    for (const person of people) this.people.push(this.validNewName(person));
    if (this.people.length < SMALLEST_MOB) throw new Error(`A mob needs at least ${SMALLEST_MOB} people`);
  }

  /** The driver and navigators for the current turn. */
  current(): Roles {
    const [driver, ...upNext] = this.peopleInDrivingOrder();
    const navigators = this.navigatorMode === "next" ? upNext.slice(0, 1) : upNext;
    return {driver, navigators};
  }

  /** The turn is over: the next person in line drives. */
  rotate(): void {
    this.driverIndex = (this.driverIndex + 1) % this.people.length;
  }

  /** A newcomer joins at the end of the line. */
  join(name: string): void {
    this.people.push(this.validNewName(name));
  }

  /** Someone leaves. If they were driving, the next person in line takes over. */
  leave(name: string): void {
    const index = this.people.indexOf(name.trim());
    if (index === -1) throw new Error(`${name} is not in the mob`);
    if (this.people.length === SMALLEST_MOB) throw new Error(`A mob needs at least ${SMALLEST_MOB} people`);

    this.people.splice(index, 1);
    if (index < this.driverIndex) this.driverIndex--;
    this.driverIndex %= this.people.length;
  }

  /** Everyone, starting with the current driver, in the order they will drive. */
  private peopleInDrivingOrder(): string[] {
    return [...this.people.slice(this.driverIndex), ...this.people.slice(0, this.driverIndex)];
  }

  /** The trimmed name, if it's not empty and not already taken. */
  private validNewName(name: string): string {
    const trimmed = name.trim();
    if (trimmed === "") throw new Error("A name can't be empty");
    if (this.people.includes(trimmed)) throw new Error(`${trimmed} is already in the mob`);
    return trimmed;
  }
}

export function createMob(people: string[], options: {navigator?: NavigatorMode} = {}): Mob {
  return new Mob(people, options.navigator);
}
