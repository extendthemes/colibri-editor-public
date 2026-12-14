import { normalizeStyle, walkStyle } from '@/common/node-structure/utils';
import { ELEMENTS } from '@/page-components/components-list';

const setNewValue = ({ style, path, value }) => {
  let oldValue = _.get(style, path, null);
  if (oldValue == null) {
    _.set(style, path, value);
  } else {
    _.defaultsDeep(oldValue, value);
  }
};
const toMove = [
  {
    source: { path: 'color' },
    destination: { path: 'typography.color' },
  },
  {
    source: {
      path: 'typography',
      ignore: ['holders'],
      move({ style, destinationPath, move }, context) {
        let { state } = context;
        if (state !== 'normal') {
          let allowedKeys = ['color', 'textAlign'];
          let keys = _.intersection(_.keys(move), allowedKeys);
          _.each(keys, keyName => {

            let keyPath = destinationPath + '.' + keyName;
            setNewValue({ style, path: keyPath, value: move[keyName] });
          });
          return;
        }

        setNewValue({ style, path: destinationPath, value: move });
      },
    },
    destination: { path: 'typography.holders.p' },
  },
];

const migrate = sheetRule => {
  if (sheetRule.type != ELEMENTS.TEXT) {
    return sheetRule;
  }
  let normalized = normalizeStyle(sheetRule.style, {
    skipEmpty: true,
    skipClone: true,
  });


  walkStyle(normalized, context => {
    let { component, media, state, style } = context;
    _.each(toMove, item => {

      let sourcePath = _.get(item, 'source.path');
      let sourceIgnore = _.get(item, 'source.ignore', []);

      let sourceMove = _.get(
        item,
        'source.move',
        ({ style, destinationPath, move }, context) => {
          setNewValue({ style, path: destinationPath, value: move });
        },
      );

      let sourceFilter = _.get(item, 'source.filter', style => {
        return _.omit(style, sourceIgnore);
      });

      let destinationPath = _.get(item, 'destination.path');

      let old = _.get(style, sourcePath, null);
      if (old !== null) {
        let move = sourceFilter(old);
        sourceMove({ style, destinationPath, move }, context);

        let toRemove = _.difference(_.keys(old), sourceIgnore);

        _.each(toRemove, path => {
          let propPath = sourcePath + '.' + path;
          _.unset(style, propPath);
        });

      }
    });
  });


  return sheetRule;
};
export default {
  migrate,
  name: 'move-text-typography',
};
