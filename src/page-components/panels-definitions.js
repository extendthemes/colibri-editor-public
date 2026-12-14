import Vue from 'vue';
import { resolveComponent } from '@/page-components/base/register/resolved-components.js';

let ColibriRegisteredComponents = {};
export { ColibriRegisteredComponents };

ColibriRegisteredComponents['HopAccordionMenuContent'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ '@/page-components/menu/ui/Content').then((result) => {
    resolveComponent('HopAccordionMenuContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopAccordionMenuBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ './accordion-menu/ui/BasicStyle').then((result) => {
    resolveComponent('HopAccordionMenuBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopPostCategoriesContainerContent'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ '@/page-components/row/ui/Content').then((result) => {
    resolveComponent('HopPostCategoriesContainerContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopPostCategoriesContainerBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ '@/page-components/row/ui/BasicStyle').then((result) => {
    resolveComponent('HopPostCategoriesContainerBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopPostLoopBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ '@/page-components/row/ui/BasicStyle').then((result) => {
    resolveComponent('HopPostLoopBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopPostNavContainerContent'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ '@/page-components/row/ui/Content').then((result) => {
    resolveComponent('HopPostNavContainerContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopPostNavContainerBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ '@/page-components/row/ui/BasicStyle').then((result) => {
    resolveComponent('HopPostNavContainerBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopPostReadMoreBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ '@/page-components/button/ui/BasicStyle').then((result) => {
    resolveComponent('HopPostReadMoreBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopPostReadMoreGroupContent'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ '@/page-components/button/ui/GroupContent').then((result) => {
    resolveComponent('HopPostReadMoreGroupContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopPostReadMoreGroupBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ '@/page-components/button/ui/BasicStyle').then((result) => {
    resolveComponent('HopPostReadMoreGroupBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopPostTagsContainerContent'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ '@/page-components/row/ui/Content').then((result) => {
    resolveComponent('HopPostTagsContainerContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopPostTagsContainerBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ '@/page-components/row/ui/BasicStyle').then((result) => {
    resolveComponent('HopPostTagsContainerBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopButtonGroupContent'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ './button/ui/GroupContent.vue').then((result) => {
    resolveComponent('HopButtonGroupContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopButtonContent'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ './button/ui/Content.vue').then((result) => {
    resolveComponent('HopButtonContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopButtonBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ './button/ui/BasicStyle.vue').then((result) => {
    resolveComponent('HopButtonBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopColumnContent'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ './column/ui/Content.vue').then((result) => {
    resolveComponent('HopColumnContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopColumnBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ './column/ui/BasicStyle.vue').then((result) => {
    resolveComponent('HopColumnBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopContactFormContent'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ './contact-form/ui/Content.vue').then((result) => {
    resolveComponent('HopContactFormContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopContactFormBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ './contact-form/ui/BasicStyle.vue').then((result) => {
    resolveComponent('HopContactFormBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopContentSwapContent'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ './content-swap/ui/Content.vue').then((result) => {
    resolveComponent('HopContentSwapContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopContentSwapBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ './content-swap/ui/BasicStyle.vue').then((result) => {
    resolveComponent('HopContentSwapBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopContentContent'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ './content/ui/Content.vue').then((result) => {
    resolveComponent('HopContentContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopContentBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ './content/ui/BasicStyle.vue').then((result) => {
    resolveComponent('HopContentBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopSidebarContent'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ './content/ui/ContentSidebar.vue').then((result) => {
    resolveComponent('HopSidebarContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopMainContent'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ './content/ui/ContentMain.vue').then((result) => {
    resolveComponent('HopMainContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopCopyrightContent'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ './copyright/ui/Content.vue').then((result) => {
    resolveComponent('HopCopyrightContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopCopyrightBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ './copyright/ui/BasicStyle.vue').then((result) => {
    resolveComponent('HopCopyrightBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopDividerContent'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ './divider/ui/Content.vue').then((result) => {
    resolveComponent('HopDividerContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopDividerBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ './divider/ui/BasicStyle.vue').then((result) => {
    resolveComponent('HopDividerBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopExternalContent'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ './external-content/ui/EmptySidebar.vue').then((result) => {
    resolveComponent('HopExternalContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopExternalBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ './external-content/ui/EmptySidebar.vue').then((result) => {
    resolveComponent('HopExternalBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopFooterContent'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ './footer/ui/Content.vue').then((result) => {
    resolveComponent('HopFooterContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopFooterBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ './footer/ui/BasicStyle.vue').then((result) => {
    resolveComponent('HopFooterBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopHeaderContent'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ './header/ui/Content.vue').then((result) => {
    resolveComponent('HopHeaderContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopHeaderBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ './header/ui/BasicStyle.vue').then((result) => {
    resolveComponent('HopHeaderBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopHeadingContent'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ './heading/ui/Content.vue').then((result) => {
    resolveComponent('HopHeadingContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopHeadingBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ './heading/ui/BasicStyle.vue').then((result) => {
    resolveComponent('HopHeadingBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopHeroContent'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ './hero-section/ui/Content.vue').then((result) => {
    resolveComponent('HopHeroContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopHeroBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ './hero-section/ui/BasicStyle.vue').then((result) => {
    resolveComponent('HopHeroBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopHomeButtonContent'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ './home-url/ui/Content').then((result) => {
    resolveComponent('HopHomeButtonContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopHomeButtonBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ '@/page-components/button/ui/BasicStyle.vue').then((result) => {
    resolveComponent('HopHomeButtonBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopHomeButtonGroupContent'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ '@/page-components/button/ui/GroupContent.vue').then((result) => {
    resolveComponent('HopHomeButtonGroupContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopHomeButtonGroupBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ '@/page-components/button/ui/BasicStyle.vue').then((result) => {
    resolveComponent('HopHomeButtonGroupBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopHorizontalMenuContent'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ '@/page-components/menu/ui/Content').then((result) => {
    resolveComponent('HopHorizontalMenuContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopHorizontalMenuBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ './horizontal-menu/ui/BasicStyle').then((result) => {
    resolveComponent('HopHorizontalMenuBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopIconListContent'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ './icon-list/ui/Content.vue').then((result) => {
    resolveComponent('HopIconListContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopIconListBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ './icon-list/ui/BasicStyle.vue').then((result) => {
    resolveComponent('HopIconListBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopIconContent'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ './icon/ui/Content.vue').then((result) => {
    resolveComponent('HopIconContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopIconBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ './icon/ui/BasicStyle.vue').then((result) => {
    resolveComponent('HopIconBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopImageContent'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ './image/ui/Content.vue').then((result) => {
    resolveComponent('HopImageContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopImageBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ './image/ui/BasicStyle.vue').then((result) => {
    resolveComponent('HopImageBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopLinkGroupContent'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ './link/ui/GroupContent.vue').then((result) => {
    resolveComponent('HopLinkGroupContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopLinkContent'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ './link/ui/Content.vue').then((result) => {
    resolveComponent('HopLinkContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopLinkBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ './link/ui/BasicStyle.vue').then((result) => {
    resolveComponent('HopLinkBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopLogoContent'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ './logo/ui/Content.vue').then((result) => {
    resolveComponent('HopLogoContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopLogoBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ './logo/ui/BasicStyle.vue').then((result) => {
    resolveComponent('HopLogoBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopMobileMenuContent'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ './menu/children/mobile-menu/ui/Content').then((result) => {
    resolveComponent('HopMobileMenuContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopNavigationContent'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ './navigation/ui/Content.vue').then((result) => {
    resolveComponent('HopNavigationContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopNavigationBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ './navigation/ui/BasicStyle.vue').then((result) => {
    resolveComponent('HopNavigationBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopPageTitleContent'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ './page-title/ui/Content.vue').then((result) => {
    resolveComponent('HopPageTitleContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopPageTitleBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ './page-title/ui/BasicStyle.vue').then((result) => {
    resolveComponent('HopPageTitleBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopRowContent'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ './row/ui/Content').then((result) => {
    resolveComponent('HopRowContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopRowBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ './row/ui/BasicStyle').then((result) => {
    resolveComponent('HopRowBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopDownArrowScrollButtonContent'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ '@/page-components/scroll-to/slots/button/ui/Content.vue').then((result) => {
    resolveComponent('HopDownArrowScrollButtonContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopDownArrowScrollButtonBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ '@/page-components/button/ui/BasicStyle.vue').then((result) => {
    resolveComponent('HopDownArrowScrollButtonBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopDownArrowScrollIconContent'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ '@/page-components/scroll-to/sub-components/down-arrow/slots/icon/ui/Content.vue').then((result) => {
    resolveComponent('HopDownArrowScrollIconContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopDownArrowScrollIconBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ '@/page-components/icon/ui/BasicStyle.vue').then((result) => {
    resolveComponent('HopDownArrowScrollIconBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopSearchContent'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ './search/ui/Content.vue').then((result) => {
    resolveComponent('HopSearchContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopSearchBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ './search/ui/BasicStyle.vue').then((result) => {
    resolveComponent('HopSearchBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopSectionContent'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ './section/ui/Content.vue').then((result) => {
    resolveComponent('HopSectionContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopSectionBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ './section/ui/BasicStyle.vue').then((result) => {
    resolveComponent('HopSectionBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopSocialIconsContent'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ './social-icons/ui/Content.vue').then((result) => {
    resolveComponent('HopSocialIconsContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopSocialIconsBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ './social-icons/ui/BasicStyle.vue').then((result) => {
    resolveComponent('HopSocialIconsBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopSpacerContent'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ './spacer/ui/Content.vue').then((result) => {
    resolveComponent('HopSpacerContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopSpacerBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ './spacer/ui/BasicStyle.vue').then((result) => {
    resolveComponent('HopSpacerBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopTextContent'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ './text/ui/Content.vue').then((result) => {
    resolveComponent('HopTextContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopTextBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "panels" */ './text/ui/BasicStyle.vue').then((result) => {
    resolveComponent('HopTextBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopBlogPostsContent'] = (resolve) => {
  import(/* webpackChunkName: "blog" */ './blog-posts/ui/Content.vue').then((result) => {
    resolveComponent('HopBlogPostsContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopBlogPostsBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "blog" */ './blog-posts/ui/BasicStyle.vue').then((result) => {
    resolveComponent('HopBlogPostsBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopArchiveNavButtonContent'] = (resolve) => {
  import(/* webpackChunkName: "blog" */ './blog/archive/archive-nav-button/ui/Content.vue').then((result) => {
    resolveComponent('HopArchiveNavButtonContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopArchiveNavButtonBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "blog" */ './blog/archive/archive-nav-button/ui/BasicStyle.vue').then((result) => {
    resolveComponent('HopArchiveNavButtonBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopArchivePaginationContent'] = (resolve) => {
  import(/* webpackChunkName: "blog" */ './blog/archive/archive-pagination/ui/Content.vue').then((result) => {
    resolveComponent('HopArchivePaginationContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopArchivePaginationBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "blog" */ './blog/archive/archive-pagination/ui/BasicStyle.vue').then((result) => {
    resolveComponent('HopArchivePaginationBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopArchiveLoopBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "blog" */ '@/page-components/blog/loop/ui/BasicStyle').then((result) => {
    resolveComponent('HopArchiveLoopBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopArchiveLoopContent'] = (resolve) => {
  import(/* webpackChunkName: "blog" */ '@/page-components/blog/loop/ui/Content.vue').then((result) => {
    resolveComponent('HopArchiveLoopContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopBlogListContent'] = (resolve) => {
  import(/* webpackChunkName: "blog" */ './blog/blog-posts/ui/Content.vue').then((result) => {
    resolveComponent('HopBlogListContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopLoopItemContent'] = (resolve) => {
  import(/* webpackChunkName: "blog" */ './blog/loop/ui/LoopItemContent.vue').then((result) => {
    resolveComponent('HopLoopItemContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopLoopItemBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "blog" */ './blog/loop/ui/BasicStyle.vue').then((result) => {
    resolveComponent('HopLoopItemBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopPostCategoriesContent'] = (resolve) => {
  import(/* webpackChunkName: "blog" */ './blog/post/categories/ui/Content.vue').then((result) => {
    resolveComponent('HopPostCategoriesContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopPostCategoriesBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "blog" */ './blog/post/categories/ui/BasicStyle.vue').then((result) => {
    resolveComponent('HopPostCategoriesBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopPostCommentFormContent'] = (resolve) => {
  import(/* webpackChunkName: "blog" */ './blog/post/comment-form/ui/Content.vue').then((result) => {
    resolveComponent('HopPostCommentFormContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopPostCommentFormBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "blog" */ './blog/post/comment-form/ui/BasicStyle.vue').then((result) => {
    resolveComponent('HopPostCommentFormBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopPostCommentsContent'] = (resolve) => {
  import(/* webpackChunkName: "blog" */ './blog/post/comments/ui/Content.vue').then((result) => {
    resolveComponent('HopPostCommentsContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopPostCommentsBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "blog" */ './blog/post/comments/ui/BasicStyle.vue').then((result) => {
    resolveComponent('HopPostCommentsBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopPostContentContent'] = (resolve) => {
  import(/* webpackChunkName: "blog" */ './blog/post/content/ui/Content.vue').then((result) => {
    resolveComponent('HopPostContentContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopPostContentBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "blog" */ './blog/post/content/ui/BasicStyle.vue').then((result) => {
    resolveComponent('HopPostContentBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopPostExcerptContent'] = (resolve) => {
  import(/* webpackChunkName: "blog" */ './blog/post/excerpt/ui/Content.vue').then((result) => {
    resolveComponent('HopPostExcerptContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopPostExcerptBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "blog" */ './blog/post/excerpt/ui/BasicStyle.vue').then((result) => {
    resolveComponent('HopPostExcerptBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopPostLoopContent'] = (resolve) => {
  import(/* webpackChunkName: "blog" */ './blog/post/loop/ui/Content.vue').then((result) => {
    resolveComponent('HopPostLoopContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopPostMetaContent'] = (resolve) => {
  import(/* webpackChunkName: "blog" */ './blog/post/meta/ui/Content.vue').then((result) => {
    resolveComponent('HopPostMetaContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopPostMetaBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "blog" */ './blog/post/meta/ui/BasicStyle.vue').then((result) => {
    resolveComponent('HopPostMetaBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopPostNavButtonContent'] = (resolve) => {
  import(/* webpackChunkName: "blog" */ './blog/post/nav-button/ui/Content.vue').then((result) => {
    resolveComponent('HopPostNavButtonContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopPostNavButtonBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "blog" */ './blog/post/nav-button/ui/BasicStyle.vue').then((result) => {
    resolveComponent('HopPostNavButtonBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopPostReadMoreContent'] = (resolve) => {
  import(/* webpackChunkName: "blog" */ './blog/post/read-more/ui/Content').then((result) => {
    resolveComponent('HopPostReadMoreContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopPostTagsContent'] = (resolve) => {
  import(/* webpackChunkName: "blog" */ './blog/post/tags/ui/Content.vue').then((result) => {
    resolveComponent('HopPostTagsContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopPostTagsBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "blog" */ './blog/post/tags/ui/BasicStyle.vue').then((result) => {
    resolveComponent('HopPostTagsBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopPostThumbnailContent'] = (resolve) => {
  import(/* webpackChunkName: "blog" */ './blog/post/thumbnail/ui/Content.vue').then((result) => {
    resolveComponent('HopPostThumbnailContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopPostThumbnailBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "blog" */ './blog/post/thumbnail/ui/BasicStyle.vue').then((result) => {
    resolveComponent('HopPostThumbnailBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopPostTitleContent'] = (resolve) => {
  import(/* webpackChunkName: "blog" */ './blog/post/title/ui/Content.vue').then((result) => {
    resolveComponent('HopPostTitleContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopPostTitleBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "blog" */ './blog/post/title/ui/BasicStyle.vue').then((result) => {
    resolveComponent('HopPostTitleBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopWidgetAreaContent'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/ui/Content.vue').then((result) => {
    resolveComponent('HopWidgetAreaContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopWidgetAreaBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/ui/BasicStyle.vue').then((result) => {
    resolveComponent('HopWidgetAreaBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopArchivesWidgetContent'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/widgets/ui/ContentPanel.vue').then((result) => {
    resolveComponent('HopArchivesWidgetContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopArchivesWidgetBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/widgets/ui/BasicStyleList.vue').then((result) => {
    resolveComponent('HopArchivesWidgetBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopAudioWidgetContent'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/widgets/ui/ContentPanel.vue').then((result) => {
    resolveComponent('HopAudioWidgetContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopAudioWidgetBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/widgets/ui/BasicStyleGeneral.vue').then((result) => {
    resolveComponent('HopAudioWidgetBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopCalendarWidgetContent'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/widgets/ui/ContentPanel.vue').then((result) => {
    resolveComponent('HopCalendarWidgetContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopCalendarWidgetBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/widgets/ui/BasicStyleGeneral.vue').then((result) => {
    resolveComponent('HopCalendarWidgetBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopCategoriesWidgetContent'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/widgets/ui/ContentPanel.vue').then((result) => {
    resolveComponent('HopCategoriesWidgetContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopCategoriesWidgetBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/widgets/ui/BasicStyleList.vue').then((result) => {
    resolveComponent('HopCategoriesWidgetBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopCustomHtmlWidgetContent'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/widgets/ui/ContentPanel.vue').then((result) => {
    resolveComponent('HopCustomHtmlWidgetContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopCustomHtmlWidgetBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/widgets/ui/BasicStyleGeneral.vue').then((result) => {
    resolveComponent('HopCustomHtmlWidgetBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopGalleryWidgetContent'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/widgets/ui/ContentPanel.vue').then((result) => {
    resolveComponent('HopGalleryWidgetContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopGalleryWidgetBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/widgets/ui/BasicStyleGeneral.vue').then((result) => {
    resolveComponent('HopGalleryWidgetBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopImageWidgetContent'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/widgets/ui/ContentPanel.vue').then((result) => {
    resolveComponent('HopImageWidgetContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopImageWidgetBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/widgets/ui/BasicStyleGeneral.vue').then((result) => {
    resolveComponent('HopImageWidgetBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopMetaWidgetContent'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/widgets/ui/ContentPanel.vue').then((result) => {
    resolveComponent('HopMetaWidgetContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopMetaWidgetBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/widgets/ui/BasicStyleGeneral.vue').then((result) => {
    resolveComponent('HopMetaWidgetBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopNavigationMenuWidgetContent'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/widgets/ui/ContentPanel.vue').then((result) => {
    resolveComponent('HopNavigationMenuWidgetContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopNavigationMenuWidgetBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/widgets/ui/BasicStyleGeneral.vue').then((result) => {
    resolveComponent('HopNavigationMenuWidgetBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopPagesWidgetContent'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/widgets/ui/ContentPanel.vue').then((result) => {
    resolveComponent('HopPagesWidgetContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopPagesWidgetBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/widgets/ui/BasicStyleGeneral.vue').then((result) => {
    resolveComponent('HopPagesWidgetBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopRecentCommentsWidgetContent'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/widgets/ui/ContentPanel.vue').then((result) => {
    resolveComponent('HopRecentCommentsWidgetContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopRecentCommentsWidgetBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/widgets/ui/BasicStyleList.vue').then((result) => {
    resolveComponent('HopRecentCommentsWidgetBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopRecentPostWidgetContent'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/widgets/ui/ContentPanel.vue').then((result) => {
    resolveComponent('HopRecentPostWidgetContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopRecentPostWidgetBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/widgets/ui/BasicStyleList.vue').then((result) => {
    resolveComponent('HopRecentPostWidgetBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopRssWidgetContent'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/widgets/ui/ContentPanel.vue').then((result) => {
    resolveComponent('HopRssWidgetContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopRssWidgetBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/widgets/ui/BasicStyleGeneral.vue').then((result) => {
    resolveComponent('HopRssWidgetBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopSearchWidgetContent'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/widgets/ui/ContentPanel.vue').then((result) => {
    resolveComponent('HopSearchWidgetContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopSearchWidgetBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/widgets/search/ui/BasicStyle.vue').then((result) => {
    resolveComponent('HopSearchWidgetBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopTagCloudWidgetContent'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/widgets/ui/ContentPanel.vue').then((result) => {
    resolveComponent('HopTagCloudWidgetContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopTagCloudWidgetBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/widgets/ui/BasicStyleGeneral.vue').then((result) => {
    resolveComponent('HopTagCloudWidgetBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopTextWidgetContent'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/widgets/ui/ContentPanel.vue').then((result) => {
    resolveComponent('HopTextWidgetContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopTextWidgetBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/widgets/ui/BasicStyleGeneral.vue').then((result) => {
    resolveComponent('HopTextWidgetBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopVideoWidgetContent'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/widgets/ui/ContentPanel.vue').then((result) => {
    resolveComponent('HopVideoWidgetContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopVideoWidgetBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/widgets/ui/BasicStyleGeneral.vue').then((result) => {
    resolveComponent('HopVideoWidgetBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopWidgetWooActiveProductFiltersContent'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/widgets/ui/ContentPanel.vue').then((result) => {
    resolveComponent('HopWidgetWooActiveProductFiltersContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopWidgetWooActiveProductFiltersBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/widgets/ui/BasicStyleGeneral.vue').then((result) => {
    resolveComponent('HopWidgetWooActiveProductFiltersBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopWidgetWooCartContent'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/widgets/ui/ContentPanel.vue').then((result) => {
    resolveComponent('HopWidgetWooCartContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopWidgetWooCartBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/widgets/ui/BasicStyleGeneral.vue').then((result) => {
    resolveComponent('HopWidgetWooCartBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopWidgetWooFilterProductsByAttributeContent'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/widgets/ui/ContentPanel.vue').then((result) => {
    resolveComponent('HopWidgetWooFilterProductsByAttributeContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopWidgetWooFilterProductsByAttributeBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/widgets/ui/BasicStyleGeneral.vue').then((result) => {
    resolveComponent('HopWidgetWooFilterProductsByAttributeBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopWidgetWooFilterProductsByPriceContent'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/widgets/ui/ContentPanel.vue').then((result) => {
    resolveComponent('HopWidgetWooFilterProductsByPriceContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopWidgetWooFilterProductsByPriceBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/widgets/ui/BasicStyleGeneral.vue').then((result) => {
    resolveComponent('HopWidgetWooFilterProductsByPriceBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopWidgetWooFilterProductsByRatingContent'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/widgets/ui/ContentPanel.vue').then((result) => {
    resolveComponent('HopWidgetWooFilterProductsByRatingContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopWidgetWooFilterProductsByRatingBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/widgets/ui/BasicStyleGeneral.vue').then((result) => {
    resolveComponent('HopWidgetWooFilterProductsByRatingBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopWidgetWooProductCategoriesContent'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/widgets/ui/ContentPanel.vue').then((result) => {
    resolveComponent('HopWidgetWooProductCategoriesContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopWidgetWooProductCategoriesBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/widgets/ui/BasicStyleGeneral.vue').then((result) => {
    resolveComponent('HopWidgetWooProductCategoriesBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopWidgetWooProductSearchContent'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/widgets/ui/ContentPanel.vue').then((result) => {
    resolveComponent('HopWidgetWooProductSearchContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopWidgetWooProductSearchBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/widgets/ui/BasicStyleGeneral.vue').then((result) => {
    resolveComponent('HopWidgetWooProductSearchBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopWidgetWooProductTagCloudContent'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/widgets/ui/ContentPanel.vue').then((result) => {
    resolveComponent('HopWidgetWooProductTagCloudContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopWidgetWooProductTagCloudBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/widgets/ui/BasicStyleGeneral.vue').then((result) => {
    resolveComponent('HopWidgetWooProductTagCloudBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopWidgetWooProductsByRatingContent'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/widgets/ui/ContentPanel.vue').then((result) => {
    resolveComponent('HopWidgetWooProductsByRatingContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopWidgetWooProductsByRatingBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/widgets/ui/BasicStyleGeneral.vue').then((result) => {
    resolveComponent('HopWidgetWooProductsByRatingBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopWidgetWooProductsContent'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/widgets/ui/ContentPanel.vue').then((result) => {
    resolveComponent('HopWidgetWooProductsContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopWidgetWooProductsBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/widgets/ui/BasicStyleGeneral.vue').then((result) => {
    resolveComponent('HopWidgetWooProductsBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopWidgetWooRecentProductReviewsContent'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/widgets/ui/ContentPanel.vue').then((result) => {
    resolveComponent('HopWidgetWooRecentProductReviewsContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopWidgetWooRecentProductReviewsBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/widgets/ui/BasicStyleGeneral.vue').then((result) => {
    resolveComponent('HopWidgetWooRecentProductReviewsBasicStyle',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopWidgetWooRecentViewedProductsContent'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/widgets/ui/ContentPanel.vue').then((result) => {
    resolveComponent('HopWidgetWooRecentViewedProductsContent',  result.default);
    resolve(result.default);
  })
}

ColibriRegisteredComponents['HopWidgetWooRecentViewedProductsBasicStyle'] = (resolve) => {
  import(/* webpackChunkName: "widget" */ './widget-area/widgets/ui/BasicStyleGeneral.vue').then((result) => {
    resolveComponent('HopWidgetWooRecentViewedProductsBasicStyle',  result.default);
    resolve(result.default);
  })
}
