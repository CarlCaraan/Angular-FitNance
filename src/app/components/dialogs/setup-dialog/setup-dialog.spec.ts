import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { of, throwError } from 'rxjs';
import { SETUP_SECTIONS } from '../../../pages/setup/setup-sections';
import { SetupService } from '../../../services/setup/setup.service';
import { SetupDialog, SetupDialogData } from './setup-dialog';

describe('SetupDialog', () => {
  const mealTypes = SETUP_SECTIONS.find((section) => section.resource === 'MealTypes')!;
  const save = vi.fn();
  const close = vi.fn();

  function create(data: SetupDialogData): ComponentFixture<SetupDialog> {
    vi.clearAllMocks();
    save.mockReturnValue(of({}));
    TestBed.configureTestingModule({
      imports: [SetupDialog],
      providers: [
        { provide: MAT_DIALOG_DATA, useValue: data },
        { provide: MatDialogRef, useValue: { close } },
        { provide: SetupService, useValue: { save } },
      ],
    });
    const fixture = TestBed.createComponent(SetupDialog);
    fixture.detectChanges();
    return fixture;
  }

  it('does not save missing or out of range values', () => {
    const dialog = create({ section: mealTypes }).componentInstance;
    dialog.save();
    dialog.setupForm.setValue({ mealTypeName: '   ', sortOrder: 1, description: null });
    dialog.save();
    dialog.setupForm.setValue({ mealTypeName: 'Supper', sortOrder: 1.5, description: null });
    dialog.save();
    dialog.setupForm.setValue({ mealTypeName: 'Supper', sortOrder: 0, description: null });
    dialog.save();
    expect(save).not.toHaveBeenCalled();
  });

  it('adds a trimmed record', () => {
    const dialog = create({ section: mealTypes }).componentInstance;
    dialog.setupForm.setValue({ mealTypeName: ' Supper ', sortOrder: 6, description: ' ' });
    dialog.save();
    expect(save).toHaveBeenCalledWith(
      'MealTypes',
      { mealTypeName: 'Supper', sortOrder: 6, description: null },
      undefined,
    );
    expect(close).toHaveBeenCalledWith(true);
  });

  it('shows the API message when an edit is rejected', () => {
    const fixture = create({
      section: mealTypes,
      record: { mealTypeId: 'MT003', mealTypeName: 'Lunch', sortOrder: 3, description: null },
    });
    save.mockReturnValue(throwError(() => ({ error: { message: '"Lunch" is used.' } })));
    fixture.componentInstance.save();
    fixture.detectChanges();
    expect(save.mock.calls[0][2]).toBe('MT003');
    expect(close).not.toHaveBeenCalled();
    expect(fixture.nativeElement.querySelector('[role="alert"]').textContent).toContain(
      '"Lunch" is used.',
    );
  });
});
