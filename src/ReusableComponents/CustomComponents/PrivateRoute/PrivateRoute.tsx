import * as React from "react";
import { Navigate } from "react-router";
import { RA } from "@xm-package-katana-ui/alerts";

import { ERoutes } from "../../../ReusableMaterial/Enums/ERoutes";
import Loader from "../Loaders/Loader";
import { EUserRoles } from "../../../ReusableMaterial/Enums/EUserRoles";

interface IProps {
  children: React.ReactNode;
  userRolesPermitted: EUserRoles[];
}

const currentUserRoles = [EUserRoles.PANDORA_APP_SUPER_ADMIN]; // change reminder

export default function PrivateRoute(props: IProps) {
  const { children, userRolesPermitted } = props;
  const alert = RA.useAlert();
  // const { currentUserRoles } = useCurrentUserRoles();

  const userHasPermission = userRolesPermitted.some((permission) =>
    currentUserRoles?.includes(permission),
  );

  React.useEffect(() => {
    !userHasPermission &&
      alert.error(`Access is restricted for the requested page`);
  }, [currentUserRoles]);

  if (!userHasPermission) {
    return <Navigate to={ERoutes.STORY_CREATION} replace />; // change reminder
  }

  return <>{currentUserRoles?.length ? children : <Loader />}</>;
}
