import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private dark = false;

  constructor() {
    const savedTheme = localStorage.getItem('theme');
    this.dark = savedTheme === 'dark';
    this.applyTheme();
  }

  toggleTheme() {
    this.dark = !this.dark;
    this.applyTheme();
    localStorage.setItem('theme', this.dark ? 'dark' : 'light');
  }

  isDark(): boolean {
    return this.dark;
  }

  private applyTheme() {
    if (this.dark) {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }
  }
}