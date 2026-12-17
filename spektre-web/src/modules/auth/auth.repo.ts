import type { AxiosResponse } from "axios";
import { apiClient } from "../../api/axios";
import type { TAccessToken, TLogin } from "./auth.types";

class AuthRepo {
  login(body: TLogin): Promise<AxiosResponse<TAccessToken>> {
    return apiClient.post("/auth/login", body);
  }
}

export const authRepo = new AuthRepo();
