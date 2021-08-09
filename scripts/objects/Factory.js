/**
 * @typedef Attribute
 * @type {Array}
 * @property {string} 0 - attribute name.
 * @property {*} 1 - default value.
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
   * Load entity data
   *
   * @param {object} entity - Entity to load
   * @param {object} params - Parameters to pass to providers
   * @returns {object} Hydrated entity
   */
  load(entity, params = {}) {
    return Promise.all(this.providers.map((provider) => provider(params)))
      .then((dataSources) => this.hydrate(entity, Object.assign({}, ...dataSources)));
  }

  /**
   * Hydrate an entity
   *
   * @param {object} entity - Entity to hydrate
   * @param {object} data - Hydration data
   * @returns {object} Hydrated entity
   */
  hydrate(entity, data) {
    return this.attributes.reduce((object, attribute) => {
      const [key, defaultValue] = attribute;
      let value = key in data ? data[key] : entity[key];
      if (value === undefined) {
        value = typeof defaultValue === 'function' ? defaultValue(object) : defaultValue;
      }
      return { ...object, [key]: value };
    }, entity);
  }
}
