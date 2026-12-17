import { useEffect, useState } from "react";

import { useLocation } from "react-router-dom";
import { observer } from "mobx-react-lite";

import { SearchInput, SBLogoSvg } from "../components";
import Avatar from "../components/ui/Avatar/Avatar";
import { AppButton } from "../components/ui/Button/AppButton";
import { HeadNavBar } from "./HeadNavBar";
import { Modal } from "../components/ui/Modal/Modal";
import { RegistrationForm } from "../forms/registration/RegistrationForm";
import { SignInForm } from "../forms/signin/SignInForm";
import { userStore } from "../modules";

export const Header = observer(() => {
  const [hoveredIn, setHoveredIn] = useState<boolean>(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState<boolean>(false);
  const [isSignInOpen, setIsSignInOpen] = useState<boolean>(false);
  const { pathname } = useLocation();

  const communityKey = localStorage.getItem("communityKey");

  useEffect(() => {
    void userStore.getCurrentUser();
  }, [pathname]);

  const handleHover = () => {
    if (hoveredIn) return "";
    if (hoveredIn === false) return "hidden";
  };

  return (
    <div className="w-full bg-white h-13 flex justify-center">
      <div className="items-center w-full px-5 max-w-[1600px] grid grid-cols-[1fr_auto_1fr]">
        <div className="flex gap-5 items-center">
          <span>
            <SBLogoSvg />
          </span>
          <SearchInput />
        </div>
        <HeadNavBar />
        <div className="flex justify-end gap-3">
          {!communityKey && (
            <>
              <AppButton type="accent" onClick={() => setIsSignInOpen(true)}>
                Prijavi se
              </AppButton>
              <AppButton type="primary" onClick={() => setIsRegisterOpen(true)}>
                Registracija
              </AppButton>
            </>
          )}
          <Avatar
            alt="header-profile-icon"
            mouseEnter={() => setHoveredIn(true)}
            mouseLeave={() => setHoveredIn(false)}
          />
          <div
            onMouseEnter={() => setHoveredIn(true)}
            onMouseLeave={() => setHoveredIn(false)}
            className={`${handleHover()} absolute space-y-3 w-40 top-8 p-2 rounded-lg`}
          >
            <div className="bg-white rounded-lg mt-4 p-2">
              <div className="p-2 pb-1">
                {userStore.currentUser?.displayName}
              </div>
              <div className="p-2 pb-1">
                {userStore.currentUser?.displayName}
              </div>
              <div className="p-2 pb-1">
                {userStore.currentUser?.displayName}
              </div>
              <AppButton type="accent" className="w-full mt-2">
                Logout
              </AppButton>
            </div>
          </div>
        </div>
        <Modal
          size="fit"
          dependency={isRegisterOpen}
          close={() => setIsRegisterOpen(false)}
          title="Registruj se"
        >
          <RegistrationForm />
        </Modal>
        <Modal
          size="fit"
          dependency={isSignInOpen}
          close={() => setIsSignInOpen(false)}
          title="Prijavi se"
        >
          <SignInForm
            closeModal={() => {
              setIsSignInOpen(false);
            }}
          />
        </Modal>
      </div>
    </div>
  );
});
