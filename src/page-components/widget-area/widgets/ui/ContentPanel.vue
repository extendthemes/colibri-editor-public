<template>
  <div>
    <el-collapse
      v-model="activeName"
      :accordion="true">
      <el-collapse-item
        title="Widget Properties"
        name="widgetProperties">
        <el-button @click="manageWidget()">Manage Widget</el-button>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>

<script>
import ContentBasePanel from '@/components/sidebar/panels/ContentBasePanel';
import Note from '@/page-components/spacer/control/Note';

export default {
  name: 'Content',
  components: { Note },
  extends: ContentBasePanel,
  data() {
    return {
      activeName_: 'widgetProperties',
    };
  },
  methods: {
    manageWidget() {
      let id = this.getLocalProp('widgetAreaId', '', {
        nodeId: this.model.parentId,
      });
      this.$wp.customizerFocusEntity(
        this.$store,
        'section',
        'sidebar-widgets-colibri-' + id,
      )
        .then(section => {
          let control = wp.customize.Widgets.getWidgetFormControlForWidget(
            this.getLocalProp('widgetId'),
          );

          if (control) {
            control.focus();
          }
        })
        .catch(() => {
          top.jQuery('#accordion-panel-widgets >').click();
        });
    },
  },
};
</script>

<style scoped>
</style>
