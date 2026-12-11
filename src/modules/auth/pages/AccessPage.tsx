import { useState } from 'react';
import { GoogleLogin } from '@react-oauth/google';
import { FiArrowRight, FiLogOut } from 'react-icons/fi';
import { Link, useLocation } from 'react-router-dom';

import { ApiError } from '@/lib/api/ApiClient';
import {
  type LogoutRedirectState,
  useAuth,
} from '@/modules/auth/hooks/useAuth';
import SectionHeading from '@/ui/SectionHeading';

const describeLoginError = (error: Error) =>
  error instanceof ApiError && error.status === 403
    ? 'Esta cuenta de Google no está en la lista de invitados.'
    : 'No hemos podido conectar. Inténtalo de nuevo.';

const CornerBrackets = () => (
  <>
    <span className="pointer-events-none absolute left-3 top-3 h-4 w-4 border-l border-t border-cyan-300/60" />
    <span className="pointer-events-none absolute right-3 top-3 h-4 w-4 border-r border-t border-cyan-300/60" />
    <span className="pointer-events-none absolute bottom-3 left-3 h-4 w-4 border-b border-l border-cyan-300/60" />
    <span className="pointer-events-none absolute bottom-3 right-3 h-4 w-4 border-b border-r border-cyan-300/60" />
  </>
);

const AccessPage = () => {
  const { currentUser, googleLoginMutation, logoutMutation } = useAuth();
  const [hasGoogleSignInFailed, setHasGoogleSignInFailed] = useState(false);
  const logoutRedirectState = useLocation().state as LogoutRedirectState | null;

  const loginErrorMessage = googleLoginMutation.error
    ? describeLoginError(googleLoginMutation.error)
    : hasGoogleSignInFailed
      ? 'Google no ha podido iniciar sesión. Inténtalo de nuevo.'
      : null;

  const signInWithGoogleCredential = (googleCredential?: string) => {
    if (!googleCredential) {
      setHasGoogleSignInFailed(true);
      return;
    }
    setHasGoogleSignInFailed(false);
    googleLoginMutation.mutate(googleCredential);
  };

  return (
    <section className="mx-auto flex min-h-screen max-w-4xl flex-col justify-center px-6 md:px-12">
      <SectionHeading label="Acceso · Cuenta" title="Acceder" />

      <div className="glass holo-border relative mt-10 max-w-xl overflow-hidden rounded-xl p-8 md:p-10">
        <CornerBrackets />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-fuchsia-600/10 via-transparent to-cyan-500/10" />

        <div className="relative mb-8 flex items-center justify-between font-mono-retro text-[11px] uppercase tracking-widest text-cyan-300/70">
          <span>CH.00 · Control de acceso</span>
          <span className="flex items-center gap-2">
            <span className="animate-blink text-fuchsia-400">●</span>
            {currentUser ? 'En línea' : 'Cifrado'}
          </span>
        </div>

        <div className="relative">
        {currentUser ? (
          <>
            <p className="font-mono-retro text-xs uppercase tracking-[0.3em] text-cyan-300/70">
              Señal recibida
            </p>
            <p className="font-display mt-3 text-3xl uppercase text-white">
              Hola, {currentUser.first_name}
            </p>
            <p className="mt-4 leading-relaxed text-white/55">
              Ya estás dentro. Ve a las categorías y reparte tus votos.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Link
                to="/categories"
                className="group inline-flex items-center gap-2 font-mono-retro text-xs uppercase tracking-[0.3em] text-cyan-200 transition-colors hover:text-cyan-100"
              >
                Ir a categorías
                <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <button
                type="button"
                onClick={() => logoutMutation.mutate()}
                disabled={logoutMutation.isPending}
                className="inline-flex items-center gap-2 font-mono-retro text-xs uppercase tracking-[0.3em] text-white/45 transition-colors hover:text-fuchsia-300 disabled:opacity-50"
              >
                <FiLogOut />
                Cerrar sesión
              </button>
            </div>
          </>
        ) : (
          <>
            {logoutRedirectState?.hasLoggedOut && (
              <p className="font-mono-retro mb-6 flex items-center justify-center gap-2 text-xs uppercase tracking-[0.3em] text-cyan-200">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_8px_rgba(34,211,238,0.9)]" />
                Sesión cerrada. Hasta pronto.
              </p>
            )}
            <p className="text-center leading-relaxed text-white/55">
              Solo los invitados pueden votar. Entra con la cuenta de Google
              que nos diste.
            </p>
            <p className="font-mono-retro mt-8 flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-white/30 before:h-px before:flex-1 before:bg-gradient-to-r before:from-transparent before:to-cyan-300/40 before:content-[''] after:h-px after:flex-1 after:bg-gradient-to-l after:from-transparent after:to-cyan-300/40 after:content-['']">
              Identifícate
            </p>
            <div className="mt-6 flex justify-center">
              <GoogleLogin
                onSuccess={credentialResponse =>
                  signInWithGoogleCredential(credentialResponse.credential)
                }
                onError={() => setHasGoogleSignInFailed(true)}
                theme="outline"
                shape="rectangular"
                size="medium"
                text="signin_with"
                locale="es"
              />
            </div>
            {googleLoginMutation.isPending && (
              <p className="font-mono-retro mt-6 text-center text-xs uppercase tracking-[0.3em] text-cyan-300/70">
                Sintonizando…
              </p>
            )}
            {loginErrorMessage && (
              <p className="font-mono-retro mt-6 text-center text-xs uppercase tracking-[0.2em] text-fuchsia-300">
                {loginErrorMessage}
              </p>
            )}
            <p className="font-mono-retro mt-10 text-center text-[10px] uppercase tracking-[0.3em] text-white/25">
              Señal privada · Solo invitados
            </p>
          </>
        )}
        </div>
      </div>
    </section>
  );
};

export default AccessPage;
