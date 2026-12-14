import _ from '@/common/utils/lodash';

let isSafari = /Apple Computer/.test(navigator.vendor);
function backupImage() {
let backupImage = document.querySelector('#colibri-drag-image-backup');
if (!backupImage) {
  backupImage = new Image();
  backupImage.setAttribute('id', 'colibri-drag-image-backup');
  backupImage.src =
    'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=';
  document.body.appendChild(backupImage);
}
  return backupImage;
}
var columnGroupOptions = value => {
  return _.merge(
    {},
    {
      sort: true,
      forceFallback: false,
      setData( dataTransfer, dragEl) {
        let el;
        try {
          dataTransfer.setData('text/html', '');
          if (!isSafari) {
          if (dragEl.__vue__) {
            let name = dragEl.__vue__.model.name;
            el = top.document.querySelector('[data-id="' + name + '"]');
          } else {
            el = dragEl.querySelector('.element-card');
            }
          }
          if (!el || isSafari) {
            el = backupImage();
          }
          if (el) {
            dataTransfer.setDragImage(el, 0, 0);
          }
        } catch (e) {}
      },
      group: {
        name: 'column',
      },
    },
    value,
  );
};

export { columnGroupOptions };
