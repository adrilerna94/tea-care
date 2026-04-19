'use client'

import { useDeferredValue, useMemo, useState } from 'react'
import type { Category } from '../types'
import type { CreateCategoryFormValues } from '../schemas/create-category-schema'
import CategoriesHeader from './categories-header'
import CategoriesFilters from './categories-filters'
import CategoriesTable from './categories-table'
import CreateCategoryDialog from './create-category-dialog'
import DeleteCategoryConfirm from './delete-category-confirm'

type CategoriesAdminSectionProps = {
  initialCategories: Category[]
}

export default function CategoriesAdminSection({
  initialCategories,
}: CategoriesAdminSectionProps) {
  const [categories, setCategories] = useState<Category[]>(initialCategories)
  const [search, setSearch] = useState('')
  const deferredSearch = useDeferredValue(search)

  const [dialogOpen, setDialogOpen] = useState(false)
  const [dialogMode, setDialogMode] = useState<'create' | 'edit'>('create')
  const [editingCategory, setEditingCategory] = useState<Category | null>(null)

  const [deletingCategory, setDeletingCategory] = useState<Category | null>(null)

  const filteredCategories = useMemo(() => {
    const q = deferredSearch.trim().toLowerCase()
    if (!q) return categories

    return categories.filter((category) =>
      `${category.name} ${category.urlImage ?? ''}`.toLowerCase().includes(q),
    )
  }, [categories, deferredSearch])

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

  const handleSubmitCategory = (values: CreateCategoryFormValues) => {
    if (dialogMode === 'create') {
      const nextId =
        categories.length > 0
          ? Math.max(...categories.map((category) => category.id)) + 1
          : 1

      const newCategory: Category = {
        id: nextId,
        name: values.name,
        urlImage: values.urlImage || null,
      }

      setCategories((prev) => [newCategory, ...prev])
    } else if (editingCategory) {
      setCategories((prev) =>
        prev.map((category) =>
          category.id === editingCategory.id
            ? {
                ...category,
                name: values.name,
                urlImage: values.urlImage || null,
              }
            : category,
        ),
      )
    }

    handleCloseDialog()
  }

  const handleOpenDelete = (category: Category) => {
    setDeletingCategory(category)
  }

  const handleCloseDelete = () => {
    setDeletingCategory(null)
  }

  const handleConfirmDelete = () => {
    if (!deletingCategory) return

    setCategories((prev) =>
      prev.filter((category) => category.id !== deletingCategory.id),
    )
    setDeletingCategory(null)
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
        onSubmit={handleSubmitCategory}
      />

      <DeleteCategoryConfirm
        open={Boolean(deletingCategory)}
        category={deletingCategory}
        onClose={handleCloseDelete}
        onConfirm={handleConfirmDelete}
      />
    </div>
  )
}
