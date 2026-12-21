import type WebSocket from "ws";
import type { RealtimeTranscriptionSession } from "../../src/extra/realtime/index.js";
import { RealtimeTranscriptionWSError } from "../../src/extra/realtime/errors.js";
import * as wsMock from "ws";
import * as components from "../../src/models/components/index.js";

// Models generated before Voxtral 3.1 have no flush or languages, so each side runs
// where it applies.
const HAS_FLUSH = "RealtimeTranscriptionInputAudioFlushNow$outboundSchema" in components;
const HAS_LANGUAGES = "languages"
  in components.RealtimeTranscriptionSessionUpdatePayload$outboundSchema.parse({
    languages: ["en", "fr"],
  });

vi.mock("ws", () => {
  class MockWebSocket {
    readyState = 1;
    sent: string[] = [];
    closeArgs: { code?: number; reason?: string } | null = null;
    private listeners = new Map<string, Set<(event: any) => void>>();

    addEventListener(event: string, handler: (event: any) => void): void {
      if (!this.listeners.has(event)) {
        this.listeners.set(event, new Set());
      }
      this.listeners.get(event)?.add(handler);
    }

    removeEventListener(event: string, handler: (event: any) => void): void {
      this.listeners.get(event)?.delete(handler);
    }

    send(data: string, cb?: (err?: Error) => void): void {
      this.sent.push(data);
      cb?.();
    }

    close(code?: number, reason?: string): void {
      this.closeArgs = { code, reason };
      this.readyState = 3;
      this.emit("close", { code, reason });
    }

    emit(event: string, data: any): void {
      for (const handler of this.listeners.get(event) ?? []) {
        handler(data);
      }
    }

    emitMessage(payload: unknown): void {
      const data = typeof payload === "string" ? payload : JSON.stringify(payload);
      this.emit("message", { data });
    }
  }

  let lastSocket: MockWebSocket | undefined;

  class WebSocket extends MockWebSocket {
    constructor() {
      super();
      lastSocket = this;
    }
  }

  return {
    default: WebSocket,
    MockWebSocket,
    getLastSocket: () => lastSocket,
  };
});

type MockWebSocketInstance = {
  readyState: number;
  sent: string[];
  closeArgs: { code?: number; reason?: string } | null;
  addEventListener(event: string, handler: (event: any) => void): void;
  removeEventListener(event: string, handler: (event: any) => void): void;
  send(data: string, cb?: (err?: Error) => void): void;
  close(code?: number, reason?: string): void;
  emit(event: string, data: any): void;
  emitMessage(payload: unknown): void;
};

let AudioEncoding: typeof import("../../src/extra/realtime/index.js").AudioEncoding;
let RealtimeConnection: typeof import("../../src/extra/realtime/index.js").RealtimeConnection;
let RealtimeTranscription: typeof import("../../src/extra/realtime/index.js").RealtimeTranscription;

beforeAll(async () => {
  const realtime = await import("../../src/extra/realtime/index.js");
  AudioEncoding = realtime.AudioEncoding;
  RealtimeConnection = realtime.RealtimeConnection;
  RealtimeTranscription = realtime.RealtimeTranscription;
});

function getMockModule(): {
  MockWebSocket: new () => MockWebSocketInstance;
  getLastSocket: () => MockWebSocketInstance | undefined;
} {
  return wsMock as unknown as {
    MockWebSocket: new () => MockWebSocketInstance;
    getLastSocket: () => MockWebSocketInstance | undefined;
  };
}

async function waitForSocket(
  previous?: MockWebSocketInstance,
): Promise<MockWebSocketInstance> {
  const { getLastSocket } = getMockModule();
  for (let i = 0; i < 10; i += 1) {
    const ws = getLastSocket();
    if (ws && ws !== previous) {
      await new Promise((resolve) => setTimeout(resolve, 0));
      return ws;
    }
    await new Promise((resolve) => setTimeout(resolve, 0));
  }
  throw new Error("WebSocket was not created");
}

function makeSession(): RealtimeTranscriptionSession {
  return {
    requestId: "ws-123456",
    model: "voxtral-realtime",
    audioFormat: {
      encoding: AudioEncoding.PcmS16le,
      sampleRate: 16000,
    },
  };
}

function makeSessionCreatedMessage() {
  return {
    type: "session.created",
    session: {
      request_id: "ws-123456",
      model: "voxtral-realtime",
      audio_format: {
        encoding: "pcm_s16le",
        sample_rate: 16000,
      },
    },
  };
}

async function collectNext(
  iterator: AsyncIterator<any>,
  ws: MockWebSocketInstance,
  payload: unknown,
) {
  const nextPromise = iterator.next();
  ws.emitMessage(payload);
  return await nextPromise;
}

describe("RealtimeConnection async iterator", () => {
  it("yields UnknownRealtimeEvent for unknown types", async () => {
    const { MockWebSocket } = getMockModule();
    const ws = new MockWebSocket();
    const connection = new RealtimeConnection(
      ws as unknown as WebSocket,
      makeSession(),
    );

    const iterator = connection[Symbol.asyncIterator]();
    const result = await collectNext(iterator, ws, {
      type: "transcription.surprise",
      payload: "hello",
    });

    expect(result.done).toBe(false);
    expect(result.value.type).toBe("transcription.surprise");
    expect(result.value.raw).toEqual({
      type: "transcription.surprise",
      payload: "hello",
    });

    const donePromise = iterator.next();
    ws.close();
    await donePromise;
  });

  it.each([
    [{ type: "turn.start", time_s: 1.84 }, { type: "turn.start", timeS: 1.84 }],
    [{ type: "turn.eager_end", time_s: 2.5 }, { type: "turn.eager_end", timeS: 2.5 }],
    [{ type: "turn.resume", time_s: 2.9 }, { type: "turn.resume", timeS: 2.9 }],
    [
      { type: "turn.end", time_s: 4.4, end_reason: "threshold" },
      { type: "turn.end", timeS: 4.4, endReason: "threshold" },
    ],
  ])("parses turn detection event %j", async (payload, expected) => {
    const { MockWebSocket } = getMockModule();
    const ws = new MockWebSocket();
    const connection = new RealtimeConnection(
      ws as unknown as WebSocket,
      makeSession(),
    );

    const iterator = connection[Symbol.asyncIterator]();
    const result = await collectNext(iterator, ws, payload);

    expect(result.value).toEqual(expected);

    const donePromise = iterator.next();
    ws.close();
    await donePromise;
  });

  it.each([
    { type: "turn.start" },
    { type: "turn.end", time_s: 4.4, end_reason: 42 },
  ])("yields UnknownRealtimeEvent for invalid turn event %j", async (payload) => {
    const { MockWebSocket } = getMockModule();
    const ws = new MockWebSocket();
    const connection = new RealtimeConnection(
      ws as unknown as WebSocket,
      makeSession(),
    );

    const iterator = connection[Symbol.asyncIterator]();
    const result = await collectNext(iterator, ws, payload);

    expect(result.value.type).toBe(payload.type);
    expect(result.value.raw).toEqual(payload);
    expect(result.value.error).toBeInstanceOf(Error);

    const donePromise = iterator.next();
    ws.close();
    await donePromise;
  });

  it("yields UnknownRealtimeEvent on schema parse failure", async () => {
    const { MockWebSocket } = getMockModule();
    const ws = new MockWebSocket();
    const connection = new RealtimeConnection(
      ws as unknown as WebSocket,
      makeSession(),
    );

    const iterator = connection[Symbol.asyncIterator]();
    const result = await collectNext(iterator, ws, {
      type: "transcription.text.delta",
    });

    expect(result.done).toBe(false);
    expect(result.value.type).toBe("transcription.text.delta");
    expect(result.value.error).toBeInstanceOf(Error);

    const donePromise = iterator.next();
    ws.close();
    await donePromise;
  });
});

describe("RealtimeConnection.updateSession", () => {
  it.each<[
    string,
    Parameters<InstanceType<typeof RealtimeConnection>["updateSession"]>,
    Record<string, unknown>,
  ]>([
    [
      "an audio format only",
      [{ encoding: "pcm_s16le", sampleRate: 24000 }, {}],
      { audio_format: { encoding: "pcm_s16le", sample_rate: 24000 } },
    ],
    [
      "Voxtral 3 session fields",
      [
        undefined,
        {
          diarize: true,
          contextBias: ["Voxtral", "Harmattan"],
          language: "en",
          speakerReferences: { alice: "UklGRg==" },
        },
      ],
      {
        diarize: true,
        context_bias: ["Voxtral", "Harmattan"],
        language: "en",
        speaker_references: { alice: "UklGRg==" },
      },
    ],
    [
      "turn detection",
      [undefined, { turnDetection: { startThreshold: 0.8, endThreshold: 0.2 } }],
      {
        turn_detection: {
          start_threshold: 0.8,
          eager_end_threshold: 0.5,
          end_threshold: 0.2,
          min_silence_ms: 500,
        },
      },
    ],
  ])("sends %s as a snake_case session.update", async (_label, args, expected) => {
    const { MockWebSocket } = getMockModule();
    const ws = new MockWebSocket();
    const connection = new RealtimeConnection(
      ws as unknown as WebSocket,
      makeSession(),
    );

    await connection.updateSession(...args);

    expect(ws.sent.map((message) => JSON.parse(message))).toEqual([
      { type: "session.update", session: expected },
    ]);
  });

  it("only sends known session fields and tracks the audio format argument", async () => {
    const { MockWebSocket } = getMockModule();
    const ws = new MockWebSocket();
    const connection = new RealtimeConnection(
      ws as unknown as WebSocket,
      makeSession(),
    );
    const options = {
      language: "en",
      audioFormat: { encoding: AudioEncoding.PcmS16le, sampleRate: 8000 },
      timeoutMs: 1000,
    };

    await connection.updateSession(undefined, options);
    expect(connection.audioFormat.sampleRate).toBe(16000);

    await connection.updateSession({ encoding: AudioEncoding.PcmS16le, sampleRate: 24000 });
    expect(connection.audioFormat.sampleRate).toBe(24000);

    expect(ws.sent.map((message) => JSON.parse(message))).toEqual([
      { type: "session.update", session: { language: "en" } },
      {
        type: "session.update",
        session: { audio_format: { encoding: "pcm_s16le", sample_rate: 24000 } },
      },
    ]);
  });

  it("rejects an empty update", async () => {
    const { MockWebSocket } = getMockModule();
    const ws = new MockWebSocket();
    const connection = new RealtimeConnection(
      ws as unknown as WebSocket,
      makeSession(),
    );

    await expect(connection.updateSession()).rejects.toThrow(
      "At least one session field must be provided",
    );
    expect(ws.sent).toEqual([]);
  });
});

describe("Voxtral 3.1 transcription features", () => {
  function newConnection() {
    const { MockWebSocket } = getMockModule();
    const ws = new MockWebSocket();
    const connection = new RealtimeConnection(ws as unknown as WebSocket, makeSession());
    return { ws, connection };
  }

  it.runIf(HAS_FLUSH)("flushNow sends input_audio.flush_now", async () => {
    const { ws, connection } = newConnection();

    await connection.flushNow();

    expect(ws.sent.map((message) => JSON.parse(message))).toEqual([
      { type: "input_audio.flush_now" },
    ]);
  });

  it.skipIf(HAS_FLUSH)("flushNow needs a newer SDK", async () => {
    const { ws, connection } = newConnection();

    await expect(connection.flushNow()).rejects.toThrow("not available in this SDK version");
    expect(ws.sent).toEqual([]);
  });

  it("parses transcription.flush_done", async () => {
    const { ws, connection } = newConnection();
    const iterator = connection[Symbol.asyncIterator]();

    const result = await collectNext(iterator, ws, { type: "transcription.flush_done" });

    expect(result.value).toEqual({ type: "transcription.flush_done" });
    const donePromise = iterator.next();
    ws.close();
    await donePromise;
  });

  it.runIf(HAS_LANGUAGES)("sends languages", async () => {
    const { ws, connection } = newConnection();

    await connection.updateSession(undefined, { languages: ["en", "fr"] });

    expect(ws.sent.map((message) => JSON.parse(message))).toEqual([
      { type: "session.update", session: { languages: ["en", "fr"] } },
    ]);
  });

  it.skipIf(HAS_LANGUAGES)("languages needs a newer SDK", async () => {
    const { ws, connection } = newConnection();

    await expect(
      connection.updateSession(undefined, { languages: ["en", "fr"] }),
    ).rejects.toThrow("languages: not available in this SDK version");
    expect(ws.sent).toEqual([]);
  });
});

describe("RealtimeTranscription handshake", () => {
  it("replays pre-session events", async () => {
    const { getLastSocket } = getMockModule();
    const client = new RealtimeTranscription({
      apiKey: "test",
      serverURL: "wss://example.com",
    });

    const previousSocket = getMockModule().getLastSocket();
    const connectPromise = client.connect("voxtral-realtime");
    const ws = await waitForSocket(previousSocket);

    ws.emitMessage({
      type: "transcription.text.delta",
      text: "hello",
    });
    ws.emitMessage(makeSessionCreatedMessage());

    const connection = await connectPromise;
    const iterator = connection[Symbol.asyncIterator]();

    const first = await iterator.next();
    expect(first.value.type).toBe("transcription.text.delta");

    const second = await iterator.next();
    expect(second.value.type).toBe("session.created");

    const donePromise = iterator.next();
    ws.close();
    await donePromise;
  });

  it("sends session options in one session.update after the handshake", async () => {
    const client = new RealtimeTranscription({
      apiKey: "test",
      serverURL: "wss://example.com",
    });

    const previousSocket = getMockModule().getLastSocket();
    const connectPromise = client.connect("voxtral-realtime", {
      audioFormat: { encoding: AudioEncoding.PcmS16le, sampleRate: 16000 },
      language: "fr",
      turnDetection: {},
      timeoutMs: 5000,
    });
    const ws = await waitForSocket(previousSocket);
    ws.emitMessage(makeSessionCreatedMessage());
    const connection = await connectPromise;
    await connection.close();

    expect(ws.sent.map((message) => JSON.parse(message))).toEqual([
      {
        type: "session.update",
        session: {
          audio_format: { encoding: "pcm_s16le", sample_rate: 16000 },
          language: "fr",
          turn_detection: {
            start_threshold: 0.5,
            eager_end_threshold: 0.5,
            end_threshold: 0.33,
            min_silence_ms: 500,
          },
        },
      },
    ]);
  });

  it.each<[string, Record<string, unknown>]>([
    [
      "only connection options",
      {
        serverUrl: "wss://example.com",
        timeoutMs: 5000,
        httpHeaders: { "x-test": "1" },
      },
    ],
    ["unknown options", { timeoutMs: 5000, signal: {}, audio_format: {} }],
  ])("sends no session.update with %s", async (_label, options) => {
    const client = new RealtimeTranscription({
      apiKey: "test",
      serverURL: "wss://example.com",
    });

    const previousSocket = getMockModule().getLastSocket();
    const connectPromise = client.connect("voxtral-realtime", options);
    const ws = await waitForSocket(previousSocket);
    ws.emitMessage(makeSessionCreatedMessage());
    const connection = await connectPromise;

    expect(ws.sent).toEqual([]);
    await connection.close();
  });

  it("throws RealtimeTranscriptionWSError on server error", async () => {
    const { getLastSocket } = getMockModule();
    const client = new RealtimeTranscription({
      apiKey: "test",
      serverURL: "wss://example.com",
    });

    const previousSocket = getMockModule().getLastSocket();
    const connectPromise = client.connect("voxtral-realtime");
    const ws = await waitForSocket(previousSocket);

    ws.emitMessage({
      type: "error",
      error: {
        message: "bad request",
        code: 400,
      },
    });

    const error = await connectPromise.then(
      () => new Error("Expected connection to fail"),
      (err: unknown) => err as Error,
    );
    expect(error).toBeInstanceOf(RealtimeTranscriptionWSError);
    expect(error).toMatchObject({
      payload: {
        type: "error",
        error: {
          message: "bad request",
          code: 400,
        },
      },
      code: 400,
    });
  });

  it("preserves raw payload when error schema fails", async () => {
    const { getLastSocket } = getMockModule();
    const client = new RealtimeTranscription({
      apiKey: "test",
      serverURL: "wss://example.com",
    });

    const previousSocket = getMockModule().getLastSocket();
    const connectPromise = client.connect("voxtral-realtime");
    const ws = await waitForSocket(previousSocket);

    const rawPayload = {
      type: "error",
      error: {
        message: "missing code",
      },
    };
    ws.emitMessage(rawPayload);

    const error = await connectPromise.then(
      () => new Error("Expected connection to fail"),
      (err: unknown) => err as Error,
    );
    expect(error).toBeInstanceOf(RealtimeTranscriptionWSError);
    expect(error).toMatchObject({ rawPayload });
  });
});

describe("RealtimeTranscription.transcribeStream", () => {
  it("stops on transcription.done and closes websocket", async () => {
    const { getLastSocket } = getMockModule();
    const client = new RealtimeTranscription({
      apiKey: "test",
      serverURL: "wss://example.com",
    });

    async function* audioStream() {
      yield new Uint8Array([0, 1, 2, 3]);
      yield new Uint8Array([4, 5, 6, 7]);
    }

    const previousSocket = getMockModule().getLastSocket();
    const eventsPromise = (async () => {
      const events = [] as Array<{ type: string }>;
      for await (const event of client.transcribeStream(
        audioStream(),
        "voxtral-realtime",
        {
          audioFormat: {
            encoding: AudioEncoding.PcmS16le,
            sampleRate: 16000,
          },
          diarize: true,
        },
      )) {
        events.push(event as { type: string });
      }
      return events;
    })();

    const ws = await waitForSocket(previousSocket);

    ws.emitMessage(makeSessionCreatedMessage());
    await new Promise((resolve) => setTimeout(resolve, 0));
    ws.emitMessage({
      type: "transcription.text.delta",
      text: "hello",
    });
    ws.emitMessage({
      type: "transcription.done",
      model: "voxtral-realtime",
      text: "hello",
      usage: { input_tokens: 0, output_tokens: 0 },
      language: null,
    });

    const events = await eventsPromise;
    expect(events.map((event) => event.type)).toContain("transcription.done");
    expect(JSON.parse(ws.sent[0]!)).toEqual({
      type: "session.update",
      session: {
        audio_format: { encoding: "pcm_s16le", sample_rate: 16000 },
        diarize: true,
      },
    });
    const sentMessageTypes = ws.sent.map((message) => {
      const parsed = JSON.parse(message) as { type?: string };
      return parsed.type;
    });
    const flushIndex = sentMessageTypes.lastIndexOf("input_audio.flush");
    const endIndex = sentMessageTypes.lastIndexOf("input_audio.end");
    expect(flushIndex).toBeGreaterThan(-1);
    expect(endIndex).toBeGreaterThan(flushIndex);
    expect(ws.closeArgs?.code).toBe(1000);
  });

  it("stops on server error and closes websocket", async () => {
    const { getLastSocket } = getMockModule();
    const client = new RealtimeTranscription({
      apiKey: "test",
      serverURL: "wss://example.com",
    });

    async function* audioStream() {
      yield new Uint8Array([1, 2, 3]);
    }

    const previousSocket = getMockModule().getLastSocket();
    const eventsPromise = (async () => {
      const events = [] as Array<{ type: string }>;
      for await (const event of client.transcribeStream(
        audioStream(),
        "voxtral-realtime",
      )) {
        events.push(event as { type: string });
      }
      return events;
    })();

    const ws = await waitForSocket(previousSocket);

    ws.emitMessage(makeSessionCreatedMessage());
    await new Promise((resolve) => setTimeout(resolve, 0));
    ws.emitMessage({
      type: "error",
      error: {
        message: "bad request",
        code: 400,
      },
    });

    const events = await eventsPromise;
    expect(events.map((event) => event.type)).toContain("error");
    expect(ws.closeArgs?.code).toBe(1000);
  });
});
