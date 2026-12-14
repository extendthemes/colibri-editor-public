export default [
  {
    label: 'Widget Box',
    name: 'widget-box',
    value: 'widget-box',
    default: true,
    selector: '.widget.widget_media_video',
    states: ['hover'],
  },
  {
    label: 'Widget Title',
    name: 'widget-title',
    value: 'widget-title',
    selector:
      '.widget.widget_media_video h1,' +
      '.widget.widget_media_video h2,' +
      '.widget.widget_media_video h3,' +
      '.widget.widget_media_video h4,' +
      '.widget.widget_media_video h5,' +
      '.widget.widget_media_video h6',
    states: ['hover'],
  },
];
