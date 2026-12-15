import { Component } from '@angular/core';

interface Skill {
  name: string;
  icon: string;
  iconUrl?: string;
}

interface SkillCategory {
  title: string;
  skills: Skill[];
}

@Component({
  selector: 'app-tech-stack',
  standalone: true,
  imports: [],
  templateUrl: './tech-stack.html',
  styleUrl: './tech-stack.scss',
})
export class TechStack {
  readonly categories: SkillCategory[] = [
    {
      title: 'Frontend Development',
      skills: [
        { name: 'Angular', icon: 'devicon-angular-plain colored' },
        { name: 'Vue.js', icon: 'devicon-vuejs-plain colored' },
        { name: 'React.js', icon: 'devicon-react-original colored' },
        { name: 'HTML5', icon: 'devicon-html5-plain colored' },
        { name: 'CSS3', icon: 'devicon-css3-plain colored' },
        { name: 'JavaScript', icon: 'devicon-javascript-plain colored' },
        { name: 'SCSS', icon: 'devicon-sass-original colored' },
      ],
    },
    {
      title: 'Backend Development',
      skills: [
        { name: 'PHP', icon: 'devicon-php-plain colored' },
        { name: 'Laravel', icon: 'devicon-laravel-original colored' },
        { name: 'C#', icon: 'devicon-csharp-plain colored' },
        { name: '.NET', icon: 'devicon-dotnetcore-plain colored' },
        {
          name: 'Google Apps Script',
          icon: 'devicon-google-plain colored',
        },
      ],
    },
    {
      title: 'Database Management',
      skills: [
        { name: 'MySQL', icon: 'devicon-mysql-plain colored' },
        {
          name: 'SQL Server',
          icon: 'devicon-microsoftsqlserver-plain colored',
        },
        {
          name: 'PostgreSQL',
          icon: 'devicon-postgresql-plain colored',
        },
        { name: 'MongoDB', icon: 'devicon-mongodb-plain colored' },
      ],
    },
    {
      title: 'Cloud & Deployment',
      skills: [
        { name: 'Azure', icon: 'devicon-azure-plain colored' },
        { name: 'Vercel', icon: 'devicon-vercel-original' },
        { name: 'Git', icon: 'devicon-git-plain colored' },
        { name: 'GitHub', icon: 'devicon-github-original' },
      ],
    },
    {
      title: 'Tools & Platforms',
      skills: [
        { name: 'Jira', icon: 'devicon-jira-plain colored' },
        {
          name: 'SharePoint',
          icon: '',
          iconUrl: 'https://cdn.simpleicons.org/microsoftsharepoint',
        },
        {
          name: 'Visual Studio',
          icon: 'devicon-visualstudio-plain colored',
        },
        { name: 'VS Code', icon: 'devicon-vscode-plain colored' },
        {
          name: 'WinAutomation',
          icon: '',
          iconUrl: 'https://cdn.simpleicons.org/microsoftpowerautomate',
        },
        {
          name: 'Signavio',
          icon: '',
          iconUrl: 'https://cdn.simpleicons.org/sap',
        },
      ],
    },
  ];
}
