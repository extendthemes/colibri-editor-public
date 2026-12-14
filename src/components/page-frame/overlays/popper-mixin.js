import Popper from 'popper.js';
import _ from '@/common/utils/lodash';
let PopperModifiersBase = {
  modifiers: {
    hide: {
      enabled: false,
    },
    preventOverflow: {
      enabled: false,
      padding: 0,
    },
    flip: {
      enabled: false,
    },
  },
};

let PopperModifiers = _.merge({}, PopperModifiersBase, {
  modifiers: {
    offset: {
      offset: '0, -100%',
    },
    setWidth: {
      enabled: true,
      order: 840,
      fn(data) {
        data.offsets.popper.left = data.offsets.reference.left;
        data.offsets.popper.right = data.offsets.reference.right;
        data.offsets.popper.width = data.styles.width = Math.round(
          data.offsets.reference.width,
        );

        data.offsets.popper.top = data.offsets.reference.top;
        data.offsets.popper.bottom = data.offsets.reference.bottom;
        data.offsets.popper.height = data.styles.height = Math.round(
          data.offsets.reference.height,
        );
        return data;
      },
    },
  },
});

let PopperDefaultsForOverlays = {
  placement: 'top-start',
  ...PopperModifiersBase,
};

let PopperDefaults = {
  placement: 'top-start',
  ...PopperModifiers,
};

export { PopperModifiers, PopperDefaults, PopperDefaultsForOverlays };
