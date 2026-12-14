<template>
  <div>
    <label>{{ propertyName }}</label>

    <div class="row no-gutters">
      <div class="col-auto">
        <template v-for="unit in units">
          <a
            :key="unit.value"
            class="unit-link"
            href="#"
            @click="setUnits(unit.value)">{{ unit.value }}</a>
        </template>
      </div>
    </div>

    <div class="row no-gutters">
      <div
        v-for="side in sides"
        :key="side"
        class="col-2 grouped-4-property">
        <el-popover
          :ref="side"
          placement="top-start"
          title="Title"
          width="200"
          trigger="hover">
          <div>
            <p>Advanced</p>
          </div>
        </el-popover>

        <input
          :value="getValue(side, 'value')"
          class="numeric"
          type="number"
          @change="setValue(side, 'value', $event.target.value)">
        <select-control-old
          :items="units"
          :value="getValue(side, 'unit')"
          @change="setValue(side, 'unit', $event)"/>

        <label>{{ propLabel(side) }}</label>
      </div>


      <div class="col-2"/>
    </div>
  </div>
</template>

<script>
import MediaSelector from '../common/Media';
import Numeric from '../../../controls/Numeric';
import HColorPicker from '../../../controls/ColorPicker';
import SelectControl from '../../../controls/Select';
import SelectControlOld from '../../../controls/SelectOld';
import _ from '@/common/utils/lodash';
import styleObject from '../../../../common/node-structure/styles/margin';

export default {
  name: 'Sides',
  components: {
    SelectControl,
    HColorPicker,
    Numeric,
    MediaSelector,
    SelectControlOld,
  },

  props: {
    value: {
      type: Object,
      default() {
        return {};
      },
    },
    propertyName: { type: String, default: '' },
  },

  data() {
    return {
      units: styleObject.units,
    };
  },

  computed: {
    sides() {
      let sides = _.keys(_.omit(styleObject.default));
      return sides;
    },

    val() {
      return _.defaultsDeep(this.value, _.cloneDeep(styleObject.default));
    },
  },

  methods: {
    pathRoot(prop) {
      return 'style.' + prop;
    },

    setUnits(unit) {
      for (let side of this.sides) {
        _.set(this.value, side + '.unit', unit);
      }
      this.$emit('change', this.value);
    },

    setValue(side, path, value) {
      _.set(this.value, side + '.' + path, value);
      this.$emit('change', this.value);
    },

    getValue(side, path, defaultValue) {
      let val = _.get(this.val, side + '.' + path, defaultValue);
      return val;
    },

    propLabel(propName) {
      return _.upperFirst(propName.replace(/border|radius/gi, ''));
    },
  },
};
</script>

<style scoped>
.unit-link {
  padding: 2px;
  color: #1c86f2;
  font-size: 0.675rem;
}
</style>
