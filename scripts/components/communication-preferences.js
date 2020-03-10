((theme, Vue, $) => {
  const checkState = () => {
    const form = document.querySelector('.js-communications-preferences-form');
    const inputs = [...document.querySelectorAll('.js-communications-preferences-form input')];
    const closeIcon = document.querySelector('.communication-preferences__modal .js-close-modal');
    const saveModalBtn = document.querySelector('.js-save-communication-preferences');
    const cancelBtn = document.querySelector('.js-cancel-communication-preferences');
    const dontSaveBtn = document.querySelector('.js-dontsave-communication-preferences');
    const customerEmail = form.querySelector('[name="email"]').value;
    const promoEmailCheckbox = form.querySelector('[name="email-option2"]');

    let stateHasChanged = false;
    let linkTarget = '';

    const valueChanged = () => {
      stateHasChanged = true;
    }

    const resetInitialValue = () => {
      inputs.forEach(input => {
        const initialValue = input.dataset.initialValue;

        if (input.type === 'checkbox') {
          input.checked = initialValue === 'true';
        } else {
          input.value = initialValue;

          if (input.value) {
            input.classList.add('has-content');
          }
        }
      });
    };

    const saveInitialValue = () => {
      inputs.forEach(input => {
        if (input.type === 'checkbox') {
          input.dataset.initialValue = input.checked;
        } else {
          input.dataset.initialValue = input.value;

          if (input.value) {
            input.classList.add('has-content');
          }
        }
      });
    };

    const save = () => {
      savePreferences();

      stateHasChanged = false;
      saveInitialValue();

      const formChildrens = [...form.children];
      formChildrens.forEach(child => {
        if (!child.classList.contains('js-form-success')) child.style.opacity = '0';
        else child.classList.add('is-active');

        setTimeout(() => {
          if (!child.classList.contains('js-form-success')) child.style.opacity = '1';
          else child.classList.remove('is-active');
        }, 3300)
      });
    }

    const openModal = deferred => {
      theme.modal.showModal('communication-preferences');
      dontSaveBtn.addEventListener('click', () => deferred.resolve()); // allowRedirect
      saveModalBtn.addEventListener('click', () => deferred.reject(true)) // abortRedirect
      closeIcon.addEventListener('click', () => deferred.reject(false)); // abortRedirect

      return deferred.promise();
    };

    const verify = (event) => {
      event.stopPropagation();
      if (event.target.tagName != 'A' || !stateHasChanged) {
        return;
      }

      linkTarget = event.target;

      event.preventDefault();
      event.stopPropagation();
      const deferred = $.Deferred();

      openModal(deferred, event);

      $.when(deferred).then(allowRedirectCallback, abortRedirectCallback);
    };

    const allowRedirectCallback = () => {
      const href = $(linkTarget).attr('href');

      if ($(linkTarget).hasClass('js-tab')) {

        const params = theme.utils.getURLParams() || {};
        const tab = params.tab;
        const tab_id = href.replace(/^#/g, '');

        // Send to corresponding tab, close modal and reset change state.
        stateHasChanged = false;
        theme.utils.setURLParams({tab: tab_id}, {push_state: true});
        $(linkTarget).trigger('click');
        theme.modal.hideModal();
        resetInitialValue();
      } else {
        location.replace(location.origin + href);
      }
    }

    const abortRedirectCallback = (save_settings) => {
      theme.modal.hideModal();

      if (save_settings) {
        save();
      }
    }

    const loadPreferences = () => {
      return $.getJSON('/apps/meat-me/sub_status', {
        email: customerEmail
      }).then(response => {
        promoEmailCheckbox.checked = response.subscription_status;
        promoEmailCheckbox.dataset.initialValue = response.subscription_status;
      });
    }
    const savePreferences = () => {
      return $.ajax({
        url: '/apps/meat-me/sub_update',
        type: 'post',
        data: {
          email: customerEmail,
          subscription: promoEmailCheckbox.checked
        },
      });
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      save();
    });

    cancelBtn.addEventListener('click', (e) => {
      e.preventDefault();
      resetInitialValue();
    });

    $(document.body).on('click', 'a', () => { verify(event) })
    inputs.forEach(input => input.addEventListener('change', valueChanged));
    loadPreferences();
  }

  const communicationPreferencesModal = () => {
    const trigger = document.querySelector('.js-open-communication-preferences-modal')

    theme.modal.addTrigger($(trigger));
  }

  function init() {
    Vue.component('communication-preferences', {
      delimiters: ['${', '}'],
      mounted: function () {
        this.$nextTick(function () {
          communicationPreferencesModal();
          checkState();
        });
      },
      template: "#vue-communication-preferences"
    });
  }

  $(init);
})((window.theme = window.theme || {}), window.Vue, jQuery);
