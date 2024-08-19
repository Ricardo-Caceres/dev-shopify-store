import Vue from 'vue';
import Vuelidate from 'vuelidate';
import {
  email, maxLength, minLength, numeric, required,
} from 'vuelidate/lib/validators';

Vue.use(Vuelidate);

const zipRegex = /^[0-9]{5}(?:-[0-9]{4})?$/; // US zip code
const phoneRegex = /^((\(\d{2}\))|(\d{2})){1}[-\s]?\d{4}[-\s]?\d{4}$/; // 10 digit Mexico format

// Validates Phone Number
const validatePhone = (value) => phoneRegex.test(value);

export default {
  address: {
    email: { required, email },
    firstName: { required },
    lastName: { required },
    address1: { required },
    address2: { required },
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
    latitude: { },
    longitude: { },
    phone: {
      required,
      validatePhone,
    },
  },
};
