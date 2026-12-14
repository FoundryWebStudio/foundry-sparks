# foundry-sparks

A tiny canvas spark burst for the web. One fixed canvas, no dependencies, and nothing happens when the visitor prefers reduced motion.

Used on [foundryweb.dev](https://foundryweb.dev).

## Install

```bash
npm install foundry-sparks
```

Or straight from GitHub:

```bash
npm install github:FoundryWebStudio/foundry-sparks
```

## Usage

```ts
import { burst, burstAlong, configureSparks } from "foundry-sparks";

// optional: match your brand
configureSparks({ color: "214,255,60", hotColor: "252,255,230" });

// throw sparks from a point in viewport coordinates
button.addEventListener("click", (event) => {
  burst(event.clientX, event.clientY);
});

// or from the top edge of an element
burstAlong(document.querySelector("h1"));
```

The canvas is created on the first burst and removed from the animation loop as soon as the last spark dies. There is nothing to mount or clean up.

## API

### `burst(x, y, options?)`

Throws sparks from viewport coordinates.

| Option | Default | Meaning |
| --- | --- | --- |
| `count` | `24` | Number of sparks |
| `lift` | `520` | Upward speed, px/s at desktop scale |
| `spread` | `560` | Sideways spread, px/s at desktop scale |

### `burstAlong(el, options?)`

Picks a random point along the top edge of an element and calls `burst`.

### `configureSparks(config)`

| Option | Default | Meaning |
| --- | --- | --- |
| `color` | `"214,255,60"` | RGB triplet for the spark body |
| `hotColor` | `"252,255,230"` | RGB triplet for the hot core |
| `zIndex` | `60` | z-index of the fixed canvas |
| `maxSparks` | `500` | Maximum live sparks |

## Behavior

- One `position: fixed` canvas, `pointer-events: none`, `aria-hidden`.
- Runs only while sparks exist; no idle animation frame.
- Caps device pixel ratio at 1.5.
- Sparks ride the page when it scrolls.
- `prefers-reduced-motion: reduce` gets no sparks at all.
- Safe to import during SSR; the DOM is touched only on the first burst.

## Development

```bash
npm install
npm run build
```

Open `demo/index.html` through a local server after building (ES modules do not load from `file://`):

```bash
npx serve .
```

## License

MIT © Foundry Web Studio
