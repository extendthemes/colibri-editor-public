<template>
  <div>
    <sidebar-layout-control>
      <label slot="label">Icon</label>
      <icon-picker
        slot="control"
        :value="getLocalProp('name')"
        @change="setLocalProp('name', $event)"/>
    </sidebar-layout-control>
    <text-align-ui-wrapper
      v-if="!controlIsHidden('align')"
      :options="{styledComponent:''}"/>
    <link-control
      v-if="showLink"
      :value="getLocalProp('link')"
      :layout-config="{last: {controlSpacing: 'none'}, internal: {controlSpacing: 'medium'}}"
      @change="setPropFromChild('link', $event, {local : true})"/>
  </div>
</template>

<script>
import IconPicker from '@/components/controls/IconPicker';
import ContentBasePanel from '@/components/sidebar/panels/ContentBasePanel';
import LinkControl from '@/components/sidebar/panels/content/LinkControl';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import TextAlignUiWrapper from '@/components/sidebar/panels/ui-wrappers/TextAlignUiWrapper';
import HasVideoAsParentMixin from '@/page-components/video/mixins/has-video-as-parent';
import PanelsInheritanceMixin from '@/page-components/common/mixins/panels-inheritance';
export default {
  name: 'IconProperties',
  components: {
    TextAlignUiWrapper,
    IconPicker,
    LinkControl,
    SidebarLayoutControl,
  },
  extends: ContentBasePanel,
  mixins: [HasVideoAsParentMixin, PanelsInheritanceMixin],
  computed: {
    showLink() {
      return !this.hasVideoAsParent && !this.controlIsHidden('link');
    },
  },
};
</script>
