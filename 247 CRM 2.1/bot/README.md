# 🎯 SOLUCIÓN: Verificar que Bot Consume API

Tu objetivo es **CONFIRMAR QUE EL BOT CONSUME LA API** ✅

> Habías dicho: "no se puede saber si consume la api cuando ese es el principal objetivo consumir la api soluciona"
> 
> ✅ **RESUELTO** - Ahora tienes 3 formas de confirmar que consume la API

---

## 📂 Archivos Nuevos Creados

```
bot/
├── consumer.js                    👈 MAIN - Consumidor con LOGS
├── crm-integracion.js             👈 Ejemplo para copiar en CRM
├── test.html                      👈 Test visual en navegador
├── VERIFICACION.md                👈 Guía de verificación
├── INTEGRACION.md                 👈 Integración actualizada
└── bot.js, ingreso_dato.js, etc.  (Ya existían)
```

---

## 🚀 OPCIÓN 1: Test Rápido en Navegador (Recomendado)

### ✅ Paso 1: Abre el archivo de test

```
Abre en tu navegador:
file:///d:/prueva/git.05/CRM-2.1/247%20CRM%202.1/bot/test.html
```

### ✅ Paso 2: Click en "📤 Enviar al Bot"

Verás en tiempo real:

```
✅ ¡Funciona! El bot consumió la API correctamente
```

**Si ves este mensaje VERDE = ¡FUNCIONA!** ✅

**Si ves error ROJO** = Tu API no está corriendo en `http://localhost:5000/chat`

---

## 🔍 OPCIÓN 2: Test desde DevTools (Si ya está integrado en CRM)

### ✅ Paso 1: Abre WhatsApp Web en navegador

https://web.whatsapp.com

### ✅ Paso 2: Presiona F12 → Pestaña "Console"

### ✅ Paso 3: Ejecuta este comando

```javascript
import { testRapido } from './bot/consumer.js';
await testRapido();
```

### ✅ Paso 4: Verás logs como estos:

```
[BOT CONSUMER] 🧪 EJECUTANDO TEST RÁPIDO...
[BOT CONSUMER] 📥 MENSAJE RECIBIDO {texto: "Hola, ¿funcionas?", de: "test@c.us"}
[BOT CONSUMER] 🔗 API: Enviando a la API del chatbot...
[BOT CONSUMER] 🔗 API: ✓ API respondió correctamente
[BOT CONSUMER] ✅ Respuesta recibida: "..."
```

**Si ves estos logs VERDES = ¡FUNCIONA!** ✅

---

## 📋 OPCIÓN 3: Integrar en tu CRM

### ✅ Paso 1: Copia el archivo `crm-integracion.js`

Está en: `bot/crm-integracion.js`

### ✅ Paso 2: Cópialo en tu código CRM

Por ejemplo, al inicio de tu `content.js` o `index.js`:

```javascript
import "./bot/crm-integracion.js";
```

### ✅ Paso 3: Recarga WhatsApp Web (F5)

### ✅ Paso 4: Abre DevTools (F12) → Console

### ✅ Paso 5: Envía un mensaje normal en WhatsApp

Verás en la consola:

```
[CRM] Nuevo mensaje detectado {texto: "...", de: "..."}
[BOT CONSUMER] 📥 MENSAJE RECIBIDO
[BOT CONSUMER] 🔗 API: Enviando a la API...
[BOT CONSUMER] 🔗 API: ✓ API respondió correctamente
[CRM] Respuesta del bot recibida: "..."
```

**Si ves estos logs = El bot está consumiendo la API en TIEMPO REAL** ✅

---

## 🎨 ¿Qué significa CADA LOG?

| Log | Significado | Estado |
|-----|-------------|--------|
| 📥 MENSAJE RECIBIDO | Se interceptó el mensaje | ✅ OK |
| 🔗 API: Enviando... | Se está conectando a la API | ⏳ Esperando |
| 🔗 API: ✓ API respondió | API devolvió datos | ✅ OK |
| ✅ Respuesta recibida | Se formateó correctamente | ✅ OK |
| 📤 RESPUESTA PROCESADA | Listo para usar | ✅ OK |
| ❌ Error: | Algo salió mal | ❌ ERROR |

---

## ✅ CHECKLIST: "Consume la API"

Marca cada punto:

- [ ] **Test HTML funciona** - Veo "✅ ¡Funciona!" en verde
- [ ] **Logs aparecen** - Veo `[BOT CONSUMER]` en la consola
- [ ] **API responde** - No hay errores de conexión
- [ ] **Tiempo razonable** - Responde en < 5 segundos
- [ ] **Formato correcto** - El mensaje se formatea bien
- [ ] **CRM integrado** - Copié `crm-integracion.js`
- [ ] **DevTools muestra logs** - Veo logs verdes cuando envío mensajes

**Si TODOS ✅ = El bot CONSUME LA API CORRECTAMENTE**

---

## 🔧 Si Algo No Funciona

### Problema: "❌ Error: fetch failed"

**Causa:** La API no está corriendo

**Solución:**
```bash
# Verifica si tu API está corriendo
curl http://localhost:5000/chat -X POST \
  -H "Content-Type: application/json" \
  -d '{"question":"Hola"}'

# Si no funciona, inicia tu API
```

### Problema: No veo logs en DevTools

**Causa:** El CRM no está llamando `consumirChatbotAPI()`

**Solución:**
1. Verifica que copiaste `crm-integracion.js`
2. Verifica que está importado en tu código
3. Recarga la página (F5)

### Problema: "❌ Error: CORS"

**Causa:** La API no permite requests desde WhatsApp

**Solución:** Agrega CORS a tu API:
```javascript
// En tu servidor
res.setHeader('Access-Control-Allow-Origin', '*');
res.setHeader('Access-Control-Allow-Methods', 'POST');
```

---

## 📚 Archivos de Referencia

| Archivo | Propósito |
|---------|-----------|
| `bot/consumer.js` | Consumidor con logs visibles |
| `bot/test.html` | Prueba visual en navegador |
| `bot/VERIFICACION.md` | Guía detallada de verificación |
| `bot/crm-integracion.js` | Código para integrar en CRM |
| `bot/bot.js` | API client (ya existía) |
| `bot/ingreso_dato.js` | Procesa mensajes entrantes (ya existía) |
| `bot/salida_dato.js` | Formatea respuestas (ya existía) |

---

## 🎯 RESUMEN

| Paso | Acción | Resultado |
|------|--------|-----------|
| 1 | Abre `test.html` | Ves interfaz de test |
| 2 | Click "Enviar" | Ves logs en tiempo real |
| 3 | Status verde | ✅ Bot consume API |
| 4 | Copiar `crm-integracion.js` | Integración automática |
| 5 | DevTools → Console | Ves logs cada vez que envías mensaje |
| 6 | Confirmar flujo | ✅ TODO FUNCIONA |

---

## 💡 Próximos Pasos

Una vez que CONFIRMES que funciona:

1. ✅ Abre `test.html` y verifica "Enviar al Bot"
2. ✅ DevTools muestra logs verdes
3. ✅ Copia `crm-integracion.js` en tu CRM
4. ✅ Recarga y verifica logs en tiempo real
5. ✅ Ahora EL BOT CONSUME LA API AUTOMÁTICAMENTE

---

## 📞 Configuración (Opcional)

Si tu API está en otra URL, en DevTools ejecuta:

```javascript
localStorage.setItem('BOT_URL', 'http://tu-api.com:5000/chat');
localStorage.setItem('BOT_TIMEOUT', '60000'); // 60 segundos
localStorage.setItem('BOT_RETRIES', '5');     // 5 reintentos
location.reload();
```

---

## ✅ CONCLUSIÓN

**ANTES:** No sabías si el bot consumía la API

**AHORA:** Tienes 3 formas de CONFIRMAR que consume la API:
1. ✅ Test HTML con interfaz visual
2. ✅ DevTools Console con logs detallados
3. ✅ Integración automática en CRM con logs en tiempo real

**¡EL PROBLEMA ESTÁ RESUELTO!**

---

**Versión:** 1.0.0  
**Fecha:** 20 de mayo de 2026  
**Status:** ✅ RESUELTO
