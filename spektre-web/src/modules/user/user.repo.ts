import type { AxiosResponse } from "axios";
import { apiClient } from "../../api/axios";
import type {
  ICreateUserResponse,
  IEditProfile,
  IEditProfileImage,
  TCreateUser,
  TUser,
} from "./user.types";

class UserRepo {
  //   Get all users
  getUsers = (query: string): Promise<AxiosResponse<TUser[]>> => {
    return apiClient.get("/users", { params: query });
  };
  //   Register user
  createUser = (
    body: TCreateUser,
  ): Promise<AxiosResponse<ICreateUserResponse>> => {
    return apiClient.post("/users", body);
  };
  //   Get current user
  getCurrent = (): Promise<AxiosResponse<any>> => {
    return apiClient.get("/users/me");
  };
  //   Get public profile
  getProfile = (username: string): Promise<AxiosResponse<any>> => {
    return apiClient.get(`/users/${username}`);
  };
  //   Edit profile
  editProfile = (body: IEditProfile) => {
    return apiClient.put("/users", body);
  };
  //   Edit profile image
  editProfileImage = (image: IEditProfileImage) => {
    return apiClient.patch("/users/image", image);
  };
  // Delete current user
  deleteCurrent = () => {
    return apiClient.delete("/users");
  };
}

export const userRepo = new UserRepo();
