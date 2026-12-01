import React from "react";

import { EUserRoles } from "../../../ReusableMaterial/Enums/EUserRoles";
import { ErrorBoundaryWithFallback } from "../ErrorBoundaryWithFallback/ErrorBoundaryWithFallback";
import Loader from "../Loaders/Loader";
import PrivateRoute from "../PrivateRoute/PrivateRoute";
import PageTitleHandler from "../Wrappers/PageTitleHandler";

interface RouteElementProps {
  children: React.ReactNode;
  title: string;
  userRolesPermitted?: EUserRoles[];
}

function RouteElement(props: RouteElementProps) {
  const { children, title, userRolesPermitted } = props;

  return (
    <React.Suspense fallback={<Loader />}>
      {userRolesPermitted?.length ? (
        <PrivateRoute userRolesPermitted={userRolesPermitted}>
          <ErrorBoundaryWithFallback>
            <PageTitleHandler title={title}>{children}</PageTitleHandler>
          </ErrorBoundaryWithFallback>
        </PrivateRoute>
      ) : (
        <ErrorBoundaryWithFallback>
          <PageTitleHandler title={title}>{children}</PageTitleHandler>
        </ErrorBoundaryWithFallback>
      )}
    </React.Suspense>
  );
}

export default RouteElement;
