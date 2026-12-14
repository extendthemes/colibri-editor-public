<template>
  <div class="wp-colibri-panel-container multilanguage-pro-preview">
    <div
      class="multilanguage-pro-preview__panel"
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
                    Multi Language
                  </div>
                </div>
                <div
                  role="tabpanel"
                  class="el-collapse-item__wrap">
                  <div class="el-collapse-item__content">
                    <sidebar-layout-control label-spacing="extraLarge">
                      <label slot="label">Show side language switcher</label>
                      <div
                        slot="labelRight"
                        class="el-switch is-checked">
                        <span
                          class="el-switch__core"
                          style="width: 40px;"/>
                      </div>
                    </sidebar-layout-control>
                    <sidebar-layout-control label-spacing="extraLarge">
                      <label slot="label">Type</label>
                      <advanced-pro-field
                        slot="labelRight"
                        :select="true"
                        value="dropdown"/>
                    </sidebar-layout-control>
                    <sidebar-layout-control>
                      <label slot="label">Border radius</label>
                      <div
                        slot="control"
                        class="sides-control">
                        <div class="h-row no-gutters">
                          <div
                            v-for="side in radius"
                            :key="side.label"
                            class="h-col side-control d-flex flex-column align-items-center">
                            <input
                              :value="side.value"
                              :class="{ 'side-element-first-child': side.label === 'TL' }"
                              type="number"
                              class="numeric side-element"
                              readonly="readonly"
                              tabindex="-1">
                            <label>{{ side.label }}</label>
                          </div>
                          <div class="el-button-group">
                            <span class="el-button el-button--default side-element side-control-button side-link-button d-flex align-items-center justify-content-center"/>
                            <span class="el-button el-button--default side-element side-element-last-child side-control-button side-reset-button d-flex align-items-center justify-content-center">
                              <svgicon
                                name="font-awesome/times-circle"
                                width="15"
                                height="15"/>
                            </span>
                          </div>
                        </div>
                      </div>
                    </sidebar-layout-control>
                    <sidebar-layout-control>
                      <label slot="label">Switcher background color</label>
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
                              style="background-color: white; z-index: -1;"/>
                          </div>
                        </div>
                      </div>
                    </sidebar-layout-control>
                    <sidebar-layout-control>
                      <label slot="label">Switcher top offset</label>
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
                                style="transform: translate(0%, 0) scale(0.533, 1);"/>
                            </div>
                            <div
                              class="noUi-origin"
                              style="transform: translate(-46.7%, 0); z-index: 4;">
                              <div class="noUi-handle noUi-handle-lower"/>
                            </div>
                          </div>
                        </div>
                        <input
                          type="number"
                          class="numeric slider-input"
                          value="80"
                          readonly="readonly"
                          tabindex="-1">
                      </div>
                    </sidebar-layout-control>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="multilanguage-pro-preview__overlay">
      <div class="multilanguage-pro-preview__message">
        <svgicon
          class="multilanguage-pro-preview__icon"
          name="font-awesome/comment"
          width="22"
          height="22"/>
        <label class="multilanguage-pro-preview__text">{{ $t('pro.multilanguage') }}</label>
        <sidebar-button
          :round="false"
          color="orange"
          class="multilanguage-pro-preview__button"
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

export default {
  name: 'MultilanguageProPreview',
  components: {
    SidebarLayoutControl,
    SidebarButton,
    AdvancedProField,
  },
  mixins: [ProLinkMixin],
  data() {
    return {
      radius: [
        { label: 'TL', value: 4 },
        { label: 'TR', value: 0 },
        { label: 'BL', value: 4 },
        { label: 'BR', value: 0 },
      ],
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
.multilanguage-pro-preview {
  position: relative;
}

.multilanguage-pro-preview__panel {
  pointer-events: none;
  user-select: none;
}

.multilanguage-pro-preview__panel .el-collapse-item__header {
  cursor: default;
}

.multilanguage-pro-preview__overlay {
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

.multilanguage-pro-preview__message {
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

.multilanguage-pro-preview__icon {
  fill: #ff9326;
  margin-bottom: 8px;
}

.multilanguage-pro-preview__text {
  display: block;
  font-family: $sidebar-font-family;
  font-size: 13px;
  font-weight: 500;
  line-height: 1.5;
  color: #4a4a4a;
}

.multilanguage-pro-preview__button {
  margin-top: 10px;
}
</style>
