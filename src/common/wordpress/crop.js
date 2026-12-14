import Vue from 'vue';

wp.customize.CroppedImageControl = wp.customize.CroppedImageControl.extend({
  calculateImageSelectOptions(attachment, controller) {
    let customOptions = Vue.$mainStore.getters['ui/imgCropOptions'];

    if (customOptions) {
      Vue.$mainStore.dispatch('ui/imgCropOptions', null);
    }
    const options = _.merge(
      {},
      {
        customAspectRatio: false,
      },
      customOptions,
    );
    var control = controller.get('control'),
      flexWidth = !!parseInt(control.params.flex_width, 10),
      flexHeight = !!parseInt(control.params.flex_height, 10),
      realWidth = attachment.get('width'),
      realHeight = attachment.get('height'),
      xInit = parseInt(control.params.width, 10),
      yInit = parseInt(control.params.height, 10),
      ratio = xInit / yInit,
      xImg = xInit,
      yImg = yInit,
      x1,
      y1,
      imgSelectOptions;

    if (options.customAspectRatio) {
      ratio = options.customAspectRatio;
    }

    controller.set(
      'canSkipCrop',
      !control.mustBeCropped(
        flexWidth,
        flexHeight,
        xInit,
        yInit,
        realWidth,
        realHeight,
      ),
    );

    if (realWidth / realHeight > ratio) {
      yInit = realHeight;
      xInit = yInit * ratio;
    } else {
      xInit = realWidth;
      yInit = xInit / ratio;
    }

    x1 = (realWidth - xInit) / 2;
    y1 = (realHeight - yInit) / 2;

    imgSelectOptions = {
      handles: true,
      keys: true,
      instance: true,
      persistent: true,
      imageWidth: realWidth,
      imageHeight: realHeight,
      minWidth: xImg > xInit ? xInit : xImg,
      minHeight: yImg > yInit ? yInit : yImg,
      x1,
      y1,
      x2: xInit + x1,
      y2: yInit + y1,
    };

    if (flexHeight === false && flexWidth === false) {
      imgSelectOptions.aspectRatio = xInit + ':' + yInit;
    }

    if (true === flexHeight) {
      delete imgSelectOptions.minHeight;
      imgSelectOptions.maxWidth = realWidth;
    }

    if (true === flexWidth) {
      delete imgSelectOptions.minWidth;
      imgSelectOptions.maxHeight = realHeight;
    }

    return imgSelectOptions;
  },
});
