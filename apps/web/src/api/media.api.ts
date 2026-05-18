import { effectScope, onScopeDispose, computed } from 'vue';
import { provideApolloClient } from '@vue/apollo-composable';
import { apolloClient } from '../apollo';
import {
  useGetAllMediaQuery,
  useGetMediaLazyQuery,
  useCreateMediaMutation,
  useUpdateMediaMutation,
  useDeleteMediaMutation,
} from '@/graphql/__generated__/operations';
import type {
  CreateMediaInput,
  UpdateMediaInput,
  MediaType,
} from '@/graphql/__generated__/types';
import type {
  GetAllMediaQuery,
  GetMediaQuery,
  CreateMediaMutation,
  UpdateMediaMutation,
  DeleteMediaMutation,
} from '@/graphql/__generated__/operations';

export const useMediaApi = () => {
  const scope = effectScope();

  onScopeDispose(() => {
    scope.stop();
  });

  provideApolloClient(apolloClient);

  const { refetch: refetchAll, loading: isFetchingAll } = useGetAllMediaQuery();
  const { load: loadOne, loading: isFetchingOne } = useGetMediaLazyQuery();
  const { mutate: createMutate, loading: isCreating } =
    useCreateMediaMutation();
  const { mutate: updateMutate, loading: isUpdating } =
    useUpdateMediaMutation();
  const { mutate: deleteMutate, loading: isDeleting } =
    useDeleteMediaMutation();

  const getAllMedia = (
    type?: MediaType | null,
    searchTerm?: string | null,
  ): Promise<GetAllMediaQuery['getAllMedia'] | null> =>
    new Promise((resolve) => {
      scope.run(async () => {
        try {
          const response = await refetchAll({ type, searchTerm });
          resolve(response?.data?.getAllMedia || []);
        } catch (error) {
          console.error('Error fetching all media:', error);
          resolve(null);
        }
      });
    });

  const getMediaById = (id: string): Promise<GetMediaQuery['media'] | null> =>
    new Promise((resolve) => {
      scope.run(async () => {
        try {
          const response = await loadOne(null, { id });
          resolve(response?.data?.media || null);
        } catch (error) {
          console.error(`Error fetching media by id ${id}:`, error);
          resolve(null);
        }
      });
    });

  const createMedia = (
    data: CreateMediaInput,
  ): Promise<CreateMediaMutation['createMedia'] | null> =>
    new Promise((resolve) => {
      scope.run(async () => {
        try {
          const response = await createMutate({ data });
          resolve(response?.data?.createMedia || null);
        } catch (error) {
          console.error('Error creating media:', error);
          resolve(null);
        }
      });
    });

  const updateMedia = (
    id: string,
    data: UpdateMediaInput,
  ): Promise<UpdateMediaMutation['updateMedia'] | null> =>
    new Promise((resolve) => {
      scope.run(async () => {
        try {
          const response = await updateMutate({ id, data });
          resolve(response?.data?.updateMedia || null);
        } catch (error) {
          console.error(`Error updating media ${id}:`, error);
          resolve(null);
        }
      });
    });

  const deleteMedia = (
    id: string,
  ): Promise<DeleteMediaMutation['deleteMedia'] | null> =>
    new Promise((resolve) => {
      scope.run(async () => {
        try {
          const response = await deleteMutate({ id });
          resolve(response?.data?.deleteMedia || null);
        } catch (error) {
          console.error(`Error deleting media ${id}:`, error);
          resolve(null);
        }
      });
    });

  return {
    getAllMedia,
    getMediaById,
    createMedia,
    updateMedia,
    deleteMedia,
    isLoading: computed(
      () =>
        isFetchingAll.value ||
        isFetchingOne.value ||
        isCreating.value ||
        isUpdating.value ||
        isDeleting.value,
    ),
  };
};
