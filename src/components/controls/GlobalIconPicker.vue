<template>
  <div
    v-click-outside="hidePanel"
    v-show="iconPickerOptions"
    class="h-icon-picker el-popover sidebar-popover-container icon-picker-popover-container">
    <div class="title-container">
      <label class="title-label">Add icons</label>
      <svgicon
        class="add-element-close-container"
        name="font-awesome/times-circle"
        width="16"
        height="16"
        @click="hidePanel"/>
    </div>
    <div
      v-if="svgIconsByPackage">
      <sidebar-layout-control control-spacing="large">
        <input-with-delay
          slot="control"
          v-model="searchString"
          clearable
          placeholder="Search icon..."
          class="input-with-select">
          <select-control-old
            slot="prepend"
            :value="packages.activePackage"
            :items="packages.packageListOptions"
            placeholder="Select"
            popper-class="icon-picker-package-list-popover"
            @change="handleChangePackage($event)"/>
        </input-with-delay>
      </sidebar-layout-control>
      <icon-picker-package-icon-list
        :cell-size-and-position-getter="cellSizeAndPositionGetter"
        :virtual-collection-data="collection"
        :svg-icons="svgIconsByPackage[packages.activePackage]"
        :reset-token="resetToken"
        @change="setValue($event)"/>
    </div>

  </div>
</template>


<script>
import ClickOutside from 'vue-click-outside';
import Popper from 'popper.js';
import _ from '@/common/utils/lodash';
import SelectControl from './Select';
import SelectControlOld from './SelectOld';
import IconWithName from './icon-picker/IconWithName';
import Fuse from 'fuse.js';
import IconPickerPackageIconList from './icon-picker/IconPickerPackageIconList';
import IconPickerVirtualCollectionConfig from './icon-picker/IconPickerVirtualCollectionConfig';
import InputWithDelay from './InputWithDelay';
import IconPickerPackagePicker from './icon-picker/IconPickerPackagePicker';
import { PACKAGE_LABELS } from './icon-picker/IconPickerConstants';
import SidebarLayoutContainer from '@/components/layout/SidebarLayoutContainer';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';

const svgIconsByPackage = function(allPackages) {
  let iconsByPackage = {
    all: allPackages,
  };

  for (let svgId in allPackages) {
    let iconPackage = svgId.split('/')[0];
    if (!iconsByPackage[iconPackage]) {
      iconsByPackage[iconPackage] = {};
    }
    iconsByPackage[iconPackage][svgId] = allPackages[svgId];
  }

  return iconsByPackage;
};

const fuseOptions = {
  shouldSort: false,
  threshold: 0.3,
  location: 0,
  distance: 100,
  maxPatternLength: 32,
  minMatchCharLength: 1,
  keys: ['data.iconName'],
};

export default {
  name: 'GlobalIconPicker',
  directives: {
    ClickOutside,
  },
  components: {
    SidebarLayoutControl,
    SidebarLayoutContainer,
    SelectControlOld,
    IconPickerPackagePicker,
    SelectControl,
    IconWithName,
    IconPickerPackageIconList,
    InputWithDelay,
  },
  props: {
    value: {
      type: String,
    },
    disabled: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      popper: false,
      hidden: true,
      select: '',
      input: '',
      svgIconsByPackage: null,
      cachedPackages: null,
      virtualCollectionData: [],
      packages: {
        activePackage: 'all',
        packageList: [],
        packageListOptions: [],
      },
      fuse: null,
      searchString: '',
      fuseOptions,
      initialDataLoaded: false,
      resetToken: Math.random(),
    };
  },
  computed: {
    iconPickerOptions() {
      return this.$store.getters['ui/iconPickerOptions'];
    },
    collection() {
      return _.clone(this.virtualCollectionData);
    },
  },

  watch: {
    searchString(newValue, oldValue) {
      this.updateSearchResults(newValue);
    },

    iconPickerOptions: {
      handler(value) {
        if (value) {
          if (this.popper) {
            this.initPicker(value);
          }
        }
      },
      immediate: true,
    },
  },

  mounted() {
    const reference = {
      getBoundingClientRect: () => {
        var rect = this.boundingClientRect();
        return rect;
      },
      clientWidth: 0,
      clientHeight: 0,
    };

    document.body.appendChild(this.$el);

    this.popper = new Popper(reference, this.$el, {
      placement: 'top',
      modifiers: {
        offset: {
          offset: '-10',
        },
      },
    });
    if (this.iconPickerOptions) {
      this.initPicker(this.iconPickerOptions);
    }
  },

  methods: {
    initPicker(iconPickerOptions) {
      this.handleOpenIconPicker();
      this.changeTarget();
      this.updateDefaultPackage(iconPickerOptions);
    },
    changeTarget() {
      if (this.popper) {
        this.popper.scheduleUpdate();
      }
    },

    cloneRect(rect) {
      let { width, height, top, bottom, left, right, x, y } = rect;
      return { width, height, top, bottom, left, right, x, y };
    },

    targetElement() {
      let el = _.get(this.iconPickerOptions, 'el', this.body);
      return el;
    },

    boundingClientRect() {
      let el = this.targetElement();
      if (!el) {
        return this.cloneRect({});
      }
      let rect = el.getBoundingClientRect();
      let newR = this.cloneRect(rect);
      let style = window.getComputedStyle(el);
      let marginTop = parseFloat(style['margin-top']);
      if (marginTop < 0) {
        newR.top -= marginTop;
        newR.y -= marginTop;
      }
      return newR;
    },
    setValue(newValue) {
      if (this.iconPickerOptions) {
        this.iconPickerOptions['setValue'](newValue);
      }
      this.hidePanel();
    },
    hidePanel() {
      if (!this.hidden) {
        this.$store.dispatch(`ui/iconPickerOptions`, false);
        this.hidden = true;
      }
    },
    updateDefaultPackage(options) {
      let packageName = _.get(options, 'defaultPackageName');
      if (packageName) {
        this.handleChangePackage(packageName);
      }
    },
    getUpdatedFuse() {
      return new Fuse(this.virtualCollectionData, this.fuseOptions);
    },
    updateSearchResults(newValue) {
      if (newValue === '') {
        this.virtualCollectionData = this.getCachedPackage(
          this.packages.activePackage,
        );
      } else {
        this.virtualCollectionData = this.updateVirtualCollectionData(
          this.fuse.search(newValue),
        );
      }

      this.generateNewResetToken();
    },
    cellSizeAndPositionGetter(item, index) {
      return {
        width: item.data.width,
        height: item.data.height,
        x: item.data.x,
        y: item.data.y,
      };
    },
    getCachedPackage(packageName) {
      if (this.cachedPackages[packageName] !== undefined) {
        return this.cachedPackages[packageName];
      }

      this.cachedPackages[packageName] = this.createIconPackage(packageName);
      return this.cachedPackages[packageName];
    },
    createIconPackage(packageName) {
      return this.updateVirtualCollectionData(
        this.svgIconsByPackage[this.packages.activePackage],
        {
          usingFilteredData: false,
        },
      );
    },
    svgIconsList() {
      return this.$service.getValue('svgIconsList') || {};
    },
    handleOpenIconPicker() {
      this.hidden = false;
      if (!this.svgIconsByPackage) {
        this.svgIconsByPackage = svgIconsByPackage(this.svgIconsList());
      }
      if (!this.cachedPackages) {
        this.cachedPackages = {
          all: this.updateVirtualCollectionData(this.svgIconsList(), {
            usingFilteredData: false,
          }),
        };
      }

      this.packages.packageList = this.getPackageNames(
        this.svgIconsByPackage['all'],
      );
      this.packages.packageListOptions = this.computePackListOptions(
        this.packages.packageList,
      );

      if (!this.initialDataLoaded) {
        this.virtualCollectionData = this.getCachedPackage(
          this.packages.activePackage,
        );
        this.fuse = this.getUpdatedFuse();
        this.initialDataLoaded = false;
      }

      this.searchString = '';

      this.generateNewResetToken();
    },
    updateVirtualCollectionData(svgIcons, config = {}) {
      let defaultConfig = {
        usingFilteredData: true,
        useOnlyThisPackage: '',
      };

      let currentConfig = _.merge({}, defaultConfig, config);

      let allIconsNames = [];
      let lastPackage = null;
      let headerIndex = 0;

      let iconAttrs = IconPickerVirtualCollectionConfig.iconAttrs;

      let headerAttrs = IconPickerVirtualCollectionConfig.headerAttrs;

      let numberOfIconRows = 0;
      let currentIndexOfItemOnRow = 0;

      for (let key in svgIcons) {
        let packageName = '';
        let iconName = '';
        let iconId = '';
        if (currentConfig.usingFilteredData) {
          if (svgIcons[key].data.isHeader) {
            continue;
          }

          packageName = svgIcons[key].data.packageName;
          iconName = svgIcons[key].data.iconName;
          iconId = `${packageName}/${iconName}`;
        } else {
          packageName = key.split('/')[0];
          iconName = key.split('/')[1];
          iconId = key;
        }

        if (lastPackage !== packageName) {
          if (headerIndex !== 0 && currentIndexOfItemOnRow !== 0) {
            numberOfIconRows++;
            currentIndexOfItemOnRow = 0;
          }

          let headersHeight = headerIndex * headerAttrs.yOffset;
          let iconHeight = numberOfIconRows * iconAttrs.yOffset;

          let y = headersHeight + iconHeight;

          allIconsNames.push({
            data: {
              isHeader: true,
              headerIndex,
              packageName,
              x: 0,
              y,
              width: headerAttrs.width,
              height: headerAttrs.height,
            },
          });
          headerIndex++;
        }

        let headersHeight = headerIndex * headerAttrs.yOffset;
        let iconHeight = numberOfIconRows * iconAttrs.yOffset;

        let y = headersHeight + iconHeight;
        let x = currentIndexOfItemOnRow * iconAttrs.xOffset;

        currentIndexOfItemOnRow++;

        if (currentIndexOfItemOnRow === iconAttrs.elementsPerRow) {
          currentIndexOfItemOnRow = 0;
          numberOfIconRows++;
        }

        allIconsNames.push({
          data: {
            id: iconId,
            iconName,
            packageName,
            headerIndex,
            x,
            y,
            width: iconAttrs.width,
            height: iconAttrs.height,
          },
        });

        lastPackage = packageName;
      }

      return allIconsNames;
    },
    getPackageNames(allPackages) {
      let packageNames = ['all'];
      for (let key in allPackages) {
        let packageName = key.split('/')[0];

        if (!packageNames.includes(packageName)) {
          packageNames.push(packageName);
        }
      }
      return packageNames;
    },

    generateNewResetToken() {
      let resetToken = Math.random();
      while (resetToken === this.resetToken) {
        resetToken = Math.random();
      }
      this.resetToken = resetToken;
    },
    handleChangePackage(newPackage) {
      this.packages.activePackage = newPackage;
      this.virtualCollectionData = this.getCachedPackage(
        this.packages.activePackage,
      );
      this.fuse = this.getUpdatedFuse();
      this.searchString = '';

      this.generateNewResetToken();
    },
    computePackListOptions(packageList) {
      return packageList.map(packageName => {
        return {
          value: packageName,
          label: this.formatPackageName(packageName),
        };
      });
    },
    formatPackageName(packageName) {
      return _.get(PACKAGE_LABELS, packageName, _.pascalCase(packageName));
    },
    removeIcon(event) {
      event.stopPropagation();
      this.$emit('change', '');
    },
  },
};
</script>
<style scoped>
.h-icon-picker {
  border: none;
  background-color: #f8f8fa;
  margin: 0;
  padding: 0;
}
</style>
