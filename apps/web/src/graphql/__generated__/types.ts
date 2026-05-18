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
  name: Scalars['String']['input'];
  shortDescription: Scalars['String']['input'];
  size: Scalars['Int']['input'];
  type: MediaType;
  url: Scalars['String']['input'];
};

export type CreateUserInput = {
  email: Scalars['String']['input'];
  name?: InputMaybe<Scalars['String']['input']>;
  password: Scalars['String']['input'];
};

export type LoginResponse = {
  accessToken: Scalars['String']['output'];
  user: User;
};

export type Media = {
  authorId: Scalars['String']['output'];
  averageRating: Scalars['Float']['output'];
  createdAt: Scalars['DateTime']['output'];
  favorite: Scalars['Boolean']['output'];
  folder: Scalars['String']['output'];
  id: Scalars['String']['output'];
  name: Scalars['String']['output'];
  ratings: Array<Rating>;
  shortDescription: Scalars['String']['output'];
  size: Scalars['Int']['output'];
  tags: Array<Scalars['String']['output']>;
  thumbnail?: Maybe<Scalars['String']['output']>;
  type: MediaType;
  updatedAt: Scalars['DateTime']['output'];
  url: Scalars['String']['output'];
};

export type MediaType =
  | 'AUDIO'
  | 'DOCUMENT'
  | 'IMAGE'
  | 'VIDEO';

export type Mutation = {
  createMedia: Media;
  createUser: User;
  deleteMedia: Media;
  login: LoginResponse;
  register: LoginResponse;
  removeUser: Scalars['Boolean']['output'];
  updateMedia: Media;
  updateUser: User;
  upsertRating: Rating;
};


export type MutationCreateMediaArgs = {
  data: CreateMediaInput;
};


export type MutationCreateUserArgs = {
  data: CreateUserInput;
};


export type MutationDeleteMediaArgs = {
  id: Scalars['String']['input'];
};


export type MutationLoginArgs = {
  email: Scalars['String']['input'];
  password: Scalars['String']['input'];
};


export type MutationRegisterArgs = {
  data: CreateUserInput;
};


export type MutationRemoveUserArgs = {
  id: Scalars['String']['input'];
};


export type MutationUpdateMediaArgs = {
  data: UpdateMediaInput;
  id: Scalars['String']['input'];
};


export type MutationUpdateUserArgs = {
  data: UpdateUserInput;
  id: Scalars['String']['input'];
};


export type MutationUpsertRatingArgs = {
  mediaId: Scalars['Int']['input'];
  value: Scalars['Float']['input'];
};

export type Query = {
  getAllMedia: Array<Media>;
  media?: Maybe<Media>;
  rating?: Maybe<Rating>;
  user?: Maybe<User>;
  users: Array<User>;
};


export type QueryGetAllMediaArgs = {
  searchTerm?: InputMaybe<Scalars['String']['input']>;
  type?: InputMaybe<MediaType>;
};


export type QueryMediaArgs = {
  id: Scalars['String']['input'];
};


export type QueryRatingArgs = {
  id: Scalars['Int']['input'];
};


export type QueryUserArgs = {
  id: Scalars['String']['input'];
};

export type Rating = {
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['Int']['output'];
  mediaId: Scalars['Int']['output'];
  userId: Scalars['Int']['output'];
  value: Scalars['Float']['output'];
};

export type UpdateMediaInput = {
  name?: InputMaybe<Scalars['String']['input']>;
  shortDescription?: InputMaybe<Scalars['String']['input']>;
  size?: InputMaybe<Scalars['Int']['input']>;
  type?: InputMaybe<MediaType>;
  url?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateUserInput = {
  email?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  password?: InputMaybe<Scalars['String']['input']>;
};

export type User = {
  createdAt: Scalars['DateTime']['output'];
  email: Scalars['String']['output'];
  id: Scalars['String']['output'];
  name?: Maybe<Scalars['String']['output']>;
};
