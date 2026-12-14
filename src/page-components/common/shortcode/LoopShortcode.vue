<template>
  <div
    v-if="!shortcodeHtml"
    :data-loading="loading">
    
    <hop-shortcode
      v-if="!isPreview"
      ref="shortcode"
      :shortcode="loopShortcode"
      @loading="isLoading = $event"
      @change="shorcodeUpdate"/>

    <item-template
      ref="itemTemplate"
      :decorate="!isPreview"
      :model-data="modelData"
      :model="templateModel"
      @changed="updateItemTemplate"/>
  </div>
</template>

<script>
import HopShortcode from '@/page-components/common/shortcode/Shortcode';
import ItemTemplate from '@/page-components/common/shortcode/ItemTemplate';
import _ from '@/common/utils/lodash';
import { Shortcode, shortcodeParser } from '@/common/utils/shortcodes';
import { decorateShortcode } from '@/page-components/common/shortcode/utils';
import { walkNode } from '@/common/node-structure/utils/walk-nodes';
export default {
  name: 'LoopShortcode',
  components: { ItemTemplate, HopShortcode },
  props: {
    modelData: {
      type: Object,
      default() {
        return {};
      },
    },
    query: {
      type: Object,
      default() {
        return {};
      },
    },
    isPreview: false,
  },
  data() {
    return {
      shortcodeHtml: '',
      itemTemplate: '',
      itemShortcodes: [],
      forceUpdate: 0,
      listItems: [],
      isLoading: false,
    };
  },
  computed: {
    model() {
      return _.get(this.modelData, 'model', {});
    },
    loading() {
      return this.isLoading || !this.itemTemplate;
    },
    loopShortcode() {
      this.checkForceUpdate();

      let content = this.itemTemplate;
      if (!content) {
        return false;
      }

      if (!this.isPreview) {
        content = this.getDecoratedShortcodes();
        content = this.markItemTemplate(content);
      }

      content = encodeURI(content);

      let shortcode = {
        tag: 'colibri_loop',
        content,
        type: '',
        attrs: {
          named: {
            ...this.query,
          },
        },
      };
      return shortcode;
    },
    templateModel() {
      return this.model.slots.item[0];
    },
  },
  watch: {
    isLoading(value, oldValue) {
      if (value != oldValue) {
        this.$emit('loading', value);
      }
    },
  },
  mounted() {},
  methods: {
    markItemTemplate(template) {
      return `<div id="colibri-item-template">${template}</div>`;
    },

    shorcodeUpdate() {
      this.$nextTick(() => {
        this.generateListItems();
      });
    },

    checkForceUpdate() {
      return this.forceUpdate;
    },

    shortcodesList(html) {
      let tags = shortcodeParser.getTags(html);
      return tags;
    },

    getDecoratedShortcodes() {
      let shortcodes = [];
      _.each(this.itemShortcodes, shortcode => {
        shortcodes.push(decorateShortcode(shortcode));
      });
      return shortcodes.join('');
    },

    updateItemTemplate({ template, shortcodes }) {
      if (
        !this.itemTemplate ||
        shortcodes.join(',') != this.itemShortcodes.join(',')
      ) {
        this.itemShortcodes = shortcodes;
        this.itemTemplate = template;
      }

      if (this.isPreview) {
        this.shortcodeHtml = new Shortcode(this.loopShortcode).toString();
        this.$emit('shortcodeHtmlChanged', this.shortcodeHtml);
      }
    },
    generateListItems() {
      let root = this.$refs.shortcode.$el;

      this.listItems = [];

      _.each(root.querySelectorAll('#colibri-item-template'), (el, index) => {
        let shortcodes = {};
        _.each(el.querySelectorAll('[data-shortcode]'), el => {
          let short = el.getAttribute('data-shortcode');
          _.set(shortcodes, short, el.innerHTML);
        });

        let item = this.model.slots.item[0];

        let sourceId = item.id;
        let linkedId = sourceId + '-' + index;

        item = _.cloneDeep(item);
        item = _.extend(item, { uuid: linkedId });

        walkNode(item, currentNode => {
          if (currentNode != item) {
            _.extend(currentNode, { uuid: currentNode.id + '-' + index });
          }
        });

        let model = item;

        this.listItems.push(
          Object.freeze({
            shortcodes,
            index,
            id: item.uuid,
            model,
          }),
        );
      });

      this.$emit(
        'itemsChanged',
        this.listItems,
        this.$refs.shortcode.$el.innerHTML,
      );
    },
  },
};
</script>

<style scoped>
</style>
