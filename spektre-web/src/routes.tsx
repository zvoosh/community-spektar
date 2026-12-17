import { Dashboard, Chat, Community, Settings, Notifications } from "./pages";

type TRoutes = {
  id: string;
  path: string;
  element: React.ReactNode;
};

export const routes: TRoutes[] = [
  {
    id: "1",
    path: "/",
    element: <Dashboard />,
  },
  {
    id: "2",
    path: "/chat",
    element: <Chat />,
  },
  {
    id: "3",
    path: "/community",
    element: <Community />,
  },
  {
    id: "4",
    path: "/notifications",
    element: <Notifications />,
  },
  {
    id: "5",
    path: "/settings",
    element: <Settings />,
  },
];
