import { FiArrowLeft } from 'react-icons/fi';
import { useLocation, useNavigate } from 'react-router-dom';

import SectionHeading from '@/ui/SectionHeading';

interface PagePlaceholderProps {
  label: string;
  title: string;
  description?: string;
}

const PagePlaceholder = ({ label, title, description }: PagePlaceholderProps) => {
  const navigate = useNavigate();
  const isFirstPageInHistory = useLocation().key === 'default';

  const goBack = () => {
    if (isFirstPageInHistory) navigate('/');
    else navigate(-1);
  };

  return (
    <section className="mx-auto flex min-h-[100dvh] max-w-4xl flex-col justify-center px-6 md:px-12">
      <SectionHeading label={label} title={title} />
      {description && (
        <p className="mt-6 max-w-xl leading-relaxed text-white/55">
          {description}
        </p>
      )}
      <button
        type="button"
        onClick={goBack}
        className="group mt-10 inline-flex items-center gap-2 self-start font-mono-retro text-xs uppercase tracking-[0.3em] text-cyan-200 transition-colors hover:text-cyan-100"
      >
        <FiArrowLeft className="transition-transform duration-300 group-hover:-translate-x-1" />
        {isFirstPageInHistory ? 'Volver al inicio' : 'Volver atrás'}
      </button>
    </section>
  );
};

export default PagePlaceholder;
