import { shortcodeParser } from '@/common/utils/shortcodes';
import _ from '@/common/utils/lodash';

shortcodeParser.add('extend_builder_primary_menu', tag => {
  return `<div id="mainmenu_container" class="row"><ul id="main_menu" class="active-line-bottom main-menu dropdown-menu"><li id="menu-item-242" class="menu-item menu-item-type-post_type menu-item-object-page menu-item-has-children menu-item-242"><a href="https://example.com/zaza/">zaza</a>
<ul class="sub-menu">
	<li id="menu-item-243" class="menu-item menu-item-type-post_type menu-item-object-page menu-item-243"><a href="https://example.com/testu/">testu</a></li>
	<li id="menu-item-244" class="menu-item menu-item-type-post_type menu-item-object-page menu-item-244"><a href="https://example.com/test/">test</a></li>
</ul>
</li>
<li id="menu-item-246" class="menu-item menu-item-type-post_type menu-item-object-page menu-item-home current-menu-item page_item page-item-5 current_page_item menu-item-246"><a href="https://example.com/">Front Page</a></li>
<li id="menu-item-247" class="menu-item menu-item-type-post_type menu-item-object-page menu-item-247"><a href="https://example.com/sample-page/">Sample Page</a></li>
<li id="menu-item-245" class="menu-item menu-item-type-post_type menu-item-object-page menu-item-245"><a href="https://example.com/blog/">Blog</a></li>
</ul></div>`;
});

shortcodeParser.add('video', tag => {
  let classes = _.get(tag, 'attributes.class', '');
  let src = _.get(tag, 'attributes.src');
  let type = _.get(tag, 'attributes.type', 'external');
  let video = null;

  switch (type) {
    case 'external':
      video = `<iframe class="${classes}" 
                             src="${src}"
                    >
                    </iframe>`;
      break;
    case 'internal':
      let poster = _.get(tag, 'attributes.poster', '');

      video = `<video class="${classes}" poster="${poster}">
                        <source src="${src}" type="video/mp4"/>
                    </video> `;
  }

  return video;
});

export function renderShortcode(options) {
  if (options.callback && options.shortcode) {
    shortcodeParser.parse(options.shortcode).then(parsedText => {
      options.callback({
        html: parsedText,
      });
    });
  }
}
