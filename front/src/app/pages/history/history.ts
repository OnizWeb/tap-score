import { Component, inject, OnInit, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Router } from '@angular/router';
import { GameRecord, HistoryService } from '../../core/services/history.service';

@Component({
  selector: 'app-history',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './history.html',
  styleUrl: './history.scss',
})
export class History implements OnInit {
  readonly router = inject(Router);
  private readonly historyService = inject(HistoryService);

  games = signal<GameRecord[]>([]);

  async ngOnInit(): Promise<void> {
    this.games.set(await this.historyService.getGames());
  }

  async clearHistory(): Promise<void> {
    await this.historyService.clearHistory();
    this.games.set([]);
  }

  newGame(): void {
    this.router.navigate(['/setup']);
  }
}
