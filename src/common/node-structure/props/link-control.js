import { withProMoreOptions } from '@/common/utils';
import store from '@/store';
import { ELEMENTS } from '@/page-components/components-list';
import { getNodeUuid } from '@/common/utils/uuid';

let urlPrefix = '';

let linkOpenOptions = [
  { label: 'Same window', value: 'sameWindow' },
  { label: 'New window', value: 'newWindow' },
];

let lightboxMediaValues = {
  AUTO: '',
  IFRAME: 'iframe',
  IMAGE: 'image',
  VIDEO: 'video',
};

let lightboxMediaOptions = [
  { label: 'Auto', value: lightboxMediaValues.AUTO },
  { label: 'Iframe', value: lightboxMediaValues.IFRAME },
  { label: 'Image', value: lightboxMediaValues.IMAGE },
  { label: 'Video', value: lightboxMediaValues.VIDEO },
];

let lightboxMedia = {
  values: lightboxMediaValues,
  options: lightboxMediaOptions,
};

let defaultValue = {
  value: '',
  typeOpenLink: 'sameWindow',
  lightboxGroup: undefined,
  noFollow: false,
  lightboxMedia: lightboxMediaValues.AUTO,
};

linkOpenOptions = withProMoreOptions(linkOpenOptions);
function getSectionId(allNodes, model) {
  let sections = [ELEMENTS.SECTION, ELEMENTS.HERO, ELEMENTS.NAVIGATION];
  if (!model) {
    return null;
  }
  if (sections.includes(model.name)) {
    return model.id;
  }
  let parentModel = _.get(allNodes, model.parentId);
  return getSectionId(allNodes, parentModel);
}
function getLightboxMediaValue(value) {
  switch (value) {
    case lightboxMediaValues.AUTO:
    case lightboxMediaValues.VIDEO:
      return null;
    default:
      return value;
  }
}
function getLightboxGroupName(model) {
  if (!model) {
    return null;
  }
  let allNodes = store.getters['page/allNodesById'];
  let sectionId = getSectionId(allNodes, model);
  if (!sectionId) {
    return null;
  }

  let uuid = getNodeUuid(sectionId);
  return `section-group-${uuid}`;
}
let getLinkAttributes = function(linkObject) {
  let linkAttributes = {
    href: null,
    target: null,
    rel: null,
    'data-colibri-component': null,
  };
  if (linkObject) {
    linkAttributes.href = linkObject.value;
    if (linkObject.typeOpenLink === 'sameWindow') {
      linkAttributes.target = null;
    }
    if (linkObject.typeOpenLink === 'newWindow') {
      linkAttributes.target = '_blank';
    }
    if (linkObject.noFollow) {
      linkAttributes.rel = 'nofollow';
    }
  }

  return linkAttributes;
};

let targetAttributeToOption = attribute => {
  switch (attribute) {
    case '_blank':
      return 'newWindow';
    case 'sameWindow':
      return null;
    default:
      return undefined;
  }
};
let hrefIsNotEmpty = function(href) {
  return href && href.trim() !== urlPrefix;
};
export { getLinkAttributes, getLightboxGroupName, hrefIsNotEmpty };
export default {
  defaultValue,
  linkOpenOptions,
  urlPrefix,
  getLinkAttributes,
  getLightboxGroupName,
  targetAttributeToOption,
  lightboxMedia,
};
