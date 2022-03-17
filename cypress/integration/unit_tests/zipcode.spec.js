/* eslint-disable no-use-before-define */

describe('Zip code entry validation', () => {
  beforeEach(() => {
    cy.visit('');
  });

  it('allows for delivery or pickup for a valid zip code', () => {
    enterAndSubmitZipCode(33661);
    validateAndClickZipCodeContinueButton('start shopping');
    validateZipCodeStatus(33661, 'available', 'available');
  });

  it('does not allow delivery or pickup for an invalid zip code', () => {
    enterAndSubmitZipCode('00000');
    validateAndClickZipCodeContinueButton('continue without shopping');
    validateZipCodeStatus('00000', 'not available', 'not available');
  });

  it('shows error if zip code is not composed of digits', () => {
    enterAndSubmitZipCode('lhfds');

    cy.get('@zipCodeInput').then(($input) => {
      expect($input[0].validationMessage)
        .to
        .eq('Please match the requested format.');
    });
  });

  it('disables the continue button for zip code length less than 5', () => {
    // eslint-disable-next-line no-use-before-define
    enterZipCode(1111);
    cy.get('.trade-area__action')
      .should('be.disabled');
  });

  /**
   * Helper function to enter and submit zip code during zip code entry flow.
   *
   * @param {string} zipCode - Zip code to be entered.
   */
  function enterAndSubmitZipCode(zipCode) {
    enterZipCode(zipCode);

    cy.contains('.trade-area__action', 'continue')
      .should('be.visible')
      .click();
  }

  /**
   * Helper function to enter zip code during zip code entry flow.
   *
   * @param {string} zipCode - Zip code to be entered.
   */
  function enterZipCode(zipCode) {
    cy.get('.trade-area__zip', { timeout: 7000 })
      .as('zipCodeInput')
      .should('be.visible')
      .type(zipCode);
  }

  /**
   * Helper function to locate and click on a button during zip code entry flow.
   *
   * @param {string} buttonText - Button text attribute.
   */
  function validateAndClickZipCodeContinueButton(buttonText) {
    cy.contains('.trade-area__action', buttonText)
      .should('be.visible')
      .click();
  }

  /**
   * Helper function to validate delivery and pickup statuses during zip code entry flow.
   *
   * @param {string} zipCode - Zip code to be entered.
   * @param {string} deliveryStatus - Order delivery status
   * @param {string} pickupStatus - Order pickup status
   */
  function validateZipCodeStatus(zipCode, deliveryStatus, pickupStatus) {
    cy.get('[class ^= trade-bar__]')
      .within(() => {
        cy.contains('p:nth-child(1)', zipCode)
          .should('be.visible');
        cy.contains('p:nth-child(2)', deliveryStatus)
          .should('be.visible');
        cy.contains('p:nth-child(3)', pickupStatus)
          .should('be.visible');
      });
  }
});
