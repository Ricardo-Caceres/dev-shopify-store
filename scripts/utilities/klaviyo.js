import Bugsnag from '@bugsnag/js';
import loadScript from './loadScript';

const scripts = {
  klaviyo: (companyId) => `//static.klaviyo.com/onsite/js/klaviyo.js?company_id=${companyId}`,
  subscribe: () => '//a.klaviyo.com/media/js/public/klaviyo_subscribe.js',
};

const loadedScripts = {};

const getScript = (key, params = []) => {
  if (!(key in loadedScripts)) {
    loadedScripts[key] = loadScript(scripts[key](...params));
  }
  return loadedScripts[key];
};

const track = (params) => {
  // eslint-disable-next-line no-underscore-dangle
  window._learnq.push(params);
};

const logError = (message, error) => {
  Bugsnag.notify(new Error(message), (event) => {
    event.addMetadata('error', {
      error,
    });
  });
};

const initForm = (formId, params = {}) => getScript('subscribe').then(() => {
  window.KlaviyoSubscribe.attachToForms(`#${formId}`, {
    ...params,
    success: ($form) => {
      if (params.success) {
        params.success();
      }
      track(['identify', { $email: $form.find('[name="email"]').val() }]);
      track(['track', 'Signed Up for Newsletter']);
    },
  });
}, (error) => logError('Failed to load Klaviyo subscribe', error));

export default (companyId) => getScript('klaviyo', [companyId]).then(() => ({
  initForm,
  track,
}), (error) => logError('Failed to load Klaviyo script', error));
