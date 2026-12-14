import pluginURL from '@/common/utils/plugin-url';

let colibriStaticAssetURL = rel => {
  return pluginURL('/extend-builder/assets/images/' + rel);
};

let YoutubeDefaultVideo = () => {
  return 'https://www.youtube.com/watch?v=y5zFszln1ao';
};

let VimeoDefaultVideo = () => {
  return 'https://vimeo.com/328122644';
};

export default colibriStaticAssetURL;

export { colibriStaticAssetURL, YoutubeDefaultVideo, VimeoDefaultVideo };
