import { Link } from 'react-router-dom';
import { FiLogIn } from 'react-icons/fi';

const VoterAccessPrompt = () => (
  <div className="glass flex flex-col gap-4 rounded-xl border border-cyan-300/25 p-4 sm:flex-row sm:items-center">
    <p className="flex-1 text-sm leading-relaxed text-white/65">
      Estás viendo la gala como espectador. Identifícate con tu cuenta de
      invitado para repartir tus puntos.
    </p>
    <Link
      to="/access"
      className="font-mono-retro flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg border border-cyan-300/60 px-4 text-[11px] uppercase tracking-[0.2em] text-cyan-100 transition duration-200 hover:bg-cyan-300 hover:text-ink active:scale-95"
    >
      <FiLogIn />
      Acceder para votar
    </Link>
  </div>
);

export default VoterAccessPrompt;
