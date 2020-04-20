document.addEventListener("DOMContentLoaded", () => {
  let qrElements = document.querySelectorAll('[data-qr-code]');

  qrElements.forEach(function (el) {
    let code = el.dataset.qrCode;


    new QRCode(el, {
      text: code,
      width: 160,
      height: 160,
    });
  });
});
