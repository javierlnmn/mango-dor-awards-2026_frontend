import { apiClient } from '@/lib/api/ApiClient';
import {
  type Nominee,
  type NomineeType,
  type PersonDetails,
  type VotingCategory,
} from '@/modules/voting/api/VotingApi';

export interface CategoryDraft {
  code: string;
  name: string;
  nominee_type: NomineeType;
  description: string;
  nominees: number[];
}

export interface MomentDetailsDraft {
  happened_on: string;
  people: number[];
}

export interface NomineeDraft {
  type: NomineeType;
  name: string;
  description: string;
  details: PersonDetails | MomentDetailsDraft | null;
}

const buildImageForm = (imageFile: File) => {
  const imageForm = new FormData();
  imageForm.append('image', imageFile);
  return imageForm;
};

export class BackofficeApi {
  fetchCategories() {
    return apiClient.get<VotingCategory[]>('/categories/categories/');
  }

  saveCategory(categoryId: number | null, draft: CategoryDraft) {
    return categoryId === null
      ? apiClient.post<VotingCategory>('/categories/categories/', draft)
      : apiClient.put<VotingCategory>(
          `/categories/categories/${categoryId}/`,
          draft
        );
  }

  reorderCategories(categoryIds: number[]) {
    return apiClient.put<VotingCategory[]>('/categories/categories/order/', {
      categories: categoryIds,
    });
  }

  uploadCategoryImage(categoryId: number, imageFile: File) {
    return apiClient.put<VotingCategory>(
      `/categories/categories/${categoryId}/image/`,
      buildImageForm(imageFile)
    );
  }

  deleteCategory(categoryId: number) {
    return apiClient.delete(`/categories/categories/${categoryId}/`);
  }

  fetchNominees() {
    return apiClient.get<Nominee[]>('/nominees/nominees/');
  }

  saveNominee(nomineeId: number | null, draft: NomineeDraft) {
    return nomineeId === null
      ? apiClient.post<Nominee>('/nominees/nominees/', draft)
      : apiClient.put<Nominee>(`/nominees/nominees/${nomineeId}/`, draft);
  }

  uploadNomineeImage(nomineeId: number, imageFile: File) {
    return apiClient.put<Nominee>(
      `/nominees/nominees/${nomineeId}/image/`,
      buildImageForm(imageFile)
    );
  }

  deleteNominee(nomineeId: number) {
    return apiClient.delete(`/nominees/nominees/${nomineeId}/`);
  }
}

export const backofficeApi = new BackofficeApi();
