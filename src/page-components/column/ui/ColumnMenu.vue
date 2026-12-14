<script>
import AddColumnMixin from '@/page-components/row/ui/mixins/add-column';
import DataModifiers from '@/common/mixins/data-modifiers';
import BaseSettingsMenu from '@/page-components/base/ui/settings-menu/BaseSettingsMenu';
export default {
  name: 'ColumnMenu',
  extends: BaseSettingsMenu,
  mixins: [AddColumnMixin, DataModifiers],
  computed: {
    extraOptionsListClasses() {
      return ['h-component-menu-options--col'];
    },

    menuStyle() {
      return [
        this.style,
        {
          left: 0,
        },
      ];
    },

    classes() {
      return ['column-menu'];
    },

    mainItem() {
      return {
        icon: 'font-awesome/columns',
        label: 'Select',
      };
    },
  },
  methods: {
    applyOffsets(rect, { overlayDomNode, overlayRect }) {
      rect.top += overlayRect.height;
      rect.bottom = rect.top + overlayRect.height;
      rect.right = rect.left + overlayRect.width;
      rect.x = rect.left;
      return rect;
    },
  },
};
</script>
