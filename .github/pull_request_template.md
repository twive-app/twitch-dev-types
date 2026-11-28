<!-- Thanks for contributing! Please fill in what applies and delete the rest. -->

## What does this change?

<!-- A short summary – which endpoints, EventSub types, scope or fields. -->

Closes #

## Twitch Docs

<!-- The exact section(s) of https://dev.twitch.tv/docs/ this follows, with the anchor. -->

-

## Checklist

- [ ] The types follow the linked docs section (names, optional/required, `| null` only when documented, enum
  values) and the [Codebase Structure](https://github.com/twive-app/twitch-dev-types/blob/main/.github/CODEBASE.md)
- [ ] Every commit is a [conventional commit](https://www.conventionalcommits.org) whose type matches what changes
  for users of the types – it decides the next version (`fix` → patch, `feat` → minor)
- [ ] Breaking changes (renamed/removed exports or fields, narrower types) use `!` and a `BREAKING CHANGE:` footer –
  they appear in the release notes
  that says what users have to change
- [ ] `npm run typecheck`, `npm run lint:check` and `npm run build` pass
- [ ] The version in `package.json` is unchanged – the release workflow bumps it
- [ ] Made with AI help (e.g. Claude Code)? Then I have reviewed every change myself and checked it against the docs
  – leave unchecked if not

<!-- Pull requests are merged with a merge commit and released to npm right after the merge. -->
