<template>
  <div>
    <sidebar-layout-control>
      <el-collapse
        v-sortable="sortableOptions"
        slot="control"
        :accordion="true"
        v-model="activeCollapsible">
        <el-collapse-item
          v-for="(slide, index) in getValue('slides')"
          :key="slide.id"
          :title="`Slideshow Image ${index + 1}`"
          :name="`${collapseItemIdPrefix}${index}`">
          <background-slide
            :slide-value="slide"
            :index="index"
            :disabled="disabled"
            @change="setValue(`slides[${index}]`, $event, true)"/>
        </el-collapse-item>
      </el-collapse>
    </sidebar-layout-control>
    <sidebar-layout-control>
      <h-button
        slot="control"
        :disabled="disabled"
        class="full-width-button"
        @click="handleAddSlide">
        Add new slideshow image
      </h-button>
    </sidebar-layout-control>
    <slider-with-unit
      slot="control"
      :disabled="disabled"
      :value="getValue('duration')"
      :min="durationSliderOptions.min"
      :max="durationSliderOptions.max"
      :step="durationSliderOptions.step"
      label="Slide Duration"
      show-input
      @change="setValue('duration', $event, true)"/>
    <slider-with-unit
      slot="control"
      :enforce-input-limits="true"
      :disabled="disabled"
      :value="getValue('speed')"
      :min="speedSliderOptions.min"
      :max="speedSliderOptions.max"
      :step="speedSliderOptions.step"
      :layout-config="{last:{controlSpacing:'none'}}"
      label="Effect speed"
      show-input
      @change="setValue('speed', $event, true)"/>
  </div>
</template>

<script>
import ChildCommunication from '../../../../../common/mixins/communications/child-communication';
import _ from '@/common/utils/lodash';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import BackgroundSlide from './background-slideshow-control/BackgroundSlide';
import HButton from '@/components/controls/Button';
import SliderWithUnit from '@/components/controls/SliderWithUnit';
import { generateRandomToken } from '@/common/utils';
import {
  properties as slideshowProperties,
  getNewSlideObject,
} from '@/common/node-structure/styles/background/slideshow';

export default {
  name: 'BackgroundSlideshowControl',
  components: {
    SidebarLayoutControl,
    BackgroundSlide,
    HButton,
    SliderWithUnit,
  },
  mixins: [ChildCommunication],
  props: {
    value: {},
    disabled: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      sortableOptions: {
        group: {
          name: 'slideshow-list',
          put: ['slideshow-list'],
        },
        ghostClass: 'collapse-item-sortable-ghost',
        sort: true,
        forceFallback: false,
        onEnd: this.onSortableUpdate,
        handle: '.el-collapse-item__header',
      },
      activeCollapsible: '',
      collapseItemIdPrefix: 'slide',
      slideshowProperties,
    };
  },
  computed: {
    durationSliderOptions() {
      return _.get(
        this.slideshowProperties.durationOptionsConfig,
        this.getValue('duration.unit'),
      );
    },
    speedSliderOptions() {
      let speedOptions = _.cloneDeep(
        _.get(
          this.slideshowProperties.speedOptionsConfig,
          this.getValue('speed.unit'),
        ),
      );
      let durationValue = this.getValue('duration.value');

      if (this.getValue('speed.unit') === this.getValue('duration.unit')) {
        speedOptions.max = Number(_.min([speedOptions.max, durationValue]));
      }
      return speedOptions;
    },
  },
  methods: {
    onSortableUpdate(event) {
      let array = _.cloneDeep(this.getValue('slides'));
      array.splice(event.newIndex, 0, array.splice(event.oldIndex, 1)[0]);

      let setValueOptions = {
        options: {
          mergeData: false,
        },
      };

      this.setValue('slides', array, false, setValueOptions);
      this.activeCollapsible = `${this.collapseItemIdPrefix}${event.newIndex}`;
    },
    handleAddSlide() {
      let slides = _.cloneDeep(this.getValue('slides'));

      let usedIds = slides.map(slide => slide.id);

      let newSlide = getNewSlideObject();
      newSlide.id = generateRandomToken(usedIds);
      slides.push(newSlide);

      this.setValue('slides', slides);
    },
  },
};
</script>
