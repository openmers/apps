# Openmers app store

The apps on [apps.openmers.com](https://apps.openmers.com), which shops add in their admin under **Settings → Apps → App store**.

Every folder in `apps/` is one app, exactly as shops get it. Merging a pull request is the approval: the store shows the new state within a few minutes. A new version that may do no more than the approved one is merged by itself once the check passes.

## Send an app or a new version

Read [How do you publish an app for other shops?](https://docs.openmers.com/develop/publish-apps). In short:

1. Open [apps.openmers.com/publish](https://apps.openmers.com/publish), connect GitHub, choose the repository of your app and send it.
2. For a new version, change your repository, raise `version` and send it again.
3. A pull request opens here by itself. A check tells what is wrong. A person reads a new app, and a version that asks for something new.

You can also open the pull request yourself: put the files into `apps/<key>` with a `listing.json`.

An app for your own shop does not belong here: upload its folder in the admin.

## Before approving

1. Open the check **check** of the pull request and read its summary: what the app may use, where it sends data, and what is **new**.
2. Read the changed files. The app does what `about` says, sends nothing it does not need, and its code can be read.
3. Merge.

To warn the shops that have an app, add `"withdrawn": "the reason"` to its `listing.json`. To only stop offering it, delete its folder.

## Licenses

Each app has the license named in its `listing.json`.
