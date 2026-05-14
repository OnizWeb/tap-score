import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { ScoreService } from '../../core/services/score.service';

@Component({
  selector: 'app-game',
  standalone: true,
  templateUrl: './game.html',
  styleUrl: './game.scss',
})
export class Game {
  private readonly scoreService = inject(ScoreService);
  private readonly router = inject(Router);

  get players() {
    return this.scoreService.players;
  }

  increment(playerId: string): void {
    this.scoreService.incrementScore(playerId);
  }

  endGame(): void {
    this.router.navigate(['/results']);
  }
}