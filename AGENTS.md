# Repository Guide

This repository is mostly Speakeasy-generated code, and it is synced to the public `mistralai/client-ts` repo, so write this file for both readers.

## package.json is generated

Speakeasy rewrites `package.json` on every regen from `.speakeasy/gen.yaml`, so a hand edit lasts until the next regen. Make every `package.json` change in `gen.yaml`, under `typescript`:

- dependencies: `additionalDependencies`
- scripts: `additionalScripts`
- any other key, including security `overrides`: `additionalPackageJSON`

Then mirror the change in `package.json`, run `npm install --registry=https://registry.npmjs.org/`, and commit `gen.yaml`, `package.json` and `package-lock.json` together. The explicit registry keeps the lockfile resolvable outside any private npm mirror.

Pin `overrides` to exact versions. In the dashboard monorepo, the `ts/client-ts custom code` CI step goes red when the `overrides` in `gen.yaml`, `package.json` and `package-lock.json` disagree, and its message names the drifting package.

## Build, Test and Call the API Locally

From this directory, with Node 24.5 or later (or 22.21 or later):

```bash
npm ci
make build-nocheck            # esm/ without the type-check; `make build` needs over 1.2 GB of memory
(cd tests && npm ci) && make test   # expect "725 passed" (the count grows with the code)
make smoke                    # needs MISTRAL_API_KEY; prints "ok: <N> models"
```

Behind an HTTPS egress proxy, such as an agent sandbox, Node's `fetch` ignores `HTTPS_PROXY` unless
`NODE_USE_ENV_PROXY=1` is set. Without it, the same call goes direct and fails with a 401 when the sandbox key is only
valid through the proxy. `make smoke` sets the variable; set it yourself for any other script that uses the SDK there.
