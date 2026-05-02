'use client'

import Image from 'next/image'
import { Pencil, Trash2, Image as ImageIcon } from 'lucide-react'
import { toRelativeImagePath } from '../utils'
import type { Category } from '../types'

type CategoriesTableProps = {
  categories: Category[]
  onEditCategory?: (category: Category) => void
  onDeleteCategory?: (category: Category) => void
}

export default function CategoriesTable({
  categories,
  onEditCategory,
  onDeleteCategory,
}: CategoriesTableProps) {
  return (
    <>
      <div className="min-w-0 max-w-full space-y-3 md:hidden">
        {categories.map((category) => (
          <article
            key={category.id}
            className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm ring-1 ring-slate-900/[0.03]"
          >
            <div className="p-5 pb-4">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="relative mb-4 flex h-16 w-16 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
                    {category.urlImage ? (
                      <Image
                        src={category.urlImage}
                        alt={category.name}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    ) : (
                      <ImageIcon
                        className="h-5 w-5 text-slate-400"
                        strokeWidth={2}
                        aria-hidden
                      />
                    )}
                  </div>

                  <dl className="space-y-3">
                    <div>
                      <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.06em] text-slate-400">
                        Nombre
                      </dt>
                      <dd className="mt-0.5 text-[1.0625rem] font-semibold leading-snug tracking-tight text-slate-900">
                        {category.name}
                      </dd>
                    </div>

                    <div>
                      <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.06em] text-slate-400">
                        URL imagen
                      </dt>
                      <dd className="mt-0.5 break-all text-sm text-slate-600">
                        {toRelativeImagePath(category.urlImage) || 'Sin imagen'}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="flex shrink-0 gap-2">
                  <button
                    type="button"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200/90 bg-slate-50 text-slate-700 transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
                    aria-label="Editar categoría"
                    onClick={() => onEditCategory?.(category)}
                  >
                    <Pencil className="h-5 w-5 shrink-0" strokeWidth={2} aria-hidden />
                  </button>
                  <button
                    type="button"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-red-200/80 bg-red-50 text-red-600 transition hover:bg-red-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-300"
                    aria-label="Borrar categoría"
                    onClick={() => onDeleteCategory?.(category)}
                  >
                    <Trash2 className="h-5 w-5 shrink-0" strokeWidth={2} aria-hidden />
                  </button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="hidden min-w-0 max-w-full md:block">
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-hidden">
            <table className="w-full table-fixed text-left">
              <colgroup>
                <col style={{ width: '14%' }} />
                <col style={{ width: '24%' }} />
                <col style={{ width: '42%' }} />
                <col style={{ width: '20%' }} />
              </colgroup>
              <thead className="bg-slate-50">
                <tr className="text-sm text-slate-500">
                  <th className="px-3 py-3.5 font-medium md:px-4 md:py-4 lg:px-6">
                    Imagen
                  </th>
                  <th className="px-3 py-3.5 font-medium md:px-4 md:py-4 lg:px-6">
                    Nombre
                  </th>
                  <th className="px-3 py-3.5 font-medium md:px-4 md:py-4 lg:px-6">
                    URL imagen
                  </th>
                  <th className="px-2 py-3.5 text-center font-medium md:py-4 lg:px-3">
                    Acciones
                  </th>
                </tr>
              </thead>

              <tbody>
                {categories.map((category) => (
                  <tr
                    key={category.id}
                    className="border-t border-slate-100 text-sm text-slate-700"
                  >
                    <td className="px-3 py-3.5 md:px-4 md:py-4 lg:px-6">
                      <div className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-slate-50">
                        {category.urlImage ? (
                          <Image
                            src={category.urlImage}
                            alt={category.name}
                            fill
                            sizes="48px"
                            className="object-cover"
                          />
                        ) : (
                          <ImageIcon
                            className="h-5 w-5 text-slate-400"
                            strokeWidth={2}
                            aria-hidden
                          />
                        )}
                      </div>
                    </td>

                    <td className="px-3 py-3.5 font-medium text-slate-900 md:px-4 md:py-4 lg:px-6">
                      <span className="block truncate" title={category.name}>
                        {category.name}
                      </span>
                    </td>

                    <td className="px-3 py-3.5 md:px-4 md:py-4 lg:px-6">
                      <span
                        className="block truncate"
                        title={toRelativeImagePath(category.urlImage) || 'Sin imagen'}
                      >
                        {toRelativeImagePath(category.urlImage) || 'Sin imagen'}
                      </span>
                    </td>

                    <td className="px-2 py-3.5 text-center md:py-4 lg:px-3">
                      <div className="flex flex-nowrap items-center justify-center gap-1.5">
                        <button
                          type="button"
                          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200/90 bg-slate-50 text-slate-700 transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
                          aria-label="Editar categoría"
                          onClick={() => onEditCategory?.(category)}
                        >
                          <Pencil
                            className="h-4 w-4 shrink-0"
                            strokeWidth={2}
                            aria-hidden
                          />
                        </button>
                        <button
                          type="button"
                          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-red-200/80 bg-red-50 text-red-600 transition hover:bg-red-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-300"
                          aria-label="Borrar categoría"
                          onClick={() => onDeleteCategory?.(category)}
                        >
                          <Trash2
                            className="h-4 w-4 shrink-0"
                            strokeWidth={2}
                            aria-hidden
                          />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  )
}
