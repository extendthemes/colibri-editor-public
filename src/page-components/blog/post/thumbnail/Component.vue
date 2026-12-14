<template>
  <h-component
    :class="classesContainer"
    v-bind="thumbnailProps">
    <div
      v-if="!isPreview && !shouldShowPlaceholder && !hasThumbnail"
      :class="shortcodeClasses">
      <img
        :src="thumbnailConfig.placeholder"
        class="attachment-post-thumbnail size-post-thumbnail wp-post-image">
    </div>
    <hop-shortcode
      v-else
      :class="shortcodeClasses"
      :shortcode="shortcode"/>
    <div 
      :class="contentClasses">
      <drop-content-area
        v-sortable="sortableOptions"
        :show-empty-placeholder="showEmptyElement">
        <slot/>
      </drop-content-area>
    </div>
  </h-component>
</template>

<script>
import HComponent from '@/page-components/base/Component';
import { productExcerptDefaultStructure as nodeStructure } from './defaults';
import HStyle from '@/page-components/common/HStyle';
import DropContentArea from '@/page-components/common/containers/DropContentArea';
import ComponentBase from '@/page-components/base/ComponentBase';
import DragAndDropMixin from '@/common/mixins/drag-and-drop';
import styledComponents from './styled-components';
import { ComponentMenuItemsConfig } from '@/common/node-structure/settings';
import thumbnailConfig from '@/page-components/blog/post/thumbnail/index';
import TopSettingsMenu from '@/page-components/base/ui/settings-menu/TopSettingsMenu';

import verticalAlignConfig from '@/common/node-structure/props/vertical-align';
import { ObjectFitValues } from '@/common/node-structure/styles/object';
import HopShortcode from '@/page-components/common/shortcode/Shortcode';
import _ from '@/common/utils/lodash';

const settings = {
  nodeStructure,
  styledComponents,
  menuItems: ComponentMenuItemsConfig.BASIC_MENU_ITEMS,
};

export default {
  name: 'HopPostThumbnail',
  components: {
    HopShortcode,
    DropContentArea,
    HStyle,
    HComponent,
  },
  extends: ComponentBase,
  mixins: [DragAndDropMixin],
  settings,
  computed: {
    thumbnailProps() {
      let props = {};
      if (this.getLocalProp('addLink')) {
        _.merge(props, {
          'data-href': this.postPermalink,
          'data-colibri-component': 'link',
        });
      }
      return props;
    },
    localDynamicStyles() {
      let height = this.getStyleByMedia(
        'height',
        {},
        { styledComponent: 'image' },
      );
      let obj = {};
      _.each(height, (mediaValue, media) => {
        if (!_.isUndefined(mediaValue.value)) {
          obj[media] = { minHeight: mediaValue.value + mediaValue.unit };
        } else {
          obj[media] = {};
        }
      });
      return {
        height: obj,
      };
    },
    shortcode() {
      let shortcode = {
        tag: 'colibri_post_thumbnail',
        attrs: {
          named: {
            link: this.getLocalProp('addLink'),
          },
        },
      };
      return shortcode;
    },
    shortcodeClasses() {
      let cls = [this.styleToClass('height', true)];
      if (
        this.getStyle('object.fit', '', { styledComponent: 'image' }) ==
        ObjectFitValues.FILL
      ) {
        return cls;
      }
      return ['colibri-post-thumbnail-shortcode'].concat(cls);
    },
    thumbnailClasses() {
      let cls = this.resolveShortcode('[colibri_post_thumbnail_classes]');
      if (cls) {
        return cls.split(/\s+/);
      }
      return [];
    },
    hasThumbnail() {
      return this.thumbnailClasses.indexOf('colibri-post-has-thumbnail') != -1;
    },
    postPermalink() {
      return this.resolveShortcode('[colibri_post_link]');
    },

    contentClasses() {
      return ['colibri-post-thumbnail-content']
        .concat(this.getContentVerticalAlignClasses())
        .concat(['flex-basis-100']);
    },

    shouldShowPlaceholder() {
      let background = this.getStyle('background');
      let none = 'none';
      let hasBackgroundSet = _.get(background, 'type', none) != none;
      let transparent = 'rgba(255,255,255,0)';
      let bgColor = _.get(background, 'color', transparent);
      let hasBackgroundColorSet = bgColor && bgColor != transparent;
      return (
        this.getLocalProp('showPlaceholder') ||
        hasBackgroundColorSet ||
        hasBackgroundSet
      );
    },

    classesContainer() {
      let classes = ['colibri-post-thumbnail'];
      classes = classes.concat(this.thumbnailClasses);
      if (this.shouldShowPlaceholder) {
        classes.push('colibri-post-thumbnail-has-placeholder');
      }
      return classes;
    },
  },
  created() {
    this.thumbnailConfig = thumbnailConfig;
  },
  methods: {
    getContentVerticalAlignClasses() {
      let alignByMedia = this.getPropByMedia('verticalAlign');

      let verticalAlignClasses = verticalAlignConfig.computeVerticalAlignClasses(
        alignByMedia,
      );

      return verticalAlignClasses;
    },
  },
};
</script>

<style lang="scss" >
.colibri-post-thumbnail {
  &.colibri-post-has-no-thumbnail {
    &:not(.colibri-post-thumbnail-has-placeholder) {
      display: block !important;
    }
  }
}
</style>
<style lang="scss" scoped>
.placeholder-image {
  width: 100%;
}
</style>
