import _ from '@/common/utils/lodash';
import { isNotEmptyButCanBeZero } from '@/common/utils';

const defaultValue = {
  top: {
    width: {
      value: '0',
      unit: 'px',
    },
    style: 'none',
    color: '',
    radius: {
      left: {
        value: '',
        unit: 'px',
      },
      right: {
        value: '',
        unit: 'px',
      },
    },
  },
  right: {
    width: {
      value: '0',
      unit: 'px',
    },
    style: 'none',
    color: '',
  },
  bottom: {
    width: {
      value: '0',
      unit: 'px',
    },
    style: 'none',
    color: '',
    radius: {
      left: {
        value: '',
        unit: 'px',
      },
      right: {
        value: '',
        unit: 'px',
      },
    },
  },
  left: {
    width: {
      value: '0',
      unit: 'px',
    },
    style: 'none',
    color: '',
  },
};

const units = [{ label: 'PX', value: 'px' }];
const unitsOptions = {
  px: {
    min: 0,
    max: 1000,
    step: 1,
  },
};
const styles = [
  { label: 'None', value: 'none' },
  { label: 'Solid', value: 'solid' },
  { label: 'Dashed', value: 'dashed' },
  { label: 'Dotted', value: 'dotted' },
  { label: 'Double', value: 'double' },
  { label: 'Groove', value: 'groove' },
  { label: 'Ridge', value: 'ridge' },
  { label: 'Inset', value: 'inset' },
  { label: 'Outset', value: 'outset' },
  { label: 'Hidden', value: 'hidden' },
];

let border = {
  name: 'border',
  parser(value) {
    let border = _.merge({}, defaultValue, value);

    let props = {};
    for (let side in border) {
      if (side.match(/^_/)) {
        continue;
      }
      let borderSide = border[side];
      for (let prop of ['width', 'color', 'style', 'radius']) {
        let value = borderSide[prop];
        if (value) {
          if (prop == 'radius') {
            for (let radiusSide in value) {
              if (
                isNotEmptyButCanBeZero(value[radiusSide].value) &&
                isNotEmptyButCanBeZero(value[radiusSide].unit)
              ) {
                let radiusValue = `${value[radiusSide].value}${
                  value[radiusSide].unit
                }`;
                props[
                  'border-' + side + '-' + radiusSide + '-' + prop
                ] = radiusValue;
              }
            }
          } else {
            let val = value;
            if (_.isObject(value)) {
              if (
                isNotEmptyButCanBeZero(value.unit) &&
                isNotEmptyButCanBeZero(value.value)
              ) {
                val = value.value + value.unit;
                props['border-' + side + '-' + prop] = val;
              }
            } else {
              props['border-' + side + '-' + prop] = value;
            }
          }
        }
      }
    }
    return props;
  },
  units,
  styles,
  default: defaultValue,
  unitsOptions,
};

export default border;
