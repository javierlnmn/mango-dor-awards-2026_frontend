import { useState } from 'react';

import ManagedItemList from '@/modules/backoffice/components/ManagedItemList';
import EditorPanel from '@/modules/backoffice/components/EditorPanel';
import NomineeEditor from '@/modules/backoffice/components/NomineeEditor';
import ListFilters, {
  matchesListFilters,
  type NomineeTypeFilter,
} from '@/modules/backoffice/components/ListFilters';
import { NOMINEE_TYPE_LABELS } from '@/modules/backoffice/config/nomineeTypeLabels';
import { useNomineeManagement } from '@/modules/backoffice/hooks/useBackoffice';

const NomineeManagement = () => {
  const { nomineesQuery, saveMutation, deleteMutation } =
    useNomineeManagement();
  const [selectedNomineeId, setSelectedNomineeId] = useState<number | null>(
    null
  );
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [typeFilter, setTypeFilter] = useState<NomineeTypeFilter>('all');
  const nominees = nomineesQuery.data ?? [];
  const filteredNominees = nominees.filter(nominee =>
    matchesListFilters(nominee.name, nominee.type, searchText, typeFilter)
  );
  const selectedNominee =
    nominees.find(nominee => nominee.id === selectedNomineeId) ?? null;

  const selectNominee = (nomineeId: number | null) => {
    saveMutation.reset();
    deleteMutation.reset();
    setSelectedNomineeId(nomineeId);
    setIsEditorOpen(true);
  };

  const closeEditor = () => setIsEditorOpen(false);

  const deleteSelectedNominee = () => {
    if (!selectedNominee) return;
    if (!window.confirm(`¿Eliminar "${selectedNominee.name}"?`)) return;
    deleteMutation.mutate(selectedNominee.id, {
      onSuccess: () => {
        setSelectedNomineeId(null);
        closeEditor();
      },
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
        items={filteredNominees.map(nominee => ({
          id: nominee.id,
          title: nominee.name,
          subtitle: NOMINEE_TYPE_LABELS[nominee.type],
        }))}
        selectedId={selectedNomineeId}
        createLabel="Nuevo nominado"
        onSelect={selectNominee}
      />
      <EditorPanel
        label={selectedNominee?.name ?? 'Nuevo nominado'}
        isOpen={isEditorOpen}
        onClose={closeEditor}
      >
        <NomineeEditor
          key={selectedNomineeId ?? 'new'}
          nominee={selectedNominee}
          personNominees={nominees.filter(nominee => nominee.type === 'person')}
          isSaving={saveMutation.isPending}
          saveError={saveMutation.error ?? deleteMutation.error}
          onSave={(draft, imageFile, onSaved) =>
            saveMutation.mutate(
              { id: selectedNomineeId, draft, imageFile },
              {
                onSuccess: nominee => {
                  setSelectedNomineeId(nominee.id);
                  onSaved();
                  closeEditor();
                },
              }
            )
          }
          onDelete={deleteSelectedNominee}
        />
      </EditorPanel>
    </div>
  );
};

export default NomineeManagement;
