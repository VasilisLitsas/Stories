import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { faImage, faText } from "@fortawesome/pro-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link, useSearchParams } from "react-router";

import {
  EStoryToolbarSections,
  STORY_TOOLBAR_SECTION_PARAM,
} from "../../../../ReusableMaterial/Enums/EStoryToolbarSections";
import {
  StyledSideBar,
  StyledSideBarItem,
} from "./StoryCreationPageLayoutStyles";

interface ISidebarSection {
  section: EStoryToolbarSections;
  label: string;
  icon: IconDefinition;
}

const SIDEBAR_SECTIONS: ISidebarSection[] = [
  { section: EStoryToolbarSections.TEXT, label: "Text", icon: faText },
  { section: EStoryToolbarSections.MEDIA, label: "Media", icon: faImage },
];

export default function StoryCreationSideBar() {
  const [searchParams] = useSearchParams();
  const activeSection = searchParams.get(STORY_TOOLBAR_SECTION_PARAM);

  return (
    <StyledSideBar aria-label="Story elements">
      {SIDEBAR_SECTIONS.map(({ icon, label, section }) => {
        const isActive = activeSection === section;
        const nextSearchParams = new URLSearchParams(searchParams);

        // Clicking the active section again closes the left toolbar
        if (isActive) nextSearchParams.delete(STORY_TOOLBAR_SECTION_PARAM);
        else nextSearchParams.set(STORY_TOOLBAR_SECTION_PARAM, section);

        return (
          <StyledSideBarItem key={section} $active={isActive}>
            <Link
              to={{ search: nextSearchParams.toString() }}
              aria-current={isActive ? "page" : undefined}
            >
              <FontAwesomeIcon icon={icon} fixedWidth />
              <span>{label}</span>
            </Link>
          </StyledSideBarItem>
        );
      })}
    </StyledSideBar>
  );
}
