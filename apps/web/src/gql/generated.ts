/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
import * as Types from './types';

import gql from 'graphql-tag';
export type MediaType =
  | 'AUDIO'
  | 'DOCUMENT'
  | 'IMAGE'
  | 'VIDEO';

export type MediaItemFieldsFragment = { id: number, title: string, type: Types.MediaType, shortDescription: string, createdAt: unknown, updatedAt: unknown, ratings: Array<{ createdAt: unknown, id: number, mediaId: number, userId: number, value: number }> };

export const MediaItemFieldsFragmentDoc = gql`
    fragment MediaItemFields on Media {
  id
  title
  type
  ratings {
    createdAt
    id
    mediaId
    userId
    value
  }
  shortDescription
  createdAt
  updatedAt
}
    `;