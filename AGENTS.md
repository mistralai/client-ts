# Repository Guide

This repository is mostly Speakeasy-generated code, and it is synced to the public `mistralai/client-ts` repo, so write this file for both readers.

## package.json is generated

Speakeasy rewrites `package.json` on every regen from `.speakeasy/gen.yaml`, so a hand edit lasts until the next regen. Make every `package.json` change in `gen.yaml`, under `typescript`:

- dependencies: `additionalDependencies`
- scripts: `additionalScripts`
- any other key, including security `overrides`: `additionalPackageJSON`

Then mirror the change in `package.json`, run `npm install --registry=https://registry.npmjs.org/`, and commit `gen.yaml`, `package.json` and `package-lock.json` together. The explicit registry keeps the lockfile resolvable outside any private npm mirror.

Pin `overrides` to exact versions. In the dashboard monorepo, the `ts/client-ts custom code` CI step goes red when the `overrides` in `gen.yaml`, `package.json` and `package-lock.json` disagree, and its message names the drifting package.
