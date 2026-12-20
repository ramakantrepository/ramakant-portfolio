import { Component,signal,effect } from '@angular/core';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrl: '../styles.css'
})
export class AppComponent {
  menuOpen = false;
   themes = ['blue', 'black', 'slate','light','dark'];
  currentTheme = signal(0);
constructor() { 
  effect(() => {
      const theme = this.themes[this.currentTheme()];

      document.body.setAttribute('data-theme', theme);
      localStorage.setItem('portfolio-theme', theme);
    });
  }
   changeTheme(): void {
    this.currentTheme.update(index =>
      (index + 1) % this.themes.length
    );
  }
  readonly skills = [
    { group: 'Backend engineering', items: ['C#', 'ASP.NET Core', 'ASP.NET MVC', 'Web API', 'Entity Framework Core', 'WCF', 'Node.js'] },
    { group: 'Frontend', items: ['Angular', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3'] },
    { group: 'Databases', items: ['SQL Server', 'Oracle PL/SQL', 'PostgreSQL'] },
    { group: 'Architecture & delivery', items: ['.Net Core','REST APIs', 'Microservices', 'Agile / Scrum', 'Git', 'TFS', 'IIS','Azure Fundamentals','Azure Functions','Azure Services', 'CI/CD fundamentals'] }
  ];

  readonly projects = [
    {
      number: '01',
      name: 'Enterprise Media Platform',
      type: 'PRODUCT DEVELOPMENT · MEDIA DOMAIN',
      description: 'Contributed to client-driven features and product enhancements for enterprise media solutions serving international customers.',
      details: ['Translated business needs into technical requirements and PRDs', 'Worked across development, smoke testing, UAT and production releases', 'Collaborated with a 12-member delivery team'],
      stack: ['C#', 'ASP.NET', 'SQL Server', 'REST APIs']
    },
    {
      number: '02',
      name: 'Webhook Processing Service',
      type: 'BACKEND · RELIABLE EVENT PROCESSING',
      description: 'A portfolio demonstration of reliable webhook handling with persistence, retries and worker-based processing.',
      details: ['ASP.NET Core 8 and Entity Framework Core', 'SQL Server-backed event status and retry tracking', 'Designed to demonstrate safe processing and operational recovery'],
      stack: ['.NET 8', 'EF Core', 'SQL Server', 'Background Worker']
    },
    {
      number: '03',
      name: 'Oracle to PostgreSQL Migration',
      type: 'DATA ENGINEERING · MIGRATION',
      description: 'Migration work involving data movement from Oracle to PostgreSQL using Node.js-based processing.',
      details: ['Supported migration of 1M+ records', 'Focused on data consistency and validation', 'Worked with relational data and SQL troubleshooting'],
      stack: ['Node.js', 'Oracle', 'PostgreSQL', 'SQL']
    },
    {
      number: '04',
      name: 'API Performance & Production Support',
      type: 'ENGINEERING · OPTIMIZATION',
      description: 'Examples of performance and support outcomes from professional engineering work.',
      details: ['Contributed to reducing production incidents by 60%', 'Improved API response times by up to 90%', 'Supported 20+ releases and 10+ global customers'],
      stack: ['ASP.NET', 'SQL', 'Monitoring', 'Production Support']
    }
  ];

  readonly experience = [
    {
      role: 'Senior Software Engineer',
      company: 'Product-based organization',
      period: 'Current / Recent',
      description: 'Develop and enhance enterprise software for international media-domain clients. Work with stakeholders to understand requirements, translate BRDs into PRDs, implement features, support testing and coordinate production releases.'
    }
  ];

  closeMenu(): void {
    this.menuOpen = false;
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }
}