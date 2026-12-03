import { afterNextRender, ChangeDetectionStrategy, Component, effect, signal, untracked, WritableSignal } from '@angular/core';
import { Subscription, timer } from 'rxjs';

export type Letter = {
  font: WritableSignal<string>,
  delay: number,
  skip: boolean
}

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {

  private readonly fonts = [
    'unifrakturmaguntia',
    'cinzel-decorative',
    'poiret-one',
    'butterfly-kids',
    'caesar-dressing',
    'chelsea-market',
    'coming-soon',
    'fredericka-the-great',
    'miniver',
    'princess-sofia',
  ];

  private audio: HTMLAudioElement | null = null;

  protected readonly decomposition = 'Igor Nascimento'.split('');

  protected readonly letterFonts: Letter[] = this.decomposition.map((letter, i) => (
    {
      font: signal('invisible'),
      delay: this.getRandomDelay(i === this.decomposition.length - 1, !letter.trim()),
      skip: !letter.trim()
    }
  ));

  private readonly index = signal(0);

  constructor() {
    afterNextRender(() => {
      this.audio = new Audio('/assets/typing.mp3');
      this.audio.loop = true;
      this.audio.volume = 0.25;
    })

    effect((onCleanup) => {
      const i = this.index();
      const letter = this.letterFonts[i];
      const isLast = i === this.letterFonts.length - 1;
      const current = untracked(() => letter.font());

      if (i == 0) {
        this.audio?.play();
      }
      if (isLast) {
        this.audio?.pause();
      }

      if (!letter.skip) {
        letter.font.set(this.getRandomFont(current));
      }

      const sub = this.scheduleNextLetter(letter, isLast);

      onCleanup(() => sub.unsubscribe());
    });
  }

  private scheduleNextLetter(letter: Letter, isLast: boolean): Subscription {
    return timer(letter.delay).subscribe((_) => {
      this.index.update(prev => isLast ? 0 : prev + 1)
      if (letter.skip) {
        return;
      }

      letter.delay = this.getRandomDelay(isLast, letter.skip)
    });
  }

  private getRandomFont(current: string = ''): string {
    let newValue;
    do {
      newValue = this.fonts[Math.floor(Math.random() * this.fonts.length)];
    } while (newValue === current);

    return newValue;
  }

  private getRandomDelay(longTimer: boolean, skip: boolean = false): number {
    if (skip) {
      return 0;
    }

    const min = longTimer ? 800 : 50;
    const max = longTimer ? 1200 : 100;
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

}
