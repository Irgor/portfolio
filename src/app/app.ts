import { Component, signal } from '@angular/core';
import { Footer } from '@core/layout/footer/footer';
import { About } from '@features/about/about';
import { Home } from '@features/home/home';
import { AudioControl } from '@shared/audio-control/audio-control';

@Component({
  selector: 'app-root',
  imports: [Footer, AudioControl, Home, About],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('portfolio');
}
