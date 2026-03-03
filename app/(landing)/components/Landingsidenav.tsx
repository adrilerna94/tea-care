import Image from 'next/image'
import { ButtonLink } from '@/components/ui/button'

export default function Landingsidenav() {
  return (
    <aside className="relative border-r border-slate-200 bg-white p-6">
      <div className="flex">
        <Image
          src="/logo1.png"
          alt="TEA Care"
          width={96}
          height={96}
          priority
          className="h-24 w-24 object-contain"
        />
      </div>

      <div className="absolute bottom-6 left-6 right-6 flex flex-col items-center gap-3">
        <ButtonLink
          href="/login"
          variant="ghost"
          className="w-full max-w-[150px] justify-center px-3 py-2 text-xs"
        >
          Iniciar sesión
        </ButtonLink>

        <ButtonLink
          href="/register"
          className="w-full max-w-[150px] justify-center px-3 py-2 text-xs"
        >
          Regístrate
        </ButtonLink>
      </div>
    </aside>
  )
}
