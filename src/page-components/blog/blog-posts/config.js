import { defaultItemSlots } from '@/page-components/blog/loop/data/defaults';
import _ from '@/common/utils/lodash';

let metaDataListOptions = [
  { value: 'author', label: 'Author' },
  { value: 'date', label: 'Date' },
  { value: 'time', label: 'Time' },
  { value: 'comments', label: 'Comments' },
];

let postsPerRow = [
  { value: 12, label: '1' },
  { value: 6, label: '2' },
  { value: 4, label: '3' },
  { value: 3, label: '4' },
  { value: 2, label: '6' },
];

let postsPerRowTablet = [
  { value: 12, label: '1' },
  { value: 6, label: '2' },
  { value: 4, label: '3' },
];

let headingOptions = [
  { value: 'h1', label: 'H1' },
  { value: 'h2', label: 'H2' },
  { value: 'h3', label: 'H3' },
  { value: 'h4', label: 'H4' },
  { value: 'h5', label: 'H5' },
  { value: 'h6', label: 'H6' },
];

let iconSizeOptions = {
  min: 0,
  max: 50,
  step: 1,
};
let spaceBetweenButtonsOptions = {
  min: 0,
  max: 50,
  step: 1,
};

let stateTypeOptions = [
  { label: 'Normal', value: '' },
  { label: 'Hover', value: 'hover' },
  { label: 'Active', value: 'active' },
];

let orderByOptions = [
  { label: 'Date', value: 'date' },
  { label: 'Title', value: 'title' },
];

let orderTypeOptions = [
  { label: 'Ascending', value: 'ASC' },
  { label: 'Descending', value: 'DESC' },
];
let dimensionsUnits = [{ label: 'PX', value: 'px' }];

let horizontalAlignOptions = [
  {
    label: 'Left',
    value: 'text-left',
    iconPath: 'font-awesome/align-left',
  },
  {
    label: 'Center',
    value: 'text-center',
    iconPath: 'font-awesome/align-center',
  },
  {
    label: 'Right',
    value: 'text-right',
    iconPath: 'font-awesome/align-right',
  },
];

const defaultContent = {
  name: 'hop-blog-list',
  ...defaultItemSlots,
};

export default {
  metaDataListOptions,
  postsPerRow,
  headingOptions,
  iconSizeOptions,
  dimensionsUnits,
  spaceBetweenButtonsOptions,
  stateTypeOptions,
  orderByOptions,
  orderTypeOptions,
  horizontalAlignOptions,
  postsPerRowTablet,
  defaultContent,
};
