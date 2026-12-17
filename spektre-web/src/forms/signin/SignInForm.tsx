import { observer } from "mobx-react-lite";
import { useForm, type SubmitHandler } from "react-hook-form";

import { AppButton } from "../../components/ui/Button/AppButton";
import { AppInput } from "../../components/ui/AppInput/AppInput";
import { AppLoader } from "../../components/ui/AppLoader/AppLoader";
import type { SignInFormValues } from "./SignInForm.types";
import { authStore } from "../../modules/auth/auth.store";

export const SignInForm = observer(
  ({ closeModal }: { closeModal: () => void }) => {
    const {
      register,
      handleSubmit,
      formState: { errors },
    } = useForm<SignInFormValues>({ mode: "onChange" });

    const onSubmit: SubmitHandler<SignInFormValues> = async (
      data: SignInFormValues,
    ) => {
      void authStore.login(data);
      closeModal();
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
                  pattern: {
                    value: /^\S+@\S+\.\S+$/,
                    message: "Invalid email",
                  },
                }),
              };
            }}
          />
          <p className="text-xs text-red-500">{errors.email?.message}</p>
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
                }),
              };
            }}
          />
          <p className="text-xs text-red-500">{errors.password?.message}</p>
        </div>
        {authStore.isError && (
          <p className="text-xs -mt-3 text-red-500">
            Invalid username or password
          </p>
        )}
        <div className="flex justify-end w-full">
          <AppButton
            disabled={authStore.isError ? false : authStore.isLoading}
            type="submit"
          >
            {authStore.isError ? false : authStore.isLoading && <AppLoader />}
            Prijavi se
          </AppButton>
        </div>
      </form>
    );
  },
);
