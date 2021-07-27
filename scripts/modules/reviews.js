((theme, $, Yotpo) => {

  var yotpoLoaded = $.Deferred();

  /**
   * Checks for yotpo and resolves promise if its ready
   * Will attempt to hook into yotpo callback if they are available
   * If not it will try again later
   */
  function checkYotpo() {
    if(window.yotpo && window.yotpo.initialized) {
      yotpoLoaded.resolve();
    } else if (window.yotpo && window.yotpo.callbacks && window.yotpo.callbacks.ready) {
      window.yotpo.callbacks.ready.push(function() {
        yotpoLoaded.resolve();
      });
    } else {
      setTimeout(checkYotpo, 1000);
    }
  }

  checkYotpo();

  class Reviews {
    constructor(data, triggerClass, modal, productTile) {
      this.data = data;
      this.triggerClass = triggerClass;
      this.yotpoAPIKey = 'JFUcOzpzWT57kptH4XGwiYWt112oGxZcMfV8kbP6';
      this.productTile = productTile;
      this.productTiles = '';
      this.getProductTile = '';
      this.productRatings = '';
      this.trigger = '';
      this.modal = modal;

      yotpoLoaded.done(this.run.bind(this));
    }

    // ------------------------------
    //  Methods
    // ------------------------------

    run() {
      this.buildModalReviews();
    }

    get(id) {
      const yotpoURL = `https://api.yotpo.com/v1/widget/${this.yotpoAPIKey}/products/${id ? id : this.data.id}/reviews.json`;
      return fetch(yotpoURL)
        .then(response => response.json())
        .catch(err => console.log(err));
    }

    buildModalReviews() {
      if (!this.modal) {
        return;
      }

      if (this.modal.async) {
        this.trigger =  this.productTile.querySelector(this.modal.openModalTriggers);

        theme.modal.addTrigger($(this.trigger));

        if (!this.trigger) {
          return;
        }

        this.trigger.addEventListener('click', e => {
          this.buildModalReviewsContent(e);
        });

      } else {
        const triggers = [...document.querySelectorAll(this.modal.openModalTriggers)];
        triggers.forEach(trigger => {
          trigger.addEventListener('click', e => this.buildModalReviewsContent(e));
        });
      }
    }

    buildModalReviewsContent(e) {
      const productId = this.data.id;
      const productName = this.data.title;
      const productPrice = this.data.price;
      const starElements = [];

      this.get(productId).then(({ response: {
        bottomline: {
          average_score,
          total_review
        }
      }}) => {
        if (total_review > 0) {
          for (let index = 0; index < average_score; index++) {
            starElements.push('<span class="yotpo-icon yotpo-icon-star rating-star"></span>');
          }
        } else {
          for (let index = 0; index < 5; index++) {
            starElements.push('<span class="yotpo-icon yotpo-icon-empty-star yotpo-icon-star rating-star"></span>');
          }
        }

        const modalContentInstances = document.querySelectorAll(`div[data-modal-index="product-tile__review-box-${productId}"]`);

        const yotpoMainWidget = `
          <div class="yotpo yotpo-main-widget"
            data-product-id="${productId}"
            data-price="${productPrice}"
            data-currency="${theme.shop.currency}"
            data-name="${productName}"
            >
          </div>`;

        const content = `
          <div class="review-modal__header">
            <p class="review-modal__title">${productName} - Reseña</p>
            <span class="yotpo modal__star-count yotpo-stars">
              ${ starElements.map(el => `${el}`).join('') }
            </span>
            <span class="text-m">(${total_review})</span>
          </div>
          <div class="review-modal__main">
            ${yotpoMainWidget}
          <div>`;

        if (modalContentInstances.length) {
          modalContentInstances.forEach(modalContent => {
            modalContent.querySelector('.js-review-modal-content').innerHTML = content;
          })

          // If user is logged in, we prefill their username/email in the yotpo modal
          if(theme.shopify_customer) {
            window.yotpo.callbacks.ready.push(() => {
              modalContentInstances.forEach(modalContent => {
                this.setUsernameEmail(modalContent.querySelector('.js-review-modal-content'));
              })
            });
          }

          window.yotpo.refreshWidgets();
        }
        theme.modal.showModal(`product-tile__review-box-${productId}`);
      })
    }

    setUsernameEmail(container) {
      const usernameFields = container.querySelectorAll('.name-input .y-input');
      const emailFields = container.querySelectorAll('.email-input .y-input');

      usernameFields.forEach(usernameField => usernameField.value = theme.shopify_customer.name);
      emailFields.forEach(emailField => emailField.value = theme.shopify_customer.email);
    }
  }

  // ------------------------------
  //  Initiallization
  // ------------------------------

  theme.Reviews = Reviews;

})(window.theme = window.theme || {}, jQuery, window.Yotpo);
