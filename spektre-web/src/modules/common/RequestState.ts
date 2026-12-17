import { makeAutoObservable } from "mobx";
import { isAxiosError } from "axios";

export class RequestState {
  isLoading = false;
  isError = false;
  errorMessage = "";

  constructor() {
    makeAutoObservable(this);
  }

  start = () => {
    this.isLoading = true;
    this.isError = false;
    this.errorMessage = "";
  };

  fail = (err: unknown) => {
    this.isError = true;
    this.errorMessage = isAxiosError(err)
      ? (err.response?.data?.message ?? "Something went wrong")
      : "Something went wrong";
  };

  finish = () => {
    this.isLoading = false;
  };

  reset = () => {
    this.isLoading = false;
    this.isError = false;
    this.errorMessage = "";
  };

  // Wraps a request: tracks loading/error, returns undefined on failure
  run = async <T>(request: () => Promise<T>): Promise<T | undefined> => {
    this.start();
    try {
      return await request();
    } catch (err) {
      this.fail(err);
    } finally {
      this.finish();
    }
  };
}
