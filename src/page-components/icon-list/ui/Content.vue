<template>
  <div>
    <el-collapse
      :accordion="true"
      v-model="activeNamePrimary">
      <el-collapse-item
        title="Icon List Properties"
        name="iconListProperties">

        <vertical-align
          :value="getProp('iconAndTextAlign')"
          label="Icon and Text Vertical Align"
          @change=" setProp('iconAndTextAlign', $event)"/>


        <sidebar-layout-control>
          <label slot="label">List layout</label>
          <select-control
            slot="control"
            :value="getPropInMedia('listLayout')"
            :items="iconList.listLayoutOptions"
            options-type="svg"
            @change="setPropInMedia('listLayout', $event);setLayoutChanges($event)"/>
        </sidebar-layout-control>

        <horizontal-align
          :value="getStyle('horizontalAlign','',{styledComponent: 'list-item'})"
          :layout-config="{last: {labelSpacing: 'medium'}}"
          label="Horizontal align"
          @change="setStyle('horizontalAlign', $event ,{styledComponent: 'list-item'})"/>

        <el-collapse
          v-sortable="sortableOptions"
          v-model="activeName"
          :accordion="true"
          class="container-collapse">
          <el-collapse-item
            v-for="(item,index) in arrayIcons"
            :key="index"
            :name="`Item ${index+1}`"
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
                    :name="getLocalProp('iconList')[index].icon"
                    :type="getLocalProp('iconList')[index].type"
                    class="icon-slot align-items-center"/>
                </div>
                <span>{{ `Item ${index+1}` }}</span>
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
                      @click="removeList(index,$event)"/>
                  </div>
                </div>
              </div>
            </div>

            <sidebar-layout-control>
              <icon-picker
                slot="control"
                :value="getLocalProp(`iconList[${index}].icon`)"
                @change="setPropIcon($event,index)"/>
            </sidebar-layout-control>

            <sidebar-layout-control :use-separator="true">
              <label slot="label">Text</label>
              <el-input
                slot="control"
                :value="getLocalProp(`iconList[${index}].text`)"
                type="textarea"
                @input="setLocalProp(`iconList[${index}].text`, handleEscapeContent($event))"/>
            </sidebar-layout-control>

            <sidebar-layout-control label-spacing="large">
              <label slot="label">Use this icon for all items</label>
              <el-switch
                slot="labelRight0"
                :value="getLocalProp(`iconList[${index}].allIcons`)"
                @change="setAllIcons($event,index)"/>
            </sidebar-layout-control>

            <link-control
              :value="getLocalProp(`iconList[${index}].link`)"
              :layout-config="{controlSpacing: 'none'}"
              @change="setPropFromChild(`iconList[${index}].link`, $event, {local : true})"/>

          </el-collapse-item>
        </el-collapse>

        <div class="d-flex justify-content-end item-add-button">
          <sidebar-add-button
            class="add-section-item"
            @click="addList">Add item
          </sidebar-add-button>
        </div>

      </el-collapse-item>
    </el-collapse>
  </div>
</template>

<script>
import ContentBasePanel from '../../../components/sidebar/panels/ContentBasePanel';
import SelectControl from '@/components/controls/Select';
import MediaSelector from '@/components/sidebar/panels/common/Media';
import ResetButton from '@/components/controls/ResetButton';
import LinkControl from '@/components/sidebar/panels/content/LinkControl';
import HButton from '@/components/controls/Button';
import iconList from '@/page-components/icon-list/props/icon-list';
import _ from '@/common/utils/lodash';
import InputWithDelay from '@/components/controls/InputWithDelay';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import IconPicker from '@/components/controls/IconPicker';
import IconContainer from '@/page-components/common/icon/IconContainer';
import HorizontalAlign from '@/components/sidebar/panels/content/HorizontalAlign';
import SidebarAddButton from '@/components/controls/SidebarAddButton';
import VerticalAlign from '@/components/sidebar/panels/content/VerticalAlign';
import { insertChildAtIndex } from '@/common/utils/index';
import { escapeHtmlContent } from '@/common/utils/dom';


export default {
  name: 'IconListUi',
  components: {
    ResetButton,
    MediaSelector,
    SelectControl,
    LinkControl,
    HorizontalAlign,
    HButton,
    SidebarLayoutControl,
    InputWithDelay,
    IconPicker,
    IconContainer,
    SidebarAddButton,
    VerticalAlign,
  },
  extends: ContentBasePanel,
  data() {
    return {
      defaultValue: iconList.defaultValue,
      iconList,
      alignOptions: iconList.alignOptions,
      activeName_: 'Item 1',
      activeNamePrimary: 'iconListProperties',
      sortableOptions: {
        onUpdate: this.onUpdate,
        ghostClass: 'collapse-item-sortable-ghost',
        handle: '.container-drag',
      },
    };
  },

  computed: {
    arrayIcons() {
      let array = this.getLocalProp('iconList');
      return array;
    },
  },

  methods: {
    handleEscapeContent(content) {
      return escapeHtmlContent(content)
    },

    setPropIcon($event, index) {
      if (this.getLocalProp(`iconList[${index}].allIcons`)) {
        for (let i = 0; i < this.arrayIcons.length; i++) {
          this.setLocalProp(`iconList[${i}].icon`, $event);
        }
      } else {
        this.setLocalProp(`iconList[${index}].icon`, $event);
      }
    },

    setLayoutChanges($event) {
      let noneStyle = {
        value: 0,
        unit: 'px',
      };
      let fullSizeStyle = {
        value: 100,
        unit: '%',
      };
      if ($event === 'horizontal') {
        let bottomPaddingStyle = this.getStyle(
          'padding.bottom',
          {},
          { styledComponent: 'list-item' },
        );
        this.setStyle('padding.right', bottomPaddingStyle, {
          styledComponent: 'list-item',
        });
        this.setStyle('padding.bottom', noneStyle, {
          styledComponent: 'list-item',
        });
        let bottomBorderStyle = this.getStyle(
          'border.bottom.width',
          {},
          { styledComponent: 'divider' },
        );
        this.setStyle('border.left.width', bottomBorderStyle, {
          styledComponent: 'divider',
        });
        this.setStyle('border.bottom.width', noneStyle, {
          styledComponent: 'divider',
        });
        this.setStyle('height', fullSizeStyle, {
          styledComponent: 'containerDivider',
        });
        this.setStyle('width', bottomBorderStyle, {
          styledComponent: 'containerDivider',
        });
        let width = this.getStyle(
          'width',
          {},
          {
            styledComponent: 'divider',
          },
        ).value;
        this.setStyle(
          'height',
          { value: width, unit: '%' },
          {
            styledComponent: 'divider',
          },
        );
        this.setStyle(
          'width',
          {},
          {
            styledComponent: 'divider',
            unset: true,
          },
        );
        let paddingBottomDivider = this.getStyle(
          'padding.bottom',
          {},
          {
            styledComponent: 'containerDivider',
          },
        ).value;
        this.setStyle(
          'padding.left',
          { value: paddingBottomDivider, unit: 'px' },
          {
            styledComponent: 'containerDivider',
          },
        );
        this.setStyle('padding.top', noneStyle, {
          styledComponent: 'containerDivider',
        });
        this.setStyle(
          'padding.right',
          { value: paddingBottomDivider, unit: 'px' },
          {
            styledComponent: 'containerDivider',
          },
        );
        this.setStyle('padding.bottom', noneStyle, {
          styledComponent: 'containerDivider',
        });
      } else {
        let rightPaddingStyle = this.getStyle(
          'padding.right',
          {},
          { styledComponent: 'list-item' },
        );
        this.setStyle('padding.bottom', rightPaddingStyle, {
          styledComponent: 'list-item',
        });
        this.setStyle('padding.right', noneStyle, {
          styledComponent: 'list-item',
        });
        let leftBorderStyle = this.getStyle(
          'border.left.width',
          {},
          { styledComponent: 'divider' },
        );
        this.setStyle('border.bottom.width', leftBorderStyle, {
          styledComponent: 'divider',
        });
        this.setStyle('border.left.width', noneStyle, {
          styledComponent: 'divider',
        });
        this.setStyle('height', leftBorderStyle, {
          styledComponent: 'containerDivider',
        });
        this.setStyle('width', fullSizeStyle, {
          styledComponent: 'containerDivider',
        });
        let height = this.getStyle(
          'height',
          {},
          {
            styledComponent: 'divider',
          },
        ).value;
        this.setStyle(
          'width',
          { value: height, unit: '%' },
          {
            styledComponent: 'divider',
          },
        );
        this.setStyle(
          'height',
          {},
          {
            styledComponent: 'divider',
            unset: true,
          },
        );

        let paddingLeftDivider = this.getStyle(
          'padding.left',
          {},
          {
            styledComponent: 'containerDivider',
          },
        ).value;
        this.setStyle(
          'padding.top',
          { value: paddingLeftDivider, unit: 'px' },
          {
            styledComponent: 'containerDivider',
          },
        );
        this.setStyle('padding.right', noneStyle, {
          styledComponent: 'containerDivider',
        });
        this.setStyle(
          'padding.bottom',
          { value: paddingLeftDivider, unit: 'px' },
          {
            styledComponent: 'containerDivider',
          },
        );
        this.setStyle('padding.left', noneStyle, {
          styledComponent: 'containerDivider',
        });
      }
    },
    setAllIcons($event, index) {
      let icon = this.getLocalProp(`iconList[${index}].icon`);
      for (let i = 0; i < this.arrayIcons.length; i++) {
        this.setLocalProp(`iconList[${i}].allIcons`, $event);
        if ($event) {
          this.setLocalProp(`iconList[${i}].icon`, icon);
        }
      }
    },
    onUpdate(event) {
      let movedElement = event.item;
      movedElement.parentElement.removeChild(movedElement);
      insertChildAtIndex(event.from, movedElement, event.oldIndex);
      let array = this.getLocalProp('iconList');
      array.splice(event.newIndex, 0, array.splice(event.oldIndex, 1)[0]);
      this.setLocalProp('iconList', array);
    },
    addList() {
      let newArray = _.cloneDeep(this.iconList.iconListDefault);

      let index = this.getLocalProp('iconList').length;
      if (this.getLocalProp(`iconList[0].allIcons`)) {
        newArray.icon = this.getLocalProp(`iconList[0].icon`);
        newArray.allIcons = true;
      }
      this.setLocalProp(`iconList[${index}]`, newArray);
    },
    removeList(index, event) {
      event.stopPropagation();
      event.preventDefault();
      this.activeName = '';
      this.setLocalProp(`iconList[${index}]`, null, { unset: true });
    },
    duplicateList(index, event) {
      event.stopPropagation();
      event.preventDefault();
      let duplicate = this.getLocalProp(`iconList[${index}]`);
      let last = this.getLocalProp('iconList').length;
      this.setLocalProp(`iconList[${last}]`, duplicate);
    },
  },
};
</script>
<style scoped>
.item-add-button {
  margin-top: 10px;
}
.container-collapse {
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
  font-weight: 500;
}

.container-drag {
  background-color: rgb(244, 245, 247);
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
