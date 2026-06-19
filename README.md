# AI Pet Elephant — Ellie 🐘

A browser-based 3D virtual pet game. Take care of **Ellie**, a pink baby elephant with moods, expressions, and mini-games.

## Features

- **Kitchen** — Drag food to Ellie's mouth to feed her
- **Bedroom** — Drag Ellie to the bed to sleep
- **Bathroom** — Shower, bathtub, and toilet (drag Ellie into each zone)
- **Living room** — Tap Ellie to chat
- **Play room** — Tic-Tac-Toe and **Ellie Run** (Temple Run-style runner)
- **Stats** — Health, energy, stress, and bond (saved in your browser)
- **Faces** — Ellie laughs, gets angry, stressed, or cries based on mood

## Run locally

This project uses ES modules and Three.js from a CDN, so you need a local server (not `file://`).

```bash
npx serve
```

Then open **http://localhost:3000** (or the port shown).

Other options: VS Code **Live Server**, or `python -m http.server`.

## Controls

| Room | How to play |
|------|-------------|
| Kitchen | Drag food from the table to Ellie's mouth |
| Bedroom | Drag Ellie onto the bed |
| Bathroom | Drag Ellie to shower, tub, or toilet |
| Living | Click Ellie to talk |
| Play | Choose **Tic-Tac-Toe** or **Ellie Run** |

### Ellie Run

| Action | Keyboard | Touch |
|--------|----------|-------|
| Move lanes | `←` `→` or `A` `D` | Swipe left/right |
| Jump | `Space` or `↑` | Swipe up |
| Slide | `↓` or `S` | Swipe down |

## Tech stack

- HTML / CSS / JavaScript (no build step)
- [Three.js](https://threejs.org/) for 3D rooms and Ellie
- `localStorage` for save data

## Project structure

```
index.html          Main page
css/style.css       HUD and modals
js/main.js          Game loop, rooms, interactions
js/elephant.js      3D Ellie model, poses, expressions
js/rooms.js         Kitchen, bedroom, living, play
js/bathroom.js      Bathroom furnishings
js/templeRun.js     Ellie Run mini-game
js/tictactoe.js     Tic-Tac-Toe vs Ellie
js/state.js         Pet stats and save/load
```

## License

Personal / educational project.
