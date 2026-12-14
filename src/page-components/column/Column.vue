<template>
  <h-component
    v-resizable="resizableDirectiveOptions()"
    :add-visibility-class="true"
    :container="true"
    :class="outerClasses"
    name="outer">

    <h-component
      :container="false"
      :class="innerClasses">

      <separator
        ref="separator-top"
        :value="getStyle('separatorTop',{})"
        position="top"/>

      <separator
        ref="separator-bottom"
        :value="getStyle('separatorBottom',{})"
        position="bottom"/>

      <drop-content-area
        v-sortable="sortableOptions"
        :class="wrapperClasses"
        :show-empty-placeholder="showEmptyElement"
        :add-min-height="allSiblingsAreEmpty">
        <slot/>
      </drop-content-area>

      <resize-handler v-if="showResizeHandler"/>
    </h-component>

  </h-component>
</template>

<script>
import ComponentBase from '../base/ComponentBase';
import HComponent from '../base/Component';
import Separator from '../common/separator/Separator';

import DragAndDropMixin from '@/common/mixins/drag-and-drop';
import ResizeMixin from '@/common/mixins/resize';

import DropContentArea from '@/page-components/common/containers/DropContentArea';
import ColumnMenu from './ui/ColumnMenu';

import ResizeHandler from '@/page-components/column/ui/ResizeHandler';
import { ColumnMixin } from '@/page-components/column/mixins/column';
import { ColumnSettings } from '@/page-components/column/settings';
import './export-component';
import FeaturedImageBgMixin from '@/page-components/common/background/mixins/featured-image-bg';

export default {
  name: 'HopColumn',
  block: 'column',
  components: {
    ResizeHandler,
    DropContentArea,
    HComponent,
    Separator,
  },
  extends: ComponentBase,
  mixins: [DragAndDropMixin, ResizeMixin, ColumnMixin, FeaturedImageBgMixin],
  ui: {
    menuComponent: ColumnMenu,
  },
  settings: ColumnSettings,
};
</script>

<style>
</style>
