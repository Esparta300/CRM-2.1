# 🤖 Bot Module - Uso desde el CRM

## 📋 Descripción

Los archivos en la carpeta `bot/` son módulos puros que se encargan **SOLO** de:
1. **bot.js** - Comunicación con la API del chatbot
2. **ingreso_dato.js** - Procesamiento de mensajes entrantes
3. **salida_dato.js** - Formateo de respuestas
4. **consumer.js** - Integración lista con logs claros ⭐ USAR ESTE

**El CRM es responsable de:**
- Interceptar mensajes en WhatsApp
- Extraer el texto
- Llamar a `consumirChatbotAPI(mensaje)`
- Insertar la respuesta en WhatsApp

---

## ✨ MANERA RECOMENDADA: Usar consumer.js

Este archivo proporciona **logs visibles** para verificar que se consume la API:

```javascript
import { consumirChatbotAPI } from "./bot/consumer.js";

// Cuando interceptes un mensaje en WhatsApp:
const resultado = await consumirChatbotAPI({
  text: "Hola, ¿cómo estás?",
  from: "5491234567890@c.us"
});

if (resultado?.success) {
  console.log("Respuesta:", resultado.respuesta);
  // Aquí insertas en WhatsApp
  await insertarEnWhatsApp(resultado.respuesta);
} else {
  console.log("Error:", resultado?.error);
}
```

## 📊 Logs que verás en DevTools

Con `consumer.js` obtendrás logs como estos:

```
[BOT CONSUMER] 📥 MENSAJE RECIBIDO {texto: "Hola", de: "5491234567890@c.us"}
[BOT CONSUMER] 🔗 API: Enviando a la API del chatbot...
[BOT CONSUMER] 🔗 API: ✓ API respondió correctamente
[BOT CONSUMER] ✅ Respuesta recibida: "Hola, estoy bien"
[BOT CONSUMER] 📤 RESPUESTA PROCESADA {respuesta: "...", tiempoTotal: "234ms"}
```

Así CONFIRMAS que:
- ✅ Se interceptó el mensaje
- ✅ Se envió a la API
- ✅ Se recibió respuesta
- ✅ Se formateó correctamente

---

## 🔄 Flujo Completo

```
CRM intercepta mensaje
    ↓
CRM llama: consumirChatbotAPI(mensaje)
    ↓
Bot envía a API (con reintentos + timeout)
    ↓
API responde
    ↓
Bot formatea respuesta
    ↓
CRM recibe resultado
    ↓
CRM inserta en WhatsApp
```

---

## 💻 Ejemplo de Integración en el CRM

```javascript
import { consumirChatbotAPI, testRapido } from "./bot/consumer.js";

// 1. VERIFICAR QUE TODO FUNCIONA
testRapido();

// 2. CUANDO INTERCEPTES UN MENSAJE
async function procesarMensajeDeCRM(messageElement) {
  // Tu código para extraer el mensaje
  const texto = extraerTexto(messageElement);
  const sender = extraerRemitente(messageElement);

  // Consumir API del bot
  const resultado = await consumirChatbotAPI({
    text: texto,
    from: sender,
    body: texto // para compatibilidad
  });

  if (resultado?.success) {
    // Insertar respuesta en WhatsApp
    await insertarRespuestaEnWhatsApp(resultado.respuesta);
  }
}
```

---

## ⚙️ Configuración

Crear `.env` en la raíz:

```env
BOT_URL=http://localhost:5000/chat
BOT_TIMEOUT=30000
BOT_RETRIES=3
BOT_DEBUG=false
```

---

## 🧪 Testing

### Test Rápido desde DevTools

```javascript
// En DevTools Console de WhatsApp:
import { testRapido } from "/bot/consumer.js";
await testRapido();
```

Verás logs confirmando:
- Conexión a API
- Respuesta recibida
- Tiempo total

### Test Manual

```javascript
import { consumirChatbotAPI } from "./bot/consumer.js";

const resultado = await consumirChatbotAPI({
  text: "Hola, ¿funcionas?",
  from: "test@c.us"
});

console.log(resultado);
```

---

## ✅ Cómo confirmar que consume la API

1. **Abre DevTools** en WhatsApp (F12)
2. **Envía un mensaje** normal en WhatsApp
3. **Mira la Consola** (Console tab)
4. **Deberías ver logs como:**
   - `[BOT CONSUMER] 📥 MENSAJE RECIBIDO`
   - `[BOT CONSUMER] 🔗 API: Enviando a la API del chatbot...`
   - `[BOT CONSUMER] ✅ Respuesta recibida:`

Si ves estos logs, **¡FUNCIONA!**

Si NO ves logs, significa:
- El CRM aún no está llamando a `consumirChatbotAPI()`
- Necesitas integrar la función en tu código de interceptación

---

## 📞 Métodos Disponibles

### `consumirChatbotAPI(mensaje)`

Procesa un mensaje y devuelve la respuesta del bot.

**Entrada:**
```javascript
{
  text: "Hola",           // Texto del mensaje
  from: "5491234567890",  // De quién viene
  body: "Hola"            // Variante
}
```

**Salida:**
```javascript
{
  success: true,                    // ✓ o ✗
  respuesta: "Hola, estoy bien",   // Texto formateado
  botResponse: { ... },             // Respuesta completa de API
  timestamp: "2026-05-20..."        // Cuándo se procesó
}
```

### `verificarIntegracion()`

Muestra en consola la configuración actual.

```javascript
verificarIntegracion();
// Logs: URL de API, timeout, reintentos, etc.
```

### `testRapido()`

Prueba rápida para confirmar que todo funciona.

```javascript
const resultado = await testRapido();
// Si success === true, ¡el bot funciona!
```

---

## 🐛 Troubleshooting

### No veo logs en DevTools

**Problema:** El CRM no está llamando `consumirChatbotAPI()`

**Solución:** 
1. Verifica que importaste el módulo correcto
2. Llama la función cuando interceptes mensajes
3. Revisa dónde están los mensajes en tu código

### Error: "API no responde"

**Problema:** La API del chatbot no está corriendo

**Solución:**
1. Verifica que corre en `http://localhost:5000/chat`
2. Aumenta `BOT_TIMEOUT` en `.env`
3. Activa `BOT_DEBUG=true` para ver detalles

### Respuesta vacía

**Problema:** API devuelve respuesta en formato no soportado

**Solución:**
1. Mira el `botResponse` completo en los logs
2. Agrega el nuevo formato en `salida_dato.js`

---

**Última actualización**: 20 de mayo de 2026  
**Versión**: 1.0.0

---

## 💻 Código de Uso desde el CRM

### Opción 1: Importar y usar directamente

```javascript
import { receiveIncomingMessage } from "./bot/ingreso_dato.js";

// Cuando interceptes un mensaje en WhatsApp
const mensaje = {
  from: "5491234567890@c.us",
  text: "Hola, ¿cómo estás?",
  body: "Hola, ¿cómo estás?" // Agrega la variante que tengas
};

try {
  const resultado = await receiveIncomingMessage(mensaje);
  
  if (resultado.success) {
    // resultado.botResponse contiene la respuesta
    console.log("Respuesta:", resultado.botResponse);
    
    // Ahora insertas en WhatsApp con tu lógica existente
    // tuFuncionDeInsertarMensaje(resultado.botResponse);
  } else {
    console.error("Error:", resultado.error);
  }
} catch (error) {
  console.error("Error procesando:", error);
}
```

### Opción 2: Usar salida_dato.js para formatear

```javascript
import { formatBotResponse, sendOutgoingMessage } from "./bot/salida_dato.js";

// Después de obtener la respuesta del bot
const respuestaAPI = {
  respuesta: "Hola, estoy bien gracias"
  // Soporta múltiples formatos: answer, message, text, content, response, reply
};

// Extraer el texto
const textoFormateado = formatBotResponse(respuestaAPI);

// Usar para insertar en WhatsApp
await tuFuncionDeInsertarEnWhatsApp(textoFormateado);
```

---

## ⚙️ Configuración

### Variables de Entorno

Crear archivo `.env` en la raíz:

```env
BOT_URL=http://localhost:5000/chat
BOT_TIMEOUT=30000
BOT_RETRIES=3
BOT_DEBUG=false
```

### Activar Debug

```bash
BOT_DEBUG=true node tu-archivo.js
```

---

## 📊 Estructura de Respuestas

La API puede retornar cualquiera de estos formatos:

```javascript
// Formato 1: Simple
{ "respuesta": "Hola" }

// Formato 2: OpenAI
{ "choices": [{ "message": { "content": "Hola" } }] }

// Formato 3: Otros
{ "answer": "Hola" }
{ "message": "Hola" }
{ "text": "Hola" }
{ "content": "Hola" }
{ "response": "Hola" }
{ "reply": "Hola" }
```

El bot extrae automáticamente el texto de cualquiera.

---

## 🧪 Testing

### Test del bot

```bash
BOT_DEBUG=true node bot/bot.js "Hola"
```

### Test de integración (desde tu código CRM)

```javascript
import { receiveIncomingMessage } from "./bot/ingreso_dato.js";

const test = await receiveIncomingMessage({
  text: "Hola, ¿funcionas?"
});

console.log(test);
```

---

## ❌ Errores Comunes

### Error: "API no responde"

```
La API del chatbot no está en http://localhost:5000/chat

Soluciones:
1. Verificar que la API esté corriendo
2. Ajustar BOT_URL en .env
3. Ver logs con BOT_DEBUG=true
```

### Error: "Timeout después de 30000ms"

```
La API tarda mucho tiempo

Soluciones:
1. Aumentar BOT_TIMEOUT en .env
2. Mejorar la API del chatbot
3. Usar BOT_DEBUG=true para ver dónde se tarda
```

### Error: "Respuesta vacía"

```
El bot no pudo formatear la respuesta

Soluciones:
1. Verificar que la API devuelve JSON válido
2. Ver formato en BOT_DEBUG=true
3. Agregar nuevo formato en salida_dato.js → formatBotResponse()
```

---

## 🔌 Integración Completa (Ejemplo)

```javascript
// En tu código CRM que intercepta mensajes
import { receiveIncomingMessage } from "./bot/ingreso_dato.js";

async function procesarMensajeDeCRM(messageElement) {
  // 1. Extraer el mensaje de WhatsApp (tu lógica)
  const texto = extraerTextoDelDOM(messageElement);
  const sender = extraerRemitente(messageElement);

  // 2. Procesar con el bot
  try {
    const resultado = await receiveIncomingMessage({
      from: sender,
      text: texto,
      body: texto // variante
    });

    if (resultado.success) {
      // 3. Obtener la respuesta
      const respuesta = resultado.botResponse;
      
      // 4. Formatear (opcional, ya lo hace receiveIncomingMessage)
      console.log("Respuesta:", respuesta);
      
      // 5. Insertar en WhatsApp (tu lógica)
      await insertarRespuestaEnWhatsApp(respuesta);
      
    } else {
      console.error("Bot error:", resultado.error);
      await insertarRespuestaEnWhatsApp(
        "Lo siento, hubo un error procesando tu mensaje"
      );
    }
  } catch (error) {
    console.error("Error:", error);
  }
}

// Usar donde interceptas mensajes
document.addEventListener("... tu evento de mensaje ...", (e) => {
  procesarMensajeDeCRM(e.target);
});
```

---

## 📚 API del Bot

### `receiveIncomingMessage(payload, metadata)`

Procesa un mensaje entrante.

**Parámetros:**
- `payload` (Object) - Mensaje con propiedades: text, body, message, etc.
- `metadata` (Object, opcional) - Datos adicionales

**Retorna:**
```javascript
{
  success: boolean,      // ✓ o ✗
  text: string,          // Texto extraído
  botResponse: any,      // Respuesta de la API
  error: string,         // Si hay error
  timestamp: string      // Cuándo se procesó
}
```

### `formatBotResponse(botResponse)`

Extrae el texto de cualquier formato de respuesta.

**Parámetros:**
- `botResponse` (any) - Respuesta de la API

**Retorna:**
- `string` - Texto formateado

### `sendQuestion(question, attempt)`

Envía pregunta a la API (interno).

**Características:**
- Reintentos automáticos (hasta 3)
- Timeout configurable
- Backoff exponencial

---

## ✨ Lo que el Bot Hace

✅ Reintentos automáticos (3 intentos)  
✅ Timeout configurable (30s default)  
✅ Múltiples formatos de respuesta  
✅ Logging en debug  
✅ Manejo robusto de errores  
✅ Metadata y timestamps  

---

**Última actualización**: 20 de mayo de 2026  
**Versión**: 1.0.0 (Solo módulos core del bot)
