/**
 * @typedef {string} AttributeName - Attribute name
 * @typedef {Function|*} AttributeDefault - Attribute default value
 * @typedef {Array.<AttributeName, AttributeDefault>} Attribute - Attribute definition
 */

/**
 * @callback DataProvider
 * @param {object} entity - Entity to load
 * @param {object} params - Additional parameters
 * @returns {Promise}
 */

/**
 * Generic factory class.
 *
 * @abstract
 */
export default class Factory {
  /**
   * Create a factory.
   *
   * @param {Attribute[]} attributes - Attributes with default values
   * @param {DataProvider[]} providers - Data provider promises
   */
  constructor(attributes = [], providers = []) {
    this.attributes = attributes;
    this.providers = providers;
  }

  /**
   * Create a new entity
   *
   * @param {object} data - Hydration data
   * @returns {object} Hydrated entity
   */
  create(data = {}) {
    return this.hydrate({}, data);
  }

  /**
   * Load an entity
   *
   * @param {object} data - Hydration data
   * @param {object} params - Parameters to pass to providers
   * @returns {object} Hydrated entity
   */
  load(data = {}, params = {}) {
    return Promise.all(this.providers.map((provider) => provider(params)))
      .then((dataSources) => this.hydrate({}, Object.assign({ ...data }, ...dataSources)));
  }

  /**
   * Hydrate an entity
   *
   * @param {object} oldData - Existing data
   * @param {object} data - New data
   * @returns {object} Hydrated entity
   */
  hydrate(oldData, data) {
    return this.attributes.reduce((object, attribute) => {
      const [key, defaultValue] = attribute;
      let value = key in data ? data[key] : oldData[key];
      if (value === undefined) {
        value = typeof defaultValue === 'function' ? defaultValue(object) : defaultValue;
      }
      return { ...object, [key]: value };
    }, oldData);
  }
}
