import { ColibriFrontComponent } from '@/page-components/common/scripts/base/index';
import Handlers from './handlers/handlers';
import { isMobile } from '@/common/utils/is-mobile';

export default class VideoBackground extends ColibriFrontComponent {
  static componentName() {
    return 'video-background';
  }

  init() {
    this.videoData = {};
    this.handler = false;
    this.debouncedSetPosition = jQuery.debounce(
      this.updateVideoBackground.bind(this),
      100,
    );
  }

  generateVideo() {
    for (let handle in Handlers) {
      if (
        Handlers.hasOwnProperty(handle) &&
        Handlers[handle].test(this.videoData)
      ) {
        this.$element.empty();
        this.handler = new Handlers[handle](this.$element[0], this.videoData);
        break;
      }
    }

    this.handler.onLoad(() => {
      this.$element.children('iframe,video').addClass('h-hide-sm-force');
      this.debouncedSetPosition();
      this.handler.onResize(() => this.debouncedSetPosition());
    });

    if (window.hop) {
      window.addResizeListener(
        this.$element.closest('.background-wrapper').parent()[0],
        this.debouncedSetPosition,
      );
      this.debouncedSetPosition();
    }
  }
  stopVideo() {
    if (this.handler.stopVideo) {
      this.handler.stopVideo();
    }
  }
  play() {
    if (this.handler.play) {
      this.handler.play();
    }
  }

  updateVideoBackground() {
    if (this.handler.updateVideoSize) {
      this.handler.updateVideoSize();
    }
    this.setPosition();
  }
  setPosition() {
    this.handler.pause();
    if (
      this.$element
        .children('iframe,video')
        .eq(0)
        .css('display') === 'none'
    ) {
      return;
    }

    let $video = this.$element.children('iframe,video').eq(0),
      posX = $video.is('iframe') ? 50 : this.opts.positionX,
      posY = $video.is('iframe') ? 50 : this.opts.positionY,
      x =
        (Math.max($video.width() - this.$element.width(), 0) *
          parseFloat(posX)) /
        100,
      y =
        (Math.max($video.height() - this.$element.height(), 0) *
          parseFloat(posY)) /
        100;

    $video.css({
      transform: `translate(-${x}px,-${y}px)`,
      '-webkit-transform': `translate(-${x}px,-${y}px)`,
    });

    this.$element.addClass('visible');

    setTimeout(() => {
      this.handler.play();
    }, 100);
  }
  start() {
    this.videoData = {
      mimeType: this.opts.mimeType,
      poster: this.opts.poster,
      videoUrl: this.opts.video,
    };

     if (!isMobile()) {
      this.generateVideo();
    }
  }
  stop() {
    window.removeResizeListener(
      this.$element.closest('.background-wrapper').parent()[0],
      this.debouncedSetPosition,
    );
  }
  restart() {
    this.stop();
    this.start();
  }
}
