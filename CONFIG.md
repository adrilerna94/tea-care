# Configuración mínima para levantar el frontend (Tea Care)

Guía corta para que cualquier persona pueda ejecutar el proyecto en local. Para detalle de autenticación y BFF, ver [`auth.md`](./auth.md).

---

## Requisitos

- **Git**
- **Node.js** LTS (recomendado: 20.x o superior)
- **npm** (incluido con Node)
- El **API .NET** del proyecto en ejecución y accesible en la URL que configurarás (puerto/host según el equipo)

---

## Pasos

1. **Clonar el repositorio** y entrar en la carpeta del frontend (raíz donde está `package.json`).

2. **Actualizar código** (rama acordada por el equipo, p. ej. `develop`):

   ```bash
   git fetch origin
   git checkout develop
   git pull origin develop
   ```

3. **Instalar dependencias** usando el lock del repositorio (no borrar `package-lock.json`):

   ```bash
   npm ci
   ```

   Si `npm ci` falla, tras revisar versión de Node puedes probar `rm -rf node_modules` y repetir `npm ci`.

4. **Crear `.env.local`** en la raíz del frontend (este archivo **no** se sube a Git). Variables que el código lee hoy:

   | Variable              | Obligatoriedad                                                                      | Descripción                                                                                                                |
   | --------------------- | ----------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
   | `NEXT_PUBLIC_API_URL` | **Sí**                                                                              | URL base del API .NET (host, puerto y, si aplica, prefijo tipo `/api/v1`), **sin** barra final.                            |
   | `BFF_SESSION_SECRET`  | **Sí en producción**; en local el código puede usar un valor de desarrollo si falta | Secreto para firmar la cookie de sesión del BFF. En equipo, conviene definir un valor local compartido o personal estable. |

   Ejemplo de `.env.local`:

   ```env
   # HTTPS: necessary for cookies
   NEXT_PUBLIC_API_URL=https://localhost:7216/api/v1
   # Cookie BFF firmada (obligatoria en producción; en dev hay fallback débil en código)
   BFF_SESSION_SECRET=local-dev-bff-session-secret-change-in-prod
   ```

5. **Levantar el backend** según la documentación del otro repositorio (.NET), de modo que la URL del paso 4 responda.

6. **Arrancar Next.js**:

   ```bash
   npm run dev
   ```

   La app queda en **`https://localhost:3000`** (HTTPS experimental de Next).

7. **Abrir el navegador** en `https://localhost:3000`. Si aparece aviso de certificado no confiable, es habitual en desarrollo: aceptar o seguir según el navegador (certificado de desarrollo de Next).

8. **Comprobar** login o registro contra el API. Si hay 401/403 o cookies, revisar `auth.md` y que la URL del API sea la correcta.

---

## Comandos útiles

| Comando         | Uso                                                 |
| --------------- | --------------------------------------------------- |
| `npm run build` | Comprueba que el proyecto compila                   |
| `npm run lint`  | Ejecuta ESLint                                      |
| `npm run start` | Sirve la build de producción (tras `npm run build`) |

---

## Notas breves

- **Certificado del API en HTTPS local:** en modo `development`, el servidor de Next relaja la verificación TLS hacia el upstream para certificados autofirmados (ver `server/bff/config.ts`). Solo aplica a desarrollo.
- **Dependencias:** mantener `package.json` y `package-lock.json` alineados con el repositorio; no commitear `node_modules`.
