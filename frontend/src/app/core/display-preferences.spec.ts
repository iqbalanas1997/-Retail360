import { TestBed } from '@angular/core/testing';

import { DISPLAY_TEXT_KEY, DISPLAY_THEME_KEY, DisplayPreferences } from './display-preferences.service';

describe('DisplayPreferences', () => {
  beforeEach(() => {
    localStorage.clear();
    delete document.documentElement.dataset['theme'];
    delete document.documentElement.dataset['text'];
    TestBed.resetTestingModule();
  });

  it('starts in day light with normal text and marks the page', () => {
    const display = TestBed.inject(DisplayPreferences);

    expect(display.theme()).toBe('day');
    expect(display.text()).toBe('normal');
    expect(document.documentElement.dataset['theme']).toBe('day');
    expect(document.documentElement.dataset['text']).toBe('normal');
  });

  it('switches to evening light and larger text and remembers both on this computer', () => {
    const display = TestBed.inject(DisplayPreferences);

    display.toggleTheme();
    display.toggleText();

    expect(document.documentElement.dataset['theme']).toBe('evening');
    expect(document.documentElement.dataset['text']).toBe('large');
    expect(localStorage.getItem(DISPLAY_THEME_KEY)).toBe('evening');
    expect(localStorage.getItem(DISPLAY_TEXT_KEY)).toBe('large');

    display.toggleTheme();
    expect(document.documentElement.dataset['theme']).toBe('day');
    expect(localStorage.getItem(DISPLAY_THEME_KEY)).toBe('day');
  });

  it('restores the stored choice', () => {
    localStorage.setItem(DISPLAY_THEME_KEY, 'evening');
    localStorage.setItem(DISPLAY_TEXT_KEY, 'large');

    const display = TestBed.inject(DisplayPreferences);

    expect(display.theme()).toBe('evening');
    expect(display.text()).toBe('large');
    expect(document.documentElement.dataset['theme']).toBe('evening');
  });

  it('ignores an unknown stored value', () => {
    localStorage.setItem(DISPLAY_THEME_KEY, 'neon');

    expect(TestBed.inject(DisplayPreferences).theme()).toBe('day');
  });
});
