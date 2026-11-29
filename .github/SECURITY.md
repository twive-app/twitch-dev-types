# Security Policy

`twitch-dev-types` only contains typings – the published package has no runtime logic and no runtime dependencies, so
it can't leak tokens or talk to Twitch itself. Security issues are therefore rare, but they can still happen, mostly in
the supply chain.

## Reporting a vulnerability

**Please do not report security vulnerabilities through public GitHub issues, discussions or pull requests.**

Use GitHub's private vulnerability reporting instead:
[**Report a vulnerability**](https://github.com/twive-app/twitch-dev-types/security/advisories/new) (Security tab →
Advisories → Report a vulnerability). Only the maintainers can see your report.

Please include as much of the following as you can:

- the affected version (`npm list twitch-dev-types`)
- a description of the issue and its impact
- steps to reproduce or a proof of concept

## Supported versions

| Version                                 | Supported                                |
|-----------------------------------------|------------------------------------------|
| latest release (`latest` on npm)        | ✅                                       |
| prereleases (`next` on npm)             | best effort                              |
| older releases                          | ❌ – please update to the latest release |

## Scope

Examples of what we consider a vulnerability:

- a published version that contains code or files that are not built from this repository, or that wasn't published by
  our release workflow (check the provenance with `npm view twitch-dev-types@<version>`)
- install scripts or runtime code in the published package that do more than export the (empty) compiled modules
- secrets (npm tokens, Twitch credentials) in the repository, its history or the published package
- a weakness in our workflows that lets a pull request publish to npm or read repository secrets

Not in scope – please [open an issue](https://github.com/twive-app/twitch-dev-types/issues/new/choose) instead:

- wrong or missing types, even if they could lead to bugs in your own code
- issues in Twitch itself (Helix, OAuth, EventSub) – report them to
  [Twitch](https://www.twitch.tv/p/legal/security/)
- vulnerabilities in dev dependencies (ESLint, TypeScript, commitlint) that don't end up in the published package

## What happens next

This is a small project maintained in our spare time, so we can't promise fixed response times. On a best-effort basis
we will:

1. confirm that we received your report,
2. investigate it and work on a fix (we may ask you for more details),
3. release the fix, deprecate affected versions on npm and publish a
   [security advisory](https://github.com/twive-app/twitch-dev-types/security/advisories),
4. credit you in the advisory – unless you prefer to stay anonymous.

Please give us a reasonable amount of time to release a fix before you disclose the issue publicly.
