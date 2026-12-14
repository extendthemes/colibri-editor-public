import _ from '@/common/utils/lodash';
import store from '@/store';

import {
  ADD_API_KEYS,
  ADD_CUSTOMIZER_SESSION_WEB_FONTS,
  ADD_FONT,
  ADD_PREVIEW_SESSION_WEB_FONTS,
  ADD_SVG_ICON,
  API_KEYS,
  CREATE_THEME_LOCATION,
  CUSTOMIZER_SESSION_WEB_FONTS,
  FONT_ICONS_CONFIG,
  FONTS_IN_USE,
  FONTS_IN_USE_BY_VALUE,
  PREVIEW_SESSION_WEB_FONTS,
  REPLACE_THEME_COLORS,
  SVG_ICON,
  THEME_COLOR_PALETTES,
  THEME_COLORS,
  THEME_DATA,
  THEME_TYPOGRAPHY,
  UPDATE_THEME_COLOR,
  THEME_LOCATIONS,
  THEME_COLORS_ARRAY,
  WIDGET_AREAS,
  BASE_COLORS_IDS,
} from '../constants';
import { isMenu } from '@/page-components/menu/index';
import { typographyDefaults } from '@/page-components/body/typography';
import Vue from 'vue';
import { getNodeMeta } from '@/common/node-structure/structure';
import { ColibriOptionsIds } from '@/apps/config';
import multilanguageConfig from '@/components/sidebar/panels/multilanguage/config';
import { desktopTemplateDefaults } from '@/components/sidebar/panels/templates/defaults';
import { getMonochromaticColors } from '@/common/helpers/color';

const convertFontsObjectsToArray = function(fonts) {
  let fontsArray = [];
  for (let key in fonts) {
    fontsArray.push({
      ...fonts[key],
      family: key,
    });
  }
  return fontsArray;
};

var fontTypes = {
  google: {
    label: 'Google Fonts',
  },
  native: {
    label: 'Native Fonts',
  },
  usedFonts: {
    label: 'Used Fonts',
  },
};

var weights = [
  '300',
  '300italic',
  '400',
  '400italic',
  '500',
  '500italic',
  '600',
  '600italic',
  '700',
  '700italic',
  '800',
  '800italic',
  '900',
  '900italic',
];

let colors = {
  [BASE_COLORS_IDS.FIRST]: '#03a9f4',
  [BASE_COLORS_IDS.SECOND]: '#f79007',
  [BASE_COLORS_IDS.THIRD]: '#00bf87',
  [BASE_COLORS_IDS.FOURTH]: '#6632ff',
  [BASE_COLORS_IDS.FIFTH]: '#FFFFFF',
  [BASE_COLORS_IDS.SIXTH]: '#17252a',
};

let colorPalettes = [
  {
    label: 'Colibri',
    colors: ['#03a9f4', '#f79007', '#00bf87', '#6632ff', '#FFFFFF', '#000000'],
  },
  {
    label: 'Vibrant & Elegant',
    colors: ['#303e7a', '#f7e597', '#f66161', '#9ec9e2', '#f6f8fa', '#202a54'],
  },
  {
    label: 'XPR | Glaucous & Coquelicot',
    colors: ['#e93f0c', '#eec00d', '#09a4cf', '#b5d6d1', ' #eff9eb', '#5577ad'],
  },
  {
    label: 'XPR | Fruits & Jellies',
    colors: ['#5ad100', '#00b0f4', '#5ecce3', '#ffb500', '#eff9eb', '#17252a'],
  },
  {
    label: 'XPR-2',
    colors: ['#ff8900', '#0090b7', '#b4b4b4', '#e6e6e6', '#f6f8fa', '#3a3a3a'],
  },
  {
    label: 'XPR-3',
    colors: ['#7a9200', '#c80045', '#f86e00', '#ffc200', '#f6f8fa', '#470037'],
  },
  {
    label: 'XPR-6',
    colors: ['#030c49', '#ff0000', '#bfeaee', '#ffb500', '#e2ebe7', '#17252a'],
  },
  {
    label: 'XPR-1',
    colors: ['#9900ff', '#ed00a6', '#acff00', '#f3a200', '#d7e4e4', '#429dff'],
  },
  {
    label: 'XPR-3',
    colors: ['#1f2b57', '#99bbe3', '#467cc6', '#e16242', '#e7f0f9', '#470037'],
  },
  {
    label: 'XPR-4',
    colors: ['#ed3b38', '#f2fac8', '#d0ee39', '#deebab', '#eef0e7', '#17252a'],
  },
  {
    label: 'XPR-5',
    colors: ['#00c096', '#00e799', '#33f785', '#98ff81', '#f2fcf7', '#17252a'],
  },
  {
    label: 'XPR-6',
    colors: ['#141e70', '#274cc4', '#45a8ff', '#5ef7ff', '#ecf6ff', '#1b2e4d'],
  },
];

let icons = {
  'brandico/facebook':
    '<svg version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" id="facebook" viewBox="0 0 486.037 1007"><path d="M124 1005V536H0V367h124V223C124 110 197 5 366 5c68 0 119 7 119 7l-4 158s-52-1-108-1c-61 0-71 28-71 75v123h183l-8 169H302v469H123"/></svg>',
  'font-awesome/star':
    '<svg version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" id="star" viewBox="0 0 1664 1896.0833"><path d="M1664 647q0 22-26 48l-363 354 86 500q1 7 1 20 0 21-10.5 35.5T1321 1619q-19 0-40-12l-449-236-449 236q-22 12-40 12-21 0-31.5-14.5T301 1569q0-6 2-20l86-500L25 695Q0 668 0 647q0-37 56-46l502-73L783 73q19-41 49-41t49 41l225 455 502 73q56 9 56 46z"/></svg>',
  'font-awesome/facebook-square':
    '<svg version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" id="facebook-square" viewBox="0 0 1536 1896.0833"><path d="M1248 128q119 0 203.5 84.5T1536 416v960q0 119-84.5 203.5T1248 1664h-188v-595h199l30-232h-229V689q0-56 23.5-84t91.5-28l122-1V369q-63-9-178-9-136 0-217.5 80T820 666v171H620v232h200v595H288q-119 0-203.5-84.5T0 1376V416q0-119 84.5-203.5T288 128h960z"/></svg>',
  'font-awesome/twitter-square':
    '<svg version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" id="twitter-square" viewBox="0 0 1536 1896.0833"><path d="M1280 610q-56 25-121 34 68-40 93-117-65 38-134 51-61-66-153-66-87 0-148.5 61.5T755 722q0 29 5 48-129-7-242-65T326 550q-29 50-29 106 0 114 91 175-47-1-100-26v2q0 75 50 133.5t123 72.5q-29 8-51 8-13 0-39-4 21 63 74.5 104t121.5 42q-116 90-261 90-26 0-50-3 148 94 322 94 112 0 210-35.5t168-95 120.5-137 75-162T1176 746q0-18-1-27 63-45 105-109zm256-194v960q0 119-84.5 203.5T1248 1664H288q-119 0-203.5-84.5T0 1376V416q0-119 84.5-203.5T288 128h960q119 0 203.5 84.5T1536 416z"/></svg>',
  'font-awesome/youtube-square':
    '<svg version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" id="youtube-square" viewBox="0 0 1536 1896.0833"><path d="M919 1303v-157q0-50-29-50-17 0-33 16v224q16 16 33 16 29 0 29-49zm184-122h66v-34q0-51-33-51t-33 51v34zM532 915v70h-80v423h-74V985h-78v-70h232zm201 126v367h-67v-40q-39 45-76 45-33 0-42-28-6-17-6-54v-290h66v270q0 24 1 26 1 15 15 15 20 0 42-31v-280h67zm252 111v146q0 52-7 73-12 42-53 42-35 0-68-41v36h-67V915h67v161q32-40 68-40 41 0 53 42 7 21 7 74zm251 129v9q0 29-2 43-3 22-15 40-27 40-80 40-52 0-81-38-21-27-21-86v-129q0-59 20-86 29-38 80-38t78 38q21 29 21 86v76h-133v65q0 51 34 51 24 0 30-26 0-1 .5-7t.5-16.5V1281h68zM785 457v156q0 51-32 51t-32-51V457q0-52 32-52t32 52zm533 713q0-177-19-260-10-44-43-73.5t-76-34.5q-136-15-412-15-275 0-411 15-44 5-76.5 34.5T238 910q-20 87-20 260 0 176 20 260 10 43 42.5 73t75.5 35q137 15 412 15t412-15q43-5 75.5-35t42.5-73q20-84 20-260zM563 519l90-296h-75l-51 195-53-195h-78q7 23 23 69l24 69q35 103 46 158v201h74V519zm289 81V470q0-58-21-87-29-38-78-38-51 0-78 38-21 29-21 87v130q0 58 21 87 27 38 78 38 49 0 78-38 21-27 21-87zm181 120h67V350h-67v283q-22 31-42 31-15 0-16-16-1-2-1-26V350h-67v293q0 37 6 55 11 27 43 27 36 0 77-45v40zm503-304v960q0 119-84.5 203.5T1248 1664H288q-119 0-203.5-84.5T0 1376V416q0-119 84.5-203.5T288 128h960q119 0 203.5 84.5T1536 416z"/></svg>',
  'font-awesome/vimeo-square':
    '<svg version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" id="vimeo-square" viewBox="0 0 1536 1896.0833"><path d="M1292 638q10-216-161-222-231-8-312 261 44-19 82-19 85 0 74 96-4 57-74 167t-105 110q-43 0-82-169-13-54-45-255-30-189-160-177-59 7-164 100l-81 72-81 72 52 67q76-52 87-52 57 0 107 179 15 55 45 164.5t45 164.5q68 179 164 179 157 0 383-294 220-283 226-444zm244-222v960q0 119-84.5 203.5T1248 1664H288q-119 0-203.5-84.5T0 1376V416q0-119 84.5-203.5T288 128h960q119 0 203.5 84.5T1536 416z"/></svg>',
  'font-awesome/plus':
    '<svg version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" id="plus" viewBox="0 0 1408 1896.0833"><path d="M1408 736v192q0 40-28 68t-68 28H896v416q0 40-28 68t-68 28H608q-40 0-68-28t-28-68v-416H96q-40 0-68-28T0 928V736q0-40 28-68t68-28h416V224q0-40 28-68t68-28h192q40 0 68 28t28 68v416h416q40 0 68 28t28 68z"/></svg>',
  'font-awesome/minus':
    '<svg version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" id="minus" viewBox="0 0 1408 1896.0833"><path d="M1408 736v192q0 40-28 68t-68 28H96q-40 0-68-28T0 928V736q0-40 28-68t68-28h1216q40 0 68 28t28 68z"/></svg>',
  'font-awesome/chevron-left':
    '<svg version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" id="chevron-left" viewBox="0 0 1289.1823 1896.0833"><path d="M1171 301L640 832l531 531q19 19 19 45t-19 45l-166 166q-19 19-45 19t-45-19L173 877q-19-19-19-45t19-45L915 45q19-19 45-19t45 19l166 166q19 19 19 45t-19 45z"/></svg>',
  'font-awesome/chevron-right':
    '<svg version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" id="chevron-right" viewBox="0 0 1280 1896.0833"><path d="M1107 877l-742 742q-19 19-45 19t-45-19l-166-166q-19-19-19-45t19-45l531-531-531-531q-19-19-19-45t19-45L275 45q19-19 45-19t45 19l742 742q19 19 19 45t-19 45z"/></svg>',
  'font-awesome/bars':
    '<svg version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" id="bars" viewBox="0 0 1536 1896.0833"><path d="M1536 1344v128q0 26-19 45t-45 19H64q-26 0-45-19t-19-45v-128q0-26 19-45t45-19h1408q26 0 45 19t19 45zm0-512v128q0 26-19 45t-45 19H64q-26 0-45-19T0 960V832q0-26 19-45t45-19h1408q26 0 45 19t19 45zm0-512v128q0 26-19 45t-45 19H64q-26 0-45-19T0 448V320q0-26 19-45t45-19h1408q26 0 45 19t19 45z"/></svg>',
};
let apiKeys = {
  facebook: '',
};

let fontIconComponentsType = {
  fontsIconsWIthClassAndPrefix: 'font-icon-with-class-and-prefix',
  fontIconWithLigature: 'font-icon-ligature',
};

let fontIconTypes = {
  'font-awesome': {
    componentName: fontIconComponentsType.fontsIconsWIthClassAndPrefix,
    prefix: 'fa',
  },
  'material-icons': {
    componentName: fontIconComponentsType.fontIconWithLigature,
    className: 'material-icons',
  },
};

const fonts = {
  native: {},

  google: {
    Muli: {
      weights: [
        '200',
        '200italic',
        '300',
        '300italic',
        '400',
        '400italic',
        '600',
        '600italic',
        '700',
        '700italic',
        '800',
        '800italic',
        '900',
        '900italic',
      ],
      category: 'sans-serif',
    },

    'Open Sans': {
      weights: [
        '300',
        '300italic',
        '400',
        '400italic',
        '600',
        '600italic',
        '700',
        '700italic',
        '800',
        '800italic',
      ],
      category: 'sans-serif',
    },
    'Playfair Display': {
      weights: ['400', '400italic', '700', '700italic', '900', '900italic'],
      category: 'sans-serif',
    },
  },
};
const state = {
  svgIconsListResetToken: 0,
  customizerSessionWebFonts: {},
  previewSessionWebFonts: {},
  apiKeys,
  fontIconsConfig: {
    fontIconComponentsType,
    fontIconTypes,
  },
  colorPalettes,
  widget_areas: {
    'header-widget-area-1': {
      name: 'Header widget area 1',
      index: 1,
      type: 'header',
    },
    'header-widget-area-2': {
      name: 'Header widget area 2',
      index: 2,
      type: 'header',
    },
    'header-widget-area-3': {
      name: 'Header widget area 3',
      index: 3,
      type: 'header',
    },
    'content-widget-area-1': {
      name: 'In page widget area 1',
      index: 1,
      type: 'content',
    },
    'content-widget-area-2': {
      name: 'In page widget area 2',
      index: 2,
      type: 'content',
    },
    'content-widget-area-3': {
      name: 'In page widget area 3',
      index: 3,
      type: 'content',
    },
    'footer-widget-area-1': {
      name: 'Footer widget area 1',
      index: 1,
      type: 'footer',
    },
    'footer-widget-area-2': {
      name: 'Footer widget area 2',
      index: 2,
      type: 'footer',
    },
    'footer-widget-area-3': {
      name: 'Footer widget area 3',
      index: 3,
      type: 'footer',
    },
    'footer-widget-area-4': {
      name: 'Footer widget area 4',
      index: 4,
      type: 'footer',
    },
  },
  options: {
    [ColibriOptionsIds.CSS_BY_PARTIAL_ID]: {},
    [ColibriOptionsIds.CSS_BY_RULE_ID]: {},
    [ColibriOptionsIds.GLOBAL_CSS]: '',
  },
  theme: {
    icons,
    fonts,
    colors,

    dummyChange: '',
    typography: {},
    global: {
      content: {
        template: '',
        collection: '',
      },
      titles: {
        normalPageFormat: '{TITLE}',
        normalResultsPage: 'Search results for: {TITLE}',
        errorPage: 'Page Not Found',
        singlePost: '{TITLE}',
        categoryArchive: 'Posts in {TITLE}',
        authorArchive: 'Posts in {TITLE}',
        tagArchive: 'Posts in {TITLE}',
        yearArchive: 'Posts in {TITLE}',
        monthArchive: 'Posts in {TITLE}',
        dayArchive: 'Posts in {TITLE}',
      },
      vSpace: {
        value: 20,
        unit: 'px',
      },
      hSpace: {
        value: 20,
        unit: 'px',
      },
      sectionSpacing: {
        value: 90,
        unit: 'px',
      },
      transition: {
        duration: {
          value: 1,
          unit: 's',
        },
      },
      ...desktopTemplateDefaults,
      multilanguage: multilanguageConfig.DEFAULT_VALUE,
      media: {
        mobile: {
          sectionSpacing: {
            value: 30,
            unit: 'px',
          },
        },
        tablet: {
          sectionSpacing: {
            value: 60,
            unit: 'px',
          },
        },
      },
    },
    menu: {
      defaultLocations: {
        header: [
          { id: 'header-menu', label: 'Header primary menu', priority: 1 },
          { id: 'header-menu-1', label: 'Header secondary menu', priority: 2 },
        ],
        content: [{ id: 'content-menu', label: 'Content menu', priority: 1 }],
        footer: [
          { id: 'footer-menu', label: 'Footer primary menu', priority: 1 },
          { id: 'footer-menu-1', label: 'Footer secondary menu', priority: 2 },
        ],
      },
      locations: [
        { id: 'header-menu', label: 'Header primary menu' },
        { id: 'header-menu-1', label: 'Header secondary menu' },
        { id: 'content-menu', label: 'Content menu' },
        { id: 'footer-menu', label: 'Footer primary menu' },
        { id: 'footer-menu-1', label: 'Footer secondary menu' },
      ],
    },
  },
};

const actions = {
  UPDATE_SVG_LIST: ({ state, commit, dispatch }) => {
    commit('UPDATE_SVG_LIST');
  },
  [UPDATE_THEME_COLOR]: ({ commit, dispatch }, data) => {
    commit(UPDATE_THEME_COLOR, data);
  },
  [REPLACE_THEME_COLORS]: ({ commit }, data) => {
    commit(REPLACE_THEME_COLORS, data);
  },
  [ADD_SVG_ICON]: ({ state, commit, rootState }, data) => {
    commit(ADD_SVG_ICON, data);
  },
  [ADD_API_KEYS]: ({ state, commit, rootState }, data) => {
    commit(ADD_API_KEYS, data);
  },
  [ADD_FONT]: ({ state, commit, rootState }, data) => {
    commit(ADD_FONT, data);
  },
  [ADD_CUSTOMIZER_SESSION_WEB_FONTS]: ({ state, commit, rootState }, data) => {
    commit(ADD_CUSTOMIZER_SESSION_WEB_FONTS, data);
  },
  [ADD_PREVIEW_SESSION_WEB_FONTS]: ({ state, commit, rootState }, data) => {
    commit(ADD_PREVIEW_SESSION_WEB_FONTS, data);
  },
  SET_THEME_GLOBAL: ({ state, commit, rootState }, data) => {
    commit('SET_THEME_GLOBAL', data);
  },
  ADD_DUMMY_CHANGE: ({ state, commit }) => {
    commit('ADD_DUMMY_CHANGE');
  },
  [CREATE_THEME_LOCATION]: (
    { state, commit, rootState, rootGetters },
    { category },
  ) => {
    return new Promise((resolve, reject) => {
      let locations = state.theme.menu.defaultLocations;
      let currentCategoryLocations = _.get(locations, category);
      let themeLocation;
      let menuLocationsFound = currentCategoryLocations.map(
        (location, index) => {
          return {
            priority: location.priority,
            location,
            found: false,
          };
        },
      );
      let propsPath = 'meta.merge.props.local';
      let allNodes = rootGetters['page/allNodesById'];
      _.each(allNodes, (nodeValue, nodeId) => {
        if (isMenu(nodeValue.name)) {
          let nodeMeta = getNodeMeta(nodeValue);
          let nodeThemeLocation = _.get(
            nodeMeta,
            `${propsPath}.wordpressThemeLocation`,
          );

          let nodeThemeLocationId = _.get(nodeThemeLocation, 'id', null);

          _.each(menuLocationsFound, (value, id) => {
            if (value.location.id === nodeThemeLocationId) {
              value.found = true;
            }
          });
        }
      });

      let menuLocationsNotUsed = menuLocationsFound.filter(menuLocation => {
        return menuLocation.found === false;
      });

      if (menuLocationsNotUsed.length === 0) {
        let orderedMenuLocationsFound = _.sortBy(
          menuLocationsFound,
          o => o.priority,
        );

        let lastElement = orderedMenuLocationsFound.length - 1;
        themeLocation = orderedMenuLocationsFound[lastElement].location;

      } else {
        let orderedMenuLocationsNotUsed = _.sortBy(
          menuLocationsNotUsed,
          o => o.priority,
        );

        themeLocation = orderedMenuLocationsNotUsed[0].location;
      }

      resolve(themeLocation);
    });
  },
};
const mutations = {
  UPDATE_SVG_LIST(state) {
    state.svgIconsListResetToken++;
  },
  [ADD_SVG_ICON](state, data) {
    state.theme.icons[data.name] = data.svg;
  },
  [ADD_API_KEYS](state, data) {
    state.apiKeys[data.path] = data.value;
  },
  ADD_DUMMY_CHANGE(state) {
    Vue.set(state.theme, 'dummyChange', Math.random());
  },
  [ADD_FONT](state, { fontType, font }) {
    let { family, weights, category, subsets } = font;
    if (!_.get(state, `theme.fonts.[${fontType}][${family}]`)) {
      state.theme.fonts = _.merge({}, state.theme.fonts, {
        [fontType]: {
          [family]: {
            category,
            subsets,
            weights,
          },
        },
      });
    }
  },
  [ADD_CUSTOMIZER_SESSION_WEB_FONTS](state, { fonts }) {
    let fontsObject = {};

    fonts.forEach(font => {
      fontsObject[font] = true;
    });

    state.customizerSessionWebFonts = {
      ...state.customizerSessionWebFonts,
      ...fontsObject,
    };
  },
  [ADD_PREVIEW_SESSION_WEB_FONTS](state, { fontFamilyNames }) {
    let fontsObject = {};
    fontFamilyNames.forEach(fontFamilyName => {
      fontsObject[fontFamilyName] = true;
    });
    state.previewSessionWebFonts = {
      ...state.previewSessionWebFonts,
      ...fontsObject,
    };
  },
  [REPLACE_THEME_COLORS]: (state, colorPalette) => {
    colorPalette.forEach((color, index) => {
      Vue.deepSet(state.theme.colors, index, color);
    });
  },
  [UPDATE_THEME_COLOR]: (state, { id, color }) => {
    Vue.deepSet(state.theme.colors, id, color);
  },
  SET_THEME_GLOBAL(state, data) {
    let mergeData = _.get(data, 'mergeData', true);

    let target = state.theme.global;
    let newValue;

    if (mergeData) {
      newValue = _.merge({}, target, data.changes);
    } else {
      let dataCopy = _.cloneDeep(target);
      _.set(dataCopy, data.path, data.value);
      newValue = dataCopy;
    }

    if (data.unset) {
      let paths = _.castArray(data.unset);
      _.each(paths, path => {
        _.unsetArraySafe(newValue, path);
      });
    }
    state.theme.global = newValue;
  },
};
const getters = {
  [THEME_DATA]: state => {
    return state.theme;
  },
  THEME_GLOBAL: state => {
    return state.theme.global;
  },
  [THEME_COLORS]: state => {
    return _.cloneDeep(state.theme.colors);
  },
  [THEME_COLORS_ARRAY]: state => {
    let themeColorsArray = [];
    _.each(state.theme.colors, (color, id) => {
      themeColorsArray.push({
        value: color,
        id,
      });
    });
    let sortedArray = themeColorsArray.sort((a, b) => a.id - b.id);
    return sortedArray;
  },
  ALL_SVG_ICONS: state => {
    return state.svgIconsListResetToken
      ? Vue.$service.getValue('svgIconsList')
      : {};
  },
  [API_KEYS]: state => {
    return state.apiKeys;
  },
  [SVG_ICON]: state => {
    return svgName => state.theme.icons[svgName];
  },

  [FONT_ICONS_CONFIG]: state => {
    return state.fontIconsConfig;
  },
  [CUSTOMIZER_SESSION_WEB_FONTS]: state => {
    return state.customizerSessionWebFonts;
  },
  [PREVIEW_SESSION_WEB_FONTS]: state => {
    return state.previewSessionWebFonts;
  },
  [FONTS_IN_USE]: state => {
    let fonts = [];
    let types = state.theme.fonts;
    for (let key in types) {
      fonts.push({
        label: fontTypes[key]['label'],
        type: key,
        fonts: convertFontsObjectsToArray(types[key]),
      });
    }
    return fonts;
  },

  [FONTS_IN_USE_BY_VALUE]: state => {
    let fonts = {};

    for (let typeKey in state.theme.fonts) {
      for (let fontKey in state.theme.fonts[typeKey]) {
        fonts[fontKey] = state.theme.fonts[typeKey][fontKey];
      }
    }

    return fonts;
  },

  [THEME_TYPOGRAPHY]: state => {
    return _.merge({}, typographyDefaults, state.theme.typography);
  },

  [THEME_COLOR_PALETTES]: state => {
    return state.colorPalettes;
  },
  [THEME_LOCATIONS]: state => {
    return state.theme.menu.locations;
  },
  [WIDGET_AREAS]: state => {
    return state.theme.widget_areas;
  },

  currentSiteBaseTemplate() {
    return _.get(state, 'theme.global.content.template', '');
  },
  colorVariants(state) {
    let colorPalette = state.theme.colors;
    if (_.isObject(colorPalette) && !Array.isArray(colorPalette)) {
      colorPalette = Object.values(colorPalette);
    }
    let colorVariants = colorPalette.map(color => {
      let monochromatic = getMonochromaticColors(color);
      let result = monochromatic.map(element => {
        return element.toHexString();
      });

      return result;
    });
    return colorVariants;
  },

  export: state => {
    let partialsDefaults = store.getters['partials/defaults'];
    let partialsToAssign = store.getters['page/partialsToAssign'];
    let colorVariants = store.getters['site/colorVariants'];
    return _.cloneDeep({
      options: {
        ...state.options,
        partialsToAssign,
        theme: {
          ...state.theme,
          colorVariants,
          defaults: {
            partials: partialsDefaults,
          },
        },
      },
    });
  },
};

export default {
  namespaced: true,
  state,
  actions,
  mutations,
  getters,
};
