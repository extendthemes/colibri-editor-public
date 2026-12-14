<template>
  <h-component :runtime-components="[script.name]">
    <hop-shortcode
      :shortcode="blogPostShortcode"
      @change="shorcodeUpdate"/>
  </h-component>
</template>

<script>
import ComponentBase from '@/page-components/base/ComponentBase';
import HComponent from '@/page-components/base/Component';
import { blogPostsDefaultStructure as nodeStructure } from './defaults';
import HopShortcode from '@/page-components/common/shortcode/Shortcode';
import { evaluate } from '@/common/string-variables';
import rowConfig from '@/page-components/row/index';
import _ from '@/common/utils/lodash';
import styledComponents from './styled-components';
import MasonryScriptMixin from '@/page-components/common/mixins/scripts/masonry';

const settings = {
  nodeStructure,
  styledComponents,
  presets: true,
};

export default {
  name: 'BlogPosts',
  components: {
    HComponent,
    HopShortcode,
  },
  extends: ComponentBase,
  mixins: [MasonryScriptMixin],
  data() {
    return {};
  },
  computed: {
    rowOutsideClasses() {
      let classes = ['h-row-container'];
      classes = classes.concat(
        this.getRowContainerHorizontalColumnGap(),
        this.getRowContainerVerticalColumnGap(),
      );
      return classes;
    },
    rowInsideClasses() {
      let classes = ['h-row', 'align-items-stretch'];
      classes = classes.concat(
        this.getHorizontalColumnGap(),
        this.getVerticalColumnGap(),
      );
      return classes;
    },
    blogPostShortcode() {
      let excerptLength = 55;
      if (this.getProp('excerptLength') !== '') {
        excerptLength = this.getProp('excerptLength');
      }
      let shortcode = {
        tag: 'colibri_blog_posts',
        attrs: {
          named: {
            columns_desktop: this.getProp('postsPerRowDesktop'),
            columns_tablet: this.getProp('postsPerRowTablet'),
            posts: this.getLocalProp('numberPosts'),
            show_image: this.getProp('showImage'),
            show_placeholder: this.getProp('showPlaceholder'),
            placeholder_color: evaluate(this.getProp('placeholderColor')),
            show_category: this.getProp('showCategory'),
            show_title: this.getProp('showTitle'),
            title_type: this.getProp('titleType'),
            show_excerpt: this.getProp('showExcerpt'),
            excerpt_length: excerptLength,
            button_text: this.getProp('buttonText'),
            show_metadata: this.getProp('showMetadata'),
            spacer_metadata: this.metadataOrder.checkSpacer,
            show_read_more_button: this.getProp('showReadMoreButton'),
            metadata_order: this.metadataOrder.word,
            metadata_separator: this.getProp('metaDataSeparator'),
            filter_categories: this.arrayToString(
              this.getLocalProp('filter.categories'),
            ),
            filter_tags: this.arrayToString(this.getLocalProp('filter.tags')),
            filter_authors: this.arrayToString(
              this.getLocalProp('filter.authors'),
            ),
            order_by: this.getLocalProp('orderBy'),
            order_type: this.getLocalProp('orderType'),
            post_order: this.postOrder,
            classes_row_outside: this.arrayToString(this.rowOutsideClasses),
            classes_row_inside: this.arrayToString(this.rowInsideClasses),
            horizontal_content_align: this.getProp('horizontalContentAlign'),
          },
        },
      };
      return shortcode;
    },
    metadataOrder() {
      let array = _.clone(this.getProp('metaDataOrder'));
      let words = [];
      let checkSpacer = false;
      array.forEach(function(element) {
        if (element.check) {
          if (element.name === 'spacer') {
            checkSpacer = true;
          }
          words.push(element.value);
        }
      });
      return { word: words.join(), checkSpacer };
    },
    postOrder() {
      let array = _.clone(this.getProp('postOrder'));
      let value = [];
      array.forEach(function(element) {
        value.push(element.name);
      });
      return value.join();
    },
  },
  methods: {
    getRowContainerHorizontalColumnGap() {
      let horizontalGapByMedia = this.getPropByMedia(`layout.horizontalGap`);

      let classes = rowConfig.computeHorizontalColumnsContainerGapClasses(
        horizontalGapByMedia,
      );

      return classes;
    },
    getRowContainerVerticalColumnGap() {
      let verticalGapByMedia = this.getPropByMedia(`layout.verticalGap`);
      return rowConfig.computeVerticalColumnsContainerGapClasses(
        verticalGapByMedia,
      );
    },
    getHorizontalColumnGap() {
      let horizontalGapByMedia = this.getPropByMedia(`layout.horizontalGap`);

      let horizontalColumnGapClasses = rowConfig.computeHorizontalColumnsGapClasses(
        horizontalGapByMedia,
      );
      return horizontalColumnGapClasses;
    },
    getVerticalColumnGap() {
      let verticalGapByMedia = this.getPropByMedia(`layout.verticalGap`);

      let verticalColumnGapClasses = rowConfig.computeVerticalColumnsGapClasses(
        verticalGapByMedia,
      );
      return verticalColumnGapClasses;
    },
    arrayToString(array) {
      let value = [];
      array.forEach(function(element) {
        element = _.replace(element, new RegExp(' ', 'g'), '-');
        value.push(element);
      });
      return value.join();
    },
    shorcodeUpdate() {
      this.restartMasonryScript();
    },
  },
  settings,
};
</script>
