import { autocomplete } from '@algolia/autocomplete-js';
import { createQuerySuggestionsPlugin } from '@algolia/autocomplete-plugin-query-suggestions';
import AlgoliaSearch from 'algoliasearch';

import '../../styles/components/_autocomplete.scss';

import '@algolia/autocomplete-theme-classic/dist/theme.css';
import { disableBodyScroll, enableBodyScroll } from 'body-scroll-lock';

const {
  settings: { algolia_config: { id: appId, key: apiKey, query_suggestions_index: indexName } },
} = window.theme;

const searchClient = AlgoliaSearch(appId, apiKey);

const createUrl = (query) => {
  const urlParams = new URLSearchParams();
  urlParams.set('q', query);

  return `/search?${urlParams.toString()}`;
};

const search = (query) => {
  window.location.href = `${createUrl(query)}`;
};

const querySuggestionsPlugin = createQuerySuggestionsPlugin({
  searchClient,
  indexName,
  getSearchParams() {
    return {
      hitsPerPage: 10, // Note: Could be made as a theme setting
    };
  },
  transformSource({ source }) {
    return {
      ...source,
      onSelect({ state: { query } }) {
        search(query);
      },
    };
  },
});

export default {
  name: 'AutocompleteMobile',
  mounted() {
    autocomplete({
      container: '#autocompletemobile',
      panelContainer: '.autocomplete-results-mobile',
      placeholder: this.$t('search.placeholder'),
      openOnFocus: true,
      detachedMediaQuery: 'none',
      onSubmit: ({ state: { query } }) => search(query),
      classNames: {
        detachedContainer: 'autocomplete__overlay',
        detachedSearchButton: 'ax',
        detachedSearchButtonIcon: 'autocomplete-search__icon',
        form: 'autocomplete-search__form',
        item: 'autocomplete-search__item',
        panel: 'autocomplete-search__panel',
        submitButton: 'autocomplete-search__icon',
      },
      plugins: [querySuggestionsPlugin],
      onStateChange: ({ state: { isOpen } }) => this.toggleSearchMenu(isOpen),
    });
  },
  methods: {
    toggleSearchMenu(isOpenState) {
      const autocompleteResults = document.querySelector('.autocomplete-results-mobile');
      if (isOpenState) {
        disableBodyScroll(autocompleteResults);
      } else {
        enableBodyScroll(autocompleteResults);
      }
    },
  },
};
