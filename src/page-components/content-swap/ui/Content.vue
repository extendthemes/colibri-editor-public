<template>
  <div>
    <el-collapse
      v-model="activeName"
      :accordion="true">
      <el-collapse-item
        title="Content Swap Properties"
        name="contentSwapProperties">
        <sidebar-layout-control :use-separator="true">
          <select-control
            slot="control"
            :value="sessionState"
            :items="contentSwapConfig.stateTypeOptions"
            @change="changeSessionState"/>
        </sidebar-layout-control>
        <content-swap-default-ui
          v-if="sessionStateIsNormal"
          :panels-data="getCustomModelPanelsData(normalId)"
          :model-is-overwritten="true"/>
        <content-swapt-hover-ui
          v-if="sessionStateIsHover"
          :panels-data="getCustomModelPanelsData(hoverId)"
          :model-is-overwritten="true"/>
      </el-collapse-item>
      <el-collapse-item
        title="Effect settings"
        name="effectSettings">
        <sidebar-layout-control label-spacing="extraLarge">
          <label slot="label">Effect type</label>
          <select-control-old
            slot="labelRight"
            :items="contentSwapConfig.animations"
            :value="getProp('hover.effect.type')"
            @change="changeHoverEffectType($event);playEffect();"/>
        </sidebar-layout-control>
        <sidebar-layout-control
          v-if="effectDirectionItems.length > 0"
          label-spacing="extraLarge">
          <label slot="label">Effect Direction</label>
          <select-control-old
            slot="labelRight"
            :items="effectDirectionItems"
            :value="getProp('hover.effect.direction')"
            @change="setProp('hover.effect.direction', $event); playEffect();"/>
        </sidebar-layout-control>
        <sidebar-layout-control label-spacing="extraLarge">
          <label slot="label">Effect duration</label>
          <el-input
            slot="labelRight"
            :value="getStyle(`animation.duration.value`,'',{styledComponent: 'hover'})"
            type="input"
            @input="setStyle(`animation.duration.value`,$event, {styledComponent: 'hover'});setStyle(`animation.duration.value`,$event, {styledComponent: 'normal'})"/>
        </sidebar-layout-control>
        <sidebar-layout-control label-spacing="none">
          <label slot="label"/>
          <link-button
            slot="labelRight"
            @click="playEffect">Play effect</link-button>
        </sidebar-layout-control>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>

<script>
import contentSwapConfig from '../index';
import ContentBasePanel from '@/components/sidebar/panels/ContentBasePanel';
import _ from '@/common/utils/lodash';
import SliderWithUnit from '@/components/controls/SliderWithUnit';
import ContentSwapDefaultUi from '../content-default/ui/Content';
import ContentSwaptHoverUi from '../content-hover/ui/Content';
import StateSelector from '@/components/sidebar/panels/common/StateSelector';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import SelectControl from '@/components/controls/Select';
import SelectControlOld from '@/components/controls/SelectOld';
import LinkButton from '@/components/controls/LinkButton';
import Vue from 'vue';
import ColibriEvent from '@/common/service/event-bus/colibri-event';
import CustomModelPanelsData from '@/page-components/common/mixins/custom-model-panels-data';

export default {
  name: 'ContentSwapUi',
  components: {
    LinkButton,
    SliderWithUnit,
    ContentSwapDefaultUi,
    ContentSwaptHoverUi,
    StateSelector,
    SidebarLayoutControl,
    SelectControl,
    SelectControlOld,
  },
  extends: ContentBasePanel,
  mixins: [CustomModelPanelsData],
  data() {
    return {
      playEffectTimeout: null,
      contentSwapConfig,
      activeName_: 'contentSwapProperties',
      STATE_TYPE_VALUES: contentSwapConfig.stateTypeValues,
    };
  },

  computed: {
    sessionState() {
      return this.getSessionProp('state', this.STATE_TYPE_VALUES.NORMAL);
    },
    sessionStateIsNormal() {
      return this.sessionState === this.STATE_TYPE_VALUES.NORMAL;
    },
    sessionStateIsHover() {
      let stateTypeValues = contentSwapConfig.stateTypeValues;
      return this.sessionState === stateTypeValues.HOVER;
    },
    normalId() {
      return _.get(this.selection, 'children[0].id');
    },
    hoverId() {
      return _.get(this.selection, 'children[1].id');
    },
    effectDirectionItems() {
      return _.get(
        this.contentSwapConfig.animationDirections,
        this.getProp('hover.effect.type'),
        [],
      );
    },
    normalState() {
      return this.sessionState === 'normal';
    },
  },
  methods: {
    getStyleValue(path) {
      return _.get(this.val, path);
    },
    changeSessionState($event) {
      switch ($event) {
        case this.STATE_TYPE_VALUES.NORMAL:
          if (this.styledComponent !== 'normal') {
            this.styledComponent = 'normal';
          }
          break;
        case this.STATE_TYPE_VALUES.HOVER:
          if (this.styledComponent !== 'hover') {
            this.styledComponent = 'hover';
          }
      }
      this.setSessionProp('state', $event);
    },
    changeHoverEffectType(newType) {
      let effectDirectionItems = _.get(
        this.contentSwapConfig.animationDirections,
        newType,
        [],
      );
      let defaultDirection = effectDirectionItems.find(
        item => item.default === true,
      );
      let defaultDirectionValue = _.get(defaultDirection, 'value', '');
      this.setProp('hover.effect', {
        type: newType,
        direction: defaultDirectionValue,
      });
    },
    playEffect() {
      Vue.$eventBus.$emit(this.modelId, new ColibriEvent('restartAnimation'));
    },
  },
};
</script>
<style scoped>
.select-effect-type >>> .el-select-group__title {
  font-weight: bold;
  font-size: 16px;
}
.select-effect-type {
  padding: 0 !important;
  padding-bottom: 10px !important;
}
</style>
