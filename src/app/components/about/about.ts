import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class About {
  qualities = ['Curieux', 'Autonome', 'Esprit d\'équipe', 'Rigoureux', 'Sens du service'];
}