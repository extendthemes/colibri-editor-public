import _ from '@/common/utils/lodash';
import ColibriEvent from '@/common/service/event-bus/colibri-event';
const isMac = () => {
  return navigator.platform.toUpperCase().indexOf('MAC') >= 0;
};
import { ELEMENTS } from '@/page-components/components-list';
import Vue from 'vue';

function getKeyCustomHandler(eventName, componentName) {
  return {
    [eventName]: {
      [componentName]: {
        handler(modelId) {
          Vue.$eventBus.$emit(modelId, new ColibriEvent('keyPress', eventName));
        },
      },
    },
  };
}
function getComponentKeyCustomHandlers(componentName, events) {
  return events.reduce((accumulator, event) => {
    return _.merge(accumulator, getKeyCustomHandler(event, componentName));
  }, {});
}
let customHandlers = _.merge(
  {},
  getComponentKeyCustomHandlers(ELEMENTS.MULTIPLE_IMAGE, [
    'del',
    'up',
    'down',
    'left',
    'right',
  ]),
);

let winKeys = {
  undo: ['ctrl', 'z'],
  redo: ['ctrl', 'y'],
};

let macKeys = {
  'undo-osx': ['meta', 'z'],
  'redo-osx': ['meta', 'y'],
};

const ShortkeysMixin = {
  computed: {
    shortkeys() {
      let keys = {
        del: ['del'],
        up: ['arrowup'],
        down: ['arrowdown'],
        left: ['arrowleft'],
        right: ['arrowright'],
      };
      if (isMac()) {
        keys = { ...keys, ...macKeys };
      } else {
        keys = { ...keys, ...winKeys };
      }
      return keys;
    },
  },
  methods: {
    baseHandler(event, normalBehaviourCallback) {
      let selectedModel = this.$store.getters['page/selectedNodeModel'];
      let selectedModelId = _.get(selectedModel, 'id');
      let modelName = _.get(selectedModel, 'name');
      if (selectedModelId) {
        let customBehaviour = _.get(customHandlers, `${event}.${modelName}`);
        if (customBehaviour) {
          customBehaviour.handler(selectedModelId);
        } else {
          if (normalBehaviourCallback) {
            normalBehaviourCallback(selectedModel);
          }
        }
      }
    },
    shortkeysHandlers(event) {
      switch (event.srcKey) {
        case 'del':
          this.baseHandler('del', model => {
            let modelId = _.get(model, 'id');
            if (modelId) {
              this.$store.dispatch('page/DELETE_NODE', { id: modelId });
            }
          });
          break;
        case 'up':
          this.baseHandler('up');
          break;
        case 'down':
          this.baseHandler('down');
          break;
        case 'left':
          this.baseHandler('left');
          break;
        case 'right':
          this.baseHandler('right');
          break;
        case 'undo':
        case 'undo-osx':
          this.$history.undo();
          break;

        case 'redo':
        case 'redo-osx':
          this.$history.redo();
          break;
      }
    },
  },
};

export { ShortkeysMixin };
