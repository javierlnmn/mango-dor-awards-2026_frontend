import { useState } from 'react';

interface ResettableMutation {
  reset: () => void;
}

export const useManagedSelection = <Item extends { id: number }>(
  items: Item[],
  mutationsToReset: ResettableMutation[]
) => {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);

  const closeEditor = () => setIsEditorOpen(false);

  return {
    selectedId,
    selectedItem: items.find(item => item.id === selectedId) ?? null,
    isEditorOpen,
    isDeleteConfirmOpen,
    select: (itemId: number | null) => {
      mutationsToReset.forEach(mutation => mutation.reset());
      setSelectedId(itemId);
      setIsEditorOpen(true);
    },
    closeEditor,
    showSavedItem: (itemId: number) => {
      setSelectedId(itemId);
      closeEditor();
    },
    clearSelection: () => {
      setSelectedId(null);
      closeEditor();
    },
    openDeleteConfirm: () => setIsDeleteConfirmOpen(true),
    closeDeleteConfirm: () => setIsDeleteConfirmOpen(false),
  };
};
