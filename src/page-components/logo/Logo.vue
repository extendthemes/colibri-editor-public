<template>
  <h-component
    :class="logoClasses"
    tag="div">
    <link-wrapper
      v-bind="linkAttributes"
      :class="linkClasses"
      rel="home"
      @click="$event.preventDefault()">
      <h-component
        v-for="item in items"
        :key="item.name"
        :root="false"
        v-bind="item.bind"
        v-html="item.html"/>
    </link-wrapper>
  </h-component>
</template>

<script>
import ComponentBase from '@/page-components/base/ComponentBase';
import HComponent from '@/page-components/base/Component';
import { logoDefaultStructure as nodeStructure } from './defaults';
import logoConfig from './config';
import { getLinkAttributes } from '@/common/node-structure/props/link-control';
import LinkWrapper from '@/page-components/common/LinkWrapper';
import horizontalAlignConfig from '@/common/node-structure/props/horizontal-align';
import horizontalTextAlignConfig from '@/common/node-structure/props/horizontal-text-align';
import _ from '@/common/utils/lodash';
import styledComponents from './styled-components';
import VueHandlePartialRefresh from '@/common/mixins/vue-handle-partial-refresh';

const settings = {
  styledComponents,
  nodeStructure,
};

export default {
  name: 'Logo',
  block: 'logo',
  components: {
    HComponent,
    LinkWrapper,
  },
  extends: ComponentBase,
  mixins: [VueHandlePartialRefresh],
  settings,
  data() {
    return {
      partialsSettings: ['blogname', 'blogdescription', 'custom_logo'],
    };
  },
  computed: {
    textModifiers() {
      return { [this.direction]: true };
    },
    imageModifiers() {
      return { [this.direction]: true };
    },
    alternateLogoImage() {
      return this.getSiteGlobal('logo.alternateImage') || this.logoImage;
    },
    items() {
      let img = {
        bind: {
          name: 'image',
          tag: 'img',
          src: this.logoImage,
          class: this.b('image', this.imageModifiers)
            .split(',')
            .concat(['logo-image']),
        },
      };

      let altImg = _.merge({}, img, {
        bind: {
          src: this.alternateLogoImage,
          class: this.b('alt-image', this.imageModifiers)
            .split(',')
            .concat(['logo-alt-image']),
        },
      });

      let title = {
        bind: {
          name: 'text',
          tag: 'span',
          class: this.b('text', this.textModifiers)
            .split(',')
            .concat(['logo-text', 'd-inline-block']),
        },
        html: this.siteTitle,
      };
      let type = this.getProp('layoutType');
      switch (type) {
        case logoConfig.layoutTypes.IMAGE:
          return [img, altImg];
        case logoConfig.layoutTypes.TEXT:
          return [title];
        case logoConfig.layoutTypes.TEXT_IMAGE_H:
        case logoConfig.layoutTypes.TEXT_IMAGE_V:
          return [title, img, altImg];
        case logoConfig.layoutTypes.IMAGE_TEXT_H:
        case logoConfig.layoutTypes.IMAGE_TEXT_V:
          return [img, altImg, title];
      }

      return [];
    },
    direction() {
      let type = this.getProp('layoutType');
      if (
        type === logoConfig.layoutTypes.TEXT_IMAGE_V ||
        type === logoConfig.layoutTypes.IMAGE_TEXT_V
      ) {
        return logoConfig.layoutDirection.VERTICAL;
      }

      return logoConfig.layoutDirection.HORIZONTAL;
    },
    siteTitle() {
      if (this.isPreview) {
        return '[colibri_site_title]';
      }

      return this.$store.getters['ui/wordpressTitle'];
    },
    logoImage() {
      if (this.isPreview) {
        return '[colibri_custom_logo_url]';
      }
      let url = this.$store.getters['ui/wordpressLogo'];
      if (!url) {
        url = logoConfig.placeholder;
      }
      return url;
    },

    linkAttributes() {
      let linkObject = { value: '#' };

      if (this.getProp('linkTo') === 'customUrl') {
        linkObject = this.getProp('link');
      } else {
        if (this.isPreview) {
          linkObject = {
            value: '[colibri_home_url]',
          };
        }
      }

      return getLinkAttributes.call(this, linkObject);
    },

    logoClasses() {
      let baseClasses = [];

      if (this.direction === logoConfig.layoutDirection.HORIZONTAL) {
        baseClasses = baseClasses.concat('d-flex', 'align-items-center');
      }

      let classes = [];
      classes = classes.concat(
        baseClasses,
        this.horizontalTextAlignClasses,
        this.horizontalAlignClasses,
      );
      return classes;
    },

    linkClasses() {
      let classes = [];
      if (this.direction === logoConfig.layoutDirection.HORIZONTAL) {
        classes.push('d-flex', 'align-items-center');
      } else {
        classes.push('d-inline-block');
      }

      return classes;
    },

    horizontalTextAlignClasses() {
      return horizontalTextAlignConfig.getHorizontalTextAlignClasses(
        this.getPropByMedia('horizontalTextAlign'),
      );
    },

    horizontalAlignClasses() {
      let alignByMediaWithDefaults = this.getPropByMedia('horizontalTextAlign');
      let map = {
        left: 'start',
        center: 'center',
        right: 'end',
      };

      let flexAlign = {};
      _.each(alignByMediaWithDefaults, (value, key) => {
        flexAlign[key] = map[value];
      });

      return horizontalAlignConfig.computeHorizontalAlignClasses(flexAlign);
    },
  },
  methods: {
    renderCustomizerPartial(setting_id) {
      console.log(`Logo fallback no render for ${setting_id}`);
    },
  },
};
</script>
