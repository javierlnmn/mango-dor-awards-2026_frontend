import { useState } from 'react';

import CategoryComposer from '@/modules/backoffice/components/CategoryComposer';
import GalaRundown from '@/modules/backoffice/components/GalaRundown';
import ListFilters, {
  matchesListFilters,
  type NomineeTypeFilter,
} from '@/modules/backoffice/components/ListFilters';
import {
  useCategoryManagement,
  useNomineeManagement,
} from '@/modules/backoffice/hooks/useBackoffice';
import { useManagedSelection } from '@/modules/backoffice/hooks/useManagedSelection';
import ConfirmDialog from '@/ui/ConfirmDialog';
import EditorPanel from '@/ui/EditorPanel';

const CategoryManagement = () => {
  const { categoriesQuery, saveMutation, deleteMutation, reorderMutation } =
    useCategoryManagement();
  const { nomineesQuery } = useNomineeManagement();
  const [searchText, setSearchText] = useState('');
  const [typeFilter, setTypeFilter] = useState<NomineeTypeFilter>('all');
  const categories = categoriesQuery.data ?? [];
  const selection = useManagedSelection(categories, [
    saveMutation,
    deleteMutation,
  ]);
  const selectedCategory = selection.selectedItem;

  const deleteSelectedCategory = () => {
    selection.closeDeleteConfirm();
    if (!selectedCategory) return;
    deleteMutation.mutate(selectedCategory.id, {
      onSuccess: selection.clearSelection,
    });
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[20rem_minmax(0,1fr)] lg:gap-8 xl:grid-cols-[24rem_minmax(0,1fr)] xl:gap-10">
      <GalaRundown
        categories={categories}
        isLoading={categoriesQuery.isPending}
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
        selectedCategoryId={selection.selectedId}
        isReordering={reorderMutation.isPending}
        onSelect={selection.select}
        onReorder={categoryIds => reorderMutation.mutate(categoryIds)}
      />
      <EditorPanel
        label={selectedCategory?.name ?? 'Nueva categoría'}
        isOpen={selection.isEditorOpen}
        onClose={selection.closeEditor}
      >
        <CategoryComposer
          key={selection.selectedId ?? 'new'}
          category={selectedCategory}
          nominees={nomineesQuery.data ?? []}
          isSaving={saveMutation.isPending}
          saveError={saveMutation.error ?? deleteMutation.error}
          onSave={(draft, imageFile, newNominees, onSaved) =>
            saveMutation.mutate(
              { id: selection.selectedId, draft, imageFile, newNominees },
              {
                onSuccess: category => {
                  onSaved();
                  selection.showSavedItem(category.id);
                },
              }
            )
          }
          onDelete={selection.openDeleteConfirm}
        />
      </EditorPanel>
      <ConfirmDialog
        title={`¿Eliminar ${selectedCategory?.name ?? ''}?`}
        message="Esta acción no se puede deshacer."
        confirmLabel="Eliminar"
        isOpen={selection.isDeleteConfirmOpen}
        onConfirm={deleteSelectedCategory}
        onCancel={selection.closeDeleteConfirm}
      />
    </div>
  );
};

export default CategoryManagement;
