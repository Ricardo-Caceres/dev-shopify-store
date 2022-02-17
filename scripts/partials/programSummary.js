const threshhold = 89;
const programSummary = document.getElementById('shopify-section-membership_summary');
if (window.location.href.includes('#program-summary') && programSummary) {
  window.scrollBy({
    top: programSummary.offsetTop - threshhold,
    left: 0,
    behavior: 'smooth',
  });
}
