<template>
  <div v-show="enabled">
    <hop-root-element
      v-for="(element, name) in parts"
      :key="name"
      :ref="name"
      :nodes="element"
      :is-preview="true"/>
  </div>
</template>

<script>
import pretty from 'pretty';
import _ from '@/common/utils/lodash';
import { cleanHtml, insertShortcodeText } from '@/common/utils/html';
export default {
  name: 'HtmlRenderer',
  data() {
    return {
      enabled: false,
    };
  },

  computed: {},
  created() {
    this.parts = {};
  },
  mounted() {
    this.fragment = document.createDocumentFragment();
    this.fragment.appendChild(this.$el);
  },
  methods: {
    cleanHtml(html) {
      if (!html) {
        return html;
      }
      html = cleanHtml(html);
      return pretty(html);
    },

    render(parts) {
      this.parts = parts;
      this.enabled = true;

      this.$forceUpdate();

      return new Promise(resolve => {
        this.$nextTick(() => {
          this.$nextTick(() => {
            _.delay(() => {
              resolve(this.html());
              this.enabled = false;
            }, 100);
          });
        });
      });
    },

    html() {
      let attrs = {
        removeAtSave: 'data-colibri-remove-at-save',
        unwrapAtSave: 'data-colibri-unwrap-at-save',
      };

      let html = {};

      _.each(this.parts, (part, name) => {
        if (_.has(this.$refs, name)) {
          let node = this.$refs[name][0].$el.cloneNode(true);

          _.each(node.querySelectorAll(`[${attrs.removeAtSave}]`), el => {
            jQuery(el).remove();
          });

          _.each(node.querySelectorAll(`[${attrs.unwrapAtSave}]`), el => {
            jQuery(el)[0].outerHTML = jQuery(el)[0].innerHTML;
          });

          let prependAttr = 'data-colibri-prepend';
          _.each(node.querySelectorAll(`[${prependAttr}]`), el => {
            insertShortcodeText(el, el.getAttribute(prependAttr), false);
            el.removeAttribute(prependAttr);
          });

          let appendAttr = 'data-colibri-append';
          _.each(node.querySelectorAll(`[${appendAttr}]`), el => {
            insertShortcodeText(el, el.getAttribute(appendAttr), true);
            el.removeAttribute(appendAttr);
          });
          html[name] = this.cleanHtml(node.outerHTML);
        }
      });

      this.enabled = false;
      return html;
    },
  },
};
</script>

<style scoped>
</style>
