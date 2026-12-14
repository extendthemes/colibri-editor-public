<template>
  <div
    v-if="!isPreview && placeholderSlot"
    class="colibri-shortcode-preview-wrapper d-flex align-items-md-center justify-content-center">
    <slot name="placeholder"/>
  </div>
  <div
    v-else-if="!isPreview && !shortcodeHtml"
    :class="classes"
    @click="preventClick">
    <slot name="empty"/>
  </div>
  <div
    v-else-if="!isPreview && shortcodeHtml"
    :class="classes"
    @click="preventClick"
    v-html="shortcodeHtml"/>
  <div
    v-else-if="isPreview"
    :class="classes"
    @click="preventClick"
    v-html="shortcodeHtmlAtSave"/>
</template>
<script>
import _ from '@/common/utils/lodash';
import { Shortcode } from '@/common/utils/shortcodes';
import {
  decorateShortcode,
  emptyShortcode,
} from '@/page-components/common/shortcode/utils';

export default {
  name: 'HopShortcode',

  inject: {
    decorate: { default: false },
  },

  props: {
    shortcode: {},
    wrap: {
      type: Boolean,
      default: false,
    },
    transitions: {
      type: Boolean,
      default: true,
    },
    cache: {
      type: Boolean,
      default: false,
    },

    placeholder: {
      type: String,
      default: 'Shortcode is empty',
    },
    placeholderSlot: {
      type: Boolean,
      default: false,
    },

    execute: {
      type: Boolean,
      default: true,
    },
  },
  data() {
    return {
      shouldUpdate: false,
      currentValue: false,
      invalidateCache: false,
      lastRefresh: '',
    };
  },

  computed: {
    isPreview() {
      return _.get(this.$parent, 'isPreview', false);
    },

    classes() {
      let cls = [];
      if (this.transitions) {
        cls.push('h-global-transition-all');
      }
      return cls;
    },

    shortcodeTag() {
      if (!this.shortcode) {
        return false;
      }
      let shortcode = '';
      if (_.isString(this.shortcode)) {
        shortcode = this.shortcode;
      } else {
        shortcode = new Shortcode(this.shortcode).toString();
        if (this.decorate) {
          shortcode = decorateShortcode(shortcode);
        }
      }
      return shortcode;
    },

    shortcodeHtmlAtSave() {
      return (
        this.shortcodeTag ||
        `<p class="shortcode-placeholder-preview" >${this.placeholder}</p>`
      );
    },
  },

  watch: {
    shortcode: {
      deep: true,
      handler(newValue, oldValue) {
        if (_.isEqual(newValue, oldValue)) {
          return;
        }

        this.shouldUpdate = true;
      },
    },
    wrap: {
      deep: true,
      handler() {
        this.shouldUpdate = true;
      },
    },
    cache: {
      deep: true,
      handler() {
        this.shouldUpdate = true;
      },
    },
  },

  created() {
    this.debouncedRerender = _.debounce(this.rerender, 50);
  },

  asyncComputed: {
    shortcodeHtml: {
      lazy: true,
      get() {
        if (this.isPreview || !this.execute) {
          return;
        }

        if (!this.shortcodeTag) {
          return emptyShortcode;
        }

        let dynamicListItem = _.get(this.$parent, 'propagate.dynamicListItem');

        if (!_.isEmpty(dynamicListItem)) {
          let value = _.get(
            dynamicListItem,
            ['shortcodes', encodeURI(this.shortcodeTag)],
            false,
          );

          if (value !== false) {
            return value;
          }

          return this.shortcodeTag;
        }

        var self = this;
        let shortcode = this.wrapWithLoop(this.shortcodeTag);

        if (!shortcode || shortcode === '') {
          self.$emit('shortcodeLoaded');
          return emptyShortcode;
        }

        let shouldUpdate = this.currentValue === false || this.shouldUpdate;
        if (!shouldUpdate) {
          self.$nextTick(function() {
            self.$emit('loading', false);
            self.$emit('change', null);
            self.$emit('shortcodeLoaded');
            self.$store._vm.$emit('updateOverlays');
            window.wp.customize.trigger('colibri-editor-shortcode-ready');
          });
          return this.currentValue;
        }

        self.$emit('loading', true);

        return new Promise(
          resolve =>
            self.$service &&
            self.$service.renderShortcode({
              shortcode,
              cache: this.cache,
              invalidateCache: this.invalidateCache,
              callback(result) {
                let returnedValue = result.html;
                if (!returnedValue && !self.$slots['empty']) {
                  returnedValue = shortcode;
                }

                self.currentValue = returnedValue;
                self.shouldUpdate = false;

                resolve(returnedValue);

                self.invalidateCache = false;
                self.$nextTick(function() {
                  self.$emit('loading', false);
                  self.$emit('change', null);
                  self.$emit('shortcodeLoaded');
                  self.$store._vm.$emit('updateOverlays');
                  window.wp.customize.trigger('colibri-editor-shortcode-ready');
                });
              },
            }),
        );
      },
    },
  },

  methods: {
    resetCache() {
      this.invalidateCache = true;
      this.rerender();
    },
    rerender() {
      this.shouldUpdate = true;
      this.async_computed$lazy_active$shortcodeHtml = false;
      this.$nextTick(function() {
        this.async_computed$lazy_active$shortcodeHtml = true;
      });
    },
    wrapWithLoop(content) {
      if (!this.wrap || this.isPreview) {
        return content;
      }
      return `[colibri_fake_loop]${content}[/colibri_fake_loop]`;
    },
    preventClick(event) {
      event.preventDefault();
    },
  },
};
</script>

<style scoped>
.shortcode-placeholder {
  background-color: #fafafa;
  text-align: center;
  padding: 20px;
}
</style>
