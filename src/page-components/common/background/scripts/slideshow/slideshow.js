import { ColibriFrontComponent } from '@/page-components/common/scripts/base/index';
import debounce from 'lodash.debounce';
export default class Slideshow extends ColibriFrontComponent {
  static componentName() {
    return 'slideshow';
  }

  init() {
    this.currentIndex = 0;
    this.interval = -1;

    this.debouncedRestart = debounce(() => {
      this.stop();

      this.start();
    }, 500);
  }

  addImageEffect(image, index) {
    let duration = this.opts.slideDuration;
    let speed = this.opts.slideSpeed;
    let delay = duration - speed;
    if (delay < 0) {
      delay = 0;
    }

    this.$(image).css({
      transition: `opacity ${speed}ms ease ${delay}ms`,
      zIndex: this.$images.length - index,
    });
  }

  slideImage() {
    this.$images.eq(this.currentIndex).removeClass('current');

    let nextIndex =
      this.currentIndex + 1 === this.$images.length ? 0 : this.currentIndex + 1;

    this.$images
      .eq(nextIndex)
      .addClass('current')
      .removeClass('next');

    this.currentIndex = nextIndex;
    let futureIndex =
      this.currentIndex + 1 === this.$images.length ? 0 : this.currentIndex + 1;

    this.$images.eq(futureIndex).addClass('next');
  }

  restart() {
    this.debouncedRestart();
  }

  start() {

    this.$images = this.$element.find('.slideshow-image');
    this.$images.removeClass('current');
    this.$images.eq(0).addClass('current');
    this.currentIndex = 0;

    this.$images.each((index, image) => {
      this.addImageEffect(image, index);
    });

    this.interval = setInterval(() => {
      this.slideImage();
    }, parseInt(this.opts.slideDuration));
  }

  stop() {
    clearInterval(this.interval);
    this.$images.css({
      transition: '',
      opacity: '',
    });
    this.$images.removeClass('current next');
    this.$images.eq(0).addClass('current');
    this.currentIndex = 0;
  }
}
