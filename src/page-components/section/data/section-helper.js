import getSlug from 'speakingurl';
import _ from '@/common/utils/lodash';
import { getUniqueSlug } from '@/common/utils';
const SectionHelper = {
  getUniqueSlug,
  generateSectionNameAndId(section = {}) {
    let defaultSectionData = {
      category: 'custom',
    };
    let mergedSection = _.merge({}, defaultSectionData, section);
    let slugBase = mergedSection.sectionBaseId
      ? mergedSection.sectionBaseId
      : mergedSection.category;
    let slug = getSlug(slugBase);
    slug = SectionHelper.getUniqueSlug(slug);
    let id = slug;
    let name = id
      .split('-')
      .join(' ')
      .replace(/\b\w/g, l => l.toUpperCase());
    name = _.upperFirst(name);
    return { name, id };
  },

  getNewSectionLocalProps(section) {
    let { name, id } = SectionHelper.generateSectionNameAndId(section);
    return {
      anchor: false,
      name,
      attrs: {
        id,
      },
    };
  },
};

export default SectionHelper;
