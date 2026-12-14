import _ from '@/common/utils/lodash';
import linkConfig from '../../common/node-structure/props/link-control';
import horizontalAlignConfig from '../../common/node-structure/props/horizontal-align';
import { defaultNodeStructure } from '@/common/node-structure';

let linkCustomValue = {};
let linkDefaultValue = _.merge({}, linkConfig.defaultValue, linkCustomValue);
let horizontalAlignCustomValue = 'center';
let horizontalAlignDefaultValue = horizontalAlignCustomValue
  ? horizontalAlignCustomValue
  : horizontalAlignConfig.defaultValue;

let defaultSocialIcons = [
  'font-awesome/facebook-square',
  'font-awesome/twitter-square',
  'font-awesome/youtube-square',
  'font-awesome/vimeo-square',
];

let socialIconDefault = {
  name: 'font-awesome/facebook-square',
  type: 'svg',
  link: linkDefaultValue,
};

let defaultValue = {
  horizontalAlign: horizontalAlignDefaultValue,
  colorType: 'custom',
};

let defaultLocalProps = {
  icons: [],
};

let dimensionsUnits = [{ label: 'PX', value: 'px' }];

let sizeConfig = {
  min: 0,
  max: 100,
  step: 1,
};
let spaceIconOptions = {
  min: 0,
  max: 50,
  step: 1,
};
let paddingIconOptions = {
  min: 0,
  max: 50,
  step: 1,
};
let typeOptions = [
  { label: 'SVG', value: 'svg' },
  { label: 'Font', value: 'font' },
];

let alignOptions = [
  { label: 'Left', value: 'justify-content-start' },
  { label: 'Center', value: 'justify-content-center' },
  { label: 'Right', value: 'justify-content-end' },
];

export const getDefaultSocialIcons = function() {
  let icons = [];
  for (let i = 0; i < defaultSocialIcons.length; i++) {
    let icon = _.cloneDeep(socialIconDefault);
    icon.name = defaultSocialIcons[i];
    icons.push(icon);
  }
  return icons;
};

let colorTypeOptions = [
  { value: 'official', label: 'Official' },
  { value: 'custom', label: 'Custom' },
];

let objectColorIcons = [
  { name: 'facebook', color: 'rgb(59,89,152)' },
  { name: 'twitter', color: 'rgb(29,161,242)' },
  { name: 'linkedin', color: 'rgb(0,119,181)' },
  { name: 'youtube', color: 'rgb(255,0,0)' },
  { name: 'whatsapp', color: 'rgb(37,211,102)' },
  { name: 'tumblr', color: 'rgb(54,70,93)' },
  { name: 'instagram', color: 'rgb(195,42,163)' },
  { name: 'snapchat', color: 'rgb(255,252,0)' },
  { name: 'pinterest', color: 'rgb(189,8,28)' },
  { name: 'reddit', color: 'rgb(255,69,0)' },
  { name: 'foursquare', color: 'rgb(249,72,119)' },
  { name: 'stumbleupon', color: 'rgb(233,72,38)' },
  { name: 'viadeo', color: 'rgb(240,115,85)' },
  { name: 'deviantart', color: 'rgb(5,204,71)' },
  { name: 'flickr', color: 'rgb(244,0,131)' },
  { name: 'vimeo', color: 'rgb(26,183,234)' },
  { name: 'google', color: 'rgb(219,68,55)' },
  { name: 'medium', color: 'rgb(2,184,117)' },
  { name: 'behance', color: 'rgb(23,105,255)' },
  { name: 'wordpress', color: 'rgb(61,139,187)' },
];

const defaultElement = {
  name: 'hop-social-icons',
  ...defaultNodeStructure({ localProps: { icons: getDefaultSocialIcons() } }),
};

export { defaultElement };

export default {
  socialIconDefault,
  sizeConfig,
  typeOptions,
  alignOptions,
  defaultValue,
  dimensionsUnits,
  colorTypeOptions,
  spaceIconOptions,
  paddingIconOptions,
  objectColorIcons,
  defaultLocalProps,
  defaultElement,
};
