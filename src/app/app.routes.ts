import { Routes } from '@angular/router';

import { Login } from './pages/auth/login/login';
import { Register } from './pages/auth/register/register';

import { Dashboard } from './pages/dashboard/dashboard';
import { Profile } from './pages/profile/profile';
import { Settings } from './pages/settings/settings';
import { Progress } from './pages/progress/progress';
import { ProfileSetup } from './pages/profile-setup/profile-setup';
import { Food } from './pages/food/food';
import { MealPlan } from './pages/meal-plan/meal-plan';
import { Setup } from './pages/setup/setup';
import { Workout } from './pages/workout/workout';

import { MainLayout } from './layouts/main-layout/main-layout';

import { authGuard } from './guards/auth-guard';
import { profileGuard } from './guards/profile-guard';

export const routes: Routes = [
  // ==========================================
  // DEFAULT ROUTE
  // ==========================================

  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },

  // ==========================================
  // AUTHENTICATION
  // ==========================================

  {
    path: 'login',
    title: 'Log in | FitNance',
    component: Login,
  },

  {
    path: 'register',
    title: 'Create account | FitNance',
    component: Register,
  },

  // ==========================================
  // MAIN APPLICATION
  // ==========================================

  {
    path: '',
    component: MainLayout,
    canActivate: [authGuard, profileGuard],

    children: [
      {
        path: 'dashboard',
        title: 'Dashboard | FitNance',
        component: Dashboard,
      },
      {
        path: 'setup',
        title: 'Setup | FitNance',
        component: Setup,
      },
      {
        path: 'food',
        title: 'Food List | FitNance',
        component: Food,
      },
      {
        path: 'meal',
        title: 'Meal Plan | FitNance',
        component: MealPlan,
      },
      {
        path: 'workout',
        title: 'Workout Plan | FitNance',
        component: Workout,
      },
      {
        path: 'progress',
        title: 'Progress | FitNance',
        component: Progress,
      },
      {
        path: 'profile',
        title: 'Profile | FitNance',
        component: Profile,
      },
      {
        path: 'settings',
        title: 'Settings | FitNance',
        component: Settings,
      },
    ],
  },

  // ==========================================
  // PROFILE SETUP
  // ==========================================

  {
    path: 'profile-setup',
    title: 'Profile Setup | FitNance',
    component: ProfileSetup,
    canActivate: [authGuard],
  },

  // ==========================================
  // UNKNOWN ADDRESS
  // ==========================================

  {
    path: '**',
    redirectTo: 'dashboard',
  },
];
