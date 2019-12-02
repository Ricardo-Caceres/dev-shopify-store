(($, theme) => {
  const tooltip = Object.freeze({
    selector: '.js-tooltip',
    content: '.tooltip-content',
    data: {
      id: 'tooltip-target'
    },
  });

  theme.createTooltip = function(tooltip_el) {
    let $this = $(tooltip_el);
    let tooltip_ref = $this.get(0);
    let tooltip_id = $this.data(tooltip.data.id);
    let tooltip_content = tooltip_id ? $(tooltip_id).clone() : $this.siblings(tooltip.content).clone();

    tippy(tooltip_ref, {
      arrow: true,
      html: tooltip_content.get(0),
      offset: '10, 10',
      placement: 'top',
      theme: 'custom',
      trigger: 'click',
      zIndex: '998'
    });
  }

  function init() {
    $(tooltip.selector).each(function() {
      theme.createTooltip(this);
    });
  };

  $(function() {
    init();
  });
})(jQuery, window.theme = window.theme || {});
