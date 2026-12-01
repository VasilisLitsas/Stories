import { StyledDiv } from "../Styles/BlockElements/Divs/ReusableDivs";
import { PageWrapper } from "../Styles/ComponentLayouts/PageWrapper/PageWrapper";
import {
  ESideBarItemType,
  ISideBar,
  ITopBar,
  PageLayout as KPageLayout,
} from "@xm-package-katana-ui/page-layout";
import { Colors, ThemeContext } from "@xm-package-katana-ui/katana-theme";
import { useContext } from "react";
import packageJson from "../../package.json";
import { ISideBarItem } from "@xm-package-katana-ui/page-layout/lib/SideBar/components/SideBar";
import bigLogo from "../Assets/images/xmGlobalLogoFull.svg";
import smallLogo from "../Assets/images/xmGlobalLogoSmall.svg";
import { Link, Outlet, useLocation } from "react-router";
import { EIcons, Icon } from "@xm-package-katana-ui/icons";
import { ERoutes } from "../ReusableMaterial/Enums/ERoutes";

export default function PageLayout() {
  const { theme } = useContext(ThemeContext);
  const pathname = useLocation().pathname;

  const topBarItems: ITopBar = {
    leftSideNodes: [
      {
        visible: true,
        node: (
          <StyledDiv
            fontSize="12px"
            minWidth={"130px"}
            color={theme === "dark" ? Colors.gray40 : Colors.gray80}
          >
            Stories GUI v{packageJson.version}
          </StyledDiv>
        ),
      },
    ],
    userDetails: {
      // fullName: activeAccount?.name ? activeAccount?.name : 'Not Applicable',
      fullName: "Test User",
    },
    userMenuList: [],
  };

  const sidebarList: ISideBarItem[] = [];
  sidebarList.push({
    type: ESideBarItemType.LINK,
    visible: true,
    active: pathname === ERoutes.STORY_CREATION,
    link: (
      <Link to={ERoutes.STORY_CREATION}>
        <Icon icon={EIcons.GALLERY_THUMBNAILS} />
        <span>Loyalty Programs</span>
      </Link>
    ),
  });

  const sideBarItems: ISideBar = {
    sidebarLogo: {
      smallLogoSrc: smallLogo,
      bigLogoSrc: bigLogo,
      link: "/",
    },
    // showSnowEffect: showChristmasEffect,
    // showEasterEffect: showEasterEffect,
    sidebarList: sidebarList,
  };

  return (
    <PageWrapper>
      <KPageLayout
        sideBarProps={sideBarItems}
        topBarProps={topBarItems}
        mainContent={<Outlet />}
      />
    </PageWrapper>
  );
}
