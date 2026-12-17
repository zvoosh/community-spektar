import { observer } from "mobx-react-lite";
import { userStore } from "../../../modules";
import { Avatar } from "../Avatar";

const LeftSideNav = observer(() => {
  // poziv za communities
  return (
    <div className="w-md space-y-5">
      {userStore.currentUser && (
        <>
          <div>
            <div>
              {userStore.currentUser.coverUrl ? (
                <img
                  src={userStore.currentUser.coverUrl}
                  alt="side-nav-profile-cover"
                />
              ) : (
                <div className="h-35 bg-gray-600 rounded-lg"></div>
              )}
            </div>
            <div className="flex flex-col items-center gap-1 relative z-20 -top-8 -mb-8">
              <div>
                <Avatar className="size-20" alt="side-nav-profile-icon" />
              </div>
              <div>
                <h4>@{userStore.currentUser.displayName}</h4>
              </div>
            </div>
          </div>
          <div>
            {/* <h4>My Communities</h4> */}
            <div>{/* mapped communities */}</div>
          </div>
        </>
      )}
      <div className="bg-linear-to-r from-blue-500 to-blue-800 text-white p-4 rounded-xl space-y-3 cursor-pointer">
        <p className="text-xl font-semibold">
          Kreiraj svoju{" "}
          <span className="text-blue-300">
            <i>zajednicu</i>
          </span>
        </p>
        <p className="text-gray-300 text-xs">
          Povezi ljude iz svog kraja ili mesta na jednom mestu.
        </p>
      </div>
    </div>
  );
});

export default LeftSideNav;
