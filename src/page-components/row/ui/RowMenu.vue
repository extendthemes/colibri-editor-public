<script>
import _ from '@/common/utils/lodash';
import BaseTopSettingsMenu from '@/page-components/base/ui/settings-menu/BaseTopSettingsMenu';

export default {
  name: 'RowMenu',
  extends: BaseTopSettingsMenu,
  computed: {
    items() {
      return {
        before: {
          label: 'Add column',
          icon: 'font-awesome/plus',
          action: this.onAddColumn,
        },
        main: this.mainItem,
        after: {
          label: 'Delete row',
          icon: 'font-awesome/minus',
          action: this.onRowDeleted,
        },
      };
    },

    classes() {
      return ['row-menu', 'row-menu-' + this.position];
    },

    mainItem() {
      return {
        icon: 'font-awesome/bars',
      };
    },
  },

  mounted() {},
  methods: {
    getLayoutType() {
      let equalWidth = this.component.getProp('layout.equalWidth');
      if (equalWidth) {
        return 'grid';
      } else {
        return 'columns';
      }
    },
    onAddColumn() {
      let model = this.component.model;
      let modelId = _.get(model, 'id');
      let element = this.getColumnElement(model, this.getLayoutType());

      this.$store.dispatch('page/ADD_NODE', {
        element,
        parentId: modelId,
      });
    },
    onRowDeleted() {
      this.remove();
    },
    itemClasses(cls) {
      let classes = ['h-component-menu-option'].concat(cls);
      return classes;
    },

    remove() {
      let rowChildren = this.component.parentModel.children || [];
      if (
        rowChildren.length == 1 &&
        rowChildren.indexOf(this.component.model) != -1
      ) {
        this.component.delete(this.component.model.parentId);
      } else {
        this.component.delete();
      }
    },

    doAction(option) {
      option.action();
    },
  },
};
</script>

<style lang="scss" scoped>
</style>
