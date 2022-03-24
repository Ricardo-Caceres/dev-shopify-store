export default class Storage {
  constructor(storage, key, expires = 0) {
    this.storage = storage;
    this.key = key;
    this.expires = expires;
    this.expiryKey = `${this.key}_expiry`;
  }

  get() {
    if (this.expires) {
      const expiry = Number(this.storage.getItem(this.expiryKey));
      if (new Date().getTime() > expiry) {
        this.remove(this.key);
        this.remove(this.expiryKey);
        return null;
      }
    }
    return this.storage.getItem(this.key);
  }

  getJSON() {
    try {
      return JSON.parse(this.get());
    } catch (error) {
      console.warn(error);
      return null;
    }
  }

  set(value) {
    try {
      this.storage.setItem(this.key, value);
      if (this.expires) {
        this.storage.setItem(this.expiryKey, new Date().getTime() + this.expires * 1000);
      }
    } catch (error) {
      window.console.error(`Could not store ${this.key}`, error);
    }
  }

  setJSON(value) {
    this.set(JSON.stringify(value));
  }

  remove() {
    this.storage.removeItem(this.key);
  }
}
