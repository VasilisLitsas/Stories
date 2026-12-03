import { faImage, faText } from "@fortawesome/pro-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import {
  Button,
  EButtonAppearance,
  EButtonFillType,
  EButtonSizes,
} from "@xm-package-katana-ui/buttons";
import { EIcons } from "@xm-package-katana-ui/icons";
import {
  Colors,
  EThemeVariables,
  ThemeContext,
} from "@xm-package-katana-ui/katana-theme";
import { ConfirmationModal } from "@xm-package-katana-ui/modals";
import {
  ESideBarItemType,
  ISideBar,
  ITopBar,
  PageLayout as KPageLayout,
} from "@xm-package-katana-ui/page-layout";
import { ISideBarItem } from "@xm-package-katana-ui/page-layout/lib/SideBar/components/SideBar";
import { useContext, useState } from "react";
import { Link, Outlet, useSearchParams } from "react-router";

import packageJson from "../../../../../package.json";
import bigLogo from "../../../../Assets/images/xmGlobalLogoFull.svg";
import smallLogo from "../../../../Assets/images/xmGlobalLogoSmall.svg";
import { createDefaultStorySettings } from "../../../../ReusableMaterial/Constants/storyConstants";
import { EDeviceTypes } from "../../../../ReusableMaterial/Enums/EDeviceTypes";
import {
  EStoryToolbarSections,
  STORY_TOOLBAR_SECTION_PARAM,
} from "../../../../ReusableMaterial/Enums/EStoryToolbarSections";
import { IStory } from "../../../../ReusableMaterial/Interfaces/IStory";
import { StyledDiv } from "../../../../Styles/BlockElements/Divs/ReusableDivs";
import { PageWrapper } from "../../../../Styles/ComponentLayouts/PageWrapper/PageWrapper";
import { IStoryCreationContext } from "../../storyCreationContext";
import { StyledTopBarActions } from "./StoryCreationPageLayoutStyles";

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
  const [story, setStory] = useState<IStory>({
    device: EDeviceTypes.SMALL,
    settings: createDefaultStorySettings(),
    elements: [],
  });
  const [showExitConfirmation, setShowExitConfirmation] = useState(false);
  const outletContext: IStoryCreationContext = { story, setStory };

  // TODO: replace with the actual save / exit flows
  const handleSave = () => console.log(JSON.stringify(story, null, 2));
  const handleExit = () => location.reload();

  const topBarItems: ITopBar = {
    leftSideNodes: [
      {
        visible: true,
        node: (
          <StyledDiv
            fontSize="16px"
            minWidth={"130px"}
            color={EThemeVariables.TextColor}
          >
            Story Studio v{packageJson.version}
          </StyledDiv>
        ),
      },
    ],
    rightSideNodes: [
      {
        visible: true,
        node: (
          <StyledTopBarActions>
            <Button
              text="Exit"
              icon={EIcons.SIGN_OUT_ALT}
              appearance={EButtonAppearance.cancelation}
              fillType={EButtonFillType.outlined}
              size={EButtonSizes.LARGE}
              onClick={() => setShowExitConfirmation(true)}
            />
            <Button
              text="Save"
              icon={EIcons.SAVE}
              size={EButtonSizes.LARGE}
              appearance={EButtonAppearance.success}
              onClick={handleSave}
            />
          </StyledTopBarActions>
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
    },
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
        mainContent={<Outlet context={outletContext} />}
      />
      {showExitConfirmation && (
        <ConfirmationModal
          subtitle="You have unsaved changes that will be lost. Do you want to exit?"
          onClose={() => setShowExitConfirmation(false)}
          onConfirm={handleExit}
        />
      )}
    </PageWrapper>
  );
}
