import toPx from 'to-px';
import Vue from 'vue';

const getPreviewWindow = function() {
  return Vue.$iframe.window;
};
const getPreviewjQuery = function(element) {
  let w = getPreviewWindow();
  return w.jQuery(element);
};

const getPreviewDocument = function() {
  let w = getPreviewWindow();
  return w.document;
};
const escapeHtmlContent = function($event) {
  let tmp = document.createElement('div');
  tmp.innerHTML = $event;
  return tmp.textContent || tmp.innerText || '';
}
const getPreviewBody = function() {
  let w = getPreviewWindow();
  return w.document.body;
};

const getPreviewElementByModelId = function(modelId) {
  try {
  let previewBody = getPreviewBody();
  let element = previewBody.querySelector(`[v-previewId="${modelId}"]`);
  return element;
  } catch (e) {
    console.error(e);
    return null;
  }
};

const vhToPx = function(vhSize) {
  let vhScaleRatio = toPx('vh');
  return vhScaleRatio * vhSize;
};

const pxToVh = function(pxSize) {
  let vhScaleRatio = toPx('vh');
  return pxSize / vhScaleRatio;
};

export {
  getPreviewBody,
  getPreviewjQuery,
  getPreviewDocument,
  getPreviewWindow,
  getPreviewElementByModelId,
  vhToPx,
  pxToVh,
  escapeHtmlContent,
};
