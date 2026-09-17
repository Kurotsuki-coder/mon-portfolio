import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-parcours',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './parcours.html',
  styleUrl: './parcours.css'
})
export class Parcours {
  timeline = [
    {
      year: '2025 — En cours',
      title: 'Licence 3 Génie Logiciel',
      place: 'Institut Supérieur d\'Informatique (ISI), Fass-Colobane',
      description: 'Développement logiciel, architecture applicative, bases de données, algorithmique.'
    },
    {
      year: '2024',
      title: 'Maîtrise diplôme intermédiaire (A2)',
      place: 'British Council, Point E',
      description: 'Certification en anglais, niveau intermédiaire.'
    },
    {
      year: '2023',
      title: 'Baccalauréat Scientifique (Série S2)',
      place: 'Collège Notre Dame du Liban, Route de Front de Terre',
      description: 'Obtention du diplôme du baccalauréat, série scientifique.'
    }
  ];
}