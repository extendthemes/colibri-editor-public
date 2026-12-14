<template>
  <el-collapse
    :accordion="true"
    v-model="activeName">
    <el-collapse-item
      title="Post nav button properties"
      name="postNavButtonProperties">
      <sidebar-layout-control
        label-spacing="large">
        <label slot="label">Button action</label>
        <select-control-old
          slot="labelRight"
          :value="getLocalProp('type')"
          :items="navigationButton.typeButtonOptions"
          @change="setLocalProp('type',$event)"/>
      </sidebar-layout-control>


      <sidebar-layout-control v-if="getLocalProp('type') == 'prev'">
        <label slot="label">Button label back</label>
        <el-input
          slot="control"
          :value="getLocalProp('prevLabel')"
          type="input"
          @input="setLocalProp('prevLabel',$event)"/>
      </sidebar-layout-control>

      <sidebar-layout-control v-if="getLocalProp('type')=='next'">>
        <label slot="label">Button label next</label>
        <el-input
          slot="control"
          :value="getLocalProp('nextLabel')"
          type="input"
          @input="setLocalProp('nextLabel',$event)"/>
      </sidebar-layout-control>

      <sidebar-layout-control label-spacing="large">
        <label slot="label">Show post title in label</label>
        <el-switch
          slot="labelRight0"
          :value="getLocalProp('showPostTitle')"
          @change="setLocalProp('showPostTitle',$event)"/>
      </sidebar-layout-control>

      <sidebar-layout-control >
        <label slot="label">Post title length</label>
        <el-input
          slot="control"
          :value="getLocalProp('postTitleLength')"
          type="input"
          @input="setLocalProp('postTitleLength',$event),
                  setStyle('maxWidth',{value:$event,unit:'ch'},{styledComponent:'navigationTitle'})"/>
      </sidebar-layout-control>

      <text-align-ui-wrapper
        :layout-config="{last:{controlSpacing:'none'}}"
        :options="{styledComponent:''}"/>

    </el-collapse-item>
  </el-collapse>
</template>
<script>
import ContentBasePanel from '@/components/sidebar/panels/ContentBasePanel';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import navigationButton from '../index';
import TextAlignUiWrapper from '@/components/sidebar/panels/ui-wrappers/TextAlignUiWrapper';
import SelectControlOld from '@/components/controls/SelectOld';

export default {
  name: 'PostNavButtonContent',
  components: {
    SidebarLayoutControl,
    TextAlignUiWrapper,
    SelectControlOld,
  },
  extends: ContentBasePanel,
  data() {
    return {
      navigationButton,
      activeName_: 'postNavButtonProperties',
    };
  },
};
</script>
