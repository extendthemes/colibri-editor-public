import SearchWidget from './search/export';
import ArchivesWidget from './archives/export';
import CategoriesWidget from './categories/export';
import MetaWidget from './meta/export';
import RecentCommentsWudget from './recent-comments/export';
import RecentPostWidget from './recent-posts/export';
import AudioWidget from './audio/export';
import CalendarWidget from './calendar/export';
import CustomHtmlWidget from './custom-html/export';
import GalleryWidget from './gallery/export';
import NavigationMenuWidget from './navigation-menu/export';
import ImageWidget from './image/export';
import PagesWidget from './pages/export';
import RssWidget from './rss/export';
import TextWidget from './text/export';
import VideoWidget from './video/export';
import TagCloudWidget from './tag-cloud/export';
import WoocommerceWidgets from './woocommerce/export';
let widgets = [
  TagCloudWidget,
  VideoWidget,
  TextWidget,
  RssWidget,
  PagesWidget,
  NavigationMenuWidget,
  ImageWidget,
  GalleryWidget,
  CustomHtmlWidget,
  AudioWidget,
  SearchWidget,
  RecentPostWidget,
  ArchivesWidget,
  CategoriesWidget,
  MetaWidget,
  CalendarWidget,
  RecentCommentsWudget,
].concat(WoocommerceWidgets);

export default widgets;
