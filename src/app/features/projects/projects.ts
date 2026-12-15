import { Component } from '@angular/core';

interface Project {
  number: string;
  category: string;
  title: string;
  description: string;
  contribution: string;
  image: string;
  technologies: string[];
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  activeIndex = 0;

  readonly projects: Project[] = [
    {
      number: '01',
      category: 'WEB APPLICATION · FERRY BOOKING',
      title: 'FastCat SelfBook',
      description:
        'An online ferry booking platform designed to modernize the passenger booking experience and replace the legacy booking system.',
      contribution:
        'Led the online booking upgrade, coordinating system development, booking workflows, payment integration, and operational requirements.',
      image: 'assets/images/projects/fastcat-selfbook.png',
      technologies: ['Angular', 'Laravel', 'PHP', 'MySQL', 'REST API'],
    },
    {
      number: '02',
      category: 'INTERNAL SYSTEM · BOOKING PLATFORM',
      title: 'Teller Booking System',
      description:
        'An internal booking platform designed to streamline ticket transactions and improve the workflow of FastCat tellers.',
      contribution:
        'Designed and developed the application, translating operational requirements into practical booking workflows.',
      image: 'assets/images/projects/teller-booking-system.png',
      technologies: ['Vue.js', 'PHP', 'Laravel', 'MySQL'],
    },
    {
      number: '03',
      category: 'BUSINESS INTELLIGENCE · DASHBOARD',
      title: 'Management Dashboard',
      description:
        'A collection of management-focused dashboards that present operational information in a more accessible and organized format.',
      contribution:
        'Developed dashboard solutions to support management visibility, reporting, and operational decision-making.',
      image: 'assets/images/projects/management-dashboard.png',
      technologies: ['JavaScript', 'PHP', 'SQL', 'Data Visualization'],
    },
    {
      number: '04',
      category: 'PROCESS AUTOMATION · PRODUCTIVITY',
      title: 'Automation Workflows',
      description:
        'Workflow automations created to reduce repetitive tasks and improve the efficiency of day-to-day business processes.',
      contribution:
        'Implemented Google Apps Script automations and supported process improvement initiatives.',
      image: 'assets/images/projects/automation-workflows.png',
      technologies: ['Google Apps Script', 'JavaScript', 'WinAutomation'],
    },
  ];

  get activeProject(): Project {
    return this.projects[this.activeIndex];
  }

  nextProject(): void {
    this.activeIndex = (this.activeIndex + 1) % this.projects.length;
  }

  previousProject(): void {
    this.activeIndex =
      (this.activeIndex - 1 + this.projects.length) % this.projects.length;
  }

  selectProject(index: number): void {
    this.activeIndex = index;
  }
}
