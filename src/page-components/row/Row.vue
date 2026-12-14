<template>
  <h-component
    :root="true"
    :class="rowContainerClasses"
    name="outer-container">
    <conditional-wrapper
      :show="shouldRenderCenteredContainer"
      :class="centeredWidthContainerClasses">
      <div
        :class="rowClasses">
        <separator
          :value="getStyle('separatorTop',{})"
          position="top"/>
        <separator
          :value="getStyle('separatorBottom',{})"
          position="bottom"/>
        <slot/>
      </div>
    </conditional-wrapper>
  </h-component>
</template>

<script>
import ComponentBase from '../base/ComponentBase';
import HComponent from '../base/Component';
import ConditionalWrapper from '@/page-components/common/ConditionalWrapper';
import UiWrapper from '@/page-components/common/UiWrapper';

import Separator from '../common/separator/Separator';
import { DELETE_NODE } from '@/store/constants';
import { RowGapsMixin } from '@/page-components/row/mixins/gaps';
import { RowAlignMixin } from '@/page-components/row/mixins/align';
import { RowClassesMixin } from '@/page-components/row/mixins/classes';
import { RowSettings } from '@/page-components/row/data/settings';
import { RowUiMixin } from '@/page-components/row/mixins/ui';
import { RowMixin } from '@/page-components/row/mixins/row';
import { NavigationRowMixin } from '@/page-components/row/mixins/navigation-row';
import FeaturedImageBgMixin from '@/page-components/common/background/mixins/featured-image-bg';

export default {
  name: 'HopRow',
  components: {
    ConditionalWrapper,
    UiWrapper,
    HComponent,
    Separator,
  },
  extends: ComponentBase,
  mixins: [
    NavigationRowMixin,
    RowClassesMixin,
    RowGapsMixin,
    RowAlignMixin,
    RowUiMixin,
    FeaturedImageBgMixin,
  ],
  computed: {
    numberOfChildren() {
      return this.model.children.length;
    },
  },
  watch: {
    numberOfChildren(newValue) {
      if (newValue === '0' || newValue === 0) {
        this.$store.dispatch(`page/${DELETE_NODE}`, {
          id: this.model.id,
        });
      }
    },
  },
  settings: RowSettings,
};
</script>
