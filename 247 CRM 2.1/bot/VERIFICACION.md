# ✅ VERIFICACIÓN: Bot Consume API

> **OBJETIVO PRINCIPAL:** Confirmar que el bot está consumiendo la API del chatbot correctamente

---

## 🎯 OPCIÓN 1: Test HTML (Más Fácil)

### Paso 1: Abrir el archivo de prueba

Abre en tu navegador:
```
file:///d:/prueva/git.05/CRM-2.1/247 CRM 2.1/bot/test.html
```

### Paso 2: Configura la URL de tu API

En la página, hay un campo de configuración que muestra:
```
URL: http://localhost:5000/chat
```

Si tu API está en otra URL, abre DevTools (F12) y ejecuta:
```javascript
localStorage.setItem('BOT_URL', 'http://tu-api.com:5000/chat');
location.reload();
```

### Paso 3: Envía un mensaje

1. Escribe un mensaje en el campo de texto
2. Click en "📤 Enviar al Bot"
3. **Verás en tiempo real los logs:**

```
✅ Funciona! El bot consumió la API correctamente
```

**Si ves esto = ¡EL BOT FUNCIONA!**

---

## 🎯 OPCIÓN 2: Test desde DevTools (Para CRM integrado)

### Paso 1: Abre WhatsApp Web

Ingresa a https://web.whatsapp.com

### Paso 2: Abre DevTools

Presiona `F12` y ve a la pestaña **Console**

### Paso 3: Importa el módulo consumer

```javascript
import { consumirChatbotAPI, testRapido } from './bot/consumer.js';
```

### Paso 4: Ejecuta el test rápido

```javascript
await testRapido();
```

**Verás logs como:**

```
[BOT CONSUMER] 🔍 VERIFICANDO INTEGRACIÓN DEL BOT {APIUrl: "http://localhost:5000/chat", Timeout: "30000ms", Reintentos: "3", Debug: "desactivado"}
[BOT CONSUMER] 🧪 EJECUTANDO TEST RÁPIDO...
[BOT CONSUMER] 📥 MENSAJE RECIBIDO {texto: "Hola, ¿funcionas?", de: "test@c.us"}
[BOT CONSUMER] 🔗 API: Enviando a la API del chatbot...
[BOT CONSUMER] 🔗 API: ✓ API respondió correctamente
[BOT CONSUMER] ✅ Respuesta recibida: "Hola, estoy bien"
[BOT CONSUMER] 📤 RESPUESTA PROCESADA {respuesta: "Hola, estoy bien", ...}
```

**Si ves logs de API = ¡FUNCIONA!**

---

## 🎯 OPCIÓN 3: Test Manual desde DevTools

```javascript
import { consumirChatbotAPI } from './bot/consumer.js';

const resultado = await consumirChatbotAPI({
  text: "¿Hola, cómo estás?",
  from: "5491234567890@c.us"
});

console.log(resultado);
// Deberías ver:
// {
//   success: true,
//   respuesta: "Texto de respuesta del bot",
//   botResponse: { ...datos completos de API... },
//   timestamp: "2026-05-20T..."
// }
```

---

## ✅ Qué significa que FUNCIONA

Si ves **CUALQUIERA** de estos indicadores:

1. ✅ Status verde: "✅ ¡Funciona! El bot consumió la API correctamente"
2. ✅ Logs con: `[BOT CONSUMER] 🔗 API: ✓ API respondió correctamente`
3. ✅ `resultado.success === true`
4. ✅ Ver tiempo en ms en los logs (ej: "tiempoTotal: 234ms")

---

## ❌ Qué significa que NO FUNCIONA

Si ves:

1. ❌ "❌ Error: fetch failed" → La API no está corriendo
2. ❌ "❌ TypeError: fetch is not defined" → No está en un navegador
3. ❌ "❌ Timeout after 30000ms" → API muy lenta o muerta
4. ❌ "❌ Access to fetch blocked by CORS" → Problema de configuración CORS

---

## 🔧 Soluciones Rápidas

### La API no responde

```bash
# Verifica que corre la API
curl http://localhost:5000/chat -X POST \
  -H "Content-Type: application/json" \
  -d '{"question":"Hola"}'

# Si no funciona, inicia tu API
```

### Error CORS

En tu API, agrega headers CORS:
```javascript
response.headers['Access-Control-Allow-Origin'] = '*';
```

### Cambiar configuración de reintento

En DevTools:
```javascript
localStorage.setItem('BOT_TIMEOUT', '60000'); // 60 segundos
localStorage.setItem('BOT_RETRIES', '5');     // 5 reintentos
location.reload();
```

---

## 📊 Flujo que ves en logs

```
[INICIO]
  ↓
[📥 MENSAJE RECIBIDO] ← Se interceptó el mensaje
  ↓
[🔗 API: Enviando a la API...] ← Se está conectando
  ↓
[🔗 API: ✓ API respondió] ← API devolvió datos
  ↓
[✅ Respuesta recibida: "..."] ← Se formateó correctamente
  ↓
[📤 RESPUESTA PROCESADA] ← Listo para insertar en WhatsApp
  ↓
[FIN - SUCCESS]
```

Si interrumpe en algún punto, es dónde hay error.

---

## 🔍 Cómo Integrar en el CRM

Una vez que CONFIRMES que funciona en test.html:

1. En tu código CRM que intercepta mensajes:

```javascript
import { consumirChatbotAPI } from "./bot/consumer.js";

// Cuando interceptes un mensaje:
const resultado = await consumirChatbotAPI({
  text: textoMensaje,
  from: remitente
});

if (resultado?.success) {
  // Insertar la respuesta en WhatsApp
  await insertarEnWhatsApp(resultado.respuesta);
}
```

2. Verás exactamente los mismos logs en la Consola
3. Eso confirma que el bot consume la API en tiempo real

---

## 📝 Checklist Final

- [ ] Test HTML funciona (envío y respuesta)
- [ ] Veo logs en verde en DevTools
- [ ] Status dice "✅ ¡Funciona!"
- [ ] Tiempo de respuesta es razonable (< 5 segundos)
- [ ] CRM integrado con `consumirChatbotAPI()`
- [ ] DevTools muestra logs cuando envío mensajes en WhatsApp
- [ ] Respuesta se inserta en WhatsApp automáticamente

Si marcar TODO ✅, **el bot consume la API correctamente.**

---

**Versión**: 1.0.0  
**Última actualización**: 20 de mayo de 2026
