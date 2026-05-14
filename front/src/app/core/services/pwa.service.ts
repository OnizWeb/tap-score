import { Injectable, inject } from '@angular/core';
import { SwUpdate } from '@angular/service-worker';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PwaService {
  private readonly swUpdate = inject(SwUpdate);

  private installPromptEvent: BeforeInstallPromptEvent | null = null;

  readonly canInstall$ = new BehaviorSubject<boolean>(false);
  readonly isInstalled$ = new BehaviorSubject<boolean>(this.isStandalone());
  readonly updateAvailable$ = new BehaviorSubject<boolean>(false);

  constructor() {
    this.listenInstallPrompt();
    this.listenAppInstalled();
    this.listenForUpdates();
  }

  public install(): void {
    if (!this.installPromptEvent) return;

    this.installPromptEvent.prompt();

    this.installPromptEvent.userChoice.finally(() => {
      this.installPromptEvent = null;
      this.canInstall$.next(false);
    });
  }

  public async activateUpdate(): Promise<void> {
    if (!this.swUpdate.isEnabled) return;

    await this.swUpdate.activateUpdate();
    window.location.reload();
  }

  private listenInstallPrompt(): void {
    window.addEventListener('beforeinstallprompt', (event) => {
      event.preventDefault();

      this.installPromptEvent = event as BeforeInstallPromptEvent;
      this.canInstall$.next(true);
    });
  }

  private listenAppInstalled(): void {
    window.addEventListener('appinstalled', () => {
      this.installPromptEvent = null;
      this.canInstall$.next(false);
      this.isInstalled$.next(true);
    });
  }

  private listenForUpdates(): void {
    if (!this.swUpdate.isEnabled) return;

    this.swUpdate.versionUpdates.subscribe((event) => {
      if (event.type === 'VERSION_READY') {
        this.updateAvailable$.next(true);
      }
    });
  }

  private isStandalone(): boolean {
    return (
      window.matchMedia('(display-mode: standalone)').matches ||
      // iOS Safari
      (window.navigator as any).standalone === true
    );
  }
}

interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{
    outcome: 'accepted' | 'dismissed';
    platform: string;
  }>;
}
