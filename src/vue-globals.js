import Vue from 'vue';
import { setHoveredNode, setSelectedNode } from '@/page-components/utils';
import store from './store';

class ColibriGlobals {
  setHoveredNode({ id, domNode }) {
    setHoveredNode(store, { id, domNode });
  }

  setSelectedNode({ id, domNode }) {
    setSelectedNode(store, { id, domNode });
  }
}

const globals = new ColibriGlobals();

Object.defineProperty(Vue.prototype, '$colibri', {
  get() {
    return globals;
  },
});
