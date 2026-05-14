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

  private readonly playersSubject = new BehaviorSubject<PlayerScore[]>(
    this.loadFromStorage()
  );

  readonly players$ = this.playersSubject.asObservable();

  get players(): PlayerScore[] {
    return this.playersSubject.value;
  }

  setupPlayers(names: string[]): void {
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
    const players = this.players.map((player) =>
      player.id === playerId
        ? { ...player, score: player.score + 1 }
        : player
    );

    this.setPlayers(players);
  }

  decrementScore(playerId: string): void {
    const players = this.players.map((player) =>
      player.id === playerId
        ? { ...player, score: Math.max(0, player.score - 1) }
        : player
    );

    this.setPlayers(players);
  }

  resetScores(): void {
    const players = this.players.map((player) => ({
      ...player,
      score: 0,
    }));

    this.setPlayers(players);
  }

  clearGame(): void {
    localStorage.removeItem(this.storageKey);
    this.playersSubject.next([]);
  }

  private setPlayers(players: PlayerScore[]): void {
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
}