import FontSelectVirtualCollectionBase from './font-select-virtual-collection-base';

export default class FontSelectVirtualCollectionWebFont extends FontSelectVirtualCollectionBase {
  constructor({
    family,
    category,
    subsets,
    variants,

    webFontIndex,
    type,

    width,
    height,
    x,
    y,
  }) {
    super({ width, height, x, y });

    this.family = family;
    this.category = category;
    this.subsets = subsets;
    this.variants = variants;

    this.webFontIndex = webFontIndex;
    this.type = type;
  }
}
