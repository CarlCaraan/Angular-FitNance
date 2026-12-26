import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MealPlanSummary } from '../../models/meal-plan/meal-plan';
import { UserProfile } from '../../models/profile/profile';
import { AuthService } from '../../services/authentication/auth.service';
import { MealPlanService } from '../../services/meal-plan/meal-plan.service';
import { MoneyVisibilityService } from '../../services/money-visibility/money-visibility.service';
import { ProfileService } from '../../services/profile/profile.service';

@Component({
  imports: [DatePipe, DecimalPipe, RouterLink, MatButtonModule, MatIconModule],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard implements OnInit {
  private readonly profileService = inject(ProfileService);
  private readonly mealPlanService = inject(MealPlanService);
  private readonly authService = inject(AuthService);
  readonly money = inject(MoneyVisibilityService);

  readonly today = new Date();

  readonly profile = signal<UserProfile | null>(null);
  readonly plans = signal<MealPlanSummary[] | null>(null);
  readonly profileError = signal(false);
  readonly plansError = signal(false);

  // Share of the daily calories: 4 kcal per gram of protein and carbs, 9 per gram of fat.
  readonly macros = computed(() => {
    const profile = this.profile();
    const macros = [
      { label: 'Protein', grams: profile?.targetProtein ?? 0, kcal: 4 },
      { label: 'Carbs', grams: profile?.targetCarbs ?? 0, kcal: 4 },
      { label: 'Fat', grams: profile?.targetFat ?? 0, kcal: 9 },
    ];
    const total = macros.reduce((sum, macro) => sum + macro.grams * macro.kcal, 0);
    return macros.map((macro) => ({
      ...macro,
      percent: total ? (macro.grams * macro.kcal * 100) / total : 0,
    }));
  });

  readonly savings = computed(() => {
    const goal = this.profile()?.savingsGoal ?? 0;
    const current = this.profile()?.currentSavings ?? 0;
    return {
      goal,
      current,
      left: Math.max(0, goal - current),
      percent: goal ? Math.max(0, (current * 100) / goal) : 0,
    };
  });

  ngOnInit() {
    this.loadProfile();
    this.loadPlans();
  }

  loadProfile() {
    const username = this.authService.getUsername();
    if (!username) return;

    this.profileError.set(false);
    this.profileService.getProfile(username).subscribe({
      next: (profile) => this.profile.set(profile),
      error: () => this.profileError.set(true),
    });
  }

  loadPlans() {
    this.plansError.set(false);
    this.mealPlanService.list(1, 4, '').subscribe({
      next: (result) => this.plans.set(result.items),
      error: () => this.plansError.set(true),
    });
  }
}
