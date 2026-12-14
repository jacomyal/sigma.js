---
title: Publishing new versions
description: How to version and publish sigma.js packages to NPM.
---

Publishing a release takes three steps:

1. Version the packages locally.
2. Stage the new versions on [NPM](https://www.npmjs.com/) from GitHub Actions.
3. Approve the staged versions by hand.

## 1. Version the packages

Run:

```bash
npm run bump
```

This runs `lerna version`, from [Lerna](https://github.com/lerna/lerna). For each package edited since its last release, it asks for a new version. It then creates a local commit, and one tag per new package version. It does not push, so push the commit and the tags yourself:

```bash
git push --follow-tags
```

If you name your remote differently than `origin`, run `npm run bump -- --git-remote=<REMOTE_NAME>`.

## 2. Stage the new versions

Run the **Publish** workflow from the GitHub Actions tab, on the `main` branch, or from the command line:

```bash
gh workflow run publish.yml --ref main
```

The workflow installs the dependencies, builds all packages, runs the linter and all tests. It then runs `npm stage publish` for each public package whose version is not on NPM yet. It authenticates with [trusted publishing](https://docs.npmjs.com/trusted-publishers/), so it needs no NPM token.

Staged versions are not public yet.

## 3. Approve the staged versions

This step requires two-factor authentication, and NPM CLI 11.15.0 or later. List and inspect the staged versions:

```bash
npm stage list
npm stage view <stage-id>
npm stage download <stage-id>
```

Then approve or reject each of them:

```bash
npm stage approve <stage-id>
npm stage reject <stage-id>
```

You can also approve them on npmjs.com, in the **Staged Packages** tab. Read the [staged publishing documentation](https://docs.npmjs.com/staged-publishing/) for more details.

## Publishing manually

When the workflow cannot run (GitHub is down, for instance), publish from a clean local copy of the released commit:

```bash
npm ci
npm run build
npm run lint
npm run test
npm publish -w <package-name>
```

Run `npm publish` for each package with a new version. You will be asked for two-factor authentication.

## New packages

Trusted publishing can only be set up for a package that already exists on NPM. Publish the first version of a new package manually (see above). Then, on npmjs.com, open the package settings and add a trusted publisher:

- Publisher: GitHub Actions
- Repository: `jacomyal/sigma.js`
- Workflow: `publish.yml`

## Fixing a bad release

Published versions cannot be overwritten. To fix a broken release, deprecate it and publish a new version:

```bash
npm deprecate <package-name>@<version> "<reason>"
```
