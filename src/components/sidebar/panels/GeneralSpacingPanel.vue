<template>
  <div class="wp-colibri-panel-container">
    <sidebar-layout-container top-spacing="none">
      <el-collapse
        :accordion="true"
        v-model="activeName">
        <el-collapse-item
          title="Spacing"
          name="spacing">
          <slider-with-unit
            :export-all-data="true"
            :value="getValueWithMedia('hSpace', {})"
            :value-can-be-empty="false"
            label="Horizontal space between buttons/links"
            @change="setValueWithMediaFromChild('hSpace',$event)"/>

          <slider-with-unit
            :value-can-be-empty="false"
            :export-all-data="true"
            :value="getValueWithMedia('vSpace', {})"
            label="Column contents vertical spacing"
            @change="setValueWithMediaFromChild('vSpace', $event)"/>

          <slider-with-unit
            :value="getValueWithMedia('sectionSpacing', {})"
            :value-can-be-empty="false"
            :export-all-data="true"
            :min="0"
            :max="500"
            :layout-config="{last:{controlSpacing:'none'}}"
            label="Section vertical spacing"
            @change="setValueWithMediaFromChild('sectionSpacing', $event)"/>
        </el-collapse-item>
      </el-collapse>
    </sidebar-layout-container>
  </div>
</template>

<script>
import SidebarLayoutContainer from '@/components/layout/SidebarLayoutContainer';
import SliderWithUnit from '@/components/controls/SliderWithUnit';
import _ from '@/common/utils/lodash';
import { getMediaPath } from '@/page-components/body/utils';
import { getCombinedPaths } from '@/common/mixins/communications/communication-helpers';
export default {
  name: 'GeneralSpacingPanel',
  components: { SliderWithUnit, SidebarLayoutContainer },
  data() {
    return {
      activeName: 'spacing',
    };
  },
  computed: {
    global() {
      let setting = this.$store.getters[`site/THEME_GLOBAL`];
      return setting;
    },
    val() {
      return _.merge({}, this.global);
    },
    selectedMedia() {
      let media = this.$store.getters['ui/selectedMedia'];
      return media;
    },
  },
  methods: {
    getValue(path, defaultValue) {
      return _.get(this.val, path, defaultValue);
    },
    getValueInMedia(path, defaultValue, media) {
      let pathWithMedia = getMediaPath(path, media);
      return _.get(this.val, pathWithMedia, defaultValue);
    },
    getValueWithMedia(path, defaultValue) {
      let value = this.getValueInMedia(path, defaultValue, 'desktop');
      if (this.selectedMedia != 'desktop') {
        let mediaValue = this.getValueInMedia(path, {}, this.selectedMedia);
        value = _.merge({}, value, mediaValue);
      }
      return value;
    },
    setValue(relPath, { path, value } = {}) {
      let combinedPaths = getCombinedPaths(relPath, path);
      let obj = {};
      let arg = {};
      _.set(obj, combinedPaths, value);
      arg.changes = obj;
      this.$store.dispatch(`site/SET_THEME_GLOBAL`, arg);
    },
    setValueWithMediaFromChild(basePath, value) {
      let pathWithMedia = getMediaPath(basePath, this.selectedMedia);
      this.setValue(pathWithMedia, value);
    }
  },
};
</script>
