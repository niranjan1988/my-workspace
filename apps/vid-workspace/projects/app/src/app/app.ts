import { Component } from '@angular/core';
import { Video } from '../../../lib/src/lib/video/video';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Video],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly videoUrl =
    'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4';
}
