import { lazy, Suspense } from "react";
import UserAdd from "../pages/user/UserAdd";
import UserDelete from "../pages/user/UserDelete";

import UserUpdate from "../pages/user/UserUpdate";
import ProtectedRoute from "../components/Auth/ProtectedRoute";
import SuspenseLoader from "../components/SuspenseLoader";
const User = lazy(() => import("../pages/user/UserList"));
const UserRoutes = [
  { path: "user-add", element: <UserAdd /> },
  {
    path: "user-list",
    element: 
      // <ProtectedRoute>
        <Suspense fallback={<SuspenseLoader />}>
          <User/>
        </Suspense>
      // </ProtectedRoute>
    
  },
  { path: "user-update", element: <UserUpdate /> },
  { path: "user-delete", element: <UserDelete /> },
];
export default UserRoutes;
