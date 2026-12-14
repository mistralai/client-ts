import { z } from 'zod';
import { z as zv4 } from 'zod/v4';
import { zodToJsonSchema } from "zod-to-json-schema";
import { ResponseFormat } from "../models/components/responseformat.js";
import * as components from "../models/components/index.js";

/**
 * Recursively makes a JSON schema strict-mode compatible:
 * - Sets additionalProperties: false on all objects
 * - Makes optional properties required with nullable type
 * Mirrors Python SDK's rec_strict_json_schema + optional handling.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any -- operating on raw JSON schema objects
function makeStrictJsonSchema(node: any): any {
  if (typeof node !== 'object' || node === null) return node;
  const result = { ...node };

  if (result.type === 'object' && result.properties && typeof result.properties === 'object') {
    const required = new Set<string>(Array.isArray(result.required) ? result.required : []);
    const props: Record<string, any> = {};

    for (const [key, value] of Object.entries(result.properties)) {
      const processed = makeStrictJsonSchema(value);
      if (!required.has(key)) {
        required.add(key);
        if (Array.isArray(processed.type)) {
          if (!processed.type.includes('null')) props[key] = { ...processed, type: [...processed.type, 'null'] };
          else props[key] = processed;
        } else if (Array.isArray(processed.anyOf)) {
          if (!processed.anyOf.some((s: any) => s.type === 'null'))
            props[key] = { ...processed, anyOf: [...processed.anyOf, { type: 'null' }] };
          else props[key] = processed;
        } else if (processed.type) {
          props[key] = { ...processed, type: [processed.type, 'null'] };
        } else {
          props[key] = processed;
        }
      } else {
        props[key] = processed;
      }
    }

    result.properties = props;
    result.required = [...required];
    result.additionalProperties = false;
  }

  if (result.items) result.items = makeStrictJsonSchema(result.items);
  for (const key of ['anyOf', 'oneOf', 'allOf']) {
    if (Array.isArray(result[key]))
      result[key] = result[key].map(makeStrictJsonSchema);
  }
  for (const key of ['$defs', 'definitions']) {
    if (result[key] && typeof result[key] === 'object') {
      const defs: Record<string, any> = {};
      for (const [k, v] of Object.entries(result[key]))
        defs[k] = makeStrictJsonSchema(v);
      result[key] = defs;
    }
  }

  return result;
}

function toJsonSchema(schema: z.ZodTypeAny): Record<string, unknown> {
  let jsonSchema: Record<string, unknown>;

  // Detect Zod v4 schemas by checking for _zod property (v3 schemas have _def only)
  if ('_zod' in schema) {
    jsonSchema = zv4.toJSONSchema(schema as any) as Record<string, unknown>;
  } else {
    jsonSchema = zodToJsonSchema(schema, { target: "openAi" }) as Record<string, unknown>;
  }

  delete jsonSchema['$schema'];
  return makeStrictJsonSchema(jsonSchema);
}

export function transformToChatCompletionRequest<T extends z.ZodTypeAny>(
  parsedRequest: ParsedChatCompletionRequest<T>
): components.ChatCompletionRequest {
  const { responseFormat, ...rest } = parsedRequest;

  // Transform responseFormat from z.ZodType to ResponseFormat
  const transformedResponseFormat: ResponseFormat | undefined = responseFormatFromZodObject(responseFormat);

  return {
    ...rest,
    ...(transformedResponseFormat ? { responseFormat: transformedResponseFormat } : {}),
  } as components.ChatCompletionRequest;
}

export type ParsedChatCompletionRequest<T extends z.ZodTypeAny> = Omit<components.ChatCompletionRequest, 'responseFormat'> & {
  responseFormat: T;
};

export type ParsedAssistantMessage<T extends z.ZodTypeAny> = components.AssistantMessage & {
  parsed?: z.infer<T> | undefined;
}

export type ParsedChatCompletionChoice<T extends z.ZodTypeAny> = Omit<components.ChatCompletionChoice, 'message'> & {
  message?: ParsedAssistantMessage<T> | undefined;
};

export type ParsedChatCompletionResponse<T extends z.ZodTypeAny> = Omit<components.ChatCompletionResponse, 'choices'> & {
  choices?: Array<ParsedChatCompletionChoice<T>> | undefined;
};


// The helpers below walk Zod schemas of both majors: v4 keeps its definition in
// `_zod.def` (with a `type`), v3 in `_def` (with a `typeName`).
/* eslint-disable @typescript-eslint/no-explicit-any -- duck-typing Zod v3 and v4 internals */
function unwrapZod(schema: any): any {
  for (let depth = 0; schema && depth < 32; depth++) {
    const def = schema._zod?.def ?? schema._def;
    const inner = def?.innerType // optional, nullable, default, catch, readonly...
      ?? def?.schema // v3 refine/transform (ZodEffects)
      ?? def?.in // pipe, v4 transform
      ?? (def?.typeName === 'ZodBranded' ? def.type : undefined)
      ?? (typeof def?.getter === 'function' ? def.getter() : undefined); // lazy
    if (!inner) return schema;
    schema = inner;
  }
  return schema;
}

function zodObjectShape(schema: any): Record<string, any> | undefined {
  const s = unwrapZod(schema);
  if (s?._zod) return s._zod.def.type === 'object' ? s._zod.def.shape : undefined;
  return s?._def?.typeName === 'ZodObject' ? s._def.shape() : undefined;
}

function zodArrayElement(schema: any): any {
  const s = unwrapZod(schema);
  if (s?._zod) return s._zod.def.type === 'array' ? s._zod.def.element : undefined;
  return s?._def?.typeName === 'ZodArray' ? s._def.type : undefined;
}

/**
 * Validates the model's answer against the caller's schema.
 * makeStrictJsonSchema sends optional properties as required and nullable, so a
 * valid answer may hold `null` where the Zod schema expects the key to be absent.
 * When validation fails, drop each `null` that Zod rejected on a property the
 * object schema declares optional, and validate again. Any other `null` (a
 * required field, a record value, one a refinement rejects) still fails.
 */
function parseStrictOutput<T extends z.ZodTypeAny>(schema: T, data: unknown): z.infer<T> | undefined {
  const first = schema.safeParse(data);
  if (first.success) return first.data;
  let dropped = false;
  for (const issue of first.error.issues) {
    const path = issue.path as PropertyKey[];
    // A refinement's rejection (`custom`) is the caller's rule, not a missing key.
    if (issue.code === 'custom' || path.length === 0) continue;
    let parent: any = data;
    let parentSchema: any = schema;
    for (const key of path.slice(0, -1)) {
      parent = parent?.[key];
      parentSchema = typeof key === 'number' ? zodArrayElement(parentSchema) : zodObjectShape(parentSchema)?.[key as string];
    }
    const key = path[path.length - 1];
    if (typeof key !== 'string') continue;
    const field = zodObjectShape(parentSchema)?.[key];
    if (field && parent?.[key] === null && field.safeParse(undefined).success) {
      delete parent[key];
      dropped = true;
    }
  }
  return dropped ? schema.safeParse(data).data : undefined;
}
/* eslint-enable @typescript-eslint/no-explicit-any */

export function convertToParsedChatCompletionResponse<T extends z.ZodTypeAny>(response: components.ChatCompletionResponse, responseFormat: T): ParsedChatCompletionResponse<T> {
  if (response.choices === undefined || response.choices.length === 0) {
    return {
      ...response,
      choices: response.choices === undefined ? undefined : [],
    };
  }
  const parsedChoices: Array<ParsedChatCompletionChoice<T>> = [];
  for (const _choice of response.choices) {
    if (_choice.message === null || typeof _choice.message === 'undefined') {
      parsedChoices.push({..._choice, message: undefined});
    } else if (
      _choice.message.content !== null
      && typeof _choice.message.content !== 'undefined'
      && !Array.isArray(_choice.message.content)
    ) {
      let parsed: z.infer<T> | undefined;
      try {
        parsed = parseStrictOutput(responseFormat, JSON.parse(_choice.message.content));
      } catch {
        // JSON.parse can throw if the model returns malformed JSON
        // (e.g. truncated output when finish_reason is "length").
        // Leave parsed as undefined so callers can detect the failure.
        parsed = undefined;
      }
      parsedChoices.push({
        ..._choice,
        message: {
          ..._choice.message,
          parsed,
        },
      });
    } else {
      // content is null, undefined, or an array of content chunks;
      // preserve the choice without a parsed field.
      parsedChoices.push({
        ..._choice,
        message: {
          ..._choice.message,
          parsed: undefined,
        },
      });
    }
  }
  return {
    ...response,
    choices: parsedChoices,
  };
}

  // Function to convert Zod schema to strict JSON schema
export function responseFormatFromZodObject<T extends z.ZodTypeAny>(responseFormat: T): ResponseFormat {
  const responseJsonSchema = toJsonSchema(responseFormat);
  // It is not possible to get the variable name of a Zod object at runtime in TypeScript so we're using a placeholder name.
  // This has not impact on the parsing as the initial Zod object is used to parse the response.
  const placeholderName = "placeholderName"
  return {
    type: "json_schema",
    jsonSchema: {
      name: placeholderName,
      schemaDefinition: responseJsonSchema,
      strict: true,
    },
  };
}
