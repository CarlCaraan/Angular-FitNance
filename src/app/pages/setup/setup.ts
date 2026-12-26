import { Component, OnInit, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Subscription, finalize } from 'rxjs';
import { ConfirmDialog } from '../../components/dialogs/confirm-dialog/confirm-dialog';
import { SetupDialog, SetupDialogData } from '../../components/dialogs/setup-dialog/setup-dialog';
import { SetupRecord, SetupSection } from '../../models/setup/setup';
import { LoadingService } from '../../services/loading/loading.service';
import { SetupService } from '../../services/setup/setup.service';
import { SETUP_SECTIONS } from './setup-sections';

@Component({
  selector: 'app-setup',
  standalone: true,
  imports: [MatButtonModule, MatIconModule],
  templateUrl: './setup.html',
})
export class Setup implements OnInit {
  private readonly service = inject(SetupService);
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);
  private readonly loadingService = inject(LoadingService);
  private request?: Subscription;

  readonly sections = SETUP_SECTIONS;
  readonly section = signal(SETUP_SECTIONS[0]);
  readonly records = signal<SetupRecord[]>([]);
  readonly canManage = signal(false);
  readonly busy = signal(false);
  readonly loadError = signal(false);

  ngOnInit() {
    this.service.canManage().subscribe({
      next: (canManage) => this.canManage.set(canManage),
      error: () => this.canManage.set(false),
    });
    this.load();
  }

  select(section: SetupSection) {
    if (section === this.section()) return;
    this.section.set(section);
    this.records.set([]);
    this.load();
  }

  load() {
    // Drop a slower response of the previous section.
    this.request?.unsubscribe();
    this.busy.set(true);
    this.loadingService.start();
    this.loadError.set(false);
    this.request = this.service
      .list(this.section().resource)
      .pipe(finalize(() => this.stop()))
      .subscribe({
        next: (records) => this.records.set(records),
        error: () => this.loadError.set(true),
      });
  }

  nameOf(record: SetupRecord) {
    return record[this.section().fields[0].key];
  }

  open(record?: SetupRecord) {
    const section = this.section();
    this.dialog
      .open<SetupDialog, SetupDialogData, boolean>(SetupDialog, {
        width: '480px',
        maxWidth: '95vw',
        data: { section, record },
      })
      .afterClosed()
      .subscribe((saved) => {
        if (saved) {
          this.snackBar.open('Setup saved.', 'Close', { duration: 4000 });
          this.load();
        }
      });
  }

  remove(record: SetupRecord) {
    const section = this.section();
    this.dialog
      .open(ConfirmDialog, {
        width: '350px',
        data: {
          title: `Delete ${section.itemName}`,
          message: `Delete "${this.nameOf(record)}"?`,
          icon: 'delete_outline',
          danger: true,
          confirmText: 'Delete',
          cancelText: 'Cancel',
        },
      })
      .afterClosed()
      .subscribe((confirmed) => {
        if (!confirmed) return;

        this.busy.set(true);
        this.loadingService.start();
        this.service.delete(section.resource, String(record[section.idKey])).subscribe({
          next: () => {
            this.snackBar.open('Setup deleted.', 'Close', { duration: 4000 });
            this.load();
          },
          error: (response) => {
            this.stop();
            this.snackBar.open(response.error?.message ?? 'Could not delete.', 'Close', {
              duration: 5000,
            });
          },
        });
      });
  }

  private stop() {
    this.busy.set(false);
    this.loadingService.stop();
  }
}
