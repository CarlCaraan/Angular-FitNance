import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { SetupService } from '../../services/setup/setup.service';
import { Setup } from './setup';

describe('Setup', () => {
  const list = vi.fn((resource: string) =>
    of(
      resource === 'MealTypes'
        ? [{ mealTypeId: 'MT001', mealTypeName: 'Breakfast', sortOrder: 1, description: null }]
        : [{ activityLevelId: 'ACT001', activityLevelName: 'Sedentary', activityFactor: 1.2 }],
    ),
  );

  function create(isAdmin: boolean) {
    TestBed.configureTestingModule({
      imports: [Setup],
      providers: [{ provide: SetupService, useValue: { canManage: () => of(isAdmin), list } }],
    });
    const fixture = TestBed.createComponent(Setup);
    fixture.detectChanges();
    return fixture;
  }

  it('lets an admin manage records and switch lists', () => {
    const fixture = create(true);
    const root: HTMLElement = fixture.nativeElement;
    expect(root.querySelector('button[aria-label="Edit Sedentary"]')).toBeTruthy();

    fixture.componentInstance.select(fixture.componentInstance.sections[4]);
    fixture.detectChanges();
    expect(list).toHaveBeenLastCalledWith('MealTypes');
    expect(root.querySelector('tbody')!.textContent).toContain('Breakfast');
    expect(root.querySelector('button[aria-label="Delete Breakfast"]')).toBeTruthy();
  });

  it('is read-only for other users', () => {
    const root: HTMLElement = create(false).nativeElement;
    expect(root.querySelector('tbody')!.textContent).toContain('Sedentary');
    expect(root.querySelector('[aria-label^="Edit"], [aria-label^="Delete"]')).toBeNull();
    expect(root.textContent).toContain('Only admins can change them.');
  });
});
