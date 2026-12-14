import {assertEquals, assertThrows} from "@std/assert";
import {createMob} from "./mobtimer.ts";

// Level 1 — Who's Driving?

Deno.test(function first_person_drives_and_the_other_navigates() {
  const mob = createMob(["Ana", "Ben"]);
  assertEquals(mob.current(), {driver: "Ana", navigators: ["Ben"]});
});

Deno.test(function everyone_else_navigates_by_default() {
  const mob = createMob(["Ana", "Ben", "Cy", "Dee"]);
  assertEquals(mob.current(), {driver: "Ana", navigators: ["Ben", "Cy", "Dee"]});
});

Deno.test(function rotate_passes_the_keyboard_to_the_next_person() {
  const mob = createMob(["Ana", "Ben", "Cy", "Dee"]);
  mob.rotate();
  assertEquals(mob.current(), {driver: "Ben", navigators: ["Cy", "Dee", "Ana"]});
});

Deno.test(function rotation_wraps_around_to_the_first_person() {
  const mob = createMob(["Ana", "Ben", "Cy"]);
  mob.rotate();
  mob.rotate();
  mob.rotate();
  assertEquals(mob.current(), {driver: "Ana", navigators: ["Ben", "Cy"]});
});

Deno.test(function navigators_are_listed_in_the_order_they_will_drive_next() {
  const mob = createMob(["Ana", "Ben", "Cy", "Dee"]);
  mob.rotate();
  mob.rotate();
  assertEquals(mob.current(), {driver: "Cy", navigators: ["Dee", "Ana", "Ben"]});
});

Deno.test(function navigator_mode_all_is_the_same_as_the_default() {
  const mob = createMob(["Ana", "Ben", "Cy"], {navigator: "all"});
  assertEquals(mob.current(), {driver: "Ana", navigators: ["Ben", "Cy"]});
});

Deno.test(function navigator_mode_next_means_only_the_next_driver_navigates() {
  const mob = createMob(["Ana", "Ben", "Cy", "Dee"], {navigator: "next"});
  assertEquals(mob.current(), {driver: "Ana", navigators: ["Ben"]});
});

Deno.test(function navigator_mode_next_follows_the_rotation_and_wraps() {
  const mob = createMob(["Ana", "Ben", "Cy", "Dee"], {navigator: "next"});
  mob.rotate();
  mob.rotate();
  mob.rotate();
  assertEquals(mob.current(), {driver: "Dee", navigators: ["Ana"]});
});

Deno.test(function join_adds_a_person_to_the_end_of_the_rotation() {
  const mob = createMob(["Ana", "Ben"]);
  mob.join("Eve");
  assertEquals(mob.current(), {driver: "Ana", navigators: ["Ben", "Eve"]});
});

Deno.test(function a_person_who_joins_gets_a_turn_to_drive() {
  const mob = createMob(["Ana", "Ben"]);
  mob.join("Eve");
  mob.rotate();
  mob.rotate();
  assertEquals(mob.current().driver, "Eve");
});

Deno.test(function leave_removes_a_navigator() {
  const mob = createMob(["Ana", "Ben", "Cy"]);
  mob.leave("Ben");
  assertEquals(mob.current(), {driver: "Ana", navigators: ["Cy"]});
});

Deno.test(function when_the_driver_leaves_the_next_person_in_line_drives() {
  const mob = createMob(["Ana", "Ben", "Cy"]);
  mob.leave("Ana");
  assertEquals(mob.current(), {driver: "Ben", navigators: ["Cy"]});
});

Deno.test(function when_the_last_person_in_the_list_drives_and_leaves_the_rotation_wraps() {
  const mob = createMob(["Ana", "Ben", "Cy"]);
  mob.rotate();
  mob.rotate();
  mob.leave("Cy");
  assertEquals(mob.current(), {driver: "Ana", navigators: ["Ben"]});
});

Deno.test(function names_are_trimmed() {
  const mob = createMob(["  Ana ", "Ben  "]);
  assertEquals(mob.current(), {driver: "Ana", navigators: ["Ben"]});
});

Deno.test(function joining_names_are_trimmed_too() {
  const mob = createMob(["Ana", "Ben"]);
  mob.join("  Eve ");
  assertEquals(mob.current().navigators, ["Ben", "Eve"]);
});

Deno.test(function a_mob_needs_at_least_two_people() {
  assertThrows(() => createMob([]));
  assertThrows(() => createMob(["Ana"]));
});

Deno.test(function an_empty_name_is_an_error() {
  assertThrows(() => createMob(["Ana", "  "]));
  const mob = createMob(["Ana", "Ben"]);
  assertThrows(() => mob.join(""));
});

Deno.test(function a_duplicate_name_is_an_error() {
  assertThrows(() => createMob(["Ana", "Ben", "Ana"]));
  assertThrows(() => createMob(["Ana", " Ana "]));
  const mob = createMob(["Ana", "Ben"]);
  assertThrows(() => mob.join("Ben"));
});

Deno.test(function leaving_cannot_shrink_the_mob_below_two_people() {
  const mob = createMob(["Ana", "Ben"]);
  assertThrows(() => mob.leave("Ben"));
  assertEquals(mob.current(), {driver: "Ana", navigators: ["Ben"]});
});

Deno.test(function leaving_when_you_are_not_in_the_mob_is_an_error() {
  const mob = createMob(["Ana", "Ben", "Cy"]);
  assertThrows(() => mob.leave("Zed"));
  assertEquals(mob.current(), {driver: "Ana", navigators: ["Ben", "Cy"]});
});
