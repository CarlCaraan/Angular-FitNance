import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of, throwError } from 'rxjs';
import { AuthService } from '../../services/authentication/auth.service';
import { MealPlanService } from '../../services/meal-plan/meal-plan.service';
import { ProfileService } from '../../services/profile/profile.service';
import { Dashboard } from './dashboard';

describe('Dashboard', () => {
  const getProfile = vi.fn();
  const list = vi.fn();

  function create() {
    TestBed.configureTestingModule({
      imports: [Dashboard],
      providers: [
        provideRouter([]),
        { provide: AuthService, useValue: { getUsername: () => 'ana' } },
        { provide: ProfileService, useValue: { getProfile } },
        { provide: MealPlanService, useValue: { list } },
      ],
    });
    const fixture = TestBed.createComponent(Dashboard);
    fixture.detectChanges();
    return fixture;
  }

  beforeEach(() => {
    list.mockReturnValue(of({ items: [], totalCount: 0, pageNumber: 1 }));
    getProfile.mockReturnValue(
      of({
        firstName: 'Ana',
        targetCalories: 1700,
        targetProtein: 100,
        targetCarbs: 100,
        targetFat: 100,
        savingsGoal: 100000,
        currentSavings: 25000,
      }),
    );
  });

  it('works out the share of calories and the savings left', () => {
    const { componentInstance, nativeElement } = create();
    expect(componentInstance.macros().map((macro) => Math.round(macro.percent))).toEqual([
      24, 24, 53,
    ]);
    expect(componentInstance.savings()).toMatchObject({ left: 75000, percent: 25 });
    expect(nativeElement.textContent).toContain('Nothing planned yet.');
  });

  it('keeps savings out of the page until the user shows them', () => {
    const fixture = create();
    const root: HTMLElement = fixture.nativeElement;
    expect(root.textContent).not.toMatch(/25,000|100,000|75,000|25%/);

    root.querySelector<HTMLButtonElement>('button[aria-pressed]')!.click();
    fixture.detectChanges();
    expect(root.textContent).toContain('₱25,000.00');
    expect(root.textContent).toContain('You have saved 25% of your goal.');
  });

  it('offers a retry when the profile cannot load', () => {
    getProfile.mockReturnValue(throwError(() => new Error('offline')));
    const { nativeElement } = create();
    expect(nativeElement.querySelector('[role="alert"]').textContent).toContain(
      'Could not load your profile.',
    );
  });
});
