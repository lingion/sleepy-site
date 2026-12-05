## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)


## Sleepy Android Release integration contract

`lingion/sleepy-site` consumes the GitHub Release body published by `lingion/sleepy`. Treat that body as a versioned cross-repository interface, not arbitrary prose.

- The body contains two complete Markdown documents concatenated in order: English first, Chinese second. Each document has exactly one H1. Do not silently accept a single H1 with the Chinese title nested as H2, extra H1 headings, reversed language order, or an empty language section.
- The parser must identify Markdown heading tokens, not count `#` with a raw regular expression; heading-like text inside fenced code is not a document boundary.
- Keep parser behavior, fixtures/tests, release data pipeline and deploy workflow aligned. Any intentional contract change requires an explicit compatibility decision and coordinated producer/consumer updates. Do not relax validation to hide malformed upstream content.
- When diagnosing a release sync, inspect the current upstream Release body and the exact workflow run/event payload, then identify whether failure occurred during dispatch, data fetch/validation, prerender/build, tests or deploy. A green Android Release workflow does not prove this repository deployed successfully.
- Before reporting a release as integrated, verify the downstream workflow and read back both production language routes. Report the exact run and stage; do not infer production success from a successful build alone.

The producer-side authoring, preflight and end-to-end release checklist is maintained locally at `~/sleepy/docs/sop/release-sop.md` §4.6.
