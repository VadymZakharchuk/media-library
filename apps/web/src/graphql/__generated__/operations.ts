/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
import * as Types from './types';

import gql from 'graphql-tag';
import * as VueApolloComposable from '@vue/apollo-composable';
import * as VueCompositionApi from '@vue/composition-api';
export type ReactiveFunction<TParam> = () => TParam;
export type CreateMediaInput = {
  name: string;
  shortDescription: string;
  size: number;
  type: MediaType;
  url: string;
};

export type MediaType =
  | 'AUDIO'
  | 'DOCUMENT'
  | 'IMAGE'
  | 'VIDEO';

export type UpdateMediaInput = {
  name?: string | null | undefined;
  shortDescription?: string | null | undefined;
  size?: number | null | undefined;
  type?: MediaType | null | undefined;
  url?: string | null | undefined;
};

export type CreateMediaMutationVariables = Exact<{
  data: Types.CreateMediaInput;
}>;


export type CreateMediaMutation = { createMedia: { id: string, name: string, url: string, type: Types.MediaType } };

export type UpdateMediaMutationVariables = Exact<{
  id: string;
  data: Types.UpdateMediaInput;
}>;


export type UpdateMediaMutation = { updateMedia: { id: string, name: string, shortDescription: string } };

export type DeleteMediaMutationVariables = Exact<{
  id: string;
}>;


export type DeleteMediaMutation = { deleteMedia: { id: string } };

export type GetAllMediaQueryVariables = Exact<{
  type?: Types.MediaType | null | undefined;
  searchTerm?: string | null | undefined;
}>;


export type GetAllMediaQuery = { getAllMedia: Array<{ id: string, name: string, type: Types.MediaType, url: string, shortDescription: string, size: number, createdAt: unknown }> };

export type GetMediaQueryVariables = Exact<{
  id: string;
}>;


export type GetMediaQuery = { media: { id: string, name: string, url: string, type: Types.MediaType, shortDescription: string, size: number, createdAt: unknown } | null };


export const CreateMediaDocument = gql`
    mutation CreateMedia($data: CreateMediaInput!) {
  createMedia(data: $data) {
    id
    name
    url
    type
  }
}
    `;

/**
 * __useCreateMediaMutation__
 *
 * To run a mutation, you first call `useCreateMediaMutation` within a Vue component and pass it any options that fit your needs.
 * When your component renders, `useCreateMediaMutation` returns an object that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - Several other properties: https://v4.apollo.vuejs.org/api/use-mutation.html#return
 *
 * @param options that will be passed into the mutation, supported options are listed on: https://v4.apollo.vuejs.org/guide-composable/mutation.html#options;
 *
 * @example
 * const { mutate, loading, error, onDone } = useCreateMediaMutation({
 *   variables: {
 *     data: // value for 'data'
 *   },
 * });
 */
export function useCreateMediaMutation(options: VueApolloComposable.UseMutationOptions<Types.CreateMediaMutation, Types.CreateMediaMutationVariables> | ReactiveFunction<VueApolloComposable.UseMutationOptions<Types.CreateMediaMutation, Types.CreateMediaMutationVariables>> = {}) {
  return VueApolloComposable.useMutation<Types.CreateMediaMutation, Types.CreateMediaMutationVariables>(CreateMediaDocument, options);
}
export type CreateMediaMutationCompositionFunctionResult = VueApolloComposable.UseMutationReturn<Types.CreateMediaMutation, Types.CreateMediaMutationVariables>;
export const UpdateMediaDocument = gql`
    mutation UpdateMedia($id: String!, $data: UpdateMediaInput!) {
  updateMedia(id: $id, data: $data) {
    id
    name
    shortDescription
  }
}
    `;

/**
 * __useUpdateMediaMutation__
 *
 * To run a mutation, you first call `useUpdateMediaMutation` within a Vue component and pass it any options that fit your needs.
 * When your component renders, `useUpdateMediaMutation` returns an object that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - Several other properties: https://v4.apollo.vuejs.org/api/use-mutation.html#return
 *
 * @param options that will be passed into the mutation, supported options are listed on: https://v4.apollo.vuejs.org/guide-composable/mutation.html#options;
 *
 * @example
 * const { mutate, loading, error, onDone } = useUpdateMediaMutation({
 *   variables: {
 *     id: // value for 'id'
 *     data: // value for 'data'
 *   },
 * });
 */
export function useUpdateMediaMutation(options: VueApolloComposable.UseMutationOptions<Types.UpdateMediaMutation, Types.UpdateMediaMutationVariables> | ReactiveFunction<VueApolloComposable.UseMutationOptions<Types.UpdateMediaMutation, Types.UpdateMediaMutationVariables>> = {}) {
  return VueApolloComposable.useMutation<Types.UpdateMediaMutation, Types.UpdateMediaMutationVariables>(UpdateMediaDocument, options);
}
export type UpdateMediaMutationCompositionFunctionResult = VueApolloComposable.UseMutationReturn<Types.UpdateMediaMutation, Types.UpdateMediaMutationVariables>;
export const DeleteMediaDocument = gql`
    mutation DeleteMedia($id: String!) {
  deleteMedia(id: $id) {
    id
  }
}
    `;

/**
 * __useDeleteMediaMutation__
 *
 * To run a mutation, you first call `useDeleteMediaMutation` within a Vue component and pass it any options that fit your needs.
 * When your component renders, `useDeleteMediaMutation` returns an object that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - Several other properties: https://v4.apollo.vuejs.org/api/use-mutation.html#return
 *
 * @param options that will be passed into the mutation, supported options are listed on: https://v4.apollo.vuejs.org/guide-composable/mutation.html#options;
 *
 * @example
 * const { mutate, loading, error, onDone } = useDeleteMediaMutation({
 *   variables: {
 *     id: // value for 'id'
 *   },
 * });
 */
export function useDeleteMediaMutation(options: VueApolloComposable.UseMutationOptions<Types.DeleteMediaMutation, Types.DeleteMediaMutationVariables> | ReactiveFunction<VueApolloComposable.UseMutationOptions<Types.DeleteMediaMutation, Types.DeleteMediaMutationVariables>> = {}) {
  return VueApolloComposable.useMutation<Types.DeleteMediaMutation, Types.DeleteMediaMutationVariables>(DeleteMediaDocument, options);
}
export type DeleteMediaMutationCompositionFunctionResult = VueApolloComposable.UseMutationReturn<Types.DeleteMediaMutation, Types.DeleteMediaMutationVariables>;
export const GetAllMediaDocument = gql`
    query GetAllMedia($type: MediaType, $searchTerm: String) {
  getAllMedia(type: $type, searchTerm: $searchTerm) {
    id
    name
    type
    url
    shortDescription
    size
    createdAt
  }
}
    `;

/**
 * __useGetAllMediaQuery__
 *
 * To run a query within a Vue component, call `useGetAllMediaQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetAllMediaQuery` returns an object from Apollo Client that contains result, loading and error properties
 * you can use to render your UI.
 *
 * @param variables that will be passed into the query
 * @param options that will be passed into the query, supported options are listed on: https://v4.apollo.vuejs.org/guide-composable/query.html#options;
 *
 * @example
 * const { result, loading, error } = useGetAllMediaQuery({
 *   type: // value for 'type'
 *   searchTerm: // value for 'searchTerm'
 * });
 */
export function useGetAllMediaQuery(variables: Types.GetAllMediaQueryVariables | VueCompositionApi.Ref<Types.GetAllMediaQueryVariables> | ReactiveFunction<Types.GetAllMediaQueryVariables> = {}, options: VueApolloComposable.UseQueryOptions<Types.GetAllMediaQuery, Types.GetAllMediaQueryVariables> | VueCompositionApi.Ref<VueApolloComposable.UseQueryOptions<Types.GetAllMediaQuery, Types.GetAllMediaQueryVariables>> | ReactiveFunction<VueApolloComposable.UseQueryOptions<Types.GetAllMediaQuery, Types.GetAllMediaQueryVariables>> = {}) {
  return VueApolloComposable.useQuery<Types.GetAllMediaQuery, Types.GetAllMediaQueryVariables>(GetAllMediaDocument, variables, options);
}
export function useGetAllMediaLazyQuery(variables: Types.GetAllMediaQueryVariables | VueCompositionApi.Ref<Types.GetAllMediaQueryVariables> | ReactiveFunction<Types.GetAllMediaQueryVariables> = {}, options: VueApolloComposable.UseQueryOptions<Types.GetAllMediaQuery, Types.GetAllMediaQueryVariables> | VueCompositionApi.Ref<VueApolloComposable.UseQueryOptions<Types.GetAllMediaQuery, Types.GetAllMediaQueryVariables>> | ReactiveFunction<VueApolloComposable.UseQueryOptions<Types.GetAllMediaQuery, Types.GetAllMediaQueryVariables>> = {}) {
  return VueApolloComposable.useLazyQuery<Types.GetAllMediaQuery, Types.GetAllMediaQueryVariables>(GetAllMediaDocument, variables, options);
}
export type GetAllMediaQueryCompositionFunctionResult = VueApolloComposable.UseQueryReturn<Types.GetAllMediaQuery, Types.GetAllMediaQueryVariables>;
export const GetMediaDocument = gql`
    query GetMedia($id: String!) {
  media(id: $id) {
    id
    name
    url
    type
    shortDescription
    size
    createdAt
  }
}
    `;

/**
 * __useGetMediaQuery__
 *
 * To run a query within a Vue component, call `useGetMediaQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetMediaQuery` returns an object from Apollo Client that contains result, loading and error properties
 * you can use to render your UI.
 *
 * @param variables that will be passed into the query
 * @param options that will be passed into the query, supported options are listed on: https://v4.apollo.vuejs.org/guide-composable/query.html#options;
 *
 * @example
 * const { result, loading, error } = useGetMediaQuery({
 *   id: // value for 'id'
 * });
 */
export function useGetMediaQuery(variables: Types.GetMediaQueryVariables | VueCompositionApi.Ref<Types.GetMediaQueryVariables> | ReactiveFunction<Types.GetMediaQueryVariables>, options: VueApolloComposable.UseQueryOptions<Types.GetMediaQuery, Types.GetMediaQueryVariables> | VueCompositionApi.Ref<VueApolloComposable.UseQueryOptions<Types.GetMediaQuery, Types.GetMediaQueryVariables>> | ReactiveFunction<VueApolloComposable.UseQueryOptions<Types.GetMediaQuery, Types.GetMediaQueryVariables>> = {}) {
  return VueApolloComposable.useQuery<Types.GetMediaQuery, Types.GetMediaQueryVariables>(GetMediaDocument, variables, options);
}
export function useGetMediaLazyQuery(variables?: Types.GetMediaQueryVariables | VueCompositionApi.Ref<Types.GetMediaQueryVariables> | ReactiveFunction<Types.GetMediaQueryVariables>, options: VueApolloComposable.UseQueryOptions<Types.GetMediaQuery, Types.GetMediaQueryVariables> | VueCompositionApi.Ref<VueApolloComposable.UseQueryOptions<Types.GetMediaQuery, Types.GetMediaQueryVariables>> | ReactiveFunction<VueApolloComposable.UseQueryOptions<Types.GetMediaQuery, Types.GetMediaQueryVariables>> = {}) {
  return VueApolloComposable.useLazyQuery<Types.GetMediaQuery, Types.GetMediaQueryVariables>(GetMediaDocument, variables, options);
}
export type GetMediaQueryCompositionFunctionResult = VueApolloComposable.UseQueryReturn<Types.GetMediaQuery, Types.GetMediaQueryVariables>;