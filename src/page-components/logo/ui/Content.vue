<template>
  <div>
    <el-collapse
      :accordion="true"
      v-model="activeName">
      <el-collapse-item
        title="Logo Properties"
        name="logoProperties">


        <sidebar-layout-control>
          <label slot="label">Layout type</label>
          <select-control-old
            slot="control"
            :value="getProp('layoutType')"
            :items="logoConfig.layoutTypeOptions"
            @change="setProp('layoutType', $event);setStyleContent($event)"/>
        </sidebar-layout-control>

        <sidebar-2-cols v-if="currentLayoutHas('image')">

          <label slot="column1Label">Logo image</label>
          <media-picker
            slot="column1Content"
            :value="logoImage"
            @change="setLogoImage($event)"/>

          <label slot="column2Label">Alternate logo image</label>
          <media-picker
            slot="column2Content"
            :value="getSiteGlobal('logo.alternateImage','')"
            @change="setAlternateLogo"/>


        </sidebar-2-cols>

        <sidebar-layout-control v-if="currentLayoutHas('text')">
          <label slot="label">Site title</label>
          <input-with-delay
            slot="control"
            :value="siteTitle"
            type="input"
            @input="setSiteTitle($event)"/>
        </sidebar-layout-control>

        <sidebar-layout-control>
          <label slot="label">Link to</label>
          <select-control-old
            slot="control"
            :value="getProp('linkTo')"
            :items="logoConfig.linkToOptions"
            @change="setProp('linkTo', $event)"/>
        </sidebar-layout-control>

        <link-control
          v-show="getProp('linkTo')==='customUrl'"
          :value="getProp('link')"
          :layout-config="{last: {controlSpacing: 'none'}, internal: {controlSpacing: 'medium'}}"
          @change="setPropFromChild('link', $event)"/>

      </el-collapse-item>
    </el-collapse>
  </div>
</template>

<script>
import logoConfig from '../config';
import ContentBasePanel from '@/components/sidebar/panels/ContentBasePanel';
import SelectControlOld from '@/components/controls/SelectOld';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import Sidebar2Cols from '@/components/layout/SidebarLayout2Colums';
import LinkControl from '@/components/sidebar/panels/content/LinkControl';
import MediaPicker from '@/components/controls/MediaPicker';
import InputWithDelay from '@/components/controls/InputWithDelay';
import PropertyListMixin from '@/page-components/common/mixins/property-list';
import { LogoCommonMixin } from '@/page-components/logo/ui/common';
import { currentLayoutHas } from '@/page-components/logo/mixins';
import { escapeHtmlContent } from '@/common/utils/dom';

export default {
  name: 'LogoUi',
  components: {
    SelectControlOld,
    SidebarLayoutControl,
    'sidebar-2-cols': Sidebar2Cols,
    LinkControl,
    MediaPicker,
    InputWithDelay,
  },
  extends: ContentBasePanel,
  mixins: [PropertyListMixin, LogoCommonMixin, currentLayoutHas],
  data() {
    return {
      logoConfig,
      activeName_: 'logoProperties',
    };
  },
  computed: {
    logoImage() {
      return this.$store.getters['ui/wordpressLogo'];
    },
    siteTitle() {
      if (this.preview) {
        return '[colibri_site_title]';
      }
      return this.$store.getters['ui/wordpressTitle'];
    },
  },
  methods: {
    setLogoImage($event) {
      let settting = top.wp.customize('custom_logo'),
        oldTransport = settting.transport;

      settting.transport = 'postMessage';
      let wpControl = top.wp.customize.control('custom_logo');
      if (wpControl) {
        wpControl.params.attachemnt = $event;
        wpControl.setting.set($event.id);
        wpControl.renderContent();
      }

      this.$store.dispatch('ui/updateWordpressLogo', $event.url);

    },

    setSiteTitle($event) {
      const escapedContent = escapeHtmlContent($event)
      top.wp.customize.control('blogname').setting.transport = 'postMessage';
      top.wp.customize.control('blogname').setting.set(escapedContent);
    },

    setStyleContent($event) {
      this.setStyleSpaceText($event, this.getProp('spaceText'));
    },

    setAlternateLogo(logo) {
      this.setSiteGlobal('logo.alternateImage', logo.url);
    },
  },
};
</script>

<style scoped>
</style>
