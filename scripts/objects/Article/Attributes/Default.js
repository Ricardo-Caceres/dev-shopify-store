/**
 * @typedef Attribute
 * @type {Array}
 * @property {string} 0 - attribute name.
 * @property {*} 1 - default value.
 */

/**
 * Article attributes
 *
 * @type {Attribute[]}
 */
export default [
  ['metafields', {}],
  ['author', ''],
  ['comments', []],
  ['comments_count', 0],
  ['comments_enabled?', false],
  ['comment_post_url', ''],
  ['content', ''],
  ['created_at', new Date(-1).toISOString()],
  ['handle', ''],
  ['id', 0],
  ['image', null],
  ['moderated', false],
  ['published_at', new Date(-1).toISOString()],
  ['tags', []],
  ['title', ''],
  ['updated_at', new Date(-1).toISOString()],
  ['url', ''],
  ['user', null],
];
