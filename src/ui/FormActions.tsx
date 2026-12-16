import { ApiError } from '@/lib/api/ApiClient';

interface FormActionsProps {
  isSaving: boolean;
  isDisabled?: boolean;
  saveError: Error | null;
  fieldsWithInlineErrors: string[];
  onDelete: (() => void) | null;
}

const GENERIC_SAVE_ERROR = 'No se ha podido guardar. Inténtalo de nuevo.';

const describeGeneralError = (
  error: Error,
  fieldsWithInlineErrors: string[]
) => {
  const fieldErrors = Object.entries(ApiError.fieldErrorsOf(error));
  if (fieldErrors.length === 0) return GENERIC_SAVE_ERROR;
  const generalMessages = fieldErrors
    .filter(([fieldPath]) => !fieldsWithInlineErrors.includes(fieldPath))
    .map(([, message]) => message);
  return generalMessages.length > 0 ? generalMessages.join(' ') : null;
};

const FormActions = ({
  isSaving,
  isDisabled = false,
  saveError,
  fieldsWithInlineErrors,
  onDelete,
}: FormActionsProps) => {
  const generalError =
    saveError && describeGeneralError(saveError, fieldsWithInlineErrors);

  return (
  <div className="space-y-3">
    {generalError && (
      <p className="text-sm text-fuchsia-300">{generalError}</p>
    )}
    <div className="flex flex-wrap gap-3">
      <button
        type="submit"
        disabled={isSaving || isDisabled}
        className="font-mono-retro h-11 rounded-lg bg-cyan-300 px-5 text-[11px] font-bold uppercase tracking-[0.15em] text-ink transition duration-200 hover:bg-cyan-200 active:scale-95 disabled:opacity-50"
      >
        {isSaving ? 'Guardando' : 'Guardar'}
      </button>
      {onDelete && (
        <button
          type="button"
          disabled={isSaving || isDisabled}
          onClick={onDelete}
          className="font-mono-retro h-11 rounded-lg bg-white/5 px-5 text-[11px] uppercase tracking-[0.15em] text-fuchsia-200 transition duration-200 hover:bg-fuchsia-400/15 active:scale-95 disabled:opacity-50"
        >
          Eliminar
        </button>
      )}
    </div>
  </div>
  );
};

export default FormActions;
