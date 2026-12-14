import ColibriFrontComponent from '@/page-components/common/scripts/base/colibri-kube-component';
import { ColibriFrontend } from '@/page-components/common/scripts/base';

let startWithProtocolREGEX = /^(f|ht)tps?:\/\//i;

class GoogleAnalyticsButton extends ColibriFrontComponent {
  static componentName() {
    return 'button';
  }

  start() {
    this.addGAEvent();
  }

  addGAEvent() {
    let data = {
      eventCategory: this.$element.data().gaEvCategory,
      eventAction: this.$element.data().gaEvAction,
      eventLabel: this.$element.data().gaEvLabel,
    };

    if (!(data.eventCategory && data.eventAction && data.eventLabel)) {
      return;
    }

    this.$element.on('click', event => {
      let url = this.href;
      let target = this.target;

      if (startWithProtocolREGEX.test(url)) {
        event.preventDefault();
        event.stopPropagation();

        data.transport = 'beacon';

        data.hitCallback = () => {
          window.open(url, target);
        };
      }

      ga('send', 'event', data);
    });
  }
}

ColibriFrontend.registerPlugin(GoogleAnalyticsButton);
