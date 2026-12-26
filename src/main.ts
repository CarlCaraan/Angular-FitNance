import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { restoreTheme } from './app/services/theme/theme-colors';

// Show the saved theme from the first paint instead of flashing the default one.
restoreTheme();

bootstrapApplication(App, appConfig).catch((err) => console.error(err));
