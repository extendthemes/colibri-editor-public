import { renderShortcode } from '@/common/service/stub/shortcodes';
import colibriStaticAssetURL from '@/common/utils/colibri-static-asset-url';

class ServiceStub {
  get renderShortcode() {
    return renderShortcode;
  }

  openMediaBrowser(options) {
    switch (options.type) {
      case 'video':
        options.callback({
          url: colibriStaticAssetURL('colibri-demo-video.mp4'),
        });
        break;

      case 'image':
        options.callback({
          url: colibriStaticAssetURL('colibri-demo-video-cover.jpg'),
        });
        break;
    }
  }

  getImageSizes(options) {
    let sizes = {
      thumbnail: {
        height: 150,
        width: 150,
        url:
          'https://example.com/wp-content/uploads/2018/04/village-in-romania-150x150.jpg',
        orientation: 'landscape',
      },
      medium: {
        height: 240,
        width: 300,
        url:
          'https://example.com/wp-content/uploads/2018/04/village-in-romania-300x240.jpg',
        orientation: 'landscape',
      },
      large: {
        height: 819,
        width: 1024,
        url:
          'https://example.com/wp-content/uploads/2018/04/village-in-romania-1024x819.jpg',
        orientation: 'landscape',
      },
      full: {
        url:
          'https://example.com/wp-content/uploads/2018/04/village-in-romania.jpg',
        height: 1024,
        width: 1280,
        orientation: 'landscape',
      },
    };

    options.callback({
      sizes,
    });
  }
}
export { ServiceStub };
