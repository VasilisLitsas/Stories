import styled from "styled-components";

import { IStoryImageElement } from "../../../../ReusableMaterial/Interfaces/IStory";

interface IProps {
  element: IStoryImageElement;
}

const StyledImageElement = styled.img`
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  pointer-events: none;
`;

export default function ImageElement(props: IProps) {
  const { element } = props;

  return (
    <StyledImageElement
      src={element.url}
      alt={element.name}
      draggable={false}
      style={{ borderRadius: element.style.radius }}
    />
  );
}
