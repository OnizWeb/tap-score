import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { ScoreService } from '../../core/services/score.service';

@Component({
  selector: 'app-setup',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './setup.html',
  styleUrl: './setup.scss',
})
export class Setup {
  private readonly scoreService = inject(ScoreService);
  private readonly router = inject(Router);

  readonly minPlayers = 1;
  readonly maxPlayers = 6;
  readonly Math = Math;

  playerCount = 2;
  playerNames: string[] = ['Joueur 1', 'Joueur 2'];

  updatePlayerCount(count: number): void {
    this.playerCount = count;

    this.playerNames = Array.from({ length: count }, (_, index) => {
      return this.playerNames[index] ?? `Joueur ${index + 1}`;
    });
  }

  startGame(): void {
    const names = this.playerNames
      .map((name, index) => name.trim() || `Joueur ${index + 1}`)
      .slice(0, this.playerCount);

    this.scoreService.setupPlayers(names);
    this.router.navigate(['/game']);
  }

  goToHistory(): void {
    this.router.navigate(['/history']);
  }

  trackByIndex(index: number): number {
    return index;
  }
}