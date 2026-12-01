import React from "react";
import {
  createHashRouter,
  createRoutesFromElements,
  Navigate,
  Route,
  RouterProvider,
} from "react-router";

import { ERouteLabels } from "./ReusableMaterial/Enums/ERouteLabels";
import PageLayout from "./PageLayout/PageLayout";
import StoryCreationPageLayout from "./Stories/StoryCreation/ChildComponents/StoryCreationPageLayout/StoryCreationPageLayout";
import RouteElement from "./ReusableComponents/CustomComponents/RouteElement/RouteElement";
import Loader from "./ReusableComponents/CustomComponents/Loaders/Loader";
import "./App.css";
import { EUserRoles } from "./ReusableMaterial/Enums/EUserRoles";
import { ERoutes } from "./ReusableMaterial/Enums/ERoutes";

const StoryCreation = React.lazy(
  () => import("./Stories/StoryCreation/StoryCreation")
);
const Unauthorized = React.lazy(() => import("./Unauthorized/Unauthorized"));

const currentUserRoles = [EUserRoles.PANDORA_APP_SUPER_ADMIN]; // change reminder

function App() {
  if (!currentUserRoles) return <Loader />;

  const router = createHashRouter(
    createRoutesFromElements(
      currentUserRoles.length === 0 ? (
        <>
          <Route
            path={ERoutes.UNAUTHORIZED}
            element={
              <RouteElement title="Unauthorized">
                <Unauthorized />
              </RouteElement>
            }
          />

          <Route
            path="*"
            element={<Navigate to={ERoutes.UNAUTHORIZED} replace />}
          />
        </>
      ) : (
        <>
          <Route path={ERoutes.ROOT} element={<PageLayout />}>
            <Route
              index
              element={<Navigate to={ERoutes.STORY_CREATION} replace />}
            />
          </Route>

          <Route
            path={ERoutes.STORY_CREATION}
            element={<StoryCreationPageLayout />}
          >
            <Route
              index
              element={
                <RouteElement
                  title={ERouteLabels.STORY_CREATION}
                  userRolesPermitted={[EUserRoles.PANDORA_APP_SUPER_ADMIN]}
                >
                  <StoryCreation />
                </RouteElement>
              }
            />
          </Route>
        </>
      )
    )
  );

  return <RouterProvider router={router} />;
}

export default App;
