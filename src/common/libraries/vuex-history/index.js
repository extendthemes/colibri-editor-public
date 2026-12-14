import { assert } from './util.js';
import _ from '@/common/utils/lodash';
import { colibriWorker } from '@/worker';
import { jsondiffpatch } from '@/common/utils/jsondiff';
let Vue;

export default class VuexHistory {
  static install(_Vue) {
    if (Vue && _Vue === Vue) {
      if (process.env.NODE_ENV !== 'production') {
        console.error(
          '[VuexHistory] already installed. Vue.use(VuexHistory) should be called only once.',
        );
      }

      return;
    }

    Vue = _Vue;
  }

  constructor(store, watchStateNames, maxHistoryLength = 20) {
    if (!Vue && typeof window !== 'undefined' && window.Vue) {
      VuexHistory.install(window.Vue);
    }

    if (
      typeof process !== 'undefined' &&
      process.env.NODE_ENV !== 'production'
    ) {
      assert(
        Vue,
        `must call Vue.use(VuexHistory) before creating a \`history\` instance.`,
      );
      assert(
        this instanceof VuexHistory,
        `\`history\` must be called with the new operator.`,
      );
    }

    this._vm = new Vue({
      data: {
        history: [],
        historyIndex: 0,
      },
    });

    Object.defineProperty(this, 'store', { value: store });
    Object.defineProperty(this, 'watchStateNames', { value: watchStateNames });

    this.clearHistory();

    let history = this;
    Object.defineProperty(Vue, '$history', {
      get() {
        return history;
      },
    });

    Object.defineProperty(Vue.prototype, '$history', {
      get() {
        return history;
      },
    });
  }

  patch(patch) {
    if (patch && patch.data) {
      jsondiffpatch.patch(Vue.$app.metas, patch.data.metas);
    }
    if (patch && patch.store) {
      this.store.dispatch('PATCH_STORE', patch.store);
    }
    this.store.dispatch('page/invalidateNodesList');
  }

  get currentState() {
    let state = _.pick(this.store.state, this.allowedStorePaths);
    return {
      store: state,
      data: this.stateData,
    };
  }

  get stateData() {
    return {
      metas: _.get(Vue, '$app.metas', {}),
    };
  }

  get allowedStorePaths() {
    return ['site.theme', 'page', 'sheet'];
  }

  async saveSnapshot(first = false) {
    let { index, length } = await colibriWorker.call(
      'stack.saveSnapshot',
      first,
      this.currentState,
    );
    this._vm.history.length = length;
    this._vm.historyIndex = index;
  }

  async clearHistory() {
    await colibriWorker.call('stack.clearHistory', this.currentState);
  }

  async undo() {
    if (!this.canUndo) {
      return;
    }

    let patch = await colibriWorker.call('stack.undo');
    this.patch(patch);

    try {
      await colibriWorker.call('stack.saveState', this.currentState);
    } catch (e) {}

    this._vm.historyIndex--;
    this.store._vm.$emit('after_history_action');
  }

  async redo() {
    if (!this.canRedo) {
      return;
    }

    let patch = await colibriWorker.call('stack.redo');
    this.patch(patch);

    try {
      await colibriWorker.call('stack.saveState', this.currentState);
    } catch (e) {}

    this._vm.historyIndex++;
    this.store._vm.$emit('after_history_action');
  }

  get canUndo() {
    return this._vm.historyIndex > 0;
  }

  get canRedo() {
    return this._vm.historyIndex < this._vm.history.length - 1;
  }
}
