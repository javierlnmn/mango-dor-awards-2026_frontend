import SiteParametersForm from '@/modules/backoffice/components/SiteParametersForm';
import { useSiteParametersManagement } from '@/modules/backoffice/hooks/useBackoffice';
import { SkeletonBar } from '@/ui/Skeleton';

const SiteParametersManagement = () => {
  const { siteParametersQuery, saveMutation } = useSiteParametersManagement();

  if (!siteParametersQuery.data)
    return (
      <div aria-busy="true" aria-label="Cargando" className="max-w-xl space-y-2">
        <SkeletonBar className="h-3 w-40" />
        <SkeletonBar className="h-[2.625rem] w-full rounded-lg" />
      </div>
    );

  return (
    <SiteParametersForm
      siteParameters={siteParametersQuery.data}
      isSaving={saveMutation.isPending}
      saveError={saveMutation.error}
      isSaved={saveMutation.isSuccess}
      onSave={siteParameters => saveMutation.mutate(siteParameters)}
    />
  );
};

export default SiteParametersManagement;
