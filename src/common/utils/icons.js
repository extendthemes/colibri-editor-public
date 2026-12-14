import _ from '@/common/utils/lodash';
import changeCase from 'change-case';
import { PACKAGE_WEBSITES } from '@/components/controls/icon-picker/IconPickerConstants';

export const getIconAttribution = iconId => {
  let packageName = getIconLibrary(iconId);
  let packageNameTitleCase = changeCase.titleCase(packageName);
  let packageWebsite = getPackageWebsite(packageName);
  return `<!--Icon by ${packageNameTitleCase} (${packageWebsite})-->`;
};
export const getIconShortcode = name => {
  return `[colibri_svg_icon name=${name}]`;
};
export const getIconData = iconId => {
  if (!_.isString(iconId)) {
    iconId = '';
  }
  let iconData = iconId.split('/');
  let packageName = _.get(iconData, '[0]');
  let iconName = _.get(iconData, '[1]');
  return {
    name: iconName,
    package: packageName,
  };
};

export const getIconLibrary = iconId => {
  return getIconData(iconId).package;
};

export const getIconName = iconId => {
  return getIconData(iconId).name;
};

export const getPackageWebsite = packageName => {
  return _.get(PACKAGE_WEBSITES, packageName, 'Website not found');
};
