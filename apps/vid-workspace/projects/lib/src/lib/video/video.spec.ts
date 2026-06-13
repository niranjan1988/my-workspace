import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Video } from './video';

describe('Video', () => {
  let component: Video;
  let fixture: ComponentFixture<Video>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Video],
    }).compileComponents();

    fixture = TestBed.createComponent(Video);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('src', 'https://example.com/video.mp4');
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should bind the source URL to the video', () => {
    const video: HTMLVideoElement = fixture.nativeElement.querySelector('video');

    expect(video.src).toBe('https://example.com/video.mp4');
  });

  it('should play the video when the play button is clicked', () => {
    const video: HTMLVideoElement = fixture.nativeElement.querySelector('video');
    const play = vi.spyOn(video, 'play').mockResolvedValue();

    fixture.nativeElement.querySelector('button').click();

    expect(play).toHaveBeenCalledOnce();
  });
});
