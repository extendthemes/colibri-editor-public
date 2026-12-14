export function cleanCustomizerLink(link) {
  return top.CP_Customizer.preview.cleanURL(link);
}
export function getPreviewURL() {
  const wp = top.wp;
  let urlParts = window._wpCustomizeSettings.url.preview.split('?');
  let query = urlParts.length > 1 ? urlParts[1] : '';
  query = query.split('&');
  if (wp.customize.settings.changeset.uuid) {
    query.push(
      'customize_changeset_uuid=' + wp.customize.settings.changeset.uuid,
    );
    query = '?' + query.join('&');
  }
  return urlParts[0] + query;
}
