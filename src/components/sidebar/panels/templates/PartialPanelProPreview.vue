<template>
  <div class="partial-panel-pro-preview">
    <div
      class="partial-panel-pro-preview__panel"
      aria-hidden="true"
      inert>
      <div
        v-for="row in rows"
        :key="row.label">
        <sidebar-layout-control>
          <label slot="label">{{ row.label }}</label>
          <advanced-pro-field
            slot="control"
            :select="true"
            :value="row.value"/>
        </sidebar-layout-control>
      </div>
    </div>
    <div class="partial-panel-pro-preview__overlay">
      <div class="partial-panel-pro-preview__message">
        <svgicon
          class="partial-panel-pro-preview__icon"
          name="font-awesome/clone"
          width="22"
          height="22"/>
        <label class="partial-panel-pro-preview__text">{{ message }}</label>
        <sidebar-button
          :round="false"
          color="orange"
          class="partial-panel-pro-preview__button"
          @click="upgradeToPro">{{ $t('pro.upgrade.label') }}</sidebar-button>
      </div>
    </div>
  </div>
</template>

<script>
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import SidebarButton from '@/components/controls/SidebarButton';
import AdvancedProField from '@/components/sidebar/panels/AdvancedProField';
import { ProLinkMixin } from '@/common/mixins/pro-link';

const SAME_AS_POST = 'Same as post';

export default {
  name: 'PartialPanelProPreview',
  components: {
    SidebarLayoutControl,
    SidebarButton,
    AdvancedProField,
  },
  mixins: [ProLinkMixin],
  props: {
    type: {
      type: String,
      default: 'header',
    },
  },
  data() {
    let { woocommerce } = this.$wp.previewData('activePlugins', {});
    return {
      woocommerceIsActive: !!woocommerce,
    };
  },
  computed: {
    rows() {
      const isHeader = this.type === 'header';
      const post = isHeader ? 'Inner Page Header' : 'Footer';
      let rows = [
        { label: 'Front Page', value: isHeader ? 'Front Page Header' : SAME_AS_POST },
        { label: 'Inner Page', value: SAME_AS_POST },
        { label: 'Archive Page', value: SAME_AS_POST },
        { label: 'Post Page', value: post },
      ];
      if (this.woocommerceIsActive) {
        rows = rows.concat([
          { label: 'Woocommerce Shop Page', value: SAME_AS_POST },
          { label: 'Woocommerce Product Page', value: SAME_AS_POST },
        ]);
      }
      return rows;
    },
    message() {
      return this.type === 'footer'
        ? this.$t('pro.partials.footerPerPageType')
        : this.$t('pro.partials.headerPerPageType');
    },
  },
  methods: {
    upgradeToPro() {
      window.open(this.decorateProLink(this.$t('pro.link')), '_blank');
    },
  },
};
</script>

<style lang="scss" scoped>
.partial-panel-pro-preview {
  position: relative;
  min-height: 190px;
}

.partial-panel-pro-preview__panel {
  pointer-events: none;
  user-select: none;
}

.partial-panel-pro-preview__overlay {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 20px;
  background-color: rgba(255, 255, 255, 0.72);
}

.partial-panel-pro-preview__message {
  display: flex;
  flex-direction: column;
  align-items: center;
  max-width: 230px;
  padding: 16px 18px;
  border: 1px solid rgba(3, 169, 244, 0.15);
  border-radius: 3px;
  background-color: #fff;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.12);
  text-align: center;
}

.partial-panel-pro-preview__icon {
  fill: #ff9326;
  margin-bottom: 8px;
}

.partial-panel-pro-preview__text {
  display: block;
  font-family: $sidebar-font-family;
  font-size: 13px;
  font-weight: 500;
  line-height: 1.5;
  color: #4a4a4a;
}

.partial-panel-pro-preview__button {
  margin-top: 10px;
}
</style>
