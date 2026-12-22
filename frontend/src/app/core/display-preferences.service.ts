import { Injectable, signal } from '@angular/core';

export const DISPLAY_THEME_KEY = 'retail360.display.theme';
export const DISPLAY_TEXT_KEY = 'retail360.display.text';

export type DisplayTheme = 'day' | 'evening';
export type DisplayText = 'normal' | 'large';

/**
 * Screen comfort for long shifts: an evening (low-light) theme and a larger text size.
 * Each choice is stored on this computer only. `index.html` applies the stored values
 * before Angular starts, so the screen does not flash the other theme.
 */
@Injectable({ providedIn: 'root' })
export class DisplayPreferences {
  readonly theme = signal<DisplayTheme>(readStored(DISPLAY_THEME_KEY) === 'evening' ? 'evening' : 'day');
  readonly text = signal<DisplayText>(readStored(DISPLAY_TEXT_KEY) === 'large' ? 'large' : 'normal');

  constructor() {
    this.apply();
  }

  toggleTheme(): void {
    this.theme.update((theme) => (theme === 'evening' ? 'day' : 'evening'));
    writeStored(DISPLAY_THEME_KEY, this.theme());
    this.apply();
  }

  toggleText(): void {
    this.text.update((text) => (text === 'large' ? 'normal' : 'large'));
    writeStored(DISPLAY_TEXT_KEY, this.text());
    this.apply();
  }

  private apply(): void {
    const root = globalThis.document?.documentElement;
    if (!root) {
      return;
    }

    root.dataset['theme'] = this.theme();
    root.dataset['text'] = this.text();
  }
}

function readStored(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStored(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    // The preference is optional when storage is unavailable.
  }
}
