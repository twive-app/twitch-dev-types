<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/twive-app/twitch-dev-types/main/.assets/twitch-dev-types-readme-banner.svg">
    <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/twive-app/twitch-dev-types/main/.assets/twitch-dev-types-readme-banner-dark.svg">
    <img src="https://raw.githubusercontent.com/twive-app/twitch-dev-types/main/.assets/twitch-dev-types-readme-banner-dark.svg" alt="twitch-dev-types" width="600"/>
  </picture>
</p>

<p align="center">
  <strong>Up-to-date Twitch Typings based on the official <a href="https://dev.twitch.tv/docs/">Twitch Dev Docs</a></strong>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/twitch-dev-types"><img src="https://img.shields.io/npm/v/twitch-dev-types.svg?logo=npm&logoColor=ffffff" alt="npm version" /></a>
  <a href="https://github.com/twive-app/twitch-dev-types/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/twive-app/twitch-dev-types/ci.yml?branch=main&label=ci" alt="ci" /></a>
  <a href="https://github.com/twive-app/twitch-dev-types/blob/main/LICENSE"><img src="https://img.shields.io/github/license/twive-app/twitch-dev-types" alt="license" /></a>
  <a href="https://github.com/twive-app/twitch-dev-types/commits/main"><img src="https://img.shields.io/github/last-commit/twive-app/twitch-dev-types.svg?logo=github&logoColor=ffffff" alt="last commit" /></a>
  <a href="https://github.com/twive-app/twitch-dev-types/graphs/contributors"><img src="https://img.shields.io/github/contributors/twive-app/twitch-dev-types.svg?maxAge=3600&logo=github&logoColor=fff&color=00c7be" alt="contributors" /></a>
</p>

## Installation

```bash
npm add twitch-dev-types
yarn add twitch-dev-types
pnpm add twitch-dev-types
bun add twitch-dev-types
```

## Usage

TypeScript:

```ts
import type {RESTGetStreamsResponseBody} from "twitch-dev-types";
import {APIEndpoint} from "twitch-dev-types";

const response: Response = await fetch(`${APIEndpoint.GetStreams}?user_login=twitchdev`, {
    headers: {"Client-Id": clientId, "Authorization": `Bearer ${accessToken}`},
});
const {data}: RESTGetStreamsResponseBody = await response.json();
```

Every type is also available from the area it belongs to: `twitch-dev-types/api`, `twitch-dev-types/authentication`
and `twitch-dev-types/eventsub`.

JavaScript (JSDoc) – enums like `APIEndpoint` are the only values the package exports:

```js
/** @type {import("twitch-dev-types").RESTGetStreamsResponseBody} */
const body = await response.json();
```

## Documentation

| Document                                | Content                                                                        |
|-----------------------------------------|--------------------------------------------------------------------------------|
| [Contributing](.github/CONTRIBUTING.md) | Ways to contribute, setup, commit rules, pull requests, AI tools               |
| [Codebase](.github/CODEBASE.md)         | Project structure, naming conventions and type rules                           |
| [Releasing](.github/RELEASING.md)       | Versioning and publishing to npm (maintainers)                                 |
| [Automation](.github/AUTOMATION.md)     | Twitch changelog → issues → pull request → npm release → Discord, with diagram |
| [Security](.github/SECURITY.md)         | Report vulnerabilities privately, not as an issue                              |

## Contributing

Contributions are welcome! Something missing or wrong? [Open an issue](https://github.com/twive-app/twitch-dev-types/issues/new/choose)
or a pull request against `main` – the [Contributing Guide](.github/CONTRIBUTING.md) has the details.

## License

[MIT](LICENSE) – twitch-dev-types is a part of [twive.app](https://twive.app) and not affiliated with Twitch.
