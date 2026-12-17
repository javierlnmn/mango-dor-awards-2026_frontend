import { useState } from 'react';
import { FiSearch, FiTrash2 } from 'react-icons/fi';

import { ApiError } from '@/lib/api/ApiClient';
import { cn } from '@/lib/cn';
import { useAuth } from '@/modules/auth/hooks/useAuth';
import { type WhitelistedEmail } from '@/modules/backoffice/api/BackofficeApi';
import { useWhitelistManagement } from '@/modules/backoffice/hooks/useBackoffice';
import Checkbox from '@/ui/Checkbox';
import ConfirmDialog from '@/ui/ConfirmDialog';
import { INPUT_CLASS_NAME } from '@/ui/FormFields';
import { SkeletonBar, SkeletonList } from '@/ui/Skeleton';
import TagInput from '@/ui/TagInput';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const isValidEmail = (email: string) => EMAIL_PATTERN.test(email);

const describeError = (error: Error, fallbackMessage: string) =>
  error instanceof ApiError && error.messages.length > 0
    ? error.messages.join(' ')
    : fallbackMessage;

const WHITELIST_ROW_SKELETON = (
  <div className="flex items-center gap-3 py-2">
    <span className="min-w-0 flex-1">
      <SkeletonBar className="h-3.5 w-3/5" />
    </span>
    <SkeletonBar className="h-5 w-16" />
    <span className="flex h-11 w-11 items-center justify-center">
      <SkeletonBar className="h-4 w-4" />
    </span>
  </div>
);

const WhitelistManagement = () => {
  const { currentUser } = useAuth();
  const { whitelistQuery, addMutation, staffAccessMutation, deleteMutation } =
    useWhitelistManagement();
  const [pendingEmails, setPendingEmails] = useState<string[]>([]);
  const [searchText, setSearchText] = useState('');
  const [emailToDelete, setEmailToDelete] = useState<WhitelistedEmail | null>(
    null
  );

  const whitelistedEmails = whitelistQuery.data ?? [];
  const validPendingEmails = pendingEmails.filter(isValidEmail);
  const filteredEmails = whitelistedEmails.filter(whitelistedEmail =>
    whitelistedEmail.email.includes(searchText.trim().toLowerCase())
  );

  const changePendingEmails = (emails: string[]) => {
    addMutation.reset();
    setPendingEmails(emails);
  };

  const addPendingEmails = () =>
    addMutation.mutate(validPendingEmails, {
      onSuccess: () => setPendingEmails([]),
    });

  const deleteSelectedEmail = () => {
    if (!emailToDelete) return;
    deleteMutation.mutate(emailToDelete.id, {
      onSuccess: () => setEmailToDelete(null),
    });
  };

  return (
    <div className="max-w-3xl space-y-10">
      <section className="space-y-3">
        <h2 className="font-display text-2xl uppercase text-white">
          Añadir invitados
        </h2>
        <p className="text-sm text-white/55">
          Escribe o pega los correos separados por espacios, comas o saltos de
          línea.
        </p>
        <TagInput
          label="Correos de los invitados"
          placeholder="ana@gmail.com luis@gmail.com"
          tags={pendingEmails}
          isTagValid={isValidEmail}
          onTagsChange={changePendingEmails}
        />
        {pendingEmails.length > validPendingEmails.length && (
          <p className="text-sm text-fuchsia-300">
            Los correos tachados no son válidos y no se añadirán.
          </p>
        )}
        {addMutation.error && (
          <p className="text-sm text-fuchsia-300">
            {describeError(
              addMutation.error,
              'No se han podido añadir los correos. Inténtalo de nuevo.'
            )}
          </p>
        )}
        {addMutation.data && (
          <p className="text-sm text-cyan-100">
            {addMutation.data.added_emails.length} añadidos
            {addMutation.data.skipped_emails.length > 0 &&
              `, ${addMutation.data.skipped_emails.length} ya estaban en la lista`}
            .
          </p>
        )}
        <button
          type="button"
          disabled={validPendingEmails.length === 0 || addMutation.isPending}
          onClick={addPendingEmails}
          className="font-mono-retro h-11 rounded-lg bg-cyan-300 px-5 text-[11px] font-bold uppercase tracking-[0.15em] text-ink transition duration-200 hover:bg-cyan-200 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 disabled:active:scale-100"
        >
          {validPendingEmails.length === 1
            ? 'Añadir 1 correo'
            : `Añadir ${validPendingEmails.length} correos`}
        </button>
      </section>

      <section className="space-y-4">
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="font-display text-2xl uppercase text-white">
            Invitados
          </h2>
          <span className="font-mono-retro text-[11px] uppercase tracking-[0.2em] text-white/45">
            {whitelistedEmails.length} en la lista
          </span>
        </div>
        <label className="relative block">
          <FiSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
          <input
            type="search"
            placeholder="Buscar correo"
            aria-label="Buscar correo"
            value={searchText}
            onChange={event => setSearchText(event.target.value)}
            className={cn(INPUT_CLASS_NAME, 'pl-9')}
          />
        </label>
        {staffAccessMutation.error && (
          <p className="text-sm text-fuchsia-300">
            {describeError(
              staffAccessMutation.error,
              'No se han podido cambiar los permisos. Inténtalo de nuevo.'
            )}
          </p>
        )}
        {whitelistQuery.isPending ? (
          <SkeletonList
            rowCount={6}
            row={WHITELIST_ROW_SKELETON}
            className="divide-y divide-white/10"
          />
        ) : filteredEmails.length === 0 ? (
          <p className="py-6 text-center text-sm text-white/45">
            {whitelistedEmails.length === 0
              ? 'Todavía no hay invitados.'
              : 'Ningún correo coincide con la búsqueda.'}
          </p>
        ) : (
          <ul className="divide-y divide-white/10">
            {filteredEmails.map(whitelistedEmail => (
              <li
                key={whitelistedEmail.id}
                className="flex items-center justify-between gap-3 py-2"
              >
                <span className="min-w-0 flex-1 truncate text-sm text-white/85">
                  {whitelistedEmail.email}
                </span>
                <Checkbox
                  label="Admin"
                  checked={whitelistedEmail.is_staff}
                  disabled={
                    staffAccessMutation.isPending ||
                    whitelistedEmail.email === currentUser?.username.toLowerCase()
                  }
                  onChange={isStaff =>
                    staffAccessMutation.mutate({
                      ...whitelistedEmail,
                      is_staff: isStaff,
                    })
                  }
                />
                <button
                  type="button"
                  aria-label={`Quitar ${whitelistedEmail.email}`}
                  onClick={() => setEmailToDelete(whitelistedEmail)}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-white/45 transition-colors hover:bg-white/5 hover:text-fuchsia-300"
                >
                  <FiTrash2 />
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <ConfirmDialog
        title="Quitar invitado"
        message={`${emailToDelete?.email ?? ''} ya no podrá iniciar sesión.`}
        confirmLabel="Quitar"
        isOpen={emailToDelete !== null}
        onConfirm={deleteSelectedEmail}
        onCancel={() => setEmailToDelete(null)}
      />
    </div>
  );
};

export default WhitelistManagement;
