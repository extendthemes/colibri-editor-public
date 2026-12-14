import _ from '@/common/utils/lodash';

export const Units = {
  PX: 'px',
  EM: 'em',
  REM: 'rem',
  PERCENT: '%',
};

const mergeMedias = (desktop, mobile, tablet) => {
  return _.merge({}, desktop, {
    media: {
      mobile,
      tablet,
    },
  });
};

export function defaultNodeStructure(
  {
    style = {},
    props = {},
    localProps = {},
    localStyle = {},
    oldStyle = {},
  } = {},
  {
    style: mStyle = {},
    props: mProps = {},
    localProps: mLocalProps = {},
    localStyle: mLocalStyle = {},
    oldStyle: mOldStyle = {},
  } = {},
  {
    style: tStyle = {},
    props: tProps = {},
    localProps: tLocalProps = {},
    localStyle: tLocalStyle = {},
    oldStyle: tOldStyle = {},
  } = {},
) {
  return {
    __nodeDefaultStructure: true,
    style: mergeMedias(style, mStyle, tStyle),
    props: mergeMedias(props, mProps, tProps),
    localProps: mergeMedias(localProps, mLocalProps, tLocalProps),
    localStyle: mergeMedias(localStyle, mLocalStyle, tLocalStyle),
    oldStyle: mergeMedias(oldStyle, mOldStyle, tOldStyle),
  };
}
export { mergeMedias };
