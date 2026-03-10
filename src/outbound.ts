import type { ChannelOutboundAdapter } from "openclaw/plugin-sdk/matrix";
import { sendMessageMatrix, sendPollMatrix, type MatrixMentions } from "./matrix/send.js";
import { getMatrixRuntime } from "./runtime.js";

// Regex to match Matrix user IDs in text: @username:domain
const MATRIX_USER_ID_REGEX = /@[a-zA-Z0-9._=+/\-]+:[a-zA-Z0-9.-]+(?::\d+)?/g;

function extractMentionsFromText(text: string): string[] {
  MATRIX_USER_ID_REGEX.lastIndex = 0;
  const matches = text.match(MATRIX_USER_ID_REGEX);
  return matches ? [...new Set(matches)] : [];
}

function buildMentionsFromText(text: string): MatrixMentions | undefined {
  const userIds = extractMentionsFromText(text);
  if (userIds.length === 0) return undefined;
  return { user_ids: userIds };
}

export const matrixOutbound: ChannelOutboundAdapter = {
  deliveryMode: "direct",
  chunker: (text, limit) => getMatrixRuntime().channel.text.chunkMarkdownText(text, limit),
  chunkerMode: "markdown",
  textChunkLimit: 4000,
  sendText: async ({ cfg, to, text, deps, replyToId, threadId, accountId }) => {
    const send = deps?.sendMatrix ?? sendMessageMatrix;
    const resolvedThreadId =
      threadId !== undefined && threadId !== null ? String(threadId) : undefined;
    const mentions = buildMentionsFromText(text);
    const result = await send(to, text, {
      cfg,
      replyToId: replyToId ?? undefined,
      threadId: resolvedThreadId,
      accountId: accountId ?? undefined,
      mentions,
    });
    return {
      channel: "matrix",
      messageId: result.messageId,
      roomId: result.roomId,
    };
  },
  sendMedia: async ({ cfg, to, text, mediaUrl, deps, replyToId, threadId, accountId }) => {
    const send = deps?.sendMatrix ?? sendMessageMatrix;
    const resolvedThreadId =
      threadId !== undefined && threadId !== null ? String(threadId) : undefined;
    const mentions = text ? buildMentionsFromText(text) : undefined;
    const result = await send(to, text, {
      cfg,
      mediaUrl,
      replyToId: replyToId ?? undefined,
      threadId: resolvedThreadId,
      accountId: accountId ?? undefined,
      mentions,
    });
    return {
      channel: "matrix",
      messageId: result.messageId,
      roomId: result.roomId,
    };
  },
  sendPoll: async ({ cfg, to, poll, threadId, accountId }) => {
    const resolvedThreadId =
      threadId !== undefined && threadId !== null ? String(threadId) : undefined;
    const result = await sendPollMatrix(to, poll, {
      cfg,
      threadId: resolvedThreadId,
      accountId: accountId ?? undefined,
    });
    return {
      channel: "matrix",
      messageId: result.eventId,
      roomId: result.roomId,
      pollId: result.eventId,
    };
  },
};
