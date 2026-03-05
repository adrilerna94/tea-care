//import { SidebarContainer } from '@/components/sidebar-container'

// app/(protected)/dashboard/page.tsx  (o donde sea tu home protegida)
export default function Home() {
  return (
    <>
      <div className="px-16 py-40">
        <h1 className="text-5xl font-extrabold tracking-tight">TEA Care</h1>
        <p className="mt-4 max-w-xl text-sm leading-6 text-slate-600">
          TEA Care es un espacio sencillo y estructurado para apoyar a cuidadores y
          terapeutas en el día a día. Accede a actividades guiadas, registra avances y
          encuentra recursos de ayuda cuando más lo necesites.
        </p>
      </div>
    </>
  )
}
