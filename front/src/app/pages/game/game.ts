import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { ScoreService } from '../../core/services/score.service';

@Component({
  selector: 'app-game',
  standalone: true,
  templateUrl: './game.html',
  styleUrl: './game.scss',
  imports: [AsyncPipe],
})
export class Game {
  private readonly scoreService = inject(ScoreService);
  private readonly router = inject(Router);

  readonly canUndo$ = this.scoreService.canUndo$;

  get players() {
    return this.scoreService.players;
  }

  undo(): void {
    this.scoreService.undo();
  }

  increment(playerId: string): void {
    this.scoreService.incrementScore(playerId);
  }

  endGame(): void {
    this.router.navigate(['/results']);
  }
}
