import { Component } from '@angular/core';

interface ExperienceItem {
  period: string;
  company: string;
  role: string;
  location: string;
  type: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
  current?: boolean;
}

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [],
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
})
export class Experience {
  readonly experiences: ExperienceItem[] = [
    {
      period: 'JUL 2026 — PRESENT',
      company: 'APFC – FastCat',
      role: 'MIS Supervisor',
      location: 'Philippines',
      type: 'LEADERSHIP & SYSTEM DEVELOPMENT',
      description:
        'Leading application development and IT system initiatives, coordinating stakeholders and supporting the continuous improvement of business-critical systems.',
      responsibilities: [
        'Coordinate and guide Senior and Junior Developers in development activities and project priorities.',
        'Designed and developed an internal Teller Booking System to support ticketing operations.',
        'Lead the SelfBook online booking system upgrade and modernization initiatives.',
        'Develop management dashboards and workflow automations to improve operational visibility and efficiency.',
        'Support existing business applications and coordinate system-related requirements with stakeholders.',
      ],
      technologies: [
        'Vue.js',
        'PHP',
        'Laravel',
        'Angular',
        'MySQL',
        'Google Apps Script',
      ],
      current: true,
    },
    {
      period: '2021 — 2026',
      company: 'DXC Technology',
      role: 'Senior Analyst / Support Lead',
      location: 'Philippines',
      type: 'APPLICATION SUPPORT & TECHNICAL LEADERSHIP',
      description:
        'Handled enterprise application support and technical coordination, helping maintain system stability and reliable service delivery.',
      responsibilities: [
        'Coordinated incident resolution and application support activities.',
        'Supported release management and production deployment processes.',
        'Worked with technical teams to investigate issues and implement solutions.',
        'Contributed to automation initiatives and SQL-based analysis.',
        'Supported application development using modern web and enterprise technologies.',
      ],
      technologies: [
        'Angular',
        'React.js',
        'C#',
        '.NET',
        'SQL Server',
        'Azure',
      ],
    },
    {
      period: '2019 — 2021',
      company: 'DXC Technology',
      role: 'Software Engineer / SME',
      location: 'Philippines',
      type: 'SOFTWARE DEVELOPMENT & APPLICATION OPERATIONS',
      description:
        'Built a foundation in enterprise software engineering while supporting business-critical applications in a production environment.',
      responsibilities: [
        'Provided application support in a 24/7 operational environment.',
        'Participated in production deployments and Azure-related activities.',
        'Contributed to application development, maintenance, and system migration.',
        'Worked with QA and technical teams to investigate and resolve application issues.',
        'Supported full-stack development and application troubleshooting.',
      ],
      technologies: [
        'C#',
        '.NET',
        'PHP',
        'JavaScript',
        'SQL',
        'Azure',
      ],
    },
  ];

  getTechnologyIcon(technology: string): string {
    const icons: Record<string, string> = {
      'Vue.js': 'devicon-vuejs-plain colored',
      PHP: 'devicon-php-plain colored',
      Laravel: 'devicon-laravel-original colored',
      Angular: 'devicon-angular-plain colored',
      MySQL: 'devicon-mysql-plain colored',
      'Google Apps Script': 'devicon-google-plain colored',
      'React.js': 'devicon-react-original colored',
      'C#': 'devicon-csharp-plain colored',
      '.NET': 'devicon-dotnetcore-plain colored',
      'SQL Server': 'devicon-microsoftsqlserver-plain colored',
      Azure: 'devicon-azure-plain colored',
      JavaScript: 'devicon-javascript-plain colored',
      SQL: 'devicon-azuresqldatabase-plain colored',
    };

    return icons[technology] ?? 'devicon-code-plain';
  }
}
