import { useState } from 'react';

import ManagedItemList from '@/modules/backoffice/components/ManagedItemList';
import NomineeEditor from '@/modules/backoffice/components/NomineeEditor';
import ListFilters, {
  matchesListFilters,
  type NomineeTypeFilter,
} from '@/modules/backoffice/components/ListFilters';
import { NOMINEE_TYPE_LABELS } from '@/modules/backoffice/config/nomineeTypeLabels';
import { useNomineeManagement } from '@/modules/backoffice/hooks/useBackoffice';
import { useManagedSelection } from '@/modules/backoffice/hooks/useManagedSelection';
import ConfirmDialog from '@/ui/ConfirmDialog';
import EditorPanel from '@/ui/EditorPanel';

const NomineeManagement = () => {
  const { nomineesQuery, saveMutation, deleteMutation } =
    useNomineeManagement();
  const [searchText, setSearchText] = useState('');
  const [typeFilter, setTypeFilter] = useState<NomineeTypeFilter>('all');
  const nominees = nomineesQuery.data ?? [];
  const filteredNominees = nominees.filter(nominee =>
    matchesListFilters(nominee.name, nominee.type, searchText, typeFilter)
  );
  const selection = useManagedSelection(nominees, [
    saveMutation,
    deleteMutation,
  ]);
  const selectedNominee = selection.selectedItem;

  const deleteSelectedNominee = () => {
    selection.closeDeleteConfirm();
    if (!selectedNominee) return;
    deleteMutation.mutate(selectedNominee.id, {
      onSuccess: selection.clearSelection,
    });
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[20rem_minmax(0,1fr)] lg:gap-8 xl:grid-cols-[24rem_minmax(0,1fr)] xl:gap-10">
      <ManagedItemList
        title="Nominados"
        filters={
          <ListFilters
            searchPlaceholder="Buscar nominado"
            searchText={searchText}
            typeFilter={typeFilter}
            onSearchTextChange={setSearchText}
            onTypeFilterChange={setTypeFilter}
          />
        }
        emptyMessage="Ningún nominado coincide con la búsqueda."
        isLoading={nomineesQuery.isPending}
        items={filteredNominees.map(nominee => ({
          id: nominee.id,
          title: nominee.name,
          subtitle: NOMINEE_TYPE_LABELS[nominee.type],
        }))}
        selectedId={selection.selectedId}
        createLabel="Nuevo nominado"
        onSelect={selection.select}
      />
      <EditorPanel
        label={selectedNominee?.name ?? 'Nuevo nominado'}
        isOpen={selection.isEditorOpen}
        onClose={selection.closeEditor}
      >
        <NomineeEditor
          key={selection.selectedId ?? 'new'}
          nominee={selectedNominee}
          personNominees={nominees.filter(nominee => nominee.type === 'person')}
          isSaving={saveMutation.isPending}
          saveError={saveMutation.error ?? deleteMutation.error}
          onSave={(draft, imageFile, onSaved) =>
            saveMutation.mutate(
              { id: selection.selectedId, draft, imageFile },
              {
                onSuccess: nominee => {
                  onSaved();
                  selection.showSavedItem(nominee.id);
                },
              }
            )
          }
          onDelete={selection.openDeleteConfirm}
        />
      </EditorPanel>
      <ConfirmDialog
        title={`¿Eliminar ${selectedNominee?.name ?? ''}?`}
        message="Esta acción no se puede deshacer."
        confirmLabel="Eliminar"
        isOpen={selection.isDeleteConfirmOpen}
        onConfirm={deleteSelectedNominee}
        onCancel={selection.closeDeleteConfirm}
      />
    </div>
  );
};

export default NomineeManagement;
