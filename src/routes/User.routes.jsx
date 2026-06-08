import { lazy } from "react";
import UserAdd from "../pages/user/UserAdd";
import UserDelete from "../pages/user/UserDelete";

import UserUpdate from "../pages/user/UserUpdate";
import ProtectedRoute from "../components/Auth/ProtectedRoute";
const User = lazy(() => import("../pages/user/UserList"));
const UserRoutes = [
  { path: "user-list", element: <User /> },
  {
    path: "user-add",
    element: (
      <ProtectedRoute>
        <UserAdd />
      </ProtectedRoute>
    ),
  },
  { path: "user-update", element: <UserUpdate /> },
  { path: "user-delete", element: <UserDelete /> },
];
export default UserRoutes;
