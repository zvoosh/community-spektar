export type TPostType =
  | "announcement"
  | "guide"
  | "event"
  | "discussion"
  | "photo";

export type TPostAuthor = {
  id: string;
  displayName: string;
  avatarUrl?: string;
  username: string;
};

export type TPostCommunity = {
  id: string;
  name: string;
  slug: string;
  description?: string;
  type: "public" | "restricted" | "private";
  category: string;
  coverImageUrl?: string;
  coverImageFileId?: string;
  location: string;
  createdAt: string;
  updatedAt: string;
};

export type TPost = {
  id: string;
  type: TPostType;
  title: string;
  content: string;
  imageUrl?: string;
  imageFileId?: string;
  author: TPostAuthor;
  community: TPostCommunity;
  upvoteCount: number;
  downvoteCount: number;
  saved: boolean;
  createdAt: string;
  updatedAt: string;
};

// GET /posts/:id also returns whether the viewer is a member of the community
export type TPostDetails = TPost & {
  isMember: boolean;
};

export interface ICreatePost {
  title: string;
  content: string;
  type: TPostType;
  communityId: string;
  image?: File | null;
}

// POST /posts returns the saved entity; author holds only id, displayName and avatarUrl
export type TCreatePostResponse = Omit<TPost, "author"> & {
  author: Pick<TPostAuthor, "id" | "displayName" | "avatarUrl">;
};

export type TVoteValue = 1 | -1;

export interface IVotePostResponse {
  success: boolean;
}

export interface IToggleSaveResponse {
  saved: boolean;
}

export interface IDeletePostResponse {
  success: boolean;
}
