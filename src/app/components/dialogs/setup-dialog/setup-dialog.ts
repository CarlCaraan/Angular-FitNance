import { Component, inject, signal } from '@angular/core';
import { FormControl, FormRecord, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { finalize } from 'rxjs';
import { SetupField, SetupRecord, SetupSection } from '../../../models/setup/setup';
import { SetupService } from '../../../services/setup/setup.service';

export interface SetupDialogData {
  section: SetupSection;
  record?: SetupRecord;
}

@Component({
  selector: 'app-setup-dialog',
  standalone: true,
  imports: [ReactiveFormsModule, MatButtonModule, MatDialogModule],
  templateUrl: './setup-dialog.html',
})
export class SetupDialog {
  readonly data = inject<SetupDialogData>(MAT_DIALOG_DATA);
  private readonly dialogRef = inject(MatDialogRef<SetupDialog, boolean>);
  private readonly service = inject(SetupService);

  readonly saving = signal(false);
  readonly error = signal('');
  readonly setupForm = new FormRecord<FormControl<string | number | null>>(
    Object.fromEntries(
      this.data.section.fields.map((field) => [
        field.key,
        new FormControl(this.data.record?.[field.key] ?? null, this.validators(field)),
      ]),
    ),
  );

  isInvalid(field: SetupField) {
    const control = this.setupForm.controls[field.key];
    return control.touched && control.invalid;
  }

  errorText(field: SetupField) {
    return field.type === 'number'
      ? `Enter a number from ${field.min} to ${field.max}.`
      : `Enter a ${field.label.toLowerCase()}.`;
  }

  save() {
    if (this.saving()) return;
    if (this.setupForm.invalid) {
      this.setupForm.markAllAsTouched();
      return;
    }

    const { section, record } = this.data;
    const request = Object.fromEntries(
      Object.entries(this.setupForm.getRawValue()).map(([key, value]) => [
        key,
        typeof value === 'string' ? value.trim() || null : value,
      ]),
    );

    this.error.set('');
    this.saving.set(true);
    this.dialogRef.disableClose = true;
    this.service
      .save(section.resource, request, record ? String(record[section.idKey]) : undefined)
      .pipe(
        finalize(() => {
          this.saving.set(false);
          this.dialogRef.disableClose = false;
        }),
      )
      .subscribe({
        next: () => this.dialogRef.close(true),
        error: (response) =>
          this.error.set(response.error?.message ?? `Could not save the ${section.itemName}.`),
      });
  }

  private validators(field: SetupField) {
    const validators = [];
    // The pattern rejects names made of spaces only.
    if (field.required) validators.push(Validators.required, Validators.pattern(/\S/));
    if (field.maxLength) validators.push(Validators.maxLength(field.maxLength));
    if (field.min != null) validators.push(Validators.min(field.min));
    if (field.max != null) validators.push(Validators.max(field.max));
    if (field.step === '1') validators.push(Validators.pattern(/^\d+$/));
    return validators;
  }
}
