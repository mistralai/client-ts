.PHONY: help generate test-generate lint build build-nocheck test smoke check-config

help:
	@echo "Available targets:"
	@echo "  make generate        Generate all SDKs (main, Azure, GCP)"
	@echo "  make test-generate   Test SDK generation locally"
	@echo "  make lint            Run linting"
	@echo "  make build           Build all SDKs"
	@echo "  make build-nocheck   Build esm/ without type-checking (fits a small sandbox)"
	@echo "  make test            Run tests"
	@echo "  make smoke           Call the live API once from esm/ (needs MISTRAL_API_KEY)"
	@echo "  make check-config    Check gen.yaml against recommended defaults"
	@echo ""
	@echo "Note: Production SDK generation is done via GitHub Actions:"
	@echo "  .github/workflows/sdk_generation_mistralai_sdk.yaml"

# Generate all SDKs (main, Azure, GCP)
generate:
	speakeasy run -t all

# Test SDK generation locally.
# For production, use GitHub Actions: .github/workflows/sdk_generation_mistralai_sdk.yaml
# This uses the Speakeasy CLI version defined in .speakeasy/workflow.yaml
test-generate:
	speakeasy run --skip-versioning

# Run linting
lint:
	npm run lint

# Build all SDKs
build:
	npm run build
	cd packages/mistralai-azure && npm run build
	cd packages/mistralai-gcp && npm run build

# Build esm/ for the main SDK without the type-check. A full `npm run build`
# type-checks and needs over 1.2 GB of memory, more than a small sandbox has.
build-nocheck:
	npx tsgo --noCheck

esm/index.js:
	$(MAKE) build-nocheck

# Run tests
test:
	cd tests && npm test

# Call the live API once with MISTRAL_API_KEY, from the esm/ build.
# Node's fetch ignores HTTPS_PROXY unless NODE_USE_ENV_PROXY=1 (Node >= 22.21
# or >= 24.5), so behind an egress proxy the call would otherwise go direct.
# Builds esm/ first when it is missing.
smoke: | esm/index.js
	NODE_USE_ENV_PROXY=1 node --input-type=module -e 'import { Mistral } from "./esm/index.js"; const n = (await new Mistral().models.list()).data.length; if (!n) process.exit(1); console.log(`ok: $${n} models`)'

# Check gen.yaml configuration against Speakeasy recommended defaults
check-config:
	speakeasy configure generation check
