import { useState } from 'react';

import CategoryComposer from '@/modules/backoffice/components/CategoryComposer';
import EditorPanel from '@/modules/backoffice/components/EditorPanel';
import GalaRundown from '@/modules/backoffice/components/GalaRundown';
import ListFilters, {
  matchesListFilters,
  type NomineeTypeFilter,
} from '@/modules/backoffice/components/ListFilters';
import {
  useCategoryManagement,
  useNomineeManagement,
} from '@/modules/backoffice/hooks/useBackoffice';
import ConfirmDialog from '@/ui/ConfirmDialog';

const CategoryManagement = () => {
  const { categoriesQuery, saveMutation, deleteMutation, reorderMutation } =
    useCategoryManagement();
  const { nomineesQuery } = useNomineeManagement();
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(
    null
  );
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [typeFilter, setTypeFilter] = useState<NomineeTypeFilter>('all');
  const categories = categoriesQuery.data ?? [];
  const selectedCategory =
    categories.find(category => category.id === selectedCategoryId) ?? null;

  const selectCategory = (categoryId: number | null) => {
    saveMutation.reset();
    deleteMutation.reset();
    setSelectedCategoryId(categoryId);
    setIsEditorOpen(true);
  };

  const closeEditor = () => setIsEditorOpen(false);

  const deleteSelectedCategory = () => {
    setIsDeleteConfirmOpen(false);
    if (!selectedCategory) return;
    deleteMutation.mutate(selectedCategory.id, {
      onSuccess: () => {
        setSelectedCategoryId(null);
        closeEditor();
      },
    });
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[20rem_minmax(0,1fr)] lg:gap-8 xl:grid-cols-[24rem_minmax(0,1fr)] xl:gap-10">
      <GalaRundown
        categories={categories}
        filters={
          <ListFilters
            searchPlaceholder="Buscar categoría"
            searchText={searchText}
            typeFilter={typeFilter}
            onSearchTextChange={setSearchText}
            onTypeFilterChange={setTypeFilter}
          />
        }
        isCategoryVisible={category =>
          matchesListFilters(
            category.name,
            category.nominee_type,
            searchText,
            typeFilter
          )
        }
        selectedCategoryId={selectedCategoryId}
        isReordering={reorderMutation.isPending}
        onSelect={selectCategory}
        onReorder={categoryIds => reorderMutation.mutate(categoryIds)}
      />
      <EditorPanel
        label={selectedCategory?.name ?? 'Nueva categoría'}
        isOpen={isEditorOpen}
        onClose={closeEditor}
      >
        <CategoryComposer
          key={selectedCategoryId ?? 'new'}
          category={selectedCategory}
          nominees={nomineesQuery.data ?? []}
          isSaving={saveMutation.isPending}
          saveError={saveMutation.error ?? deleteMutation.error}
          onSave={(draft, imageFile, newNominees, onSaved) =>
            saveMutation.mutate(
              { id: selectedCategoryId, draft, imageFile, newNominees },
              {
                onSuccess: category => {
                  setSelectedCategoryId(category.id);
                  onSaved();
                  closeEditor();
                },
              }
            )
          }
          onDelete={() => setIsDeleteConfirmOpen(true)}
        />
      </EditorPanel>
      <ConfirmDialog
        title={`¿Eliminar ${selectedCategory?.name ?? ''}?`}
        message="Esta acción no se puede deshacer."
        confirmLabel="Eliminar"
        isOpen={isDeleteConfirmOpen}
        onConfirm={deleteSelectedCategory}
        onCancel={() => setIsDeleteConfirmOpen(false)}
      />
    </div>
  );
};

export default CategoryManagement;
