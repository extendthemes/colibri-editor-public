import _ from '@/common/utils/lodash';

export const cleanCss = css => {
  css = css.replace(/\._h_state_hover/gi, ':hover');
  css = css.replace(/\._h_state_active/gi, ':active');
  css = css.replace(/\._h_state_disabled/gi, '[disabled]');
  css = css.replace(/\._h_state_visited/gi, ':visited');
  css = css.replace(/\._h_state_focus/gi, ':focus');
  return css;
};

const prefixClasses = classes => {
  let isArray = _.isArray(classes);
  if (!isArray) {
    classes = [].concat(classes.split(/\s+/));
  }

  classes = _.map(classes, className => {
    return 'h-' + className;
  });

  if (!isArray) {
    classes = classes.join(',');
  }

  return classes;
};

const extractPartialFromRuleName = ruleName => {
  let match = ruleName.match(/^(\d+)-/);
  if (!match) {
    match = ruleName.match(/(?:local|dynamic)-(\d+)-/);
  }
  if (match) {
    return match[1];
  }
  return false;
};

const extractDetailsFromRuleName = ruleName => {
  let match = ruleName.match(/(local|dynamic)-(\d+)-([^-]+|$)/);
  let localId, partialId;
  if (match) {
    partialId = match[2];
    localId = match[1] + '-' + match[2] + '-' + match[3];
  }
  return {
    localId,
    partialId,
  };
};
export { prefixClasses, extractPartialFromRuleName, extractDetailsFromRuleName };
