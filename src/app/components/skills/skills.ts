import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.html',
  styleUrl: './skills.css'
})
export class Skills {
  skillGroups = [
    {
      title: 'Langages',
      tags: ['HTML / CSS', 'Java', 'C#', 'Python', 'Dart', 'PHP']
    },
    {
      title: 'Frameworks & Mobile',
      tags: ['Angular', 'Laravel', 'Flutter']
    },
    {
      title: 'Bases de données',
      tags: ['PostgreSQL', 'MySQL (phpMyAdmin, Workbench)']
    },
    {
      title: 'CMS',
      tags: ['WordPress']
    },
    {
      title: 'DevOps & Outils',
      tags: ['Git / GitHub', 'GitLab', 'Docker', 'Kubernetes', 'Jenkins', 'SonarQube']
    },
    {
      title: 'Design',
      tags: ['Figma']
    },
    {
      title: 'Systèmes',
      tags: ['Windows', 'Linux']
    },
    {
      title: 'Bureautique',
      tags: ['Word', 'PowerPoint', 'Excel']
    }
  ];
}