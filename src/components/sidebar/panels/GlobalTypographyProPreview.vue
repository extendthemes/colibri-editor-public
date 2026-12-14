<template>
  <div class="wp-colibri-panel-container colibri-global-typography-container global-typography-pro-preview">
    <div
      class="global-typography-pro-preview__panel"
      aria-hidden="true"
      inert>
      <div
        class="h-container-fluid sidebar-layout-container"
        style="padding-top: 0px; padding-bottom: 0px;">
        <div class="h-row no-gutters">
          <div class="h-col-12">
            <div
              role="tablist"
              class="el-collapse">
              <div class="el-collapse-item is-active">
                <div
                  role="tab"
                  aria-expanded="true">
                  <div
                    class="el-collapse-item__header is-active"
                    aria-disabled="true">
                    <i class="el-collapse-item__arrow el-icon-arrow-right is-active"/>
                    Headings
                  </div>
                </div>
                <div
                  role="tabpanel"
                  class="el-collapse-item__wrap">
                  <div class="el-collapse-item__content">
                    <sidebar-layout-control>
                      <label slot="label">Setup headings</label>
                      <div
                        slot="control"
                        class="el-button-group colibri-select-buttons-container font-control-heading-container">
                        <div class="h-row no-gutters">
                          <span
                            v-for="heading in headings"
                            :key="heading"
                            :class="{ 'is-selected': heading === 'H1' }"
                            class="el-button el-button--default h-col sidebar-select-button use-opacity-disable">
                            <span>{{ heading }}</span>
                          </span>
                        </div>
                      </div>
                    </sidebar-layout-control>
                    <sidebar-layout-control label-spacing="extraLarge">
                      <label slot="label">Font family</label>
                      <advanced-pro-field
                        slot="labelRight"
                        :select="true"
                        value="Open Sans"/>
                    </sidebar-layout-control>
                    <sidebar-layout-control label-spacing="extraLarge">
                      <label slot="label">Weight</label>
                      <advanced-pro-field
                        slot="labelRight"
                        :select="true"
                        value="300"/>
                    </sidebar-layout-control>
                    <sidebar-layout-control>
                      <label slot="label">Color</label>
                      <i
                        slot="labelRight1"
                        class="el-icon-refresh refresh-button"/>
                      <div
                        slot="labelRight2"
                        class="preview-color-box d-flex align-items-center justify-content-center"
                        style="width: 60px;">
                        <div class="preview-color-box-inner d-flex align-items-center justify-content-center">
                          <div class="preview-color-box-layer preview-color-box-layer-container">
                            <div
                              class="preview-color-box-layer"
                              style="background-color: rgb(51, 51, 51); z-index: -1;"/>
                          </div>
                        </div>
                      </div>
                    </sidebar-layout-control>
                    <sidebar-layout-control>
                      <label slot="label">Size</label>
                      <div
                        slot="labelRight"
                        class="h-row no-gutters">
                        <div class="h-col">
                          <a class="sidebar-unit">PX</a><a class="sidebar-unit is-selected">EM</a><a class="sidebar-unit">REM</a>
                        </div>
                      </div>
                      <div
                        slot="control"
                        class="d-flex align-items-center">
                        <div
                          class="slider veeno noUi-target noUi-ltr noUi-horizontal"
                          style="position: relative; padding-right: 10px; width: 100%;">
                          <div class="noUi-base">
                            <div class="noUi-connects">
                              <div
                                class="noUi-connect"
                                style="transform: translate(0%, 0) scale(0.34, 1);"/>
                            </div>
                            <div
                              class="noUi-origin"
                              style="transform: translate(-66%, 0); z-index: 4;">
                              <div class="noUi-handle noUi-handle-lower"/>
                            </div>
                          </div>
                        </div>
                        <input
                          type="text"
                          class="numeric slider-input"
                          value="3.375"
                          readonly="readonly"
                          tabindex="-1">
                      </div>
                    </sidebar-layout-control>
                    <sidebar-layout-control>
                      <label slot="label">Transform</label>
                      <advanced-pro-field
                        slot="labelRight"
                        :select="true"
                        value="Normal"/>
                    </sidebar-layout-control>
                    <sidebar-layout-control label-spacing="none">
                      <label slot="label">Advanced</label>
                      <div
                        slot="labelRight1"
                        class="options-button-container">
                        <svgicon name="font-awesome/cog"/>
                      </div>
                    </sidebar-layout-control>
                  </div>
                </div>
              </div>
              <advanced-pro-collapse-item
                v-for="title in closedTitles"
                :key="title"
                :title="title"/>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="global-typography-pro-preview__overlay">
      <div class="global-typography-pro-preview__message">
        <svgicon
          class="global-typography-pro-preview__icon"
          name="font-awesome/font"
          width="22"
          height="22"/>
        <label class="global-typography-pro-preview__text">{{ $t('pro.globalTypography') }}</label>
        <sidebar-button
          :round="false"
          color="orange"
          class="global-typography-pro-preview__button"
          @click="upgradeToPro">{{ $t('pro.upgrade.label') }}</sidebar-button>
      </div>
    </div>
  </div>
</template>

<script>
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import SidebarButton from '@/components/controls/SidebarButton';
import AdvancedProField from '@/components/sidebar/panels/AdvancedProField';
import AdvancedProCollapseItem from '@/components/sidebar/panels/AdvancedProCollapseItem';
import { ProLinkMixin } from '@/common/mixins/pro-link';

export default {
  name: 'GlobalTypographyProPreview',
  components: {
    SidebarLayoutControl,
    SidebarButton,
    AdvancedProField,
    AdvancedProCollapseItem,
  },
  mixins: [ProLinkMixin],
  data() {
    return {
      headings: ['H1', 'H2', 'H3', 'H4', 'H5', 'H6'],
      closedTitles: ['Body text', 'Lead text', 'Links', 'Blockquotes'],
    };
  },
  methods: {
    upgradeToPro() {
      window.open(this.decorateProLink(this.$t('pro.link')), '_blank');
    },
  },
};
</script>

<style lang="scss" scoped>
.global-typography-pro-preview {
  position: relative;
}

.global-typography-pro-preview__panel {
  pointer-events: none;
  user-select: none;
}

.global-typography-pro-preview__panel .el-collapse-item__header {
  cursor: default;
}

.global-typography-pro-preview__overlay {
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

.global-typography-pro-preview__message {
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

.global-typography-pro-preview__icon {
  fill: #ff9326;
  margin-bottom: 8px;
}

.global-typography-pro-preview__text {
  display: block;
  font-family: $sidebar-font-family;
  font-size: 13px;
  font-weight: 500;
  line-height: 1.5;
  color: #4a4a4a;
}

.global-typography-pro-preview__button {
  margin-top: 10px;
}
</style>
