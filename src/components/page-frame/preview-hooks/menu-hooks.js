import _ from '@/common/utils/lodash';
import wpRequestChangesetUpdate from '@/components/page-frame/wp-request-changeset-update';
import Vue from 'vue';

const debouncedMenuHasChanges = _.debounce(menuId => {
  Vue.$mainStore.dispatch('ui/wordpressMenuHasChanges', { menuId });
}, 100);

let triggerMenuUpdate = location => {
  wpRequestChangesetUpdate(parentApi => {
    parentApi.trigger('colibri-refresh-nav-menu', location);
  });
};

const hookIntoMenuPartialRefresh = () => {
  let api = window.wp.customize;
  let self = api.navMenusPreview;
  let Partial = self.NavMenuInstancePartial;

  Partial.prototype.refresh = function() {
    var partial = this,
      menuId,
      deferred = jQuery.Deferred();

    if (_.isNumber(partial.params.navMenuArgs.menu)) {
      menuId = partial.params.navMenuArgs.menu;
    } else if (
      partial.params.navMenuArgs.theme_location &&
      api.has(
        'nav_menu_locations[' + partial.params.navMenuArgs.theme_location + ']',
      )
    ) {
      menuId = api(
        'nav_menu_locations[' + partial.params.navMenuArgs.theme_location + ']',
      ).get();
    }
    if (!menuId) {
      triggerMenuUpdate(partial.params.navMenuArgs.theme_location);
      return deferred.promise();
    }

    let result = api.selectiveRefresh.Partial.prototype.refresh.call(partial);
    return result;
  };

  Partial.prototype.fallback = function() {
    triggerMenuUpdate(this.params.navMenuArgs.theme_location);
  };

  self.handleUnplacedNavMenuInstances = function(navMenuInstanceArgs) {
    var unplacedNavMenuInstances;
    unplacedNavMenuInstances = _.filter(
      _.values(self.data.navMenuInstanceArgs),
      function(args) {
        return !api.selectiveRefresh.partial.has(
          'nav_menu_instance[' + args.args_hmac + ']',
        );
      },
    );
    if (_.find(unplacedNavMenuInstances, navMenuInstanceArgs)) {
      triggerMenuUpdate(navMenuInstanceArgs.theme_location);

      return false;
    }
    return false;
  };

  self.onChangeNavMenuLocationsSetting = function() {
    var setting = this,
      hasNavMenuInstance;
    self.handleUnplacedNavMenuInstances({
      theme_location: setting._navMenuThemeLocation,
    });

    hasNavMenuInstance = !!_.find(_.values(self.data.navMenuInstanceArgs), {
      theme_location: setting._navMenuThemeLocation,
    });
    if (!hasNavMenuInstance) {
      triggerMenuUpdate(setting._navMenuThemeLocation);
    }
  };

  Partial.prototype.renderContent = function(placement) {
    let partial = this;

    api.selectiveRefresh.Partial.prototype.renderContent.call(
      partial,
      placement,
    );

    let menuSettingPattern = /^nav_menu_instance\[/;
    let partialId = partial.id;
    if (menuSettingPattern.test(partialId)) {
      let menu = placement.container.closest('.h-menu').get(0);
      if (menu && menu.__vue__) {
        let menuId = menu.__vue__.wordpressMenu;
        debouncedMenuHasChanges(menuId);
      }
    }
  };
};

export { hookIntoMenuPartialRefresh };
