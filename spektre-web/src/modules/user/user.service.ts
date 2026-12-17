import type { AxiosResponse } from "axios";
import type {
  ICreateUserResponse,
  IEditProfile,
  IEditProfileImage,
  TCreateUser,
  TUser,
} from "./user.types";
import { userRepo } from "./user.repo";

class UserService {
  //   Get all users
  getUsers = (query: string): Promise<AxiosResponse<TUser[]>> => {
    return userRepo.getUsers(query);
  };
  //   Register user
  createUser = (
    body: TCreateUser,
  ): Promise<AxiosResponse<ICreateUserResponse>> => {
    return userRepo.createUser(body);
  };
  //   Get current user
  getCurrent = (): Promise<AxiosResponse<any>> => {
    return userRepo.getCurrent();
  };
  //   Get public profile
  getProfile = (username: string): Promise<AxiosResponse<any>> => {
    return userRepo.getProfile(username);
  };
  //   Edit profile
  editProfile = (body: IEditProfile) => {
    return userRepo.editProfile(body);
  };
  //   Edit profile image
  editProfileImage = (image: IEditProfileImage) => {
    return userRepo.editProfileImage(image);
  };
  // Delete current user
  deleteCurrent = () => {
    return userRepo.deleteCurrent();
  };
}

export const userService = new UserService();
