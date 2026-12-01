import { faImage, faText } from "@fortawesome/pro-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { Colors, ThemeContext } from "@xm-package-katana-ui/katana-theme";
import {
  ESideBarItemType,
  ISideBar,
  ITopBar,
  PageLayout as KPageLayout,
} from "@xm-package-katana-ui/page-layout";
import { ISideBarItem } from "@xm-package-katana-ui/page-layout/lib/SideBar/components/SideBar";
import { useContext } from "react";
import { Link, Outlet, useSearchParams } from "react-router";

import packageJson from "../../../../../package.json";
import bigLogo from "../../../../Assets/images/xmGlobalLogoFull.svg";
import smallLogo from "../../../../Assets/images/xmGlobalLogoSmall.svg";
import {
  EStoryToolbarSections,
  STORY_TOOLBAR_SECTION_PARAM,
} from "../../../../ReusableMaterial/Enums/EStoryToolbarSections";
import { StyledDiv } from "../../../../Styles/BlockElements/Divs/ReusableDivs";
import { PageWrapper } from "../../../../Styles/ComponentLayouts/PageWrapper/PageWrapper";

interface ISidebarSection {
  section: EStoryToolbarSections;
  label: string;
  icon: IconDefinition;
}

const SIDEBAR_SECTIONS: ISidebarSection[] = [
  { section: EStoryToolbarSections.TEXT, label: "Text", icon: faText },
  { section: EStoryToolbarSections.MEDIA, label: "Media", icon: faImage },
];

export default function StoryCreationPageLayout() {
  const { theme } = useContext(ThemeContext);
  const [searchParams] = useSearchParams();
  const activeSection = searchParams.get(STORY_TOOLBAR_SECTION_PARAM);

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
            Story Studio v{packageJson.version}
          </StyledDiv>
        ),
      },
    ],
    userDetails: {
      fullName: "Test User",
    },
    userMenuList: [],
  };

  const sidebarList: ISideBarItem[] = SIDEBAR_SECTIONS.map(
    ({ icon, label, section }) => {
      const isActive = activeSection === section;
      const nextSearchParams = new URLSearchParams(searchParams);

      // Clicking the active section again closes the left toolbar
      if (isActive) nextSearchParams.delete(STORY_TOOLBAR_SECTION_PARAM);
      else nextSearchParams.set(STORY_TOOLBAR_SECTION_PARAM, section);

      return {
        type: ESideBarItemType.LINK,
        visible: true,
        active: isActive,
        link: (
          <Link to={{ search: nextSearchParams.toString() }}>
            <FontAwesomeIcon icon={icon} fixedWidth />
            <span> {label}</span>
          </Link>
        ),
      };
    }
  );

  const sideBarItems: ISideBar = {
    sidebarLogo: {
      smallLogoSrc: smallLogo,
      bigLogoSrc: bigLogo,
      link: "/",
    },
    sidebarList,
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
