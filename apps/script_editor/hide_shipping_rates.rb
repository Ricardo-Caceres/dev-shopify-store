# Shipping rate codes
PICKUP_RATE_CODE = 'In Store Pickup'
DELIVERY_RATE_CODE = 'Standard Shipping'

# Cart line item properties
FULFILLMENT_TYPE_PROPERTY = '_fulfillment_type'

# Cart fulfillment types
PICKUP_FULFILLMENT_TYPE = 'in_store_pickup'
DELIVERY_FULFILLMENT_TYPE = 'local'

fulfillment_type = nil
if !Input.cart.line_items.first.nil?
  fulfillment_type = Input.cart.line_items.first.properties[FULFILLMENT_TYPE_PROPERTY]
end

Output.shipping_rates = Input.shipping_rates.delete_if do |shipping_rate|
  if fulfillment_type == PICKUP_FULFILLMENT_TYPE
    next shipping_rate.code != PICKUP_RATE_CODE
  end

  next shipping_rate.code != DELIVERY_RATE_CODE
end
