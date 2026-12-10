import { faEye, faMoon, faSun } from "@fortawesome/pro-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Button, EButtonAppearance } from "@xm-package-katana-ui/buttons";
import { EIcons } from "@xm-package-katana-ui/icons";
import { ThemeContext } from "@xm-package-katana-ui/katana-theme";
import { useContext } from "react";

import packageJson from "../../../../../package.json";
import logo from "../../../../Assets/images/xmGlobalLogoFull.svg";
import { EDeviceTypes } from "../../../../ReusableMaterial/Enums/EDeviceTypes";
import { IDevice } from "../../../../ReusableMaterial/Interfaces/IStory";
import DeviceDropdown from "./DeviceDropdown";
import {
  StyledBrand,
  StyledThemeToggle,
  StyledTopBar,
  StyledTopBarButton,
  StyledTopBarSection,
} from "./StoryCreationPageLayoutStyles";
import { StyledDiv } from "../../../../Styles/BlockElements/Divs/ReusableDivs";
import { StyledSpan } from "../../../../Styles/BlockElements/Spans/ReusableSpans";

interface IStoryCreationTopBarProps {
  device: IDevice;
  onChangeDevice: (device: EDeviceTypes) => void;
  onExit: () => void;
  onSave: () => void;
  onPreview: () => void;
}

export default function StoryCreationTopBar({
  device,
  onChangeDevice,
  onExit,
  onPreview,
  onSave,
}: IStoryCreationTopBarProps) {
  const { isDark, toggleTheme } = useContext(ThemeContext);
  const isDarkTheme = isDark();

  return (
    <StyledTopBar>
      <StyledTopBarSection $justify="flex-start">
        <StyledBrand>
          <img src={logo} alt="XM logo" />
          <StyledSpan fontSize="18px" fontWeight="400">
            Story Studio v{packageJson.version}
          </StyledSpan>
        </StyledBrand>
        <StyledThemeToggle
          type="button"
          aria-label={
            isDarkTheme ? "Switch to light mode" : "Switch to dark mode"
          }
          title={isDarkTheme ? "Switch to light mode" : "Switch to dark mode"}
          onClick={toggleTheme}
        >
          <FontAwesomeIcon icon={isDarkTheme ? faSun : faMoon} />
        </StyledThemeToggle>
      </StyledTopBarSection>

      <StyledTopBarSection $justify="center">
        <DeviceDropdown device={device} onChange={onChangeDevice} />
        <StyledDiv>|</StyledDiv>
        <StyledTopBarButton type="button" onClick={onPreview}>
          <FontAwesomeIcon icon={faEye} />
          Preview on Web
        </StyledTopBarButton>
      </StyledTopBarSection>

      <StyledTopBarSection $justify="flex-end">
        <Button
          text="Exit"
          icon={EIcons.SIGN_OUT_ALT}
          appearance={EButtonAppearance.cancelation}
          onClick={onExit}
        />
        <Button
          text="Save"
          icon={EIcons.SAVE}
          appearance={EButtonAppearance.success}
          onClick={onSave}
        />
      </StyledTopBarSection>
    </StyledTopBar>
  );
}
