import { Component } from '@angular/core';
import { About } from './features/about/about';
import { Projects } from './features/projects/projects';
import { TechStack } from './features/tech-stack/tech-stack';
import { Experience } from './features/experience/experience';
import { Certifications } from './features/certifications/certifications';
import { Contact } from './features/contact/contact';
import { ScrollRevealDirective } from './shared/directives/scroll-reveal.directive';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    About,
    Projects,
    TechStack,
    Experience,
    Certifications,
    Contact,
    ScrollRevealDirective,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  isMenuOpen = false;

  readonly currentYear = new Date().getFullYear();

  readonly navigation = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Tech Stack', href: '#tech-stack' },
    { label: 'Experience', href: '#experience' },
  ];

  closeMenu(): void {
    this.isMenuOpen = false;
  }

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }
}
