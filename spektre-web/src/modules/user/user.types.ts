export type TUser = {
  id: string;
  email: string;
  username: string;
  passwordHash: string;
  bio: string | null;
  displayName: string;
  avatarUrl?: string;
  avatarFileId?: string;
  coverUrl?: string;
  coverFileId?: string;
  isEmailVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export type TCreateUser = {
  email: string;
  username: string;
  password: string;
  displayName: string;
  bio: string;
};

export interface ICreateUserResponse {
  id: string;
  email: string;
  username: string;
  displayName: string;
  bio: string;
}

export interface IEditProfile {
  email: string;
  username: string;
  displayName: string;
  bio: string;
  image: string;
}

export interface IEditProfileImage {
  image: File | null;
}
