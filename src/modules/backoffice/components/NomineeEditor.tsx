import { type FormEvent, useState } from 'react';

import {
  type MomentDetailsDraft,
  type NomineeDraft,
} from '@/modules/backoffice/api/BackofficeApi';
import FormActions from '@/modules/backoffice/components/FormActions';
import FormField, {
  INPUT_CLASS_NAME,
} from '@/modules/backoffice/components/FormField';
import ImagePicker from '@/modules/backoffice/components/ImagePicker';
import NomineeChecklist from '@/modules/backoffice/components/NomineeChecklist';
import { NOMINEE_TYPE_LABELS } from '@/modules/backoffice/config/nomineeTypeLabels';
import {
  type MomentDetails,
  type Nominee,
  type NomineeType,
  type PersonDetails,
} from '@/modules/voting/api/VotingApi';

interface NomineeEditorProps {
  nominee: Nominee | null;
  personNominees: Nominee[];
  isSaving: boolean;
  saveError: Error | null;
  onSave: (draft: NomineeDraft, imageFile: File | null) => void;
  onDelete: () => void;
}

const EMPTY_PERSON_DETAILS: PersonDetails = {
  age: 0,
  gender: '',
  nationalities: '',
  education: '',
  experience: '',
  skills: '',
  languages: '',
  linkedin_profile: '',
};

const EMPTY_MOMENT_DETAILS: MomentDetailsDraft = {
  happened_on: '',
  people: [],
};

type PersonTextField = Exclude<keyof PersonDetails, 'age'>;

const PERSON_TEXT_FIELDS: { key: PersonTextField; label: string }[] = [
  { key: 'gender', label: 'Género' },
  { key: 'nationalities', label: 'Nacionalidades' },
  { key: 'education', label: 'Formación' },
  { key: 'experience', label: 'Experiencia' },
  { key: 'skills', label: 'Habilidades' },
  { key: 'languages', label: 'Idiomas' },
  { key: 'linkedin_profile', label: 'LinkedIn' },
];

const buildEmptyDetails = (nomineeType: NomineeType) => {
  if (nomineeType === 'person') return EMPTY_PERSON_DETAILS;
  if (nomineeType === 'moment') return EMPTY_MOMENT_DETAILS;
  return null;
};

const hasEmptyDetails = (draft: NomineeDraft) =>
  JSON.stringify(draft.details) ===
  JSON.stringify(buildEmptyDetails(draft.type));

const buildNomineeDraft = (nominee: Nominee): NomineeDraft => {
  const momentDetails =
    nominee.type === 'moment' ? (nominee.details as MomentDetails | null) : null;
  return {
    type: nominee.type,
    name: nominee.name,
    description: nominee.description ?? '',
    details: momentDetails
      ? {
          happened_on: momentDetails.happened_on,
          people: momentDetails.people.map(person => person.id),
        }
      : (nominee.details as PersonDetails | null) ??
        buildEmptyDetails(nominee.type),
  };
};

const NomineeEditor = ({
  nominee,
  personNominees,
  isSaving,
  saveError,
  onSave,
  onDelete,
}: NomineeEditorProps) => {
  const [draft, setDraft] = useState<NomineeDraft>(() =>
    nominee
      ? buildNomineeDraft(nominee)
      : {
          type: 'person',
          name: '',
          description: '',
          details: EMPTY_PERSON_DETAILS,
        }
  );
  const [imageFile, setImageFile] = useState<File | null>(null);
  const personDetails =
    draft.type === 'person' ? (draft.details as PersonDetails) : null;
  const momentDetails =
    draft.type === 'moment' ? (draft.details as MomentDetailsDraft) : null;

  const updateDraft = (changes: Partial<NomineeDraft>) =>
    setDraft(previousDraft => ({ ...previousDraft, ...changes }));

  const updateDetails = (
    changes: Partial<PersonDetails> | Partial<MomentDetailsDraft>
  ) =>
    setDraft(previousDraft => ({
      ...previousDraft,
      details: { ...previousDraft.details, ...changes } as NomineeDraft['details'],
    }));

  const submit = (event: FormEvent) => {
    event.preventDefault();
    onSave(
      { ...draft, details: hasEmptyDetails(draft) ? null : draft.details },
      imageFile
    );
  };

  return (
    <form onSubmit={submit} className="space-y-5">
      <h2 className="font-display text-3xl uppercase text-white">
        {nominee ? nominee.name : 'Nuevo nominado'}
      </h2>

      <div className="grid gap-5 sm:grid-cols-[1fr_10rem]">
        <FormField label="Nombre">
          <input
            required
            value={draft.name}
            onChange={event => updateDraft({ name: event.target.value })}
            className={INPUT_CLASS_NAME}
          />
        </FormField>
        <FormField label="Tipo">
          <select
            disabled={nominee !== null}
            value={draft.type}
            onChange={event => {
              const nomineeType = event.target.value as NomineeType;
              updateDraft({
                type: nomineeType,
                details: buildEmptyDetails(nomineeType),
              });
            }}
            className={INPUT_CLASS_NAME}
          >
            {Object.entries(NOMINEE_TYPE_LABELS).map(([nomineeType, label]) => (
              <option key={nomineeType} value={nomineeType}>
                {label}
              </option>
            ))}
          </select>
        </FormField>
      </div>

      <FormField label="Descripción">
        <textarea
          rows={3}
          value={draft.description}
          onChange={event => updateDraft({ description: event.target.value })}
          className={INPUT_CLASS_NAME}
        />
      </FormField>

      {personDetails && (
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField label="Edad">
            <input
              type="number"
              min={0}
              value={personDetails.age}
              onChange={event =>
                updateDetails({ age: Number(event.target.value) })
              }
              className={INPUT_CLASS_NAME}
            />
          </FormField>
          {PERSON_TEXT_FIELDS.map(field => (
            <FormField key={field.key} label={field.label}>
              <input
                type={field.key === 'linkedin_profile' ? 'url' : 'text'}
                value={personDetails[field.key]}
                onChange={event =>
                  updateDetails({
                    [field.key]: event.target.value,
                  } as Partial<PersonDetails>)
                }
                className={INPUT_CLASS_NAME}
              />
            </FormField>
          ))}
        </div>
      )}

      {momentDetails && (
        <>
          <FormField label="Fecha">
            <input
              type="date"
              value={momentDetails.happened_on}
              onChange={event =>
                updateDetails({ happened_on: event.target.value })
              }
              className={INPUT_CLASS_NAME}
            />
          </FormField>
          <div className="space-y-2">
            <p className="font-mono-retro text-[10px] uppercase tracking-[0.2em] text-cyan-300/70">
              Personas implicadas
            </p>
            <NomineeChecklist
              nominees={personNominees}
              selectedIds={momentDetails.people}
              onChange={selectedIds => updateDetails({ people: selectedIds })}
            />
          </div>
        </>
      )}

      <FormField label="Imagen principal">
        <ImagePicker
          currentImageUrl={
            nominee?.images.find(nomineeImage => nomineeImage.main_image)
              ?.image ?? null
          }
          selectedFile={imageFile}
          onFileChange={setImageFile}
        />
      </FormField>

      <FormActions
        isSaving={isSaving}
        saveError={saveError}
        onDelete={nominee ? onDelete : null}
      />
    </form>
  );
};

export default NomineeEditor;
