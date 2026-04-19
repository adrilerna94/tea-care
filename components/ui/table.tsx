'use client'

import type { ReactElement, ReactNode } from 'react'
import { cn } from '@/components/ui/button'

export type ColumnDef<TData> = {
  key: string
  header: string
  headerShort?: string
  render: (row: TData) => ReactNode
  width?: string
  className?: string
}

export type TableProps<TData extends { id: string }> = {
  data: TData[]
  columns: ColumnDef<TData>[]
  actions?: (row: TData) => ReactNode
  actionsColumnWidth?: string
  emptyMessage?: string
  className?: string
}

export function Table<TData extends { id: string }>({
  data,
  columns,
  actions,
  actionsColumnWidth = '17%',
  emptyMessage,
  className,
}: TableProps<TData>): ReactElement {
  const colSpan = columns.length + (actions ? 1 : 0)

  return (
    <div
      className={cn(
        'overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm',
        className,
      )}
    >
      <div className="overflow-x-hidden">
        <table className="w-full table-fixed text-left">
          <colgroup>
            {columns.map((col) => (
              <col key={col.key} style={col.width ? { width: col.width } : undefined} />
            ))}
            {actions && <col style={{ width: actionsColumnWidth }} />}
          </colgroup>

          <thead className="bg-slate-50">
            <tr className="text-sm text-slate-500">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={cn(
                    'px-3 py-3.5 font-medium md:px-4 md:py-4 lg:px-6',
                    col.className,
                  )}
                >
                  {col.headerShort ? (
                    <>
                      <span className="lg:hidden">{col.headerShort}</span>
                      <span className="hidden lg:inline">{col.header}</span>
                    </>
                  ) : (
                    col.header
                  )}
                </th>
              ))}
              {actions && (
                <th className="px-2 py-3.5 text-center font-medium md:py-4 lg:px-3">
                  Acciones
                </th>
              )}
            </tr>
          </thead>

          <tbody>
            {data.length === 0 ? (
              <tr className="border-t border-slate-100 text-sm text-slate-700">
                <td colSpan={colSpan} className="px-6 py-8 text-center text-slate-400">
                  {emptyMessage ?? 'No hay datos'}
                </td>
              </tr>
            ) : (
              data.map((row) => (
                <tr
                  key={row.id}
                  className="border-t border-slate-100 text-sm text-slate-700"
                >
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className={cn('px-3 py-3.5 md:px-4 md:py-4 lg:px-6', col.className)}
                    >
                      {col.render(row)}
                    </td>
                  ))}
                  {actions && (
                    <td className="px-2 py-3.5 text-center md:py-4 lg:px-3">
                      <div className="flex flex-nowrap items-center justify-center gap-1.5">
                        {actions(row)}
                      </div>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Table
