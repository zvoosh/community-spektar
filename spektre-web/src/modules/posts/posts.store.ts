import { makeAutoObservable } from "mobx";
import { postsService } from "./posts.service";
import type {
  ICreatePost,
  TPost,
  TPostDetails,
  TVoteValue,
} from "./posts.types";
import { RequestState } from "../common/RequestState";

class PostsStore {
  posts: TPost[] = [];
  savedPosts: TPost[] = [];
  currentPost: TPostDetails | null = null;

  getPostsState = new RequestState();
  getSavedPostsState = new RequestState();
  getPostState = new RequestState();
  createPostState = new RequestState();
  voteState = new RequestState();
  toggleSaveState = new RequestState();
  deletePostState = new RequestState();

  constructor() {
    makeAutoObservable(this);
  }

  setPosts = (posts: TPost[]) => {
    this.posts = posts;
  };

  setSavedPosts = (posts: TPost[]) => {
    this.savedPosts = posts;
  };

  setCurrentPost = (post: TPostDetails | null) => {
    this.currentPost = post;
  };

  getPublicPosts = async () => {
    const res = await this.getPostsState.run(() =>
      postsService.getPublicPosts(),
    );
    if (res?.data) this.setPosts(res.data);
    return res;
  };

  getCommunityPosts = async (slug: string) => {
    const res = await this.getPostsState.run(() =>
      postsService.getCommunityPosts(slug),
    );
    if (res?.data) this.setPosts(res.data);
    return res;
  };

  getSavedPosts = async () => {
    const res = await this.getSavedPostsState.run(() =>
      postsService.getSavedPosts(),
    );
    if (res?.data) this.setSavedPosts(res.data);
    return res;
  };

  getPost = async (id: string) => {
    const res = await this.getPostState.run(() => postsService.getPost(id));
    if (res?.data) this.setCurrentPost(res.data);
    return res;
  };

  createPost = (body: ICreatePost) => {
    return this.createPostState.run(() => postsService.createPost(body));
  };

  // Backend toggles the vote: same value removes it, opposite value switches it
  voteOnPost = async (id: string, value: TVoteValue) => {
    const res = await this.voteState.run(() =>
      postsService.voteOnPost(id, value),
    );
    return res;
  };

  toggleSave = async (id: string) => {
    const res = await this.toggleSaveState.run(() =>
      postsService.toggleSave(id),
    );
    if (res?.data) {
      const { saved } = res.data;
      this.posts.forEach((post) => {
        if (post.id === id) post.saved = saved;
      });
      if (this.currentPost?.id === id) this.currentPost.saved = saved;
      if (!saved) {
        this.savedPosts = this.savedPosts.filter((post) => post.id !== id);
      }
    }
    return res;
  };

  deletePost = async (id: string) => {
    const res = await this.deletePostState.run(() =>
      postsService.deletePost(id),
    );
    if (res?.data.success) {
      this.posts = this.posts.filter((post) => post.id !== id);
      this.savedPosts = this.savedPosts.filter((post) => post.id !== id);
      if (this.currentPost?.id === id) this.currentPost = null;
    }
    return res;
  };

  resetStore = () => {
    this.posts = [];
    this.savedPosts = [];
    this.currentPost = null;
    this.getPostsState.reset();
    this.getSavedPostsState.reset();
    this.getPostState.reset();
    this.createPostState.reset();
    this.voteState.reset();
    this.toggleSaveState.reset();
    this.deletePostState.reset();
  };
}

export const postsStore = new PostsStore();
