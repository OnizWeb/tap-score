import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface PlayerScore {
  id: string;
  name: string;
  score: number;
}

@Injectable({
  providedIn: 'root',
})
export class ScoreService {
  private readonly storageKey = 'tap-score-current-game';

  private readonly history: PlayerScore[][] = [];

  private readonly canUndoSubject = new BehaviorSubject<boolean>(false);

  readonly canUndo$ = this.canUndoSubject.asObservable();

  private readonly playersSubject = new BehaviorSubject<PlayerScore[]>(this.loadFromStorage());

  readonly players$ = this.playersSubject.asObservable();

  get players(): PlayerScore[] {
    return this.playersSubject.value;
  }

  setupPlayers(names: string[]): void {
    this.clearHistory();
    const players = names
      .map((name) => name.trim())
      .filter(Boolean)
      .slice(0, 6)
      .map((name) => ({
        id: crypto.randomUUID(),
        name,
        score: 0,
      }));

    this.setPlayers(players);
  }

  incrementScore(playerId: string): void {
    if (!this.players.some((player) => player.id === playerId)) {
      return;
    }

    const players = this.players.map((player) =>
      player.id === playerId ? { ...player, score: player.score + 1 } : player,
    );

    this.setPlayers(players, true);
  }

  decrementScore(playerId: string): void {
    const player = this.players.find((player) => player.id === playerId);

    if (!player || player.score === 0) {
      return;
    }

    const players = this.players.map((p) => (p.id === playerId ? { ...p, score: p.score - 1 } : p));

    this.setPlayers(players, true);
  }

  undo(): void {
    const previousPlayers = this.history.pop();

    if (!previousPlayers) {
      return;
    }

    this.setPlayers(previousPlayers);
    this.canUndoSubject.next(this.history.length > 0);
  }

  resetScores(): void {
    this.clearHistory();

    const players = this.players.map((player) => ({
      ...player,
      score: 0,
    }));

    this.setPlayers(players);
  }

  clearGame(): void {
    this.clearHistory();
    localStorage.removeItem(this.storageKey);
    this.playersSubject.next([]);
  }

  private setPlayers(players: PlayerScore[], saveHistory = false): void {
    if (saveHistory) {
      this.history.push(this.players.map((player) => ({ ...player })));
      this.canUndoSubject.next(true);
    }

    this.playersSubject.next(players);
    localStorage.setItem(this.storageKey, JSON.stringify(players));
  }

  private loadFromStorage(): PlayerScore[] {
    const raw = localStorage.getItem(this.storageKey);

    if (!raw) return [];

    try {
      return JSON.parse(raw) as PlayerScore[];
    } catch {
      return [];
    }
  }

  private clearHistory(): void {
    this.history.length = 0;
    this.canUndoSubject.next(false);
  }
}
