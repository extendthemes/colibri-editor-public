function cleanHtml(html) {
  if (!html) {
    return html;
  }
  html = html.replace(/data-v-[^=]*=[^\s>]*/gi, '');
  html = html.replace(/v-uuid*=[^\s>]*/gi, '');
  html = html.replace(/disabled-v-resizable[^=]*=[^\s>]*/gi, '');
  html = html.replace(/v-previewid[^=]*=[^\s>]*/gi, '');
  html = html.replace(/ <!---->/gi, '');
  html = html.replace(/_h_state_hover/gi, '');
  html = html.replace(/_h_state_active/gi, '');
  html = html.replace(/_h_state_visited/gi, '');
  html = html.replace(/_h_state_focus/gi, '');
  html = html.replace(/_h_state_disabled/gi, '');

  return html;
}

function exportNodeInnerHtml(node) {
  let element = node.cloneNode(true);
  applyNodeTransformations(element);
  return cleanHtml(element.innerHTML);
}

function applyNodeTransformations(node) {
  let attrs = {
    removeAtSave: 'data-colibri-remove-at-save',
    unwrapAtSave: 'data-colibri-unwrap-at-save',
  };

  _.each(node.querySelectorAll(`[${attrs.removeAtSave}]`), el => {
    jQuery(el).remove();
  });

  _.each(node.querySelectorAll(`[${attrs.unwrapAtSave}]`), el => {
    jQuery(el)[0].outerHTML = jQuery(el)[0].innerHTML;
  });

  let prependAttr = 'data-colibri-prepend';
  _.each(node.querySelectorAll(`[${prependAttr}]`), el => {
    insertShortcodeText(el, el.getAttribute(prependAttr), false);
    el.removeAttribute(prependAttr);
  });

  let appendAttr = 'data-colibri-append';
  _.each(node.querySelectorAll(`[${appendAttr}]`), el => {
    insertShortcodeText(el, el.getAttribute(appendAttr), true);
    el.removeAttribute(appendAttr);
  });
}

function insertShortcodeText(el, text, after) {
  if (!el.parentNode || !text) {
    return;
  }
  el.parentNode.insertBefore(
    el.ownerDocument.createTextNode(text),
    after ? el.nextSibling : el,
  );
}

export {
  cleanHtml,
  applyNodeTransformations,
  exportNodeInnerHtml,
  insertShortcodeText,
};
