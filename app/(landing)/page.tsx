// app/(landing)/page.tsx
import SideNav from '@/components/Sidenav'

export default function LandingPage() {
  return (
    <main className="min-h-screen">
      <div className="grid min-h-screen grid-cols-[250px_1fr]">
        <SideNav />

        <section className="bg-[#f3f5f7]">
          <div className="h-[220px] w-full border-b border-slate-200 bg-slate-200" />
          <div className="px-16 py-10">
            <h1 className="text-5xl font-extrabold tracking-tight">TEA Care</h1>
            <p className="mt-4 max-w-xl text-sm leading-6 text-slate-600">
              TEA Care es un espacio sencillo y estructurado para apoyar a cuidadores y
              terapeutas en el día a día. Accede a actividades guiadas, registra avances y
              encuentra recursos de ayuda cuando más lo necesites.
            </p>
          </div>
        </section>
      </div>
    </main>
  )
}
