import _ from '@/common/utils/lodash';

const WIDGET_WOO_ELEMENTS = {
  ACTIVE_PRODUCT_FILTERS: 'hop-widget-woo-active-product-filters',
  CART: 'hop-widget-woo-cart',
  FILTER_PRODUCTS_BY_ATTRIBUTE: 'hop-widget-woo-filter-products-by-attribute',
  FILTER_PRODUCTS_BY_PRICE: 'hop-widget-woo-filter-products-by-price',
  FILTER_PRODUCTS_BY_RATING: 'hop-widget-woo-filter-products-by-rating',
  PRODUCT_CATEGORIES: 'hop-widget-woo-product-categories',
  PRODUCT_SEARCH: 'hop-widget-woo-product-search',
  PRODUCT_TAG_CLOUD: 'hop-widget-woo-product-tag-cloud',
  PRODUCTS: 'hop-widget-woo-products',
  PRODUCTS_BY_RATING: 'hop-widget-woo-products-by-rating',
  RECENT_PRODUCT_REVIEWS: 'hop-widget-woo-recent-product-reviews',
  RECENT_VIEWED_PRODUCTS: 'hop-widget-woo-recent-viewed-products',
};

const WIDGET_WOO_COMPONENT_MAP_BY_WIDGET_SELECTOR = {
  widget_layered_nav_filters: WIDGET_WOO_ELEMENTS.ACTIVE_PRODUCT_FILTERS,
  widget_shopping_cart: WIDGET_WOO_ELEMENTS.CART,
  widget_layered_nav: WIDGET_WOO_ELEMENTS.FILTER_PRODUCTS_BY_ATTRIBUTE,
  widget_price_filter: WIDGET_WOO_ELEMENTS.FILTER_PRODUCTS_BY_PRICE,
  widget_rating_filter: WIDGET_WOO_ELEMENTS.FILTER_PRODUCTS_BY_RATING,
  widget_product_categories: WIDGET_WOO_ELEMENTS.PRODUCT_CATEGORIES,
  widget_product_search: WIDGET_WOO_ELEMENTS.PRODUCT_SEARCH,
  widget_product_tag_cloud: WIDGET_WOO_ELEMENTS.PRODUCT_TAG_CLOUD,
  widget_products: WIDGET_WOO_ELEMENTS.PRODUCTS,
  widget_top_rated_products: WIDGET_WOO_ELEMENTS.PRODUCTS_BY_RATING,
  widget_recent_reviews: WIDGET_WOO_ELEMENTS.RECENT_PRODUCT_REVIEWS,
  widget_recently_viewed_products: WIDGET_WOO_ELEMENTS.RECENT_VIEWED_PRODUCTS,
};
const WIDGET_WOO_COMPONENT_MAP_BY_COMPONENT_NAME = _.invert(
  WIDGET_WOO_COMPONENT_MAP_BY_WIDGET_SELECTOR,
);
const WIDGET_WOO_LABELS = {};

export {
  WIDGET_WOO_COMPONENT_MAP_BY_WIDGET_SELECTOR,
  WIDGET_WOO_COMPONENT_MAP_BY_COMPONENT_NAME,
  WIDGET_WOO_LABELS,
  WIDGET_WOO_ELEMENTS,
};
