import { type FormEvent, useState } from 'react';

import { ApiError } from '@/lib/api/ApiClient';
import {
  type MomentDetailsDraft,
  type NomineeDraft,
} from '@/modules/backoffice/api/BackofficeApi';
import NomineeChecklist from '@/modules/backoffice/components/NomineeChecklist';
import { NOMINEE_TYPE_OPTIONS } from '@/modules/backoffice/config/nomineeTypeLabels';
import {
  type MomentDetails,
  type Nominee,
  type NomineeType,
  type PersonDetails,
} from '@/modules/voting/api/VotingApi';
import FormActions from '@/ui/FormActions';
import {
  FormField,
  FormTitle,
  SelectField,
  TextAreaField,
  TextField,
} from '@/ui/FormFields';
import ImagePicker from '@/ui/ImagePicker';

interface NomineeEditorProps {
  nominee: Nominee | null;
  personNominees: Nominee[];
  isSaving: boolean;
  saveError: Error | null;
  onSave: (
    draft: NomineeDraft,
    imageFile: File | null,
    onSaved: () => void
  ) => void;
  onDelete: () => void;
}

const EMPTY_PERSON_DETAILS: PersonDetails = {
  age: null,
  gender: '',
  nationalities: '',
  education: '',
  experience: '',
  skills: '',
  languages: '',
  linkedin_profile: '',
};

const EMPTY_MOMENT_DETAILS: MomentDetailsDraft = {
  happened_on: null,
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

const FIELDS_WITH_INLINE_ERRORS = [
  'name',
  'type',
  'description',
  'details.age',
  ...PERSON_TEXT_FIELDS.map(field => `details.${field.key}`),
  'details.happened_on',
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
  const fieldErrors = ApiError.fieldErrorsOf(saveError);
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
      imageFile,
      () => setImageFile(null)
    );
  };

  return (
    <form onSubmit={submit} className="space-y-5">
      <FormTitle>{nominee ? nominee.name : 'Nuevo nominado'}</FormTitle>

      <div className="grid gap-5 sm:grid-cols-[1fr_10rem]">
        <TextField
          label="Nombre"
          required
          value={draft.name}
          error={fieldErrors.name}
          onChange={name => updateDraft({ name })}
        />
        <SelectField
          label="Tipo"
          disabled={nominee !== null}
          value={draft.type}
          options={NOMINEE_TYPE_OPTIONS}
          error={fieldErrors.type}
          onChange={nomineeType =>
            updateDraft({
              type: nomineeType,
              details: buildEmptyDetails(nomineeType),
            })
          }
        />
      </div>

      <TextAreaField
        label="Descripción"
        rows={3}
        value={draft.description}
        error={fieldErrors.description}
        onChange={description => updateDraft({ description })}
      />

      {personDetails && (
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField
            label="Edad"
            type="number"
            min={0}
            value={personDetails.age ?? ''}
            error={fieldErrors['details.age']}
            onChange={age => updateDetails({ age: age === '' ? null : Number(age) })}
          />
          {PERSON_TEXT_FIELDS.map(field => (
            <TextField
              key={field.key}
              label={field.label}
              type={field.key === 'linkedin_profile' ? 'url' : 'text'}
              value={personDetails[field.key]}
              error={fieldErrors[`details.${field.key}`]}
              onChange={value =>
                updateDetails({ [field.key]: value } as Partial<PersonDetails>)
              }
            />
          ))}
        </div>
      )}

      {momentDetails && (
        <>
          <TextField
            label="Fecha"
            type="date"
            value={momentDetails.happened_on ?? ''}
            error={fieldErrors['details.happened_on']}
            onChange={happenedOn =>
              updateDetails({ happened_on: happenedOn || null })
            }
          />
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
          currentImageUrl={nominee?.thumbnail ?? null}
          selectedFile={imageFile}
          onFileChange={setImageFile}
        />
      </FormField>

      <FormActions
        isSaving={isSaving}
        saveError={saveError}
        fieldsWithInlineErrors={FIELDS_WITH_INLINE_ERRORS}
        onDelete={nominee ? onDelete : null}
      />
    </form>
  );
};

export default NomineeEditor;
