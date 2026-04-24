'use client'

import { useCallback, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import type { Role } from '../types'
import { useMediaQuery } from '@/hooks/use-media-query'
import RolesHeader from './roles-header'
import RolesAdminSection from './roles-admin-section'
import RolesDialog from './roles-dialog'
import RolesDrawer from './roles-drawer'
import CreateRoleForm from './create-role-form'
import DeleteRolesConfirm from './delete-roles-confirm'
import { deleteRoleById, loadRoleForEdit } from '../actions'
import { getRoleDisplayName } from '../types'
import { roleToFormValues } from '../role-to-form-values'

type Sheet = 'closed' | 'create' | 'edit'

type AdminRolesClientProps = {
  initialRoles: Role[]
}

export default function AdminRolesClient({ initialRoles }: AdminRolesClientProps) {
  const router = useRouter()
  const [sheet, setSheet] = useState<Sheet>('closed')
  const [editRole, setEditRole] = useState<Role | null>(null)
  const [editLoad, setEditLoad] = useState<'idle' | 'loading' | 'error' | 'ready'>('idle')
  const loadSeq = useRef(0)
  const [roleToDelete, setRoleToDelete] = useState<Role | null>(null)
  const [deleteLoading, setDeleteLoading] = useState(false)
  const [deleteError, setDeleteError] = useState<string | null>(null)
  const isDesktop = useMediaQuery('(min-width: 768px)')

  const closeSheet = useCallback(() => {
    loadSeq.current += 1
    setSheet('closed')
    setEditRole(null)
    setEditLoad('idle')
  }, [])

  const openCreate = useCallback(() => {
    loadSeq.current += 1
    setEditRole(null)
    setEditLoad('idle')
    setSheet('create')
  }, [])

  const handleSuccess = useCallback(() => {
    closeSheet()
    router.refresh()
  }, [router, closeSheet])

  const handleDeleteRequest = useCallback((role: Role) => {
    setDeleteError(null)
    setRoleToDelete(role)
  }, [])

  const closeDelete = useCallback(() => {
    if (deleteLoading) return
    setRoleToDelete(null)
    setDeleteError(null)
  }, [deleteLoading])

  const handleDeleteConfirm = useCallback(async () => {
    if (!roleToDelete) return
    setDeleteLoading(true)
    setDeleteError(null)
    const result = await deleteRoleById(roleToDelete.role_id)
    setDeleteLoading(false)
    if (!result.success) {
      setDeleteError(result.globalError ?? 'No se pudo eliminar el rol')
      return
    }
    setRoleToDelete(null)
    setDeleteError(null)
    router.refresh()
  }, [roleToDelete, router])

  const handleEditRole = useCallback(async (id: string) => {
    const seq = ++loadSeq.current
    setSheet('edit')
    setEditLoad('loading')
    setEditRole(null)
    const r = await loadRoleForEdit(id)
    if (seq !== loadSeq.current) return
    if (!r) {
      setEditLoad('error')
      return
    }
    setEditRole(r)
    setEditLoad('ready')
  }, [])

  const dialogOpen = sheet !== 'closed'
  const deleteOpen = roleToDelete !== null
  const overlayOpen = dialogOpen || deleteOpen
  const isEditSheet = sheet === 'edit'
  const dialogTitle = isEditSheet ? 'Editar rol' : undefined
  const dialogDescription = isEditSheet ? 'Modifica los datos del rol.' : undefined

  const sheetBody = (
    <>
      {sheet === 'create' && (
        <CreateRoleForm onSuccess={handleSuccess} onCancel={closeSheet} />
      )}
      {sheet === 'edit' && editLoad === 'loading' && (
        <p className="py-10 text-center text-sm text-slate-600">Cargando datos…</p>
      )}
      {sheet === 'edit' && editLoad === 'error' && (
        <div className="space-y-4 py-8 text-center">
          <p className="text-sm text-red-600">No se pudo cargar el rol.</p>
          <Button type="button" variant="ghost" onClick={closeSheet}>
            Cerrar
          </Button>
        </div>
      )}
      {sheet === 'edit' && editLoad === 'ready' && editRole && (
        <CreateRoleForm
          key={editRole.role_id}
          id="edit-role-form"
          mode="edit"
          editingRoleId={editRole.role_id}
          initialValues={roleToFormValues(editRole)}
          onSuccess={handleSuccess}
          onCancel={closeSheet}
        />
      )}
    </>
  )

  return (
    <>
      <RolesHeader onCreateRole={openCreate} overlayOpen={overlayOpen} />
      <div className="mt-6 min-w-0 max-w-full">
        <RolesAdminSection
          initialRoles={initialRoles}
          onEditRole={handleEditRole}
          onDeleteRole={handleDeleteRequest}
          onCreateRole={openCreate}
        />
      </div>

      {isDesktop ? (
        <RolesDialog
          open={dialogOpen}
          onOpenChange={(open) => {
            if (!open) closeSheet()
          }}
          title={dialogTitle}
          description={dialogDescription}
        >
          {sheetBody}
        </RolesDialog>
      ) : (
        <RolesDrawer
          open={dialogOpen}
          onOpenChange={(open) => {
            if (!open) closeSheet()
          }}
          title={dialogTitle}
          description={dialogDescription}
        >
          {sheetBody}
        </RolesDrawer>
      )}

      <DeleteRolesConfirm
        open={deleteOpen}
        onClose={closeDelete}
        onConfirm={() => void handleDeleteConfirm()}
        roleName={roleToDelete ? getRoleDisplayName(roleToDelete) : ''}
        loading={deleteLoading}
        error={deleteError}
      />
    </>
  )
}
