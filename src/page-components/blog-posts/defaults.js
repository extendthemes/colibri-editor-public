import { defaultNodeStructure } from '@/common/node-structure';
import { GapValues } from '@/page-components/row';

export const blogPostsDefaultStyle = {
  descendants: {
    postCategory: {
      typography: {
        color: '#1989fa',
      },
    },
    postTitle: {
      typography: {
        color: '#000000',
      },
    },
    postExcerpt: {
      typography: {
        color: '#000000',
      },
    },
    metaDataBar: {
      typography: {
        color: '#1989fa',
      },
    },

    readMoreButton: {
      typography: {
        color: '#1989fa',
      },
    },
    metaDataBarIconPath: {
      fill: '#000000',
    },
    metaDataBarIconSvg: {
      width: {
        value: 14,
        unit: 'px',
      },
      height: {
        value: 14,
        unit: 'px',
      },
    },
  },
};
const mobileDefaultProps = {
  layout: {
    horizontalGap: GapValues.NONE,
    outerGapLinked: false,
  },
};

export const blogPostsDefaultProps = {
  layout: {
    horizontalGap: GapValues.SMALL,
    verticalGap: GapValues.MEDIUM,
    outerGapLinked: false,
  },
  postsPerRowTablet: 6,
  postsPerRowDesktop: 4,
  showMasonry: false,
  showImage: true,
  showPlaceholder: true,
  showCategory: true,
  showTitle: true,
  titleType: 'h6',
  showExcerpt: true,
  excerptLength: '',
  buttonText: 'Read more',
  showMetadata: true,
  showReadMoreButton: true,
  metaDataList: 'author',
  metaDataSeparator: '',
  metaDataOrder: [
    { name: 'author', value: 'Author', check: true },
    { name: 'date', value: 'Date', check: true },
    { name: 'time', value: 'Time', check: true },
    { name: 'comments', value: 'Comments', check: true },
    { name: 'readButton', value: 'Read Button', check: false },
    { name: 'spacer', value: 'Spacer', check: true },
  ],
  postOrder: [
    { id: '1', name: 'image', value: 'Image' },
    { id: '2', name: 'category', value: 'Category' },
    { id: '3', name: 'title', value: 'Title' },
    { id: '4', name: 'excerpt', value: 'Excerpt' },
    { id: '5', name: 'metaData', value: 'Metadata' },
    { id: '6', name: 'readButton', value: 'Read More Button' },
  ],
  placeholderColor: 'rgb(255,127,80)',
  horizontalContentAlign: 'text-left',
  media: {
    mobile: mobileDefaultProps,
  },
};

export const blogPostsDefaultLocalProps = {
  numberPosts: 7,
  filter: {
    categories: [],
    tags: [],
    authors: [],
  },
  orderBy: 'date',
  orderType: 'DESC',
};

const defaultStructure = defaultNodeStructure({
  style: blogPostsDefaultStyle,
  localProps: blogPostsDefaultLocalProps,
  props: blogPostsDefaultProps,
});

export { defaultStructure as blogPostsDefaultStructure };
