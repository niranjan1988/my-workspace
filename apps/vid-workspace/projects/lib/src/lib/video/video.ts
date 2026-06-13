import { Component, ElementRef, input, signal, viewChild } from '@angular/core';

@Component({
  selector: 'lib-video',
  imports: [],
  templateUrl: './video.html',
  styleUrl: './video.css',
})
export class Video {
  readonly src = input.required<string>();
  readonly isPlaying = signal(false);

  private readonly videoPlayer =
    viewChild.required<ElementRef<HTMLVideoElement>>('videoPlayer');

  togglePlayback(): void {
    const video = this.videoPlayer().nativeElement;

    if (video.paused) {
      void video.play();
    } else {
      video.pause();
    }
  }
}
