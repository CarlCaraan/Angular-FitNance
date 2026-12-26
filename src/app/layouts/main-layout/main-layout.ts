import { Component, DestroyRef, OnInit, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterOutlet } from '@angular/router';

import { Sidebar } from '../../components/sidebar/sidebar';
import { ThemeService } from '../../services/theme/user-theme.service';
import { AuthService } from '../../services/authentication/auth.service';
import { UserTheme } from '../../models/theme/user-theme';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { LoadingService } from '../../services/loading/loading.service';

@Component({
  selector: 'app-main-layout',
  imports: [RouterOutlet, Sidebar, MatProgressBarModule],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.css',
})
export class MainLayout implements OnInit {
  private readonly destroyRef = inject(DestroyRef);

  constructor(
    private themeService: ThemeService,
    private authService: AuthService,
    public loadingService: LoadingService,
  ) {}

  ngOnInit(): void {
    this.loadUserTheme();
  }

  private loadUserTheme(): void {
    const username = this.authService.getUsername();

    if (!username) {
      return;
    }

    this.themeService
      .getUserTheme(username)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (theme: UserTheme) => {
          this.themeService.applyTheme(theme);
        },
        error: (error) => {
          console.error('Failed to load user theme.', error);
        },
      });
  }
}
