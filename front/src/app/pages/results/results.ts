import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ScoreService } from '../../core/services/score.service';
import { HistoryService } from '../../core/services/history.service';

@Component({
  selector: 'app-results',
  standalone: true,
  templateUrl: './results.html',
  styleUrl: './results.scss',
})
export class Results implements OnInit {
  private readonly scoreService = inject(ScoreService);
  private readonly historyService = inject(HistoryService);
  private readonly router = inject(Router);

  ngOnInit(): void {
    this.historyService.saveGame(this.scoreService.players);
  }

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

  goToHistory(): void {
    this.router.navigate(['/history']);
  }
}