# FOXPAD
A launchpad theme for Shopify stores.

This project is a base theme with common functionalities and features that have been generalized and standardized. It is an ongoing project that is continually updated with new features. For the release notes, see [quicklinks](#quick-links) below.

## Table of Contents
1. [Starting a New Project](#starting-a-new-project)
  1. [Versioning and Branches](#versioning-and-branches)
  2. [Gulp](#gulp)
2. [Documentation](#documentation)
  1. [CSS](#css)
  2. [JavaScript](#javascript)
3. [Contributing](#contributing)
  1. [Add a Specific Feature](#add-a-specific-feature)
  2. [Pick a Task](#pick-a-task)
4. [Quick Links](#quick-links)
5. [Help](#help)


## Starting a New Project
This theme aims to be a quick starting point when starting new Shopify store projects from scratch. For this purpose, it includes general functionalities commonly seen throughout Shopify stores.

To stay as relevant as possible between stores, it does not include any styling, and very limited markup. The markup you will find on the theme includes the basic templates in Shopify, so that you can rest assured that you aren't missing any template. They will have functional markup, but will remain unstyled.

### Versioning and Branches
The **master** branch contains the latest stable and code-reviewed iteration of the theme. Whenever starting a new project, use the latest commit on master.

Each iteration of Foxpad is tagged with its version number. These correspond to release numbers on the [Jira project](#quick-links).

### Gulp
[Gulp](https://gulpjs.com/) is a toolkit for automating tasks in a typical developer's workflow. In Foxpad, Gulp tasks are used to automate pre-processing of JavaScript and CSS to improve performance and increase available features. For example with Gulp we can develop across multiple files to increase cohesion, while still getting the performance of having all code placed into a single file. Furthermore using gulp modules for Babel and SCSS allow us to use additional language features on top of JavaScript and CSS while still remaining compatible with older browsers. The final feature of Foxpad Gulp is Shopify themekit integration to automatically upload files to Shopify stores. Using Gulp is designed to be as seamless as possible with watcher tasks that will automatically perform all tasks when changes are detected to the developers source code.

If you are setting up Gulp for the first time, please refer to [these more detailed instructions](https://diffagency.atlassian.net/wiki/spaces/FXPD/pages/114458625/Getting+Started+with+Gulp).

When setting up your repository, run the following command to install all dependencies. This requires you to have [npm](https://docs.npmjs.com/getting-started/installing-node) installed.

```
npm install
```

#### Gulp Commands
The repository ignores node modules and compiled assets. When starting a new project, you'll want to compile these assets to upload to the store. See the commands below to see how to get started.

##### Build
```shell
gulp build
```
This gulp command will compile styles and scripts to production-ready files. Scripts are compiled to `assets/js_theme.js`, `assets/js_checkout.js`, and `assets/js_vendors.js`. Styles are compiled to `assets/scss_theme.scss.liquid`, `assets/checkout.scss.liquid`, and `assets/css_vendors.css`. The vendor files comprise the files found under `scripts/vendors/` and `styles/vendors/` respectively, to keep a clear separation between external libraries and the store's custom code.

Passing the `--dev` flag will compile scripts without minifying them. It will also add the styles from `/styles/development.scss` and the scripts from `/scripts/development.js` to the bottom of your stylesheet and script files respectively.

```shell
gulp build --dev
```

##### Theme Upload
```shell
gulp upload
```
Theme upload uses [Shopify's Theme Kit](https://shopify.github.io/themekit/) theme uploads and theme watch. The command above will upload all your files to your store, using your settings in config.yml.

To upload to a specific environment, you can add the `env` flag, and specify your theme name. If none is specified, it will upload to `development`.
```shell
gulp upload --env=live
```

By default, the uploader will upload only changed files. To upload all theme files, you can run:
```shell
gulp upload --all
```

To pass the force flag to the Theme Kit command, you can pass the `--overwrite` flag. This will upload the files on the theme with your local version regardless of latest changes on Shopify.
```shell
gulp upload --overwrite
```

##### Deploy
```shell
gulp deploy
```
The deploy command will run build and upload the files to your environment.

##### Watch
```shell
gulp watch
```
Watch will compile the modified assets every time you save a file, and upload them to your theme.

**Note:** Gulp watcher tasks will not detect new files that are created. If you create a new file you will need to restart the watcher for your changes to be automatically detected.

###### Watch:compile
```shell
gulp watch:compile
```
Watch:compile will only compile the modified assets when you save, but not upload them to your theme.

##### Start
```shell
gulp start
```
The start command will run `build`, `theme-upload` and `watch`.

### Dev Flag
Adding the dev flag `--dev` to your commands will compile assets in development mode. Passing this flag will add the scripts in `scripts/development.js` and styles in `styles/development.scss` files at bottom of the compiled `assets/js_theme.js` and `scss_theme.scss.liquid` files respectively. When creating a new project, we recommend placing the `scripts/development.js` and  `styles/development.scss` files in the gitignore, so that each developer can have their own dev styles and scripts running for their preferred workstyle.

By default, the development scripts will console log a green message to let the user know that they are in development mode. Similarily, a box will be added in the left bottom corner of the screen to indicate development styles are active.

These files are meant to hold scripts and styles for development purposes, that should not be compiled into the production environment. Since they are compiled at the bottom of their respective files, they will override any of the production code in place.

## Documentation
Documentation is an important part of creating a project that is maintainable and that reduces technical debt, especially when it will be used throughout multiple other projects.

This project uses a few tools to generate an HTML website for the documentation. To generate the documentation locally, run the following Gulp command.
```shell
gulp document
```
You will find the generated documentation under the documentation folder `documentation/index.html`. Open the _index.html_ in your browser to navigate the documentation site.

The `documentation/scripts` and `documentation/styles` folders are gitignored since they are automatically generated and can be built with gulp:document instead of bloating the repository and dealing with any merge issues. The `documentation/index.html` file however, is not automatically generated, and just serves as a starting point before branching out into either the styles or scripts documentation.

### CSS
Foxpad uses [KSS](https://github.com/kss-node/kss/blob/spec/SPEC.md) as its CSS documentation standard. Thanks to KSS, stylesheet documentation is clear and standardized and allows us to automatically generate the documentation.

To only generate the stylesheet documentation, you can run the following Gulp command.
```shell
gulp document:styles
```
The generated documentation will be under `documentation/styles/index.html`, and can be navigated to via the main documentation page `documentation/index.html`.

Example of a documented button class.
```scss
/*
  Button

  Your standard button suitable for clicking.

  Markup:
  <div class="button {{modifier_class}}">I am a button</button>

  :hover   - Highlights when hovering.
  .shiny   - Shiny modifier for the butotn.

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

### JavaScript
JavaScript files are documented using [JSDoc](http://usejsdoc.org/).

To only generate the scripts documentation, you can run the following Gulp command.
```shell
gulp document:scripts
```
The generated documentation will be under `documentation/scripts/index.html`, and can be navigated to via the main documentation page `documentation/index.html`.

## Accessibility

Foxpad's default templates are compliant with the WCAG 2.0 specification. If you contribute to Foxpad, or are using it to make a theme, you can remain compliant by checking that your changes follow the specification checklist [here](https://diffagency.atlassian.net/wiki/spaces/LCBO/pages/218529793/WCAG+2.0+AA+Compliance+Checklist).

## Contributing
Foxpad is continually evolving and can use all the help it can get to become a more stable, robust and complete launchpad theme. Here are the development guidelines to contribute to the code base. When adding to the code base keep in mind that this theme is meant to be very generic so that it can be used by multiple projects.

### Add a Specific Feature
So you've taken a look at Foxpad and realized it could really use this sweet feature you've built on other projects. Follow these steps to add your feature to the repository.

#### 1. Create the task in Jira

To keep track of progress and log your time, add the task in Jira. Give the task a clear description and set yourself as the assignee. Please **do not** include a version number or epic to the ticket, as we will be managing those internally. Add the task to the current sprint and move it to _In Progress_.

#### 2. Branch off develop

Foxpad follows [Vincent Driessen's branching model](http://nvie.com/posts/a-successful-git-branching-model/). In summary, branch off of develop for your new feature. The branch naming convention follows Jira's "create branch" feature. You can create the branch straight from Jira's ticket, or you can checkout the branch yourself. The branch name should be the issue id (capitalized project code) and the summary in kebab case. Having the issue number in the branch name will allow it to be picked up by Jira. The summary is optional.
```text
FOX-72-generate-documentation
```

#### 3. Write your code

Please review the [standards](https://diffagency.atlassian.net/wiki/display/FOX/Practices) set out for Foxpad to reduce the amount of back and forth during code review. There you will find indentation, spacing, folder structures, naming conventions and other rules to ensure the code is consistent and reduces technical debt.

#### 4. Document your code

Make sure to include proper documentation for your code. This comes in the form of [KSS](https://github.com/kss-node/kss/blob/spec/SPEC.md) for your stylesheets, [JSDoc](http://usejsdoc.org/) for your scripts and proper comments throughout the rest of your code. Note that snippets on the theme include a comment at the top of the file describing what it does. If your code is properly documented, most people working with Foxpad will take less time to ramp up on your code and won't have to bother you.

#### 5. Commit and push

Commits should include the issue number before the description, for Jira to keep track of. Commit messages will be picked up by pull requests and are helpful in reviewing your code, so please make them descriptive. A great commit message:
* Includes the issue id in square brackets first.
* Includes a summary of the change.
* Comments on every file changed in bullet points.
* Uses full sentences and proper casing.

```text
[FOX-72] Added the documentation generators for CSS and JS.
* Added kss and gulp-jsdoc3 node package.
* Added document, document:scripts and document:styles Gulp tasks.
* Added the auto-generated documentation folders to the .gitignore file.
```

**6. Create a pull request**
Once your code is complete, merge _develop_ into your feature branch and resolve any merge conflicts there. Once that's done, create a pull request from your branch into _develop_. Please assign the [project lead](https://diffagency.atlassian.net/projects/FOX/summary) as a reviewer on your pull request and any other developer (such as your team lead) you would like to take a look at your code.

With the pull request created, you will receive feedback on your code, and tasks will be created on your pull request. You will need to resolve those tasks before your code can be merged in. Once the tasks are resolved and there are **two approvals** on your pull request, either you or the project lead can merge your code into _develop_.

### Pick a Task
If you have time to contribute, Foxpad tries to maintain a backlog of tasks for future iterations. Feel free to jump on the Jira project, assign yourself a task that doesn't yet have an assignee, and follow the steps above starting at 2. You can also contact the project lead and let them know you have some time to dedicate to the project and they can assign tasks to you.

## Quick Links
* [Repository](https://bitbucket.org/bengmn/foxpad/)
* [Shopify development store](https://foxpad.myshopify.com/admin)
* [Jira project](https://diffagency.atlassian.net/projects/FOX/summary)
* [Releases](https://diffagency.atlassian.net/projects/FOX?selectedItem=com.atlassian.jira.jira-projects-plugin%3Arelease-page&status=released-unreleased)
* [Development practices](https://diffagency.atlassian.net/wiki/display/FOX/Practices)


## Help
The Foxpod team at Diff is currently the project owner for Foxpad. For any questions or help, please send an email to [foxpod-developers@diffagency.com](mailto:foxpod-developers@diffagency.com), or send one of us a Slack message.

For any bugs you encounter or features you would like to see implemented, please log them in the Jira project as a bug or task. Please **do not** include a version number, sprint or epic to the ticket, as we will be managing those internally.