import styled from "styled-components";

import { IStoryTextElement } from "../../../../ReusableMaterial/Interfaces/IStory";

interface IProps {
  element: IStoryTextElement;
}

const StyledTextElement = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  width: 100%;
  height: 100%;
  overflow: hidden;
  line-height: 1.2;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
`;

export default function TextElement(props: IProps) {
  const { element } = props;
  const { color, fontSize, fontWeight, textAlign } = element.style;

  return (
    <StyledTextElement style={{ color, fontSize, fontWeight, textAlign }}>
      {element.text}
    </StyledTextElement>
  );
}
