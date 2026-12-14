<template>
  <div>
    <el-collapse
      :accordion="true"
      v-model="activeName">
      <el-collapse-item
        title="Icon List Properties"
        name="iconListProperties">
        <horizontal-align
          :value="getPropInMedia('horizontalAlign')"
          :layout-config="{last: {labelSpacing: 'medium'}}"
          label="Horizontal align"
          @change="setPropInMedia('horizontalAlign', $event)"/>
        <el-collapse
          v-sortable="sortableOptions"
          :accordion="true"
          v-model="activeTab"
          class="contaniner-collapse"
          @change="handleCollapseChange">
          <el-collapse-item
            v-for="(item,index) in arrayIcons"
            :key="index"
            :name="`icon-${index+1}`"
            class="container-collapse-item">

            <div
              slot="title"
              class="container-slot d-flex ">
              <div class="d-inline-flex align-items-center container-drag">
                <i class="colibri-icon-default colibri-grab-x4 icon-drag"/>
              </div>
              <div class="d-flex container-custom">
                <div class="d-inline-flex align-items-center">
                  <icon-container
                    :name="getLocalProp('icons')[index].name"
                    :type="getLocalProp('icons')[index].type"
                    class="icon-slot align-items-center"/>
                </div>
                <span>{{ `Icon ${index+1}` }}</span>
                <div class="d-inline-flex container-icons">
                  <div class="d-flex align-items-center container-icon-duplicate">
                    <svgicon
                      name="font-awesome/clone"
                      width="14"
                      height="14"
                      class="icon-duplicate"
                      @click="duplicateList(index,$event)"/>
                  </div>
                  <div class="d-flex align-items-center container-icon-remove">
                    <svgicon
                      name="font-awesome/times-circle"
                      width="14"
                      height="14"
                      class="icon-remove"
                      @click="removeIcon(index,$event)"/>
                  </div>
                </div>
              </div>
            </div>

            <sidebar-layout-control>
              <icon-picker
                slot="control"
                :value="getLocalProp(`icons[${index}].name`)"
                default-package-name="socicon"
                @change="setLocalProp(`icons[${index}].name`, $event)"/>
            </sidebar-layout-control>

            <link-control
              :value="getLocalProp(`icons[${index}].link`)"
              :layout-config="{last: {controlSpacing: 'none'}, internal: {controlSpacing: 'medium'}}"
              @change="setPropFromChild(`icons[${index}].link`, $event, {local : true})"/>

          </el-collapse-item>
        </el-collapse>
        <div class="d-flex justify-content-end item-add-button">
          <sidebar-add-button
            class="add-section-item"
            @click="addIcon">Add icon</sidebar-add-button>
        </div>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>

<script>
import IconPicker from '@/components/controls/IconPicker';
import SelectControl from '@/components/controls/Select';
import ContentBasePanel from '@/components/sidebar/panels/ContentBasePanel';
import HColorPicker from '@/components/controls/ColorPicker';
import Slider from '@/components/controls/Slider';
import LinkControl from '@/components/sidebar/panels/content/LinkControl';
import MediaSelector from '@/components/sidebar/panels/common/Media';
import HorizontalAlign from '@/components/sidebar/panels/content/HorizontalAlign';
import socialIcons from '@/page-components/social-icons/index';
import HButton from '@/components/controls/Button';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import IconContainer from '@/page-components/common/icon/IconContainer';
import SidebarAddButton from '@/components/controls/SidebarAddButton';
import { insertChildAtIndex } from '@/common/utils/index';

import _ from '@/common/utils/lodash';

export default {
  name: 'SocialIconsUi',
  components: {
    HorizontalAlign,
    IconPicker,
    SelectControl,
    HColorPicker,
    Slider,
    LinkControl,
    MediaSelector,
    HButton,
    SidebarLayoutControl,
    IconContainer,
    SidebarAddButton,
  },
  extends: ContentBasePanel,
  data() {
    return {
      defaultValue: socialIcons.defaultValue,
      sizeConfig: socialIcons.sizeConfig,
      socialIcons,
      visibleTabs: {
        'icon-1': false,
        'icon-2': false,
        'icon-3': false,
        'icon-4': false,
      },
      activeTab: 'Icon 1',
      activeName_: 'iconListProperties',
      sortableOptions: {
        onUpdate: this.onUpdate,
        ghostClass: 'collapse-item-sortable-ghost',
        handle: '.container-drag',
      },
    };
  },

  computed: {
    arrayIcons() {
      let array = this.getLocalProp('icons');
      return array;
    },
  },
  methods: {
    handleCollapseChange(tab) {
      let visibleTabs = {};
      this.arrayIcons.forEach((icon, index) => {
        visibleTabs[`icon-${index + 1}`] = false;
      });

      visibleTabs[tab] = true;

      this.visibleTabs = visibleTabs;
    },

    onUpdate(event) {
      let movedElement = event.item;
      movedElement.parentElement.removeChild(movedElement);
      insertChildAtIndex(event.from, movedElement, event.oldIndex);
      let array = this.getLocalProp('icons');
      array.splice(event.newIndex, 0, array.splice(event.oldIndex, 1)[0]);
      this.setLocalProp('icons', array);
    },
    addIcon() {
      let newArray = _.cloneDeep(this.socialIcons.socialIconDefault);
      let index = this.getLocalProp('icons').length;
      this.setLocalProp(`icons[${index}]`, newArray);
    },
    removeIcon(index, event) {
      event.stopPropagation();
      event.preventDefault();
      this.setLocalProp(`icons[${index}]`, null, { unset: true });
    },
    duplicateList(index, event) {
      event.stopPropagation();
      event.preventDefault();
      let duplicate = this.getLocalProp(`icons[${index}]`);
      let last = this.getLocalProp('icons').length;
      this.setLocalProp(`icons[${last}]`, duplicate);
    },
  },
};
</script>
<style scoped>
.item-add-button {
  margin-top: 10px;
}
.contaniner-collapse {
  background: white;
  margin: 0;
}
.container-collapse-item {
  border: solid 1px #dcdfe6;
  border-radius: 5px;
  overflow: hidden;
  margin-bottom: 10px;
}
.container-collapse-item >>> div[role='tab'] {
  margin-bottom: 0px !important;
}

.container-collapse-item >>> div[role='button'] {
  padding-right: 10px !important;
}

.container-collapse-item >>> div[role='tab'][aria-expanded='true'] {
  border-bottom: 1px solid #a3d0fd;
  overflow: hidden;
}

.container-collapse-item >>> div[role='tabpanel'] {
  margin-bottom: 0px;
}

.container-collapse-item >>> .el-collapse-item__header.is-active {
  background-color: #e6f1fc;
}

.container-collapse-item >>> .el-icon-arrow-right {
  display: none;
}
.container-collapse-item >>> .el-collapse-item__header {
  padding-left: 0;
  padding-right: 20px;
  border-left: 0px;
}
.container-slot .icon-slot {
  width: 17px;
  height: 17px;
  margin-right: 10px;
  margin-left: 10px;
}
.container-icons {
  margin-left: auto;
}
.icon-duplicate {
  fill: rgb(187, 198, 217);
  box-sizing: content-box;
  padding-left: 5px;
  padding-right: 5px;
}
.icon-remove {
  fill: rgb(187, 198, 217);
  box-sizing: content-box;
  padding-left: 5px;
  padding-right: 5px;
}
.icon-drag {
  color: #b9c8dd;
  font-size: 16px;
  padding-left: 5px;
  padding-right: 5px;
  box-sizing: content-box;
}
.container-custom {
  flex-grow: 1;
}

.container-custom >>> .h-icon-svg {
  height: auto !important;
}

.container-drag {
  background-color: rgb(244, 245, 247);
  border-right: solid 1px #dcdfe6;
  cursor: move;
}
.container-collapse-item >>> .is-active .icon-slot {
  fill: #008ec2;
}
.container-collapse-item >>> .is-active .container-drag {
  background-color: #008ec2;
}
.container-collapse-item >>> .is-active .icon-drag {
  color: white;
}
.container-collapse-item >>> .is-active .container-custom {
  color: #008ec2;
}
.container-icon-duplicate:hover .icon-duplicate {
  fill: #008ec2;
}
.container-icon-remove:hover .icon-remove {
  fill: #ab2222;
}
</style>
