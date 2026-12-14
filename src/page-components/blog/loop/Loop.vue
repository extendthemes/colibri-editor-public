<template>
  <h-component
    :class="loopClasses">
    <conditional-wrapper
      :show="shouldRenderCenteredContainer"
      :class="centeredWidthContainerClasses">
      <h-component
        :class="rowClasses"
        :root="false"
        :runtime-components="[script.name]"
        name="row">
        <separator
          :value="getStyle('separatorTop',{})"
          position="top"/>
        <separator
          :value="getStyle('separatorBottom',{})"
          position="bottom"/>

        <div
          v-if="isPreview"
          id="shortcode-on-save-renderer"
          data-colibri-unwrap-at-save/>

        <template
          v-for="item in previewItems">
          <model-renderer
            v-if="!isPreview && previewItems.length > 0"
            :key="item.id"
            :model-data="modelData"
            :model="item.model"
            :propagate="{'dynamicListItem' : item}"/>
        </template>

        <div
          v-if="!isPreview && !previewItems.length"
          v-html="noItemsMessage"/>
      </h-component>
    </conditional-wrapper>
    <loading-overlay
      v-if="!isPreview"
      v-show="loading"/>
    <loop-shortcode
      v-show="false"
      v-if="!shortcodeHtml"
      :model-data="modelData"
      :query="query"
      :is-preview="isPreview"
      data-colibri-remove-at-save
      style="position:absolute;"
      @loading="setLoading"
      @shortcodeHtmlChanged="shortcodeHtmlHandler"
      @itemsChanged="setPreviewItems"/>
  </h-component>
</template>

<script>
import _ from '@/common/utils/lodash';
import ComponentBase from '@/page-components/base/ComponentBase';
import HComponent from '@/page-components/base/Component';

import ModelRenderer from '@/page-components/common/ModelRenderer';
import LoadingOverlay from '@/page-components/common/LoadingOverlay';
import LoopShortcode from '@/page-components/common/shortcode/LoopShortcode';

import { RowGapsMixin } from '@/page-components/row/mixins/gaps';
import { RowAlignMixin } from '@/page-components/row/mixins/align';
import { RowClassesMixin } from '@/page-components/row/mixins/classes';

import ConditionalWrapper from '@/page-components/common/ConditionalWrapper';
import UiWrapper from '@/page-components/common/UiWrapper';
import Separator from '@/page-components/common/separator/Separator';
import OuterHtml from '@/page-components/common/OuterHtml';
import { LoopSettings as settings } from './settings';
import MasonryScriptMixin from '@/page-components/common/mixins/scripts/masonry';
import { RowMixin } from '@/page-components/row/mixins/row';

import walkNode from '@/common/node-structure/utils/walk-nodes';

export default {
  name: 'Loop',
  components: {
    OuterHtml,
    Separator,
    UiWrapper,
    ConditionalWrapper,
    LoopShortcode,
    LoadingOverlay,
    ModelRenderer,
    HComponent,
  },
  extends: ComponentBase,
  mixins: [
    RowGapsMixin,
    RowAlignMixin,
    RowClassesMixin,
    MasonryScriptMixin,
  ],

  data() {
    return {
      modelData: {},
      previewItems: [],
      loading: false,
      shortcodeHtml: '',
      noItemsMessage: '',
    };
  },

  computed: {
    loopClasses() {
      return this.rowContainerClasses
        .concat('colibri-dynamic-list')
        .concat(this.loopExtraClasses);
    },
    loopExtraClasses() {
      return [];
    },

    query() {
      return {
        query: false,
      };
    },
    isGridLayout() {
      return false;
    },
  },

  watch: {
    'model.meta.modified': {
      handler() {
        if (this.isPreview) {
          this.shortcodeHtml = '';
        }

        let slotItem = this.model.slots.item[0];
        let newPreviewItems = [];
        _.each(this.previewItems, (item, index) => {
          let newModel = _.cloneDeep(slotItem);
          walkNode(newModel, currentNode => {
            _.extend(currentNode, { uuid: currentNode.id + '-' + index });
          });
          newPreviewItems.push(Object.freeze({ ...item, model: newModel }));
        });
        this.previewItems = newPreviewItems;
        this.modelData = this.getModelData();
        this.restartMasonryScript();
      },
    },
  },

  created() {
    this.modelData = this.getModelData();
  },

  updated() {
    this.restartMasonryScript();
  },

  methods: {
    getModelData() {
      let data = _.cloneDeep({
        model: this.model,
        rootModel: this.rootModel,
        parentModel: this.model,
        prefixedParents: this.prefixedParents,
      });
      return Object.freeze(data);
    },
    shortcodeHtmlHandler(html) {
      this.shortcodeHtml = html;
      this.$el.querySelector('#shortcode-on-save-renderer').innerHTML = html;
    },
    setLoading($event) {
      this.loading = $event;
    },
    setPreviewItems(items, noItemsMessage) {
      this.previewItems = items;
      this.noItemsMessage = noItemsMessage;
    },
    arrayToString(array) {
      return array ? array.join(',') : '';
    },
  },
  settings,
};
</script>
