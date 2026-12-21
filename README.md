# Mistral Typescript Client

<!-- Start Summary [summary] -->
## Summary

Mistral AI API: Our Chat Completion and Embeddings APIs specification. Create your account on [La Plateforme](https://console.mistral.ai) to get access and read the [docs](https://docs.mistral.ai) to learn how to use it.
<!-- End Summary [summary] -->

<!-- Start Table of Contents [toc] -->
## Table of Contents
<!-- $toc-max-depth=2 -->
* [Mistral Typescript Client](#mistral-typescript-client)
  * [SDK Installation](#sdk-installation)
  * [Requirements](#requirements)
  * [API Key Setup](#api-key-setup)
  * [SDK Example Usage](#sdk-example-usage)
  * [Providers' SDKs](#providers-sdks)
  * [Available Resources and Operations](#available-resources-and-operations)
  * [Server-sent event streaming](#server-sent-event-streaming)
  * [Json Streaming](#json-streaming)
  * [Pagination](#pagination)
  * [File uploads](#file-uploads)
  * [Retries](#retries)
  * [Error Handling](#error-handling)
  * [Server Selection](#server-selection)
  * [Custom HTTP Client](#custom-http-client)
  * [Authentication](#authentication)
  * [Standalone functions](#standalone-functions)
  * [Debugging](#debugging)
  * [Telemetry & Observability](#telemetry-observability)
  * [Voice Agents](#voice-agents)
* [Development](#development)
  * [Contributions](#contributions)

<!-- End Table of Contents [toc] -->

<!-- Start SDK Installation [installation] -->
## SDK Installation

The SDK can be installed with either [npm](https://www.npmjs.com/), [pnpm](https://pnpm.io/), [bun](https://bun.sh/) or [yarn](https://classic.yarnpkg.com/en/) package managers.

### NPM

```bash
npm add @mistralai/mistralai
```

### PNPM

```bash
pnpm add @mistralai/mistralai
```

### Bun

```bash
bun add @mistralai/mistralai
```

### Yarn

```bash
yarn add @mistralai/mistralai
```

> [!NOTE]
> This package is published as an ES Module (ESM) only. For applications using
> CommonJS, use `await import("@mistralai/mistralai")` to import and use this package.
<!-- End SDK Installation [installation] -->

<!-- Start Requirements [requirements] -->
## Requirements

For supported JavaScript runtimes, please consult [RUNTIMES.md](RUNTIMES.md).
<!-- End Requirements [requirements] -->

## API Key Setup

Before you begin, you will need a Mistral AI API key.

1. Get your own Mistral API Key: <https://docs.mistral.ai/#api-access>
2. Set your Mistral API Key as an environment variable. You only need to do this once.

```bash
# set Mistral API Key (using zsh for example)
$ echo 'export MISTRAL_API_KEY=[your_key_here]' >> ~/.zshenv

# reload the environment (or just quit and open a new terminal)
$ source ~/.zshenv
```

### Service-account token

Node workloads with a mounted service-account token can set `MISTRAL_SA_TOKEN_PATH` instead. The file is re-read on every request, so rotation is picked up. Credentials resolve in this order:

1. an `Authorization` header passed per request via `headers`
2. `new Mistral({ apiKey })`, which also accepts an async function
3. the token at `MISTRAL_SA_TOKEN_PATH`
4. `MISTRAL_API_KEY`

An unreadable or empty token file fails the request with an `UnexpectedClientError` whose `cause` explains why.

<!-- Start SDK Example Usage [usage] -->
## SDK Example Usage

### Create Chat Completions

This example shows how to create chat completions.

```typescript
import { Mistral } from "@mistralai/mistralai";

const mistral = new Mistral({
  apiKey: process.env["MISTRAL_API_KEY"] ?? "",
});

async function run() {
  const result = await mistral.chat.complete({
    model: "mistral-large-latest",
    messages: [
      {
        role: "user",
        content:
          "Who is the best French painter? Answer in one short sentence.",
      },
    ],
    responseFormat: {
      type: "text",
    },
  });

  console.log(result);
}

run();

```

### Upload a file

This example shows how to upload a file.

```typescript
import { Mistral } from "@mistralai/mistralai";
import { openAsBlob } from "node:fs";

const mistral = new Mistral({
  apiKey: process.env["MISTRAL_API_KEY"] ?? "",
});

async function run() {
  const result = await mistral.files.upload({
    purpose: "batch",
    file: await openAsBlob("example.file"),
  });

  console.log(result);
}

run();

```

### Create Agents Completions

This example shows how to create agents completions.

```typescript
import { Mistral } from "@mistralai/mistralai";

const mistral = new Mistral({
  apiKey: process.env["MISTRAL_API_KEY"] ?? "",
});

async function run() {
  const result = await mistral.agents.complete({
    messages: [
      {
        role: "user",
        content:
          "Who is the best French painter? Answer in one short sentence.",
      },
    ],
    responseFormat: {
      type: "text",
    },
    agentId: "<id>",
  });

  console.log(result);
}

run();

```

### Create Embedding Request

This example shows how to create embedding request.

```typescript
import { Mistral } from "@mistralai/mistralai";

const mistral = new Mistral({
  apiKey: process.env["MISTRAL_API_KEY"] ?? "",
});

async function run() {
  const result = await mistral.embeddings.create({
    model: "mistral-embed",
    inputs: [
      "Embed this sentence.",
      "As well as this one.",
    ],
  });

  console.log(result);
}

run();

```
<!-- End SDK Example Usage [usage] -->

## Providers' SDKs

We have dedicated SDKs for the following providers:

- [GCP](https://github.com/mistralai/client-ts/tree/main/packages/mistralai-gcp)
- [Azure](https://github.com/mistralai/client-ts/tree/main/packages/mistralai-azure)

<!-- Start Available Resources and Operations [operations] -->
## Available Resources and Operations

<details open>
<summary>Available methods</summary>

### [Agents](docs/sdks/agents/README.md)

* [complete](docs/sdks/agents/README.md#complete) - Agents Completion
* [stream](docs/sdks/agents/README.md#stream) - Stream Agents completion

### [Audio.Agents](docs/sdks/audioagents/README.md)

* [list](docs/sdks/audioagents/README.md#list) - List audio agents
* [create](docs/sdks/audioagents/README.md#create) - Create an audio agent
* [get](docs/sdks/audioagents/README.md#get) - Get an audio agent
* [update](docs/sdks/audioagents/README.md#update) - Update an audio agent
* [delete](docs/sdks/audioagents/README.md#delete) - Delete an audio agent
* [listVersions](docs/sdks/audioagents/README.md#listversions) - List audio agent versions
* [listSessions](docs/sdks/audioagents/README.md#listsessions) - List audio agent sessions

### [Audio.Sessions](docs/sdks/audiosessions/README.md)

* [create](docs/sdks/audiosessions/README.md#create) - Create an agent session
* [get](docs/sdks/audiosessions/README.md#get) - Get session status
* [update](docs/sdks/audiosessions/README.md#update) - Update a live agent session
* [~~delete~~](docs/sdks/audiosessions/README.md#delete) - Stop an agent session :warning: **Deprecated** Use [close](docs/sdks/audiosessions/README.md#close) instead.
* [close](docs/sdks/audiosessions/README.md#close) - Close an agent session

### [Audio.Speech](docs/sdks/speech/README.md)

* [complete](docs/sdks/speech/README.md#complete) - Speech

### [Audio.Transcriptions](docs/sdks/transcriptions/README.md)

* [complete](docs/sdks/transcriptions/README.md#complete) - Create Transcription
* [stream](docs/sdks/transcriptions/README.md#stream) - Create Streaming Transcription (SSE)

### [Audio.Voices](docs/sdks/voices/README.md)

* [~~list~~](docs/sdks/voices/README.md#list) - List all voices :warning: **Deprecated** Use [search](docs/sdks/voices/README.md#search) instead.
* [create](docs/sdks/voices/README.md#create) - Create a new voice
* [delete](docs/sdks/voices/README.md#delete) - Delete a custom voice
* [update](docs/sdks/voices/README.md#update) - Update voice metadata
* [get](docs/sdks/voices/README.md#get) - Get voice details
* [getSampleAudio](docs/sdks/voices/README.md#getsampleaudio) - Get voice sample audio
* [search](docs/sdks/voices/README.md#search) - List voices, cursor-paginated

### [Batch.Jobs](docs/sdks/jobs/README.md)

* [list](docs/sdks/jobs/README.md#list) - Get Batch Jobs
* [create](docs/sdks/jobs/README.md#create) - Create Batch Job
* [get](docs/sdks/jobs/README.md#get) - Get Batch Job
* [delete](docs/sdks/jobs/README.md#delete) - Delete Batch Job
* [cancel](docs/sdks/jobs/README.md#cancel) - Cancel Batch Job

### [Beta.Agents](docs/sdks/betaagents/README.md)

* [create](docs/sdks/betaagents/README.md#create) - Create a agent that can be used within a conversation.
* [~~list~~](docs/sdks/betaagents/README.md#list) - List agent entities. :warning: **Deprecated** Use [listPages](docs/sdks/betaagents/README.md#listpages) instead.
* [listPages](docs/sdks/betaagents/README.md#listpages) - List agent entities, cursor-paginated.
* [get](docs/sdks/betaagents/README.md#get) - Retrieve an agent entity.
* [update](docs/sdks/betaagents/README.md#update) - Update an agent entity.
* [delete](docs/sdks/betaagents/README.md#delete) - Delete an agent entity.
* [updateVersion](docs/sdks/betaagents/README.md#updateversion) - Update an agent version.
* [listVersions](docs/sdks/betaagents/README.md#listversions) - List all versions of an agent.
* [getVersion](docs/sdks/betaagents/README.md#getversion) - Retrieve a specific version of an agent.
* [createVersionAlias](docs/sdks/betaagents/README.md#createversionalias) - Create or update an agent version alias.
* [listVersionAliases](docs/sdks/betaagents/README.md#listversionaliases) - List all aliases for an agent.
* [deleteVersionAlias](docs/sdks/betaagents/README.md#deleteversionalias) - Delete an agent version alias.

### [Beta.ApiKeys](docs/sdks/apikeys/README.md)

* [selfRevoke](docs/sdks/apikeys/README.md#selfrevoke) - Permanently revoke the API key making this request

### [Beta.Billing](docs/sdks/billing/README.md)

* [getSubscription](docs/sdks/billing/README.md#getsubscription) - Get Subscription
* [getBudget](docs/sdks/billing/README.md#getbudget) - Get Budget
* [getMySpendingLimits](docs/sdks/billing/README.md#getmyspendinglimits) - Get My Spending Limits

### [Beta.Connectors](docs/sdks/connectors/README.md)

* [create](docs/sdks/connectors/README.md#create) - Create a new connector.
* [list](docs/sdks/connectors/README.md#list) - List all connectors.
* [getAuthUrl](docs/sdks/connectors/README.md#getauthurl) - Get the auth URL for a connector.
* [share](docs/sdks/connectors/README.md#share) - Share a private connector to the current workspace.
* [unshare](docs/sdks/connectors/README.md#unshare) - Unshare a connector from the current workspace.
* [shareToOrganization](docs/sdks/connectors/README.md#sharetoorganization) - Share a connector to the current organization.
* [unshareFromOrganization](docs/sdks/connectors/README.md#unsharefromorganization) - Unshare a connector from the current organization.
* [activateForConsumer](docs/sdks/connectors/README.md#activateforconsumer) - Activate a connector for the given consumer (organization, workspace, user).
* [deactivateForConsumer](docs/sdks/connectors/README.md#deactivateforconsumer) - Deactivate a connector for the current consumer (at organization, workspace or user level).
* [~~callTool~~](docs/sdks/connectors/README.md#calltool) - Call Connector Tool :warning: **Deprecated**
* [listTools](docs/sdks/connectors/README.md#listtools) - List tools for a connector.
* [getAuthenticationMethods](docs/sdks/connectors/README.md#getauthenticationmethods) - Get authentication methods for a connector.
* [listOrganizationCredentials](docs/sdks/connectors/README.md#listorganizationcredentials) - List organization credentials for a connector.
* [listWorkspaceCredentials](docs/sdks/connectors/README.md#listworkspacecredentials) - List workspace credentials for a connector.
* [listUserCredentials](docs/sdks/connectors/README.md#listusercredentials) - List user credentials for a connector.
* [deleteAllUserCredentials](docs/sdks/connectors/README.md#deleteallusercredentials) - Delete all user credentials for a connector.
* [createCredentials](docs/sdks/connectors/README.md#createcredentials) - Create consumer credentials for a connector.
* [updateCredentials](docs/sdks/connectors/README.md#updatecredentials) - Create or update consumer credentials for a connector.
* [deleteCredentials](docs/sdks/connectors/README.md#deletecredentials) - Delete credentials for a consumer.
* [get](docs/sdks/connectors/README.md#get) - Get a connector.
* [update](docs/sdks/connectors/README.md#update) - Update a connector.
* [delete](docs/sdks/connectors/README.md#delete) - Delete a connector.

### [Beta.Context.SearchIndexes](docs/sdks/searchindexes/README.md)

* [create](docs/sdks/searchindexes/README.md#create) - Create a managed index
* [list](docs/sdks/searchindexes/README.md#list) - List managed indexes
* [get](docs/sdks/searchindexes/README.md#get) - Get a managed index
* [update](docs/sdks/searchindexes/README.md#update) - Update a managed index schema
* [delete](docs/sdks/searchindexes/README.md#delete) - Delete a managed index
* [ingestDocuments](docs/sdks/searchindexes/README.md#ingestdocuments) - Ingest documents into a managed index
* [deleteDocuments](docs/sdks/searchindexes/README.md#deletedocuments) - Delete documents from a managed index
* [deleteDocumentsByFilter](docs/sdks/searchindexes/README.md#deletedocumentsbyfilter) - Delete the documents of a search index that match a filter
* [updateDocument](docs/sdks/searchindexes/README.md#updatedocument) - Update a document's fields in a managed index
* [search](docs/sdks/searchindexes/README.md#search) - Search a managed index
* [navigate](docs/sdks/searchindexes/README.md#navigate) - Navigate to adjacent chunks
* [read](docs/sdks/searchindexes/README.md#read) - Read chunks within a span
* [grep](docs/sdks/searchindexes/README.md#grep) - Grep for a pattern within a source
* [getChunk](docs/sdks/searchindexes/README.md#getchunk) - Get a single chunk by id
* [getIndexSummary](docs/sdks/searchindexes/README.md#getindexsummary) - Get Managed Index Summary
* [generateIndexSummary](docs/sdks/searchindexes/README.md#generateindexsummary) - Generate a summary field for a managed index
* [setIndexSummary](docs/sdks/searchindexes/README.md#setindexsummary) - Set Managed Index Summary

### [Beta.Conversations](docs/sdks/conversations/README.md)

* [start](docs/sdks/conversations/README.md#start) - Create a conversation and append entries to it.
* [list](docs/sdks/conversations/README.md#list) - List all created conversations.
* [get](docs/sdks/conversations/README.md#get) - Retrieve a conversation information.
* [delete](docs/sdks/conversations/README.md#delete) - Delete a conversation.
* [append](docs/sdks/conversations/README.md#append) - Append new entries to an existing conversation.
* [getHistory](docs/sdks/conversations/README.md#gethistory) - Retrieve all entries in a conversation.
* [getMessages](docs/sdks/conversations/README.md#getmessages) - Retrieve all messages in a conversation.
* [restart](docs/sdks/conversations/README.md#restart) - Restart a conversation starting from a given entry.
* [startStream](docs/sdks/conversations/README.md#startstream) - Create a conversation and append entries to it.
* [appendStream](docs/sdks/conversations/README.md#appendstream) - Append new entries to an existing conversation.
* [restartStream](docs/sdks/conversations/README.md#restartstream) - Restart a conversation starting from a given entry.

### [Beta.Libraries](docs/sdks/libraries/README.md)

* [list](docs/sdks/libraries/README.md#list) - List all libraries you have access to.
* [create](docs/sdks/libraries/README.md#create) - Create a new Library.
* [get](docs/sdks/libraries/README.md#get) - Detailed information about a specific Library.
* [delete](docs/sdks/libraries/README.md#delete) - Delete a library and all of it's document.
* [update](docs/sdks/libraries/README.md#update) - Update a library.
* [~~librariesUpdateV1~~](docs/sdks/libraries/README.md#librariesupdatev1) - Update a library. :warning: **Deprecated**

#### [Beta.Libraries.Accesses](docs/sdks/accesses/README.md)

* [list](docs/sdks/accesses/README.md#list) - List all of the access to this library.
* [updateOrCreate](docs/sdks/accesses/README.md#updateorcreate) - Create or update an access level.
* [delete](docs/sdks/accesses/README.md#delete) - Delete an access level.

#### [Beta.Libraries.Documents](docs/sdks/documents/README.md)

* [list](docs/sdks/documents/README.md#list) - List documents in a given library.
* [upload](docs/sdks/documents/README.md#upload) - Upload a new document.
* [get](docs/sdks/documents/README.md#get) - Retrieve the metadata of a specific document.
* [update](docs/sdks/documents/README.md#update) - Update the metadata of a specific document.
* [~~librariesDocumentsUpdateV1~~](docs/sdks/documents/README.md#librariesdocumentsupdatev1) - Update the metadata of a specific document. :warning: **Deprecated**
* [delete](docs/sdks/documents/README.md#delete) - Delete a document.
* [textContent](docs/sdks/documents/README.md#textcontent) - Retrieve the text content of a specific document.
* [status](docs/sdks/documents/README.md#status) - Retrieve the processing status of a specific document.
* [getSignedUrl](docs/sdks/documents/README.md#getsignedurl) - Retrieve the signed URL of a specific document.
* [extractedTextSignedUrl](docs/sdks/documents/README.md#extractedtextsignedurl) - Retrieve the signed URL of text extracted from a given document.
* [reprocess](docs/sdks/documents/README.md#reprocess) - Reprocess a document.

### [Beta.Observability.Datasets](docs/sdks/datasets/README.md)

* [create](docs/sdks/datasets/README.md#create) - Create a new empty dataset
* [list](docs/sdks/datasets/README.md#list) - List existing datasets
* [fetch](docs/sdks/datasets/README.md#fetch) - Get dataset by ID or slug
* [delete](docs/sdks/datasets/README.md#delete) - Delete a dataset
* [update](docs/sdks/datasets/README.md#update) - Patch dataset
* [listRecords](docs/sdks/datasets/README.md#listrecords) - List existing records in the dataset
* [createRecord](docs/sdks/datasets/README.md#createrecord) - Add a record to the dataset
* [createRecords](docs/sdks/datasets/README.md#createrecords) - Add several records to the dataset
* [importFromFile](docs/sdks/datasets/README.md#importfromfile) - Populate the dataset with records from an uploaded file
* [importFromSpans](docs/sdks/datasets/README.md#importfromspans) - Populate the dataset with records mapped from telemetry spans
* [importFromDatasetRecords](docs/sdks/datasets/README.md#importfromdatasetrecords) - Populate the dataset with records from another dataset
* [exportToJsonl](docs/sdks/datasets/README.md#exporttojsonl) - Export to the Files API and retrieve presigned URL to download the resulting JSONL file
* [fetchTask](docs/sdks/datasets/README.md#fetchtask) - Get status of a dataset import task
* [listTasks](docs/sdks/datasets/README.md#listtasks) - List import tasks for the given dataset

#### [Beta.Observability.Datasets.Records](docs/sdks/datasetsrecords/README.md)

* [fetch](docs/sdks/datasetsrecords/README.md#fetch) - Get the content of a given dataset record
* [delete](docs/sdks/datasetsrecords/README.md#delete) - Delete a record from a dataset
* [bulkDelete](docs/sdks/datasetsrecords/README.md#bulkdelete) - Delete multiple records from datasets
* [updatePayload](docs/sdks/datasetsrecords/README.md#updatepayload) - Update a dataset record payload
* [updateProperties](docs/sdks/datasetsrecords/README.md#updateproperties) - Update dataset record properties

### [Beta.Observability.Destinations](docs/sdks/destinations/README.md)

* [create](docs/sdks/destinations/README.md#create) - Create a destination
* [list](docs/sdks/destinations/README.md#list) - List destinations
* [get](docs/sdks/destinations/README.md#get) - Get a destination
* [update](docs/sdks/destinations/README.md#update) - Update a destination
* [delete](docs/sdks/destinations/README.md#delete) - Delete a destination

### [Beta.Observability.Evaluations](docs/sdks/evaluations/README.md)

* [createPipeline](docs/sdks/evaluations/README.md#createpipeline) - Create a pipeline
* [listPipelines](docs/sdks/evaluations/README.md#listpipelines) - List pipelines
* [getPipeline](docs/sdks/evaluations/README.md#getpipeline) - Get a pipeline
* [updatePipeline](docs/sdks/evaluations/README.md#updatepipeline) - Update a pipeline
* [deletePipeline](docs/sdks/evaluations/README.md#deletepipeline) - Delete a pipeline
* [list](docs/sdks/evaluations/README.md#list) - List evaluations for a project
* [get](docs/sdks/evaluations/README.md#get) - Get evaluation by slug

#### [Beta.Observability.Evaluations.Optimizations](docs/sdks/optimizations/README.md)

* [list](docs/sdks/optimizations/README.md#list) - List optimizations with optional filters
* [get](docs/sdks/optimizations/README.md#get) - Get an optimization by id (with its anchored evaluation + project)
* [listTrials](docs/sdks/optimizations/README.md#listtrials) - List an optimization's trials with their observation runs (paginated)

#### [Beta.Observability.Evaluations.Projects](docs/sdks/projects/README.md)

* [list](docs/sdks/projects/README.md#list) - List projects
* [get](docs/sdks/projects/README.md#get) - Get project by slug

#### [Beta.Observability.Evaluations.Records](docs/sdks/evaluationsrecords/README.md)

* [get](docs/sdks/evaluationsrecords/README.md#get) - Get a specific record from an evaluation run
* [search](docs/sdks/evaluationsrecords/README.md#search) - Search records for an evaluation run with content filters

#### [Beta.Observability.Evaluations.Runs](docs/sdks/evaluationsruns/README.md)

* [search](docs/sdks/evaluationsruns/README.md#search) - Search evaluation runs with filters
* [searchAll](docs/sdks/evaluationsruns/README.md#searchall) - Search evaluation runs across all evaluations
* [get](docs/sdks/evaluationsruns/README.md#get) - Get a specific evaluation run by ID
* [getStatistics](docs/sdks/evaluationsruns/README.md#getstatistics) - Get statistics for a specific evaluation run
* [computeStatistics](docs/sdks/evaluationsruns/README.md#computestatistics) - Compute statistics for a specific evaluation run with optional filters

#### [Beta.Observability.Evaluations.Scorers](docs/sdks/scorers/README.md)

* [list](docs/sdks/scorers/README.md#list) - List scorers
* [create](docs/sdks/scorers/README.md#create) - Create a scorer
* [get](docs/sdks/scorers/README.md#get) - Get a scorer by slug
* [update](docs/sdks/scorers/README.md#update) - Edit a scorer
* [delete](docs/sdks/scorers/README.md#delete) - Delete a scorer
* [getVersion](docs/sdks/scorers/README.md#getversion) - Get one version of a scorer
* [listTemplates](docs/sdks/scorers/README.md#listtemplates) - List Mistral scorer templates
* [getTemplate](docs/sdks/scorers/README.md#gettemplate) - Get a Mistral scorer template by slug

### [Beta.Observability.Logs](docs/sdks/logs/README.md)

* [search](docs/sdks/logs/README.md#search) - Search logs
* [list](docs/sdks/logs/README.md#list) - Get log field definitions
* [fetchOptions](docs/sdks/logs/README.md#fetchoptions) - Get options for a log field

### [Beta.Observability.Spans](docs/sdks/spans/README.md)

* [searchSpans](docs/sdks/spans/README.md#searchspans) - Search spans
* [aggregate](docs/sdks/spans/README.md#aggregate) - Aggregate spans
* [aggregateSpanEvaluations](docs/sdks/spans/README.md#aggregatespanevaluations) - Aggregate span evaluations
* [searchSpanEvaluations](docs/sdks/spans/README.md#searchspanevaluations) - Search span evaluations
* [searchLatestSpanEvaluations](docs/sdks/spans/README.md#searchlatestspanevaluations) - Search latest span evaluations
* [searchPipelineResults](docs/sdks/spans/README.md#searchpipelineresults) - Search pipeline results
* [listPipelineResultFields](docs/sdks/spans/README.md#listpipelineresultfields) - Get pipeline result field definitions
* [listSpanFields](docs/sdks/spans/README.md#listspanfields) - Get span field definitions
* [listSpanEvalFields](docs/sdks/spans/README.md#listspanevalfields) - Get span evaluation field definitions
* [fetchSpanFieldOptions](docs/sdks/spans/README.md#fetchspanfieldoptions) - Get options for a span field
* [fetchSpanEvalFieldOptions](docs/sdks/spans/README.md#fetchspanevalfieldoptions) - Get options for a span evaluation field

### [Beta.Observability.Traces](docs/sdks/traces/README.md)

* [search](docs/sdks/traces/README.md#search) - Search traces
* [aggregate](docs/sdks/traces/README.md#aggregate) - Aggregate traces
* [getTraceFields](docs/sdks/traces/README.md#gettracefields) - Get trace field definitions
* [getTraceById](docs/sdks/traces/README.md#gettracebyid) - Get trace by id
* [getTraceSpans](docs/sdks/traces/README.md#gettracespans) - Get trace spans
* [fetchOptions](docs/sdks/traces/README.md#fetchoptions) - Get options for a trace field
* [getSpanById](docs/sdks/traces/README.md#getspanbyid) - Get span by id

### [Beta.Prompts](docs/sdks/prompts/README.md)

* [list](docs/sdks/prompts/README.md#list) - ListPrompts
* [create](docs/sdks/prompts/README.md#create) - CreatePrompt
* [get](docs/sdks/prompts/README.md#get) - GetPrompt
* [delete](docs/sdks/prompts/README.md#delete) - DeletePrompt
* [updateMetadata](docs/sdks/prompts/README.md#updatemetadata) - UpdatePrompt
* [listVersions](docs/sdks/prompts/README.md#listversions) - ListPromptVersions
* [createVersion](docs/sdks/prompts/README.md#createversion) - CreatePromptVersion
* [getVersion](docs/sdks/prompts/README.md#getversion) - GetPromptVersion
* [updateVersionMetadata](docs/sdks/prompts/README.md#updateversionmetadata) - UpdatePromptVersionMetadata

### [Beta.Rag.IngestionPipelineConfigurations](docs/sdks/ingestionpipelineconfigurations/README.md)

* [list](docs/sdks/ingestionpipelineconfigurations/README.md#list) - List ingestion pipeline configurations
* [register](docs/sdks/ingestionpipelineconfigurations/README.md#register) - Register Config
* [updateRunInfo](docs/sdks/ingestionpipelineconfigurations/README.md#updateruninfo) - Update Run Info

### [Beta.ServiceAccounts](docs/sdks/serviceaccounts/README.md)

* [create](docs/sdks/serviceaccounts/README.md#create) - Create Service Account
* [list](docs/sdks/serviceaccounts/README.md#list) - List Service Accounts
* [listAssignableRoles](docs/sdks/serviceaccounts/README.md#listassignableroles) - List Assignable Service Account Roles
* [get](docs/sdks/serviceaccounts/README.md#get) - Get Service Account
* [update](docs/sdks/serviceaccounts/README.md#update) - Update Service Account
* [delete](docs/sdks/serviceaccounts/README.md#delete) - Delete Service Account
* [suspend](docs/sdks/serviceaccounts/README.md#suspend) - Suspend Service Account
* [resume](docs/sdks/serviceaccounts/README.md#resume) - Resume Service Account
* [setRoles](docs/sdks/serviceaccounts/README.md#setroles) - Set Service Account Roles
* [listRoles](docs/sdks/serviceaccounts/README.md#listroles) - List Service Account Roles

### [Beta.Skills](docs/sdks/skills/README.md)

* [list](docs/sdks/skills/README.md#list) - ListSkills
* [create](docs/sdks/skills/README.md#create) - CreateSkill
* [get](docs/sdks/skills/README.md#get) - GetSkill
* [delete](docs/sdks/skills/README.md#delete) - DeleteSkill
* [updateMetadata](docs/sdks/skills/README.md#updatemetadata) - UpdateSkill
* [listVersions](docs/sdks/skills/README.md#listversions) - ListSkillVersions
* [createVersion](docs/sdks/skills/README.md#createversion) - CreateSkillVersion
* [getVersion](docs/sdks/skills/README.md#getversion) - GetSkillVersion
* [updateVersionMetadata](docs/sdks/skills/README.md#updateversionmetadata) - UpdateSkillVersionMetadata

### [Beta.Triggers](docs/sdks/triggers/README.md)

* [create](docs/sdks/triggers/README.md#create) - Create Trigger
* [list](docs/sdks/triggers/README.md#list) - List Triggers
* [get](docs/sdks/triggers/README.md#get) - Get Trigger
* [delete](docs/sdks/triggers/README.md#delete) - Delete Trigger
* [listEvents](docs/sdks/triggers/README.md#listevents) - List Trigger Events
* [deactivate](docs/sdks/triggers/README.md#deactivate) - Deactivate Trigger
* [activate](docs/sdks/triggers/README.md#activate) - Activate Trigger

### [Beta.Users](docs/sdks/users/README.md)

* [getIdentity](docs/sdks/users/README.md#getidentity) - Get Identity
* [listOrganizations](docs/sdks/users/README.md#listorganizations) - List Organizations
* [listWorkspaces](docs/sdks/users/README.md#listworkspaces) - List Workspaces
* [whoami](docs/sdks/users/README.md#whoami) - Whoami

### [Beta.Webhooks](docs/sdks/webhooks/README.md)

* [list](docs/sdks/webhooks/README.md#list) - List Webhooks
* [create](docs/sdks/webhooks/README.md#create) - Create Webhook
* [get](docs/sdks/webhooks/README.md#get) - Get Webhook
* [delete](docs/sdks/webhooks/README.md#delete) - Delete Webhook
* [getSigningSecret](docs/sdks/webhooks/README.md#getsigningsecret) - Get Webhook Signing Secret

### [Chat](docs/sdks/chat/README.md)

* [complete](docs/sdks/chat/README.md#complete) - Chat Completion
* [stream](docs/sdks/chat/README.md#stream) - Stream chat completion

### [Classifiers](docs/sdks/classifiers/README.md)

* [moderate](docs/sdks/classifiers/README.md#moderate) - Moderations
* [moderateChat](docs/sdks/classifiers/README.md#moderatechat) - Chat Moderations
* [classify](docs/sdks/classifiers/README.md#classify) - Classifications
* [classifyChat](docs/sdks/classifiers/README.md#classifychat) - Chat Classifications

### [Embeddings](docs/sdks/embeddings/README.md)

* [create](docs/sdks/embeddings/README.md#create) - Embeddings

### [Events](docs/sdks/events/README.md)

* [getStreamEvents](docs/sdks/events/README.md#getstreamevents) - Get Stream Events
* [getWorkflowEvents](docs/sdks/events/README.md#getworkflowevents) - Get Workflow Events

### [Files](docs/sdks/files/README.md)

* [upload](docs/sdks/files/README.md#upload) - Upload File
* [list](docs/sdks/files/README.md#list) - List Files
* [retrieve](docs/sdks/files/README.md#retrieve) - Retrieve File
* [delete](docs/sdks/files/README.md#delete) - Delete File
* [download](docs/sdks/files/README.md#download) - Download File
* [getSignedUrl](docs/sdks/files/README.md#getsignedurl) - Get Signed Url

### [Fim](docs/sdks/fim/README.md)

* [complete](docs/sdks/fim/README.md#complete) - Fim Completion
* [stream](docs/sdks/fim/README.md#stream) - Stream fim completion

### [Models](docs/sdks/models/README.md)

* [list](docs/sdks/models/README.md#list) - List Models
* [retrieve](docs/sdks/models/README.md#retrieve) - Retrieve Model
* [delete](docs/sdks/models/README.md#delete) - Delete Model
* [update](docs/sdks/models/README.md#update) - Update Fine Tuned Model
* [archive](docs/sdks/models/README.md#archive) - Archive Fine Tuned Model
* [unarchive](docs/sdks/models/README.md#unarchive) - Unarchive Fine Tuned Model

### [Ocr](docs/sdks/ocr/README.md)

* [process](docs/sdks/ocr/README.md#process) - OCR

### [Realtime.Sessions](docs/sdks/realtimesessions/README.md)

* [create](docs/sdks/realtimesessions/README.md#create) - Create Client Session

### [Responses](docs/sdks/responses/README.md)

* [create](docs/sdks/responses/README.md#create) - Create Response
* [countInputTokens](docs/sdks/responses/README.md#countinputtokens) - Count Input Tokens

### [Watermarking](docs/sdks/watermarking/README.md)

* [detect](docs/sdks/watermarking/README.md#detect) - Detections
* [detectMultipart](docs/sdks/watermarking/README.md#detectmultipart) - Detections

### [Workflows](docs/sdks/workflows/README.md)

* [getWorkflows](docs/sdks/workflows/README.md#getworkflows) - Get Workflows
* [getWorkflowRegistrations](docs/sdks/workflows/README.md#getworkflowregistrations) - Get Workflow Registrations
* [executeWorkflow](docs/sdks/workflows/README.md#executeworkflow) - Execute Workflow
* [~~executeWorkflowRegistration~~](docs/sdks/workflows/README.md#executeworkflowregistration) - Execute Workflow Registration :warning: **Deprecated**
* [getWorkflow](docs/sdks/workflows/README.md#getworkflow) - Get Workflow
* [updateWorkflow](docs/sdks/workflows/README.md#updateworkflow) - Update Workflow
* [getWorkflowRegistration](docs/sdks/workflows/README.md#getworkflowregistration) - Get Workflow Registration
* [bulkArchiveWorkflows](docs/sdks/workflows/README.md#bulkarchiveworkflows) - Bulk Archive Workflows
* [bulkUnarchiveWorkflows](docs/sdks/workflows/README.md#bulkunarchiveworkflows) - Bulk Unarchive Workflows
* [addWorkflowTags](docs/sdks/workflows/README.md#addworkflowtags) - Add Workflow Tags
* [archiveWorkflow](docs/sdks/workflows/README.md#archiveworkflow) - Archive Workflow
* [unarchiveWorkflow](docs/sdks/workflows/README.md#unarchiveworkflow) - Unarchive Workflow

#### [Workflows.Deployments](docs/sdks/deployments/README.md)

* [unhardenDeployment](docs/sdks/deployments/README.md#unhardendeployment) - Unharden Deployment
* [listDeployments](docs/sdks/deployments/README.md#listdeployments) - List Deployments
* [createDeployment](docs/sdks/deployments/README.md#createdeployment) - Create Deployment
* [updateDeployment](docs/sdks/deployments/README.md#updatedeployment) - Update Deployment
* [deleteDeployment](docs/sdks/deployments/README.md#deletedeployment) - Delete Deployment
* [getDeployment](docs/sdks/deployments/README.md#getdeployment) - Get Deployment
* [stopDeployment](docs/sdks/deployments/README.md#stopdeployment) - Stop Deployment
* [startDeployment](docs/sdks/deployments/README.md#startdeployment) - Start Deployment
* [restartDeployment](docs/sdks/deployments/README.md#restartdeployment) - Restart Deployment
* [listDeploymentWorkers](docs/sdks/deployments/README.md#listdeploymentworkers) - List Deployment Workers
* [getDeploymentArchive](docs/sdks/deployments/README.md#getdeploymentarchive) - Get Deployment Archive
* [createDeploymentArchive](docs/sdks/deployments/README.md#createdeploymentarchive) - Create Deployment Archive
* [getDeploymentLogs](docs/sdks/deployments/README.md#getdeploymentlogs) - Get Deployment Logs
* [streamDeploymentLogs](docs/sdks/deployments/README.md#streamdeploymentlogs) - Stream Deployment Logs

#### [Workflows.Events](docs/sdks/workflowsevents/README.md)

* [getStreamEvents](docs/sdks/workflowsevents/README.md#getstreamevents) - Get Stream Events
* [getWorkflowEvents](docs/sdks/workflowsevents/README.md#getworkflowevents) - Get Workflow Events

#### [Workflows.Executions](docs/sdks/executions/README.md)

* [getWorkflowExecution](docs/sdks/executions/README.md#getworkflowexecution) - Get Workflow Execution
* [getWorkflowExecutionHistory](docs/sdks/executions/README.md#getworkflowexecutionhistory) - Get Workflow Execution History
* [signalWorkflowExecution](docs/sdks/executions/README.md#signalworkflowexecution) - Signal Workflow Execution
* [queryWorkflowExecution](docs/sdks/executions/README.md#queryworkflowexecution) - Query Workflow Execution
* [terminateWorkflowExecution](docs/sdks/executions/README.md#terminateworkflowexecution) - Terminate Workflow Execution
* [batchTerminateWorkflowExecutions](docs/sdks/executions/README.md#batchterminateworkflowexecutions) - Batch Terminate Workflow Executions
* [cancelWorkflowExecution](docs/sdks/executions/README.md#cancelworkflowexecution) - Cancel Workflow Execution
* [batchCancelWorkflowExecutions](docs/sdks/executions/README.md#batchcancelworkflowexecutions) - Batch Cancel Workflow Executions
* [resetWorkflow](docs/sdks/executions/README.md#resetworkflow) - Reset Workflow
* [updateWorkflowExecution](docs/sdks/executions/README.md#updateworkflowexecution) - Update Workflow Execution
* [getWorkflowExecutionTraceInfo](docs/sdks/executions/README.md#getworkflowexecutiontraceinfo) - Get Workflow Execution Trace Info
* [getWorkflowExecutionTraceOtel](docs/sdks/executions/README.md#getworkflowexecutiontraceotel) - Get Workflow Execution Trace Otel
* [getWorkflowExecutionTraceSummary](docs/sdks/executions/README.md#getworkflowexecutiontracesummary) - Get Workflow Execution Trace Summary
* [getWorkflowExecutionTraceEvents](docs/sdks/executions/README.md#getworkflowexecutiontraceevents) - Get Workflow Execution Trace Events
* [stream](docs/sdks/executions/README.md#stream) - Stream
* [getWorkflowExecutionLogs](docs/sdks/executions/README.md#getworkflowexecutionlogs) - Get Workflow Execution Logs
* [streamWorkflowExecutionLogs](docs/sdks/executions/README.md#streamworkflowexecutionlogs) - Stream Workflow Execution Logs

#### [Workflows.Metrics](docs/sdks/metrics/README.md)

* [getWorkflowMetrics](docs/sdks/metrics/README.md#getworkflowmetrics) - Get Workflow Metrics

#### [Workflows.Runs](docs/sdks/workflowsruns/README.md)

* [listRuns](docs/sdks/workflowsruns/README.md#listruns) - List Runs
* [getRun](docs/sdks/workflowsruns/README.md#getrun) - Get Run
* [getRunHistory](docs/sdks/workflowsruns/README.md#getrunhistory) - Get Run History
* [streamRunHistory](docs/sdks/workflowsruns/README.md#streamrunhistory) - Stream Run History

#### [Workflows.Schedules](docs/sdks/schedules/README.md)

* [getSchedules](docs/sdks/schedules/README.md#getschedules) - Get Schedules
* [scheduleWorkflow](docs/sdks/schedules/README.md#scheduleworkflow) - Schedule Workflow
* [getSchedule](docs/sdks/schedules/README.md#getschedule) - Get Schedule
* [unscheduleWorkflow](docs/sdks/schedules/README.md#unscheduleworkflow) - Unschedule Workflow
* [updateSchedule](docs/sdks/schedules/README.md#updateschedule) - Update Schedule
* [pauseSchedule](docs/sdks/schedules/README.md#pauseschedule) - Pause Schedule
* [resumeSchedule](docs/sdks/schedules/README.md#resumeschedule) - Resume Schedule
* [triggerSchedule](docs/sdks/schedules/README.md#triggerschedule) - Trigger Schedule

</details>
<!-- End Available Resources and Operations [operations] -->

<!-- Start Server-sent event streaming [eventstream] -->
## Server-sent event streaming

[Server-sent events][mdn-sse] are used to stream content from certain
operations. These operations will expose the stream as an async iterable that
can be consumed using a [`for await...of`][mdn-for-await-of] loop. The loop will
terminate when the server no longer has any events to send and closes the
underlying connection.

```typescript
import { Mistral } from "@mistralai/mistralai";

const mistral = new Mistral({
  apiKey: process.env["MISTRAL_API_KEY"] ?? "",
});

async function run() {
  const result = await mistral.beta.conversations.startStream({
    inputs: [
      {
        object: "entry",
        type: "agent.handoff",
        previousAgentId: "<id>",
        previousAgentName: "<value>",
        nextAgentId: "<id>",
        nextAgentName: "<value>",
      },
    ],
    completionArgs: {
      responseFormat: {
        type: "text",
      },
    },
  });

  for await (const event of result) {
    console.log(event);
  }
}

run();

```

[mdn-sse]: https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events
[mdn-for-await-of]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for-await...of
<!-- End Server-sent event streaming [eventstream] -->

<!-- Start Json Streaming [jsonl] -->
## Json Streaming

Json Streaming ([jsonl][jsonl-format] / [x-ndjson][x-ndjson]) content type can be used to stream content from certain operations. These operations expose the stream as an [AsyncGenerator][async-generator] that can be consumed using a `for await...of` loop in TypeScript/JavaScript. The loop will terminate when the server no longer has any events to send and closes the underlying connection.

Here's an example of consuming a JSONL stream:

```typescript
import { Mistral } from "@mistralai/mistralai";

const mistral = new Mistral({
  apiKey: process.env["MISTRAL_API_KEY"] ?? "",
});

async function run() {
  const result = await mistral.beta.context.searchIndexes.generateIndexSummary({
    language: "en",
    indexName: "<value>",
  });

  for await (const event of result) {
    // Handle the event
    console.log(event);
  }
}

run();

```

[jsonl-format]: https://jsonlines.org/
[x-ndjson]: https://github.com/ndjson/ndjson-spec
[async-generator]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncGenerator
<!-- End Json Streaming [jsonl] -->

<!-- Start Pagination [pagination] -->
## Pagination

Some of the endpoints in this SDK support pagination. To use pagination, you
make your SDK calls as usual, but the returned response object will also be an
async iterable that can be consumed using the [`for await...of`][for-await-of]
syntax.

[for-await-of]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for-await...of

Here's an example of one such pagination call:

```typescript
import { Mistral } from "@mistralai/mistralai";

const mistral = new Mistral({
  apiKey: process.env["MISTRAL_API_KEY"] ?? "",
});

async function run() {
  const result = await mistral.beta.prompts.list();

  for await (const page of result) {
    console.log(page);
  }
}

run();

```
<!-- End Pagination [pagination] -->

<!-- Start File uploads [file-upload] -->
## File uploads

Certain SDK methods accept files as part of a multi-part request. It is possible and typically recommended to upload files as a stream rather than reading the entire contents into memory. This avoids excessive memory consumption and potentially crashing with out-of-memory errors when working with very large files. The following example demonstrates how to attach a file stream to a request.

> [!TIP]
>
> Depending on your JavaScript runtime, there are convenient utilities that return a handle to a file without reading the entire contents into memory:
>
> - **Node.js v20+:** Since v20, Node.js comes with a native `openAsBlob` function in [`node:fs`](https://nodejs.org/docs/latest-v20.x/api/fs.html#fsopenasblobpath-options).
> - **Bun:** The native [`Bun.file`](https://bun.sh/docs/api/file-io#reading-files-bun-file) function produces a file handle that can be used for streaming file uploads.
> - **Browsers:** All supported browsers return an instance to a [`File`](https://developer.mozilla.org/en-US/docs/Web/API/File) when reading the value from an `<input type="file">` element.
> - **Node.js v18:** A file stream can be created using the `fileFrom` helper from [`fetch-blob/from.js`](https://www.npmjs.com/package/fetch-blob).

```typescript
import { Mistral } from "@mistralai/mistralai";
import { openAsBlob } from "node:fs";

const mistral = new Mistral({
  apiKey: process.env["MISTRAL_API_KEY"] ?? "",
});

async function run() {
  const result = await mistral.beta.libraries.documents.upload({
    libraryId: "a02150d9-5ee0-4877-b62c-28b1fcdf3b76",
    requestBody: {
      file: await openAsBlob("example.file"),
    },
  });

  console.log(result);
}

run();

```
<!-- End File uploads [file-upload] -->

### Uploading large files

On Node.js, pass large files as a file-backed `Blob` from `openAsBlob` (as in the example above), not as `{ fileName, content }`. The SDK reads a `content` given as a `ReadableStream` or as bytes fully into memory before sending it, and keeps a copy of the request body so that it can retry. Measured with `files.upload` and a 300 MB file on Node 22 (`@mistralai/mistralai` 3.5.0), the process's memory rose by:

| how the file is passed | memory added during the upload |
| --- | --- |
| `await openAsBlob(path)` | about 320 MB (about 1x the file) |
| `{ fileName, content: Readable.toWeb(createReadStream(path)) }` | about 1490 MB (about 5x the file) |
| `{ fileName, content: await readFile(path) }` | about 1180 MB on top of the 300 MB already read (about 4x the file) |

This applies to every method that takes a file: `files.upload`, `audio.transcriptions.complete`, `audio.transcriptions.stream`, `beta.libraries.documents.upload` and `watermarking.detectMultipart`.

<!-- Start Retries [retries] -->
## Retries

Some of the endpoints in this SDK support retries.  If you use the SDK without any configuration, it will fall back to the default retry strategy provided by the API.  However, the default retry strategy can be overridden on a per-operation basis, or across the entire SDK.

To change the default retry strategy for a single API call, simply provide a retryConfig object to the call:
```typescript
import { Mistral } from "@mistralai/mistralai";

const mistral = new Mistral({
  apiKey: process.env["MISTRAL_API_KEY"] ?? "",
});

async function run() {
  const result = await mistral.beta.prompts.list(undefined, {
    retries: {
      strategy: "backoff",
      backoff: {
        initialInterval: 1,
        maxInterval: 50,
        exponent: 1.1,
        maxElapsedTime: 100,
      },
      retryConnectionErrors: false,
    },
  });

  for await (const page of result) {
    console.log(page);
  }
}

run();

```

If you'd like to override the default retry strategy for all operations that support retries, you can provide a retryConfig at SDK initialization:
```typescript
import { Mistral } from "@mistralai/mistralai";

const mistral = new Mistral({
  retryConfig: {
    strategy: "backoff",
    backoff: {
      initialInterval: 1,
      maxInterval: 50,
      exponent: 1.1,
      maxElapsedTime: 100,
    },
    retryConnectionErrors: false,
  },
  apiKey: process.env["MISTRAL_API_KEY"] ?? "",
});

async function run() {
  const result = await mistral.beta.prompts.list();

  for await (const page of result) {
    console.log(page);
  }
}

run();

```
<!-- End Retries [retries] -->

<!-- Start Error Handling [errors] -->
## Error Handling

[`MistralError`](./src/models/errors/mistralerror.ts) is the base class for all HTTP error responses. It has the following properties:

| Property            | Type       | Description                                                                             |
| ------------------- | ---------- | --------------------------------------------------------------------------------------- |
| `error.message`     | `string`   | Error message                                                                           |
| `error.statusCode`  | `number`   | HTTP response status code eg `404`                                                      |
| `error.headers`     | `Headers`  | HTTP response headers                                                                   |
| `error.body`        | `string`   | HTTP body. Can be empty string if no body is returned.                                  |
| `error.rawResponse` | `Response` | Raw HTTP response                                                                       |
| `error.data$`       |            | Optional. Some errors may contain structured data. [See Error Classes](#error-classes). |

### Example
```typescript
import { Mistral } from "@mistralai/mistralai";
import * as errors from "@mistralai/mistralai/models/errors";

const mistral = new Mistral({
  apiKey: process.env["MISTRAL_API_KEY"] ?? "",
});

async function run() {
  try {
    const result = await mistral.beta.serviceAccounts.create({
      name: "<value>",
      workspaceId: "cf2146d0-158c-4b19-b8b1-ca0c68f41143",
    });

    console.log(result);
  } catch (error) {
    // The base class for HTTP error responses
    if (error instanceof errors.MistralError) {
      console.log(error.message);
      console.log(error.statusCode);
      console.log(error.body);
      console.log(error.headers);

      // Depending on the method different errors may be thrown
      if (error instanceof errors.HTTPValidationError) {
        console.log(error.data$.detail); // ValidationError[]
        console.log(error.data$.object); // string
        console.log(error.data$.message); // string
        console.log(error.data$.type); // string
        console.log(error.data$.code); // components.HTTPValidationErrorCode
      }
    }
  }
}

run();

```

### Error Classes
**Primary error:**
* [`MistralError`](./src/models/errors/mistralerror.ts): The base class for HTTP error responses.

<details><summary>Less common errors (12)</summary>

<br />

**Network errors:**
* [`ConnectionError`](./src/models/errors/httpclienterrors.ts): HTTP client was unable to make a request to a server.
* [`RequestTimeoutError`](./src/models/errors/httpclienterrors.ts): HTTP request timed out due to an AbortSignal signal.
* [`RequestAbortedError`](./src/models/errors/httpclienterrors.ts): HTTP request was aborted by the client.
* [`InvalidRequestError`](./src/models/errors/httpclienterrors.ts): Any input used to create a request is invalid.
* [`UnexpectedClientError`](./src/models/errors/httpclienterrors.ts): Unrecognised or unexpected error.


**Inherit from [`MistralError`](./src/models/errors/mistralerror.ts)**:
* [`HTTPValidationError`](./src/models/errors/httpvalidationerror.ts): Status code `422`. Applicable to 197 of 321 methods.*
* [`ObservabilityError`](./src/models/errors/observabilityerror.ts): Bad Request - Invalid request parameters or data. Applicable to 72 of 321 methods.*
* [`ConnectorErrorResponse`](./src/models/errors/connectorerrorresponse.ts): Applicable to 4 of 321 methods.*
* [`DocumentNotFoundResponseError`](./src/models/errors/documentnotfoundresponseerror.ts): The index holds no document with this id. Status code `404`. Applicable to 1 of 321 methods.*
* [`IndexNotFoundResponseError`](./src/models/errors/indexnotfoundresponseerror.ts): The index does not exist, or the caller may not see it. Status code `404`. Applicable to 1 of 321 methods.*
* [`IndexRefusedResponseError`](./src/models/errors/indexrefusedresponseerror.ts): The index refused the request; the detail says why. Applicable to 1 of 321 methods.*
* [`ResponseValidationError`](./src/models/errors/responsevalidationerror.ts): Type mismatch between the data returned from the server and the structure expected by the SDK. See `error.rawValue` for the raw value and `error.pretty()` for a nicely formatted multi-line string.

</details>

\* Check [the method documentation](#available-resources-and-operations) to see if the error is applicable.
<!-- End Error Handling [errors] -->

<!-- Start Server Selection [server] -->
## Server Selection

### Select Server by Name

You can override the default server globally by passing a server name to the `server: keyof typeof ServerList` optional parameter when initializing the SDK client instance. The selected server will then be used as the default on the operations that use it. This table lists the names associated with the available servers:

| Name     | Server                      | Description              |
| -------- | --------------------------- | ------------------------ |
| `global` | `https://api.mistral.ai`    | Global Production server |
| `eu`     | `https://api.eu.mistral.ai` | EU Production server     |
| `us`     | `https://api.us.mistral.ai` | US Production server     |

#### Example

```typescript
import { Mistral } from "@mistralai/mistralai";

const mistral = new Mistral({
  server: "global",
  apiKey: process.env["MISTRAL_API_KEY"] ?? "",
});

async function run() {
  const result = await mistral.beta.prompts.list();

  for await (const page of result) {
    console.log(page);
  }
}

run();

```

### Override Server URL Per-Client

The default server can also be overridden globally by passing a URL to the `serverURL: string` optional parameter when initializing the SDK client instance. For example:
```typescript
import { Mistral } from "@mistralai/mistralai";

const mistral = new Mistral({
  serverURL: "https://api.mistral.ai",
  apiKey: process.env["MISTRAL_API_KEY"] ?? "",
});

async function run() {
  const result = await mistral.beta.prompts.list();

  for await (const page of result) {
    console.log(page);
  }
}

run();

```
<!-- End Server Selection [server] -->

<!-- Start Custom HTTP Client [http-client] -->
## Custom HTTP Client

The TypeScript SDK makes API calls using an `HTTPClient` that wraps the native
[Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API). This
client is a thin wrapper around `fetch` and provides the ability to attach hooks
around the request lifecycle that can be used to modify the request or handle
errors and response.

The `HTTPClient` constructor takes an optional `fetcher` argument that can be
used to integrate a third-party HTTP client or when writing tests to mock out
the HTTP client and feed in fixtures.

The following example shows how to:
- route requests through a proxy server using [undici](https://www.npmjs.com/package/undici)'s ProxyAgent
- use the `"beforeRequest"` hook to add a custom header and a timeout to requests
- use the `"requestError"` hook to log errors

```typescript
import { Mistral } from "@mistralai/mistralai";
import { ProxyAgent } from "undici";
import { HTTPClient } from "@mistralai/mistralai/lib/http";

const dispatcher = new ProxyAgent("http://proxy.example.com:8080");

const httpClient = new HTTPClient({
  // 'fetcher' takes a function that has the same signature as native 'fetch'.
  fetcher: (input, init) =>
    // 'dispatcher' is specific to undici and not part of the standard Fetch API.
    fetch(input, { ...init, dispatcher } as RequestInit),
});

httpClient.addHook("beforeRequest", (request) => {
  const nextRequest = new Request(request, {
    signal: request.signal || AbortSignal.timeout(5000)
  });

  nextRequest.headers.set("x-custom-header", "custom value");

  return nextRequest;
});

httpClient.addHook("requestError", (error, request) => {
  console.group("Request Error");
  console.log("Reason:", `${error}`);
  console.log("Endpoint:", `${request.method} ${request.url}`);
  console.groupEnd();
});

const sdk = new Mistral({ httpClient: httpClient });
```
<!-- End Custom HTTP Client [http-client] -->

<!-- Start Authentication [security] -->
## Authentication

### Per-Client Security Schemes

This SDK supports the following security scheme globally:

| Name     | Type | Scheme      | Environment Variable |
| -------- | ---- | ----------- | -------------------- |
| `apiKey` | http | HTTP Bearer | `MISTRAL_API_KEY`    |

To authenticate with the API the `apiKey` parameter must be set when initializing the SDK client instance. For example:
```typescript
import { Mistral } from "@mistralai/mistralai";

const mistral = new Mistral({
  apiKey: process.env["MISTRAL_API_KEY"] ?? "",
});

async function run() {
  const result = await mistral.beta.prompts.list();

  for await (const page of result) {
    console.log(page);
  }
}

run();

```

### Per-Operation Security Schemes

Some operations in this SDK require the security scheme to be specified at the request level. For example:
```typescript
import { Mistral } from "@mistralai/mistralai";

const mistral = new Mistral();

async function run() {
  const result = await mistral.beta.users.getIdentity({});

  console.log(result);
}

run();

```
<!-- End Authentication [security] -->


<!-- Start Standalone functions [standalone-funcs] -->
## Standalone functions

All the methods listed above are available as standalone functions. These
functions are ideal for use in applications running in the browser, serverless
runtimes or other environments where application bundle size is a primary
concern. When using a bundler to build your application, all unused
functionality will be either excluded from the final bundle or tree-shaken away.

To read more about standalone functions, check [FUNCTIONS.md](./FUNCTIONS.md).

<details>

<summary>Available standalone functions</summary>

- [`agentsComplete`](docs/sdks/agents/README.md#complete) - Agents Completion
- [`agentsStream`](docs/sdks/agents/README.md#stream) - Stream Agents completion
- [`audioAgentsCreate`](docs/sdks/audioagents/README.md#create) - Create an audio agent
- [`audioAgentsDelete`](docs/sdks/audioagents/README.md#delete) - Delete an audio agent
- [`audioAgentsGet`](docs/sdks/audioagents/README.md#get) - Get an audio agent
- [`audioAgentsList`](docs/sdks/audioagents/README.md#list) - List audio agents
- [`audioAgentsListSessions`](docs/sdks/audioagents/README.md#listsessions) - List audio agent sessions
- [`audioAgentsListVersions`](docs/sdks/audioagents/README.md#listversions) - List audio agent versions
- [`audioAgentsUpdate`](docs/sdks/audioagents/README.md#update) - Update an audio agent
- [`audioSessionsClose`](docs/sdks/audiosessions/README.md#close) - Close an agent session
- [`audioSessionsCreate`](docs/sdks/audiosessions/README.md#create) - Create an agent session
- [`audioSessionsGet`](docs/sdks/audiosessions/README.md#get) - Get session status
- [`audioSessionsUpdate`](docs/sdks/audiosessions/README.md#update) - Update a live agent session
- [`audioSpeechComplete`](docs/sdks/speech/README.md#complete) - Speech
- [`audioTranscriptionsComplete`](docs/sdks/transcriptions/README.md#complete) - Create Transcription
- [`audioTranscriptionsStream`](docs/sdks/transcriptions/README.md#stream) - Create Streaming Transcription (SSE)
- [`audioVoicesCreate`](docs/sdks/voices/README.md#create) - Create a new voice
- [`audioVoicesDelete`](docs/sdks/voices/README.md#delete) - Delete a custom voice
- [`audioVoicesGet`](docs/sdks/voices/README.md#get) - Get voice details
- [`audioVoicesGetSampleAudio`](docs/sdks/voices/README.md#getsampleaudio) - Get voice sample audio
- [`audioVoicesSearch`](docs/sdks/voices/README.md#search) - List voices, cursor-paginated
- [`audioVoicesUpdate`](docs/sdks/voices/README.md#update) - Update voice metadata
- [`batchJobsCancel`](docs/sdks/jobs/README.md#cancel) - Cancel Batch Job
- [`batchJobsCreate`](docs/sdks/jobs/README.md#create) - Create Batch Job
- [`batchJobsDelete`](docs/sdks/jobs/README.md#delete) - Delete Batch Job
- [`batchJobsGet`](docs/sdks/jobs/README.md#get) - Get Batch Job
- [`batchJobsList`](docs/sdks/jobs/README.md#list) - Get Batch Jobs
- [`betaAgentsCreate`](docs/sdks/betaagents/README.md#create) - Create a agent that can be used within a conversation.
- [`betaAgentsCreateVersionAlias`](docs/sdks/betaagents/README.md#createversionalias) - Create or update an agent version alias.
- [`betaAgentsDelete`](docs/sdks/betaagents/README.md#delete) - Delete an agent entity.
- [`betaAgentsDeleteVersionAlias`](docs/sdks/betaagents/README.md#deleteversionalias) - Delete an agent version alias.
- [`betaAgentsGet`](docs/sdks/betaagents/README.md#get) - Retrieve an agent entity.
- [`betaAgentsGetVersion`](docs/sdks/betaagents/README.md#getversion) - Retrieve a specific version of an agent.
- [`betaAgentsListPages`](docs/sdks/betaagents/README.md#listpages) - List agent entities, cursor-paginated.
- [`betaAgentsListVersionAliases`](docs/sdks/betaagents/README.md#listversionaliases) - List all aliases for an agent.
- [`betaAgentsListVersions`](docs/sdks/betaagents/README.md#listversions) - List all versions of an agent.
- [`betaAgentsUpdate`](docs/sdks/betaagents/README.md#update) - Update an agent entity.
- [`betaAgentsUpdateVersion`](docs/sdks/betaagents/README.md#updateversion) - Update an agent version.
- [`betaApiKeysSelfRevoke`](docs/sdks/apikeys/README.md#selfrevoke) - Permanently revoke the API key making this request
- [`betaBillingGetBudget`](docs/sdks/billing/README.md#getbudget) - Get Budget
- [`betaBillingGetMySpendingLimits`](docs/sdks/billing/README.md#getmyspendinglimits) - Get My Spending Limits
- [`betaBillingGetSubscription`](docs/sdks/billing/README.md#getsubscription) - Get Subscription
- [`betaConnectorsActivateForConsumer`](docs/sdks/connectors/README.md#activateforconsumer) - Activate a connector for the given consumer (organization, workspace, user).
- [`betaConnectorsCreate`](docs/sdks/connectors/README.md#create) - Create a new connector.
- [`betaConnectorsCreateCredentials`](docs/sdks/connectors/README.md#createcredentials) - Create consumer credentials for a connector.
- [`betaConnectorsDeactivateForConsumer`](docs/sdks/connectors/README.md#deactivateforconsumer) - Deactivate a connector for the current consumer (at organization, workspace or user level).
- [`betaConnectorsDelete`](docs/sdks/connectors/README.md#delete) - Delete a connector.
- [`betaConnectorsDeleteAllUserCredentials`](docs/sdks/connectors/README.md#deleteallusercredentials) - Delete all user credentials for a connector.
- [`betaConnectorsDeleteCredentials`](docs/sdks/connectors/README.md#deletecredentials) - Delete credentials for a consumer.
- [`betaConnectorsGet`](docs/sdks/connectors/README.md#get) - Get a connector.
- [`betaConnectorsGetAuthenticationMethods`](docs/sdks/connectors/README.md#getauthenticationmethods) - Get authentication methods for a connector.
- [`betaConnectorsGetAuthUrl`](docs/sdks/connectors/README.md#getauthurl) - Get the auth URL for a connector.
- [`betaConnectorsList`](docs/sdks/connectors/README.md#list) - List all connectors.
- [`betaConnectorsListOrganizationCredentials`](docs/sdks/connectors/README.md#listorganizationcredentials) - List organization credentials for a connector.
- [`betaConnectorsListTools`](docs/sdks/connectors/README.md#listtools) - List tools for a connector.
- [`betaConnectorsListUserCredentials`](docs/sdks/connectors/README.md#listusercredentials) - List user credentials for a connector.
- [`betaConnectorsListWorkspaceCredentials`](docs/sdks/connectors/README.md#listworkspacecredentials) - List workspace credentials for a connector.
- [`betaConnectorsShare`](docs/sdks/connectors/README.md#share) - Share a private connector to the current workspace.
- [`betaConnectorsShareToOrganization`](docs/sdks/connectors/README.md#sharetoorganization) - Share a connector to the current organization.
- [`betaConnectorsUnshare`](docs/sdks/connectors/README.md#unshare) - Unshare a connector from the current workspace.
- [`betaConnectorsUnshareFromOrganization`](docs/sdks/connectors/README.md#unsharefromorganization) - Unshare a connector from the current organization.
- [`betaConnectorsUpdate`](docs/sdks/connectors/README.md#update) - Update a connector.
- [`betaConnectorsUpdateCredentials`](docs/sdks/connectors/README.md#updatecredentials) - Create or update consumer credentials for a connector.
- [`betaContextSearchIndexesCreate`](docs/sdks/searchindexes/README.md#create) - Create a managed index
- [`betaContextSearchIndexesDelete`](docs/sdks/searchindexes/README.md#delete) - Delete a managed index
- [`betaContextSearchIndexesDeleteDocuments`](docs/sdks/searchindexes/README.md#deletedocuments) - Delete documents from a managed index
- [`betaContextSearchIndexesDeleteDocumentsByFilter`](docs/sdks/searchindexes/README.md#deletedocumentsbyfilter) - Delete the documents of a search index that match a filter
- [`betaContextSearchIndexesGenerateIndexSummary`](docs/sdks/searchindexes/README.md#generateindexsummary) - Generate a summary field for a managed index
- [`betaContextSearchIndexesGet`](docs/sdks/searchindexes/README.md#get) - Get a managed index
- [`betaContextSearchIndexesGetChunk`](docs/sdks/searchindexes/README.md#getchunk) - Get a single chunk by id
- [`betaContextSearchIndexesGetIndexSummary`](docs/sdks/searchindexes/README.md#getindexsummary) - Get Managed Index Summary
- [`betaContextSearchIndexesGrep`](docs/sdks/searchindexes/README.md#grep) - Grep for a pattern within a source
- [`betaContextSearchIndexesIngestDocuments`](docs/sdks/searchindexes/README.md#ingestdocuments) - Ingest documents into a managed index
- [`betaContextSearchIndexesList`](docs/sdks/searchindexes/README.md#list) - List managed indexes
- [`betaContextSearchIndexesNavigate`](docs/sdks/searchindexes/README.md#navigate) - Navigate to adjacent chunks
- [`betaContextSearchIndexesRead`](docs/sdks/searchindexes/README.md#read) - Read chunks within a span
- [`betaContextSearchIndexesSearch`](docs/sdks/searchindexes/README.md#search) - Search a managed index
- [`betaContextSearchIndexesSetIndexSummary`](docs/sdks/searchindexes/README.md#setindexsummary) - Set Managed Index Summary
- [`betaContextSearchIndexesUpdate`](docs/sdks/searchindexes/README.md#update) - Update a managed index schema
- [`betaContextSearchIndexesUpdateDocument`](docs/sdks/searchindexes/README.md#updatedocument) - Update a document's fields in a managed index
- [`betaConversationsAppend`](docs/sdks/conversations/README.md#append) - Append new entries to an existing conversation.
- [`betaConversationsAppendStream`](docs/sdks/conversations/README.md#appendstream) - Append new entries to an existing conversation.
- [`betaConversationsDelete`](docs/sdks/conversations/README.md#delete) - Delete a conversation.
- [`betaConversationsGet`](docs/sdks/conversations/README.md#get) - Retrieve a conversation information.
- [`betaConversationsGetHistory`](docs/sdks/conversations/README.md#gethistory) - Retrieve all entries in a conversation.
- [`betaConversationsGetMessages`](docs/sdks/conversations/README.md#getmessages) - Retrieve all messages in a conversation.
- [`betaConversationsList`](docs/sdks/conversations/README.md#list) - List all created conversations.
- [`betaConversationsRestart`](docs/sdks/conversations/README.md#restart) - Restart a conversation starting from a given entry.
- [`betaConversationsRestartStream`](docs/sdks/conversations/README.md#restartstream) - Restart a conversation starting from a given entry.
- [`betaConversationsStart`](docs/sdks/conversations/README.md#start) - Create a conversation and append entries to it.
- [`betaConversationsStartStream`](docs/sdks/conversations/README.md#startstream) - Create a conversation and append entries to it.
- [`betaLibrariesAccessesDelete`](docs/sdks/accesses/README.md#delete) - Delete an access level.
- [`betaLibrariesAccessesList`](docs/sdks/accesses/README.md#list) - List all of the access to this library.
- [`betaLibrariesAccessesUpdateOrCreate`](docs/sdks/accesses/README.md#updateorcreate) - Create or update an access level.
- [`betaLibrariesCreate`](docs/sdks/libraries/README.md#create) - Create a new Library.
- [`betaLibrariesDelete`](docs/sdks/libraries/README.md#delete) - Delete a library and all of it's document.
- [`betaLibrariesDocumentsDelete`](docs/sdks/documents/README.md#delete) - Delete a document.
- [`betaLibrariesDocumentsExtractedTextSignedUrl`](docs/sdks/documents/README.md#extractedtextsignedurl) - Retrieve the signed URL of text extracted from a given document.
- [`betaLibrariesDocumentsGet`](docs/sdks/documents/README.md#get) - Retrieve the metadata of a specific document.
- [`betaLibrariesDocumentsGetSignedUrl`](docs/sdks/documents/README.md#getsignedurl) - Retrieve the signed URL of a specific document.
- [`betaLibrariesDocumentsList`](docs/sdks/documents/README.md#list) - List documents in a given library.
- [`betaLibrariesDocumentsReprocess`](docs/sdks/documents/README.md#reprocess) - Reprocess a document.
- [`betaLibrariesDocumentsStatus`](docs/sdks/documents/README.md#status) - Retrieve the processing status of a specific document.
- [`betaLibrariesDocumentsTextContent`](docs/sdks/documents/README.md#textcontent) - Retrieve the text content of a specific document.
- [`betaLibrariesDocumentsUpdate`](docs/sdks/documents/README.md#update) - Update the metadata of a specific document.
- [`betaLibrariesDocumentsUpload`](docs/sdks/documents/README.md#upload) - Upload a new document.
- [`betaLibrariesGet`](docs/sdks/libraries/README.md#get) - Detailed information about a specific Library.
- [`betaLibrariesList`](docs/sdks/libraries/README.md#list) - List all libraries you have access to.
- [`betaLibrariesUpdate`](docs/sdks/libraries/README.md#update) - Update a library.
- [`betaObservabilityDatasetsCreate`](docs/sdks/datasets/README.md#create) - Create a new empty dataset
- [`betaObservabilityDatasetsCreateRecord`](docs/sdks/datasets/README.md#createrecord) - Add a record to the dataset
- [`betaObservabilityDatasetsCreateRecords`](docs/sdks/datasets/README.md#createrecords) - Add several records to the dataset
- [`betaObservabilityDatasetsDelete`](docs/sdks/datasets/README.md#delete) - Delete a dataset
- [`betaObservabilityDatasetsExportToJsonl`](docs/sdks/datasets/README.md#exporttojsonl) - Export to the Files API and retrieve presigned URL to download the resulting JSONL file
- [`betaObservabilityDatasetsFetch`](docs/sdks/datasets/README.md#fetch) - Get dataset by ID or slug
- [`betaObservabilityDatasetsFetchTask`](docs/sdks/datasets/README.md#fetchtask) - Get status of a dataset import task
- [`betaObservabilityDatasetsImportFromDatasetRecords`](docs/sdks/datasets/README.md#importfromdatasetrecords) - Populate the dataset with records from another dataset
- [`betaObservabilityDatasetsImportFromFile`](docs/sdks/datasets/README.md#importfromfile) - Populate the dataset with records from an uploaded file
- [`betaObservabilityDatasetsImportFromSpans`](docs/sdks/datasets/README.md#importfromspans) - Populate the dataset with records mapped from telemetry spans
- [`betaObservabilityDatasetsList`](docs/sdks/datasets/README.md#list) - List existing datasets
- [`betaObservabilityDatasetsListRecords`](docs/sdks/datasets/README.md#listrecords) - List existing records in the dataset
- [`betaObservabilityDatasetsListTasks`](docs/sdks/datasets/README.md#listtasks) - List import tasks for the given dataset
- [`betaObservabilityDatasetsRecordsBulkDelete`](docs/sdks/datasetsrecords/README.md#bulkdelete) - Delete multiple records from datasets
- [`betaObservabilityDatasetsRecordsDelete`](docs/sdks/datasetsrecords/README.md#delete) - Delete a record from a dataset
- [`betaObservabilityDatasetsRecordsFetch`](docs/sdks/datasetsrecords/README.md#fetch) - Get the content of a given dataset record
- [`betaObservabilityDatasetsRecordsUpdatePayload`](docs/sdks/datasetsrecords/README.md#updatepayload) - Update a dataset record payload
- [`betaObservabilityDatasetsRecordsUpdateProperties`](docs/sdks/datasetsrecords/README.md#updateproperties) - Update dataset record properties
- [`betaObservabilityDatasetsUpdate`](docs/sdks/datasets/README.md#update) - Patch dataset
- [`betaObservabilityDestinationsCreate`](docs/sdks/destinations/README.md#create) - Create a destination
- [`betaObservabilityDestinationsDelete`](docs/sdks/destinations/README.md#delete) - Delete a destination
- [`betaObservabilityDestinationsGet`](docs/sdks/destinations/README.md#get) - Get a destination
- [`betaObservabilityDestinationsList`](docs/sdks/destinations/README.md#list) - List destinations
- [`betaObservabilityDestinationsUpdate`](docs/sdks/destinations/README.md#update) - Update a destination
- [`betaObservabilityEvaluationsCreatePipeline`](docs/sdks/evaluations/README.md#createpipeline) - Create a pipeline
- [`betaObservabilityEvaluationsDeletePipeline`](docs/sdks/evaluations/README.md#deletepipeline) - Delete a pipeline
- [`betaObservabilityEvaluationsGet`](docs/sdks/evaluations/README.md#get) - Get evaluation by slug
- [`betaObservabilityEvaluationsGetPipeline`](docs/sdks/evaluations/README.md#getpipeline) - Get a pipeline
- [`betaObservabilityEvaluationsList`](docs/sdks/evaluations/README.md#list) - List evaluations for a project
- [`betaObservabilityEvaluationsListPipelines`](docs/sdks/evaluations/README.md#listpipelines) - List pipelines
- [`betaObservabilityEvaluationsOptimizationsGet`](docs/sdks/optimizations/README.md#get) - Get an optimization by id (with its anchored evaluation + project)
- [`betaObservabilityEvaluationsOptimizationsList`](docs/sdks/optimizations/README.md#list) - List optimizations with optional filters
- [`betaObservabilityEvaluationsOptimizationsListTrials`](docs/sdks/optimizations/README.md#listtrials) - List an optimization's trials with their observation runs (paginated)
- [`betaObservabilityEvaluationsProjectsGet`](docs/sdks/projects/README.md#get) - Get project by slug
- [`betaObservabilityEvaluationsProjectsList`](docs/sdks/projects/README.md#list) - List projects
- [`betaObservabilityEvaluationsRecordsGet`](docs/sdks/evaluationsrecords/README.md#get) - Get a specific record from an evaluation run
- [`betaObservabilityEvaluationsRecordsSearch`](docs/sdks/evaluationsrecords/README.md#search) - Search records for an evaluation run with content filters
- [`betaObservabilityEvaluationsRunsComputeStatistics`](docs/sdks/evaluationsruns/README.md#computestatistics) - Compute statistics for a specific evaluation run with optional filters
- [`betaObservabilityEvaluationsRunsGet`](docs/sdks/evaluationsruns/README.md#get) - Get a specific evaluation run by ID
- [`betaObservabilityEvaluationsRunsGetStatistics`](docs/sdks/evaluationsruns/README.md#getstatistics) - Get statistics for a specific evaluation run
- [`betaObservabilityEvaluationsRunsSearch`](docs/sdks/evaluationsruns/README.md#search) - Search evaluation runs with filters
- [`betaObservabilityEvaluationsRunsSearchAll`](docs/sdks/evaluationsruns/README.md#searchall) - Search evaluation runs across all evaluations
- [`betaObservabilityEvaluationsScorersCreate`](docs/sdks/scorers/README.md#create) - Create a scorer
- [`betaObservabilityEvaluationsScorersDelete`](docs/sdks/scorers/README.md#delete) - Delete a scorer
- [`betaObservabilityEvaluationsScorersGet`](docs/sdks/scorers/README.md#get) - Get a scorer by slug
- [`betaObservabilityEvaluationsScorersGetTemplate`](docs/sdks/scorers/README.md#gettemplate) - Get a Mistral scorer template by slug
- [`betaObservabilityEvaluationsScorersGetVersion`](docs/sdks/scorers/README.md#getversion) - Get one version of a scorer
- [`betaObservabilityEvaluationsScorersList`](docs/sdks/scorers/README.md#list) - List scorers
- [`betaObservabilityEvaluationsScorersListTemplates`](docs/sdks/scorers/README.md#listtemplates) - List Mistral scorer templates
- [`betaObservabilityEvaluationsScorersUpdate`](docs/sdks/scorers/README.md#update) - Edit a scorer
- [`betaObservabilityEvaluationsUpdatePipeline`](docs/sdks/evaluations/README.md#updatepipeline) - Update a pipeline
- [`betaObservabilityLogsFetchOptions`](docs/sdks/logs/README.md#fetchoptions) - Get options for a log field
- [`betaObservabilityLogsList`](docs/sdks/logs/README.md#list) - Get log field definitions
- [`betaObservabilityLogsSearch`](docs/sdks/logs/README.md#search) - Search logs
- [`betaObservabilitySpansAggregate`](docs/sdks/spans/README.md#aggregate) - Aggregate spans
- [`betaObservabilitySpansAggregateSpanEvaluations`](docs/sdks/spans/README.md#aggregatespanevaluations) - Aggregate span evaluations
- [`betaObservabilitySpansFetchSpanEvalFieldOptions`](docs/sdks/spans/README.md#fetchspanevalfieldoptions) - Get options for a span evaluation field
- [`betaObservabilitySpansFetchSpanFieldOptions`](docs/sdks/spans/README.md#fetchspanfieldoptions) - Get options for a span field
- [`betaObservabilitySpansListPipelineResultFields`](docs/sdks/spans/README.md#listpipelineresultfields) - Get pipeline result field definitions
- [`betaObservabilitySpansListSpanEvalFields`](docs/sdks/spans/README.md#listspanevalfields) - Get span evaluation field definitions
- [`betaObservabilitySpansListSpanFields`](docs/sdks/spans/README.md#listspanfields) - Get span field definitions
- [`betaObservabilitySpansSearchLatestSpanEvaluations`](docs/sdks/spans/README.md#searchlatestspanevaluations) - Search latest span evaluations
- [`betaObservabilitySpansSearchPipelineResults`](docs/sdks/spans/README.md#searchpipelineresults) - Search pipeline results
- [`betaObservabilitySpansSearchSpanEvaluations`](docs/sdks/spans/README.md#searchspanevaluations) - Search span evaluations
- [`betaObservabilitySpansSearchSpans`](docs/sdks/spans/README.md#searchspans) - Search spans
- [`betaObservabilityTracesAggregate`](docs/sdks/traces/README.md#aggregate) - Aggregate traces
- [`betaObservabilityTracesFetchOptions`](docs/sdks/traces/README.md#fetchoptions) - Get options for a trace field
- [`betaObservabilityTracesGetSpanById`](docs/sdks/traces/README.md#getspanbyid) - Get span by id
- [`betaObservabilityTracesGetTraceById`](docs/sdks/traces/README.md#gettracebyid) - Get trace by id
- [`betaObservabilityTracesGetTraceFields`](docs/sdks/traces/README.md#gettracefields) - Get trace field definitions
- [`betaObservabilityTracesGetTraceSpans`](docs/sdks/traces/README.md#gettracespans) - Get trace spans
- [`betaObservabilityTracesSearch`](docs/sdks/traces/README.md#search) - Search traces
- [`betaPromptsCreate`](docs/sdks/prompts/README.md#create) - CreatePrompt
- [`betaPromptsCreateVersion`](docs/sdks/prompts/README.md#createversion) - CreatePromptVersion
- [`betaPromptsDelete`](docs/sdks/prompts/README.md#delete) - DeletePrompt
- [`betaPromptsGet`](docs/sdks/prompts/README.md#get) - GetPrompt
- [`betaPromptsGetVersion`](docs/sdks/prompts/README.md#getversion) - GetPromptVersion
- [`betaPromptsList`](docs/sdks/prompts/README.md#list) - ListPrompts
- [`betaPromptsListVersions`](docs/sdks/prompts/README.md#listversions) - ListPromptVersions
- [`betaPromptsUpdateMetadata`](docs/sdks/prompts/README.md#updatemetadata) - UpdatePrompt
- [`betaPromptsUpdateVersionMetadata`](docs/sdks/prompts/README.md#updateversionmetadata) - UpdatePromptVersionMetadata
- [`betaRagIngestionPipelineConfigurationsList`](docs/sdks/ingestionpipelineconfigurations/README.md#list) - List ingestion pipeline configurations
- [`betaRagIngestionPipelineConfigurationsRegister`](docs/sdks/ingestionpipelineconfigurations/README.md#register) - Register Config
- [`betaRagIngestionPipelineConfigurationsUpdateRunInfo`](docs/sdks/ingestionpipelineconfigurations/README.md#updateruninfo) - Update Run Info
- [`betaServiceAccountsCreate`](docs/sdks/serviceaccounts/README.md#create) - Create Service Account
- [`betaServiceAccountsDelete`](docs/sdks/serviceaccounts/README.md#delete) - Delete Service Account
- [`betaServiceAccountsGet`](docs/sdks/serviceaccounts/README.md#get) - Get Service Account
- [`betaServiceAccountsList`](docs/sdks/serviceaccounts/README.md#list) - List Service Accounts
- [`betaServiceAccountsListAssignableRoles`](docs/sdks/serviceaccounts/README.md#listassignableroles) - List Assignable Service Account Roles
- [`betaServiceAccountsListRoles`](docs/sdks/serviceaccounts/README.md#listroles) - List Service Account Roles
- [`betaServiceAccountsResume`](docs/sdks/serviceaccounts/README.md#resume) - Resume Service Account
- [`betaServiceAccountsSetRoles`](docs/sdks/serviceaccounts/README.md#setroles) - Set Service Account Roles
- [`betaServiceAccountsSuspend`](docs/sdks/serviceaccounts/README.md#suspend) - Suspend Service Account
- [`betaServiceAccountsUpdate`](docs/sdks/serviceaccounts/README.md#update) - Update Service Account
- [`betaSkillsCreate`](docs/sdks/skills/README.md#create) - CreateSkill
- [`betaSkillsCreateVersion`](docs/sdks/skills/README.md#createversion) - CreateSkillVersion
- [`betaSkillsDelete`](docs/sdks/skills/README.md#delete) - DeleteSkill
- [`betaSkillsGet`](docs/sdks/skills/README.md#get) - GetSkill
- [`betaSkillsGetVersion`](docs/sdks/skills/README.md#getversion) - GetSkillVersion
- [`betaSkillsList`](docs/sdks/skills/README.md#list) - ListSkills
- [`betaSkillsListVersions`](docs/sdks/skills/README.md#listversions) - ListSkillVersions
- [`betaSkillsUpdateMetadata`](docs/sdks/skills/README.md#updatemetadata) - UpdateSkill
- [`betaSkillsUpdateVersionMetadata`](docs/sdks/skills/README.md#updateversionmetadata) - UpdateSkillVersionMetadata
- [`betaTriggersActivate`](docs/sdks/triggers/README.md#activate) - Activate Trigger
- [`betaTriggersCreate`](docs/sdks/triggers/README.md#create) - Create Trigger
- [`betaTriggersDeactivate`](docs/sdks/triggers/README.md#deactivate) - Deactivate Trigger
- [`betaTriggersDelete`](docs/sdks/triggers/README.md#delete) - Delete Trigger
- [`betaTriggersGet`](docs/sdks/triggers/README.md#get) - Get Trigger
- [`betaTriggersList`](docs/sdks/triggers/README.md#list) - List Triggers
- [`betaTriggersListEvents`](docs/sdks/triggers/README.md#listevents) - List Trigger Events
- [`betaUsersGetIdentity`](docs/sdks/users/README.md#getidentity) - Get Identity
- [`betaUsersListOrganizations`](docs/sdks/users/README.md#listorganizations) - List Organizations
- [`betaUsersListWorkspaces`](docs/sdks/users/README.md#listworkspaces) - List Workspaces
- [`betaUsersWhoami`](docs/sdks/users/README.md#whoami) - Whoami
- [`betaWebhooksCreate`](docs/sdks/webhooks/README.md#create) - Create Webhook
- [`betaWebhooksDelete`](docs/sdks/webhooks/README.md#delete) - Delete Webhook
- [`betaWebhooksGet`](docs/sdks/webhooks/README.md#get) - Get Webhook
- [`betaWebhooksGetSigningSecret`](docs/sdks/webhooks/README.md#getsigningsecret) - Get Webhook Signing Secret
- [`betaWebhooksList`](docs/sdks/webhooks/README.md#list) - List Webhooks
- [`chatComplete`](docs/sdks/chat/README.md#complete) - Chat Completion
- [`chatStream`](docs/sdks/chat/README.md#stream) - Stream chat completion
- [`classifiersClassify`](docs/sdks/classifiers/README.md#classify) - Classifications
- [`classifiersClassifyChat`](docs/sdks/classifiers/README.md#classifychat) - Chat Classifications
- [`classifiersModerate`](docs/sdks/classifiers/README.md#moderate) - Moderations
- [`classifiersModerateChat`](docs/sdks/classifiers/README.md#moderatechat) - Chat Moderations
- [`embeddingsCreate`](docs/sdks/embeddings/README.md#create) - Embeddings
- [`eventsGetStreamEvents`](docs/sdks/events/README.md#getstreamevents) - Get Stream Events
- [`eventsGetStreamEvents`](docs/sdks/workflowsevents/README.md#getstreamevents) - Get Stream Events
- [`eventsGetWorkflowEvents`](docs/sdks/events/README.md#getworkflowevents) - Get Workflow Events
- [`eventsGetWorkflowEvents`](docs/sdks/workflowsevents/README.md#getworkflowevents) - Get Workflow Events
- [`filesDelete`](docs/sdks/files/README.md#delete) - Delete File
- [`filesDownload`](docs/sdks/files/README.md#download) - Download File
- [`filesGetSignedUrl`](docs/sdks/files/README.md#getsignedurl) - Get Signed Url
- [`filesList`](docs/sdks/files/README.md#list) - List Files
- [`filesRetrieve`](docs/sdks/files/README.md#retrieve) - Retrieve File
- [`filesUpload`](docs/sdks/files/README.md#upload) - Upload File
- [`fimComplete`](docs/sdks/fim/README.md#complete) - Fim Completion
- [`fimStream`](docs/sdks/fim/README.md#stream) - Stream fim completion
- [`modelsArchive`](docs/sdks/models/README.md#archive) - Archive Fine Tuned Model
- [`modelsDelete`](docs/sdks/models/README.md#delete) - Delete Model
- [`modelsList`](docs/sdks/models/README.md#list) - List Models
- [`modelsRetrieve`](docs/sdks/models/README.md#retrieve) - Retrieve Model
- [`modelsUnarchive`](docs/sdks/models/README.md#unarchive) - Unarchive Fine Tuned Model
- [`modelsUpdate`](docs/sdks/models/README.md#update) - Update Fine Tuned Model
- [`ocrProcess`](docs/sdks/ocr/README.md#process) - OCR
- [`realtimeSessionsCreate`](docs/sdks/realtimesessions/README.md#create) - Create Client Session
- [`responsesCountInputTokens`](docs/sdks/responses/README.md#countinputtokens) - Count Input Tokens
- [`responsesCreate`](docs/sdks/responses/README.md#create) - Create Response
- [`watermarkingDetect`](docs/sdks/watermarking/README.md#detect) - Detections
- [`watermarkingDetectMultipart`](docs/sdks/watermarking/README.md#detectmultipart) - Detections
- [`workflowsAddWorkflowTags`](docs/sdks/workflows/README.md#addworkflowtags) - Add Workflow Tags
- [`workflowsArchiveWorkflow`](docs/sdks/workflows/README.md#archiveworkflow) - Archive Workflow
- [`workflowsBulkArchiveWorkflows`](docs/sdks/workflows/README.md#bulkarchiveworkflows) - Bulk Archive Workflows
- [`workflowsBulkUnarchiveWorkflows`](docs/sdks/workflows/README.md#bulkunarchiveworkflows) - Bulk Unarchive Workflows
- [`workflowsDeploymentsCreateDeployment`](docs/sdks/deployments/README.md#createdeployment) - Create Deployment
- [`workflowsDeploymentsCreateDeploymentArchive`](docs/sdks/deployments/README.md#createdeploymentarchive) - Create Deployment Archive
- [`workflowsDeploymentsDeleteDeployment`](docs/sdks/deployments/README.md#deletedeployment) - Delete Deployment
- [`workflowsDeploymentsGetDeployment`](docs/sdks/deployments/README.md#getdeployment) - Get Deployment
- [`workflowsDeploymentsGetDeploymentArchive`](docs/sdks/deployments/README.md#getdeploymentarchive) - Get Deployment Archive
- [`workflowsDeploymentsGetDeploymentLogs`](docs/sdks/deployments/README.md#getdeploymentlogs) - Get Deployment Logs
- [`workflowsDeploymentsListDeployments`](docs/sdks/deployments/README.md#listdeployments) - List Deployments
- [`workflowsDeploymentsListDeploymentWorkers`](docs/sdks/deployments/README.md#listdeploymentworkers) - List Deployment Workers
- [`workflowsDeploymentsRestartDeployment`](docs/sdks/deployments/README.md#restartdeployment) - Restart Deployment
- [`workflowsDeploymentsStartDeployment`](docs/sdks/deployments/README.md#startdeployment) - Start Deployment
- [`workflowsDeploymentsStopDeployment`](docs/sdks/deployments/README.md#stopdeployment) - Stop Deployment
- [`workflowsDeploymentsStreamDeploymentLogs`](docs/sdks/deployments/README.md#streamdeploymentlogs) - Stream Deployment Logs
- [`workflowsDeploymentsUnhardenDeployment`](docs/sdks/deployments/README.md#unhardendeployment) - Unharden Deployment
- [`workflowsDeploymentsUpdateDeployment`](docs/sdks/deployments/README.md#updatedeployment) - Update Deployment
- [`workflowsExecuteWorkflow`](docs/sdks/workflows/README.md#executeworkflow) - Execute Workflow
- [`workflowsExecutionsBatchCancelWorkflowExecutions`](docs/sdks/executions/README.md#batchcancelworkflowexecutions) - Batch Cancel Workflow Executions
- [`workflowsExecutionsBatchTerminateWorkflowExecutions`](docs/sdks/executions/README.md#batchterminateworkflowexecutions) - Batch Terminate Workflow Executions
- [`workflowsExecutionsCancelWorkflowExecution`](docs/sdks/executions/README.md#cancelworkflowexecution) - Cancel Workflow Execution
- [`workflowsExecutionsGetWorkflowExecution`](docs/sdks/executions/README.md#getworkflowexecution) - Get Workflow Execution
- [`workflowsExecutionsGetWorkflowExecutionHistory`](docs/sdks/executions/README.md#getworkflowexecutionhistory) - Get Workflow Execution History
- [`workflowsExecutionsGetWorkflowExecutionLogs`](docs/sdks/executions/README.md#getworkflowexecutionlogs) - Get Workflow Execution Logs
- [`workflowsExecutionsGetWorkflowExecutionTraceEvents`](docs/sdks/executions/README.md#getworkflowexecutiontraceevents) - Get Workflow Execution Trace Events
- [`workflowsExecutionsGetWorkflowExecutionTraceInfo`](docs/sdks/executions/README.md#getworkflowexecutiontraceinfo) - Get Workflow Execution Trace Info
- [`workflowsExecutionsGetWorkflowExecutionTraceOtel`](docs/sdks/executions/README.md#getworkflowexecutiontraceotel) - Get Workflow Execution Trace Otel
- [`workflowsExecutionsGetWorkflowExecutionTraceSummary`](docs/sdks/executions/README.md#getworkflowexecutiontracesummary) - Get Workflow Execution Trace Summary
- [`workflowsExecutionsQueryWorkflowExecution`](docs/sdks/executions/README.md#queryworkflowexecution) - Query Workflow Execution
- [`workflowsExecutionsResetWorkflow`](docs/sdks/executions/README.md#resetworkflow) - Reset Workflow
- [`workflowsExecutionsSignalWorkflowExecution`](docs/sdks/executions/README.md#signalworkflowexecution) - Signal Workflow Execution
- [`workflowsExecutionsStream`](docs/sdks/executions/README.md#stream) - Stream
- [`workflowsExecutionsStreamWorkflowExecutionLogs`](docs/sdks/executions/README.md#streamworkflowexecutionlogs) - Stream Workflow Execution Logs
- [`workflowsExecutionsTerminateWorkflowExecution`](docs/sdks/executions/README.md#terminateworkflowexecution) - Terminate Workflow Execution
- [`workflowsExecutionsUpdateWorkflowExecution`](docs/sdks/executions/README.md#updateworkflowexecution) - Update Workflow Execution
- [`workflowsGetWorkflow`](docs/sdks/workflows/README.md#getworkflow) - Get Workflow
- [`workflowsGetWorkflowRegistration`](docs/sdks/workflows/README.md#getworkflowregistration) - Get Workflow Registration
- [`workflowsGetWorkflowRegistrations`](docs/sdks/workflows/README.md#getworkflowregistrations) - Get Workflow Registrations
- [`workflowsGetWorkflows`](docs/sdks/workflows/README.md#getworkflows) - Get Workflows
- [`workflowsMetricsGetWorkflowMetrics`](docs/sdks/metrics/README.md#getworkflowmetrics) - Get Workflow Metrics
- [`workflowsRunsGetRun`](docs/sdks/workflowsruns/README.md#getrun) - Get Run
- [`workflowsRunsGetRunHistory`](docs/sdks/workflowsruns/README.md#getrunhistory) - Get Run History
- [`workflowsRunsListRuns`](docs/sdks/workflowsruns/README.md#listruns) - List Runs
- [`workflowsRunsStreamRunHistory`](docs/sdks/workflowsruns/README.md#streamrunhistory) - Stream Run History
- [`workflowsSchedulesGetSchedule`](docs/sdks/schedules/README.md#getschedule) - Get Schedule
- [`workflowsSchedulesGetSchedules`](docs/sdks/schedules/README.md#getschedules) - Get Schedules
- [`workflowsSchedulesPauseSchedule`](docs/sdks/schedules/README.md#pauseschedule) - Pause Schedule
- [`workflowsSchedulesResumeSchedule`](docs/sdks/schedules/README.md#resumeschedule) - Resume Schedule
- [`workflowsSchedulesScheduleWorkflow`](docs/sdks/schedules/README.md#scheduleworkflow) - Schedule Workflow
- [`workflowsSchedulesTriggerSchedule`](docs/sdks/schedules/README.md#triggerschedule) - Trigger Schedule
- [`workflowsSchedulesUnscheduleWorkflow`](docs/sdks/schedules/README.md#unscheduleworkflow) - Unschedule Workflow
- [`workflowsSchedulesUpdateSchedule`](docs/sdks/schedules/README.md#updateschedule) - Update Schedule
- [`workflowsUnarchiveWorkflow`](docs/sdks/workflows/README.md#unarchiveworkflow) - Unarchive Workflow
- [`workflowsUpdateWorkflow`](docs/sdks/workflows/README.md#updateworkflow) - Update Workflow
- ~~[`audioSessionsDelete`](docs/sdks/audiosessions/README.md#delete)~~ - Stop an agent session :warning: **Deprecated** Use [`audioSessionsClose`](docs/sdks/audiosessions/README.md#close) instead.
- ~~[`audioVoicesList`](docs/sdks/voices/README.md#list)~~ - List all voices :warning: **Deprecated** Use [`audioVoicesSearch`](docs/sdks/voices/README.md#search) instead.
- ~~[`betaAgentsList`](docs/sdks/betaagents/README.md#list)~~ - List agent entities. :warning: **Deprecated** Use [`betaAgentsListPages`](docs/sdks/betaagents/README.md#listpages) instead.
- ~~[`betaConnectorsCallTool`](docs/sdks/connectors/README.md#calltool)~~ - Call Connector Tool :warning: **Deprecated**
- ~~[`betaLibrariesDocumentsLibrariesDocumentsUpdateV1`](docs/sdks/documents/README.md#librariesdocumentsupdatev1)~~ - Update the metadata of a specific document. :warning: **Deprecated**
- ~~[`betaLibrariesLibrariesUpdateV1`](docs/sdks/libraries/README.md#librariesupdatev1)~~ - Update a library. :warning: **Deprecated**
- ~~[`workflowsExecuteWorkflowRegistration`](docs/sdks/workflows/README.md#executeworkflowregistration)~~ - Execute Workflow Registration :warning: **Deprecated**

</details>
<!-- End Standalone functions [standalone-funcs] -->

<!-- Start Debugging [debug] -->
## Debugging

You can setup your SDK to emit debug logs for SDK requests and responses.

You can pass a logger that matches `console`'s interface as an SDK option.

> [!WARNING]
> Beware that debug logging will reveal secrets, like API tokens in headers, in log messages printed to a console or files. It's recommended to use this feature only during local development and not in production.

```typescript
import { Mistral } from "@mistralai/mistralai";

const sdk = new Mistral({ debugLogger: console });
```

You can also enable a default debug logger by setting an environment variable `MISTRAL_DEBUG` to true.
<!-- End Debugging [debug] -->

<!-- Placeholder for Future Speakeasy SDK Sections -->

## Telemetry & Observability

The SDK can emit [OpenTelemetry](https://opentelemetry.io/) traces for the API calls it makes (chat, agents, embeddings, OCR, …), following the
[GenAI semantic conventions](https://opentelemetry.io/docs/specs/semconv/gen-ai/).
Spans capture the operation, model, token usage, and — unless redacted — the input/output messages and tool calls. Telemetry is **opt-in** and lives in the `@mistralai/mistralai/extra/observability` module.

### Installation

Dedicated mode loads the OpenTelemetry SDK and OTLP exporter on demand. Install them alongside the client:

```bash
npm install @opentelemetry/sdk-trace-base @opentelemetry/exporter-trace-otlp-http @opentelemetry/resources
```

### Enabling telemetry

Either set an environment variable before creating the client:

```bash
export MISTRAL_SDK_TELEMETRY=dedicated   # dedicated | global | false
```

or configure it in code:

```typescript
import { Mistral } from "@mistralai/mistralai";
import { configureTelemetry } from "@mistralai/mistralai/extra/observability";

const client = new Mistral({ apiKey: process.env["MISTRAL_API_KEY"] });

// Dedicated mode (default): the SDK creates and owns an OTLP exporter that ships
// spans to the Mistral telemetry endpoint. Spans are redacted before export.
await configureTelemetry(client);

const response = await client.chat.complete({
  model: "mistral-small-latest",
  messages: [{ role: "user", content: "Hello!" }],
});
```

In dedicated mode, traces go to `/telemetry/v1/traces` on the client's `serverURL` if one is set (e.g. a self-hosted or other non-default deployment), otherwise to `https://api.mistral.ai`, including for the named `eu`/`us` servers. The regional hosts do not serve that route, so use `server: "eu"` rather than `serverURL: "https://api.eu.mistral.ai"`. Set `MISTRAL_OTLP_TRACES_ENDPOINT` to send traces to a separate collector.

The exporter authenticates like API calls: an explicit `apiKey`, then the token at `MISTRAL_SA_TOKEN_PATH` (re-read on every export, so rotation is picked up), then `MISTRAL_API_KEY`.

Telemetry never fails an API call. If telemetry enabled through `MISTRAL_SDK_TELEMETRY` cannot be set up, for example because no credential is available or the OpenTelemetry packages are not installed, the client logs one warning and keeps working without telemetry. An explicit `configureTelemetry(client)` call throws instead.

### Provider modes

`configureTelemetry(client, provider)` selects where spans go and who owns the export pipeline:

| `provider` | Who owns the exporter | Where spans go | Redaction |
| ---------- | --------------------- | -------------- | --------- |
| `"dedicated"` (default) | The SDK | Mistral telemetry endpoint | Applied automatically |
| `"global"` | Your application | Your global OpenTelemetry provider | **Not** applied — you need to wrap your own exporter |
| a `TracerProvider` | Your application | The provider you pass | **Not** applied — you need to wrap your own exporter |

In `global`/custom modes your application owns the pipeline, so the `redaction` option is ignored (a warning is logged). Wrap your own exporter with `RedactingSpanExporter` to redact spans there:

```typescript
import { trace } from "@opentelemetry/api";
import { OTLPTraceExporter } from "@opentelemetry/exporter-trace-otlp-http";
import { BasicTracerProvider, BatchSpanProcessor } from "@opentelemetry/sdk-trace-base";
import { Mistral } from "@mistralai/mistralai";
import { configureTelemetry, RedactingSpanExporter } from "@mistralai/mistralai/extra/observability";

const provider = new BasicTracerProvider({
  spanProcessors: [
    new BatchSpanProcessor(new RedactingSpanExporter(new OTLPTraceExporter())),
  ],
});
trace.setGlobalTracerProvider(provider);

const client = new Mistral({ apiKey: process.env["MISTRAL_API_KEY"] });

// SDK spans now flow through your global provider (already redacted above).
await configureTelemetry(client, "global");
```

### Redaction

In dedicated mode, redaction is on by default. Control it with the `redaction` option, which also accepts any of the reusable policies from `@mistralai/mistralai/extra/observability`:

```typescript
import { AttributeRedactionPolicy } from "@mistralai/mistralai/extra/observability";

await configureTelemetry(client);                                                            // default policy (regex)
await configureTelemetry(client, "dedicated", { redaction: new AttributeRedactionPolicy() }); // very conservative key-oriented policy
await configureTelemetry(client, "dedicated", { redaction: false });                          // disabled - no redaction
await configureTelemetry(client, "dedicated", {                                               // custom callback to control how attributes get redacted
  redaction: (key, value) => (key.includes("email") ? undefined : value),
});
```

| Policy | Strategy | Trade-off |
| ------ | -------- | --------- |
| `RegexRedactionPolicy` (default, `redaction: true`) | Content-oriented: keeps keys and structure, redacts matched substrings (secret tokens plus PII — emails, card-like sequences, IPv4). | Redacts most sensitive data while preserving observability value; may miss free-form PII or secrets not in the pattern set. |
| `AttributeRedactionPolicy` | Key-oriented: redacts whole values for sensitive keys (explicit set, fragment match, or non-primitive value), then scans kept values for secret token patterns. | Very conservative, but erases most prompt/response content. |
| `CallbackRedactionPolicy` (`redaction: <callback>`) | Your `(key, value) => value \| undefined` masker per attribute; return `undefined` to drop the attribute. | Full control; you own the logic. |

The built-in defaults are exported as constants, so you can extend them instead of replacing them wholesale:

```typescript
import {
  AttributeRedactionPolicy,
  DEFAULT_PII_SECRET_PATTERNS,
  DEFAULT_SENSITIVE_ATTRIBUTE_KEYS,
  RegexRedactionPolicy,
  configureTelemetry,
} from "@mistralai/mistralai/extra/observability";

// Content-oriented: add a custom secret pattern to the default set.
await configureTelemetry(client, "dedicated", {
  redaction: new RegexRedactionPolicy([...DEFAULT_PII_SECRET_PATTERNS, /\bacme-[a-z0-9]{16}\b/g]),
});

// Key-oriented: mask an extra application attribute on top of the defaults.
await configureTelemetry(client, "dedicated", {
  redaction: new AttributeRedactionPolicy({
    sensitiveKeys: new Set([...DEFAULT_SENSITIVE_ATTRIBUTE_KEYS, "app.customer.email"]),
  }),
});
```

*Note: the `RedactingSpanExporter` primitive is reusable by any OpenTelemetry application, independent of the Mistral client.*

### Environment variables

| Variable | Description | Default |
| -------- | ----------- | ------- |
| `MISTRAL_SDK_TELEMETRY` | Auto-enable telemetry: `dedicated`, `global`, or `false`. | unset (disabled) |
| `MISTRAL_OTLP_TRACES_ENDPOINT` | Override the OTLP traces endpoint used in dedicated mode. | Client `serverURL` + `/telemetry/v1/traces` if set, otherwise `https://api.mistral.ai/telemetry/v1/traces` |
| `MISTRAL_API_KEY` | Used as the bearer token for the dedicated-mode exporter when the client has no `apiKey` and no service-account token. | — |

Runnable examples live in [`examples/src/observability`](/examples/src/observability).

## Voice Agents

`client.audio.sessions.init()` opens a live, bidirectional voice session on top of the generated `audio.sessions` REST methods, which stay available for plain session CRUD. The transport is an optional peer dependency: `@livekit/rtc-node` for Node, `livekit-client` for the browser.

```bash
npm install @livekit/rtc-node
```

```typescript
import * as z from "zod/v4";
import { Mistral } from "@mistralai/mistralai";
import { functionTool } from "@mistralai/mistralai/extra/voice-agents";
import { DefaultAudioInterface } from "@mistralai/mistralai/extra/voice-agents/audio/node";

const getWeather = functionTool({
  name: "getWeather",
  description: "Return the current weather for a city.",
  parameters: z.object({ city: z.string() }),
  filler: { text: "Let me look that up." },
  handler: ({ city }) => ({ city, tempC: 21, conditions: "sunny" }),
});

const client = new Mistral({ apiKey: process.env["MISTRAL_API_KEY"] });

await using session = await client.audio.sessions.init({
  stt: { model: "voxtral-mini-transcribe-realtime-3" },
  tts: { model: "voxtral-mini-tts-3" },
  instructions: "You are a concise voice assistant.",
  welcomeMessage: "Hey. Ask me about the weather somewhere.",
  tools: [getWeather],
  audioInterface: new DefaultAudioInterface(),
});

session.on("transcript", (event) => console.log(`${event.role}: ${event.content}`));
session.on("error", (event) => console.error(`[${event.source}/${event.code}] ${event.message}`));

await session.connect();
await session.wait();
```

`init()` creates the remote session and returns it ready to connect; it does not join the room or open audio. Register callbacks, then call `await session.connect()` within the session's join window. `session.close()` gives the session up without connecting, and `await using` calls it for you. A missing microphone or a missing peer dependency fails `init()` before any session is created.

Omit `audioInterface` to drive 48 kHz mono signed 16-bit PCM yourself: register an `audio` callback and call `session.sendAudio()` after `connect()`. For the browser, use `initSession()` from `@mistralai/mistralai/extra/voice-agents/browser`.

The runnable example lives in [`examples/src/voice_agents`](/examples/src/voice_agents); it needs Node 24 or newer for `await using`, and SoX for the default audio interface.

# Development

## Contributions

While we value open-source contributions to this SDK, this library is generated programmatically. Any manual changes added to internal files will be overwritten on the next generation. 
We look forward to hearing your feedback. Feel free to open a PR or an issue with a proof of concept and we'll do our best to include it in a future release. 

