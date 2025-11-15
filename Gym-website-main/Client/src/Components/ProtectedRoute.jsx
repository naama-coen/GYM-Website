import React, { useContext } from 'react';
import { Navigate, Outlet, useParams, useLocation } from 'react-router-dom';
import { CurrentUserContext } from '../App';

const ProtectedRoute = ({ requiredRole }) => {
  const { currentUser } = useContext(CurrentUserContext);
  const { userId } = useParams();
  const location = useLocation();

  if (!currentUser) {
    return <Navigate to="/homePage" replace />;
  }

  if (requiredRole && currentUser.role !== requiredRole) {
    return <Navigate to="/unauthorized" replace />;
  }

  if (location.pathname === "/") {
    let targetPath = `/user/${currentUser.id}/home`;

    if (currentUser.role === "admin") {
      targetPath = `/admin/${currentUser.id}/home`;
    } else if (currentUser.role === "trainer") {
      targetPath = `/trainer/${currentUser.id}/home`;
    }

    return <Navigate to={targetPath} replace />;
  }

  if (userId && parseInt(userId, 10) !== currentUser.id) {
    let newPath;

    if (location.pathname.includes('/admin/')) {
      newPath = location.pathname.replace(`/admin/${userId}`, `/admin/${currentUser.id}`);
    } else if (location.pathname.includes('/trainer/')) {
      newPath = location.pathname.replace(`/trainer/${userId}`, `/trainer/${currentUser.id}`);
    } else {
      newPath = location.pathname.replace(`/user/${userId}`, `/user/${currentUser.id}`);
    }

    return <Navigate to={newPath} replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
