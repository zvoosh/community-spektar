import type { AxiosResponse } from "axios";

import { apiClient } from "../../api/axios";

import type {
  IDeletePostResponse,
  IToggleSaveResponse,
  IVotePostResponse,
  TCreatePostResponse,
  TPost,
  TPostDetails,
  TVoteValue,
} from "./posts.types";

class PostsRepo {
  createPost(body: FormData): Promise<AxiosResponse<TCreatePostResponse>> {
    return apiClient.post("/posts", body);
  }
  getPublicPosts(): Promise<AxiosResponse<TPost[]>> {
    return apiClient.get("/posts/public/all");
  }
  getSavedPosts(): Promise<AxiosResponse<TPost[]>> {
    return apiClient.get("/posts/saved");
  }
  getCommunityPosts(slug: string): Promise<AxiosResponse<TPost[]>> {
    return apiClient.get(`/posts/communities/${slug}/posts`);
  }
  getPost(id: string): Promise<AxiosResponse<TPostDetails>> {
    return apiClient.get(`/posts/${id}`);
  }
  voteOnPost(
    id: string,
    value: TVoteValue,
  ): Promise<AxiosResponse<IVotePostResponse>> {
    return apiClient.post(`/posts/${id}/vote`, { value });
  }
  toggleSave(id: string): Promise<AxiosResponse<IToggleSaveResponse>> {
    return apiClient.post(`/posts/${id}/save`);
  }
  deletePost(id: string): Promise<AxiosResponse<IDeletePostResponse>> {
    return apiClient.delete(`/posts/${id}`);
  }
}

export const postsRepo = new PostsRepo();
