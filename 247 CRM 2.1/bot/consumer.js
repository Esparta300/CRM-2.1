/**
 * Bot Consumer - Integración Automática con CRM
 * 
 * Este módulo se carga automáticamente en content/index.js
 * Proporciona función para consumir API y logs visibles en DevTools
 */

import { receiveIncomingMessage } from "./ingreso_dato.js";
import { formatBotResponse } from "./salida_dato.js";

// ==========================================
// INTEGRACIÓN AUTOMÁTICA EN CRM
// ==========================================

/**
 * Se ejecuta automáticamente cuando se reciben mensajes
 */
function iniciarIntegrationBotEnCRM() {
  log("🔧 Iniciando integración automática con CRM...", "");
  
  // Escuchar eventos de mensajes del CRM
  const processarMensajeDeCRM = async (event) => {
    // El CRM puede enviar mensajes via postMessage
    if (event.data && event.data.action === 'crm-mensaje-nuevo') {
      const { text, from, data } = event.data;
      
      if (text && from) {
        log("📨 Evento de CRM recibido", { text, from });
        const resultado = await consumirChatbotAPI({
          text,
          from,
          body: text,
          ...data
        });
        
        // Enviar resultado de vuelta al CRM
        window.postMessage({
          action: 'bot-respuesta',
          resultado
        }, '*');
      }
    }
  };
  
  // Escuchar postMessage desde CRM
  if (typeof window !== 'undefined') {
    window.addEventListener('message', processarMensajeDeCRM);
    log("👂 Escuchador de CRM iniciado", "");
  }
}

// Iniciar automáticamente si hay ventana disponible
if (typeof window !== 'undefined') {
  iniciarIntegrationBotEnCRM();
}

// ==========================================
// LOGS VISIBLES EN CONSOLA
// ==========================================

function log(titulo, datos) {
  console.log(`%c[BOT CONSUMER] ${titulo}`, "color: #00a884; font-weight: bold;", datos || "");
}

function logSuccess(mensaje) {
  console.log(`%c✅ ${mensaje}`, "color: #00a884; font-weight: bold;");
}

function logError(mensaje, error) {
  console.error(`%c❌ ${mensaje}`, "color: #ff0000; font-weight: bold;", error?.message || error);
}

function logAPI(mensaje) {
  console.log(`%c🔗 API: ${mensaje}`, "color: #0066ff; font-weight: bold;");
}

// ==========================================
// FUNCIÓN PRINCIPAL DE CONSUMO
// ==========================================

/**
 * Procesa un mensaje y consume la API del chatbot
 * 
 * ESTA ES LA FUNCIÓN QUE EL CRM DEBE LLAMAR
 * 
 * @param {Object} mensaje - El mensaje interceptado
 * @param {string} mensaje.text - Texto del mensaje
 * @param {string} mensaje.from - De quién es el mensaje
 * @param {string} mensaje.body - Cuerpo del mensaje (variante)
 * @returns {Promise<Object>} Respuesta del chatbot
 */
export async function consumirChatbotAPI(mensaje) {
  log("📥 MENSAJE RECIBIDO", {
    texto: mensaje.text || mensaje.body,
    de: mensaje.from,
    timestamp: new Date().toLocaleTimeString("es-AR")
  });

  try {
    // 1️⃣ ENVIAR A LA API
    logAPI("Enviando a la API del chatbot...");
    
    const resultado = await receiveIncomingMessage(
      {
        text: mensaje.text || mensaje.body,
        from: mensaje.from,
        ...mensaje
      },
      { source: "crm", channel: mensaje.from }
    );

    // 2️⃣ VERIFICAR RESPUESTA
    if (!resultado.success) {
      logError("No se pudo obtener respuesta", resultado.error);
      return null;
    }

    logAPI("✓ API respondió correctamente");

    // 3️⃣ FORMATEAR RESPUESTA
    const respuestaTexto = formatBotResponse(resultado.botResponse);
    
    logSuccess(`Respuesta recibida: "${respuestaTexto}"`);

    log("📤 RESPUESTA PROCESADA", {
      respuesta: respuestaTexto,
      formato: resultado.botResponse?.respuesta ? "respuesta" : 
               resultado.botResponse?.answer ? "answer" : 
               resultado.botResponse?.choices ? "OpenAI" : "otro",
      tiempoTotal: `${Date.now() - new Date(resultado.timestamp).getTime()}ms`
    });

    // 4️⃣ RETORNAR PARA QUE EL CRM LO INSERTE EN WHATSAPP
    return {
      success: true,
      respuesta: respuestaTexto,
      botResponse: resultado.botResponse,
      timestamp: resultado.timestamp
    };


// ==========================================
// VERIFICACIÓN DE FUNCIONAMIENTO
// ==========================================

export function verificarIntegracion() {
  log("🔍 VERIFICANDO INTEGRACIÓN DEL BOT", {
    APIUrl: process.env.BOT_URL || "http://localhost:5000/chat",
    Timeout: process.env.BOT_TIMEOUT || "30000ms",
    Reintentos: process.env.BOT_RETRIES || "3",
    Debug: process.env.BOT_DEBUG === "true" ? "ACTIVADO" : "desactivado"
  });
}

// ==========================================
// PRUEBA RÁPIDA
// ==========================================

export async function testRapido() {
  log("🧪 EJECUTANDO TEST RÁPIDO...", "");
  
  const resultado = await consumirChatbotAPI({
    text: "Hola, ¿funcionas?",
    from: "test@c.us",
    body: "Hola, ¿funcionas?"
  });

  if (resultado?.success) {
    logSuccess("TEST EXITOSO - Bot está consumiendo la API correctamente");
  } else {
    logError("TEST FALLIDO - Verificar configuración");
  }

  return resultado;
}

// ==========================================
// EXPORTAR
// ==========================================

export default {
  consumirChatbotAPI,
  verificarIntegracion,
  testRapido
};

// Log inicial
verificarIntegracion();
logSuccess("Bot Consumer cargado - Listo para consumir API");

// ==========================================
// VERIFICACIÓN DE FUNCIONAMIENTO
// ==========================================

export function verificarIntegracion() {
  log("🔍 VERIFICANDO INTEGRACIÓN DEL BOT", {
    APIUrl: process.env.BOT_URL || "http://localhost:5000/chat",
    Timeout: process.env.BOT_TIMEOUT || "30000ms",
    Reintentos: process.env.BOT_RETRIES || "3",
    Debug: process.env.BOT_DEBUG === "true" ? "ACTIVADO" : "desactivado"
  });
}

// ==========================================
// PRUEBA RÁPIDA
// ==========================================

export async function testRapido() {
  log("🧪 EJECUTANDO TEST RÁPIDO...", "");
  
  const resultado = await consumirChatbotAPI({
    text: "Hola, ¿funcionas?",
    from: "test@c.us",
    body: "Hola, ¿funcionas?"
  });

  if (resultado?.success) {
    logSuccess("TEST EXITOSO - Bot está consumiendo la API correctamente");
  } else {
    logError("TEST FALLIDO - Verificar configuración");
  }

  return resultado;
}

// ==========================================
// EXPORTAR
// ==========================================

export default {
  consumirChatbotAPI,
  verificarIntegracion,
  testRapido
};

// Log inicial
verificarIntegracion();
