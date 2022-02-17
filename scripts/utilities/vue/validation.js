import Vue from 'vue';
import Vuelidate from 'vuelidate';
import {
  email, maxLength, minLength, numeric, required,
} from 'vuelidate/lib/validators';

import axios from 'axios';

Vue.use(Vuelidate);

const { settings } = window.theme;

const zipRegex = /^[0-9]{5}(?:-[0-9]{4})?$/; // US zip code
const phoneRegex = /^(\+1[\s-]?)?((\(\d{3}\))|\d{3})[\s-]?\d{3}[\s-]?\d{4}$/; // 10 digit number or null

// Validates Phone Number
const testRegex = (value) => phoneRegex.test(value);
const validatePhone = async (value) => {
  if (!testRegex(value)) {
    return false;
  }
  const auth = {
    username: settings.twilioAccountSid,
    password: settings.twilioAuthToken,
  };
  const result = await axios.get(`${settings.twilioApiUrl}${value}?CountryCode=US`, { auth })
    .then(() => true)
    .catch(() => false);
  return Boolean(result);
};

export default {
  address: {
    email: { required, email },
    firstName: { required },
    lastName: { required },
    address1: { required },
    address2: {},
    city: { required },
    country: { required },
    province: { required },
    zip: {
      required,
      numeric,
      minLength: minLength(5),
      maxLength: maxLength(5),
      format: (value) => zipRegex.test(value),
    },
    phone: {
      required,
      validatePhone,
    },
  },
};
