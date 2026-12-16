import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import {
  backofficeApi,
  type CategoryDraft,
  type NomineeDraft,
  type SiteParameters,
  type WhitelistedEmail,
} from '@/modules/backoffice/api/BackofficeApi';

interface SaveRequest<Draft> {
  id: number | null;
  draft: Draft;
  imageFile: File | null;
}

export interface NewNominee {
  name: string;
  imageFile: File | null;
}

interface CategorySaveRequest extends SaveRequest<CategoryDraft> {
  newNominees: NewNominee[];
}

const createNominee = async (draft: NomineeDraft, imageFile: File | null) => {
  const nominee = await backofficeApi.saveNominee(null, draft);
  return imageFile
    ? backofficeApi.uploadNomineeImage(nominee.id, imageFile)
    : nominee;
};

const useInvalidateManagedData = () => {
  const queryClient = useQueryClient();
  return () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: ['backoffice'] }),
      queryClient.invalidateQueries({ queryKey: ['voting'] }),
    ]);
};

export const useCategoryManagement = () => {
  const invalidateManagedData = useInvalidateManagedData();

  const categoriesQuery = useQuery({
    queryKey: ['backoffice', 'categories'],
    queryFn: () => backofficeApi.fetchCategories(),
  });

  const saveMutation = useMutation({
    mutationFn: async ({
      id,
      draft,
      imageFile,
      newNominees,
    }: CategorySaveRequest) => {
      const createdNomineeIds: number[] = [];
      for (const newNominee of newNominees) {
        const nominee = await createNominee(
          {
            type: draft.nominee_type,
            name: newNominee.name,
            description: '',
            details: null,
          },
          newNominee.imageFile
        );
        createdNomineeIds.push(nominee.id);
      }
      const category = await backofficeApi.saveCategory(id, {
        ...draft,
        nominees: [...draft.nominees, ...createdNomineeIds],
      });
      return imageFile
        ? backofficeApi.uploadCategoryImage(category.id, imageFile)
        : category;
    },
    onSuccess: invalidateManagedData,
  });

  const deleteMutation = useMutation({
    mutationFn: (categoryId: number) => backofficeApi.deleteCategory(categoryId),
    onSuccess: invalidateManagedData,
  });

  const reorderMutation = useMutation({
    mutationFn: (categoryIds: number[]) =>
      backofficeApi.reorderCategories(categoryIds),
    onSuccess: invalidateManagedData,
  });

  return { categoriesQuery, saveMutation, deleteMutation, reorderMutation };
};

export const useNomineeManagement = () => {
  const invalidateManagedData = useInvalidateManagedData();

  const nomineesQuery = useQuery({
    queryKey: ['backoffice', 'nominees'],
    queryFn: () => backofficeApi.fetchNominees(),
  });

  const saveMutation = useMutation({
    mutationFn: async ({ id, draft, imageFile }: SaveRequest<NomineeDraft>) => {
      if (id === null) return createNominee(draft, imageFile);
      const nominee = await backofficeApi.saveNominee(id, draft);
      return imageFile
        ? backofficeApi.uploadNomineeImage(nominee.id, imageFile)
        : nominee;
    },
    onSuccess: invalidateManagedData,
  });

  const deleteMutation = useMutation({
    mutationFn: (nomineeId: number) => backofficeApi.deleteNominee(nomineeId),
    onSuccess: invalidateManagedData,
  });

  return { nomineesQuery, saveMutation, deleteMutation };
};

export const useWhitelistManagement = () => {
  const queryClient = useQueryClient();
  const invalidateWhitelist = () =>
    queryClient.invalidateQueries({ queryKey: ['backoffice', 'whitelist'] });

  const whitelistQuery = useQuery({
    queryKey: ['backoffice', 'whitelist'],
    queryFn: () => backofficeApi.fetchWhitelist(),
  });

  const addMutation = useMutation({
    mutationFn: (emails: string[]) => backofficeApi.addWhitelistEmails(emails),
    onSuccess: invalidateWhitelist,
  });

  const staffAccessMutation = useMutation({
    mutationFn: ({ id, is_staff }: WhitelistedEmail) =>
      backofficeApi.changeWhitelistStaffAccess(id, is_staff),
    onSuccess: invalidateWhitelist,
  });

  const deleteMutation = useMutation({
    mutationFn: (whitelistedEmailId: number) =>
      backofficeApi.deleteWhitelistEmail(whitelistedEmailId),
    onSuccess: invalidateWhitelist,
  });

  return { whitelistQuery, addMutation, staffAccessMutation, deleteMutation };
};

export const useSiteParametersManagement = () => {
  const invalidateManagedData = useInvalidateManagedData();

  const siteParametersQuery = useQuery({
    queryKey: ['backoffice', 'siteParameters'],
    queryFn: () => backofficeApi.fetchSiteParameters(),
  });

  const saveMutation = useMutation({
    mutationFn: (siteParameters: SiteParameters) =>
      backofficeApi.saveSiteParameters(siteParameters),
    onSuccess: invalidateManagedData,
  });

  return { siteParametersQuery, saveMutation };
};
