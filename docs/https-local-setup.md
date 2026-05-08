# HTTPS en local

## Por qué es necesario

El backend (.NET Core) requiere HTTPS obligatorio mediante cookies `HttpOnly` con `Secure: true`.
Sin HTTPS en local, las cookies no se envían y la autenticación no funciona.

## Cómo funciona

- En **desarrollo** (`npm run dev`): HTTPS via `next dev --experimental-https`, sin `server.ts`
- En **build local** (`npm run build && npm run start`): HTTPS via `server.ts` con certificados locales y `VERCEL_ENV=production`
- En **Vercel** (staging/producción): HTTPS gestionado automáticamente por la plataforma, `server.ts` no se usa

## Requisitos

- Node.js 22.6+ (el proyecto usa v24) — ejecuta TypeScript nativamente, sin compiladores extra
- `mkcert` instalado en la máquina

## Setup inicial (una sola vez por máquina)

### 1. Instalar mkcert

```bash
# macOS
brew install mkcert

# Windows
choco install mkcert

# Linux (Debian/Ubuntu)
apt install mkcert
```

### 2. Instalar la CA raíz en tu sistema

```bash
mkcert -install
```

### 3. Generar los certificados en el repo

```bash
cd certificates
mkcert localhost 127.0.0.1
```

Renombra los archivos generados para que coincidan exactamente con lo esperado:

- `localhost+1-key.pem` → `localhost-key.pem`
- `localhost+1.pem` → `localhost.pem`

Estos archivos están en `.gitignore` y nunca se suben al repositorio.

## Uso diario

```bash
# Desarrollo
npm run dev

# Comprobar build en local
npm run build
npm run start
```

Ambos arrancan en `https://localhost:3000`.

## Archivos implicados

| Archivo                 | Descripción                                            |
| ----------------------- | ------------------------------------------------------ |
| `server.ts`             | Servidor HTTPS custom para `npm run start` en local    |
| `next.config.js`        | Configuración experimental de HTTPS para `npm run dev` |
| `certificates/`         | Certificados locales — en `.gitignore`, no se suben    |
| `certificates/.gitkeep` | Mantiene la carpeta en el repo sin los certificados    |
| `package.json`          | Script `start` apunta a `server.ts`                    |

## Troubleshooting

**Error: `ENOENT: no such file or directory, certificates/localhost-key.pem`**
→ No has generado los certificados. Ejecuta el paso 3 del setup inicial.

**El navegador muestra "Not Secure" o rechaza la conexión**
→ No has ejecutado `mkcert -install`. La CA raíz no está instalada en tu sistema.

**Las cookies no llegan al backend**
→ Asegúrate de que la app corre en `https://` y no en `http://`. Revisa la URL en el navegador.
