import { cleanCustomizerLink } from '@/common/wordpress/customizer';
import _ from '@/common/utils/lodash';

function quillCleanCustomizerLink(link) {
  let quillLink = _.unescape(link);
  return cleanCustomizerLink(quillLink);
}

export { quillCleanCustomizerLink };
