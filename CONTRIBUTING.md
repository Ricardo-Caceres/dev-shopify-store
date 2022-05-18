# Contributing

The following is a set of guidelines for contributing to Diff's projects. These are mostly guidelines, not rules. Use your best judgment, and feel free to propose changes to this document in a pull request.

#### Table Of Contents

[How Do I Contribute?](#how-do-i-contribute)
  * [Pull Requests](#pull-requests)

[Styleguides](#styleguides)
  * [Git Commit Messages](#git-commit-messages)
  * [JavaScript Styleguide](#javascript-styleguide)
  * [CSS Styleguide](#css-styleguide)
  * [HTML Styleguide](#html-styleguide)
  * [Documentation Styleguide](#documentation-styleguide)

[Additional Notes](#additional-notes)
  * [Pull Request Labels and Topics](#pull-request-labels-and-topics)


## How Do I Contribute?

### Pull Requests

The process described here has the goal of maintaining a project's code quality.

Please follow these steps when opening a Pull Request:

1. Follow all instructions in [the template](.github/PULL_REQUEST_TEMPLATE.md)
2. Follow the [styleguides](#styleguides)
3. After you submit your pull request, verify that all [status checks](https://help.github.com/articles/about-status-checks/) are passing <details><summary>What if the status checks are failing?</summary>If a status check is failing, and you believe that the failure is unrelated to your change, please leave a comment on the pull request explaining why you believe the failure is unrelated. A reviewer will re-run the status check. If we conclude that the failure was a false positive, then we will open an issue to track that problem with our status check suite.</details>

While the prerequisites above must be satisfied prior to having your pull request reviewed, the reviewer(s) may ask you to complete additional design work, or other changes before your pull request can be ultimately accepted.

## Styleguides

### Git Commit Messages

* Use the present tense ("Add feature" not "Added feature")
* Use the imperative mood ("Move cursor to..." not "Moves cursor to...")
* Limit the first line to 72 characters or less
* Reference issues and pull requests liberally after the first line
* When only changing documentation, include `[ci skip]` in the commit title

For more details see [Diff's Git + Gitflow documentation](https://diffagency.atlassian.net/wiki/spaces/TD/pages/442794189/Git+Gitflow#Commit-Messages)

### JavaScript Styleguide

All JavaScript must adhere to [Airbnb JavaScript Style Guide](https://github.com/airbnb/javascript).

### CSS Styleguide

All CSS must adhere to [Diff's CSS Style Guide](https://diffagency.atlassian.net/wiki/spaces/TD/pages/442826833/CSS).

### HTML Styleguide

All HTML must adhere to [Diff's HTML Style Guide](https://diffagency.atlassian.net/wiki/spaces/TD/pages/567508993/HTML).

### Documentation Styleguide

Coming soon

## Additional Notes

### Pull Request Labels and Topics

This section lists the labels we use to help us track and manage pull requests. .

[GitHub search](https://help.github.com/articles/searching-issues/) makes it easy to use labels for finding groups of issues or pull requests you're interested in. We  encourage you to read about [other search filters](https://help.github.com/articles/searching-issues/) which will help you write more focused queries.

#### Topic Categories

| Label name      | Description                          |
| --------------- | ------------------------------------ |
| `documentation` | Related to any type of documentation |
| `dependencies`  | Related to dependency updates        |
| `performance`   | Related to performance.              |
| `security`      | Related to security.                 |

#### Pull Request Labels

| Label name         | Description                                                                                  |
| ------------------ | -------------------------------------------------------------------------------------------- |
| `feature`          | Pull requests which add new features.                                                        |
| `bugfix`           | Pull requests which serve to fix bugs.                                                       |
| `hotfix`           | Pull requests which are unplanned changes or urgent fixes.                                   |
| `chore`            | Pull requests which are used for general cleanup, updating tasks, no production code change. |
| `refactor`         | Pull requests which are for refactoring production code.                                     |
| `wip`              | Pull requests which are still being worked on, more changes will follow.                     |
| `needs-review`     | Pull requests which need code review, and approval.                                          |
| `under-review`     | Pull requests being reviewed.                                                                |
| `requires-changes` | Pull requests which need to be updated based on review comments and then reviewed again.     |
| `needs-testing`    | Pull requests which need manual testing.                                                     |
| `skip-changelog`   | Pull requests which should not be part of the release changelog.                             |
