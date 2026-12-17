import { observer } from "mobx-react-lite";
import { useForm, type SubmitHandler } from "react-hook-form";

import { AppButton } from "../../components/ui/Button/AppButton";
import { AppInput } from "../../components/ui/AppInput/AppInput";
import { AppLoader } from "../../components/ui/AppLoader/AppLoader";
import { userStore } from "../../modules";
import type { RegistrationFormValues } from "./RegistrationForm.types";

export const RegistrationForm = observer(() => {
  const {
    register,
    handleSubmit,
    getValues,
    trigger,
    formState: { errors },
  } = useForm<RegistrationFormValues>({ mode: "onChange" });

  const onSubmit: SubmitHandler<RegistrationFormValues> = (
    data: RegistrationFormValues,
  ) => {
    userStore.createUser(data);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col items-center gap-5 py-5 px-10"
    >
      <div className="flex gap-2 flex-col">
        <label>Email:</label>
        <AppInput
          className="w-[350px]!"
          register={() => {
            return {
              ...register("email", {
                required: "Email is required",
                pattern: { value: /^\S+@\S+\.\S+$/, message: "Invalid email" },
              }),
            };
          }}
        />
        <p className="text-xs text-red-500">{errors.email?.message}</p>
      </div>
      <div className="flex gap-2 flex-col">
        <label>Username:</label>
        <AppInput
          className="w-[350px]!"
          register={() => {
            return {
              ...register("username", {
                required: "Username is required",
                minLength: {
                  value: 5,
                  message: "Username must be at least 5 characters long.",
                },
              }),
            };
          }}
        />
        <p className="text-xs text-red-500">{errors.username?.message}</p>
      </div>
      <div className="flex gap-2 flex-col">
        <label>Password:</label>
        <AppInput
          className="w-[350px]!"
          type="password"
          register={() => {
            return {
              ...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters long.",
                },
                onChange: () => {
                  if (getValues("confirmPassword")) trigger("confirmPassword");
                },
              }),
            };
          }}
        />
        <p className="text-xs text-red-500">{errors.password?.message}</p>
      </div>
      <div className="flex gap-2 flex-col">
        <label>Confirm Password:</label>
        <AppInput
          className="w-[350px]!"
          type="password"
          register={() => {
            return {
              ...register("confirmPassword", {
                required: "Confirm password is required",
                validate: (value) =>
                  value === getValues("password") || "Passwords must match",
              }),
            };
          }}
        />
        <p className="text-xs text-red-500">
          {errors.confirmPassword?.message}
        </p>
      </div>
      <div className="flex gap-2 flex-col">
        <label>Display name:</label>
        <AppInput
          className="w-[350px]!"
          register={() => {
            return {
              ...register("displayName", {
                required: "Display name is required",
                minLength: {
                  value: 5,
                  message: "Display name must be at least 5 characters long.",
                },
              }),
            };
          }}
        />
        <p className="text-xs text-red-500">{errors.displayName?.message}</p>
      </div>
      <div className="flex gap-2 flex-col">
        <label>Bio(optional):</label>
        <AppInput
          className="w-[350px]!"
          type="textarea"
          register={() => {
            return {
              ...register("bio", {
                maxLength: {
                  value: 500,
                  message: "Too many characters",
                },
              }),
            };
          }}
        />
        <p className="text-xs text-red-500">{errors.bio?.message}</p>
      </div>

      {userStore.createUserState.isError && (
        <p className="text-xs text-red-500">
          {userStore.createUserState.errorMessage}
        </p>
      )}
      <div className="flex justify-end w-full">
        <AppButton disabled={userStore.createUserState.isLoading} type="submit">
          {userStore.createUserState.isLoading && <AppLoader />}
          Registruj se
        </AppButton>
      </div>
    </form>
  );
});
