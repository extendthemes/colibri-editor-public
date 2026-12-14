import FontSelectVirtualCollectionBase from './font-select-virtual-collection-base';

export default class FontSelectVirtualCollectionLoadedFont extends FontSelectVirtualCollectionBase {
  constructor({
    family,
    category,
    weights,

    width,
    height,
    x,
    y,
  }) {
    super({ width, height, x, y });

    this.family = family;
    this.category = category;
    this.weights = weights;
  }
}
