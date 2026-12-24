# Sithija Jayasinghe's portfolio

The code for [sithijaharshana.netlify.app](https://sithijaharshana.netlify.app/), a one-page site that lists what I've built. Pick a line and its details open beside it, or under it on a phone.

## How it works

- **One list, one layout in the HTML.** On wide screens the details sit beside the list and stay in view as you scroll. On phones the same details unfold under the line you tap, and that line stays where it was.
- **Only real pictures.** Projects show real screenshots or recordings with sample data. Projects without one have a written description.
- **Recordings load when needed.** A video is only downloaded when someone opens that project.
- **Reduced motion is respected.** With it turned on, nothing moves by itself and recordings wait for the Play button.

## Built with

Next.js, React, TypeScript and CSS Modules. There are no animation or UI libraries.

## Run it

You need Node.js 20.9 or later.

```sh
npm install
npm run dev
```

Then open http://localhost:3000.

## Where things are

| Path | What it holds |
|---|---|
| `src/components/BuiltList.tsx` | The projects and the list that opens them |
| `src/components/Clip.tsx` | The screen recordings |
| `src/app/page.tsx` | The introduction, background and contact details |
| `public/work/` | Screenshots and recordings |
| `public/resume.pdf` | My CV |
