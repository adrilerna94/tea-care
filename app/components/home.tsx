import Link from 'next/link'
import Image from 'next/image'

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f3f5f7]">
      <header className="flex items-center justify-between border-b border-slate-200 bg-white px-8 py-4">
        <Link href="/" className="inline-flex items-center gap-3">
          <Image
            src="/logo1.png"
            alt="TEA Care"
            width={48}
            height={48}
            priority
            className="h-12 w-12 object-contain"
          />
          <span className="text-lg font-bold tracking-tight text-slate-900">
            TEA Care
          </span>
        </Link>
        <nav className="flex items-center gap-3">
          <Link
            href="/login"
            className="rounded-md px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            Iniciar sesión
          </Link>
          <Link
            href="/register"
            className="rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
          >
            Regístrate
          </Link>
        </nav>
      </header>

      <main className="px-16 py-40">
        <h1 className="text-5xl font-extrabold tracking-tight text-slate-900">
          TEA Care
        </h1>
        <p className="mt-4 max-w-xl text-sm leading-6 text-slate-600">
          TEA Care es un espacio sencillo y estructurado para apoyar a cuidadores y
          terapeutas en el día a día. Accede a actividades guiadas, registra avances y
          encuentra recursos de ayuda cuando más lo necesites.
        </p>
      </main>
    </div>
  )
}
