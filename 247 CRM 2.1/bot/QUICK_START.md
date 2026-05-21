# ⏱️ Guía Rápida: 2 Minutos para Verificar

**Objetivo:** Confirmar que el bot consume la API  
**Tiempo:** ~2 minutos  
**Resultado:** ✅ Status verde = Funciona

---

## 🚀 AHORA MISMO

### Minuto 1️⃣

**Abre este archivo en tu navegador:**

```
file:///d:/prueva/git.05/CRM-2.1/247%20CRM%202.1/bot/test.html
```

O copia la ruta en la barra de direcciones:
```
d:\prueva\git.05\CRM-2.1\247 CRM 2.1\bot\test.html
```

👉 **Deberías ver una página morada con un formulario**

---

### Minuto 2️⃣

**Haz click en el botón "📤 Enviar al Bot"**

Espera ~3 segundos...

**VERÁS UNO DE ESTOS RESULTADOS:**

#### ✅ FUNCIONA (Lo que QUIERES ver)

```
✅ ¡Funciona! El bot consumió la API correctamente

[BOT CONSUMER] 📥 MENSAJE RECIBIDO
[BOT CONSUMER] 🔗 API: Enviando a la API del chatbot...
[BOT CONSUMER] 🔗 API: ✓ API respondió correctamente
[BOT CONSUMER] ✅ Respuesta recibida: "..."
```

**= El bot está consumiendo la API** ✅

---

#### ❌ NO FUNCIONA (Qué hacer)

```
❌ Error: fetch failed. Verifica que la API esté corriendo...
```

**= Tu API no está corriendo**

Solución rápida:

```bash
# Verifica si está en localhost:5000
curl http://localhost:5000/chat -X POST \
  -H "Content-Type: application/json" \
  -d '{"question":"Hola"}'

# Si no funciona, inicia tu API
```

---

## 📊 Después de Verificar

| Resultado | Siguiente Paso |
|-----------|----------------|
| ✅ Funciona | Integrar en CRM (abajo) |
| ❌ No funciona | Iniciar API en `localhost:5000` |

---

## 🔗 Integración en CRM (2 minutos más)

Si el test funcionó, ahora integra en tu CRM:

### Paso 1: Abre tu archivo CRM principal

Típicamente: `crm/index.js` o `content/index.js`

### Paso 2: Agrega una línea (la PRIMERA línea)

```javascript
import "./bot/consumer.js";  // ← AGREGAR ESTA LÍNEA
```

### Paso 3: Recarga WhatsApp (F5)

### Paso 4: Abre DevTools (F12)

### Paso 5: Envía un mensaje normal en WhatsApp

En la Consola verás:

```
[BOT CONSUMER] 📥 MENSAJE RECIBIDO {texto: "...", de: "..."}
[BOT CONSUMER] 🔗 API: Enviando...
[BOT CONSUMER] ✅ Respuesta recibida: "..."
```

✅ **LISTO - El bot consume la API en tiempo real**

---

## 🎯 TL;DR (Resumen Ultra Rápido)

1. Abre: `bot/test.html` en navegador ✅
2. Click: "📤 Enviar al Bot" ✅
3. Espera: ~3 segundos ✅
4. Mira el resultado: ✅ o ❌

**Si ✅ = Copiar esta línea en tu CRM:**
```javascript
import "./bot/consumer.js";
```

**Listo.** El bot consume la API.

---

## ❓ Preguntas Frecuentes

**P:** ¿De dónde viene el status verde?  
**R:** Del archivo `bot/consumer.js` que proporciona logs detallados

**P:** ¿Por qué necesito .env?  
**R:** Para configurar la URL de tu API (por defecto: `http://localhost:5000/chat`)

**P:** ¿Qué pasa si mi API devuelve otros formatos?  
**R:** El bot soporta 7 formatos diferentes. Si no funciona, avísame.

**P:** ¿Necesito hacer más cambios en el bot?  
**R:** NO. El bot ya está listo para consumir API. Solo necesitas VERIFICAR que funciona.

---

## ✅ Lista de Verificación Final

- [ ] test.html abre sin errores
- [ ] Veo un formulario con campo de mensaje
- [ ] Click "Enviar" muestra logs
- [ ] Logs incluyen `[BOT CONSUMER]`
- [ ] Status está en VERDE
- [ ] Dice "✅ ¡Funciona!"

**Si TODO ✅ = Tu bot CONSUME LA API correctamente**

---

**Próximo:** Leer `README.md` para más detalles  
**Tiempo total:** 5 minutos
