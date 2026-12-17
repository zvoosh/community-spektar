import { makeAutoObservable } from "mobx";
import type { TLogin } from "./auth.types";
import { authService } from "./auth.service";
import { userStore } from "../user";

class AuthStore {
  isLoading: boolean = false;
  isError: boolean = false;
  accessToken: string | null = null;

  constructor() {
    makeAutoObservable(this);
  }

  setIsLoading(isLoading: boolean) {
    this.isLoading = isLoading;
  }

  setIsError(isError: boolean) {
    this.isError = isError;
  }

  setAccessToken(accessToken: string) {
    this.accessToken = accessToken;
  }

  async login(body: TLogin) {
    this.setIsLoading(true);
    try {
      const res = await authService.login(body);
      if (res?.data) {
        this.setIsLoading(false);
        this.setAccessToken(res.data.accessToken);
        await localStorage.setItem(
          "communityKey",
          JSON.stringify(res.data.accessToken),
        );
        userStore.getCurrentUser();
      }
      return res.data.accessToken;
    } catch {
      this.setIsError(true);
    } finally {
      this.setIsLoading(false);
    }
  }
}

export const authStore = new AuthStore();
