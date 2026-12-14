let states = [
  { selector: '', value: '', id: 'normal', label: 'Normal' },
  {
    previewClass: '_h_state_visited',
    previewSelector: '._h_state_visited',
    selector: ':visited',
    value: 'visited',
    id: 'visited',
    label: 'Visited',
  },
  {
    previewClass: '_h_state_hover',
    previewSelector: '._h_state_hover',
    selector: ':hover',
    value: 'hover',
    id: 'hover',
    label: 'Hover',
  },

  {
    previewClass: '_h_state_focus',
    previewSelector: '._h_state_focus',
    selector: ':focus',
    value: 'focus',
    id: 'focus',
    label: 'Focus',
  },

  {
    previewClass: '_h_state_active',
    previewSelector: '._h_state_active',
    selector: ':active',
    value: 'active',
    id: 'active',
    label: 'Active',
  },
  {
    previewClass: '_h_state_disabled',
    previewSelector: '._h_state_disabled',
    selector: '[disabled]',
    value: 'disabled',
    id: 'disabled',
    label: 'Disabled',
  },
  {
    previewClass: '',
    previewSelector: '.current_page_item',
    selector: '.current_page_item',
    value: 'menuButtonActive',
    id: 'menuButtonActive',
    label: 'Active',
  },
  {
    previewClass: '',
    previewSelector: '.h-custom-active-state',
    selector: '.h-custom-active-state',
    value: 'customActive',
    id: 'customActive',
    label: 'Active',
  },
];

import { keyBy } from 'lodash';

let statesById = keyBy(states, 'id');

export { states, statesById };

export default {
  NORMAL: '',
  HOVER: statesById.hover.value,
  FOCUS: statesById.focus.value,
  ACTIVE: statesById.active.value,
};
