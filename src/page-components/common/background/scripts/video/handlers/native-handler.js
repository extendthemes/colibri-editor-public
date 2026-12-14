import BaseHandler from './base-handler';
import { safeMediaUrl } from './safe-url';

export default class NativeHandler extends BaseHandler {
  static test(settings) {
    var video = document.createElement('video');
    return video.canPlayType(settings.mimeType);
  }

  isPaused() {
    return this.video.paused;
  }

  ready() {
    this.setPoster();

    const videoUrl = safeMediaUrl(this.settings.videoUrl);

    if (!videoUrl) {
      return;
    }

    let video = document.createElement('video');

    video.id = this.settings.id || '';

    video.loop = 'loop';
    video.muted = 'muted';

    if (this.settings.width) {
      video.width = this.settings.width;
    }

    if (this.settings.height) {
      video.height = this.settings.height;
    }

    video.addEventListener('play', () => {
      this.trigger('play');
    });

    video.addEventListener('pause', () => {
      this.trigger('pause');
    });

    video.addEventListener('loadeddata', () => {
      this.loaded();
    });

    this.video = video;
    this.setVideo(video);
    video.src = videoUrl;
  }

  pause() {
    this.video.pause();
  }
  stopVideo() {
    this.video.pause();
    this.video.currentTime = 0;
  }
  play() {
    this.video.play();
  }
}
