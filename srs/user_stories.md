# Wild Fork Foods User Stories

## User Story Epic 🤔
### **UC X.Y**: As a customer/merchant, I can x...
User story description
1. Acceptance criteria 1
2. Acceptance criteria 2
3. AC 3
4. ....

---

## Theme 🎨

### **UC 1.1**: As a customer, I can view the site header.
Header

1. I can view the site logo
2. When I click on the site logo, I am redirected to the homepage
3. When I can click on a menu item I am redirected to it it's content.
4. I can view the search button
5. Given I am not logged, I can view the log in button
6. Given I am logged, I can view the account button
7. I can view the minicart
8. I can view the cart subtotal
9. I can view the trade area status
10. I can view the main navigation links
11. Given I am on a mobile device, I can view a hamburger menu

### **UC 1.2**: As a merchant, I can manage the site header.
Header Admin

1. I can set a link to a logo in a text field

### **UC 1.3**: As a customer, I can view the site navigation menu
Navigation Menu Desktop

1. I can view the navigation
2. GIven that I am hovering the link I can view a link's submenu and featured submenu.
3. When I click on a collection title I am redirected to the relevant page.

### **UC 1.4**: As a customer, I can view the site hamburger menu.
Navigation Menu Mobile

1. I can click the hamburger menu to open the flyout menu.
2. I can click the submenu titles to view it's content.
3. When I click on a sub-sub-menu item I am redirected to the relevant page.
4. Given that I am on mobile, I can click ""shop all"" to view a full collection.

### **UC 1.5**: As a merchant, I can manage the site navigation menu.
Navigation Menu Admin

1. I can add a header menu block.
2. I can add a header link block.

#### HEADER MENU
3. I can set the link text using a text field.
4. I can specify the link icon URL using a text field.
5. I can set the link description using a rich text field.
6. I can set a featured submenu using a link list picker.
7. I can set a submenu using a link list picker.
8. I can specific a submenu's icon by prefixing the title with "::" characters followed by the icon's name in the link list's navigation menu

#### HEADER LINK
9. I can set the link text using a text field.
10. I can set the link description using a rich text field.
11. I can set the link URL using a URL picker.
12. I can specificy the link icon URL using a text field.

### **UC 1.6**: As a customer, I view the announcement bar to be informed of news and promotions.
1. I can view the announcement bar at the top of every page.
2. When I scroll down the page, the announcement bar is not visible as part of the sticky header.
3. I can view up to 2 announcements: 1 promotional message and 1 account message.
4. Given that I am at mobile or tablet resolution, I can view the promotional message when the menu is closed and the account message when the menu is open.
5. Given that I am logged in, I can view a different promotional message.
6. Given that I am not logged in, the account message prompts me to log in or register.
7. Given that I am logged in, the account message indicates that free delivery is available.
8. Given that I am logged in, I can view a button to dismiss the announcement bar.
9. When I dismiss the announcement bar, it remains hidden for the remainder of my session.
10. Given that I have dismissed the announcement bar, when I log out and log in, the announcement bar is visible.

### **UC 1.7**: As an admin, I can manage the content of announcement bar.
1. I can enable the announcement bar using a checkbox.
2. I can set the promotional announcement for logged out customers using a richtext field.
3. I can set the promotional announcement for logged in customers using a richtext field.
4. I can set the account announcement for logged out customers using a richtext field.
5. I can set the account announcement for logged in customers using a richtext field.

### **UC 1.8**: As a customer, I can sign up for the newsletter.
Footer newsletter signup

1. I can sign up to the newsletter.
2. Given that I enter a valid email, I will see the success message.
3. Given that I enter an invalid email, I will see the error message.

### **UC 1.9**: As a customer, I can check out social media sites.
Footer Social

1. I can see the social links.
2. When I hover over a social link, the background color is the site's brand color.
3. Given that I click on a social link, it's content open's in a new tab.

### **UC 1.10**: As a customer, I can navigate the footer links
Footer Links

1. I can see the menus.
2. Given that I click on a menu link I am redirected to it's content.
3. I can see the copyright.

### **UC 1.11**: As a merchant, I can manage the site footer.
Footer Admin Social

1. I can set the facebook link.
2. I can set the instagram link.
3. I can set the youtube link.
4. GIven that a social url is not present, the link will not show on the front-end.

### **UC 1.12**: As a merchant, I can set footer menu navigation content
Footer Admin Menus

1. I can select a menu using a link list selector.
2. I can set the store logo url using a text field.

---

## Homepage 🏠

### **UC 2.1**: As a customer, I can view the basic section.
Basic Section

1. I can view the background image.
2. Given that there is no background image, I can view the background color.
3. I can view a parallax effect on the section.
4. When scroll to a section, I can see it fade in.

### **UC 2.2**: As a customer, I can view a basic section content.
Basic Section Content
1. I can view the title.
2. I can view the paragraph body text.
3. I can view the search bar.
4. I can view the image.
5. I can view the cta.
6. When I click on the cta, I am redirected to the corresponding page.

### **UC 2.3**: As a merchant, I can manage the basic section.
Basic Section Admin
1. I can set the desktop background-image using an image picker.
2. I can set the mobile background-image using an image picker.
3. GIven that no mobile backgrond image is set, the desktop image will be used.
4. Given that no desktop image is set, the desktop will not show a background image.
5. I can set the background-alignment using a select.
6. I can set a background color using a color-picker.
7. I can set the fade-in on scroll using a checkbox.
8. I can set the pop-out using a checkbox.
9. I can set the parallax using a checkbox. Only for pop-out.
10. I can set the light text using a checkbox.

### **UC 2.4**: As a merchant, I can update a basic section content blocks.
Basic Section Content Admin
1. I can set the heading text using textarea.
2. I can set the heading style using a select.
3. I can set the text using a text area.
4. I can add a search block
5. I can set the image with using an image picker.
6. I can set the text using a text field.
7. I can set the link using an URL picker.
8. I can set the link's style using a select.

---

## Products 🍔

### **UC 3.1**: As a customer, I can view the product info.
Product Info

1. I can see the name.
2. I can see the subtitle
3. I can see the portions.
4. I can see the price
5. I can see the weight.
6. Given the weight is variable, I can see a price estimation tooltip
7. Given a product is in stock, I can add it to cart
8. I can amend the quantity
9. I can see the more information link.

### **UC 3.2**: As a merchant, I can manage product info.
Product Info Admin

1. I can set the product title from the product's title
2. I can set the subtitle in the `wildfox.product_sub` metafield
3. I can set the portions for a product in the `wildfox.quantity_units_pieces` metafield
4. I can set whether a product is variable weight with the `wildfox.variable_weight` metafield
5. I can specify the product's weight in the `wildfox.net_weight` metafield
6. I can specify the price per weight unit in the `wildfox.price_per_unit` metafield
7. I can set the price shown to the user in the `wildfox.display_price` metafield

### **UC 3.3**: As a customer, I can view the product gallery.
Product Gallery

1. I can view the product gallery.
2. I can click on the arrows to change the image.
3. I can click on the dots to change the image.
4. I can click on the image to zoom in.

### **UC 3.4**: As a merchant, I can manage the product gallery.
Product Gallery Admin

1. I can add images to the product gallery by adding images to a product
2. I can update the alt text for an image by setting the alt text on an image

### **UC 3.5**: As a customer, I can view product reviews.
1. Given that a product has a least 1 review, I can view the rating summary and the review count on the product tile.
2. Given that I am viewing a product tile within my account, I can view a link to write a review.
3. When I click on a link to write a review, I can review a product within a modal.

---

## Collections 📚

### **UC 4.1**: As a customer, I can view the collection information.
Collection Header

1. I can view a collection title
2. I can view a collection image

### **UC 4.2**: As a merchant, I can manage the collection information.
Collection Header Admin

1. I can set the collection title from the collection title field
2. I can set the collection image from the collection image picker

### **UC 4.3**: As a customer, I can view the product tiles.
Product Tiles

1. I can see a product's image
2. When I hover over the image, I can view an alternate image
3. I can see a product's title
4. I can see a product's subtitle
5. I can see the number of pieces in a product
6. I can see the fixed or variable weight of a product
7. I can see the price per weight unit
8. I can see the price of the product
9. Given the weight is variable, I can see a price estimation tooltip
10. Given a product is in stock, I can add it to cart

### **UC 4.4**: As a merchant, I can manage the product tiles.
Product Tiles Admin

1. I can set the alternate image in the `wildfox.alternate_image` metafield

---

## Account 👤

### **UC 5.1**: As a customer, I can register for an account or log in to my existing account.
1. I can view the page title and description.
2. I can view the login form.
3. When I click on the "Forgot Password" link, I can view the password recovery form.
4. I can view the registration form.
5. When I click on the "See All Benefits" link, I am redirected to the "My Wild Fork" page.


### **UC 5.2**: As a customer, I can view membership benefits during the checkout flow.
1. Given that I am not logged in, I can view a "Join/Log in" link in the cart flyout.
2. Given that I am not logged in, I can view that free delivery is locked in the cart flyout.
3. Given that I am not logged in, I can view a "Join/Log in" link on the cart page.
4. Given that I am not logged in, I can view that free delivery is locked on the cart page.
5. Given that I am not logged in, I can view a "Join/Log in" link in the first page of the checkout.

### **UC 5.3**: As a customer, I can access my account to view my personal information.
1. Given that I am logged in, I can view the customer account pages.
2. Given that I am on an account page, I can view an account announcement.
3. When I close the account announcement, it is hidden for the rest of my customer session.
4. I can view my name and account ID (email) in the account sidebar.
5. I can view the account navigation links.
6. When I click on an account navigation link, I am redirected to the corresponding page.
7. Given that I am on the "My Orders" page, I can view a summary of all my orders sorted from newest to oldest.
8. When I click on the "Order Details" link, I can show or hide the details of an order.
9. Given that I am on the "My Addresses" page, I can view all my addresses.
10. When I click on the "Add New Address" button, the new address form appears.
11. When I click on the "Edit" button, the edit address modal appears.
12. When I click on the "Save" button, the page reloads and the updated addresses appear.
13. When I click on the "Delete" button, a confirmation prompt appears.
14. When I confirm address deletion, the page reloads and the address is deleted.

### **UC 5.4**: As a customer, I can view a membership section on the home page.
1. Given that I on the home page, I can view the membership section.
2. I can view the section title, text and links.
3. When I click on a link, I am redirected to the corresponding page.

### **UC 5.5**: As an admin, I can manage the membership section on the home page.
1. I can manage the section title using a text field.
2. I can manage the section content using a richtext field.
3. I can add links to the section using blocks.
4. I can set the link label using a text field.
5. I can set the link URL using a URL picker.

### **UC 5.6**: As a customer, I can view the "My Wild Fork" page.
1. When I click on the "My Wild Fork" link in the footer, I am redirected to the "My Wild Fork" page.
2. I can view multiple advantage sections including a title, text, advantage blocks and optional link.
3. I can view the summary section including a title, text and summary table.
4. Given that I am not logged in, I can view a "Join" section.
5. When I click on the "Join" link, I am redirected to the login/register page.
6. Given that I am logged in, I can view the account navigation.

### **UC 5.7**: As an admin, I can manage the content of the My Wild Fork page.
1. I can manage multiple advantages sections.
2. I can select the advantage section icon using a dropdown.
3. I can set the advantage section title using a text field.
4. I can set the advantage section content using a richtext field.
5. I can set the advantage section link using a text field.
6. I can set the advantage section URL using a URL picker.
7. Given that I have set the link and the URL, the CTA appears.
8. I can set multiple advantage section advantage blocks.
9. I can select the advantage block image using an image picker.
10. I can set the advantage block title using a text field.
11. I can set the advantage block text using a richtext field.
12. I can manage the summary section.
13. I can set the summary section title using a text field.
14. I can set the summary section content using a richtext field.
15. I can set the summary section caption using a text field.
16. I can set multiple summary section benefit blocks.
17. I can set the benefit block benefit title using a text field.
18. I can set the benefit block description using a text field.
19. Given that I have left the benefit block description blank, a checkmark icon is displayed.

### **UC 5.8**: As a customer, I can view my previously ordered products.
1. Given that I am not logged in, when I access the "Previously Ordered" collection page directly, I can see a message indicating that I must log in.
2. Given that I am logged in, when I click on the "Previously Ordered" link in the "My Shop" section of the menu, I am redirected to the "Previously Ordered" collection page.
3. Given that I am logged in, when I click on the "Previously Ordered" link in the account submenu, I am redirected to the "Previously Ordered" account page.
4. When I am on a "Previously Ordered" page, I can view products I have ordered in tile format.
5. Given that I have more than 10 orders, when I click on the "View More" button, I can view previously ordered items for older orders.
6. Given that I am logged in and that I have previously ordered a product, I can view a "Previously Ordered" badge on a product tile anywhere on the site.

### **UC 5.9**: As a customer, I can view my favorite products.
1. Given that I am not logged in, when I access the "My Favorites" collection page directly, I can see a message indicating that I must log in.
2. Given that I am logged in, when I click on the "My Favorites" link in the "My Shop" section of the menu, I am redirected to the "My Favorites" collection page.
3. Given that I am logged in, when I click on the "My Favorites" link in the account submenu, I am redirected to the "My Favorites" account page.
4. When I am on a "My Favorites" page, I can view products I have favorited in tile format.
5. Given that I have more than 18 favorited products, when I click on "View More", I can view more favorited products.
6. I can view a "Save to Favorites" link on all product tiles.
7. I can view a "Save to Favorites" link on all line items on the cart page.
8. I can view a "Save to Favorites" link on all line items in the cart flyout.
9. Given that I am not logged in, when I click on "Save to Favorites", I am redirected to the login/register page.
10. Given that I am logged in, when I click on the "Save to Favorites", the product is added to my favorites.
11. Given that I am logged in and that a product has been favourited, I can view a "My Favorite" link.
12. Given that I am logged in and that a product has been favourited, when I click on a "My Favorite" link, the product is removed from my favorites.

### **UC 5.10**: As a customer, I can access the My Shop page from the header.
1. I can view the "My Shop" section in the mega menu.
2. Given that I am not logged in, I can view a "Log in" link in the "My Shop" section.
3. Given that I am not logged in, when I click on the "Log in" link, I am redirected to the login/register page.
4. Given that I am not logged in, when I click on one of the "My Shop" links, I am redirected to the login/register page.
5. Given that I am logged in, when I click on one of the "My Shop" links, I am redirected to the corresponding collection page.

### **UC 5.12**: As a customer, I can view my login status in the site header.
1. Given that I am not logged in, I can view a "Join/Log in" link.
2. When I click on the "Join/Log in" link, I am redirected to the login/register page.
3. Given that I am logged in, I can view my name in the header and an icon indicating that I am logged in.
4. Given that I am logged in, when I click on name, I can view an account submenu.
5. When I click on an account link, I am redirected to the corresponding page in the customer account.
6. When I click on the "Log Out" link, I am logged out of my account.

### **UC 5.13**: As a customer, I can manage my communication preferences.
1. Given that I am logged in, I can navigate to the "Communication Preferences" page within my account.
2. I can view my e-mail address.
3. I can view that I permanently subscribed to transactional e-mails.
4. I can change my subscription to promotional e-mails using a checkbox.
5. When I click on the "Cancel" button, any changes to form values are reset.
6. Given that I have unsaved changes, when I try to navigate away from the page, I am shown a confirmation modal and the redirect is interrupted.
7. When I click the confirmation modal "Save" button, the redirection is aborted, the modal is closed and the form is submitted.
8. When I click the confirmation modal "Don't Save" button, the redirection is allowed to continue.
9. When I click the confirmation modal close button, the redirection is aborted and the modal is closed.

---

## Checkout 🛒

### **UC 6.1** As a customer, I can navigate through checkout with breadcrumbs
1. I can see the 3 steps
2. I can see which step I am currently on.
3. I can click a previous step to return to it.

### **UC 6.2** As a customer, I can see my order summary
1. Given I am on mobile I can open the order summary accordion
2. I can see product image, title, quantity, approx weight, price, price per pound, and amount of pieces for each product in the cart
3. I can view the subtotal, taxes, delivery cost, and total cost

### **UC 6.3** As a customer, I can see whether I qualify for delivery
1. Given I qualify for free shipping I can see the qualified message and colours
2. Given my order does not qualify for free shipping I see the unqualified message and colours

### **UC 6.4** As a customer, I can checkout as a guest
1. When I select the guest option the button to continue shows
2. When I click the continue button I continue in the checkout process to pick up/delivery

### **UC 6.5** As a customer, I can login to my account or reset my password
1. When I proceed to cart the login/sign up page, it is loaded with the option to login selected
2. Given I have selected a different option, I can select the option to login
3. I can enter my email and password
4. I can submit the login form
5. When I click ""forgot password"" the login form is hidden and the forgot password form shows
6. I can enter my email in the forgot password form
7. I can submit the forgot password form
8. Given there is an error in whichever form I submit, I can see the error message

### **UC 6.6** As a customer, I can register for an account
1. Given I have selected the sign up option I can see the sign up form
2. I can fill in the sign up form
3. I can subscribe to the mailing list
4. I can submit the form and continue in the checkout process to pick up/delivery
5. Given there is an error I can see the error message

### **UC 6.7** As a customer, I can select to pick up or delivery my order
1. I can see the next available pickup time.
2. I can see the next available delivery time.
3. I can click on a box to select the pickup method.
4. I can click on a box to select the delivery method.

### **UC 6.8** As a customer, I can select a store to pickup my order
1. I can click a link to show the map.
2. I can see a list of stores.
3. I can click a CTA to load more stores
4. I can see a store's distance, name, address and opening hours.
5. I can click a store's CTA to select it.
6. Given I select a store that does not have all of the items, I can see a popup that informs me of the items that will be removed from the order.
7. I can click the remove items CTA to proceed to the next step without the items.
8. I can click the different store CTA to hide the popup and select a new store.

### **UC 6.9** As a customer, I can specify who is picking up an order and when
1. I can see the store's name and address.
2. I can click a link to change store.
3. I can enter the first name, last name and phone number of the person picking up the order.
4. I can select a pickup time and date.
5. I can mark an order as a gift
6. I can see a notice about the time limit.
7. I can click a link to view more information about the notice.

### **UC 6.10** As a customer, I can select when to deliver an order
1. I can see the Delivery address.
2. I can click a link to change the delivery address.
3. I can select the delivery date and time.
4. I can mark an order as a gift and add delivery instructions using a text area.

### **UC 6.11** As a customer, I can change the delivery address for my order
1. I can see all of my delivery addresses.
2. I can click a CTA to select that address.
3. I can click a CTA to load more addresses
4. I can click a the new Address CTA to hide the address picker and show the address form instead.
5. Given I am a guest or don't have any addresses in my account, I am always shown the address form instead of the address list
6. If some items are not available at my current location and I click the "continue payment" CTA, I can see a popup that informs me of the items that will be removed from the order.
7. I can click the remove items CTA to proceed to the next step without the items.
8. I can click the change my address CTA to return to the address step.

### **UC 6.12** As a customer, I can provide my payment information for an order
1. I can provide my payment information
2. Given there is an error I can see the error message
3. I have the option to enter my billing information, unless the order is for pick up in which case it is mandatory
4. When I select the "Complete Order" button i am redirected to the thank you message
5. I can return to the delivery/pick up page by selecting the back link
6. Given my fulfillment window has expired, I will be instructed to select a new one

### **UC 6.13** As a customer, I can view a confirmation of my order
1. I can see the order number, personalized title, and the thank you message
2. Given my order is for pickup I can see a map showing the store location
3. Given my order is for pickup I can see the pickup title, date, store name, address, and hours
4. Given my order is for delivery I can see delivery title, date, and time
5. I can customer information title, contact information, payment method, billing address, and delivery address given it is a delivery order
6. When I click the "Continue Shopping" button I am redirected to the homepage
7. I can view the need help section
8. When I click the ? icon or contact us link I am redirected to the contact us page
