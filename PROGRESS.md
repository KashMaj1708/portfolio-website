# Portfolio build progress

Last updated: 2026-12-02 (America/New_York)

## Goal

Build the responsive Vite + React + TypeScript portfolio described in `CODEX_PROMPT.md`, including resume and supplied image assets, metadata, Render deployment configuration, and clear instructions for future content edits.

## Status

- [x] Read `CODEX_PROMPT.md` and inspect `assets/`.
- [x] Open and study `assets/design-reference.jpg` before writing CSS.
- [x] Confirm Node, npm, and Git are available.
- [ ] Resolve README based copy for the two projects whose README sources were unavailable (both remain hidden).
- [x] Scaffold application, content data, components, styling, and assets.
- [x] Add Render deployment file and README.
- [x] Install dependencies, build, and verify local preview serves the page and key assets.
- [x] Initialize Git on `main`, configure the requested remote, and create logical commits.
- [x] Push `main` to the requested repository.

## Work log

### 2026-12-02

- Inspected the design reference. It shows a white background, compact thin-rule header, high-contrast serif hero, a centered circular monochrome portrait, sparse supporting copy, and orange rounded tags.
- Confirmed the expected supplied assets are present: portrait PNGs, original photo, reference image, and resume PDF. The original and reference image will stay out of the shipped build.
- Confirmed `node`, `npm`, and `git` are available.
- Initial Git inspection reports that this folder is not currently a Git repository. I will initialize it as requested after implementation.
- A first-pass `git status` / `git remote` inspection failed because `.git` does not exist yet. No files were changed by that check.
- Added Vite/React/TypeScript scaffolding, data-driven content, responsive page sections, CSS, public resume and portrait copies, metadata, Render config, and README.
- The first sandboxed `npm install` waited without output and was stopped. Retried with package-install approval; it succeeded and produced `package-lock.json`.
- First build exposed missing React type declarations (`@types/react`, `@types/react-dom`). Added both as dev dependencies; the clean production build now passes.
- Installed `sharp` as a dev dependency to create the requested WebP portrait variant.
- `npm` reported 2 dependency audit findings (1 moderate, 1 high). The attempted registry audit endpoint failed, so advisory details are unavailable at this time.
- GitHub source lookup opened CodeReviewML's repository and showed its README summary: it fine-tunes CodeLlama-7B with QLoRA to generate code review comments from diffs. The Viam README and Verus-IronRSL page were inaccessible; both remain internal TODOs with cards hidden.
- Updated deployment requirements now specify Render only. Re-read the Deployment and Done means sections, removed the obsolete host config, and changed the README to Render-only steps.
- CodeReviewML's description is based on the repository README summary.
- Final copy review moved navigation, section headings, and remaining UI labels into `src/data/content.ts`, so text changes do not require editing components.
- Generated `public/images/profile-round.webp` with sharp, then removed sharp from dependencies because it is only needed for the one-off conversion. The committed asset is retained.
- A TypeScript build found `replaceAll` exceeded the ES2020 lib target. Replaced it with a regular expression.
- A normal sandboxed Vite build hit an access-denied while esbuild resolved `vite.config.ts`; the build passed when run with approved access.
- Tried the browser preview through Computer Use, but its browser host stopped the session because it could not determine the current Chrome URL with enough confidence. No viewport inspection was completed.
- First `npm ci` failed to unlink the esbuild binary while the local preview server was still running; stopped the server and reran the exact clean install successfully. `npm ci && npm run build` passed afterward.
- Verified the built site serves HTTP 200, the WebP hero image serves as `image/webp`, and the resume PDF serves as `application/pdf`.
- The project data includes two live links on `vercel.app` domains. These are the user-specified live project URLs, not deployment configuration.
- Initialized Git on `main` and configured `origin` as the requested GitHub repository.
- Created commits for scaffold and content (`df6fa78`), responsive layout and sections (`ad3d3c7`), Render config and docs (`3e3517e`), source-only ignore rules (`45e4f04`), and the local brief ignore rule (`ade8be5`).
- Pushed `main` successfully to `origin`; the branch now tracks `origin/main`.
- Moved navigation, section headings, and remaining UI labels into `src/data/content.ts`, rebuilt successfully, and pushed commit `c5184a7`.
- Kept the supplied working assets and existing TeX source in place locally, and excluded them from Git because the site already uses the selected public copies and does not render the original photo or reference image.
- Kept `CODEX_PROMPT.md` in the workspace for future edits and excluded it from the published source repository.

## Remaining work and ETA

- Implementation and documentation: complete.
- Clean install and production build: complete.
- Implementation, clean install, production build, preview asset checks, commits, and push: complete.
- Hero stat implementation, clean install and production build, and responsive checks at 375px and 1440px: complete.
- Hero stat update committed and pushed to `origin main` in `e01a19b`.

## Issues and fixes

- React type declaration failure in the initial TypeScript build: fixed by adding `@types/react` and `@types/react-dom`.
- Initial sandboxed dependency install did not complete within roughly 90 seconds and did not print progress. Retried with approved package installation; it succeeded.
- npm reports one moderate and one high vulnerability. `npm audit fix` could not remediate them without `--force`, which would upgrade Vite to 8 and break the current major version. No force upgrade was applied.
- `npm ci` initially failed because the running preview process held `esbuild.exe`; stopped preview and reran. Clean install and build passed.
- An earlier Computer Use attempt did not identify Chrome's current URL. Resolved by opening the local preview in Chrome and using DevTools responsive mode to verify both requested viewport widths.
- The VS Code CLI could not list installed extensions because it was denied access to `%APPDATA%\Code\User`. The Vite preview is running at `http://127.0.0.1:4173/` and its page and assets returned HTTP 200.
- After the interactive session ended, port 4173 no longer had a preview listener. A sandboxed restart failed because Vite could not read the config's parent path; relaunched the preview in a hidden process with approved workspace access. The page, WebP image, and resume now each return HTTP 200.
- Git rejected the workspace ownership at first. Used a repository-scoped `safe.directory` config; Git then required elevated write access to `.git`, which the reviewer allowed. No global Git safety setting was changed.

### Follow-up content and style changes

- Updated About, Projects, Toolkit, and Contact section headings and revised the second About paragraph in `src/data/content.ts`.
- Removed the hero portrait's grayscale filter, filter transition, and hover color rule in `styles/global.css`. Preserved the circle, aspect ratio, and object fit.
- Ran `npm ci && npm run build` successfully. Checked the generated JavaScript and CSS for all five requested copy/photo changes, confirmed no em dash in the site copy, and confirmed `render.yaml` is unchanged.
- Changes are ready to commit and push. ETA: about 2 minutes.

### Follow-up hero stat changes

- Replaced the PolyBench hero stat with a 22 repositories link to `https://github.com/KashMaj1708`, including the requested accessible label, new-tab behavior, safe rel value, and small ArrowUpRight icon. The caption turns orange on hover.
- Added a 22px ArrowDown link beside the 3+ experience number, linking to `#resume` with the requested accessible label, light border, orange hover treatment, and visible focus outline. Existing smooth scrolling is retained.
- Kept the two stat columns aligned on desktop and mobile. Chrome DevTools responsive mode showed both stats on the aligned row at 375px and 1440px.
- Ran `npm ci && npm run build` successfully before the viewport checks. Build output includes the requested stat values, destinations, and labels.
- Source check found no em dash characters in `src/data/content.ts` or `src/App.tsx`. No unrelated files were changed beyond this progress log.
- Commit `e01a19b` (`Update hero stat links`) was pushed successfully to `origin main`.

## Current blockers

- None. Local preview is available at `http://127.0.0.1:4173/`; the requested responsive checks are complete and `origin main` is updated.
