# Topperly OS Game Plan

## Design Read

Topperly OS is the playable proof station for Topperly inside the portfolio game.

It should feel like opening a tiny pixelated student Mac-style desktop, but it must be its own world: chunky window borders, pixel dock, command bar, file windows, draggable panels, desktop icons, and app handoffs. No Apple logo, no copied macOS visuals, no glossy real-computer look.

The visitor should understand this in under 60 seconds:

Topperly is a daily study operating system, not a random study website.

## Core Idea

Most student apps are separate tabs: resources in one place, practice somewhere else, mock tests somewhere else, AI chat somewhere else, coding somewhere else, revision somewhere else.

Topperly OS makes those pieces feel like one student command center.

The game version should show the crazy part: every app is connected. If the student studies a chapter, asks Toppu for help, practices weak questions, runs a mock paper, fails a concept, or opens a practical, the OS remembers it and routes them to the next useful action.

## Tanishq's Role

Public framing for the portfolio:

- Founder / CEO of Topperly.
- Product direction: deciding what the app should become, what students actually need daily, and how the surfaces connect.
- Student-user insight: building from the pressure of being a student, not from abstract edtech language.
- System design: turning separate study tasks into one operating system.
- Interface taste: pushing the app away from generic dashboards and toward a usable, playful, student-native experience.
- AI/product thinking: shaping Toppu as a contextual helper and learning compiler, not just a chatbot.

Short in-game copy:

"I am building Topperly like a study OS because students do not need one more tab. They need the next useful move."

## What Topperly Does

Topperly should be represented as a student operating system with these apps:

### Home

OS role: Control Room

What it does:

- Shows what the student should do next.
- Pulls together resume state, weak areas, recent work, upcoming exams, and unfinished tasks.
- Acts like the desktop command center instead of a marketing homepage.

Game interaction:

- Player opens a "Today" widget.
- The widget rearranges itself from chaos into a clean next-action list.
- Completing this app gives the player a "Direction" badge.

Why it is strong:

- It makes Topperly feel like a living app.
- It reduces the decision problem: students often know they should study, but not what to do next.

### Toppu

OS role: Contextual AI Helper

What it does:

- Helps inside the student's current study context.
- Explains concepts, routes questions, remembers weak points, and can become a learning compiler.
- The ideal Toppu flow: upload material -> extract concepts -> build visual learning path -> check understanding -> repair weak topics -> send to practice.

Game interaction:

- Player drops a messy PDF/photo/text file into Toppu.
- The file becomes a small pixel mini-course path.
- Concepts unlock one by one as visual cards.
- Wrong answers reveal "missing mental model" repair cards.

Why it is strong:

- It is not "ask AI anything."
- It is "turn this exact thing I am stuck on into a learnable route."

### Resources

OS role: Study Library

What it does:

- Organizes study material by subject, chapter, type, and usefulness.
- Holds books, notes, formula sheets, simulations, resources, question banks, revision material, and references.
- Should feel like a library that routes into action, not a dumping ground of links.

Game interaction:

- Player opens a pixel Finder window.
- Folders are labeled by subject and chapter.
- Some files are messy; the player sorts them into correct shelves.
- Sorted resources become usable shortcuts in other apps.

Why it is strong:

- Students need quick trusted material, not endless searching.
- Resources become part of the workflow instead of dead documents.

### Courses

OS role: Mastery Path

What it does:

- Turns chapters into interactive learning paths.
- Uses checkpoints, tasks, tiny practice moments, visual explanations, and unlockable steps.
- Should feel closer to missions than lectures.

Game interaction:

- Player enters a "Chapter Mission" window.
- Each concept is a level tile.
- A checkpoint only opens after a tiny prediction or task.
- Concepts should unlock like a map, not like a playlist.

Why it is strong:

- It gives students momentum.
- It turns a chapter into a path with progress and feedback.

### Chapter Hub

OS role: Chapter Brain

What it does:

- One chapter's central command screen.
- Shows learning material, formulas, questions, mistakes, simulations, revision cards, and mock-paper relevance.
- Makes every chapter feel like a complete workspace.

Game interaction:

- Player opens a chapter window.
- Tabs light up: Learn, Practice, Mistakes, Formula, Simulation, Exam.
- When one tab is used, the others update.

Why it is strong:

- The chapter becomes the unit of learning.
- It connects resources, practice, and revision instead of scattering them.

### Question Bank

OS role: Practice Engine

What it does:

- Lets students practice questions by subject, chapter, difficulty, source, and weak area.
- Should not be just a list of questions.
- Every answer should update memory and suggest next repair.

Game interaction:

- Player catches falling question cards.
- Correct answers become coins.
- Wrong answers become red "repair cards" that move into Revision Library.

Why it is strong:

- Practice becomes diagnostic.
- Every mistake is turned into a next action.

### Mock Paper

OS role: Exam Simulator

What it does:

- Builds timed exam sessions.
- Tracks time, section flow, weak areas, and post-paper repair.
- Should connect to Question Bank and Revision Library.

Game interaction:

- Player starts a countdown window.
- The room changes into focus mode.
- After the timer, results split into "strong", "risky", and "repair now."

Why it is strong:

- Exam practice is not useful unless the review loop is strong.
- Mock Paper should create a repair plan, not just a score.

### Revision Library

OS role: Repair System

What it does:

- Stores weak topics, wrong questions, missed concepts, and last-day traps.
- Turns mistakes into revision cards and short repair paths.
- Should be the student's personal "fix this before exam" space.

Game interaction:

- Wrong-answer cards pile up like broken files.
- Player repairs them by matching concept, trap, and correct method.
- Repaired cards turn into green tiles and unlock shortcuts.

Why it is strong:

- It makes mistakes useful.
- It closes the loop between learning, practice, mock tests, and revision.

### CS Lab

OS role: Coding Workbench

What it does:

- Helps with Python, SQL, and school CS concepts.
- Should feel like real coding work with tasks, checkpoints, saved drafts, hidden tests, and debug feedback.

Game interaction:

- Player opens a tiny pixel IDE.
- A broken code block becomes a platform puzzle.
- Running code opens a bridge if the logic is right.
- Hidden tests appear as locked doors.

Why it is strong:

- CS should not be passive reading.
- Students need tasks, execution, debugging, and feedback.

### Practical Page

OS role: School Practical Prep

What it does:

- Organizes practical files, viva prep, procedures, diagrams, expected output, and last-minute checklists.
- Should connect to Resources and Revision Library.

Game interaction:

- Player assembles a practical file in the correct order.
- Missing parts become warning stamps.
- Completing it unlocks a "Ready for Practical" badge.

Why it is strong:

- Practical work is a real student stress point.
- It is often ignored by generic study apps.

### Formula Sheets

OS role: Fast Recall Layer

What it does:

- Gives compact, trusted formula/reference sheets.
- Connects formulas to questions and chapters.
- Helps students revise fast without hunting through notes.

Game interaction:

- Player pins formulas to a desktop sticky strip.
- A formula used correctly in a question becomes a shortcut.

Why it is strong:

- It supports the actual last-day study behavior.
- It connects quick recall with practice.

### Settings / Profile

OS role: Personal Study State

What it does:

- Stores class, subjects, exam goal, preferred pace, weak areas, and learning preferences.
- Controls AI cost/feature gates where needed.

Game interaction:

- Player opens pixel System Settings.
- Sliders adjust focus mode, exam mode, low-data mode, and AI assist.

Why it is strong:

- The OS should feel personal without becoming complicated.
- It makes the system student-specific.

## The Crazy Part

The "crazy" part is not that Topperly has many pages.

The crazy part is that every page knows what the other pages are doing.

Examples:

- A student fails a question in Question Bank.
- That mistake becomes a Revision Library card.
- Toppu can explain the missing concept.
- Resources can open the right chapter material.
- Courses can send the student to the right checkpoint.
- Mock Paper can test it later.
- Home can show it as the next useful action.

That is the OS idea.

In-game explanation:

"Topperly is crazy because it is not a folder of features. It is a loop: learn -> practice -> fail -> repair -> test -> remember."

## Pixel Mac-Like UX

### Desktop

Topperly OS opens as a full pixel desktop inside the game.

Elements:

- Top menu bar with "Topperly OS" on the left.
- Clock/status chips on the right: Focus, Streak, Exam Mode, Toppu.
- Desktop wallpaper: soft pixel study desk, papers, laptop glow, subject folders.
- Dock at bottom with app icons.
- Draggable windows.
- Pixel window controls: close, shrink, pin.
- Finder-like Resources window.
- Terminal-like CS Lab.
- Chat bubble Toppu window.
- Mission-map Courses window.

Do not copy real macOS icons or Apple marks. Build original Topperly icons.

### Dock Apps

Dock order:

1. Home
2. Toppu
3. Resources
4. Courses
5. Chapter Hub
6. Question Bank
7. Mock Paper
8. Revision Library
9. CS Lab
10. Practical
11. Formula Sheets
12. Settings

### Window Behavior

Each app opens in a pixel window.

Window states:

- Closed
- Opening
- Active
- Minimized to dock
- Completed
- Error / needs repair

Microinteractions:

- App icon bounce on open.
- Window drops in with 2-frame pixel snap.
- Completed app gets a green corner badge.
- Wrong answer creates a red repair file that flies to Revision Library.
- Toppu helper bubble peeks from the side when context is available.

## In-Game Quest Flow

The Topperly OS station should not show all apps equally at once. It should be a short playable OS mission.

### Quest 1: Boot the OS

Player clicks the laptop.

Screen:

- Pixel boot screen.
- "Topperly OS loading study state..."
- Desktop appears.

Visitor learns:

- This is an operating system metaphor, not a page list.

### Quest 2: Open Home

Player opens Home from the dock.

Task:

- Convert messy dashboard widgets into a clean next-action stack.

Visitor learns:

- Home is direction/control room.

Reward:

- Direction Badge.

### Quest 3: Ask Toppu

Player drags a messy file into Toppu.

Task:

- Toppu turns it into a visual mini-course path.

Visitor learns:

- Toppu is a learning compiler.

Reward:

- Concept Map Badge.

### Quest 4: Practice and Repair

Player opens Question Bank.

Task:

- Answer 3 quick question cards.
- One is wrong by design.
- Wrong card becomes a repair card in Revision Library.

Visitor learns:

- Topperly converts mistakes into repair loops.

Reward:

- Repair Loop Badge.

### Quest 5: Exam Mode

Player opens Mock Paper.

Task:

- Start tiny 20-second mock challenge.
- Result creates a repair plan.

Visitor learns:

- Testing is connected to revision, not isolated.

Reward:

- Exam Loop Badge.

### Quest 6: Ship the Study Loop

All completed badges snap into the menu bar.

Final Topperly OS summary:

"Home chooses the next move. Toppu teaches the blocker. Resources provide the material. Courses build mastery. Practice finds weakness. Mock Paper tests pressure. Revision Library repairs the damage."

Reward:

- Topperly Proof Fragment.

## What The Visitor Should Know About Topperly

By the end of Topperly OS, the visitor should know:

- Topperly is a student-first study operating system.
- It is built around daily usefulness, not feature flex.
- It connects learning, practice, resources, exams, coding, practicals, and revision.
- Toppu is meant to teach visually and incrementally, not just summarize.
- Tanishq's role is product founder and system builder.
- The product exists because student study is messy, fragmented, and stressful.

## What To Avoid

- Do not make Topperly OS a fake desktop skin with no logic.
- Do not show 12 apps and expect visitors to read them.
- Do not use long paragraphs inside windows.
- Do not say "AI-powered learning platform" as the main line.
- Do not invent user numbers, impact metrics, or claims.
- Do not copy macOS branding.
- Do not make it look like a SaaS dashboard.
- Do not make every app a static card.

## Best Short Copy

Hero window:

"Topperly is a study OS. It tells you what to do next, teaches what you do not get, tests you under pressure, and turns mistakes into repair paths."

Tanishq role:

"My role: founder, product brain, student-user, and the person trying to make study apps feel less dead."

Toppu:

"Drop anything in. Toppu turns it into a visual path, checks your understanding, and repairs the part that did not click."

Revision:

"Wrong answers should not disappear. They should become your next mission."

Mock Paper:

"A score is not enough. The useful part is what the paper tells you to fix."

CS Lab:

"Code should run, fail, explain itself, and become practice."

## Asset Plan

Needed assets:

- Pixel Topperly laptop boot screen.
- Topperly OS wallpaper.
- Dock icon set for 12 apps.
- Pixel windows for each app.
- Toppu helper sprite or bubble.
- Repair card sprite.
- Question card sprite.
- Mock timer sprite.
- Course map tiles.
- Folder/file icons for Resources.
- Terminal/IDE panel for CS Lab.
- Practical file stamp assets.
- Formula sticky-note assets.
- Completion badges.

Use ImageGen for:

- OS wallpaper concept.
- Full desktop mood reference.
- App icon sheet if strict grid is followed.

Use deterministic SVG/CSS for:

- Window borders.
- Dock.
- Menu bar.
- Text panels.
- Badges.
- Interaction states.

## Implementation Order

1. Build a Topperly OS modal/screen inside the current hub station.
2. Add boot animation.
3. Add desktop, menu bar, dock, and draggable windows.
4. Implement Home, Toppu, Question Bank, Revision Library, and Mock Paper as the first playable quest chain.
5. Add Resources, Courses, CS Lab, Practical, Formula Sheets, and Settings as secondary apps.
6. Add app handoff animations: wrong card to revision, Toppu concept to course, mock paper result to repair.
7. Add final Topperly Proof Fragment reward.
8. Connect reward to portal unlock.

## Acceptance Criteria

The Topperly OS station works if a visitor can explain:

- What Topperly does.
- Why it is different from a normal study app.
- What Toppu does.
- How the product loops connect.
- What Tanishq's role was.
- Why the OS metaphor makes sense.

If the visitor only remembers "there was a fake pixel laptop," the station failed.

