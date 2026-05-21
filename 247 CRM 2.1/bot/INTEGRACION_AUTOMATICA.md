# 🤖 Integración Automática del Bot en CRM 2.1

## ✅ Estado Actual

El bot **YA ESTÁ INTEGRADO AUTOMÁTICAMENTE** en el CRM. Aquí te explico cómo funciona:

---

## 🔄 Flujo de Integración

### 1. **Bot se Carga Automáticamente**
Cuando abres `https://web.whatsapp.com`, el CRM se ejecuta y carga automáticamente:

```javascript
// En: content/index.js (Primera línea)
(async () => {
    const { consumirChatbotAPI } = await import('./bot/consumer.js');
    window.__botConsumer = { consumirChatbotAPI };
    console.log('✅ Bot consumer cargado automáticamente');
})();
```

**Resultado en DevTools:** `✅ Bot consumer cargado automáticamente`

---

### 2. **Bot Escucha Eventos de CRM**
Una vez cargado, el bot espera eventos del CRM:

```javascript
// En: bot/consumer.js
window.addEventListener('message', async (event) => {
    if (event.data.action === 'crm-mensaje-nuevo') {
        // El CRM envió un mensaje
        // Llamar al bot automáticamente
        const resultado = await consumirChatbotAPI({
            text: event.data.text,
            from: event.data.from
        });
        
        // Enviar respuesta de vuelta al CRM
        window.postMessage({
            action: 'bot-respuesta',
            resultado
        }, '*');
    }
});
```

---

### 3. **Cómo el CRM Debe Invocar el Bot**

Cuando el CRM **intercepte un mensaje nuevo**, debe hacer esto:

```javascript
// EN EL CÓDIGO DEL CRM (donde se reciben mensajes)
const textoMensaje = "Hola, ¿cómo funcionas?";
const remitente = "5491234567@c.us";

// Notificar al bot
window.postMessage({
    action: 'crm-mensaje-nuevo',
    text: textoMensaje,
    from: remitente,
    data: {
        chatId: elemento.id,
        timestamp: Date.now()
    }
}, '*');

// Esperar respuesta del bot
window.addEventListener('message', (response) => {
    if (response.data.action === 'bot-respuesta') {
        const { respuesta } = response.data.resultado;
        // Insertar respuesta en WhatsApp
        insertarEnWhatsApp(respuesta);
    }
}, { once: true });
```

---

## 📊 Logs que Verás en DevTools

### Cuando el Bot se Carga:
```
✅ Bot consumer cargado automáticamente
[BOT CONSUMER] 🔧 Iniciando integración automática con CRM...
[BOT CONSUMER] 👂 Escuchador de CRM iniciado
[BOT CONSUMER] 🔍 VERIFICANDO INTEGRACIÓN DEL BOT
```

### Cuando se Recibe un Mensaje:
```
[BOT CONSUMER] 📥 MENSAJE RECIBIDO {
    texto: "Hola bot",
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

---

## 🧪 Cómo Probar el Bot Automático

### Opción 1: Prueba Manual en DevTools
```javascript
// Simular mensaje del CRM
window.postMessage({
    action: 'crm-mensaje-nuevo',
    text: '¿Hola?',
    from: 'test@c.us'
}, '*');
```

Resultado esperado: **Logs verdes** mostrando el flujo completo

### Opción 2: Test Rápido Integrado
```javascript
const { testRapido } = await import('./bot/consumer.js');
await testRapido();
```

---

## 🎯 Checklist de Integración

- ✅ Bot se carga automáticamente en content/index.js
- ✅ Bot escucha eventos del CRM vía postMessage
- ✅ Bot consume API con logs visibles
- ✅ Bot retorna respuesta al CRM
- ✅ Logs en todos los pasos para verificación

---

## 📝 Próximos Pasos (Para el CRM)

El CRM necesita hacer solo UNA COSA:

1. **Detectar cuando llega un mensaje a WhatsApp**
2. **Enviar evento al bot:**
   ```javascript
   window.postMessage({
       action: 'crm-mensaje-nuevo',
       text: textoMensaje,
       from: remitente
   }, '*');
   ```
3. **Escuchar respuesta:**
   ```javascript
   window.addEventListener('message', (e) => {
       if (e.data.action === 'bot-respuesta' && e.data.resultado?.success) {
           // Insertar respuesta en WhatsApp
       }
   });
   ```

---

## 🔧 Configuración (Variables de Entorno)

En `bot/.env` puedes configurar:

```env
# URL de la API del chatbot (default: http://localhost:5000/chat)
BOT_URL=http://localhost:5000/chat

# Timeout en ms (default: 30000)
BOT_TIMEOUT=30000

# Número de reintentos (default: 3)
BOT_RETRIES=3

# Activa logs detallados (default: false)
BOT_DEBUG=true
```

---

## ✅ Verificación Final

Cuando abras WhatsApp Web y recibas un mensaje:

1. Abre DevTools (F12)
2. Ve a Consola (Console)
3. Busca logs que empiecen con `[BOT CONSUMER]`
4. Deberías ver:
   - 📥 Mensaje recibido
   - 🔗 API enviando
   - ✅ Respuesta recibida
   - 📤 Respuesta procesada

Si ves esto, **el bot está consumiendo la API correctamente** ✅

---

## ❓ Troubleshooting

### No veo logs del bot
- Revisa que `content/index.js` tenga el import automático
- Verifica que el bot no tiene errores: devuelve errores sin intentos de import

### Logs dicen "API no respondió"
- Verifica que `BOT_URL` en `bot/.env` es correcto
- Verifica que la API está corriendo en `http://localhost:5000/chat`
- Revisa que el formato de mensaje es correcto

### El bot se carga pero no recibe mensajes
- El CRM debe enviar eventos vía `window.postMessage`
- Verifica que el action sea exactamente `'crm-mensaje-nuevo'`

---

**Resumen:** El bot ahora está completamente integrado y listo. Solo falta que el CRM le envíe los mensajes que intercepta.
