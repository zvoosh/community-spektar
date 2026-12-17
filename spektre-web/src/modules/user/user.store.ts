import { userService } from "./user.service";
import type { TCreateUser, TUser } from "./user.types";
import { makeAutoObservable } from "mobx";
import { RequestState } from "../common/RequestState";

class UserStore {
  users: TUser[] = [];

  currentUser: TUser | null = null;

  query: string = "";

  getUsersState = new RequestState();
  getCurrentUserState = new RequestState();
  createUserState = new RequestState();

  constructor() {
    makeAutoObservable(this);
  }

  setUsers = (users: TUser[]) => {
    this.users = users;
  };

  setCurrentUser = (user: TUser) => {
    this.currentUser = user;
  };

  setQuery = (query: string) => {
    this.query = query;
  };

  getUsers = async (query: string = this.query) => {
    this.setQuery(query);
    const res = await this.getUsersState.run(() => userService.getUsers(query));
    if (res?.data) this.setUsers(res.data);
    return res;
  };

  getCurrentUser = async () => {
    const res = await this.getCurrentUserState.run(() =>
      userService.getCurrent().then((data) => {
        this.setCurrentUser(data.data);
        console.log("data", data.data);
      }),
    );
    return res;
  };

  createUser = (body: TCreateUser) => {
    return this.createUserState.run(() => userService.createUser(body));
  };

  resetStore = () => {
    this.users = [];
    this.currentUser = null;
    this.query = "";
    this.getUsersState.reset();
    this.getCurrentUserState.reset();
    this.createUserState.reset();
  };
}

export const userStore = new UserStore();
