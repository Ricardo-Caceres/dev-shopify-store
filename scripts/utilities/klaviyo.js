import Bugsnag from '@bugsnag/js';
import loadScript from './loadScript';

const scripts = {
  klaviyo: (companyId) => `https://static.klaviyo.com/onsite/js/klaviyo.js?company_id=${companyId}`,
  subscribe: () => '//a.klaviyo.com/media/js/public/klaviyo_subscribe.js',
};

const loadedScripts = {};

const getScript = (key, params = []) => {
  if (!(key in loadedScripts)) {
    loadedScripts[key] = loadScript(scripts[key](...params));
  }
  return loadedScripts[key];
};

const sendKlaviyoAnalytics = (params) => {
  // eslint-disable-next-line no-underscore-dangle
  window._learnq.push(params);
};

const identify = (email = localStorage.getItem('user_email')) => {
  const isUserIdentified = sessionStorage.getItem('isIdentifiedByKlaviyo');
  if (!isUserIdentified && email?.length) {
    sessionStorage.setItem('isIdentifiedByKlaviyo', true);
    sendKlaviyoAnalytics(['identify', { $email: email }]);
  }
};

const track = (params) => {
  sendKlaviyoAnalytics(['track', ...params]);
};

const viewedItem = (data) => {
  sendKlaviyoAnalytics(['trackViewedItem', data]);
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
      const userEmail = $form.find('[name="email"]').val();
      localStorage.setItem('user_email', userEmail);
      identify(userEmail);
      track(['Signed Up for Newsletter']);
    },
  });
}, (error) => logError('Failed to load Klaviyo subscribe', error));

export default (companyId) => getScript('klaviyo', [companyId]).then(() => ({
  initForm,
  track,
  identify,
  viewedItem,
}), (error) => logError('Failed to load Klaviyo script', error));
