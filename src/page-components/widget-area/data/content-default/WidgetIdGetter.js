import WidgetIdGenerator from './WidgetIdGenerator';

export default class WidgetIdGetter {
  static get({ parentId }) {
    let idGenerator = new WidgetIdGenerator({ parentId });
    return idGenerator.get();
  }
}
