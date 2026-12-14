# Global Coding Dojo! 🌎💻

**Join us for a dynamic coding session where we'll practice mob/pair programming, Test-Driven Development (TDD), and AI-assisted coding with modern tools like Claude Code! We meet online most months, and in person in Mexico City when we can.**

## What to Expect

- 🎯 Hands-on coding practice with katas like Bowling Game, Roman Numerals, or Gilded Rose
- 🔄 Introduction to TDD and mob/pair programming with timed rotations so everyone gets to drive and navigate
- 💬 We work as a small group and choose our language together (often TypeScript with Deno)
- 🤖 Learn to code alongside AI tools like Claude Code - experience modern development workflows
- 🚀 Come prepared with tools installed so we can dive straight into coding!
- 🌎 Connect with developers from around the world in a friendly, supportive environment

## What You'll Need

- 💻 A computer with a stable internet connection
- 🛠️ [Visual Studio Code](https://code.visualstudio.com/) with [Live Share](https://visualstudio.microsoft.com/services/live-share/) for real-time collaboration — plus Claude Code AI assistant
- 📹 [Zoom](https://zoom.us/download) with webcam ON - we love high-bandwidth communication!
- 🧠 An open mind and willingness to collaborate!

## Additional Info

- ✅ Free event!
- 🆕 No prior experience with TDD or mob/pair programming required
- 👥 Small, friendly group focused on learning together
- 🛠️ Curious how we host it? See [HOWTO.md](HOWTO.md) for the tech setup, online and in person

**Don't miss this opportunity to code, learn, and connect with developers from around the world!**

---

## Upcoming Events

### 2027-01-13
**Wednesday, January 13 | Online**

Join us online for a session of mob programming, TDD, and AI-assisted coding!

📝 **[Register on Eventbrite](https://www.eventbrite.com/e/global-coding-dojo-tickets-1114576240539)**

**Come prepared:**
- 📹 **[Zoom](https://zoom.us/download)** - Cameras on! We value high-bandwidth communication through facial expressions and body language
- 🤝 **[Visual Studio Code](https://code.visualstudio.com/) with [Live Share](https://visualstudio.microsoft.com/services/live-share/)** for real-time collaboration
- ⏱️ **Mob timer** - We'll use https://mobtime.hadrienmp.fr (inspired by [Paris Coding Dojo](https://github.com/dojo-developpement-paris/dojo-developpement-paris.github.io))

### 2027-02-10
**Wednesday, February 10 | Online**

Join us online for a session of mob programming, TDD, and AI-assisted coding!

📝 **[Register on Eventbrite](https://www.eventbrite.com/e/global-coding-dojo-tickets-1114576240539)**

**Come prepared:**
- 📹 **[Zoom](https://zoom.us/download)** - Cameras on! We value high-bandwidth communication through facial expressions and body language
- 🤝 **[Visual Studio Code](https://code.visualstudio.com/) with [Live Share](https://visualstudio.microsoft.com/services/live-share/)** for real-time collaboration
- ⏱️ **Mob timer** - We'll use https://mobtime.hadrienmp.fr (inspired by [Paris Coding Dojo](https://github.com/dojo-developpement-paris/dojo-developpement-paris.github.io))

## Past Events

### 2026-12-09
- 7 of us attended, online.
- We dot-voted on kata ideas using [TallyHo](https://tallyho.awesomelab.org), the tool that grew out of last month's kata. The clear winner: build our own mob programming timer. Claude wrote the kata on the spot: [Mob Timer](2026-12-09/).
- We built Level 1 in TypeScript/Deno: who's driving, who's navigating, rotating turns, and people joining and leaving. Claude wrote all 20 tests first and kept them red, then made them green. Then we asked it to make the code easier for humans to understand, and to explain how the parts connect.
- Our find: we asked Claude for "a user interface" and got way more than we wanted, including buttons for features we hadn't built yet and a second, untested copy of our logic in JavaScript. So we threw it away and asked again, smaller: a UI for only the Level 1 functionality, using our tested mobtimer.ts. Ask AI for small steps, and only for what's already tested.
- We had fun!

### 2026-11-11
- 5 of us attended, online.
- We picked our kata by dot-voting, and the winning idea was a tool for dot-voting. Claude wrote the kata on the spot: [Dot Vote](2026-11-11/).
- We built it in TypeScript/Deno with TDD: counting the X's after each idea (but not the x in a word, like "extension") (Level 1), tallying votes and declaring a winner, ties included (Level 2), and ranked choice with instant runoff (Level 3). Then we wrapped it in a command-line tool, a web page, and our first VS Code extension. 46 passing tests!
- Afterward, Richard turned it into a real site: [TallyHo](https://tallyho.awesomelab.org). Dot voting or ranked choice, anonymous, and it forgets everything within a day.
- We had fun!

### 2026-10-14
- 7 of us attended, online.
- We picked our kata by dot-voting on ideas from the group, and the winner was a live DJ tool. Claude wrote the kata on the spot: the [Live DJ Segue Assistant](2026-10-14/).
- We built it in TypeScript/Deno with TDD: beatmatching two tracks (Level 1), harmonic mixing with the Camelot Wheel (Level 2), and part of Level 5, planning a whole set from the two song-matching functions.
- We had fun!

### 2026-09-09
- 6 of us attended, online from all over the world.
- We built the Travel Assistant kata in TypeScript/Deno with TDD: a DST-aware time zone converter (Level 1) with input validation, and normalizing a day's itinerary to UTC (Level 2).
- Important: Code With Me stopped working entirely — JetBrains disabled it. We switched to Visual Studio Code with Live Share, and it worked well.
- One attendee mentioned they've been using this dojo style in their own university course, and their students love it.
- This may have been the most fun online session we've ever done!

### 2026-08-12
- 5 of us attended, presencial en CDMX.
- We built the Cantar la Lotería kata in TypeScript/Deno with TDD, completing Levels 1–4: naming cards, building the full 54-card deck, shuffling with a seeded PRNG, and building a player's board with marking.
- Cool find in Level 3 (shuffling): Deno's standard library already ships a working seeded randomizer (`@std/random`'s `randomSeeded` + `shuffle`), so we never had to write or test our own shuffle algorithm.
- Lo hicimos en español.
- We had fun!

### 2026-07-08
- 8 of us attended, presencial en CDMX.
- We built the "¿Dónde comemos?" (Where should we eat?) app full-stack, running live!
- We did it in Spanish.
- We had fun!

### 2026-06-10
- 2 of us attended — an awesome pair programming session.
- We did the Tennis Scoring Kata, which was super fun.
- As a bonus, we built a simple UI for a tennis judge to use to score games.
- We had fun!

### 2026-05-13
- 4 of us attended.
- We practiced the Mars Rover kata using TDD and Claude Code.
- We completed Levels 1–5, finishing with multi-rover missions where parked rovers act as obstacles.
- We added an animated ASCII visualization of a 6-rover mission.
- We had fun!

### 2026-04-08
- 3 of us attended.
- We created and practiced the Emoji Encryption kata using TDD and Claude Code.
- We completed Levels 1 (simple substitution) and 2 (custom alphabet), including catching a sneaky multi-codepoint emoji bug.
- Important: Code With Me is being phased out — we need to identify a new real-time collaboration tool for next time.
- We had fun!

### 2026-03-18
- 2 of us attended.
- We built a PDF Bank Statement Reorderer web app using Claude Code as our AI assistant.
- We deployed it to DigitalOcean App Platform.
- We had fun!

### 2026-02-11
- 5 of us attended.
- We practiced using Claude Code as an assistant via the Bank Account kata.
- We had fun!

### 2026-01-14
- 6 asistimos, presencial en CDMX.
- Hicimos la kata Generador de Contraseñas (Password Generator).
- Fue divertido!

### 2025-12-10
- 5 of us attended.
- We practiced using Claude Code as an assistant via the String Calculator kata.
- We had fun!

### 2025-11-12
- 2 of us attended.
- We practiced using Claude Code as an assistent via the [Gilded Rose Refactoring Kata in TypeScript](https://github.com/rkasper/GildedRose-Refactoring-Kata-TypeScript).
- We had fun!

### 2025-10-08
- 7 of us attended.
- We practiced the [Gilded Rose Refactoring Kata in TypeScript](https://github.com/rkasper/GildedRose-Refactoring-Kata-TypeScript).
- We had fun!

### 2025-09-10
- 2 of us attended.
- We practiced the Bowling Game kata.
- We used the mob programming timer at https://mobtime.hadrienmp.fr, following the example of the [Paris Coding Dojo](https://github.com/dojo-developpement-paris/dojo-developpement-paris.github.io).
- We had fun!

### 2025-08-13
- 26 asistimos, presencial en CDMX.
- Hicimos la Números Romanos kata.
- Fue divertido!

### 2025-07-09
- 4 of us attended.
- We practiced the FizzBuzz kata.
- We used the mob programming timer at https://mobtime.hadrienmp.fr, following the example of the [Paris Coding Dojo](https://github.com/dojo-developpement-paris/dojo-developpement-paris.github.io).
- We had fun!

### 2025-06-11
- 5 of us attended.
- We practiced the Vending Machine kata.
- We used the mob programming timer at https://mobtime.hadrienmp.fr, following the example of the [Paris Coding Dojo](https://github.com/dojo-developpement-paris/dojo-developpement-paris.github.io).
- We had fun!

### 2025-05-14
- 5 of us attended.
- We practiced the Word Chain Builder kata.
- We had fun!

### 2025-04-09
- 3 of us attended
- We practiced the FizzBuzz kata.
- We had fun!

### 2025-03-12
- 1 of us attended.
- I completed Level 1 of the URL Shortener kata and added additional levels to its README.
- I had fun!

### 2025-02-12
- 3 of us attended.
- We played together on the URL Shortener kata.
- We had fun!

### 2025-01-08
- 4 of us attended.
- We played together on the URL Shortener kata.
- We had fun!
- For next time:
  - Improve the Eventbrite email and event page that brings attendees to the Zoom URL for the dojo
  - Make sure all the "welcome to today's dojo" slides are in English

### 2024-12-11
- 2 asistimos.
- Hicimos la Validador de Contraseñas kata.
- Fue divertido!

### 2024-11-13
- 5 of us attended.
- We completed the (Reverse) Roman Numerals kata.
- It was fun!

### 2024-10-09
- 4 asisistimos.
- Continuamos el (Reverse) Roman Numerals kata.
- Usamos https://mobtime.fly.dev/calm-house? como nuestro temporizador.
  - Próxima vez, no use el rol "Navigator" - queremos que todos sean navegadores juntos.
- Usamos 'git commit' al fin de cada backlog item.
- Fue divertido!

### 2024-09-18
- 6 of us attended.
- We did the (Reverse) Roman Numerals kata.
- We used https://mobti.me/global-dojo as our timer.
- It was fun!
