# The Musk Ruler

A single-page satirical site that measures U.S. federal spending in units of
"one Elon Musk" (his entire net worth = 1 Musk), to illustrate how little a
wealth tax moves the federal budget.

## How it works

The site is fully static — plain HTML/CSS/JS, no build step, no server.

**All numbers live in [`config.js`](config.js).** Every figure on the page
(spending in Musks, interest, the calculator, the ticker) is computed from those
values at load time, so the site stays internally consistent. To update it as
net worth / budget figures change, edit only `config.js`.

## Run locally

Open `index.html` in a browser, or serve the folder:

```
python -m http.server 8000
```

## Deploy

Static host (e.g. GitHub Pages). No configuration required.
