import FontSelectVirtualCollectionBase from './font-select-virtual-collection-base';

export default class FontSelectVirtualCollectionTopSeparator extends FontSelectVirtualCollectionBase {
  constructor({ separatorText, width, height, x, y }) {
    super({ width, height, x, y });
    this.separatorText = separatorText;
  }
}
