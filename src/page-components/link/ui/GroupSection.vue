<template>
  <div>
    <list-control
      :panels-data="panelsData"
      :group-id="groupModel.id"
      :selected-id="nodeModel.id+''">
      <div
        v-if="iconButton(props.item).name!==''"
        slot="prefix"
        slot-scope="props"
        class="d-flex">
        <icon-container
          :name="iconButton(props.item).name"
          :type="iconButton(props.item).type"
          class="icon-slot align-items-center"/>
      </div>
      <template
        slot="title"
        slot-scope="props">
        {{ itemText(props.item) }}
      </template>
    </list-control>


    <sidebar-layout-control :use-separator="true">
      <label slot="label"/>
      <sidebar-add-button
        slot="labelRight"
        @click="handleAddItem">
        Add {{ type }}
      </sidebar-add-button>
    </sidebar-layout-control>

    <slider-with-unit
      :value="hSpace"
      :value-can-be-empty="true"
      :use-reset-button="true"
      label="Space between"
      @reset="handleReset('hSpace')"
      @change="setPropInMedia('hSpace', $event, groupOptionsSpacing)"/>

    <horizontal-text-align
      :value="getStyle('textAlign', '', groupOptions)"
      :layout-config="{last:{controlSpacing:'none'}}"
      label="Horizontal align"
      @change="setStyleFromChild('textAlign', $event, groupOptions)"/>

  </div>
</template>

<script>
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import SliderWithUnit from '@/components/controls/SliderWithUnit';
import SidebarAddButton from '@/components/controls/SidebarAddButton';
import _ from '@/common/utils/lodash';
import ListControl from '@/page-components/link/ui/ListControl';
import ContentBasePanel from '@/components/sidebar/panels/ContentBasePanel';
import IconContainer from '@/page-components/common/icon/IconContainer';

export default {
  name: 'GroupSection',
  components: {
    IconContainer,
    ListControl,
    SidebarAddButton,
    SliderWithUnit,
    SidebarLayoutControl,
  },
  extends: ContentBasePanel,
  props: {
    type: {
      type: String,
      default: 'button',
    },
    groupModel: {
      type: Object,
      default() {
        return {};
      },
    },
    nodeModel: {
      type: Object,
      default() {
        return { id: -1 };
      },
    },
  },
  computed: {
    themeGlobal() {
      return this.$store.getters['site/THEME_GLOBAL'];
    },
    hSpace() {
      return this.getPropInMedia(
        'hSpace',
        _.get(this.themeGlobal, 'hSpace'),
        this.groupOptionsSpacing,
      );
    },
    groupChild() {
      return _.get(this.groupModel, 'children[0]', {});
    },
    groupNrChildren() {
      return _.get(this.groupModel, 'children.length', 0);
    },
    groupOptions() {
      return { nodeId: this.groupModel.id, styledComponent: '' };
    },
    groupOptionsSpacing() {
      return { nodeId: this.groupModel.id };
    },
  },
  methods: {
    itemText(item) {
      return this.getLocalProp('text', '', this.itemOptions(item));
    },
    iconButton(item) {
      let name = '';
      let type = '';
      let options = this.itemOptions(item);
      let show = this.getProp('showIcon', false, options);
      if (show) {
        name = this.getLocalProp('iconName', false, options);
        type = this.getLocalProp('iconType', false, options);
      }
      return {
        name,
        type,
      };
    },
    itemOptions(item) {
      return { nodeId: item.id };
    },
    handleReset(path) {
      this.setPropInMedia(
        path,
        '',
        _.merge({}, this.groupOptionsSpacing, { unset: true }),
      );
    },
    handleAddItem($event) {
      $event.preventDefault();
      $event.stopImmediatePropagation();

      this.$store.dispatch('page/ADD_NODE', {
        name: `hop-${this.type}`,
        parentId: this.groupModel.id,
      });
    },
  },
};
</script>

<style scoped>
</style>
