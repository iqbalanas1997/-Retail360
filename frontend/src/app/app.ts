import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { DisplayPreferences } from './core/display-preferences.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
})
export class App {
  // Applies the stored screen comfort choice (evening light, larger text) on every page, including sign-in.
  protected readonly display = inject(DisplayPreferences);
}
