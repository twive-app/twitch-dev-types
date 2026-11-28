# Releasing

For maintainers: how a version of `twitch-dev-types` gets from `main` to npm. Everything below is what the workflow
[`workflows/release-flows.yml`](workflows/release-flows.yml) does.

- [1. Versioning](#1-versioning)
- [2. Creating a release](#2-creating-a-release)
- [3. Prereleases](#3-prereleases)
- [4. Automatic checks without a release](#4-automatic-checks-without-a-release)
- [5. When something goes wrong](#5-when-something-goes-wrong)
- [6. Once, before the first release](#6-once-before-the-first-release)
- [7. Checklist](#7-checklist)

## 1. Versioning

[SemVer](https://semver.org), judged by what changes for the **code that uses the types**:

- **Releases:** `X.Y.Z`, tag `vX.Y.Z`
- **Prereleases:** `X.Y.Z-<id>.N`, e.g. `2.0.0-next.1`, tag `v2.0.0-next.1`

| Bump      | When                                                                                                                                                                                                             |
|-----------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **Major** | Code that compiled before can fail to compile: a renamed or removed export, a removed field or enum member, an optional field that becomes required, a narrowed type, a moved export path (`twitch-dev-types/…`) |
| **Minor** | Backwards compatible additions: new endpoints, events, enum members, scopes, optional fields, a new subscription version (`…EventV2`)                                                                            |
| **Patch** | Fixes that follow the docs without breaking usage (a missing `\| null`, a wrong description or `@see` link), dev dependency updates                                                                              |

Twitch sometimes changes a field in a way that breaks typed code (e.g. a field that becomes nullable). Follow the docs
anyway and release it as a minor version, but call it out in the release notes.

The version is set **by hand** in `package.json` – the workflow publishes exactly that version, the tag only names the
release.

## 2. Creating a release

1. **Bump the version** in `package.json` on `main` (pull request or commit `chore: release vX.Y.Z`) and wait for the
   *Continuous Integration* workflow to pass.

2. **Tag `main`** – the tag has to match the version in `package.json`:

   ```bash
   git switch main && git pull
   git tag -a v2.1.0 -m "v2.1.0"
   git push origin v2.1.0
   ```

3. **Create the release** under *Releases → Draft a new release* for the tag. Use *Generate release notes* and group
   them into *Features* (`feat`), *Fixes* (`fix`) and *Breaking changes* (with what users have to change).

4. **Publish** the release. The *Release Flows* workflow (`release: published`) installs the dependencies, runs ESLint,
   builds the package and publishes it with provenance:
   - a release → `npm publish --tag latest`; if the version already exists on npm (e.g. published as `next`), it only
     moves the `latest` dist-tag to it.
   - a release marked as *pre-release* → `npm publish --tag next` (see [Prereleases](#3-prereleases)).

5. **Verify:**

   ```bash
   npm view twitch-dev-types dist-tags     # latest: 2.1.0
   npm view twitch-dev-types@2.1.0         # shows the provenance of the publish
   ```

   and install it in a project: `npm add twitch-dev-types@2.1.0`.

## 3. Prereleases

Set a prerelease version in `package.json` (`2.0.0-next.1`), tag it and tick *Set as a prerelease* when you create the
release. It is published with the dist-tag `next` – `npm add twitch-dev-types@next` installs it, `npm add
twitch-dev-types` keeps installing `latest`.

## 4. Automatic checks without a release

| Trigger                                 | Workflow                      | Result                                                                         |
|-----------------------------------------|-------------------------------|--------------------------------------------------------------------------------|
| Every push, pull requests               | `ci.yml`                      | ESLint, typecheck and build                                                    |
| Mondays 06:00 (Europe/Berlin)           | Dependabot (`dependabot.yml`) | pull requests for dev dependencies and GitHub Actions, minor/patch grouped     |
| Dependabot pull requests                | `dependabot-auto-merge.yml`   | minor and patch updates are merged automatically once the checks are green     |

Dependency updates change nothing in the published package – it has no runtime dependencies – so they don't need a
release on their own.

## 5. When something goes wrong

**The workflow failed before publishing:** fix the cause on `main`, then delete the release and the tag and create
both again:

```bash
gh release delete v2.1.0 --yes
git push origin --delete v2.1.0
git tag -d v2.1.0
```

**A published version is broken:** never unpublish or reuse a version number – npm doesn't allow publishing the same
version twice. Release a patch version (`2.1.1`) with the fix and mark the broken one:

```bash
npm deprecate twitch-dev-types@2.1.0 "Broken release, please update to 2.1.1"
```

**`latest` points to the wrong version:** `npm dist-tag add twitch-dev-types@<version> latest`.

## 6. Once, before the first release

- **npm token:** an automation token of the npm account with publish rights as the repository secret `NPM_TOKEN`.
- **Tag ruleset:** *Settings → Rules → Rulesets → New tag ruleset* for `v*` that restricts creations, updates and
  deletions, with maintainers as the only bypass – only they can start a release.
- **Branch rules:** require the check *ESLint, TypeScript and build* for `main`.
- **Security:** *Settings → Security* (Advanced Security / Code security): enable the dependency graph, Dependabot
  alerts and private vulnerability reporting (`SECURITY.md` links to it).

## 7. Checklist

- [ ] Version in `package.json` bumped on `main`, CI green
- [ ] Tag `vX.Y.Z` created and pushed, matches `package.json`
- [ ] Release created, release notes written (features, fixes, breaking changes), pre-release flag correct
- [ ] Release published, *Release Flows* workflow green
- [ ] `npm view twitch-dev-types dist-tags` shows the version under `latest` (or `next`)
