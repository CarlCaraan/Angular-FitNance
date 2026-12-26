import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Sidebar } from './sidebar';

describe('Sidebar', () => {
  let component: Sidebar;
  let fixture: ComponentFixture<Sidebar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Sidebar],
      providers: [provideRouter([{ path: '**', children: [] }])],
    }).compileComponents();

    fixture = TestBed.createComponent(Sidebar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('opens the phone menu and closes it with Escape or by choosing a page', () => {
    const root: HTMLElement = fixture.nativeElement;
    const open = root.querySelector<HTMLButtonElement>('button[aria-label="Open menu"]')!;

    open.click();
    fixture.detectChanges();
    expect(open.getAttribute('aria-expanded')).toBe('true');
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(component.mobileOpen()).toBe(false);

    open.click();
    root.querySelector<HTMLAnchorElement>('nav a')!.click();
    expect(component.mobileOpen()).toBe(false);
  });

  it('keeps page names available when collapsed', () => {
    component.toggleSidebar();
    fixture.detectChanges();
    const link: HTMLElement = fixture.nativeElement.querySelector('nav a');
    expect(link.title).toBe('Dashboard');
    expect(link.textContent).toContain('Dashboard');
  });
});
