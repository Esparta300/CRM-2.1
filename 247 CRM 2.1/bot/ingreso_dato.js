import { sendQuestion } from "./bot.js";

const textKeys = ["body", "text", "message", "question", "prompt", "query", "input", "content"];

function extractText(payload) {
  if (!payload) return "";
  if (typeof payload === "string") return payload.trim();

  for (const key of textKeys) {
    const value = payload[key];
    if (typeof value === "string" && value.trim()) {
      return value.trim();
    }
  }

  if (payload?.choices?.[0]?.message?.content) {
    return String(payload.choices[0].message.content).trim();
  }

  if (typeof payload.toString === "function") {
    const value = payload.toString();
    if (typeof value === "string" && value.trim() && value !== "[object Object]") {
      return value.trim();
    }
  }

  return "";
}

function logError(message, error) {
  console.error(`[CHAT BOT ERROR] ${message}`, error?.message || error);
}

export async function receiveIncomingMessage(payload, metadata = {}) {
  const text = extractText(payload);
  if (!text) {
    throw new Error("No text found in incoming message payload");
  }

  try {
    const botResponse = await sendQuestion(text);
    return {
      originalPayload: payload,
      metadata,
      text,
      botResponse,
      success: true,
      timestamp: new Date().toISOString(),
    };
  } catch (error) {
    logError("No se pudo obtener respuesta del chatbot", error);
    return {
      originalPayload: payload,
      metadata,
      text,
      botResponse: null,
      success: false,
      error: error.message,
      timestamp: new Date().toISOString(),
    };
  }
}
