<template>
  <sidebar-layout-container class="advanced-pro-info">
    <sidebar-layout-control control-spacing="none">
      <div
        slot="control"
        class="panel-cache advanced-pro-info__groups">
        <div aria-hidden="true">
          <div
            role="tablist"
            aria-multiselectable="false"
            class="el-collapse">
            <advanced-pro-collapse-item
              v-for="(title, index) in titles"
              :key="index"
              :title="title"/>
          </div>
        </div>
        <div
          v-if="titles.length"
          :class="{ 'advanced-pro-info__overlay--compact': compact }"
          class="advanced-pro-info__overlay">
          <div class="advanced-pro-info__message">
            <div class="advanced-pro-info__heading">
              <svgicon
                class="advanced-pro-info__icon"
                name="font-awesome/paint-brush"
                :width="compact ? '14' : '22'"
                :height="compact ? '14' : '22'"/>
              <label class="advanced-pro-info__text">{{ $t('pro.advanced') }}</label>
            </div>
            <sidebar-button
              :round="false"
              color="orange"
              class="advanced-pro-info__button"
              @click="upgradeToPro">{{ $t('pro.upgrade.label') }}</sidebar-button>
          </div>
        </div>
      </div>
    </sidebar-layout-control>
  </sidebar-layout-container>
</template>

<script>
import SidebarLayoutContainer from '@/components/layout/SidebarLayoutContainer';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import SidebarButton from '@/components/controls/SidebarButton';
import AdvancedProCollapseItem from '@/components/sidebar/panels/AdvancedProCollapseItem';
import { ProLinkMixin } from '@/common/mixins/pro-link';

export default {
  name: 'AdvancedProInfo',
  components: {
    SidebarLayoutContainer,
    SidebarLayoutControl,
    SidebarButton,
    AdvancedProCollapseItem,
  },
  mixins: [ProLinkMixin],
  props: {
    titles: {
      type: Array,
      default() {
        return [];
      },
    },
  },
  computed: {
    compact() {
      return this.titles.length < 4;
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
.advanced-pro-info__groups {
  position: relative;
}

.advanced-pro-info__overlay {
  position: absolute;
  top: 0;
  right: -20px;
  bottom: 0;
  left: -20px;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 20px;
  background-color: rgba(255, 255, 255, 0.72);
}

.advanced-pro-info__message {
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

.advanced-pro-info__heading {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.advanced-pro-info__icon {
  flex: 0 0 auto;
  fill: #ff9326;
  margin-bottom: 8px;
}

.advanced-pro-info__text {
  display: block;
  font-family: $sidebar-font-family;
  font-size: 13px;
  font-weight: 500;
  line-height: 1.5;
  color: #4a4a4a;
}

.advanced-pro-info__button {
  margin-top: 10px;
}

.advanced-pro-info__overlay--compact {
  padding: 0 10px;
}

.advanced-pro-info__overlay--compact .advanced-pro-info__message {
  max-width: none;
  padding: 6px 12px;
}

.advanced-pro-info__overlay--compact .advanced-pro-info__heading {
  flex-direction: row;
  justify-content: center;
}

.advanced-pro-info__overlay--compact .advanced-pro-info__icon {
  margin: 0 6px 0 0;
}

.advanced-pro-info__overlay--compact .advanced-pro-info__text {
  font-size: 12px;
  line-height: 1.3;
}

.advanced-pro-info__overlay--compact .advanced-pro-info__button {
  margin-top: 6px;
}
</style>
