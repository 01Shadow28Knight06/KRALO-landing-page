# Guía de Despliegue en Vercel y Compra de Dominio — KRALO

Esta guía contiene las instrucciones directas para publicar la web en Vercel y adquirir el dominio ideal evitando sobrecostos y condiciones engañosas.

---

## 1. Despliegue en Vercel (Paso a Paso)

El proyecto está 100% probado y compilando sin errores (`npm run build`). Para ponerlo en producción en Vercel tienes 2 opciones:

### Opción A: Despliegue Automático vía GitHub (La más recomendada y profesional)
1. Sube tu carpeta local a tu repositorio de GitHub:
   ```bash
   git add .
   git commit -m "KRALO web v1.0 - Docker Rework & Human Copy"
   git push origin main
   ```
2. Entra a [vercel.com](https://vercel.com) e inicia sesión con tu cuenta de GitHub.
3. Haz clic en el botón azul **"Add New..." -> "Project"**.
4. Selecciona tu repositorio `KRALO` de la lista y haz clic en **"Import"**.
5. Vercel detectará automáticamente Next.js. Deja los valores por defecto y haz clic en **"Deploy"**.
6. ¡Listo! En menos de 60 segundos tendrás tu enlace oficial de producción tipo `kralo.vercel.app` con certificado SSL HTTPS gratuito y CDN global.

---

### Opción B: Despliegue Directo por Terminal con Vercel CLI
Si prefieres hacerlo directamente desde tu terminal PowerShell:
1. Inicia sesión en Vercel ejecutando:
   ```bash
   npx vercel login
   ```
   (Se abrirá tu navegador para confirmar con tu correo o GitHub).
2. Luego ejecuta el despliegue a producción:
   ```bash
   npx vercel --prod
   ```
3. Acepta las opciones por defecto (`Set up and deploy? Y`, `Which scope? Tu usuario`, `Link to existing project? N`, `Project name? kralo`).
4. La terminal te devolverá el enlace en vivo de inmediato.

---

## 2. Dónde Comprar el Dominio y Análisis de "Letra Chica"

| Opción de Dominio | Costo Estimado Año 1 | Renovación Anual | ¿Para quién es? |
| :--- | :--- | :--- | :--- |
| **`kralotech.com`** o **`kralohq.com`** | ~$10 - $12 USD (~$220 MXN) | ~$13 - $15 USD (~$280 MXN) | **Recomendada internacional**: `.com` es el estándar de máxima confianza. El costo de renovación es estable y casi no sube. |
| **`kralo.mx`** o **`kralo.com.mx`** | ~$15 - $20 USD (~$350 MXN) | ~$35 - $45 USD (~$750 MXN) | **Recomendada en México**: Inspira máxima seriedad y formalidad local para PYMEs mexicanas. |
| **`kralo.lat`** | ~$4 - $8 USD | ~$24 - $28 USD | Opción regional económica el primer año, pero con renovación más costosa. |
| **`kralo.tech`** | ~$5 - $8 USD | ~$45 - $55 USD | **¡Cuidado con la letra chica!** Es atractiva por su bajo costo inicial, pero la renovación triplica su valor cada año. |

---

### ⚠️ Letra Chica y Consejos de Compra:
1. **Evita comprar en GoDaddy**:
   - GoDaddy atrae con ofertas de $0.99 USD pero exige pagar 2 años por adelantado, renueva a más de $25 USD/año y cobra la protección de privacidad WHOIS por separado.
2. **Compra en [Porkbun.com](https://porkbun.com) o [Namecheap.com](https://namecheap.com)**:
   - Incluyen **WHOIS Privacy Protection GRATIS de por vida**. Esto evita que tus datos personales (teléfono, nombre, dirección) queden públicos en la base de datos de dominios y te bombardeen con llamadas de spam.
   - Precios de renovación transparentes y sin aumentos sorpresa.
3. **Cómo vincular el dominio a Vercel**:
   - Una vez desplegado tu proyecto en Vercel, entra a **Settings -> Domains**.
   - Escribe tu dominio (ej. `kralotech.com`).
   - Vercel te dará dos registros DNS (un registro `A` apuntando a `76.76.21.21` y un `CNAME` para `www`).
   - Los copias en el panel de Porkbun/Namecheap y en 10 minutos tu web estará activa en tu dominio propio con candado SSL automático.
