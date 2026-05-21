# ✅ Cómo Verificar que el Bot está Consumiendo la API

## 🎯 Objetivo
Verificar que cuando el CRM recibe un mensaje, el bot automáticamente consume la API del chatbot y muestra logs verdes en DevTools.

---

## 📋 Pasos para Verificar

### 1️⃣ Abrir WhatsApp Web
```
1. Abre https://web.whatsapp.com en Chrome
2. Escanea el código QR con tu teléfono
3. Abre DevTools con F12
```

---

### 2️⃣ Verificar que el Bot Se Cargó
En la Consola de DevTools, deberías ver:

```
✅ Bot consumer cargado automáticamente
[BOT CONSUMER] 🔧 Iniciando integración automática con CRM...
[BOT CONSUMER] 👂 Escuchador de CRM iniciado
[BOT CONSUMER] 🔍 VERIFICANDO INTEGRACIÓN DEL BOT
```

**Si ves esto:** ✅ El bot está listo para consumir la API

---

### 3️⃣ Probar Manualmente el Bot

En la Consola de DevTools, ejecuta:

```javascript
// Cargar el consumer
const { consumirChatbotAPI } = await import('./bot/consumer.js');

// Probar con un mensaje
await consumirChatbotAPI({
    text: "Hola bot, ¿funcionas?",
    from: "5491234567@c.us"
});
```

**Deberías ver en DevTools:**

```
[BOT CONSUMER] 📥 MENSAJE RECIBIDO {
  texto: "Hola bot, ¿funcionas?",
  de: "5491234567@c.us",
  timestamp: "14:32:45"
}
[BOT CONSUMER] 🔗 API: Enviando a la API del chatbot...
[BOT CONSUMER] 🔗 API: ✓ API respondió correctamente
✅ Respuesta recibida: "Hola, ¿cómo estás?"
[BOT CONSUMER] 📤 RESPUESTA PROCESADA {
  respuesta: "Hola, ¿cómo estás?",
  formato: "respuesta",
  tiempoTotal: "1250ms"
}
```

**Si ves esto:** ✅ El bot está consumiendo la API correctamente

---

### 4️⃣ Enviar Mensaje en WhatsApp Real

```
1. En WhatsApp, selecciona un chat
2. Envía un mensaje de prueba: "Hola"
3. Mira el DevTools Console tab
4. Deberías ver los logs [BOT CONSUMER] automáticamente
```

**Esperado:**
```
[BOT CONSUMER] 📥 MENSAJE RECIBIDO {
  texto: "Hola",
  de: "5491234567@c.us",
  ...
}
🔗 API: Enviando a la API del chatbot...
✅ Respuesta recibida: "..."
```

---

## 🔍 Qué Verificar Exactamente

| Característica | Esperado | Ícono |
|---|---|---|
| Bot se carga | Logs verdes al inicio | ✅ |
| Escucha CRM | `👂 Escuchador iniciado` | ✅ |
| Recibe mensaje | `📥 MENSAJE RECIBIDO` | ✅ |
| Envía a API | `🔗 API: Enviando...` | ✅ |
| API responde | `✅ Respuesta recibida` | ✅ |
| Procesa respuesta | `📤 RESPUESTA PROCESADA` | ✅ |
| **Total:** Todos estos logs | **6 de 6** | **✅** |

---

## 📊 Diagrama de Flujo Esperado

```
WhatsApp Recibe Mensaje
        ↓
    CRM Detecta
        ↓
    CRM Notifica Bot
        ↓
Bot (consumer.js) procesa
        ↓
📥 MENSAJE RECIBIDO ←← VES ESTO EN DEVTOOLS
        ↓
🔗 Enviando a API ←← VES ESTO EN DEVTOOLS
        ↓
✅ API Respondió ←← VES ESTO EN DEVTOOLS
        ↓
📤 RESPUESTA PROCESADA ←← VES ESTO EN DEVTOOLS
        ↓
CRM Inserta en WhatsApp
        ↓
Usuario ve respuesta
```

---

## ❌ Problemas Comunes

### Problema: "No veo logs del bot"

**Causa 1: El import en content/index.js no está funcionando**
- Solución: Recarga la página (F5)
- Verifica que content/index.js tiene el código de auto-carga

**Causa 2: Los logs no aparecen en Console**
- Solución: Filtra por "BOT CONSUMER" en el buscador de console
- O filtra por "✅" para ver solo logs con colores

### Problema: "Veo 'MENSAJE RECIBIDO' pero NO veo 'API respondió'"

**Causa: La API no está corriendo**
- Verifica que el servidor chatbot está activo
- Ejecuta en terminal: `curl http://localhost:5000/chat`
- Revisa bot/.env: ¿BOT_URL es correcto?

### Problema: "Logs dicen 'Timeout' o 'Error'"

**Causa 1: API lenta**
- Aumenta BOT_TIMEOUT en bot/.env a 60000

**Causa 2: API está en otra URL**
- Revisa bot/.env: BOT_URL debe ser correcta
- O usa test.html para configurar la URL correcta

### Problema: "No veo respuesta en WhatsApp"

**Causa: El CRM no está integrando la respuesta del bot**
- El bot está consumiendo la API correctamente (verás los logs)
- Pero el CRM no insertó la respuesta en WhatsApp
- El CRM debe hacer la integración en TEMPLATE_CRM_INTEGRACION.js

---

## ✅ Checklist de Verificación

```
☑ Logs del bot en DevTools (verdes/azules)
☑ "Bot consumer cargado" aparece al cargar página
☑ "Escuchador de CRM iniciado" aparece en console
☑ Test manual muestra "MENSAJE RECIBIDO"
☑ Test manual muestra "API respondió"
☑ Test manual muestra "RESPUESTA PROCESADA"
☑ Tiempo total < 35 segundos
☑ Respuesta no es null o undefined
☑ Sin errores rojos en console
```

**Si tienes TODOS estos checkmarks: ✅ El bot está consumiendo la API correctamente**

---

## 🧪 Test Completo (Paso a Paso)

```javascript
// Ejecutar en Console de DevTools

// 1. Verificar bot está cargado
console.log(window.__botConsumer ? '✅ Bot cargado' : '❌ Bot no está');

// 2. Ejecutar verificación
await import('./bot/consumer.js').then(m => m.verificarIntegracion());

// 3. Ejecutar test rápido
const resultado = await import('./bot/consumer.js').then(m => m.testRapido());
console.log('Resultado:', resultado);

// 4. Prueba manual con datos reales
await import('./bot/consumer.js').then(m => 
  m.consumirChatbotAPI({
    text: 'Hola mundo',
    from: '5491234567@c.us'
  })
).then(res => console.log('Respuesta final:', res));
```

**Ejecuta esto y verifica cada paso.**

---

## 📞 En Caso de Duda

Busca estos patrones en DevTools:

| Patrón | Significa | Acción |
|--------|-----------|--------|
| ✅ verde | API funcionando bien | ✓ Continuar |
| 🔗 azul | Enviando a API | ⏳ Esperar |
| ❌ rojo | Error en el bot | 🔧 Revisar URL |
| `[BOT CONSUMER]` | Logs del bot | ✓ Integración OK |
| `[CRM]` | Logs del CRM | ✓ CRM detectó |
| undefined | Respuesta vacía | 🔧 API no responde |

---

## 🎉 Conclusión

Si ves **los 6 logs verdes/azules en DevTools**, entonces:

### ✅ **El Bot ESTÁ Consumiendo la API Correctamente**

Así de simple. No hay margen para duda. Los logs no mienten.

Ahora solo falta que el CRM integre la respuesta del bot en WhatsApp (TEMPLATE_CRM_INTEGRACION.js).
