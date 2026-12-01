import { afterEach, beforeEach, expect, test, vi } from "vitest";

import type { AudioSessionCreateResponse } from "../../../src/models/components/index.js";

const livekit = vi.hoisted(() => ({
  createLocalAudioTrack: vi.fn(),
  publishTrack: vi.fn(),
  connect: vi.fn(),
}));

vi.mock("livekit-client", async (importOriginal) => {
  const actual = await importOriginal<typeof import("livekit-client")>();
  class FakeRoom {
    remoteParticipants = new Map();
    localParticipant = {
      registerRpcMethod: () => {},
      publishTrack: livekit.publishTrack,
    };
    on() {}
    off() {}
    connect = livekit.connect;
    async disconnect() {}
  }
  return {
    ...actual,
    Room: FakeRoom,
    createLocalAudioTrack: livekit.createLocalAudioTrack,
  };
});

const { BrowserTransport } =
  await import("../../../src/extra/voice-agents/transport/browser.js");

const session: AudioSessionCreateResponse = {
  id: "session-1",
  participantToken: "token",
  serverUrl: "wss://media.example",
  createdAt: new Date(0),
  expiresAt: new Date(60_000),
};

function deferred<T>() {
  let resolve!: (value: T) => void;
  const promise = new Promise<T>((r) => {
    resolve = r;
  });
  return { promise, resolve };
}

function fakeTrack() {
  return { stop: vi.fn(), mediaStreamTrack: { id: "mic" } };
}

beforeEach(() => {
  livekit.connect.mockResolvedValue(undefined);
  livekit.publishTrack.mockResolvedValue(undefined);
});

afterEach(() => {
  vi.resetAllMocks();
});

test("a microphone acquired after close is stopped and never published", async () => {
  const track = fakeTrack();
  const acquired = deferred<typeof track>();
  livekit.createLocalAudioTrack.mockReturnValue(acquired.promise);
  const emit = vi.fn(async () => {});
  const transport = new BrowserTransport(session, { emit });

  const starting = transport.start();
  await vi.waitFor(() =>
    expect(livekit.createLocalAudioTrack).toHaveBeenCalled(),
  );
  await transport.close();
  acquired.resolve(track);
  await starting;

  expect(track.stop).toHaveBeenCalledOnce();
  expect(livekit.publishTrack).not.toHaveBeenCalled();
  expect(emit).not.toHaveBeenCalledWith("audio_track", expect.anything());
});

test("close while the microphone is published stops it without failing start", async () => {
  const track = fakeTrack();
  livekit.createLocalAudioTrack.mockResolvedValue(track);
  const published = deferred<void>();
  livekit.publishTrack.mockReturnValue(published.promise);
  const emit = vi.fn(async () => {});
  const transport = new BrowserTransport(session, { emit });

  const starting = transport.start();
  await vi.waitFor(() => expect(livekit.publishTrack).toHaveBeenCalled());
  await transport.close();
  published.resolve();
  await starting;

  expect(track.stop).toHaveBeenCalledOnce();
  expect(emit).not.toHaveBeenCalledWith("audio_track", expect.anything());
});

test("close while the room connects never opens the microphone", async () => {
  const connected = deferred<void>();
  livekit.connect.mockReturnValue(connected.promise);
  const transport = new BrowserTransport(session, { emit: async () => {} });

  const starting = transport.start();
  await transport.close();
  connected.resolve();
  await starting;

  expect(livekit.createLocalAudioTrack).not.toHaveBeenCalled();
});

test("an open session publishes the microphone and announces it", async () => {
  const track = fakeTrack();
  livekit.createLocalAudioTrack.mockResolvedValue(track);
  const emit = vi.fn(async () => {});
  const transport = new BrowserTransport(session, { emit });

  await transport.start();

  expect(livekit.publishTrack).toHaveBeenCalledWith(track.mediaStreamTrack, {
    source: "microphone",
  });
  expect(emit).toHaveBeenCalledWith("audio_track", {
    track: track.mediaStreamTrack,
    source: "local",
  });
  expect(track.stop).not.toHaveBeenCalled();
});
