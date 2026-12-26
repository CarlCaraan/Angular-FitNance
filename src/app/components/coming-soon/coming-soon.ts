import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';

// Shown for pages that are in the menu but not built yet.
@Component({
  selector: 'app-coming-soon',
  imports: [RouterLink, MatIconModule],
  template: `
    <div class="flex min-h-full flex-col items-center justify-center p-6 text-center">
      <mat-icon class="!h-10 !w-10 !text-[2.5rem] !text-[var(--link-color)]" aria-hidden="true">{{
        icon()
      }}</mat-icon>
      <h1 class="mt-4 text-2xl font-bold text-[var(--primary-font-color)]">{{ heading() }}</h1>
      <p class="mt-2 max-w-md text-sm text-[var(--secondary-font-color)]">{{ message() }}</p>
      <a
        routerLink="/meal"
        class="mt-5 text-sm font-medium text-[var(--link-color)] underline underline-offset-4"
        >Go to your meal plans</a
      >
    </div>
  `,
  styles: ':host { display: block; height: 100%; }',
})
export class ComingSoon {
  readonly icon = input.required<string>();
  readonly heading = input.required<string>();
  readonly message = input.required<string>();
}
