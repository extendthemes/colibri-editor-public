import {
  WIDGET_WOO_COMPONENT_MAP_BY_WIDGET_SELECTOR,
  WIDGET_WOO_LABELS,
} from '@/page-components/widget-area/widgets/woocommerce/constants';
import _ from '@/common/utils/lodash';

let WIDGET_COMPONENT_MAP = _.merge(
  {},
  {
    widget_search: 'hop-search-widget',
    widget_recent_entries: 'hop-recent-post-widget',
    widget_recent_comments: 'hop-recent-comments-widget',
    widget_categories: 'hop-categories-widget',
    widget_archive: 'hop-archives-widget',
    widget_meta: 'hop-meta-widget',
    widget_media_audio: 'hop-audio-widget',
    widget_calendar: 'hop-calendar-widget',
    widget_custom_html: 'hop-custom-html-widget',
    widget_media_gallery: 'hop-gallery-widget',
    widget_media_image: 'hop-image-widget',
    widget_nav_menu: 'hop-navigation-menu-widget',
    widget_pages: 'hop-pages-widget',
    widget_rss: 'hop-rss-widget',
    widget_text: 'hop-text-widget',
    widget_media_video: 'hop-video-widget',
    widget_tag_cloud: 'hop-tag-cloud-widget',
  },
  WIDGET_WOO_COMPONENT_MAP_BY_WIDGET_SELECTOR,
);
const COMPONENT_TO_CLASS_MAP = _.invert(WIDGET_COMPONENT_MAP);

let WIDGETS_LABEL = _.merge(
  {},
  {
    'hop-tag-cloud-widget': 'Tag Cloud Widget',
    'hop-video-widget': 'Video Widget',
    'hop-text-widget': 'Text Widget',
    'hop-rss-widget': 'RSS Widget',
    'hop-pages-widget': 'Pages Widget',
    'hop-navigation-menu-widget': 'Navigation Menu Widget',
    'hop-image-widget': 'Image Widget',
    'hop-gallery-widget': 'Gallery Widget',
    'hop-custom-html-widget': 'Custom Html Widget',
    'hop-calendar-widget': 'Calendar Widget',
    'hop-audio-widget': 'Audio Widget',
    'hop-search-widget': 'Search Widget',
    'hop-recent-post-widget': 'Recent Post Widget',
    'hop-recent-comments-widget': 'Recent Comments Widget',
    'hop-categories-widget': 'Categories Widget',
    'hop-archives-widget': 'Archives Widget',
    'hop-meta-widget': 'Meta Widget',
  },
  WIDGET_WOO_LABELS,
);
export { WIDGET_COMPONENT_MAP, WIDGETS_LABEL, COMPONENT_TO_CLASS_MAP };
