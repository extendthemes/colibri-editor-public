<template>
  <div>
    <el-collapse
      v-model="activeName"
      :accordion="true">
      <el-collapse-item
        title="Widget Area Properties"
        name="widgetAreaProperties">


        <el-button @click="manageWidgets()">Manage Widgets</el-button>
      </el-collapse-item>
    </el-collapse>

  </div>
</template>
<script>
import ContentBasePanel from '@/components/sidebar/panels/ContentBasePanel';
import configWidgetArea from '../index';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import SelectControlOld from '@/components/controls/SelectOld';
import { WIDGETS_LABEL } from '@/page-components/widget-area/constants';
import { selectWidgetMixin } from '@/page-components/widget-area/mixins';
export default {
  name: 'WidgetAreaContent',
  components: { SelectControlOld, SidebarLayoutControl },
  extends: ContentBasePanel,
  mixins: [selectWidgetMixin],
  data() {
    return {
      configWidgetArea,
      activeName_: 'widgetAreaProperties',
    };
  },
  computed: {
    renderedWidgetList() {
      return _.map(this.model.children, item => {
        return {
          value: item.name,
          label: WIDGETS_LABEL[item.name],
        };
      });
    },
  },
  methods: {
    manageWidgets() {
      let id = this.getLocalProp('widgetAreaId');

      this.$wp.customizerFocusEntity(
        this.$store,
        'section',
        'sidebar-widgets-colibri-' + id,
      )
        .then(section => {
          section.controls().forEach(function(control) {
            control.activate();
          });
        })
        .catch(() => {
          top.jQuery('#accordion-panel-widgets >').click();
        });
    },
  },
};
</script>
