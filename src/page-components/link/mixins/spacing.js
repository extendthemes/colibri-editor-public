import _ from '@/common/utils/lodash';

const LinkSpacingMixin = {
  methods: {
    canHover() {
      return false;
    },
    dynamicSpacing() {
      let spaceByMedia = this.getPropByMedia('hSpace', {});
      let obj = {};
      let objGroup = {};
      _.each(spaceByMedia, (space, media) => {
        if (!_.isUndefined(space.value)) {
          let halfSpace = parseInt(parseInt(space.value) / 2);
          obj[media] = {
            paddingLeft: halfSpace + 'px',
            paddingRight: halfSpace + 'px',
          };
          objGroup[media] = {
            marginLeft: '-' + halfSpace + 'px',
            marginRight: '-' + halfSpace + 'px',
          };
        } else {
          obj[media] = {};
          objGroup[media] = {};
        }
      });

      return {
        spacing: obj,
        group: objGroup,
      };
    },
  },
};

export { LinkSpacingMixin };
