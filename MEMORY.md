# Project Memory

## Current state (2026-12-01)
- GitHub MCP is configured for PAT auth using `GITHUB_PERSONAL_ACCESS_TOKEN`; OAuth is disabled and the secret stays out of `opencode.json`.
- Project OpenCode config uses `mcp.servers` for Context7 and Chrome DevTools MCP; it runs through `npx` without a project dependency. The Chrome DevTools server handshake timed out in WSL during verification, though its CLI starts successfully.
- Implemented the approved English-language portfolio in React, TypeScript, Vite, and Tailwind CSS.
- Node 22.13+ within Node 22 is required; package-lock.json records installed versions.
- Sections: Home, About Me, Experience, Projects, Education & Courses, and footer.
- Responsive navigation includes a mobile disclosure menu, Escape handling, and native anchor focus.
- Hero includes email contact with the exact approved message and a working PDF download.
- Retro-futurist “orbital observatory” visual direction, approved option B: instrument-paper background, deep-space hero/footer, phosphor accents, geometric headings, and restrained monospace data labels.
- Hero has four independently animated, 3D-inspired decorative rings rotating on tilted X/Y axes with 40/32/24/18-second loops; the smaller mobile version is intentionally cropped and stays behind content, and all rings are static for reduced-motion users.
- Responsive styling preserves keyboard focus visibility and reduced-motion preferences; no dependencies or external assets were added for the redesign.
- Navigation and hero use a one-time staggered 650ms entrance; content sections reveal once on scroll over 650ms. Reduced-motion preferences, keyboard focus, and browsers without `IntersectionObserver` are supported.
- Components, sections, data access, types, and styles are separated under src/.

## Content decisions
- `assets/` contains `CV/` (Diego's CV), `info/` (portfolio content), and `image/web-portfolio-icon.png` (the site favicon).
- User-confirmed biography details, skills, languages, and social profiles live in assets/info/.
- Hobbies: learning about technology and anything new and exciting, video games, and drawing.
- Languages: Spanish (native), English (fluent).
- Work history and education were transcribed from the supplied CV; education dates match it.
- assets/info/projects.json contains six user-supplied projects; unavailable live or repository URLs are null.
- Projects displays responsive cards with screenshots, descriptions, technology tags/icons, and only available action links. Screenshots are not links and use an accessible fallback if unavailable.
- Missing project URLs hide their buttons; education image URLs are stored as strings in education.json.
- Each education Docs button opens an accessible, centered wrapping image carousel dialog; its Docs control includes a decorative, 1.25em react-icons file-text icon. Footer LinkedIn and GitHub links use decorative, 1.25em brand icons.
- My Tech Stack and project technology tags use decorative icons and the filled instrument-label style; Soft Skills use the same tag style.
- Download uses assets/CV/Diego Quinones - CV.pdf; original supplied PDF is preserved in assets/.

## Verification and environment
- npm run lint passed; production TypeScript/Vite build passed.
- All 16 Playwright checks passed across desktop Chromium and mobile Chromium emulation.
- Entrance and hero gyroscope animation changes pass lint and production build; Playwright checks could not launch because the configured Chromium executable is missing from the Windows browser cache.
- Tests cover real PDF bytes, email/social URLs, keyboard navigation, and 320–1440px layouts.
- All 16 Playwright checks still pass after the visual redesign; lint and production build pass.
- Redesigned desktop/mobile screenshots were reviewed; temporary images live under /tmp/opencode/.
- This WSL environment uses Windows Node 22.23.5/npm 12; Playwright Chromium v1248 is installed in the Windows user cache.
- Standard local setup and browser dependency installation are documented in README.md.
- Native focusable anchor destinations avoid the browser overriding manually focused headings.
- Navbar section links and the brand link scroll in the current tab with native smooth scrolling; reduced-motion settings still disable smooth scrolling. Other links, including skip navigation, retain their existing new-tab behavior.
- Open Graph and X/Twitter Card tags in `index.html` use the production origin `https://diegoqr-portfolio.dev` for canonical and social image URLs.
- `public/og-image.png` is a generated 1200×630 portfolio-branded share image; `npm run generate:og` recreates it without dependencies.
- All 34 Playwright checks pass across desktop and mobile, including technology-tag icons and styling, decorative education/footer icons, carousel wrap, keyboard close, focus return, and single-image behavior; lint and production build pass.
- The portfolio PNG is wired as the browser favicon and covered by a Playwright response check. Navigation and project-card tests cover same-tab section links, project actions, images, and fallbacks. Latest lint, test, and build attempts remain blocked by malformed existing `node_modules` files; dependencies were not reinstalled.

## Workflow
- Propose changes and obtain approval before implementation; notify before installing dependencies.
- Keep factual content sourced from Diego or his documents and update this file after tasks.
