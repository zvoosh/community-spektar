import { NavLink } from "react-router-dom";
import {
  ChatIconSvg,
  CommunityIconSvg,
  HomeIconSvg,
  NotificationsIconSvg,
  SettingsIconSvg,
} from "../components";

const items = [
  { to: "/", Icon: HomeIconSvg, label: "Home" },
  { to: "/community", Icon: CommunityIconSvg, label: "Community" },
  { to: "/notifications", Icon: NotificationsIconSvg, label: "Notifications" },
  { to: "/chat", Icon: ChatIconSvg, label: "Chat" },
  { to: "/settings", Icon: SettingsIconSvg, label: "Settings" },
];

export const HeadNavBar = () => (
  <nav className="flex gap-12 items-center pt-1">
    {items.map(({ to, Icon, label }) => (
      <NavLink
        key={to}
        to={to}
        end={to === "/"}
        aria-label={label}
        className={({ isActive }) =>
          `border-b-2 pb-1 ${
            isActive
              ? "border-primary text-primary"
              : "border-transparent text-gray-500 hover:text-gray-700"
          }`
        }
      >
        <Icon className="size-6 shrink-0" />
      </NavLink>
    ))}
  </nav>
);
