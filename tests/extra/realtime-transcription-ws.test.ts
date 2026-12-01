import { createHash } from "node:crypto";
import { createServer, type IncomingMessage, type Server } from "node:http";
import { createServer as createTcpServer, type Server as TcpServer, type Socket } from "node:net";
import type { AddressInfo } from "node:net";
import { RealtimeTranscriptionException } from "../../src/extra/realtime/errors.js";
import { RealtimeTranscription } from "../../src/extra/realtime/index.js";

// Uses a real ws stack: the mock in realtime.test.ts delivers events one at a time and hides
// what happens when several frames arrive in one TCP read, or when the upgrade never completes.

const CREATED = JSON.stringify({
  type: "session.created",
  session: {
    request_id: "r",
    model: "m",
    audio_format: { encoding: "pcm_s16le", sample_rate: 16000 },
  },
});
const LANGUAGE = JSON.stringify({ type: "transcription.language", audio_language: "fr" });

let uncaught: unknown[];
const recordUncaught = (err: unknown) => uncaught.push(err);
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

beforeEach(() => {
  uncaught = [];
  process.on("uncaughtException", recordUncaught);
});

afterEach(() => {
  process.off("uncaughtException", recordUncaught);
});

function frame(text: string): Buffer {
  const payload = Buffer.from(text);
  const header = payload.length < 126
    ? Buffer.from([0x81, payload.length])
    : Buffer.from([0x81, 126, payload.length >> 8, payload.length & 255]);
  return Buffer.concat([header, payload]);
}

// Answers the upgrade by hand, then writes every frame in a single TCP write.
async function serveFramesInOneWrite(
  ...messages: string[]
): Promise<{ server: Server; sockets: Socket[] }> {
  const server = createServer();
  const sockets: Socket[] = [];
  server.on("upgrade", (request: IncomingMessage, socket: Socket) => {
    sockets.push(socket);
    const accept = createHash("sha1")
      .update(`${request.headers["sec-websocket-key"]}258EAFA5-E914-47DA-95CA-C5AB0DC85B11`)
      .digest("base64");
    socket.on("error", () => undefined);
    socket.write(
      "HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\n"
        + `Sec-WebSocket-Accept: ${accept}\r\n\r\n`,
    );
    socket.write(Buffer.concat(messages.map(frame)));
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", () => resolve()));
  return { server, sockets };
}

// The hand-rolled server never answers a close frame: drop its sockets so close() returns at once.
async function shutDown(
  { server, sockets }: { server: Server; sockets: Socket[] },
  connection: { close(): Promise<void> },
): Promise<void> {
  sockets.forEach((socket) => socket.destroy());
  await connection.close();
  server.close();
}

function client(port: number): RealtimeTranscription {
  return new RealtimeTranscription({ apiKey: "k", serverURL: `ws://127.0.0.1:${port}` });
}

async function typesWithin(
  stream: AsyncIterable<{ type?: string | undefined }>,
  ms: number,
): Promise<string[]> {
  const types: string[] = [];
  const iterator = stream[Symbol.asyncIterator]();
  const deadline = sleep(ms).then(() => "deadline" as const);
  while (true) {
    const next = await Promise.race([iterator.next(), deadline]);
    if (next === "deadline" || next.done) {
      break;
    }
    types.push(next.value.type ?? "?");
  }
  return types;
}

it("rejects a handshake timeout without an uncaught error", async () => {
  // Accepts TCP but never answers the WebSocket upgrade.
  const sockets: Socket[] = [];
  const silent: TcpServer = createTcpServer((socket) => sockets.push(socket));
  await new Promise<void>((resolve) => silent.listen(0, "127.0.0.1", () => resolve()));

  const error = await client((silent.address() as AddressInfo).port)
    .connect("m", { timeoutMs: 50 })
    .catch((err: unknown) => err);
  await sleep(50);
  sockets.forEach((socket) => socket.destroy());
  silent.close();

  expect(error).toBeInstanceOf(RealtimeTranscriptionException);
  expect((error as Error).message).toBe("Timeout waiting for session creation.");
  expect(uncaught).toEqual([]);
});

it.each([
  ["without session options", {}],
  ["with an audio format", { audioFormat: { encoding: "pcm_s16le", sampleRate: 16000 } as const }],
])("keeps an event that arrives in the same read as session.created (%s)", async (_, options) => {
  const served = await serveFramesInOneWrite(CREATED, LANGUAGE);

  const connection = await client((served.server.address() as AddressInfo).port)
    .connect("m", { timeoutMs: 2000, ...options });
  const types = await typesWithin(connection, 300);
  await shutDown(served, connection);

  expect(types).toEqual(["session.created", "transcription.language"]);
});

it("keeps events that arrive before iteration starts", async () => {
  const served = await serveFramesInOneWrite(CREATED);

  const connection = await client((served.server.address() as AddressInfo).port)
    .connect("m", { timeoutMs: 2000 });
  served.sockets[0]?.write(frame(LANGUAGE));
  await sleep(50);
  const types = await typesWithin(connection, 300);
  await shutDown(served, connection);

  expect(types).toEqual(["session.created", "transcription.language"]);
});
