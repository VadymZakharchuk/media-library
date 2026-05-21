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

  const mediaUpload = (
    file: File,
    description: string,
    onProgress: (progress: number) => void,
  ): Promise<CreateMediaMutation['createMedia'] | null> =>
    new Promise((resolve, reject) => {
      scope.run(async () => {
        try {
          onProgress = onProgress || (() => { /* empty */ });
          onProgress(10);

          const token = localStorage.getItem('token');
          const headers: Record<string, string> = {};

          if (token) {
            headers['Authorization'] = `Bearer ${token}`;
          }

          const formData = new FormData();
          formData.append('file', file);

          const uploadResponse = await fetch('http://localhost:4000/api/upload', {
            method: 'POST',
            body: formData,
            headers: headers,
          });

          if (!uploadResponse.ok) {
            if (uploadResponse.status === 401) {
              throw new Error(
                'Unauthorized: REST upload requires a valid token',
              );
            }
            throw new Error(
              `Failed to upload file to REST controller: ${uploadResponse.statusText}`,
            );
          }

          const uploadedFileData = await uploadResponse.json();
          const realServerUrl =
            uploadedFileData.url || uploadedFileData.path || '';

          onProgress(50);

          let mediaType: MediaType = 'DOCUMENT';
          if (file.type.startsWith('image/')) mediaType = 'IMAGE';
          else if (file.type.startsWith('video/')) mediaType = 'VIDEO';
          else if (file.type.startsWith('audio/')) mediaType = 'AUDIO';

          const response = await createMutate(
            {
              data: {
                name: file.name,
                shortDescription: description || 'No description',
                size: file.size,
                type: mediaType,
                url: realServerUrl,
              },
            },
            {
              context: {
                headers: {
                  Authorization: token ? `Bearer ${token}` : '',
                },
              },
            },
          );

          if (response?.data?.createMedia) {
            onProgress(100);
            resolve(response.data.createMedia);
          } else {
            throw new Error('GraphQL registration failed (no data returned)');
          }
        } catch (error) {
          console.error('API mediaUpload error:', error);
          reject(error);
        }
      });
    });
  return {
    getAllMedia,
    getMediaById,
    createMedia,
    updateMedia,
    deleteMedia,
    mediaUpload,
    isLoading: computed(
      () =>
        isFetchingAll.value ||
        isFetchingOne.value ||
        isCreating.value ||
        isUpdating.value ||
        isDeleting.value,
    ),
  };
};;
