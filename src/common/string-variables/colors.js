import { registerVariables } from '@/common/string-variables/registry';
import store from '@/store/index';
import { THEME_DATA } from '@/store/constants';
import { pipes as colorPipes } from '@/common/helpers/color';
import _ from '@/common/utils/lodash';



registerVariables('theme.colors', colorPipes, () => {
  let variables = {};
  variables[`theme`] = {
    colors: store.getters[`site/${THEME_DATA}`].colors,
  };
  return variables;
});
function getThemeColorId(color) {
  let presetIdRegex = /theme\.colors\.(\d+)/g;
  let presetIdMatch = presetIdRegex.exec(color);
  let presetId = _.get(presetIdMatch, '[1]');
  if (!isNaN(presetId)) {
    return presetId;
  }

  return null;
}

function getThemeColor(colorId, filter) {
  let formattedText = '';
  if (filter) {
    formattedText = '${theme.colors.' + colorId + '|' + filter + '}';
  } else {
    formattedText = '${theme.colors.' + colorId + '}';
  }
  return formattedText;
}

export { getThemeColorId, getThemeColor };
