function setActiveTab($tabs, $tabMarker) {
  if (!$tabs || $tabs.length == 0) {
    console.error('setActiveTab: No element passed.')
    return false;
  }
  // Extract tab param query from URL, if any
  let $activeTab;
  let params = theme.utils.getURLParams() || {};
  let tab = theme.template.name == 'addresses' ? 'addresses' : params.tab;
  window.onpopstate = function(event) {
    window.location.reload();
  };
  // Set the active tab based on the ID in the URL
  if (tab) {
    $activeTab = $tabs.children('a[href="#' + tab + '"]');
  }
  // Set active tab if no tab query in URL
  if (!$activeTab || $activeTab.length == 0) {
    $activeTab = $tabs.children('.js-tab').first();
  }
  // Activate tab and tab content
  let $activeTabContent = $($activeTab.attr('href')); // e.g. $('#orders')
  $activeTab.addClass('active');
  if (theme.utils.exists($activeTabContent)) {
    $activeTabContent.addClass('active').fadeIn('fast');
    // Add tab query to URL
    let tab_id = $activeTab.attr('href').replace(/^#/g, '');
    theme.utils.setURLParams({tab: tab_id}, {push_state: true});
  }
  //Move tab marker
  if ($tabMarker && $tabMarker.length == 1) {
    // Get x coordinate to move marker
    var x = $activeTab.position().left + parseInt($activeTab.css('margin-left'));
    // Slide marker
    $tabMarker.delay(1000).animate({ "width": $activeTab.width(), "left": x }, 'fast');
  }
}

function changeActiveTab($tab, $tabMarker) {
  if (!$tab || $tab.length == 0) {
    console.error('changeActiveTab: No element passed.')
    return false;
  }
  // Activate selected tab
  $('.js-tabs').children('.active').removeClass('active');
  $tab.addClass('active');
  // Show selected tab content
  let $activeTabContent = $($tab.attr('href'));
  $('.js-tab-content.active').removeClass('active').fadeOut('fast');
  $activeTabContent.addClass('active').fadeIn('fast').trigger('fade_in');
  // Add tab query to URL
  let tab_id = $tab.attr('href').replace(/^#/g, '');
  theme.utils.setURLParams({tab: tab_id}, {push_state: true});
  // Move tab marker
  if ($tabMarker && $tabMarker.length == 1) {
    // Get x coordinate
    let x = $tab.position().left + parseInt($tab.css('margin-left'));
    // Slide marker
    $tabMarker.animate({ "width": $tab.width(), "left": x }, 'fast');
  }
}

(($, theme) => {
  $('.account__flyout.js-flyout').on('flyout_open flyout_close', function() {
    if(theme.utils.exists($('.js-flyout.active'))) {
      setTimeout(function() {
        $('.navigation').addClass('navigation--flyout-open');
      }, 500);
    }
    else {
      $('.navigation').removeClass('navigation--flyout-open');
    }
  });

  if (theme.template.directory == 'customers') {
    let $accountTabs = $('.js-tabs');
    let $tabMarker = $('.js-tab-marker');
    if ($accountTabs.length == 1) {
      $(setActiveTab.bind(this, $accountTabs, $tabMarker));
    }
    $('.js-tab', $accountTabs).click(function(e) {
      e.preventDefault();
      changeActiveTab($(this), $tabMarker);
    });
    // Toggle order details
    $('.btn-order-details').click(function() {
      let button_id = $(this).attr('id');
      if ($(this).hasClass('active')) {
        $(this).removeClass('active');
        $('[data-order="' + button_id + '"]').removeClass('active');
        $('[data-order-details="' + button_id + '"]').removeClass('active').slideUp('slow');
      }
      else {
        $(this).addClass('active');
        $('[data-order="' + button_id + '"]').addClass('active');
        $('[data-order-details="' + button_id + '"]').addClass('active').slideDown('slow');
      }
    });
  }

  // Password match registration form
  if (theme.template.name == 'login' || theme.template.name == 'register') {
    let $registration_form = $('#create_customer');
    let $pw = $registration_form.find('#register_password');
    let $confirm_pw = $registration_form.find('#confirm_password');

    let validatePassword = function() {
      if ($pw.val() !== $confirm_pw.val()) {
        $confirm_pw.get(0).setCustomValidity('Las contraseñas no coinciden.');
        $confirm_pw.addClass('input-error');
        console.log('no match', $pw.val(), $confirm_pw.val());
      } else {
        $confirm_pw.get(0).setCustomValidity('');
        $confirm_pw.removeClass('input-error');
        console.log('match');
      }
    }

    $pw.on('change', validatePassword);
    $confirm_pw.on('keyup', validatePassword);
  }

  // Show all favorites on mobile
  let $favoritesMobile = $('#favorites_mobile');
  let $showAllFavorites = $favoritesMobile.find('.js-show-all');

  $showAllFavorites.on('click', function(event) {
    $favoritesMobile.find('.js-favorites-list li.hidden').removeClass('hidden');
    $(this).hide();
  });

  // Refresh slick
  $('.js-tab-content').on('fade_in', function(event) {
    if ($(this).hasClass('active')) {
      $('.js-tile-slider', $(this)).filter('.slick-initialized').slick('refresh');
    }
  });

  $('.js-wishlist-remove').on('click', function(e) {
    let $item = $(this).closest('.js-wishlist-item');
    $(document).off('wishlist_remove').on('wishlist_remove', function() {
      $item.remove();
      let $counter = $('.favorites-counter');
      let count = $counter.html() > 0 ? $counter.html() - 1 : 0;
      $counter.html(count);
    });
  });

  $(() => {
    // When an address modal closes, reset the form content
    $('.js-address-modal').on('modal_closed', event => {
      $('.js-set-default', event.target).get().forEach(element => {
        element.value = element.dataset.default;
        // Reset floating labels
        floatLabels.call(element);
      });
      // Reset checkboxes
      $('.js-set-default-checkbox', event.target).get().forEach(checkbox => {
        checkbox.checked = checkbox.dataset.default === 'checked';
      });
    })

    $('.js-accepts-marketing').on('change', event => {
      $(event.target).siblings('[name="customer[accepts_marketing]"]').val(event.target.checked ? 1 : 0);
    });

    $('.js-account-policy').on('change', event => {
      if($('.js-account-policy').prop('checked') == true ) {
        $('.js-account-submit').prop('disabled', false);
      } else {
        $('.js-account-submit').prop('disabled', true);
      }
    });

    $('.js-account-address-form').each((index, element) => {
      const country = element.querySelector('[name="address[country]"');
      const province = element.querySelector('[name="address[province]"');
      new Shopify.CountryProvinceSelector(country.id, province.id, {});

      /**
       * Temporary fix for MEAT-983
       *
       * We clear shipping address saved in session storage whenever we make any
       * edits to addresses from account page. Ensures that shipping address is
       * up to date when going through checkout
       */
      element.addEventListener("submit", () => {
        if (sessionStorage.getItem('checkout_data_shippingAddress')) {
          try {
            sessionStorage.removeItem('checkout_data_shippingAddress');
          } catch(err) {
            console.warn(err);
          }
        }
      });
    });
  })
})(jQuery, window.theme = window.theme || {});
