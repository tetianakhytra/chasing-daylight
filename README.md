# Chasing Daylight – website for companies

Exam project for Running26 / Easymove.
A three-page website that explains the team campaign "Chasing Daylight" to the people who decide whether a company buys it (HR, internal communication, working environment).

- Live site: https://chasing-daylight.vercel.app
- Figma: https://www.figma.com/design/28iHbWw4ArwFktaXWgeMNu/Chasing-Daylight?node-id=2003-56&t=EbP1VCZi35sS6s0a-1

## Pages

| Route | File | What it does |
|---|---|---|
| `/` | `src/app/page.js` | Home: hero, "Why short breaks?", three steps, app walkthrough |
| `/for-companies` | `src/app/for-companies/page.js` | What a company gets, how a campaign runs, FAQ |
| `/book-a-demo` | `src/app/book-a-demo/page.js` | Form that sends data to the API route |
| `/api/demo` | `src/app/api/demo/route.js` | Server-side validation of the form (POST). Stores nothing |


## Project structure
```
src/
  app/
    layout.js              shared layout (Header, Footer)
    globals.css            typography and colours
    page.js                Home
    for-companies/         For companies
    book-a-demo/           Book a demo (form)
    api/demo/route.js      API route for the form
  components/              reusable components and their CSS Modules
public/images/             images (sun, logos, app screens)
```

## Tech

- Next.js (App Router) and React
- CSS Modules for components, one global CSS file for typography and colours
- `next/image` for images
- Deployed on Vercel from the `main` branch
- Tested with Chrome DevTools (responsive view) and Lighthouse

## Components

Reusable components are in `src/components`, each with its own CSS Module (`Name.module.css`):

- `Header`, `Footer` - navigation and footer on every page
- `Button` - one button style (minimum height 44 px)
- `FormField` - label + input + error message
- `CtaBanner` - call-to-action section
- `Benefit` - card with title and text; `Benefits` - the group of benefit cards
- `FaqItem` - one question and answer in the FAQ
- `Stat` - one number with a label
- `Logo` - the Chasing Daylight logo
- `EasymoveLink` - section that links to the Easymove website. The `tone` prop chooses the background colour, so the same component fits after a white section and after a beige section

## The form (`/book-a-demo`)

1. The browser check is written by hand (`noValidate` turns off the browser's own messages). It checks that required fields are filled and that the e-mail contains `@`. One error message with `role="alert"` lists what is missing.
2. The page sends the data with `fetch` (POST) to `/api/demo`.
3. The server checks the fields again and limits the text length.
4. The server answers `ok` or an error (status 400). The page keeps one `status` value (`idle`, `error`, `sending`, `sent`) and shows the form, an error message or a thank-you message. The send button is disabled while sending.

The data is not stored and not forwarded. The API route can later be connected to e-mail or a CRM.

## Animations

All animations are CSS (no JavaScript):

- Hero background changes from grey to light
- The progress bar on For companies fills from grey to yellow
- Cards and steps fade in when they come into view (`animation-timeline: view()` inside an `@supports` block, so browsers without support simply show the content)

## Accessibility

- Text contrast checked with Lighthouse
- Buttons and form fields at least 44 px high
- Visible focus outline for keyboard use
- Empty `alt` text for decorative images fx Sun on Book a demo page
- Visible labels on all form fields

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. The site doesnt need API keys.

## Content and sources

The section "Why short breaks?" only states what its sources say (Albulescu et al. 2022; WHO 2020; Daniels et al. 2017). Numbers from earlier campaigns on "For companies" come from Running26.