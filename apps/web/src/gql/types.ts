export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  /** A date-time string at UTC, such as 2019-12-03T09:54:33Z, compliant with the date-time format. */
  DateTime: { input: unknown; output: unknown; }
};

export type CreateMediaInput = {
  shortDescription: Scalars['String']['input'];
  title: Scalars['String']['input'];
  type: MediaType;
};

export type Media = {
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['Int']['output'];
  ratings: Array<Rating>;
  shortDescription: Scalars['String']['output'];
  title: Scalars['String']['output'];
  type: MediaType;
  updatedAt: Scalars['DateTime']['output'];
};

export type MediaType =
  | 'AUDIO'
  | 'DOCUMENT'
  | 'IMAGE'
  | 'VIDEO';

export type Mutation = {
  createMedia: Media;
  createUser: User;
  removeUser: Scalars['Boolean']['output'];
  updateUser: User;
  upsertRating: Rating;
};


export type MutationCreateMediaArgs = {
  data: CreateMediaInput;
};


export type MutationCreateUserArgs = {
  email: Scalars['String']['input'];
  name?: InputMaybe<Scalars['String']['input']>;
  password: Scalars['String']['input'];
};


export type MutationRemoveUserArgs = {
  id: Scalars['Int']['input'];
};


export type MutationUpdateUserArgs = {
  email?: InputMaybe<Scalars['String']['input']>;
  id: Scalars['Int']['input'];
  name?: InputMaybe<Scalars['String']['input']>;
};


export type MutationUpsertRatingArgs = {
  mediaId: Scalars['Int']['input'];
  value: Scalars['Float']['input'];
};

export type Query = {
  allMedia: Array<Media>;
  media?: Maybe<Media>;
  rating?: Maybe<Rating>;
  user?: Maybe<User>;
  users: Array<User>;
};


export type QueryMediaArgs = {
  id: Scalars['Int']['input'];
};


export type QueryRatingArgs = {
  id: Scalars['Int']['input'];
};


export type QueryUserArgs = {
  id: Scalars['Int']['input'];
};

export type Rating = {
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['Int']['output'];
  mediaId: Scalars['Int']['output'];
  userId: Scalars['Int']['output'];
  value: Scalars['Float']['output'];
};

export type User = {
  createdAt: Scalars['DateTime']['output'];
  email: Scalars['String']['output'];
  id: Scalars['Int']['output'];
  name?: Maybe<Scalars['String']['output']>;
};
