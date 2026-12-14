<template>
  <div class="wp-colibri-panel-container">
    <sidebar-layout-container top-spacing="none">
      <el-collapse
        :accordion="true"
        v-model="activeName">
        <el-collapse-item
          title="Effects"
          name="effects">
          <slider-with-unit
            :value="getValue('transition.duration', {})"
            :min="0"
            :max="5"
            :step="0.1"
            :unit-options="[{ label: 's', value: 's' }]"
            :layout-config="{last:{controlSpacing:'none'}}"
            label="Transition duration"
            @change="setValue('transition.duration', $event)"/>
        </el-collapse-item>
      </el-collapse>
    </sidebar-layout-container>
  </div>
</template>
<script>
import SidebarLayoutContainer from '@/components/layout/SidebarLayoutContainer';
import SliderWithUnit from '@/components/controls/SliderWithUnit';
import _ from '@/common/utils/lodash';
import { getCombinedPaths } from '@/common/mixins/communications/communication-helpers';

export default {
  name: 'GeneralEffectsPanel',
  components: { SliderWithUnit, SidebarLayoutContainer },
  data() {
    return {
      activeName: 'effects',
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
  },
  methods: {
    getValue(path, defaultValue) {
      return _.get(this.val, path, defaultValue);
    },
    setValue(relPath, { path, value } = {}) {
      let obj = {};
      let arg = {};

      let combinedPaths = getCombinedPaths(relPath, path);
      _.set(obj, combinedPaths, value);
      arg.changes = obj;
      this.$store.dispatch(`site/SET_THEME_GLOBAL`, arg);
    },
  },
};
</script>
