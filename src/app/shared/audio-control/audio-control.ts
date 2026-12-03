import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-audio-control',
  imports: [],
  templateUrl: './audio-control.html',
  styleUrl: './audio-control.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AudioControl {}
