import { type FormEvent, useState } from 'react';
import { FiX } from 'react-icons/fi';

import { ApiError } from '@/lib/api/ApiClient';
import { type CategoryDraft } from '@/modules/backoffice/api/BackofficeApi';
import { NOMINEE_TYPE_OPTIONS } from '@/modules/backoffice/config/nomineeTypeLabels';
import { type NewNominee } from '@/modules/backoffice/hooks/useBackoffice';
import {
  type Nominee,
  type NomineeType,
  type VotingCategory,
} from '@/modules/voting/api/VotingApi';
import NomineeAvatar from '@/modules/voting/components/NomineeAvatar';
import FormActions from '@/ui/FormActions';
import {
  FormField,
  FormTitle,
  INPUT_CLASS_NAME,
  SelectField,
  TextAreaField,
  TextField,
} from '@/ui/FormFields';
import ImagePicker from '@/ui/ImagePicker';

interface CategoryComposerProps {
  category: VotingCategory | null;
  nominees: Nominee[];
  isSaving: boolean;
  saveError: Error | null;
  onSave: (
    draft: CategoryDraft,
    imageFile: File | null,
    newNominees: NewNominee[],
    onSaved: () => void
  ) => void;
  onDelete: () => void;
}

const EMPTY_CATEGORY_DRAFT: CategoryDraft = {
  code: '',
  name: '',
  nominee_type: 'person',
  description: '',
  nominees: [],
};

const FILE_INPUT_CLASS_NAME =
  'text-sm text-white/60 file:mr-3 file:rounded-lg file:border-0 file:bg-white/10 file:px-3 file:py-2 file:text-white';

const buildCategoryDraft = (category: VotingCategory): CategoryDraft => ({
  code: category.code,
  name: category.name,
  nominee_type: category.nominee_type,
  description: category.description ?? '',
  nominees: category.nominees.map(nominee => nominee.id),
});

const FIELDS_WITH_INLINE_ERRORS = ['name', 'code', 'nominee_type', 'description'];

const CategoryComposer = ({
  category,
  nominees,
  isSaving,
  saveError,
  onSave,
  onDelete,
}: CategoryComposerProps) => {
  const fieldErrors = ApiError.fieldErrorsOf(saveError);
  const [draft, setDraft] = useState(() =>
    category ? buildCategoryDraft(category) : EMPTY_CATEGORY_DRAFT
  );
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [newNominees, setNewNominees] = useState<NewNominee[]>([]);
  const [newNomineeName, setNewNomineeName] = useState('');
  const [newNomineeImageFile, setNewNomineeImageFile] = useState<File | null>(
    null
  );
  const isLocked = !category || category.voting_status === 'locked';
  const selectedNominees = draft.nominees.flatMap(nomineeId => {
    const nominee = nominees.find(candidate => candidate.id === nomineeId);
    return nominee ? [nominee] : [];
  });
  const availableNominees = nominees.filter(
    nominee =>
      nominee.type === draft.nominee_type &&
      !draft.nominees.includes(nominee.id)
  );

  const updateDraft = (changes: Partial<CategoryDraft>) =>
    setDraft(previousDraft => ({ ...previousDraft, ...changes }));

  const changeNomineeType = (nomineeType: NomineeType) => {
    updateDraft({ nominee_type: nomineeType, nominees: [] });
    setNewNominees([]);
  };

  const addNewNominee = () => {
    const name = newNomineeName.trim();
    if (!name) return;
    setNewNominees([...newNominees, { name, imageFile: newNomineeImageFile }]);
    setNewNomineeName('');
    setNewNomineeImageFile(null);
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    onSave(draft, imageFile, newNominees, () => {
      setImageFile(null);
      setNewNominees([]);
    });
  };

  return (
    <form onSubmit={submit} className="space-y-6">
      <FormTitle>{category ? category.name : 'Nueva categoría'}</FormTitle>
      {!isLocked && (
        <p className="text-sm text-fuchsia-200">
          Esta categoría ya se ha emitido. Solo se pueden editar las categorías
          bloqueadas.
        </p>
      )}

      <fieldset disabled={!isLocked} className="space-y-6">
        <div className="grid gap-5 sm:grid-cols-[1fr_6rem_10rem]">
          <TextField
            label="Nombre"
            required
            value={draft.name}
            error={fieldErrors.name}
            onChange={name => updateDraft({ name })}
          />
          <TextField
            label="Código"
            required
            maxLength={3}
            value={draft.code}
            error={fieldErrors.code}
            onChange={code => updateDraft({ code: code.toUpperCase() })}
          />
          <SelectField
            label="Tipo"
            value={draft.nominee_type}
            options={NOMINEE_TYPE_OPTIONS}
            onChange={changeNomineeType}
            error={fieldErrors.nominee_type}
          />
        </div>

        <TextAreaField
          label="Descripción"
          rows={2}
          value={draft.description}
          error={fieldErrors.description}
          onChange={description => updateDraft({ description })}
        />

        <FormField label="Imagen de la categoría">
          <ImagePicker
            currentImageUrl={category?.thumbnail ?? null}
            selectedFile={imageFile}
            disabled={!isLocked}
            onFileChange={setImageFile}
          />
        </FormField>
      </fieldset>

        <section className="space-y-3">
          <h3 className="font-mono-retro text-[11px] uppercase tracking-[0.25em] text-cyan-300/80">
            Nominados
          </h3>

          <ul className="space-y-2">
            {selectedNominees.map(nominee => (
              <li
                key={nominee.id}
                className="flex items-center gap-3 rounded-lg bg-white/5 p-2"
              >
                <NomineeAvatar nominee={nominee} className="h-10 w-10" />
                <span className="min-w-0 flex-1 truncate text-sm text-white">
                  {nominee.name}
                </span>
                {isLocked && (
                  <button
                    type="button"
                    aria-label={`Quitar a ${nominee.name}`}
                    onClick={() =>
                      updateDraft({
                        nominees: draft.nominees.filter(
                          nomineeId => nomineeId !== nominee.id
                        ),
                      })
                    }
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-white/50 hover:bg-white/5 hover:text-fuchsia-200"
                  >
                    <FiX />
                  </button>
                )}
              </li>
            ))}
            {newNominees.map((newNominee, newNomineeIndex) => (
              <li
                key={`${newNominee.name}-${newNomineeIndex}`}
                className="flex items-center gap-3 rounded-lg border border-dashed border-cyan-300/30 p-2"
              >
                <span className="font-mono-retro flex h-10 w-10 items-center justify-center text-[9px] uppercase text-cyan-300">
                  Nuevo
                </span>
                <span className="min-w-0 flex-1 truncate text-sm text-white">
                  {newNominee.name}
                </span>
                <button
                  type="button"
                  aria-label={`Quitar a ${newNominee.name}`}
                  onClick={() =>
                    setNewNominees(
                      newNominees.filter(
                        (_, candidateIndex) => candidateIndex !== newNomineeIndex
                      )
                    )
                  }
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-white/50 hover:bg-white/5 hover:text-fuchsia-200"
                >
                  <FiX />
                </button>
              </li>
            ))}
          </ul>

          {isLocked && (
          <>
          <div className="grid gap-3 rounded-lg bg-white/5 p-3 sm:grid-cols-[1fr_auto_auto] sm:items-center">
            <input
              placeholder="Nombre del nuevo nominado"
              aria-label="Nombre del nuevo nominado"
              value={newNomineeName}
              onChange={event => setNewNomineeName(event.target.value)}
              onKeyDown={event => {
                if (event.key !== 'Enter') return;
                event.preventDefault();
                addNewNominee();
              }}
              className={INPUT_CLASS_NAME}
            />
            <input
              key={newNominees.length}
              type="file"
              accept="image/*"
              aria-label="Imagen del nuevo nominado"
              onChange={event =>
                setNewNomineeImageFile(event.target.files?.[0] ?? null)
              }
              className={FILE_INPUT_CLASS_NAME}
            />
            <button
              type="button"
              onClick={addNewNominee}
              className="font-mono-retro h-11 rounded-lg bg-white/10 px-4 text-[11px] uppercase tracking-[0.15em] text-white transition-colors hover:bg-cyan-400/20"
            >
              Añadir
            </button>
          </div>

          {availableNominees.length > 0 && (
            <select
              aria-label="Añadir un nominado existente"
              value=""
              onChange={event =>
                updateDraft({
                  nominees: [...draft.nominees, Number(event.target.value)],
                })
              }
              className={INPUT_CLASS_NAME}
            >
              <option value="" disabled>
                Añadir un nominado existente
              </option>
              {availableNominees.map(nominee => (
                <option key={nominee.id} value={nominee.id}>
                  {nominee.name}
                </option>
              ))}
            </select>
          )}
          </>
          )}
        </section>

      <FormActions
        isSaving={isSaving}
        isDisabled={!isLocked}
        saveError={saveError}
        fieldsWithInlineErrors={FIELDS_WITH_INLINE_ERRORS}
        onDelete={category ? onDelete : null}
      />
    </form>
  );
};

export default CategoryComposer;
