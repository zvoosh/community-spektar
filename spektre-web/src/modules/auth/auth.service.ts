import type { AxiosResponse } from "axios";
import { authRepo } from "./auth.repo";
import type { TAccessToken, TLogin } from "./auth.types";

class AuthService {
  login(body: TLogin): Promise<AxiosResponse<TAccessToken>> {
    return authRepo.login(body);
  }
}

export const authService = new AuthService();
