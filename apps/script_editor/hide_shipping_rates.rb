# Shipping rate codes
PICKUP_RATE_CODE = 'Recolección en tienda'
DELIVERY_RATE_CODE = 'Envío estándar'

# Cart line item properties
FULFILLMENT_TYPE_PROPERTY = '_fulfillment_type'

# Cart fulfillment types
PICKUP_FULFILLMENT_TYPE = 'in_store_pickup'
DELIVERY_FULFILLMENT_TYPE = 'delivery'

fulfillment_type = nil
if !Input.cart.line_items.first.nil?
  fulfillment_type = Input.cart.line_items.first.properties[FULFILLMENT_TYPE_PROPERTY]
end

shipping_rates = Input.shipping_rates.delete_if do |shipping_rate|
  if fulfillment_type == PICKUP_FULFILLMENT_TYPE
    next shipping_rate.code != PICKUP_RATE_CODE
  end

  next shipping_rate.code != DELIVERY_RATE_CODE
end

if Input.cart.customer and Input.cart.customer.tags.include?('customer::new') and Input.cart.line_items.first.properties['_customer'] == 'logged_in'
  shipping_rates.each { |rate| rate.apply_discount(rate.price, { message: 'Envío gratis' }) }
end

Output.shipping_rates = shipping_rates
