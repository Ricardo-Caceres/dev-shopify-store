import Factory from '../Factory';
import DefaultAttributes from './Attributes/Default';
import AlgoliaArticlesProvider from './Providers/AlgoliaBlog';

/**
 * @constant {Factory} blogArticlesFactory - Blog factory with articles provider
 */
export const blogArticlesFactory = new Factory(DefaultAttributes, [AlgoliaArticlesProvider]);

/** @constant {Factory} blogFactory - Default blog factory */
const blogFactory = new Factory(DefaultAttributes);

export default blogFactory;
