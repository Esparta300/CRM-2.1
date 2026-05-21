/**
 * ==========================================
 * TEMPLATE: Cómo Integrar el Bot en el CRM
 * ==========================================
 * 
 * Este archivo muestra cómo el CRM debe:
 * 1. Detectar mensajes nuevos
 * 2. Llamar al bot
 * 3. Insertar la respuesta en WhatsApp
 * 
 * COPIAR Y ADAPTAR ESTO EN TU CÓDIGO DEL CRM
 */

// =========================================
// PASO 1: DETECTAR MENSAJE NUEVO EN WHATSAPP
// =========================================

/**
 * El CRM debe tener un observer o listener que detecte cuando
 * llega un mensaje nuevo en WhatsApp Web
 */
function iniciarDetectorDeMensajes() {
  // Opción A: MutationObserver en el contenedor de mensajes
  const contenedorMensajes = document.querySelector('[data-testid="conversation-panel"]');
  
  if (!contenedorMensajes) return;

  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      // Si se agregó un nuevo elemento de mensaje
      if (mutation.addedNodes.length > 0) {
        mutation.addedNodes.forEach((node) => {
          // Verificar si es un mensaje
          if (node.classList && node.classList.contains('message-in')) {
            const textoMensaje = extraerTextoDelMensaje(node);
            const remitente = extraerRemitenteDeMensaje(node);
            
            if (textoMensaje && remitente) {
              // ¡AQUÍ! Llamar al bot
              procesarMensajeConBot(textoMensaje, remitente);
            }
          }
        });
      }
    });
  });

  observer.observe(contenedorMensajes, {
    childList: true,
    subtree: true,
    characterData: true
  });

  console.log('[CRM] Detector de mensajes iniciado ✅');
}

// =========================================
// PASO 2: EXTRAER INFORMACIÓN DEL MENSAJE
// =========================================

/**
 * Extraer el texto del elemento del mensaje
 */
function extraerTextoDelMensaje(elemento) {
  // Buscar el elemento que contiene el texto
  const contenedorTexto = elemento.querySelector('[data-testid="bubble-main"]');
  if (contenedorTexto) {
    return contenedorTexto.textContent.trim();
  }
  return null;
}

/**
 * Extraer el remitente (numero/ID del usuario)
 */
function extraerRemitenteDeMensaje(elemento) {
  // Obtener del header del chat o del payload del mensaje
  const header = document.querySelector('[data-testid="conversation-header-display-name"]');
  if (header) {
    // Aquí falta el número, necesitarías otro método
    // Alternativa: Usar la API de WhatsApp Web
    return header.textContent; // Esto probablemente no sea correcto
  }
  return null;
}

// =========================================
// PASO 3: LLAMAR AL BOT CON EL MENSAJE
// =========================================

/**
 * ESTA ES LA INTEGRACIÓN CLAVE
 * 
 * Se comunica con el bot via window.postMessage
 */
async function procesarMensajeConBot(texto, remitente) {
  console.log('[CRM] Mensaje nuevo detectado:', { texto, remitente });

  // Verificar que el bot está cargado
  if (!window.__botConsumer?.consumirChatbotAPI) {
    console.error('[CRM] Bot no está cargado');
    return;
  }

  try {
    // LLAMAR DIRECTAMENTE AL BOT (más simple)
    const resultado = await window.__botConsumer.consumirChatbotAPI({
      text: texto,
      from: remitente,
      body: texto // algunas funciones buscan 'body'
    });

    if (resultado?.success) {
      // Insertar la respuesta en WhatsApp
      await insertarRespuestaEnWhatsApp(resultado.respuesta);
      console.log('[CRM] Respuesta insertada ✅');
    } else {
      console.warn('[CRM] Bot no pudo procesar:', resultado?.error);
    }
  } catch (error) {
    console.error('[CRM] Error al llamar bot:', error);
  }
}

// =========================================
// PASO 4: INSERTAR RESPUESTA EN WHATSAPP
// =========================================

/**
 * Una vez el bot procesa y devuelve la respuesta,
 * el CRM debe insertarla en WhatsApp Web
 */
async function insertarRespuestaEnWhatsApp(textoRespuesta) {
  // 1. Encontrar el input de texto
  const inputTexto = document.querySelector('[data-testid="message-input"]');
  
  if (!inputTexto) {
    console.error('[CRM] No se encontró input de WhatsApp');
    return false;
  }

  // 2. Insertar el texto
  inputTexto.textContent = textoRespuesta;
  
  // Disparar evento de cambio para que WhatsApp lo registre
  inputTexto.dispatchEvent(new Event('input', { bubbles: true }));
  inputTexto.dispatchEvent(new Event('change', { bubbles: true }));

  // 3. Presionar Enter para enviar
  const enterEvent = new KeyboardEvent('keydown', {
    key: 'Enter',
    code: 'Enter',
    keyCode: 13,
    which: 13,
    bubbles: true,
    cancelable: true
  });
  
  inputTexto.dispatchEvent(enterEvent);
  console.log('[CRM] Respuesta enviada:', textoRespuesta);
  
  return true;
}

// =========================================
// PASO 5: INICIALIZAR TODO
// =========================================

/**
 * Llamar esto cuando el CRM carga
 */
function iniciarCRMConBot() {
  console.log('[CRM] Iniciando CRM con Bot integrado...');
  
  // Esperar a que WhatsApp cargue
  const esperar = setInterval(() => {
    const conversationPanel = document.querySelector('[data-testid="conversation-panel"]');
    
    if (conversationPanel) {
      clearInterval(esperar);
      
      // El bot ya está cargado en content/index.js
      console.log('[CRM] ✅ Bot y WhatsApp listos');
      
      // Iniciar detector de mensajes
      iniciarDetectorDeMensajes();
    }
  }, 1000);
  
  // Timeout de seguridad: 10 segundos
  setTimeout(() => clearInterval(esperar), 10000);
}

// ==========================================
// ALTERNATIVA: Usar postMessage (opcional)
// ==========================================

/**
 * Si prefieres comunicación vía postMessage en lugar de
 * llamada directa, puedes hacer esto:
 */
async function procesarMensajeConBotViaPostMessage(texto, remitente) {
  return new Promise((resolve) => {
    // Enviar evento al bot
    window.postMessage({
      action: 'crm-mensaje-nuevo',
      text: texto,
      from: remitente
    }, '*');

    // Escuchar respuesta del bot
    const handler = (event) => {
      if (event.data.action === 'bot-respuesta') {
        window.removeEventListener('message', handler);
        resolve(event.data.resultado);
      }
    };

    window.addEventListener('message', handler);

    // Timeout: esperar máximo 35 segundos
    setTimeout(() => {
      window.removeEventListener('message', handler);
      resolve({ success: false, error: 'Timeout' });
    }, 35000);
  });
}

// ==========================================
// EXPORTAR FUNCIONES (si es módulo)
// ==========================================

// Si este archivo es un módulo ES6:
// export {
//   iniciarCRMConBot,
//   iniciarDetectorDeMensajes,
//   procesarMensajeConBot,
//   insertarRespuestaEnWhatsApp
// };

// Si es script global:
window.crm = {
  iniciar: iniciarCRMConBot,
  detectarMensajes: iniciarDetectorDeMensajes,
  procesarConBot: procesarMensajeConBot,
  insertarRespuesta: insertarRespuestaEnWhatsApp
};

// ==========================================
// INSTRUCCIONES FINALES
// ==========================================

/*
CÓMO USAR ESTE TEMPLATE:

1. Copia este contenido en tu código del CRM
2. Adaptalo según la estructura REAL de tu CRM
3. Ajusta los selectores CSS (.querySelector) según WhatsApp Web
4. Llama a window.crm.iniciar() cuando el CRM esté listo
5. Abre DevTools y verifica los logs [CRM] y [BOT CONSUMER]

ESPERADO EN DEVTOOLS:
[CRM] Iniciando CRM con Bot integrado...
[CRM] ✅ Bot y WhatsApp listos
[CRM] Detector de mensajes iniciado ✅
[CRM] Mensaje nuevo detectado: {texto: "...", remitente: "..."}
[BOT CONSUMER] 📥 MENSAJE RECIBIDO
[BOT CONSUMER] 🔗 API: Enviando a la API...
✅ Respuesta recibida: "..."
[CRM] Respuesta insertada ✅

Si ves esto, ¡el bot está consumiendo la API automáticamente!
*/
