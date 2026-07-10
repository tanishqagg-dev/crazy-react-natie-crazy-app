# Topperly OS Visual QA

Source visual:
- `/var/folders/p8/prkxqf213x1d201fhddcn8q80000gn/T/codex-clipboard-876142df-0c75-449f-941e-2bc96601dac3.png`

Implementation evidence:
- `/Users/tanishqaggarwal/Documents/crazy-react-natie-crazy-app/artifacts/topperly-os-cursor-controls-desktop.png`
- `/Users/tanishqaggarwal/Documents/crazy-react-natie-crazy-app/artifacts/topperly-os-cursor-controls-mobile.png`
- `/Users/tanishqaggarwal/Documents/crazy-react-natie-crazy-app/artifacts/topperly-os-microanimations-desktop.png`
- `/Users/tanishqaggarwal/Documents/crazy-react-natie-crazy-app/artifacts/topperly-os-microanimations-mobile.png`

Route:
- `http://127.0.0.1:5173/game`
- Opened through the `Open Topperly OS` station.

Desktop checks at `1280 x 720`:
- OS screen fits both viewport dimensions: `1126 x 704` inside the viewport.
- Document and page dimensions match the viewport exactly; no page-level scrolling.
- Five default windows are visible with zero pairwise overlaps.
- Every default window reports zero horizontal and vertical body overflow.
- Main-window maximize, restore, minimize, and dock restore passed.
- Main-window close and dock reopen passed.
- Desktop traffic-light hit areas measure `22 x 24`; visible dots measure `12 x 12`.
- Custom cursor uses a normalized `32 x 32` source with a corrected `7 2` arrow hotspot.
- Toppu titlebar drag changed the window position while preserving its size.
- The always-visible menu-bar `Game` control exited the OS and returned to the playable room.
- Project-file changes use a `240 ms` stepped content transition; Toppu replies use a `220 ms` stepped response transition.
- Active-window focus traces, drag lift/drop, staggered desktop apps, connected-loop routes, founder-console cells, dock launch state, proof completion, click bursts, and online status feedback are present.
- OS-level reduced motion changes animation durations to `1 ms` without hiding content or changing state.
- Go menu launched the Practice window and focused it above the desktop.
- Closing the Practice window returned to the default workspace.
- Opening all five project proof files changed the handoff state to `Topperly story mapped`.
- Founder Build Console contains factual role, user-lens, system, and execution context with zero body overflow.
- Invented dashboard percentages and streak numbers were removed.
- Browser reported zero broken images and zero console errors or warnings.

Mobile checks at `390 x 844`:
- Document dimensions match the viewport exactly; no page-level overflow.
- One active window is visible at a time.
- Dock app switching changed the visible window from Main to Toppu.
- Dock remains horizontally scrollable without covering the active window.
- Mobile traffic-light hit areas measure `30 x 34`.
- The menu-bar `Game` return control remains labeled and measures `60 x 32`.
- Mobile proof labels `Origin`, `Product`, `Build`, `System`, and `Role` report zero overflow.
- No broken images.

Visual-system checks:
- Dark pixel desktop, authored sprite set, window chrome, menu bar, desktop apps, system map, dashboard, assistant, dock, cursor, and founder scene share one coherent material language.
- Project proof is presented as one selected file at a time instead of an equal-card grid.
- Strong motion is limited to boot, window state, launch, notification, and completion feedback.
- Reduced-motion behavior is present.

Code checks:
- `npm run lint` passed.
- `npm run build` passed.

Final result: passed.

# Project GRID Environment QA

Route:
- `http://127.0.0.1:5173/game`
- Opened through the `Open challenge board` station.

Implementation evidence:
- Generated 1672 x 941 room art: `public/assets/grid-environment/grid-backstage-base.png`.
- Baseline browser capture: `artifacts/grid-environment-desktop-start.png`.
- The environment is lazy-loaded so the main portfolio game does not pay the Three.js cost before GRID opens.

Story and content checks:
- Opening copy now defines Project GRID, Aurora, the interaction, and the visitor's path in plain language.
- Each of the five steps separates the public program fact from `MY PART`.
- Aurora process numbers, judging criteria, public reach, and official partners link to their relevant public pages.
- Broader programs are labeled `OTHER PROGRAMS IN MY PROFILE` to distinguish profile-supplied claims from independently checked public facts.
- Unverified `projectgrid.org` was removed from the source row.

Motion and 3D checks:
- A low-resolution Three.js program model is visible in its dormant state from the opening frame.
- Power, problem, routing, judging, and stage completion light one semantic node each: blue, red, green, violet, then gold.
- The model uses shaded geometry, two orbit rings, linked nodes, submission particles, pointer parallax, and a gold finale.
- CSS room routes, object triggers, stage curtains, and the Three.js model all resolve from the same progress state.
- `prefers-reduced-motion` removes continuous 3D rotation and CSS step motion without hiding content.
- WebGL failure leaves the factual interface available instead of blocking the environment.

Responsive and accessibility checks:
- The note uses larger body and role text, explicit step names, and readable public-source labels.
- Mobile keeps a single scrollable project guide above the fixed five-step progress strip.
- Keyboard support remains `Enter` for the next step and `Escape` for return.
- The full-screen overlay has a dialog label and a permanent `Back to game` control.

Code checks:
- All referenced generated assets exist locally.
- `npm run lint` passed after the GRID changes.
- `npm run build` passed after the GRID changes.

Visual QA status:
- The pre-3D desktop composition was captured successfully.
- The in-app preview stopped attaching new tabs during the post-3D desktop/mobile capture pass, so final screenshot confirmation remains pending even though source, asset, lint, and production-build checks pass.
