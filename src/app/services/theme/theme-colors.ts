import { UserTheme } from '../../models/theme/user-theme';

// Kept in localStorage so the saved theme shows before the API responds. Cleared on logout.
const CACHE_KEY = 'fitnance_theme';

const INK = '#111827';
const WHITE = '#FFFFFF';

const LIGHT = { surface: '#FFFFFF', font: '#000000', mutedFont: '#6B7280' };
const DARK = { surface: '#1F221F', font: '#FFFFFF', mutedFont: '#9CA3AF' };

const THEME_PROPERTIES = [
  '--primary-color',
  '--secondary-color',
  '--accent-color',
  '--primary-font-color',
  '--secondary-font-color',
  '--on-primary-color',
  '--on-secondary-color',
  '--link-color',
];

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((start) => {
    const channel = parseInt(hex.slice(start, start + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(first: string, second: string): number {
  const [low, high] = [luminance(first), luminance(second)].sort((a, b) => a - b);
  return (high + 0.05) / (low + 0.05);
}

const isHex = (color: string | null | undefined): color is string =>
  /^#[0-9a-f]{6}$/i.test(color ?? '');

// The text color, dark or white, that is easier to read on a background.
export function textColorOn(background: string): string {
  return contrast(WHITE, background) >= contrast(INK, background) ? WHITE : INK;
}

// Moves a color toward the font color until it is readable as text on the surface.
export function linkColorOn(color: string, font: string, surface: string): string {
  const channels = (hex: string) =>
    [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16));
  const [from, to] = [channels(color), channels(font)];

  for (let share = 0; share < 1; share += 0.1) {
    const mixed =
      '#' +
      from
        .map((value, i) => Math.round(value + (to[i] - value) * share))
        .map((value) => value.toString(16).padStart(2, '0'))
        .join('');
    if (contrast(mixed, surface) >= 5) return mixed;
  }
  return font;
}

// Keeps the user's font color unless it would be hard to read in the current mode.
export function readable(color: string, surface: string, fallback: string): string {
  return isHex(color) && contrast(color, surface) >= 4.5 ? color : fallback;
}

export function isDarkMode(themeMode: string): boolean {
  return (
    themeMode === 'dark' ||
    (themeMode === 'system' && !!window.matchMedia?.('(prefers-color-scheme: dark)')?.matches)
  );
}

export function applyThemeToDocument(theme: UserTheme): void {
  const root = document.documentElement;
  const dark = isDarkMode(theme.themeMode);
  const defaults = dark ? DARK : LIGHT;

  if (isHex(theme.primaryColor)) {
    root.style.setProperty('--primary-color', theme.primaryColor);
    root.style.setProperty('--on-primary-color', textColorOn(theme.primaryColor));
  }
  if (isHex(theme.secondaryColor)) {
    root.style.setProperty('--secondary-color', theme.secondaryColor);
    root.style.setProperty('--on-secondary-color', textColorOn(theme.secondaryColor));
    root.style.setProperty(
      '--link-color',
      linkColorOn(theme.secondaryColor, defaults.font, defaults.surface),
    );
  }
  if (isHex(theme.accentColor)) root.style.setProperty('--accent-color', theme.accentColor);

  root.style.setProperty(
    '--primary-font-color',
    readable(theme.primaryFontColor, defaults.surface, defaults.font),
  );
  root.style.setProperty(
    '--secondary-font-color',
    readable(theme.secondaryFontColor, defaults.surface, defaults.mutedFont),
  );
  root.classList.toggle('dark', dark);

  localStorage.setItem(CACHE_KEY, JSON.stringify(theme));
}

export function restoreTheme(): void {
  try {
    const theme = JSON.parse(localStorage.getItem(CACHE_KEY) ?? 'null');
    if (theme) applyThemeToDocument(theme);
  } catch {
    localStorage.removeItem(CACHE_KEY);
  }
}

export function clearTheme(): void {
  localStorage.removeItem(CACHE_KEY);
  THEME_PROPERTIES.forEach((name) => document.documentElement.style.removeProperty(name));
  document.documentElement.classList.remove('dark');
}
