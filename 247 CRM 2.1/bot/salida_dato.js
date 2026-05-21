function formatBotResponse(botResponse) {
  if (typeof botResponse === "string") {
    return botResponse.trim();
  }

  if (!botResponse) {
    return "";
  }

  if (Array.isArray(botResponse)) {
    return botResponse.map(formatBotResponse).filter(Boolean).join(" ");
  }

  if (typeof botResponse === "object") {
    // OpenAI format
    if (botResponse?.choices?.[0]?.message?.content) {
      return String(botResponse.choices[0].message.content).trim();
    }
    // Common response fields
    if (typeof botResponse.answer === "string" && botResponse.answer.trim()) {
      return botResponse.answer.trim();
    }
    if (typeof botResponse.respuesta === "string" && botResponse.respuesta.trim()) {
      return botResponse.respuesta.trim();
    }
    if (typeof botResponse.message === "string" && botResponse.message.trim()) {
      return botResponse.message.trim();
    }
    if (typeof botResponse.text === "string" && botResponse.text.trim()) {
      return botResponse.text.trim();
    }
    if (typeof botResponse.content === "string" && botResponse.content.trim()) {
      return botResponse.content.trim();
    }
    if (typeof botResponse.response === "string" && botResponse.response.trim()) {
      return botResponse.response.trim();
    }
    if (typeof botResponse.reply === "string" && botResponse.reply.trim()) {
      return botResponse.reply.trim();
    }
  }

  try {
    return JSON.stringify(botResponse);
  } catch (error) {
    return String(botResponse);
  }
}

export function buildOutgoingMessage(botResponse, options = {}) {
  const { to = null, from = null, originalPayload = null, metadata = {} } = options;
  const text = formatBotResponse(botResponse);

  return {
    type: "bot_response",
    text,
    botResponse,
    to,
    from,
    originalPayload,
    metadata,
    timestamp: new Date().toISOString(),
  };
}

export async function sendOutgoingMessage(botResponse, sendFn, options = {}) {
  const payload = buildOutgoingMessage(botResponse, options);
  
  if (typeof sendFn === "function") {
    try {
      await sendFn(payload);
      console.log("[BOT] Mensaje enviado correctamente", { timestamp: payload.timestamp });
    } catch (error) {
      console.error("[BOT] Error al enviar mensaje:", error.message);
      throw error;
    }
  } else {
    console.warn("[BOT] sendFn no es una función válida");
  }
  
  return payload;
}
