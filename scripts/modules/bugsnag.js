((theme, Bugsnag, Vue) => {
  Bugsnag.start({
    apiKey: 'b84e7cbc9eb7df0f915959f058d52193',
    plugins: [new BugsnagPluginVue()]
  });

  Bugsnag.getPlugin('vue')
    .installVueErrorHandler(Vue);

  const customer = theme.shopify_customer;
  if (customer) {
    Bugsnag.setUser(customer.id, customer.email, `${customer.first_name} ${customer.last_name}`);
  }
})(window.theme = window.theme || {}, Bugsnag, Vue);
