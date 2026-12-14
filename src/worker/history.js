import _ from '@/common/utils/lodash';
import { jsondiffpatch } from '@/common/utils/jsondiff';

class ColibriHistory {
  constructor(maxHistoryLength = 99999) {
    this.maxHistoryLength = maxHistoryLength;
    this.lastState = null;
    this._vm = {
      history: [],
      historyIndex: 0,
    };
  }

  clearHistory(initialState) {
    this._vm.history.length = 0;
    this._vm.historyIndex = -1;
    return this.saveSnapshot(true, initialState);
  }

  saveState(state) {
    this.lastState = state;
  }

  saveSnapshot(first = false, newState) {
    if (first) {
      this.lastState = newState;
    }
    let currentState = this.diffLastState(newState);
    if (first || !_.isEmpty(currentState)) {
      if (this._vm.history.length > this.maxHistoryLength) {
        this._vm.history.shift();
        this._vm.historyIndex = this._vm.history.length - 1;
      }

      this._vm.history.length = this._vm.historyIndex + 1;
      this._vm.history.push(currentState);
      this._vm.historyIndex++;
    }

    return {
      length: this._vm.history.length,
      index: this._vm.historyIndex,
    };
  }

  get allowedStorePaths() {
    return ['site.theme', 'page', 'sheet'];
  }

  diffLastState(newState) {
    let diff = null;
    let oldState = this.lastState;
    if (oldState) {
      this.lastState = newState;
      diff = jsondiffpatch.diff(oldState, this.lastState);
    }

    if (diff && diff.store) {
      diff.store = _.pick(diff.store, this.allowedStorePaths);
      let skip = [
        'page.nodesById',
        'page.hoveredNodeId',
        'page.selectedNodeId',
        'page.activeOverlays',
        'page.hoveredSectionId',
        'page.hoveredColumnId',
        'page.nodesUpdatedTrigger',
      ];

      _.each(skip, path => {
        _.unset(diff.store, path);
      });
    }

    return diff;
  }

  get history() {
    return this._vm.$data.history;
  }

  set history(history) {
    this._vm.$data.history = history;
  }

  get canUndo() {
    return this._vm.historyIndex > 0;
  }

  get canRedo() {
    return this._vm.historyIndex < this._vm.history.length - 1;
  }

  undo() {
    if (!this.canUndo) {
      return;
    }

    let diff = this._vm.history[this._vm.historyIndex];
    let patch = jsondiffpatch.reverse(diff);

    this._vm.historyIndex--;

    return patch;
  }

  redo() {
    if (!this.canRedo) {
      return;
    }

    this._vm.historyIndex++;
    let patch = this._vm.history[this._vm.historyIndex];
    return patch;
  }
}

export { ColibriHistory };
