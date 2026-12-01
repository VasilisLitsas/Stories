import styled from 'styled-components';

import { basicElementStyles } from '../../GeneralElementStyles/BasicElementStyles';

export const StyledDiv = styled.div<any>`
  ${(props) =>
    basicElementStyles(
      props.setWidth,
      props.maxWidth,
      props.minWidth,
      props.setHeight,
      props.maxHeight,
      props.minHeight,
      props.relative,
      props.absolute,
      props.sticky,
      props.fixed,
      props.top,
      props.right,
      props.bottom,
      props.left,
      props.fontSize,
      props.fontWeight,
      props.color,
      props.backgroundColor,
      props.padding,
      props.paddingTop,
      props.paddingRight,
      props.paddingBottom,
      props.paddingLeft,
      props.margin,
      props.marginRight,
      props.marginTop,
      props.marginLeft,
      props.marginBottom,
      props.border,
      props.borderColor,
      props.borderTop,
      props.borderBottom,
      props.borderLeft,
      props.borderRight,
      props.scrollable,
      props.hoverable,
      props.shadowed,
      props.textCenter,
      props.textRight,
      props.textLeft,
      props.textJustify,
      props.cursorPointer,
      props.rotation,
      props.inlineFlex,
      props.inlineBlock,
      props.width,
      props.wordBreak,
    )}
`;

export const FullWidthDiv = styled(StyledDiv)`
  width: 100%;
`;

export const ItemsHorizontally = styled(FullWidthDiv)`
  display: flex;
  flex-direction: row;
  align-items: ${({ vertical }) => (vertical ? vertical : 'center')};
  justify-content: ${({ horizontal }) => horizontal && 'center'};
  gap: ${({ gap = '0px' }) => gap};
`;

export const ItemsAsButtons = styled(ItemsHorizontally)`
  gap: ${({ gap = '10px' }) => gap};
  max-width: 500px;
`;

export const ItemsVertically = styled(FullWidthDiv)`
  display: flex;
  flex-direction: column;
  align-items: ${({ horizontal }) => (horizontal ? horizontal : 'center')};
  justify-content: ${({ vertical }) => (vertical ? vertical : 'center')};
`;

export const CenteredItemsBothAxis = styled(FullWidthDiv)`
  display: flex;
  height: 100%;
  align-items: center;
  justify-content: center;
`;

export const ItemsVerticallyWithSpaceBetween = styled(ItemsVertically)`
  justify-content: space-between;
`;

export const CenteredItems = styled(ItemsHorizontally)`
  justify-content: center;
`;

export const ItemsWithSpaceAround = styled(ItemsHorizontally)`
  justify-content: space-around;
`;

export const ItemsWithSpaceBetween = styled(ItemsHorizontally)`
  justify-content: space-between;
`;

export const ItemsAtLeft = styled(ItemsHorizontally)`
  justify-content: flex-start;
`;

export const ItemsAtRight = styled(ItemsHorizontally)`
  justify-content: flex-end;
  ${(props) => props.gapped && `gap: ${props.gapped}`}
`;

export const FullScreenCentered = styled.div<any>`
  display: flex;
  width: 100%;
  height: 100vh;
  justify-content: center;
  align-items: center;
`;
