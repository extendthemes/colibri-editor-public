<script>
import BasePanel from '@/components/sidebar/panels/BasePanel';
import { menuItems as panelsMenuItems } from '@/store/constants';
import { UseDefaultSettingsMixin } from '@/common/mixins/use-default-path-modifiers';
import _ from '@/common/utils/lodash';

export default {
  name: 'BasicStyleBasePanel',
  extends: BasePanel,
  mixins: [UseDefaultSettingsMixin],
  data() {
    return {
      activeName_: '',
      panelTabType: 'style',
    };
  },
  computed: {
    initalActiveName() {
      return '';
    },
    storeActiveName() {
      let sidebarMenuOptions = this.$store.getters['ui/sidebarMenuOptions'];
      let panelType = panelsMenuItems.optionsMenu;
      let data = _.get(sidebarMenuOptions, panelType, {});
      if (!data) {
        data = {};
      }
      let { section, modified, modelId, tab } = data;

      if (!section || modelId !== this.modelId || this.panelTabType !== tab) {
        return null;
      }
      return { name: section, modified };
    },
    activeName: {
      set(value) {
        this.activeName_ = value;
      },
      get() {
        let active = this.activeName_
          ? this.activeName_
          : this.initalActiveName;
        if (!active) {
          try {
            active = this.$el.__vue__.$slots.default[0].componentInstance.$props
              .name;
          } catch (e) {}
        }
        return active;
      },
    },
  },
  watch: {
    storeActiveName: {
      immediate: true,
      handler(newData, oldData) {
        let oldModified = _.get(oldData, 'modified');
        let newName = _.get(newData, 'name');
        let newModified = _.get(newData, 'modified');
        if (newName && oldModified !== newModified) {
          this.activeName_ = newName;
          let options = {
            tab: this.panelTabType,
          };
          this.$store.dispatch('ui/openSidebarMenuItem', {
            name: panelsMenuItems.optionsMenu,
            options,
          });
        }
      },
    },
  },
};
</script>
