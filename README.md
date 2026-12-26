# FitNance

FitNance helps people plan meals, reach fitness goals and keep an eye on their savings. This is the Angular website.

The API is in a separate repository: [NetcoreApi-FitNance](https://github.com/CarlCaraan/NetcoreApi-FitNance).

**Current version:** 1.0.0. See the [changelog](CHANGELOG.md).

## Features

- **Daily target:** calories, protein, carbs and fat, based on body details, activity and goal.
- **Food list:** system foods, plus foods that users add themselves.
- **Meal plans:** foods by date and meal, with nutrition totals.
- **Savings:** progress toward a goal. Amounts stay hidden until the user shows them.
- **Themes:** light, dark or system mode, with ready-made or custom colors.
- **Setup:** the lists used across the app. Only admins can change them.

Workout Plan and Progress are in the menu but not built yet.

## Set up

You need Node.js 24 and the API running at `https://localhost:7114`. To use another address, change `src/environments/environment.ts`.

```bash
npm ci
npm start
```

Then open `http://localhost:4200`.

| Command | What it does |
| --- | --- |
| `npm start` | Runs the website and reloads it when a file changes |
| `npm test` | Runs the unit tests |
| `npm run build` | Builds for production into `dist/` |

## Project structure

| Folder in `src/app` | Holds |
| --- | --- |
| `pages` | One folder for each page |
| `components` | Sidebar, dialogs and other shared parts |
| `layouts` | The frame around the pages after login |
| `services` | API calls, theme and sign-in state |
| `models` | Types for API data |
| `guards`, `interceptors` | Login checks, and the token added to API calls |

## UI guide

### Themes

Each user has a saved mode (light, dark or system) and five colors. `services/theme/theme-colors.ts` applies them as CSS variables. It also picks readable text for each color, so a custom theme cannot hide text or buttons.

The theme is cached in `localStorage` as `fitnance_theme`, so it shows from the first paint. It is removed on logout.

Use the variables from `src/styles.css` instead of fixed colors:

| Variable | Use |
| --- | --- |
| `--primary-color` with `--on-primary-color` | Main buttons and the text on them |
| `--secondary-color` | Source of the link color |
| `--link-color` | Links, icons, focus outlines and the selected menu item |
| `--primary-font-color`, `--secondary-font-color` | Main and supporting text |
| `--background-color`, `--surface-color`, `--border-color` | Page, cards and dividers |
| `--input-border-color` | Borders of form fields |
| `--danger-color`, `--success-color` | Error and success text |

### Look

Pages are laid out like a nutrition label and a passbook: heavy rules, square corners and strong type (Archivo). Start a new part of a page with the `sheet` class instead of a rounded card.

### Private amounts

Income and savings are hidden until the user selects **Show amounts**. Use `MoneyVisibilityService` wherever an amount appears.

### Buttons and dialogs

- Use `matButton="elevated"` for the main action, and plain `matButton` for Cancel and other secondary actions.
- Pass `danger: true` to `ConfirmDialog` when the action deletes data. Its `icon` is a Material icon name.

### Layout

The menu is a sidebar from 768px up, and opens from the header on smaller screens. Pages that are not built yet use `<app-coming-soon>`.

### Icons

The source is `public/favicon.svg`. If you change it, export these again: `favicon.ico` (16, 32 and 48px), `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` and `apple-touch-icon.png` (180px). The last two have a solid background.

## Release a version

Versions follow [Semantic Versioning](https://semver.org). Use the same number for the website and the API when they are released together.

1. Run `npm version 1.1.0 --no-git-tag-version` with the new number. The Settings page shows it.
2. Add the changes to `CHANGELOG.md`, and update the version at the top of this file.
3. After the changes are merged, tag them: `git tag v1.1.0`, then `git push origin v1.1.0`.

Pushing to `main` builds the website and runs the tests. It does not deploy, because the deployment workflow's push trigger is turned off.
