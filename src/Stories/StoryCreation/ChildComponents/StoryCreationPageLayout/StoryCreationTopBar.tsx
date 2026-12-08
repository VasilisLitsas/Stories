import { faEye } from "@fortawesome/pro-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Button, EButtonAppearance } from "@xm-package-katana-ui/buttons";
import { EIcons } from "@xm-package-katana-ui/icons";

import packageJson from "../../../../../package.json";
import logo from "../../../../Assets/images/xmGlobalLogoFull.svg";
import { IDevice } from "../../../../ReusableMaterial/Interfaces/IStory";
import {
  StyledBrand,
  StyledDeviceRatio,
  StyledTopBar,
  StyledTopBarButton,
  StyledTopBarSection,
} from "./StoryCreationPageLayoutStyles";
import { StyledDiv } from "../../../../Styles/BlockElements/Divs/ReusableDivs";
import { StyledSpan } from "../../../../Styles/BlockElements/Spans/ReusableSpans";

interface IStoryCreationTopBarProps {
  device: IDevice;
  onExit: () => void;
  onSave: () => void;
}

export default function StoryCreationTopBar({
  device,
  onExit,
  onSave,
}: IStoryCreationTopBarProps) {
  return (
    <StyledTopBar>
      <StyledTopBarSection $justify="flex-start">
        <StyledBrand>
          <img src={logo} alt="XM logo" />
          <StyledSpan fontSize="18px" fontWeight="700">
            Story Studio v{packageJson.version}
          </StyledSpan>
        </StyledBrand>
      </StyledTopBarSection>

      <StyledTopBarSection $justify="center">
        {/* TODO: turn into the device size dropdown */}
        <StyledTopBarButton type="button" title="Device size">
          {device.label}
          <StyledDeviceRatio>{device.ratioLabel}</StyledDeviceRatio>
        </StyledTopBarButton>
        <StyledDiv>|</StyledDiv>
        {/* TODO: implement the story group preview */}
        <StyledTopBarButton type="button">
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
