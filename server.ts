import { createServer } from 'https'
import { parse } from 'url'
import next from 'next'
import fs from 'fs'
import path from 'path'
import net from 'net'

const dev = process.env.VERCEL_ENV !== 'production'
const port = parseInt(process.env.PORT || '3000', 10)

const httpsOptions = {
  key: fs.readFileSync(path.join(process.cwd(), 'certificates', 'localhost-key.pem')),
  cert: fs.readFileSync(path.join(process.cwd(), 'certificates', 'localhost.pem')),
}

function isPortInUse(port: number): Promise<boolean> {
  return new Promise((resolve) => {
    const tester = net.createServer()
    tester
      .once('error', () => resolve(true))
      .once('listening', () => tester.close(() => resolve(false)))
      .listen(port)
  })
}

async function startServer() {
  if (await isPortInUse(port)) {
    console.error(`
  ┌─────────────────────────────────────────────────┐
  │                                                 │
  │   🚨  PUERTO ${port} EN USO                        │
  │                                                 │
  │   Probablemente tienes \`npm run dev\` corriendo  │
  │   en otra terminal.                             │
  │                                                 │
  │   ✅  Solución:                                  │
  │      1. Busca la terminal con \`npm run dev\`     │
  │      2. Pulsa Ctrl+C para detenerlo             │
  │      3. Vuelve a ejecutar \`npm start\`           │
  │                                                 │
  │   💡  dev y start no pueden correr              │
  │       al mismo tiempo                           │
  │                                                 │
  └─────────────────────────────────────────────────┘
    `)
    process.exit(1)
  }

  const app = next({ dev })
  const handle = app.getRequestHandler()

  await app.prepare()

  createServer(httpsOptions, (req, res) => {
    const parsedUrl = parse(req.url!, true)
    handle(req, res, parsedUrl)
  }).listen(port, () => {
    console.log(`
  🍵 TEACare — servidor local HTTPS
  ───────────────────────────────────
  ✅ Ready on https://localhost:${port}
  📦 Mode: ${dev ? 'development' : 'production'}
  ───────────────────────────────────
    `)
  })
}

startServer()
