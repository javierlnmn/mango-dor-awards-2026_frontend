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

const CategoryManagement = () => {
  const { categoriesQuery, saveMutation, deleteMutation, reorderMutation } =
    useCategoryManagement();
  const { nomineesQuery } = useNomineeManagement();
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(
    null
  );
  const [searchText, setSearchText] = useState('');
  const [typeFilter, setTypeFilter] = useState<NomineeTypeFilter>('all');
  const categories = categoriesQuery.data ?? [];
  const selectedCategory =
    categories.find(category => category.id === selectedCategoryId) ?? null;

  const selectCategory = (categoryId: number | null) => {
    saveMutation.reset();
    deleteMutation.reset();
    setSelectedCategoryId(categoryId);
  };

  const deleteSelectedCategory = () => {
    if (!selectedCategory) return;
    if (!window.confirm(`¿Eliminar "${selectedCategory.name}"?`)) return;
    deleteMutation.mutate(selectedCategory.id, {
      onSuccess: () => selectCategory(null),
    });
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[24rem_minmax(0,1fr)]">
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
      <CategoryComposer
        key={selectedCategoryId ?? 'new'}
        category={selectedCategory}
        nominees={nomineesQuery.data ?? []}
        isSaving={saveMutation.isPending}
        saveError={saveMutation.error ?? deleteMutation.error}
        onSave={(draft, imageFile, newNominees) =>
          saveMutation.mutate(
            { id: selectedCategoryId, draft, imageFile, newNominees },
            { onSuccess: category => setSelectedCategoryId(category.id) }
          )
        }
        onDelete={deleteSelectedCategory}
      />
    </div>
  );
};

export default CategoryManagement;
