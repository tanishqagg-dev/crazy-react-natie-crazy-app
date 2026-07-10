# Design System

## Direction

Topperly OS is a dark pixel-art desktop embedded inside a portfolio game. It borrows the spatial familiarity and window behavior of a desktop operating system without copying Apple assets or presenting itself as macOS.

## Palette

- Desktop: deep navy `#050b16` and midnight blue `#07172b`.
- Window: graphite navy `#111a29` and raised titlebar `#1b2739`.
- Ink: warm white `#f8f5e9`; secondary ink `#b9c8d8`.
- Primary state: electric blue `#2b8df1`.
- Supporting states: green `#79dc72`, gold `#ffc445`, violet `#a977f6`, red `#ff615d`.
- Edges: steel `#66788d`; deep shadow `#02050a`.

## Typography

Use the local monospace stack for all OS text. UI labels stay compact and fixed-size. Large display type is reserved for the Topperly title inside the main project window. Letter spacing remains zero.

## Material

Hard pixel edges, stepped highlights, subtle scanlines, sprite-based imagery, and offset shadows. No glass cards, cream paper, rounded SaaS controls, gradient text, glow blobs, or soft blur decoration.

## Layout

The OS canvas uses a 16:10 desktop ratio and fits inside both viewport dimensions. Default windows form a non-overlapping composition. Windows may overlap only after direct user dragging. Mobile uses one active full-screen window with a horizontally scrollable dock.

## Interaction

- Titlebars drag windows within safe desktop bounds.
- Red closes, yellow minimizes, and green maximizes/restores.
- Dock icons restore or launch apps and expose text tooltips.
- Menus perform real local actions and close on outside interaction.
- Strong motion is reserved for boot, window state changes, dock launches, completion, and notifications.
- Reduced-motion mode removes stepped transforms while preserving state feedback.

## Component Rules

- Window border: 3px steel edge with a 2px inner highlight and offset pixel shadow.
- Buttons: square pixel controls with immediate hover, focus, and pressed states.
- Desktop icons: sprite plus short readable label; one click launches.
- Portfolio proof: one selected story surface at a time, not a grid of equal cards.
- Long copy scrolls inside its own window and never expands the OS canvas.
