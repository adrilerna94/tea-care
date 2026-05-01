'use client'

import { useDeferredValue, useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import type { Category } from '../types'
import CategoriesHeader from './categories-header'
import CategoriesFilters from './categories-filters'
import CategoriesTable from './categories-table'
import CreateCategoryDialog from './create-category-dialog'
import DeleteCategoryConfirm from './delete-category-confirm'
import { deleteCategory } from '../actions'

type CategoriesAdminSectionProps = {
  initialCategories: Category[]
}

export default function CategoriesAdminSection({
  initialCategories,
}: CategoriesAdminSectionProps) {
  const router = useRouter()
  const [search, setSearch] = useState('')
  const deferredSearch = useDeferredValue(search)

  const [dialogOpen, setDialogOpen] = useState(false)
  const [dialogMode, setDialogMode] = useState<'create' | 'edit'>('create')
  const [editingCategory, setEditingCategory] = useState<Category | null>(null)

  const [deletingCategory, setDeletingCategory] = useState<Category | null>(null)
  const [deleteLoading, setDeleteLoading] = useState(false)
  const [deleteError, setDeleteError] = useState<string | null>(null)

  const filteredCategories = useMemo(() => {
    const q = deferredSearch.trim().toLowerCase()
    if (!q) return initialCategories

    return initialCategories.filter((category) =>
      `${category.name} ${category.urlImage ?? ''}`.toLowerCase().includes(q),
    )
  }, [initialCategories, deferredSearch])

  const handleOpenCreate = () => {
    setDialogMode('create')
    setEditingCategory(null)
    setDialogOpen(true)
  }

  const handleOpenEdit = (category: Category) => {
    setDialogMode('edit')
    setEditingCategory(category)
    setDialogOpen(true)
  }

  const handleCloseDialog = () => {
    setDialogOpen(false)
    setEditingCategory(null)
  }

  const handleOpenDelete = (category: Category) => {
    setDeleteError(null)
    setDeletingCategory(category)
  }

  const handleCloseDelete = () => {
    if (deleteLoading) return
    setDeletingCategory(null)
    setDeleteError(null)
  }

  const handleConfirmDelete = async () => {
    if (!deletingCategory) return
    setDeleteLoading(true)
    setDeleteError(null)
    const result = await deleteCategory(deletingCategory.id)
    setDeleteLoading(false)
    if (!result.success) {
      setDeleteError(result.globalError ?? 'No se pudo borrar la categoría')
      return
    }
    setDeletingCategory(null)
    setDeleteError(null)
    router.refresh()
  }

  return (
    <div className="min-w-0 max-w-full">
      <CategoriesHeader onCreateCategory={handleOpenCreate} />
      <CategoriesFilters search={search} onSearchChange={setSearch} />
      <CategoriesTable
        categories={filteredCategories}
        onEditCategory={handleOpenEdit}
        onDeleteCategory={handleOpenDelete}
      />

      <CreateCategoryDialog
        open={dialogOpen}
        mode={dialogMode}
        category={editingCategory}
        onClose={handleCloseDialog}
        onSuccess={() => {
          handleCloseDialog()
          router.refresh()
        }}
      />

      <DeleteCategoryConfirm
        open={Boolean(deletingCategory)}
        category={deletingCategory}
        onClose={handleCloseDelete}
        onConfirm={() => void handleConfirmDelete()}
        loading={deleteLoading}
        error={deleteError}
      />
    </div>
  )
}
