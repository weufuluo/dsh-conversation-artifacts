# Publishing to the DSH plugin market

The market itself does not accept uploads. It reads the curated list
[`awesome-dsh-plugin/awesome-dsh-plugin`](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin),
so publishing has three steps.

## 1. Publish this package to npm

```sh
npm login
npm publish
```

The package name is `dsh-conversation-artifacts` (unscoped, currently unclaimed).
`npm publish --dry-run` already passes locally.

## 2. Create the GitHub repository

Create a public repository at <https://github.com/weufuluo/dsh-conversation-artifacts>,
then push this directory to it and add the `dsh-plugin` topic.

```sh
git remote add origin https://github.com/weufuluo/dsh-conversation-artifacts.git
git push -u origin main
```

The listing requires the repository to be at least one day old, so submit the PR
the day after the repository is created.

## 3. Add one YAML file to the awesome list

Fork `awesome-dsh-plugin/awesome-dsh-plugin`, add
`data/plugins/weufuluo__dsh-conversation-artifacts.yml`:

```yaml
url: https://github.com/weufuluo/dsh-conversation-artifacts
name: weufuluo/dsh-conversation-artifacts
category: ui
description:
  en: Groups every conversation's artifacts into a folder named after the session and opens them in the right sidebar.
  zh: 按会话把全部产物汇总到以会话标题命名的文件夹，并在右侧栏打开。
```

Do not edit the READMEs by hand. Open a pull request with that one file.

## Local package artifact

`dist/dsh-conversation-artifacts-0.1.0.tgz` is the exact npm tarball
(15 files, 14.1 kB). It is ignored by git.
