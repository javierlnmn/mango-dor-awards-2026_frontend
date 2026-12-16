import { type FormEvent, useState } from 'react';

import { ApiError } from '@/lib/api/ApiClient';
import { type SiteParameters } from '@/modules/backoffice/api/BackofficeApi';
import FormActions from '@/ui/FormActions';
import { FormTitle, TextField } from '@/ui/FormFields';

interface SiteParametersFormProps {
  siteParameters: SiteParameters;
  isSaving: boolean;
  saveError: Error | null;
  isSaved: boolean;
  onSave: (siteParameters: SiteParameters) => void;
}

const FIELDS_WITH_INLINE_ERRORS = ['voting_unlock_datetime'];

const toLocalDateTimeValue = (isoDateTime: string | null) => {
  if (!isoDateTime) return '';
  const dateTime = new Date(isoDateTime);
  const timezoneOffsetMs = dateTime.getTimezoneOffset() * 60_000;
  return new Date(dateTime.getTime() - timezoneOffsetMs)
    .toISOString()
    .slice(0, 16);
};

const toIsoDateTime = (localDateTimeValue: string) =>
  localDateTimeValue ? new Date(localDateTimeValue).toISOString() : null;

const SiteParametersForm = ({
  siteParameters,
  isSaving,
  saveError,
  isSaved,
  onSave,
}: SiteParametersFormProps) => {
  const fieldErrors = ApiError.fieldErrorsOf(saveError);
  const [votingUnlockValue, setVotingUnlockValue] = useState(() =>
    toLocalDateTimeValue(siteParameters.voting_unlock_datetime)
  );

  const submit = (event: FormEvent) => {
    event.preventDefault();
    onSave({ voting_unlock_datetime: toIsoDateTime(votingUnlockValue) });
  };

  return (
    <form onSubmit={submit} className="mx-auto max-w-xl space-y-6">
      <FormTitle>Ajustes de la gala</FormTitle>
      <div className="space-y-2">
        <TextField
          label="Apertura de la votación"
          type="datetime-local"
          value={votingUnlockValue}
          onChange={setVotingUnlockValue}
          error={fieldErrors.voting_unlock_datetime}
        />
        <p className="text-xs text-white/45">
          Hora de tu dispositivo. Déjalo vacío para anunciar la fecha más
          adelante. Hasta esa hora no se puede abrir ninguna categoría.
        </p>
      </div>
      {isSaved && <p className="text-sm text-cyan-100">Ajustes guardados.</p>}
      <FormActions
        isSaving={isSaving}
        saveError={saveError}
        fieldsWithInlineErrors={FIELDS_WITH_INLINE_ERRORS}
        onDelete={null}
      />
    </form>
  );
};

export default SiteParametersForm;
