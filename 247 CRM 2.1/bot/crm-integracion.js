/**
 * EJEMPLO PRÁCTICO - Copiar esto en tu código CRM
 * 
 * Este código intercepta mensajes en WhatsApp Web y automáticamente
 * envía a la API del chatbot y retorna la respuesta
 */

// ==========================================
// 1. IMPORTAR EL CONSUMER DEL BOT
// ==========================================

import { consumirChatbotAPI } from "./bot/consumer.js";

// ==========================================
// 2. FUNCIÓN PARA INTERCEPTAR MENSAJES
// ==========================================

/**
 * Esta función busca en el DOM el contenedor de mensajes
 * y procesa cada mensaje nuevo
 */
function iniciarInterceptorDeMensajes() {
  console.log("%c[CRM] Iniciando interceptor de mensajes", "color: #00a884; font-weight: bold;");

  // Buscar el contenedor de mensajes en WhatsApp Web
  const observador = new MutationObserver(async (mutaciones) => {
    for (const mutacion of mutaciones) {
      for (const node of mutacion.addedNodes) {
        // Si es un elemento con mensaje
        if (node.nodeType === Node.ELEMENT_NODE) {
          const mensaje = extraerMensaje(node);
          
          if (mensaje && mensaje.esNuevo) {
            console.log("%c[CRM] Nuevo mensaje detectado", "color: #00a884;", mensaje);
            
            // ENVIAR AL BOT
            const respuesta = await consumirChatbotAPI({
              text: mensaje.texto,
              from: mensaje.de,
              body: mensaje.texto
            });

            if (respuesta?.success) {
              console.log("%c[CRM] Respuesta del bot recibida", "color: #00a884;", respuesta.respuesta);
              
              // AQUÍ: Insertar la respuesta en WhatsApp
              // await insertarRespuestaEnWhatsApp(respuesta.respuesta);
            }
          }
        }
      }
    }
  });

  // Buscar el área donde aparecen los mensajes
  const areaChat = document.querySelector('[role="application"]') || 
                   document.querySelector('[data-testid="chat-list"]') ||
                   document.body;

  observador.observe(areaChat, {
    childList: true,
    subtree: true,
    characterData: true
  });
}

// ==========================================
// 3. FUNCIÓN PARA EXTRAER MENSAJE DEL DOM
// ==========================================

/**
 * Extrae el texto del mensaje del elemento del DOM
 * 
 * NOTA: Los selectores pueden variar según la versión de WhatsApp Web
 * Ajusta los selectores si es necesario
 */
function extraerMensaje(elemento) {
  // Buscar diferentes tipos de mensajes en WhatsApp Web
  const selectores = {
    texto: [
      '[data-testid="message"] [class*="text"]',
      '.selectable-text',
      '[data-text="true"]',
      '.message-text',
      '[role="textbox"]'
    ],
    remitente: [
      '[data-testid="message"] [class*="sender"]',
      '.message-from',
      '[data-name]'
    ]
  };

  let texto = null;
  for (const selector of selectores.texto) {
    const elemento_texto = elemento.querySelector(selector);
    if (elemento_texto) {
      texto = elemento_texto.textContent?.trim();
      if (texto) break;
    }
  }

  if (!texto) return null; // No es un mensaje válido

  let remitente = "desconocido@c.us";
  for (const selector of selectores.remitente) {
    const elemento_remitente = elemento.querySelector(selector);
    if (elemento_remitente) {
      remitente = elemento_remitente.getAttribute('data-name') || 
                  elemento_remitente.textContent?.trim() || 
                  remitente;
      break;
    }
  }

  return {
    texto,
    de: remitente,
    esNuevo: elemento.querySelector('[data-testid="message"]')?.style.animation?.includes('new'),
    timestamp: new Date()
  };
}

// ==========================================
// 4. FUNCIÓN PARA INSERTAR RESPUESTA
// ==========================================

/**
 * Inserta la respuesta del bot en el campo de mensaje
 * y automáticamente la envía
 */
async function insertarRespuestaEnWhatsApp(textoRespuesta) {
  console.log("%c[CRM] Insertando respuesta en WhatsApp", "color: #00a884;", textoRespuesta);

  // Buscar el campo de entrada de mensajes
  const campoMensaje = document.querySelector('[contenteditable="true"]') ||
                       document.querySelector('[data-testid="compose-box-input"]') ||
                       document.querySelector('.ql-editor');

  if (campoMensaje) {
    // Insertar el texto
    campoMensaje.textContent = textoRespuesta;
    campoMensaje.innerHTML = textoRespuesta;

    // Simular eventos para que WhatsApp detecte el cambio
    campoMensaje.dispatchEvent(new Event('input', { bubbles: true }));
    campoMensaje.dispatchEvent(new Event('change', { bubbles: true }));

    // Buscar el botón de envío
    const btnEnviar = document.querySelector('[data-testid="send"]') ||
                      document.querySelector('[aria-label="Send"]') ||
                      document.querySelector('.send-btn') ||
                      document.querySelector('button[aria-label*="send" i]');

    if (btnEnviar) {
      // Esperar un poco antes de enviar
      await new Promise(r => setTimeout(r, 500));
      btnEnviar.click();
      console.log("%c[CRM] Mensaje enviado automáticamente", "color: #00a884;");
    }
  } else {
    console.error("%c[CRM] No se encontró el campo de mensaje", "color: #ff0000;");
  }
}

// ==========================================
// 5. INICIAR INTERCEPTOR
// ==========================================

// Esperar a que la página esté lista
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', iniciarInterceptorDeMensajes);
} else {
  iniciarInterceptorDeMensajes();
}

// ==========================================
// 6. EXPORTAR FUNCIONES PARA TESTING
// ==========================================

export {
  iniciarInterceptorDeMensajes,
  extraerMensaje,
  insertarRespuestaEnWhatsApp
};

// ==========================================
// 7. LOG DE CONFIRMACIÓN
// ==========================================

console.log("%c✅ CRM Bot Integration Cargado", "color: #00a884; font-size: 14px; font-weight: bold;");
console.log("%c💡 El interceptor está activo - Los mensajes se enviarán al bot automáticamente", "color: #0066ff;");
