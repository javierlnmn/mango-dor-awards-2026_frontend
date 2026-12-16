import SiteParametersForm from '@/modules/backoffice/components/SiteParametersForm';
import { useSiteParametersManagement } from '@/modules/backoffice/hooks/useBackoffice';

const SiteParametersManagement = () => {
  const { siteParametersQuery, saveMutation } = useSiteParametersManagement();

  if (!siteParametersQuery.data) return null;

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
