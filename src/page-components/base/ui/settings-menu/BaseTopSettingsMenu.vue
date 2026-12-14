<script>
import SettingsDropdown from '@/page-components/base/ui/settings-menu/SettingsDropdown';
import AddColumnMixin from '@/page-components/row/ui/mixins/add-column';
import _ from '@/common/utils/lodash';
import DataModifiers from '@/common/mixins/data-modifiers';
import BaseSettingsMenu from '@/page-components/base/ui/settings-menu/BaseSettingsMenu';

export default {
  name: 'BaseTopSettingsMenu',
  components: { SettingsDropdown },
  extends: BaseSettingsMenu,
  mixins: [DataModifiers, AddColumnMixin],
  data() {
    return {
      position: 'top',
    };
  },

  computed: {
    baseOptionsListClasses() {
      let cls = [
        'h-component-menu-options--row',
        'h-component-menu-options--row-' + this.position,
      ];
      if (this.selected) {
        cls.push('selected');
      }
      return ['h-component-menu-options'].concat(cls);
    },

    classes() {
      return ['row-menu', 'row-menu-' + this.position];
    },
    items() {
      return {
        before: {
          icon: 'font-awesome/arrows-alt',
          classes: ['h-ui-menu-drag-handler'],
        },
        main: {
          icon: 'font-awesome/bars',
        },
        after: {
          icon: 'font-awesome/minus',
          action: this.remove,
        },
      };
    },
  },

  methods: {
    applyOffsets(rect, { overlayDomNode, overlayRect }) {
      if (overlayDomNode) {
        let rowMenu = overlayDomNode.querySelector(
          '.h-component-menu-options--row',
        );

        if (rect.top <= 0) {
          rect.top = rect.bottom + overlayRect.height - 2;
          rect.y = rect.top;
          rect.bottom = rect.top + rect.height;
          if (rowMenu) {
            rowMenu.classList.remove('h-component-menu-options--row-top');
            rowMenu.classList.add('h-component-menu-options--row-bottom');
          }
        } else {
          if (rowMenu) {
            rowMenu.classList.remove('h-component-menu-options--row-bottom');
            rowMenu.classList.add('h-component-menu-options--row-top');
          }
        }

        rect.left = rect.left + (rect.width - overlayRect.width) / 2;
        rect.x = rect.left;
      }

      return rect;
    },
    getLayoutType() {
      let equalWidth = this.component.getProp('layout.equalWidth');
      if (equalWidth) {
        return 'grid';
      } else {
        return 'columns';
      }
    },

    onDelete() {
      this.remove();
    },

    remove() {
      this.component.delete();
    },

    doAction(option) {
      option.action();
    },
  },
};
</script>
