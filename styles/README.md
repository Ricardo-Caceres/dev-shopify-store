# FOXPAD STYLES

## Table of Contents
1. [Tools Used](#tools-used)
  1. [SASS](#sass)
  2. [Gulp](#gulp)
2. [Folder Structure](#folder-structure)
  1. [Modules](#modules)
  2. [Partials](#partials)
  3. [Vendors](#vendors)
3. [File Naming](#file-naming)
4. [Liquid](#liquid)
5. [Standards](#standards)
  1. [Formatting](#formatting)
  2. [Naming Convention](#naming-convention)
  3. [Nesting](#nesting)
  4. [Grouping](#grouping)
6. [Documentation](#documentation)

## Tools Used
### SASS
Foxpad uses [SASS](http://sass-lang.com/) to allow more flexibility in writing the stylesheet.

_If you aren't familiar with SASS, take a look at [their guide](http://sass-lang.com/guide) to learn the basics._

### Gulp
Foxpad uses [Gulp](https://gulpjs.com/) to compile the SASS files. This allows us to maintain the styles in a more organized fashion as separate files and group them into a single file for production to reduce load time of the webpage.

To compile all styles, you can run the following command.
```shell
gulp compile:styles
```

To only compile your theme styles, you can run the following command.
```shell
gulp compile:styles:theme
```

To only compile your vendor styles, run the following.
```shell
gulp compile:styles:vendors
```

To only compile your checkout styles, run the following.
```shell
gulp compile:styles:checkout
```

## Folder Structure
Style files are organized in three different folders: modules, partials and vendors. All files and styles should fall into these three folders.
```text
styles/
  modules/
    _grid.scss
    _utilities.scss
    _variables.scss
    ...
  partials/
    _base.scss
    _header.scss
    _page.scss
    ...
  vendors/
    _slick.css
    _jquery.ui.core.scss
    ...

development.scss
theme.scss
vendors.scss
checkout.scss
```

The _theme.scss_, _checkout.scss_ and _vendors.scss_ files should contain imports but no styles. These are files that are compiled into _assets/scss_theme.scss.liquid_, _assets/checkout.scss.liquid_, and _assets/css_vendors.css_ respectively.

When creating a new style file, it needs to be included in the _theme.scss_ file to be rendered in the theme, or the _checkout.scss_ file to be rendered in checkout. You can import the new style sheet to the main sheet by adding:
```scss
@import "./partials/_your-new-stylesheet.scss";
```

When adding a new style vendor file, it needs to be included in the _vendors.scss_ file to be rendered. You can import the new style sheet to the main sheet by adding:
```scss
@import "./vendors/_your-new-stylesheet.scss";
```

Styles that are meant for development purposes can be added to _development.scss_. These styles will be added to the bottom of styles in _theme.scss_. They will only be rendered by passing the `--dev` flag in Gulp.
```shell
gulp compile:styles:theme --dev
gulp compile --dev
gulp build --dev
gulp watch --dev
```

## File Naming
Foxpad stylesheets that are organized in the three folders listed above should be prefixed with an underscore. This indicates that they are partial files, that are added to one of the main files and will be compiled as part of a whole.

## Liquid
Since Liquid gets pre-compiled before sending the styles to Shopify, Liquid variables need to be escaped using [SASS interpolation](http://sass-lang.com/documentation/file.SASS_REFERENCE.html#interpolation_). Liquid can be wrapped in `#{'""'}` to be properly rendered for Shopify to use.

```scss
$color_text: #{'"{{ settings.color_text }}"'};
```

Liquid outside of a property value might cause problems. Here's a trick to have it compile outside of a rule:

```scss
// SASS trick to allow compilation
$font_face: '*/"{{ settings.font | font_face }}"/*';
/*#{$font_face}*/
```

### Modules
Modules are utilities. These can be variables, typography, mixins, etc. These files should not produce rendered code. They will only be used by other files.
```text
styles/
  modules/
    _grid.scss
    _utilities.scss
    _variables.scss
    ...
```

### Partials
The partial folder contains the segmented styles. For example, a file for the header styles, a file for the base styles, etc. This is where all of the theme's styles will reside.
```text
styles/
  partials/
    _base.scss
    _header.scss
    _page.scss
    ...
```

### Vendors
The vendors folder contains all styles from external libraries. This could be the styles required for Slick sliders.
```text
styles/
  vendors/
    _slick.css
    _jquery.ui.core.scss
    ...
```

## Standards
Foxpad follows a certain set of standards for its CSS to ensure code is as consistent as possible between developers and help reduce technical debt. To contribute to the code repository, please make sure you are familiar with the conventions outlined here.

### Formatting
#### Indentation
As outlined in the general conventions, all stylesheets follow a tabular indentation.

#### Single-Property Rules
CSS rules with only a single property are declared on a new line. Always include the semicolon at the end.
```css
.example-class {
  color: red;
}
```

#### Multiple Selectors
When using multiple selectors in a rule, each are declared on a new line.
```css
.class-1,
.class-2 {
  color: blue;
}
```

### Naming Convention
Classes should be named using kebab-case.
```scss
.long-class-name {
  height: 100px;
}
```

Foxpad encourages the use of [Object-Oriented CSS (OOCSS)](https://www.smashingmagazine.com/2011/12/an-introduction-to-object-oriented-css-oocss/) and [Block, Element, Modifier (BEM)](https://css-tricks.com/bem-101/) when necessary. Both are CSS naming methodologies. The preferred use of each is outlined below.

#### OOCSS
Most of the styles should follow OOCSS very closely. OOCSS is the methodology of naming your CSS selectors in ways that are re-usable, and prioritize function over style. This should be a way for both the designers and the developers to think about web styling, and requires both parties to follow a common and well-defined styleguide.

Here are some examples of styles that _do not_ follow OOCSS.
```scss
// This is tied to the style
.button-red {
  background-color: red;
}

// This is not re-usabled
.header {
  a {
    color: black;
  }
}
```

A way to write these styles to follow the OOCSS model would be as follows.
```scss
// Now this is tied to the function
.button-cta {
  background-color: red;
}

// Now this can be re-used elsewhere without being a child of header
.menu-link {
  color: black;
}
```

For some good ways to leverage SASS for OOCSS notation, take a look at [this guide](http://thesassway.com/intermediate/using-object-oriented-css-with-sass).

#### BEM
BEM notation should be used _conservatively_ to illustrate:
1. parent-child dependencies between styles.
2. modified styles.

##### Parent-Child Relationships
Parent-child dependencies can be shown by using BEM's double-underscore notation.
```scss
.parent {
  position: relative;
}
.parent__child {
  position: absolute;
}
```
Note that the child does not have to be a direct child in Foxpad's usage of BEM.

A parent-child relationship should only be used when a more generic selector following OOCSS can't be used.

When using a parent-child relationship, there should _never_ be over three levels of nesting.
```scss
// Still okay
.parent__child__child {
  margin-left: 20px;
}
// Too long, do not use
.parent__child__child__child {
  margin-left: 15px;
}
```

##### Modifiers
Modified or alternate styles are declared with a double hyphen between the original class and the modifier name.
```scss
.tab {
  color: red;
}
.tab--active {
  color: blue;
}
```

The modifier name should be named after the function and _not_ the style.
```scss
// Bad modifier
.tab--blue {
  color: blue;
}
```

Modifiers are best thought of as an alternate "skin" for your DOM. In the following case, nesting under a modifier would be a lot cleaner that renaming all the classes because of the parent element.
```scss
.product-tile {
  // Regular styling
}
.product-tile--sale {
  // Alternate styling for sale items
  color: red;

  .price {
    font-size: 30px;
  }
}
```

#### JavaScript Classes
Classes that are used for JavaScript functionality should be prefixed with _js-_. This ensures that JavaScript functionality can be used between multiple elements, and styling remains unaffected.
```html
<div class="close js-modal-close"></div>
```

### Nesting
SASS allows us to nest elements and create parent dependencies. This nesting should be used as little as possible, and never exceed three levels of nesting.
```scss
.parent {
  .child {
    .grand-child {
      // Still okay
      .grand-grand-child {
        // Stop here, no more nesting!
        height: 50px;
      }
    }
  }
}
```

Nesting can most likely be avoided using OOCSS or BEM notation.

```scss
// Not very efficient
.parent {
  color: blue;

  .child {
    height: 50px;
  }
}

// This is better and more re-usable
.parent {
  color: blue;
}
.parent__child {
  height: 50px;
}
```

### Grouping
When organizing stylesheets, Foxpad will tend to group CSS rules together based on the DOM order.

For the following HTML,

```html
<div class="parent-1">
  <div class="child-1">
    <div class="grand-child-1"></div>
  </div>
  <div class="child-2"></div>
</div>
<div class="parent-2">
  <div class="child-3"></div>
  <div class="child-4"></div>
</div>
```
it would be typical to see the following organization for the CSS rules.
```scss
.parent-1 {
  height: 50px;
}
.child-1 {
  height: 20px;
}
.grand-child-1 {
  height: 10px;
}
.child-2 {
  height: 30px;
}

.parent-2 {
  height: 40px;
}
.child-3 {
  height: 25px;
}
.child-4 {
  height: 60px;
}
```

## Documentation
Foxpad uses [KSS](https://github.com/kss-node/kss/blob/spec/SPEC.md) as its CSS documentation standard. Thanks to KSS, stylesheet documentation is clear and standardized and allows us to automatically generate the documentation.

As an example, the Foxpad base styles found in `styles/partials/_base.scss` have simple documentation provided. When you modify these styles, the Gulp document task will generate a styleguide demonstrating your theme's base styles, viewable in the Styles documentation under Base.

Example of KSS documentation for a button class.
```scss
/*
  Button

  Your standard button suitable for clicking.

  Markup:
  <div class="button {{modifier_class}}">I am a button</button>

  :hover   - Highlights when hovering.
  .shiny   - Shiny modifier for the button.

  Style guide: Base Styles - Buttons - Basic
*/
.button {
  color: blue;

  &:hover {
    color: red;
  }
  &.shiny {
    color: yellow;
  }
}
```