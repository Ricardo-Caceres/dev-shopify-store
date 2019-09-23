# FOXPAD SCRIPTS

## Table of Contents
1. [Tools Used](#tools-used)
  2. [Gulp](#gulp)
2. [Folder Structure](#folder-structure)
  1. [Modules](#modules)
  2. [Partials](#partials)
  3. [Vendors](#vendors)
4. [Standards](#standards)
  1. [General](#general)
  2. [Naming Convention](#naming-convention)
  3. [Spacing](#spacing)
  4. [Declarations](#declarations)
  5. [Chaining](#chaining)
  6. [Comments](#comments)
5. [Documentation](#documentation)
  1. [JSDoc](#jsdoc)
  2. [Compiling](#compiling)

## Tools Used
### Gulp
Foxpad uses [Gulp](https://gulpjs.com/) to compile the script files. This allows us to maintain the styles in a more organized fashion as separate files and group them into a single file for production to reduce load time of the webpage.

To compile all scripts, the following task can be run.
```shell
gulp compile:scripts
```

To only compile theme scripts, the following task can be run.
```shell
gulp compile:scripts:theme
```

To only compile vendor scripts, the following task can be run.
```shell
gulp compile:scripts:vendors
```

To only compile checkout scripts, the following task can be run.
```shell
gulp compile:scripts:checkout
```

#### Babel
[Babel](https://babeljs.io/) is an included package, allowing [ES6](http://es6-features.org/) to be used in any files included in the `scripts/` folder.

## Folder Structure
Script files are organized in three different folders: modules, partials and vendors. All files and scripts should fall into these three folders.
```text
scripts/
  modules/
    cart.js
    utilities.js
    ...
  partials/
    product.js
    header.js
    cart-flyout.js
    ...
  vendors/
    jquery-3.2.1.min.js
    modernizer.js
    ...

development.js
theme.js
checkout.js
vendors.js
```

The _theme.js_, _checkout.js_ and _vendors.js_ files should import scripts, rather than contain actual code. These are files that are compiled with the included scripts into _assets/js_theme.js_, _assets/js_checkout.js_ and _assets/js_theme.js_ respectively.

New script files added in `modules/` or `partials/`, need to be included in the `theme.js` file to be rendered in the theme, or `checkout.js` to be rendered in the checkout. You can import the new script files to the main file by adding:
```javascript
//=require modules/your-new-module.js
```

The modules are loaded first, then followed by the partials.
```javascript
// ------------------------------
// MODULES
// ------------------------------
//=require modules/utilities.js
//=require modules/cart.js

// ------------------------------
// PARTIALS
// ------------------------------
//=require partials/product.js
//=require partials/header.js
//=require partials/cart-flyout.js
```

When adding a new style vendor file, it needs to be included in the _vendors.js_ file to be rendered. You can import the new vendor scripts to the vendor sheet by adding:
```javascript
//=require vendors/modernizr.js
```

Scripts that are meant for development purposes can be added to _development.js_.  These scripts will only be rendered by passing the `--dev` flag in Gulp. They will be added to the bottom of styles in _theme.js_.
```shell
gulp compile:scripts:theme --dev
gulp compile --dev
gulp build --dev
gulp watch --dev
```

### Modules
Modules are utilities. These files should not produce rendered code. They will only be used by other files, as libraries. For example, the cart would be a library that handles the cart object interactions, but the code that intercepts add to cart forms and cart edit functions would be under `partials/`.
```text
scripts/
  modules/
    cart.js
    utilities.js
    ...
```

### Partials
The partial folder contains the segmented scripts. For example, a file for the header scripts, a file for the base scripts, etc. This is where all of the theme's scripts will reside.
```text
scripts/
  partials/
    product.js
    header.js
    cart-flyout.js
    ...
```

### Vendors
The vendors folder contains all scripts from external libraries. This could be the scripts required for jQuery.
```text
scripts/
  vendors/
    jquery-3.2.1.min.js
    modernizer.js
    ...
```

## Standards
Foxpad follows a certain set of standards for its scripts to ensure code is as consistent as possible between developers and help reduce technical debt. To contribute to the code repository, please make sure you are familiar with the conventions outlined here.

### General
#### Script Placement
Scripts should reside externally from the Liquid files. They should be categorized in the `scripts/` folder. Liquid variables are stored globally on the `theme` object. These are declared in `snippets/js_global.liquid`, which is included in `layout/theme.liquid`.

#### Indentation
As outlined in the general conventions, all script files follow a tabular indentation.

#### Quotation Marks
Scripts use single quotation marks over double quotations.
```javascript
var hello = 'hello';
```

Double quotes are used when nested in single quotes.
```javascript
var button = '<button class="cta">Click me!</button>';
```

#### Semi-colons
Statements should always be closed with a semi-colon.
```javascript
// Not okay
var a = 'a'

// Okay
var b = 'b';
```

### Naming Conventions
#### Variables
##### Casing
Variables are declared using snake case, to help differentiate them from functions.
```javascript
var my_variable = 0;
```

##### Private Variables
Private variables are prefixed with an underscore.
```javascript
var _private_var = 1;
```

##### Static Variables
Static variables are written in uppercase.
```javascript
var STATIC_VAR = 2;
```

#### Functions
Function names use camel case.
```javascript
function myNewFunction() { };
```

Names are kept short and descriptive. A function name should describe what it does and in most cases remain below 15 characters.
```javascript
// Bad function name
function z(x, y) {
  return x + y;
}

// A more appropriate name
function sum(x, y) {
  return x + y;
}
```

#### Constructors and Classes
Constructors and classes - objects that should be instantiated - should start with an uppercase letter.
```javascript
var Item = function(name) {
  this.name = name;
}

Item.prototype.setName = function(new_name) {
  this.name = new_name;
}

var my_item = new Item('Cool Name');
```

With ES6, you can use the [class notation](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes).
```javascript
class Item {
  constructor(name) {
    this.name = name;
  }

  setName(new_name) {
    this.name = new_name;
  }
}

var my_item = new Item('Cooler Name');
```

#### jQuery Elements
To clearly distinguish jQuery elements, they are prefixed with `$`.
```javascript
var $element = $('.element');
```

#### jQuery Events
Using jQuery `trigger` and `on`, event listeners and triggers can be created on DOM elements.

When overriding a jQuery event, format is: `[event].[class]`. Example: `click.QuantityStepper`.
```javascript
$('.js-qty-stepper input').on('click.QuantityStepper', () => {});
```

When creating a custom event, format is: `[class]:[event]`. Example: `Cart:set`.
```javascript
$(document).on('Cart:set', (event, cart) => {});
```

### Spacing
#### Operators
Operators (`+`, `-`, `=`, etc.) are separated by spaces for legibility.
```javscript
// Bad spacing
var a = b+c;

// Good spacing
var a = b + c;
```

#### Brackets
Function brackets are separated from the curly brackets by a space.
```javascript
// Bad spacing
function helloWorld(print){
  if (print){
    return 'Hello world';
  }
}

// Better spacing
function helloWorld(print) {
  if (print) {
    return 'Hello World';
  }
}
```

#### Functions
There is no space between the function name and the parameter brackets.
```javascript
// Too much spacing
function sum (a, b) {}

// Better
function sum(a, b) {}
```

#### Conditional Statements
If-statements are always declared with curly brackets, with the body on a new line, and a space between the `if` and the curlky bracket.
```javascript
// Bad spacing
if(true) doSomething();

// Better spacing
if (true) {
  doSomething();
}
```

Else-statements are declared on the same line as the closing bracket.
```javascript
// Bad spacing
if (true)
{
  doSomething();
}
else
{
  doSomethingElse();
}

// Better spacing
if (true) {
  doSomething();
} else {
  doSomethingElse();
}
```

### Declarations
#### New Lines
Multiple variables are declared on a new line, for easier readability and re-ordering.
```
// Bad declaration
var a = 1, b = 2,
  c = 3;

// Good declaration
var a = 1;
var b = 2;
var c = 3;
```

#### Object Keys
Object keys are written without quotation marks.
```javascript
// Bad
var bad_object = {
  'key': 'value'
}

// Better
var good_object = {
  key: 'value'
}
```

### Chaining
Chained statements that are declared on a new line are indented.
```javascript
// Multiple actions on the same element
$element.slideDown()
  .addClass('open')
  .find('a')
  .remove();

// Promise chain
$.post('/endpoint', function() {
  alert('success');
})
  .done(function() {
    alert('second success');
  })
  .fail(function() {
    alert('error');
  })
  .always(function() {
    alert('finished');
  });
```

### Comments
Comments are written using sentence case and ended with periods for full sentences.
#### Single Line
Single-line comments use `//`, with a space before the comment.
```javascript
// This is a comment.
```

#### Multiple Lines
Multiple-line comments are written as block comments with `/* */`. A single space is added before each line.
```javascript
/*
 This is a long,
 long comment.
*/
```

#### JSDoc
[JSDoc] is used for documentation. See the [documentation section](#documentation) below for proper use.

## Documentation
### JSDoc
Foxpad uses [JSDoc](http://usejsdoc.org/) as its JavaScript documentation standard. Thanks to JSDoc, scripts documentation is clear and standardized and allows us to automatically generate the documentation.

```javascript
/**
 * Adds an item to cart.
 *
 * @param {(object|number)} item - The item id or item object to add.
 * @param {number} item.id - The id of the variant to add.
 * @param {number} [item.quantity=1] - Quantity to add, defaults to 1.
 * @fires Cart:add
 * @returns {Promise} The AJAX call to Shopify's cart API.
 * @memberof Cart
 * @example
 * // Adds 1 of item 1234567 to the cart.
 * theme.cart.add(1234567);
 */
add(item) {
  // Add item code.
}
```

The JSDoc documentation contains the different documentation objects (`@param`, `@fires`, `@returns`, etc.) that can be used.

A JSDoc comment always includes the description of the function, the parameters that it accepts, any events that it fires and what it returns. Examples should be added to add clarity if necessary.

Example of an event documentation:
```javascript
/**
 * An item has been added to cart.
 * The event is attached to the document element.<br><br>
 *
 * @event Cart:add
 * @property {object} item - The item added to cart.
 * @memberof Cart
 * @example
 * $(document).on('Cart:add', function(event, item) {});
 */
$(document).trigger('Cart:add', item);
```

### Compiling
The full documentation can be generated by running `gulp document`. The resulting HTML can be found under `documentation/` in code's main folder. The output is ignored in git.

The scripts documentation alone can also be generated without the styles, by running `gulp document:scripts`. This will only generate the `documentation/scripts` folder.