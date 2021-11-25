/**
 * @typedef {string} AttributeName - Attribute name
 * @typedef {Function|*} AttributeDefault - Attribute default value
 * @typedef {Array.<AttributeName, AttributeDefault>} Attribute - Attribute definition
 */

/**
 * Article attributes
 *
 * @type {Attribute[]}
 */
export default [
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
