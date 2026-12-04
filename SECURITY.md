# Security notes

## Dependabot tar advisories (2026-12-04)

GitHub Dependabot reports 10 open alerts (`#102`–`#111`), all against the
`tar` (npm) package. This document records the triage decision, so the
rationale survives future dependency refreshes.

### What is affected

| Item | Value |
|---|---|
| Package | `tar` 7.5.22 (npm) |
| Introduced via | `@tensorflow/tfjs-node@4.22.0` → `@mapbox/node-pre-gyp@1.0.9` → `tar@^6.1.11` / `tar@^6.2.1` |
| Resolved version | `resolutions.tar = ^7.5.21` in `package.json` |
| Manifest | `yarn.lock` |
| Relationship | Transitive |
| Runtime usage | **None** — `src/` contains no tar import |

### Why the alerts are not exploitable here

Every advisory requires the application to parse an **attacker-supplied**
tar archive (crafted PAX headers, symlink targets, zstd magic bytes, etc.).

This service:

- accepts only image uploads (`image` / `images`) on `/classify` and
  `/classify-many`; there is no archive upload endpoint;
- never imports `tar` at runtime;
- encounters `tar` only during `yarn install`, where `node-pre-gyp` downloads
  a pre-built TensorFlow addon from a hard-coded URL
  (`https://storage.googleapis.com/tf-builds/pre-built-binary`) declared in
  `@tensorflow/tfjs-node/package.json`. That URL is not user-controllable.

The Docker build already sets `npm_config_build_from_source=true`, which
compiles the addon locally and skips the tarball extraction path entirely.

`scripts/verify-no-tar-exposure.mjs` asserts these invariants and is run as
part of `yarn verify`.

### Decision: accept risk, do not upgrade tar

GitHub marks `8.0.2` as the earliest fixed version. Upgrading was attempted
and reverted because it breaks installation:

- `tar` 8 replaced its stream API with promises;
- `@mapbox/node-pre-gyp@1.0.9` (and current `2.0.3`) still call
  `stream.pipe(tar.extract(...))`;
- `@tensorflow/tfjs-node@4.22.0` `scripts/resources.js` calls
  `response.pipe(tar.x({C, strict}))`.

With `tar@8.0.2`, `yarn install --force` fails with
`TypeError: dest.on is not a function` while downloading libtensorflow.

Forcing the upgrade would require patching third-party install scripts and
would break fresh builds, violating the requirement not to change existing
functionality. Since no reachable attack path exists, the risk of the patch
outweighs the benefit. The alerts are therefore accepted with the compensating
control above.

### Re-evaluation triggers

Revisit this decision if any of the following becomes true:

- the service starts accepting tar/tgz uploads or archives from users;
- runtime code imports `tar` or a package that parses untrusted archives;
- `@tensorflow/tfjs-node` is upgraded to a version compatible with tar 8;
- upstream backports fixes into a tar 7.x release.

In those cases: upgrade `resolutions.tar` to `^8.0.2` (or later) and remove
this document.
