import _ from '@/common/utils/lodash';
import { getNodeSibling } from '@/common/utils/nodes';
import { DataModifiersMethods } from '@/common/mixins/data-modifiers';

const SectionColors = {
  DARK: '#F5FAFD',
  LIGHT: '',
};

const AddSectionsUtilsMixin = {
  mixins: [DataModifiersMethods],
  methods: {
    __getSectionBg(sectionId) {
      let color, bgType;
      if (sectionId) {
        color = this.getStyle('background.color', false, {
          nodeId: sectionId,
        });
        bgType = this.getStyle('background.type', false, {
          nodeId: sectionId,
        });
      }
      return { color, bgType };
    },

    alternateSectionBg(section) {
      let prevSection = getNodeSibling(section);
      let { color, bgType } = this.__getSectionBg(prevSection.id);

      if (!color && !bgType) {
        let currentBg = this.getStyle(
          'background',
          {},
          {
            nodeId: section.id,
          },
        );
        let shouldChangeColor =
          !_.get(currentBg, 'color', false) && !_.get(currentBg, 'type', false);
        if (shouldChangeColor) {
          this.setStyle('background.color', SectionColors.DARK, {
            nodeId: section.id,
          });
        }
      }
    },
  },
};

export { AddSectionsUtilsMixin, SectionColors };
