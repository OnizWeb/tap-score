import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { ScoreService } from '../../core/services/score.service';

@Component({
  selector: 'app-results',
  standalone: true,
  templateUrl: './results.html',
  styleUrl: './results.scss',
})
export class Results {
  private readonly scoreService = inject(ScoreService);
  private readonly router = inject(Router);

  get ranking() {
    return [...this.scoreService.players].sort((a, b) => b.score - a.score);
  }

  get winner() {
    return this.ranking[0];
  }

  replay(): void {
    this.scoreService.resetScores();
    this.router.navigate(['/game']);
  }

  newGame(): void {
    this.scoreService.clearGame();
    this.router.navigate(['/setup']);
  }
}