import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.html',
  styleUrl: './projects.css'
})
export class Projects {
  githubProfile = 'https://github.com/Kurotsuki-coder';

  projects = [
    {
      title: 'LexConnect',
      type: 'Web',
      description: 'Application de mise en relation entre citoyens et avocats, facilitant l\'accès à des conseils juridiques.',
      tech: ['Web'],
      link: 'https://github.com/Kurotsuki-coder/LexConnect'
    },
    {
      title: 'Application de messagerie',
      type: 'Java',
      description: 'Application de messagerie développée en Java, avec gestion des échanges entre utilisateurs.',
      tech: ['Java', 'POO'],
      link: 'https://github.com/Kurotsuki-coder/Proje--JAVA'
    },
    {
      title: 'Application météo',
      type: 'Flutter',
      description: 'Application météo multiplateforme (Android et Windows) développée avec Flutter.',
      tech: ['Flutter', 'Dart', 'Multiplateforme'],
      link: 'https://github.com/Kurotsuki-coder/projet-flutter'
    }
  ];
}