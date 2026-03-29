'use client'

import { useCallback, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/components/ui/button'
import type { User } from '../types'
import { useMediaQuery } from '@/hooks/use-media-query'
import UsersHeader from './users-header'
import UsersAdminSection from './users-admin-section'
import CreateUserDialog from './create-user-dialog'
import CreateUserDrawer from './create-user-drawer'
import CreateUserForm from './create-user-form'
import DeleteUserConfirm from './delete-user-confirm'
import { deleteUserById, loadUserForEdit } from '../actions'
import { getUserDisplayName } from '../types'
import { userToFormValues } from '../user-to-form-values'

type Sheet = 'closed' | 'create' | 'edit'

type AdminUsersClientProps = {
  initialUsers: User[]
}

export default function AdminUsersClient({ initialUsers }: AdminUsersClientProps) {
  const router = useRouter()
  const [sheet, setSheet] = useState<Sheet>('closed')
  const [editUser, setEditUser] = useState<User | null>(null)
  const [editLoad, setEditLoad] = useState<'idle' | 'loading' | 'error' | 'ready'>('idle')
  const loadSeq = useRef(0)
  const [userToDelete, setUserToDelete] = useState<User | null>(null)
  const [deleteLoading, setDeleteLoading] = useState(false)
  const [deleteError, setDeleteError] = useState<string | null>(null)
  const isDesktop = useMediaQuery('(min-width: 768px)')

  const closeSheet = useCallback(() => {
    loadSeq.current += 1
    setSheet('closed')
    setEditUser(null)
    setEditLoad('idle')
  }, [])

  const openCreate = useCallback(() => {
    loadSeq.current += 1
    setEditUser(null)
    setEditLoad('idle')
    setSheet('create')
  }, [])

  const handleSuccess = useCallback(() => {
    closeSheet()
    router.refresh()
  }, [router, closeSheet])

  const handleDeleteRequest = useCallback((user: User) => {
    setDeleteError(null)
    setUserToDelete(user)
  }, [])

  const closeDelete = useCallback(() => {
    if (deleteLoading) return
    setUserToDelete(null)
    setDeleteError(null)
  }, [deleteLoading])

  const handleDeleteConfirm = useCallback(async () => {
    if (!userToDelete) return
    setDeleteLoading(true)
    setDeleteError(null)
    const result = await deleteUserById(userToDelete.id)
    setDeleteLoading(false)
    if (!result.success) {
      setDeleteError(result.globalError ?? 'No se pudo eliminar el usuario')
      return
    }
    setUserToDelete(null)
    setDeleteError(null)
    router.refresh()
  }, [userToDelete, router])

  const handleEditUser = useCallback(async (id: string) => {
    const seq = ++loadSeq.current
    setSheet('edit')
    setEditLoad('loading')
    setEditUser(null)
    const u = await loadUserForEdit(id)
    if (seq !== loadSeq.current) return
    if (!u) {
      setEditLoad('error')
      return
    }
    setEditUser(u)
    setEditLoad('ready')
  }, [])

  const dialogOpen = sheet !== 'closed'
  const deleteOpen = userToDelete !== null
  const overlayOpen = dialogOpen || deleteOpen
  const isEditSheet = sheet === 'edit'
  const dialogTitle = isEditSheet ? 'Editar usuario' : undefined
  const dialogDescription = isEditSheet ? 'Modifica los datos del usuario.' : undefined

  const sheetBody = (
    <>
      {sheet === 'create' && (
        <CreateUserForm onSuccess={handleSuccess} onCancel={closeSheet} />
      )}
      {sheet === 'edit' && editLoad === 'loading' && (
        <p className="py-10 text-center text-sm text-slate-600">Cargando datos…</p>
      )}
      {sheet === 'edit' && editLoad === 'error' && (
        <div className="space-y-4 py-8 text-center">
          <p className="text-sm text-red-600">No se pudo cargar el usuario.</p>
          <Button type="button" variant="ghost" onClick={closeSheet}>
            Cerrar
          </Button>
        </div>
      )}
      {sheet === 'edit' && editLoad === 'ready' && editUser && (
        <CreateUserForm
          key={editUser.id}
          id="edit-user-form"
          mode="edit"
          editingUserId={editUser.id}
          initialValues={userToFormValues(editUser)}
          onSuccess={handleSuccess}
          onCancel={closeSheet}
        />
      )}
    </>
  )

  return (
    <>
      <UsersHeader onCreateUser={openCreate} />
      <div className="mt-6 min-w-0 max-w-full">
        <UsersAdminSection
          initialUsers={initialUsers}
          onEditUser={handleEditUser}
          onDeleteUser={handleDeleteRequest}
        />
      </div>

      {isDesktop ? (
        <CreateUserDialog
          open={dialogOpen}
          onOpenChange={(open) => {
            if (!open) closeSheet()
          }}
          title={dialogTitle}
          description={dialogDescription}
        >
          {sheetBody}
        </CreateUserDialog>
      ) : (
        <CreateUserDrawer
          open={dialogOpen}
          onOpenChange={(open) => {
            if (!open) closeSheet()
          }}
          title={dialogTitle}
          description={dialogDescription}
        >
          {sheetBody}
        </CreateUserDrawer>
      )}

      <DeleteUserConfirm
        open={deleteOpen}
        onClose={closeDelete}
        onConfirm={() => void handleDeleteConfirm()}
        userName={userToDelete ? getUserDisplayName(userToDelete) : ''}
        loading={deleteLoading}
        error={deleteError}
      />

      <button
        type="button"
        aria-label="Crear usuario"
        onClick={openCreate}
        className={cn(
          'fixed bottom-[max(1.5rem,env(safe-area-inset-bottom))] right-[max(1.5rem,env(safe-area-inset-right))] z-30 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-slate-800 bg-slate-900 text-white shadow-lg transition hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300 focus-visible:ring-offset-2 md:hidden',
          overlayOpen && 'pointer-events-none scale-90 opacity-0',
        )}
      >
        <Plus className="h-7 w-7" strokeWidth={2.2} aria-hidden />
      </button>
    </>
  )
}
