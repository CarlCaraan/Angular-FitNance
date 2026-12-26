import {
  applyThemeToDocument,
  clearTheme,
  contrast,
  linkColorOn,
  readable,
  restoreTheme,
  textColorOn,
} from './theme-colors';

describe('theme colors', () => {
  const root = document.documentElement;
  const theme = {
    userId: 'juan',
    themeMode: 'light',
    primaryColor: '#F472B6',
    secondaryColor: '#111111',
    primaryFontColor: '#064E3B',
    secondaryFontColor: '#6B7280',
    accentColor: '#A78BFA',
  };

  afterEach(() => clearTheme());

  it('picks text that is readable on any background', () => {
    for (const color of ['#10B981', '#059669', '#F472B6', '#EC4899', '#000000', '#FFFFFF']) {
      expect(contrast(color, textColorOn(color))).toBeGreaterThanOrEqual(4.5);
    }
  });

  it('makes any brand color readable as link text', () => {
    for (const color of ['#059669', '#EC4899', '#FFFF00', '#000080', '#808080']) {
      expect(contrast(linkColorOn(color, '#000000', '#FFFFFF'), '#FFFFFF')).toBeGreaterThan(4.5);
      expect(contrast(linkColorOn(color, '#FFFFFF', '#1F221F'), '#1F221F')).toBeGreaterThan(4.5);
    }
  });

  it('keeps a readable font color and replaces an unreadable one', () => {
    expect(readable('#064E3B', '#FFFFFF', '#000000')).toBe('#064E3B');
    expect(readable('#064E3B', '#1F221F', '#FFFFFF')).toBe('#FFFFFF');
    expect(readable('', '#FFFFFF', '#000000')).toBe('#000000');
  });

  it('applies, restores and clears a theme', () => {
    applyThemeToDocument({ ...theme, themeMode: 'dark' });
    expect(root.classList.contains('dark')).toBe(true);
    expect(root.style.getPropertyValue('--primary-font-color')).toBe('#FFFFFF');

    root.removeAttribute('style');
    restoreTheme();
    expect(root.style.getPropertyValue('--primary-color')).toBe('#F472B6');

    clearTheme();
    restoreTheme();
    expect(root.style.getPropertyValue('--primary-color')).toBe('');
    expect(root.classList.contains('dark')).toBe(false);
  });
});
