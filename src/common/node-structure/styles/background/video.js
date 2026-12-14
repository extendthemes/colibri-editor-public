import _ from '@/common/utils/lodash';
import {
  colibriStaticAssetURL,
  YoutubeDefaultVideo,
} from '@/common/utils/colibri-static-asset-url';

let defaultValue = {
  videoType: 'internal',
  internalUrl: colibriStaticAssetURL('colibri-demo-video.mp4'),
  externalUrl: YoutubeDefaultVideo(),
  internalVideoMime: 'video/mp4',
  poster: {
    url: colibriStaticAssetURL('colibri-demo-video-cover.jpg'),
  },
  position: {
    x: 50,
    y: 50,
  },
};
let videoTypeOptions = [
  { label: 'Self hosted', value: 'internal' },
  { label: 'Youtube', value: 'external' },
];

let properties = {
  videoTypeOptions,
};

export { properties, defaultValue as default };
