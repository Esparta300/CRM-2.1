#!/usr/bin/env node
import readline from "node:readline/promises";
import process from "node:process";
import { fileURLToPath } from "node:url";

const defaultUrl = process.env.BOT_URL ?? "http://localhost:5000/chat";
const maxRetries = parseInt(process.env.BOT_RETRIES ?? "3");
const requestTimeout = parseInt(process.env.BOT_TIMEOUT ?? "30000");
const args = process.argv.slice(2);

function printUsage() {
  console.log("Uso: node bot.js [pregunta]");
  console.log("Ejemplo: node bot.js \"Hola, ¿puedes presentarte?\"");
  console.log("También puedes ejecutar sin argumento y escribir la pregunta en pantalla.");
  console.log("Configura el servidor con BOT_URL si usas otra URL de backend.");
  console.log("Variables de entorno:");
  console.log("  BOT_URL: URL del servidor (default: http://localhost:5000/chat)");
  console.log("  BOT_RETRIES: Número de reintentos (default: 3)");
  console.log("  BOT_TIMEOUT: Timeout en ms (default: 30000)");
}

function logDebug(message, data = null) {
  if (process.env.BOT_DEBUG === "true") {
    console.log(`[DEBUG] ${message}`, data ? JSON.stringify(data) : "");
  }
}

async function sendQuestion(question, attempt = 1) {
  logDebug(`Enviando pregunta (intento ${attempt}/${maxRetries})`, { question, url: defaultUrl });

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), requestTimeout);

    const response = await fetch(defaultUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ pregunta: question }),
      signal: controller.signal,
    });

    clearTimeout(timeout);

    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      throw new Error(`HTTP ${response.status}: ${data.error ?? JSON.stringify(data)}`);
    }

    const data = await response.json();
    logDebug("Respuesta recibida", data);
    return data;
  } catch (error) {
    logDebug(`Error en intento ${attempt}`, { error: error.message });

    if (error.name === "AbortError") {
      throw new Error(`Timeout después de ${requestTimeout}ms`);
    }

    if (attempt < maxRetries && error.message.includes("Failed to fetch")) {
      const delay = Math.min(1000 * Math.pow(2, attempt - 1), 10000);
      console.warn(`Reintentando en ${delay}ms...`);
      await new Promise((resolve) => setTimeout(resolve, delay));
      return sendQuestion(question, attempt + 1);
    }

    throw error;
  }
}

export async function getBotResponse(question) {
  return sendQuestion(question);
}

async function main() {
  let question = args.join(" ").trim();

  if (question === "" || question === "-h" || question === "--help") {
    if (question === "" && args.length === 0) {
      const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
      question = await rl.question("Escribe tu pregunta: ");
      rl.close();
    } else {
      printUsage();
      process.exit(0);
    }
  }

  if (!question) {
    console.error("La pregunta no puede estar vacía.");
    printUsage();
    process.exit(1);
  }

  try {
    logDebug("Iniciando envío de pregunta");
    console.log(`Conectando a ${defaultUrl}...`);
    const result = await sendQuestion(question);
    console.log("\n✓ Respuesta recibida:");
    console.log(JSON.stringify(result, null, 2));
  } catch (error) {
    console.error("\n✗ Error al consultar el bot:", error.message);
    process.exit(1);
  }
}

const currentFile = fileURLToPath(import.meta.url);
if (process.argv[1] === currentFile) {
  main().catch((error) => {
    console.error("Error inesperado:", error);
    process.exit(1);
  });
}

export { sendQuestion, printUsage };
