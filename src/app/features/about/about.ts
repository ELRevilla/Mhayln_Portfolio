import { Component } from '@angular/core';

interface Highlight {
  number: string;
  title: string;
  description: string;
}

interface CareerStat {
  value: string;
  label: string;
  detail: string;
}

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  readonly stats: CareerStat[] = [
    {
      value: '7+',
      label: 'Years in IT',
      detail: 'Professional experience',
    },
    {
      value: '01',
      label: 'Full-Stack',
      detail: 'Application development',
    },
    {
      value: '02',
      label: 'Systems',
      detail: 'Support and operations',
    },
    {
      value: '03',
      label: 'Leadership',
      detail: 'Team and stakeholder coordination',
    },
  ];

  readonly highlights: Highlight[] = [
    {
      number: '01',
      title: 'Application Development',
      description:
        'Designing and developing web applications that translate business requirements into practical, reliable solutions.',
    },
    {
      number: '02',
      title: 'Systems & Operations',
      description:
        'Experienced in application support, system operations, production deployments, troubleshooting, and service improvement.',
    },
    {
      number: '03',
      title: 'Technical Leadership',
      description:
        'Coordinating developers and stakeholders, guiding technical work, and keeping projects aligned with operational needs.',
    },
    {
      number: '04',
      title: 'Process Automation',
      description:
        'Improving workflows through automation, system enhancements, and solutions that reduce repetitive work.',
    },
  ];

  readonly principles = [
    'Build technology around real business needs.',
    'Make complex processes simpler and more efficient.',
    'Collaborate, share knowledge, and keep improving.',
  ];
}
