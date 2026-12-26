import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../../services/authentication/auth.service';

interface NavItem {
  path: string;
  label: string;
  icon: string;
  soon?: boolean;
}

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive, MatIconModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
  host: { '(document:keydown.escape)': 'mobileOpen.set(false)' },
})
export class Sidebar {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  // Desktop: icons only
  readonly isCollapsed = signal(false);
  // Phones and small tablets: the menu opens over the page
  readonly mobileOpen = signal(false);

  readonly groups: NavItem[][] = [
    [
      { path: '/dashboard', label: 'Dashboard', icon: 'space_dashboard' },
      { path: '/food', label: 'Food List', icon: 'restaurant' },
      { path: '/meal', label: 'Meal Plan', icon: 'calendar_month' },
      { path: '/workout', label: 'Workout Plan', icon: 'fitness_center', soon: true },
      { path: '/progress', label: 'Progress', icon: 'insights', soon: true },
    ],
    [
      { path: '/profile', label: 'Profile', icon: 'person' },
      { path: '/setup', label: 'Setup', icon: 'tune' },
      { path: '/settings', label: 'Settings', icon: 'settings' },
    ],
  ];

  toggleSidebar(): void {
    this.isCollapsed.update((collapsed) => !collapsed);
  }

  logout(): void {
    // Remove JWT token from localStorage
    this.authService.logout();

    // Redirect back to login
    this.router.navigate(['/login']);
  }
}
