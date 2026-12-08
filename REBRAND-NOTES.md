# Summit Rebrand Notes (Berry template)

Source: Berry free React admin template (https://github.com/codedthemes/berry-free-react-admin-template), React 19.2, Material UI 7.3.5, Vite 7.2.6, MIT licence.
New brand: Summit.
Date: 8 Dec 2026.
Status: rebranded, builds clean, verified locally. Not yet deployed to Vercel. No GitHub repo yet.

## Structure

- `archive/`: the Berry repo as cloned, untouched except for the build fix test (node_modules and dist removed after testing). Do not edit.
- `archive/vite/`: the Vite version used. Do not use the `remix` folder.
- `working-copy/`: the rebranded Summit app. This is what ships.
- `vercel.json`: SPA fallback rewrites to `/index.html` so deep routes work on Vercel.

## Build fix (the template is broken out of the box)

- A fresh install fails with a Rollup error, `"activeAnimations" is not exported by "node_modules/motion-dom/dist/es/index.mjs"`. npm resolves motion-dom to 12.43.0, which is incompatible with framer-motion 12.23.25.
- The repo's own yarn.lock pins the same broken motion-dom 12.43.0, so a fresh yarn install breaks too.
- Fix: pinned `motion-dom@12.23.28` and `motion-utils@12.23.28` with `--save-exact` in package.json and package-lock.json.
- `yarn.lock` and `.yarnrc.yml` removed, and the `packageManager: yarn@4.10.3` field removed from package.json, so Vercel installs with npm and the pinned versions. Keep `package-lock.json`.
- Build succeeds in about 16 seconds after the fix. Output in `dist/`.

## Base path

- `.env` had `VITE_APP_BASE_NAME=/free`, so the app served under `/free`. Changed to `/` so it serves at the domain root. The router basename comes from the same variable, so routes work at the root too.

## Pages and routes (8)

- `/` (landing page, minimal layout)
- `/dashboard/default` (dashboard)
- `/typography`, `/color`, `/shadow` (utilities)
- `/sample-page`
- `/pages/login`, `/pages/register` (authentication)

## Brand changes

- index.html: title to "Summit - React Material Admin Dashboard", meta title and description rewritten, author to Summit, and the CodedThemes tracking pixel script removed (`https://fomo.codedthemes.com/pixel/...`).
- `src/ui-component/Logo.jsx`: the inline Berry fruit SVG and BERRY wordmark paths replaced with a mountain mark plus "Summit" text (primary colour mark, grey 900 text, Poppins bold). The alt text comment updated to Summit.
- `favicon.svg`: Berry fruit mark replaced with a blue rounded square carrying a white mountain mark.
- `src/assets/images/logo.svg` and `logo-dark.svg`: Berry wordmark vectors replaced with the Summit mountain mark plus Summit text (dark text for light backgrounds, white text for dark backgrounds). These are only referenced in comments in Logo.jsx, replaced for cleanliness.
- `src/layout/MainLayout/Footer.jsx`: "CodedThemes" to Summit, link to the Summit live URL, GitHub link to https://github.com/holly234/summit, Figma UI Kit link removed.
- `src/ui-component/cards/AuthFooter.jsx`: berrydashboard.com to the Summit live URL with "Summit" text, codedthemes.com to "© Summit".
- `src/menu-items/other.js`: Documentation menu item removed (it linked to codedthemes.gitbook.io/berry). Sample Page kept.
- `src/ui-component/extended/AppBar.jsx`: Documentation button and Purchase Now button removed from the desktop bar and from the mobile drawer. Home and Dashboard kept. Unused IconBook and IconCreditCard imports removed.
- `src/layout/MainLayout/Header/ProfileSection/UpgradePlanCard.jsx`: deleted. This was a Berry Pro upsell card ("Upgrade your plan", "70% discount", "Go Premium" linking to links.codedthemes.com/hsqll). Its import and usage removed from ProfileSection/index.jsx.
- `src/views/pages/auth-forms/AuthLogin.jsx`: demo email `info@codedthemes.com` to `info@summit.com`. The demo password "123456" is a placeholder, left as is.
- `src/views/utilities/Typography.jsx`: berrydashboard.com sample link to the Summit live URL.
- `src/contexts/ConfigContext.jsx`: localStorage key `berry-config-vite-js` to `summit-config-vite-js`.
- package.json: name `berry-material-react-js` to `summit-material-react-js`. package-lock.json name updated to match.
- README.md: the stale Create React App readme replaced with a short Summit readme.
- No visible Webflow or Framer text or badge anywhere in the app. The `framer-motion` package is a code animation library, left alone, it is not visible branding.

## Verification (local, Vite preview on 127.0.0.1:4174)

- `npm run build` succeeds. Title in built index.html is "Summit - React Material Admin Dashboard".
- Routes return 200 at the root: `/`, `/dashboard/default`, `/pages/login`, `/sample-page`.
- Dashboard screenshot at 1440x960 verified visually: Summit mountain logo and wordmark top left, sidebar nav (Dashboard, Authentication, Typography, Color, Shadow, Sample Page), stat cards and charts render. No Berry text visible anywhere.
- Zero "berry", "codedthemes" or "berrydashboard" matches in the working copy source or in the built dist output, except the word "BlackBerry" inside the react-device-detect library's user agent regexes in the bundled JS. That is the phone brand inside a third party dependency, never shown in the UI.

## Caveats (not changed)

- Sample data is template content, not his results or clients. Popular Stocks lists Bajaj Finery $1839.00, TTML $100.00 and $189.00, Reliance $200.00, Stolon $189.00. Stat cards show $500.00 Total Earning, $961 Total Order, $203k Total Income, $2,324.00 Total Growth. These are fictional figures from the template.
- The login page demo credentials are info@summit.com and password 123456. The form is front end only, it does not authenticate against a real backend.
- The profile menu shows "Johne Doe, Project Admin", a template sample name.
- The sidebar card "Get Extra Space, 28/23 GB, Progress 80%" is template content.
- The version chip in the sidebar shows v5.1.0, the template version.
- The footer links to the Summit live URL and to the holly234/summit GitHub repo. The live URL is the expected Vercel address, confirm it matches the real deployment.
- The landing page at `/` uses the template's own hero and sections, rebranded to Summit.

## Not done

- No GitHub repo yet. Create public repo `holly234/summit` through the GitHub website signed in as him, push the working copy to main. Text files through the snapshot push, binary files through browser upload in small batches with exact file names.
- No Vercel deployment yet. Create project `summit` on team `olamide-s-projects4`, link it to `holly234/summit`, deploy to production, verify live: HTTP 200, Summit branding visible, dashboard loads, no Berry text on the home page or dashboard.
- Perpetual portfolio: Summit entry added after Haven in `lib/data.ts`, screenshot saved at `public/project-screenshots/summit/1.jpg` (1440x960), intro count changed from 14 to 15. Deploy Perpetual only after the Summit live URL is confirmed.
