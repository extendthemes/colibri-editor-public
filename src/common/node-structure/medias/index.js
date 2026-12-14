import _ from '@/common/utils/lodash';

let medias = [
  {
    id: 'desktop',
    label: 'desktop',
    icon: 'desktop_windows',
    show: true,
    main: true,
    gridPrefix: 'lg',
  },
  {
    id: 'tablet',
    label: 'tablet',
    icon: 'tablet_android',
    show: false,
    width: 1024,
    gridPrefix: 'md',
    query: '@media (min-width: 768px) and (max-width: 1023px)',
  },
  {
    id: 'mobile',
    label: 'mobile',
    icon: 'phone_android',
    show: false,
    width: 480,
    query: '@media (max-width: 767px)',
  },
];

import { keyBy } from 'lodash';
let mediasById = keyBy(medias, 'id');

const prefixMediaClasses = (valuesByMedia, name, templateFct = false) => {
  let classes = [];
  _.each(valuesByMedia, (value, media) => {
    if (!templateFct) {
      let isEmptyString = _.isString(value) && value.length === 0;
      if (isEmptyString || !_.isNumber(value)) {
        return;
      }
    }

    let prefix = _.get(mediasById[media], 'gridPrefix', false);
    classes.push(
      templateFct
        ? templateFct(value, prefix, name)
        : `${name}${prefix ? `-${prefix}` : ''}-${value}`,
    );
  });

  return classes;
};

export { medias, mediasById, prefixMediaClasses };
