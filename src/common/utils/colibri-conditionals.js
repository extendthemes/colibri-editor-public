import store from '@/store';
import Vue from 'vue';
let colibriConditionals = {
  isFrontPage() {
    return Vue.$wp.isFrontPage();
  },
};

export default colibriConditionals;
