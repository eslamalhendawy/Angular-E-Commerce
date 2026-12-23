import { Service } from '@angular/core';

@Service()
export class Theme {
  isDarkMode: boolean = true;

  applyTheme() {
    document.documentElement.classList.toggle('dark', this.isDarkMode);
  }

  toggleTheme() {
    this.isDarkMode = !this.isDarkMode;
    this.applyTheme();
  }
}
