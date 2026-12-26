import { Injectable, signal } from '@angular/core';

// Income and savings stay hidden until the user asks to see them.
// Not stored on purpose: they are hidden again after a reload or logout.
@Injectable({ providedIn: 'root' })
export class MoneyVisibilityService {
  private readonly _visible = signal(false);
  readonly visible = this._visible.asReadonly();

  toggle(): void {
    this._visible.update((visible) => !visible);
  }

  hide(): void {
    this._visible.set(false);
  }
}
