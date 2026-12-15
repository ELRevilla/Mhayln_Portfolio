import { Component } from '@angular/core';

interface CertificationItem {
  title: string;
  category: string;
  description: string;
}

@Component({
  selector: 'app-certifications',
  standalone: true,
  imports: [],
  templateUrl: './certifications.html',
  styleUrl: './certifications.scss',
})
export class Certifications {
  readonly education = {
    degree: 'Bachelor of Science in Information Technology',
    school: 'Polytechnic University of the Philippines',
    campus: 'Biñan Campus',
    period: '2014 — 2018',
  };

  readonly certifications: CertificationItem[] = [
    {
      title: 'ITIL Foundation',
      category: 'IT SERVICE MANAGEMENT',
      description: 'Foundational practices for effective IT service management.',
    },
    {
      title: 'Kaizen',
      category: 'CONTINUOUS IMPROVEMENT',
      description: 'Continuous improvement principles and process optimization.',
    },
    {
      title: 'WinAutomation RPA',
      category: 'PROCESS AUTOMATION',
      description: 'Robotic process automation and workflow efficiency.',
    },
    {
      title: 'Business Continuity Management',
      category: 'BUSINESS OPERATIONS',
      description: 'Business continuity awareness and operational resilience.',
    },
    {
      title: 'Signavio',
      category: 'PROCESS MANAGEMENT',
      description: 'Business process modeling and process analysis.',
    },
    {
      title: 'Security Awareness',
      category: 'INFORMATION SECURITY',
      description: 'Security awareness and responsible information handling.',
    },
    {
      title: 'AI Foundation',
      category: 'EMERGING TECHNOLOGY',
      description: 'Foundational understanding of artificial intelligence.',
    },
    {
      title: 'Industrial Basics and General Application',
      category: 'PROFESSIONAL DEVELOPMENT',
      description: 'General industrial knowledge and application fundamentals.',
    },
  ];
}
