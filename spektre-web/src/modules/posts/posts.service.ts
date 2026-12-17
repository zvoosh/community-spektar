import type { AxiosResponse } from "axios";
import type {
  ICreatePost,
  IDeletePostResponse,
  IToggleSaveResponse,
  IVotePostResponse,
  TCreatePostResponse,
  TPost,
  TPostDetails,
  TVoteValue,
} from "./posts.types";
import { postsRepo } from "./posts.repo";

class PostsService {
  //   Create post
  createPost = (
    body: ICreatePost,
  ): Promise<AxiosResponse<TCreatePostResponse>> => {
    const formData = new FormData();
    formData.append("title", body.title);
    formData.append("content", body.content);
    formData.append("type", body.type);
    formData.append("communityId", body.communityId);
    if (body.image) formData.append("image", body.image);
    return postsRepo.createPost(formData);
  };
  //   Get public posts and posts from communities the user is a member of
  getPublicPosts = (): Promise<AxiosResponse<TPost[]>> => {
    return postsRepo.getPublicPosts();
  };
  //   Get saved posts
  getSavedPosts = (): Promise<AxiosResponse<TPost[]>> => {
    return postsRepo.getSavedPosts();
  };
  //   Get community posts
  getCommunityPosts = (slug: string): Promise<AxiosResponse<TPost[]>> => {
    return postsRepo.getCommunityPosts(slug);
  };
  //   Get single post
  getPost = (id: string): Promise<AxiosResponse<TPostDetails>> => {
    return postsRepo.getPost(id);
  };
  //   Vote on post
  voteOnPost = (
    id: string,
    value: TVoteValue,
  ): Promise<AxiosResponse<IVotePostResponse>> => {
    return postsRepo.voteOnPost(id, value);
  };
  //   Toggle save
  toggleSave = (id: string): Promise<AxiosResponse<IToggleSaveResponse>> => {
    return postsRepo.toggleSave(id);
  };
  //   Delete post
  deletePost = (id: string): Promise<AxiosResponse<IDeletePostResponse>> => {
    return postsRepo.deletePost(id);
  };
}

export const postsService = new PostsService();
