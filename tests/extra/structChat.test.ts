import {
  transformToChatCompletionRequest,
  convertToParsedChatCompletionResponse,
  responseFormatFromZodObject,
  ParsedChatCompletionRequest,
  ParsedChatCompletionResponse,
} from "../../src/extra/structChat.js";
import { ResponseFormat } from "../../src/models/components/responseformat.js";
import { z } from "zod";
import { z as zv4 } from "zod/v4";
import * as components from "../../src/models/components/index.js";

const Explanation = z.object({
  explanation: z.string(),
  output: z.string(),
});

const MathDemonstration = z.object({
  steps: z.array(Explanation),
  final_answer: z.string(),
});

const raw_request: ParsedChatCompletionRequest<typeof MathDemonstration> = {
  model: "mistral-tiny-latest",
  messages: [
    {
      role: "system",
      content:
        "You are a helpful math tutor. You will be provided with a math problem, and your goal will be to output a step by step solution, along with a final answer. For each step, just provide the output as an equation use the explanation field to detail the reasoning.",
    },
    { role: "user", content: "How can I solve 8x + 7 = -23" },
  ],
  responseFormat: MathDemonstration,
};

const transformedResponseFormat: ResponseFormat = {
  type: "json_schema",
  jsonSchema: {
    name: "placeholderName",
    schemaDefinition: {
      type: "object",
      properties: {
        steps: {
          type: "array",
          items: {
            type: "object",
            properties: {
              explanation: { type: "string" },
              output: { type: "string" },
            },
            required: ["explanation", "output"],
            additionalProperties: false,
          },
        },
        final_answer: { type: "string" },
      },
      required: ["steps", "final_answer"],
      additionalProperties: false,
      $schema: "http://json-schema.org/draft-07/schema#",
    },
    strict: true,
  },
};

const ccr_request: components.ChatCompletionRequest = {
  model: "mistral-tiny-latest",
  messages: [
    {
      role: "system",
      content:
        "You are a helpful math tutor. You will be provided with a math problem, and your goal will be to output a step by step solution, along with a final answer. For each step, just provide the output as an equation use the explanation field to detail the reasoning.",
    },
    { role: "user", content: "How can I solve 8x + 7 = -23" },
  ],
  responseFormat: transformedResponseFormat,
};

const raw_response: components.ChatCompletionResponse = {
  id: "df9c5af85d0a4474b2e8392ee52dd883",
  object: "chat.completion",
  model: "mistral-tiny-latest",
  usage: { promptTokens: 71, completionTokens: 140, totalTokens: 211 },
  created: 1737982851,
  choices: [
    {
      index: 0,
      message: {
        content: `
{
  "steps": [
    {
      "explanation": "Subtract 7 from both sides to isolate the term with x.",
      "output": "8x + 7 - 7 = -23 - 7"
    },
    {
      "explanation": "Simplify both sides to get the equation in standard form.",
      "output": "8x = -30"
    },
    {
      "explanation": "Divide both sides by 8 to solve for x.",
      "output": "8x / 8 = -30 / 8"
    }
  ],
  "final_answer": "-3.75"
}
`,
        toolCalls: null,
        prefix: false,
        role: "assistant",
      },
      finishReason: "stop",
    },
  ],
};

const ccr_response: ParsedChatCompletionResponse<typeof MathDemonstration> = {
  id: "df9c5af85d0a4474b2e8392ee52dd883",
  object: "chat.completion",
  model: "mistral-tiny-latest",
  usage: { promptTokens: 71, completionTokens: 140, totalTokens: 211 },
  created: 1737982851,
  choices: [
    {
      index: 0,
      message: {
        content: `
{
  "steps": [
    {
      "explanation": "Subtract 7 from both sides to isolate the term with x.",
      "output": "8x + 7 - 7 = -23 - 7"
    },
    {
      "explanation": "Simplify both sides to get the equation in standard form.",
      "output": "8x = -30"
    },
    {
      "explanation": "Divide both sides by 8 to solve for x.",
      "output": "8x / 8 = -30 / 8"
    }
  ],
  "final_answer": "-3.75"
}
`,
        toolCalls: null,
        prefix: false,
        role: "assistant",
        parsed: {
          steps: [
            {
              explanation:
                "Subtract 7 from both sides to isolate the term with x.",
              output: "8x + 7 - 7 = -23 - 7",
            },
            {
              explanation:
                "Simplify both sides to get the equation in standard form.",
              output: "8x = -30",
            },
            {
              explanation: "Divide both sides by 8 to solve for x.",
              output: "8x / 8 = -30 / 8",
            },
          ],
          final_answer: "-3.75",
        },
      },
      finishReason: "stop",
    },
  ],
};

describe("transformToChatCompletionRequest", () => {
  it("should return a valid ChatCompletionRequest", () => {
    const result = transformToChatCompletionRequest(raw_request);
    const expected = structuredClone(ccr_request);
    // $schema URL differs between Zod 3 (draft-07) and Zod 4 (draft/2020-12)
    const resultSchema = (result.responseFormat as any)?.jsonSchema?.schemaDefinition;
    const expectedSchema = (expected.responseFormat as any)?.jsonSchema?.schemaDefinition;
    if (resultSchema) delete resultSchema.$schema;
    if (expectedSchema) delete expectedSchema.$schema;
    expect(result).toStrictEqual(expected);
  });
});

describe("convertToParsedChatCompletionResponse", () => {
  it("should return a valid ParsedChatCompletionResponse", () => {
    expect(
      convertToParsedChatCompletionResponse(raw_response, MathDemonstration)
    ).toStrictEqual(ccr_response);
  });

  it("should set parsed to undefined when content is malformed JSON", () => {
    const truncatedResponse: components.ChatCompletionResponse = {
      id: "test-malformed",
      object: "chat.completion",
      model: "mistral-tiny-latest",
      usage: { promptTokens: 10, completionTokens: 5, totalTokens: 15 },
      created: 1700000000,
      choices: [
        {
          index: 0,
          message: {
            content: '{"steps": [{"explanation": "truncated',
            toolCalls: null,
            prefix: false,
            role: "assistant",
          },
          finishReason: "length",
        },
      ],
    };

    const result = convertToParsedChatCompletionResponse(
      truncatedResponse,
      MathDemonstration,
    );

    expect(result.choices).toHaveLength(1);
    expect(result.choices![0].message).toBeDefined();
    expect(result.choices![0].message!.parsed).toBeUndefined();
    expect(result.choices![0].message!.content).toBe(
      '{"steps": [{"explanation": "truncated',
    );
  });

  it("should set parsed to undefined when content is valid JSON but fails schema validation", () => {
    const wrongShapeResponse: components.ChatCompletionResponse = {
      id: "test-wrong-shape",
      object: "chat.completion",
      model: "mistral-tiny-latest",
      usage: { promptTokens: 10, completionTokens: 5, totalTokens: 15 },
      created: 1700000000,
      choices: [
        {
          index: 0,
          message: {
            content: '{"wrong_field": "not matching schema"}',
            toolCalls: null,
            prefix: false,
            role: "assistant",
          },
          finishReason: "stop",
        },
      ],
    };

    const result = convertToParsedChatCompletionResponse(
      wrongShapeResponse,
      MathDemonstration,
    );

    expect(result.choices).toHaveLength(1);
    expect(result.choices![0].message).toBeDefined();
    expect(result.choices![0].message!.parsed).toBeUndefined();
  });

  it("should preserve choices when content is null", () => {
    const nullContentResponse: components.ChatCompletionResponse = {
      id: "test-null-content",
      object: "chat.completion",
      model: "mistral-tiny-latest",
      usage: { promptTokens: 10, completionTokens: 5, totalTokens: 15 },
      created: 1700000000,
      choices: [
        {
          index: 0,
          message: {
            content: null,
            toolCalls: null,
            prefix: false,
            role: "assistant",
          },
          finishReason: "stop",
        },
      ],
    };

    const result = convertToParsedChatCompletionResponse(
      nullContentResponse,
      MathDemonstration,
    );

    expect(result.choices).toHaveLength(1);
    expect(result.choices![0].message).toBeDefined();
    expect(result.choices![0].message!.parsed).toBeUndefined();
  });

  it("should return empty choices array for empty choices", () => {
    const emptyChoicesResponse: components.ChatCompletionResponse = {
      id: "test-empty",
      object: "chat.completion",
      model: "mistral-tiny-latest",
      usage: { promptTokens: 10, completionTokens: 0, totalTokens: 10 },
      created: 1700000000,
      choices: [],
    };

    const result = convertToParsedChatCompletionResponse(
      emptyChoicesResponse,
      MathDemonstration,
    );

    expect(result.choices).toEqual([]);
  });

  it("should return undefined choices when choices is undefined", () => {
    const noChoicesResponse: components.ChatCompletionResponse = {
      id: "test-undefined",
      object: "chat.completion",
      model: "mistral-tiny-latest",
      usage: { promptTokens: 10, completionTokens: 0, totalTokens: 10 },
      created: 1700000000,
    };

    const result = convertToParsedChatCompletionResponse(
      noChoicesResponse,
      MathDemonstration,
    );

    expect(result.choices).toBeUndefined();
  });
});

describe("convertToParsedChatCompletionResponse with optional fields", () => {
  // The strict schema sent to the model makes optional fields required and
  // nullable, so the model may answer null where the Zod schema expects no key.
  const responseWithContent = (content: string): components.ChatCompletionResponse => ({
    id: "test-optional-null",
    object: "chat.completion",
    model: "mistral-tiny-latest",
    usage: { promptTokens: 10, completionTokens: 5, totalTokens: 15 },
    created: 1700000000,
    choices: [
      {
        index: 0,
        message: { content, toolCalls: null, prefix: false, role: "assistant" },
        finishReason: "stop",
      },
    ],
  });
  const parsedOf = (content: string, schema: z.ZodTypeAny) =>
    convertToParsedChatCompletionResponse(responseWithContent(content), schema)
      .choices![0].message!.parsed;

  const Person = z.object({
    name: z.string(),
    nickname: z.string().optional(),
    note: z.string().nullable(),
    pets: z.array(z.object({ kind: z.string(), age: z.number().optional() })),
    address: z.object({ city: z.string(), zip: z.string().optional() }).optional(),
  });

  it("sends optional fields as required and nullable", () => {
    const schema = (responseFormatFromZodObject(Person) as any).jsonSchema.schemaDefinition;
    expect(schema.required).toContain("nickname");
    expect(schema.properties.nickname.type).toEqual(["string", "null"]);
  });

  it("parses null for optional fields, at the top level and nested", () => {
    const content = JSON.stringify({
      name: "Ada",
      nickname: null,
      note: null,
      pets: [{ kind: "cat", age: null }, { kind: "dog", age: 3 }],
      address: { city: "London", zip: null },
    });
    expect(parsedOf(content, Person)).toStrictEqual({
      name: "Ada",
      note: null,
      pets: [{ kind: "cat" }, { kind: "dog", age: 3 }],
      address: { city: "London" },
    });
  });

  it("parses null for an optional nested object", () => {
    const content = JSON.stringify({ name: "Ada", nickname: "A", note: "n", pets: [], address: null });
    expect(parsedOf(content, Person)).toStrictEqual({ name: "Ada", nickname: "A", note: "n", pets: [] });
  });

  it("parses null for optional fields of a zod v4 schema", () => {
    const PersonV4 = zv4.object({ name: zv4.string(), nickname: zv4.string().optional() });
    const content = JSON.stringify({ name: "Ada", nickname: null });
    expect(parsedOf(content, PersonV4 as any)).toStrictEqual({ name: "Ada" });
  });

  it("applies the default of an optional field answered null", () => {
    const WithDefault = z.object({ name: z.string(), lang: z.string().default("en") });
    expect(parsedOf('{"name":"Ada","lang":null}', WithDefault)).toStrictEqual({ name: "Ada", lang: "en" });
  });

  it("parses null for optional enum, literal and union fields", () => {
    const Choices = z.object({
      color: z.enum(["red", "blue"]).optional(),
      kind: z.literal("a").optional(),
      id: z.union([z.string(), z.number()]).optional(),
    });
    expect(parsedOf('{"color":null,"kind":null,"id":null}', Choices)).toStrictEqual({});
    const ChoicesV4 = zv4.object({ color: zv4.enum(["red", "blue"]).optional(), kind: zv4.literal("a").optional() });
    expect(parsedOf('{"color":null,"kind":null}', ChoicesV4 as any)).toStrictEqual({});
  });

  it("still rejects null for a record value", () => {
    const Tags = z.object({ tags: z.record(z.string()) });
    expect(parsedOf('{"tags":{"a":"x","b":null}}', Tags)).toBeUndefined();
  });

  it("still rejects null that a refinement of an optional field rejects", () => {
    const Refined = z.object({ nickname: z.string().nullish().refine((v) => v !== null) });
    expect(parsedOf('{"nickname":null}', Refined)).toBeUndefined();
  });

  it("still rejects null for a required field", () => {
    const content = JSON.stringify({ name: null, nickname: null, note: null, pets: [], address: null });
    expect(parsedOf(content, Person)).toBeUndefined();
  });
});

describe("responseFormatFromZodObject", () => {
  it("should return a valid response format", () => {
    const result = responseFormatFromZodObject(MathDemonstration);
    const expected = structuredClone(transformedResponseFormat);
    // $schema URL differs between Zod 3 (draft-07) and Zod 4 (draft/2020-12)
    const resultSchema = (result as any)?.jsonSchema?.schemaDefinition;
    const expectedSchema = (expected as any)?.jsonSchema?.schemaDefinition;
    if (resultSchema) delete resultSchema.$schema;
    if (expectedSchema) delete expectedSchema.$schema;
    expect(result).toStrictEqual(expected);
  });
});
