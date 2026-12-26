# Changelog

Notable changes to the FitNance website. Versions follow [Semantic Versioning](https://semver.org).

## Unreleased

### Changed

- Login and Sign up pages look like a nutrition label on a FitNance package.

### Fixed

- The last error no longer stays on screen while logging in or signing up again.

## 1.0.0 - 2026-12-26

The first numbered version. It needs version 1.0.0 of the API.

### Added

- Dashboard with daily targets, savings and meal plans.
- Setup page for activity levels, fitness goals, food categories, serving units and meal types.
- Income and savings stay hidden until the user selects **Show amounts**.
- Menu that opens from the header on phones.
- Edit button for the user's own foods.
- Nutrition totals in meal plan details, and meal types from the database.
- FitNance icons for browsers, iPhone and Android.
- Version number on the Settings page.

### Changed

- New look based on nutrition labels and passbooks, on every page.
- Text and buttons stay readable with any theme color.
- The saved theme shows as soon as the app opens.
- Better labels, contrast and keyboard use.

### Removed

- "Bading" from the gender choices, because targets can only be calculated for Male or Female.

### Fixed

- New users now see their theme and profile right after signing up.
- The setup wizard shows the correct BMI status, and says when it cannot calculate or save.
- Saving a profile also updates BMR and TDEE.

### Security

- Passwords, income and profile details are no longer written to the browser console.
