import { states as allStates } from '@/common/node-structure/states';
import _ from '@/common/utils/lodash';
let walkStyle = function(style, callback) {
  let styleKeys = Object.keys(style || {}).sort(name => {
    return name == 'default' ? -1 : 1;
  });
  styleKeys.forEach(componentName => {
    let medias = style[componentName] || {};
    let mediaKeys = Object.keys(medias).sort(name => {
      return name == 'desktop' ? -1 : 1;
    });
    mediaKeys.forEach(mediaName => {
      let states = medias[mediaName] || {};

      let stateKeys = [];

      allStates.forEach(({ id }) => {
        if (_.has(states, id)) {
          stateKeys.push(id);
        }
      });
      stateKeys.forEach(stateName => {
        callback({
          component: componentName,
          media: mediaName,
          state: stateName,
          style: states[stateName],
        });
      });
    });
  });
};

export default walkStyle;
