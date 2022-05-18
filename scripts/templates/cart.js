import { load } from '../utilities/vue';
import CartPage from '../instances/CartPage';
import CartRepository from '../objects/Cart/Repository';

import '../../styles/templates/cart.scss';

load({
  cart: () => CartRepository.getCart().then((cart) => {
    CartPage.data.cart = cart;
    return CartPage;
  }),
});
